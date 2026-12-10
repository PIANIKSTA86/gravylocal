/// <reference path="../pb_data/types.d.ts" />
/**
 * Validación pública mínima para el registro de propietarios móviles.
 * No expone las colecciones completas; solo confirma si una identificación
 * corresponde a un propietario activo con unidades asignadas.
 */

routerAdd('POST', '/api/public/owner-registration-check', (e) => {
  try {
    const normalizeDoc = (value) => String(value || '').replace(/[^0-9A-Za-z]/g, '').toUpperCase();

    const info = e.requestInfo();
    const body = info?.body || {};
    const requestedDocument = normalizeDoc(body.documentNumber || body.document_number || '');

    if (!requestedDocument) {
      e.json(400, { message: 'La identificación es obligatoria.' });
      return;
    }

    const owners = $app.findRecordsByFilter('third_parties', 'active=true', 'name', 500, 0) || [];
    const matchingOwners = owners.filter((owner) =>
      normalizeDoc(owner?.getString?.('doc_number') || owner?.doc_number || '') === requestedDocument,
    );

    if (!matchingOwners.length) {
      e.json(404, { eligible: false, message: 'No existe un propietario activo con esa identificación.' });
      return;
    }

    const properties = $app.findRecordsByFilter('ph_properties', 'active=true', 'code', 1000, 0) || [];
    const eligible = matchingOwners
      .map((owner) => {
        const ownerId = String(owner?.id || '');
        const propertiesCount = properties.filter((property) => {
          const propertyOwnerId = String(property?.getString?.('owner_id') || property?.owner_id || '');
          const propertyOccId = String(property?.getString?.('occupant_id') || property?.occupant_id || '');
          return propertyOwnerId === ownerId || propertyOccId === ownerId;
        }).length;

        return {
          id: ownerId,
          name: String(owner?.getString?.('name') || owner?.name || ''),
          docType: String(owner?.getString?.('doc_type') || owner?.doc_type || ''),
          docNumber: String(owner?.getString?.('doc_number') || owner?.doc_number || ''),
          propertiesCount,
          preferredType: String(owner?.getString?.('type') || owner?.type || '') === 'CLIENTE',
        };
      })
      .filter((row) => row.propertiesCount > 0)
      .sort((left, right) => {
        if (left.preferredType !== right.preferredType) {
          return left.preferredType ? -1 : 1;
        }
        return right.propertiesCount - left.propertiesCount;
      })[0];

    if (!eligible) {
      e.json(404, {
        eligible: false,
        message: 'La identificación no corresponde a un propietario activo con unidades asignadas.',
      });
      return;
    }

    let linkedMobileUsers = [];
    try {
      linkedMobileUsers = $app.findRecordsByFilter(
        'ph_mobile_users',
        `third_party_id = "${eligible.id}" || doc_number = "${eligible.docNumber}"`,
        '-id',
        5,
        0,
      ) || [];
    } catch (_) {}

    const linkedUsers = linkedMobileUsers.length > 0 ? linkedMobileUsers : ($app.findRecordsByFilter(
      'users',
      `owner_id = "${eligible.id}"`,
      '-id',
      5,
      0,
    ) || []);

    if (linkedUsers.length > 0) {
      const first = linkedUsers[0];
      const rawEmail = String(first?.getString?.('email') || first?.email || '');
      const parts = rawEmail.split('@');
      const maskedEmail = parts.length === 2
        ? `${parts[0].slice(0, 2)}***@${parts[1]}`
        : '***';
      e.json(409, {
        eligible: false,
        code: 'OWNER_ALREADY_LINKED',
        message: 'Este residente ya tiene un usuario móvil registrado.',
        owner: {
          id: eligible.id,
          propertiesCount: eligible.propertiesCount,
        },
        linkedUser: {
          emailMasked: maskedEmail,
        },
      });
      return;
    }

    e.json(200, {
      eligible: true,
      owner: {
        id: eligible.id,
        propertiesCount: eligible.propertiesCount,
      },
    });
  } catch (err) {
    e.json(500, { eligible: false, message: 'No se pudo validar la identificación: ' + String(err) });
  }
});

/**
 * Registro público controlado para propietarios móviles verificados.
 * Crea el usuario en `users` con rol `propietario` y vínculo automático a `owner_id`,
 * evitando exponer `users.createRule` al público general.
 */
routerAdd('POST', '/api/public/owner-register', (e) => {
  try {
    const normalizeDoc = (value) => String(value || '').replace(/[^0-9A-Za-z]/g, '').toUpperCase();
    const info = e.requestInfo();
    const body = info?.body || {};
    const requestedDocument = normalizeDoc(body.documentNumber || body.document_number || '');
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const passwordConfirm = body.passwordConfirm !== undefined ? String(body.passwordConfirm) : password;
    const customFullName = String(body.fullName || body.full_name || '').trim();

    if (!requestedDocument) {
      return e.json(400, { message: 'La identificación del propietario es obligatoria.' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return e.json(400, { message: 'Debes ingresar un correo electrónico válido.' });
    }
    if (!password || password.length < 8) {
      return e.json(400, { message: 'La contraseña debe tener al menos 8 caracteres.' });
    }
    if (password !== passwordConfirm) {
      return e.json(400, { message: 'Las contraseñas no coinciden.' });
    }

    const owners = $app.findRecordsByFilter('third_parties', 'active=true', 'name', 500, 0) || [];
    const matchingOwners = owners.filter((owner) =>
      normalizeDoc(owner?.getString?.('doc_number') || owner?.doc_number || '') === requestedDocument,
    );
    if (!matchingOwners.length) {
      return e.json(404, { message: 'No existe un propietario activo con esa identificación.' });
    }

    const properties = $app.findRecordsByFilter('ph_properties', 'active=true', 'code', 1000, 0) || [];
    const eligible = matchingOwners
      .map((owner) => {
        const ownerId = String(owner?.id || '');
        const propertiesCount = properties.filter((property) =>
          String(property?.getString?.('owner_id') || property?.owner_id || '') === ownerId,
        ).length;
        return {
          id: ownerId,
          name: String(owner?.getString?.('name') || owner?.name || ''),
          docType: String(owner?.getString?.('doc_type') || owner?.doc_type || ''),
          docNumber: String(owner?.getString?.('doc_number') || owner?.doc_number || ''),
          propertiesCount,
          preferredType: String(owner?.getString?.('type') || owner?.type || '') === 'CLIENTE',
        };
      })
      .filter((row) => row.propertiesCount > 0)
      .sort((left, right) => {
        if (left.preferredType !== right.preferredType) return left.preferredType ? -1 : 1;
        return right.propertiesCount - left.propertiesCount;
      })[0];

    if (!eligible) {
      return e.json(404, { message: 'La identificación no corresponde a un propietario activo con unidades asignadas.' });
    }

    const linkedUsers = $app.findRecordsByFilter('users', `owner_id = "${eligible.id}"`, '-created', 5, 0) || [];
    if (linkedUsers.length > 0) {
      return e.json(409, {
        code: 'OWNER_ALREADY_LINKED',
        message: 'Este propietario ya tiene un usuario móvil registrado.',
      });
    }

    const existingEmail = $app.findRecordsByFilter('users', 'email = {:email}', '', 1, 0, { email }) || [];
    if (existingEmail.length > 0) {
      return e.json(409, {
        code: 'EMAIL_ALREADY_EXISTS',
        message: 'Ya existe una cuenta registrada con ese correo electrónico.',
      });
    }

    const usersCol = $app.findCollectionByNameOrId('users');
    const newUser = new Record(usersCol);
    newUser.set('email', email);
    newUser.set('password', password);
    newUser.set('role', 'propietario');
    newUser.set('owner_id', eligible.id);
    newUser.set('active', true);
    newUser.set('verified', true);
    try { newUser.set('full_name', customFullName || eligible.name); } catch (_) {}
    try { newUser.set('name', customFullName || eligible.name); } catch (_) {}

    $app.save(newUser);

    return e.json(201, {
      ok: true,
      message: 'Cuenta de propietario creada correctamente.',
      user: {
        id: newUser.id,
        email,
        role: 'propietario',
        owner_id: eligible.id,
        full_name: customFullName || eligible.name,
      },
      owner: {
        id: eligible.id,
        name: eligible.name,
        docType: eligible.docType,
        docNumber: eligible.docNumber,
        propertiesCount: eligible.propertiesCount,
      },
    });
  } catch (err) {
    return e.json(500, { message: 'No se pudo completar el registro del propietario: ' + String(err) });
  }
});

/**
 * Contexto autenticado para app móvil de propietarios.
 * Devuelve owner resuelto + unidades asociadas para evitar ambigüedades de relaciones en el cliente.
 */
routerAdd('GET', '/api/public/owner-context', (e) => {
  try {
    const normalizeText = (value) => String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^0-9A-Za-z ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toUpperCase();

    const relationValueToId = (value) => {
      if (!value) return '';
      if (Array.isArray(value)) {
        if (!value.length) return '';
        const first = value[0];
        if (typeof first === 'object' && first) return String(first.id || '');
        return String(first || '');
      }
      if (typeof value === 'object') {
        return String(value.id || '');
      }
      return String(value || '');
    };

    const info = e.requestInfo();
    const auth = info?.auth;
    if (!auth) {
      e.json(401, { message: 'Autenticación requerida.' });
      return;
    }

    const authColName = String(
      (typeof auth?.collection === 'function' ? auth.collection()?.name : auth?.collection?.name) ||
      auth?.collectionName ||
      ''
    );
    const isMobileAuth = authColName === 'ph_mobile_users';
    if (isMobileAuth) {
      if (auth?.getBool?.('active') === false) {
        e.json(403, { message: 'Tu acceso móvil ha sido suspendido por la administración.' });
        return;
      }
      const exp = String(auth?.getString?.('expires_at') || '').trim();
      const today = new Date().toISOString().slice(0, 10);
      if (exp && exp < today) {
        e.json(403, { message: `Tu acceso temporal expiró el ${exp}. Contacta a la administración.` });
        return;
      }
    }

    const ownerCandidates = [
      auth?.getString?.('third_party_id'),
      auth?.third_party_id,
      auth?.getString?.('owner_id'),
      auth?.owner_id,
      auth?.getString?.('third_party_id'),
      auth?.getString?.('tercero_id'),
      auth?.tercero_id,
    ];

    let ownerId = '';
    for (const candidate of ownerCandidates) {
      const id = relationValueToId(candidate);
      if (id) {
        ownerId = id;
        break;
      }
    }

    const properties = $app.findRecordsByFilter('ph_properties', 'active=true', 'code', 2000, 0) || [];

    // Fallback por nombre si no llega owner_id en el auth record.
    if (!ownerId) {
      const owners = $app.findRecordsByFilter('third_parties', 'active=true', 'name', 2000, 0) || [];
      const ownerUnits = new Map();
      properties.forEach((property) => {
        const pid = String(property?.getString?.('owner_id') || property?.owner_id || '');
        if (!pid) return;
        ownerUnits.set(pid, (ownerUnits.get(pid) || 0) + 1);
      });

      const userNames = [
        normalizeText(auth?.getString?.('full_name') || auth?.full_name || ''),
        normalizeText(auth?.getString?.('name') || auth?.name || ''),
        normalizeText(String(auth?.getString?.('email') || auth?.email || '').split('@')[0] || ''),
      ].filter(Boolean);

      const candidates = owners
        .map((owner) => {
          const id = String(owner?.id || '');
          const ownerName = normalizeText(owner?.getString?.('name') || owner?.name || '');
          const matchesName = userNames.some((u) => u && ownerName && (u === ownerName || u.includes(ownerName) || ownerName.includes(u)));
          return {
            id,
            units: ownerUnits.get(id) || 0,
            preferredType: String(owner?.getString?.('type') || owner?.type || '') === 'CLIENTE',
            owner,
            matchesName,
          };
        })
        .filter((row) => row.matchesName && row.units > 0)
        .sort((a, b) => {
          if (a.preferredType !== b.preferredType) return a.preferredType ? -1 : 1;
          return b.units - a.units;
        });

      ownerId = String(candidates[0]?.id || '');
    }

    if (!ownerId) {
      e.json(200, {
        owner: null,
        properties: [],
      });
      return;
    }

    const owner = ownerId ? $app.findRecordById('third_parties', ownerId) : null;
    const directPropIds = new Set(Array.isArray(auth?.getStringSlice?.('property_ids')) ? auth.getStringSlice('property_ids') : []);
    const ownerProps = properties
      .filter((property) => {
        if (directPropIds.size > 0 && directPropIds.has(String(property?.id || ''))) return true;
        if (!ownerId) return false;
        const pOwner = String(property?.getString?.('owner_id') || property?.owner_id || '');
        const pOcc = String(property?.getString?.('occupant_id') || property?.occupant_id || '');
        return pOwner === ownerId || pOcc === ownerId;
      })
      .map((property) => ({
        id: String(property?.id || ''),
        code: String(property?.getString?.('code') || property?.code || ''),
        name: String(property?.getString?.('name') || property?.name || ''),
        matricula_inmobiliaria: String(property?.getString?.('matricula_inmobiliaria') || property?.matricula_inmobiliaria || ''),
        assigned_parking: String(property?.getString?.('assigned_parking') || property?.assigned_parking || ''),
        owner_id: String(property?.getString?.('owner_id') || ''),
      }));

    e.json(200, {
      mobileUser: isMobileAuth ? {
        id: String(auth?.id || ''),
        resident_type: String(auth?.getString?.('resident_type') || 'PROPIETARIO'),
        can_view_billing: auth?.getBool?.('can_view_billing') !== false,
        can_vote: auth?.getBool?.('can_vote') === true,
        expires_at: String(auth?.getString?.('expires_at') || ''),
      } : null,
      owner: owner ? {
        id: ownerId,
        name: String(owner?.getString?.('name') || owner?.name || ''),
        docNumber: String(owner?.getString?.('doc_number') || owner?.doc_number || ''),
      } : null,
      properties: ownerProps,
    });
  } catch (err) {
    e.json(500, { message: 'No se pudo resolver el contexto del propietario: ' + String(err) });
  }
});

/**
 * Registro seguro de residentes móviles en ph_mobile_users.
 * Evita Mass Assignment: resuelve en servidor third_party_id, property_ids,
 * resident_type (PROPIETARIO vs INQUILINO) y permisos can_vote / can_view_billing.
 */
routerAdd('POST', '/api/public/mobile-register', (e) => {
  try {
    const normalizeDoc = (value) => String(value || '').replace(/[^0-9A-Za-z]/g, '').toUpperCase();
    const info = e.requestInfo();
    const body = info?.body || {};
    const docNum = normalizeDoc(body.documentNumber || body.document_number || body.doc_number || '');
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const phone = String(body.phone || '').trim();

    if (!docNum || !email || password.length < 8) {
      return e.json(400, { message: 'Documento, correo y contraseña (mín. 8 caracteres) son obligatorios.' });
    }

    const thirdParties = $app.findRecordsByFilter('third_parties', 'active=true', 'name', 2000, 0) || [];
    const person = thirdParties.find((tp) => normalizeDoc(tp?.getString?.('doc_number') || '') === docNum);
    if (!person) {
      return e.json(404, { message: 'No existe un propietario o inquilino activo con esa identificación.' });
    }

    const properties = $app.findRecordsByFilter('ph_properties', 'active=true', 'code', 2000, 0) || [];
    const ownerProps = properties.filter((p) => String(p?.getString?.('owner_id') || '') === person.id);
    const tenantProps = properties.filter((p) => String(p?.getString?.('occupant_id') || '') === person.id);
    const allMatchedProps = ownerProps.length ? ownerProps : tenantProps;

    if (!allMatchedProps.length) {
      return e.json(404, { message: 'La identificación no tiene unidades activas asignadas.' });
    }

    const existing = $app.findRecordsByFilter(
      'ph_mobile_users',
      `third_party_id = "${person.id}" || doc_number = "${docNum}"`,
      '-id', 1, 0
    ) || [];
    if (existing.length > 0) {
      return e.json(409, { message: 'Este residente ya tiene una cuenta móvil registrada.' });
    }

    const isOwner = ownerProps.length > 0;
    const mobCol = $app.findCollectionByNameOrId('ph_mobile_users');
    const rec = new Record(mobCol, {
      email,
      full_name: String(person.getString('name') || ''),
      doc_number: docNum,
      phone,
      resident_type: isOwner ? 'PROPIETARIO' : 'INQUILINO',
      third_party_id: person.id,
      property_ids: allMatchedProps.map((p) => p.id),
      can_view_billing: isOwner,
      can_vote: isOwner,
      active: true,
      expires_at: '',
    });
    rec.setPassword(password);
    $app.save(rec);

    return e.json(201, {
      ok: true,
      id: rec.id,
      resident_type: rec.getString('resident_type'),
      propertiesCount: allMatchedProps.length,
    });
  } catch (err) {
    return e.json(500, { message: 'No se pudo completar el registro móvil: ' + String(err) });
  }
});