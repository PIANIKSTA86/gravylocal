import{g as _a,c as wt}from"./_commonjsHelpers-Cpj98o6Y.js";import{c as It}from"./main-DQ2h5Hj1.js";import"./style-bFom1tpi.js";function yt(S){throw new Error('Could not dynamically require "'+S+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var ra={exports:{}};/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/(function(S,H){(function(n){S.exports=n()})(function(){return function n(y,f,t){function r(u,d){if(!f[u]){if(!y[u]){var h=typeof yt=="function"&&yt;if(!d&&h)return h(u,!0);if(i)return i(u,!0);var v=new Error("Cannot find module '"+u+"'");throw v.code="MODULE_NOT_FOUND",v}var c=f[u]={exports:{}};y[u][0].call(c.exports,function(m){var s=y[u][1][m];return r(s||m)},c,c.exports,n,y,f,t)}return f[u].exports}for(var i=typeof yt=="function"&&yt,o=0;o<t.length;o++)r(t[o]);return r}({1:[function(n,y,f){var t=n("./utils"),r=n("./support"),i="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";f.encode=function(o){for(var u,d,h,v,c,m,s,p=[],l=0,x=o.length,E=x,A=t.getTypeOf(o)!=="string";l<o.length;)E=x-l,h=A?(u=o[l++],d=l<x?o[l++]:0,l<x?o[l++]:0):(u=o.charCodeAt(l++),d=l<x?o.charCodeAt(l++):0,l<x?o.charCodeAt(l++):0),v=u>>2,c=(3&u)<<4|d>>4,m=1<E?(15&d)<<2|h>>6:64,s=2<E?63&h:64,p.push(i.charAt(v)+i.charAt(c)+i.charAt(m)+i.charAt(s));return p.join("")},f.decode=function(o){var u,d,h,v,c,m,s=0,p=0,l="data:";if(o.substr(0,l.length)===l)throw new Error("Invalid base64 input, it looks like a data url.");var x,E=3*(o=o.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(o.charAt(o.length-1)===i.charAt(64)&&E--,o.charAt(o.length-2)===i.charAt(64)&&E--,E%1!=0)throw new Error("Invalid base64 input, bad content length.");for(x=r.uint8array?new Uint8Array(0|E):new Array(0|E);s<o.length;)u=i.indexOf(o.charAt(s++))<<2|(v=i.indexOf(o.charAt(s++)))>>4,d=(15&v)<<4|(c=i.indexOf(o.charAt(s++)))>>2,h=(3&c)<<6|(m=i.indexOf(o.charAt(s++))),x[p++]=u,c!==64&&(x[p++]=d),m!==64&&(x[p++]=h);return x}},{"./support":30,"./utils":32}],2:[function(n,y,f){var t=n("./external"),r=n("./stream/DataWorker"),i=n("./stream/Crc32Probe"),o=n("./stream/DataLengthProbe");function u(d,h,v,c,m){this.compressedSize=d,this.uncompressedSize=h,this.crc32=v,this.compression=c,this.compressedContent=m}u.prototype={getContentWorker:function(){var d=new r(t.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new o("data_length")),h=this;return d.on("end",function(){if(this.streamInfo.data_length!==h.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),d},getCompressedWorker:function(){return new r(t.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},u.createWorkerFrom=function(d,h,v){return d.pipe(new i).pipe(new o("uncompressedSize")).pipe(h.compressWorker(v)).pipe(new o("compressedSize")).withStreamInfo("compression",h)},y.exports=u},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(n,y,f){var t=n("./stream/GenericWorker");f.STORE={magic:"\0\0",compressWorker:function(){return new t("STORE compression")},uncompressWorker:function(){return new t("STORE decompression")}},f.DEFLATE=n("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(n,y,f){var t=n("./utils"),r=function(){for(var i,o=[],u=0;u<256;u++){i=u;for(var d=0;d<8;d++)i=1&i?3988292384^i>>>1:i>>>1;o[u]=i}return o}();y.exports=function(i,o){return i!==void 0&&i.length?t.getTypeOf(i)!=="string"?function(u,d,h,v){var c=r,m=v+h;u^=-1;for(var s=v;s<m;s++)u=u>>>8^c[255&(u^d[s])];return-1^u}(0|o,i,i.length,0):function(u,d,h,v){var c=r,m=v+h;u^=-1;for(var s=v;s<m;s++)u=u>>>8^c[255&(u^d.charCodeAt(s))];return-1^u}(0|o,i,i.length,0):0}},{"./utils":32}],5:[function(n,y,f){f.base64=!1,f.binary=!1,f.dir=!1,f.createFolders=!0,f.date=null,f.compression=null,f.compressionOptions=null,f.comment=null,f.unixPermissions=null,f.dosPermissions=null},{}],6:[function(n,y,f){var t=null;t=typeof Promise<"u"?Promise:n("lie"),y.exports={Promise:t}},{lie:37}],7:[function(n,y,f){var t=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",r=n("pako"),i=n("./utils"),o=n("./stream/GenericWorker"),u=t?"uint8array":"array";function d(h,v){o.call(this,"FlateWorker/"+h),this._pako=null,this._pakoAction=h,this._pakoOptions=v,this.meta={}}f.magic="\b\0",i.inherits(d,o),d.prototype.processChunk=function(h){this.meta=h.meta,this._pako===null&&this._createPako(),this._pako.push(i.transformTo(u,h.data),!1)},d.prototype.flush=function(){o.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},d.prototype.cleanUp=function(){o.prototype.cleanUp.call(this),this._pako=null},d.prototype._createPako=function(){this._pako=new r[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var h=this;this._pako.onData=function(v){h.push({data:v,meta:h.meta})}},f.compressWorker=function(h){return new d("Deflate",h)},f.uncompressWorker=function(){return new d("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(n,y,f){function t(c,m){var s,p="";for(s=0;s<m;s++)p+=String.fromCharCode(255&c),c>>>=8;return p}function r(c,m,s,p,l,x){var E,A,w=c.file,R=c.compression,D=x!==u.utf8encode,O=i.transformTo("string",x(w.name)),I=i.transformTo("string",u.utf8encode(w.name)),F=w.comment,L=i.transformTo("string",x(F)),g=i.transformTo("string",u.utf8encode(F)),T=I.length!==w.name.length,a=g.length!==F.length,P="",te="",N="",K=w.dir,j=w.date,ee={crc32:0,compressedSize:0,uncompressedSize:0};m&&!s||(ee.crc32=c.crc32,ee.compressedSize=c.compressedSize,ee.uncompressedSize=c.uncompressedSize);var C=0;m&&(C|=8),D||!T&&!a||(C|=2048);var $=0,ae=0;K&&($|=16),l==="UNIX"?(ae=798,$|=function(Z,fe){var ke=Z;return Z||(ke=fe?16893:33204),(65535&ke)<<16}(w.unixPermissions,K)):(ae=20,$|=function(Z){return 63&(Z||0)}(w.dosPermissions)),E=j.getUTCHours(),E<<=6,E|=j.getUTCMinutes(),E<<=5,E|=j.getUTCSeconds()/2,A=j.getUTCFullYear()-1980,A<<=4,A|=j.getUTCMonth()+1,A<<=5,A|=j.getUTCDate(),T&&(te=t(1,1)+t(d(O),4)+I,P+="up"+t(te.length,2)+te),a&&(N=t(1,1)+t(d(L),4)+g,P+="uc"+t(N.length,2)+N);var J="";return J+=`
\0`,J+=t(C,2),J+=R.magic,J+=t(E,2),J+=t(A,2),J+=t(ee.crc32,4),J+=t(ee.compressedSize,4),J+=t(ee.uncompressedSize,4),J+=t(O.length,2),J+=t(P.length,2),{fileRecord:h.LOCAL_FILE_HEADER+J+O+P,dirRecord:h.CENTRAL_FILE_HEADER+t(ae,2)+J+t(L.length,2)+"\0\0\0\0"+t($,4)+t(p,4)+O+P+L}}var i=n("../utils"),o=n("../stream/GenericWorker"),u=n("../utf8"),d=n("../crc32"),h=n("../signature");function v(c,m,s,p){o.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=m,this.zipPlatform=s,this.encodeFileName=p,this.streamFiles=c,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}i.inherits(v,o),v.prototype.push=function(c){var m=c.meta.percent||0,s=this.entriesCount,p=this._sources.length;this.accumulate?this.contentBuffer.push(c):(this.bytesWritten+=c.data.length,o.prototype.push.call(this,{data:c.data,meta:{currentFile:this.currentFile,percent:s?(m+100*(s-p-1))/s:100}}))},v.prototype.openedSource=function(c){this.currentSourceOffset=this.bytesWritten,this.currentFile=c.file.name;var m=this.streamFiles&&!c.file.dir;if(m){var s=r(c,m,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:s.fileRecord,meta:{percent:0}})}else this.accumulate=!0},v.prototype.closedSource=function(c){this.accumulate=!1;var m=this.streamFiles&&!c.file.dir,s=r(c,m,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(s.dirRecord),m)this.push({data:function(p){return h.DATA_DESCRIPTOR+t(p.crc32,4)+t(p.compressedSize,4)+t(p.uncompressedSize,4)}(c),meta:{percent:100}});else for(this.push({data:s.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},v.prototype.flush=function(){for(var c=this.bytesWritten,m=0;m<this.dirRecords.length;m++)this.push({data:this.dirRecords[m],meta:{percent:100}});var s=this.bytesWritten-c,p=function(l,x,E,A,w){var R=i.transformTo("string",w(A));return h.CENTRAL_DIRECTORY_END+"\0\0\0\0"+t(l,2)+t(l,2)+t(x,4)+t(E,4)+t(R.length,2)+R}(this.dirRecords.length,s,c,this.zipComment,this.encodeFileName);this.push({data:p,meta:{percent:100}})},v.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},v.prototype.registerPrevious=function(c){this._sources.push(c);var m=this;return c.on("data",function(s){m.processChunk(s)}),c.on("end",function(){m.closedSource(m.previous.streamInfo),m._sources.length?m.prepareNextSource():m.end()}),c.on("error",function(s){m.error(s)}),this},v.prototype.resume=function(){return!!o.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},v.prototype.error=function(c){var m=this._sources;if(!o.prototype.error.call(this,c))return!1;for(var s=0;s<m.length;s++)try{m[s].error(c)}catch{}return!0},v.prototype.lock=function(){o.prototype.lock.call(this);for(var c=this._sources,m=0;m<c.length;m++)c[m].lock()},y.exports=v},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(n,y,f){var t=n("../compressions"),r=n("./ZipFileWorker");f.generateWorker=function(i,o,u){var d=new r(o.streamFiles,u,o.platform,o.encodeFileName),h=0;try{i.forEach(function(v,c){h++;var m=function(x,E){var A=x||E,w=t[A];if(!w)throw new Error(A+" is not a valid compression method !");return w}(c.options.compression,o.compression),s=c.options.compressionOptions||o.compressionOptions||{},p=c.dir,l=c.date;c._compressWorker(m,s).withStreamInfo("file",{name:v,dir:p,date:l,comment:c.comment||"",unixPermissions:c.unixPermissions,dosPermissions:c.dosPermissions}).pipe(d)}),d.entriesCount=h}catch(v){d.error(v)}return d}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(n,y,f){function t(){if(!(this instanceof t))return new t;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var r=new t;for(var i in this)typeof this[i]!="function"&&(r[i]=this[i]);return r}}(t.prototype=n("./object")).loadAsync=n("./load"),t.support=n("./support"),t.defaults=n("./defaults"),t.version="3.10.1",t.loadAsync=function(r,i){return new t().loadAsync(r,i)},t.external=n("./external"),y.exports=t},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(n,y,f){var t=n("./utils"),r=n("./external"),i=n("./utf8"),o=n("./zipEntries"),u=n("./stream/Crc32Probe"),d=n("./nodejsUtils");function h(v){return new r.Promise(function(c,m){var s=v.decompressed.getContentWorker().pipe(new u);s.on("error",function(p){m(p)}).on("end",function(){s.streamInfo.crc32!==v.decompressed.crc32?m(new Error("Corrupted zip : CRC32 mismatch")):c()}).resume()})}y.exports=function(v,c){var m=this;return c=t.extend(c||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:i.utf8decode}),d.isNode&&d.isStream(v)?r.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):t.prepareContent("the loaded zip file",v,!0,c.optimizedBinaryString,c.base64).then(function(s){var p=new o(c);return p.load(s),p}).then(function(s){var p=[r.Promise.resolve(s)],l=s.files;if(c.checkCRC32)for(var x=0;x<l.length;x++)p.push(h(l[x]));return r.Promise.all(p)}).then(function(s){for(var p=s.shift(),l=p.files,x=0;x<l.length;x++){var E=l[x],A=E.fileNameStr,w=t.resolve(E.fileNameStr);m.file(w,E.decompressed,{binary:!0,optimizedBinaryString:!0,date:E.date,dir:E.dir,comment:E.fileCommentStr.length?E.fileCommentStr:null,unixPermissions:E.unixPermissions,dosPermissions:E.dosPermissions,createFolders:c.createFolders}),E.dir||(m.file(w).unsafeOriginalName=A)}return p.zipComment.length&&(m.comment=p.zipComment),m})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(n,y,f){var t=n("../utils"),r=n("../stream/GenericWorker");function i(o,u){r.call(this,"Nodejs stream input adapter for "+o),this._upstreamEnded=!1,this._bindStream(u)}t.inherits(i,r),i.prototype._bindStream=function(o){var u=this;(this._stream=o).pause(),o.on("data",function(d){u.push({data:d,meta:{percent:0}})}).on("error",function(d){u.isPaused?this.generatedError=d:u.error(d)}).on("end",function(){u.isPaused?u._upstreamEnded=!0:u.end()})},i.prototype.pause=function(){return!!r.prototype.pause.call(this)&&(this._stream.pause(),!0)},i.prototype.resume=function(){return!!r.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},y.exports=i},{"../stream/GenericWorker":28,"../utils":32}],13:[function(n,y,f){var t=n("readable-stream").Readable;function r(i,o,u){t.call(this,o),this._helper=i;var d=this;i.on("data",function(h,v){d.push(h)||d._helper.pause(),u&&u(v)}).on("error",function(h){d.emit("error",h)}).on("end",function(){d.push(null)})}n("../utils").inherits(r,t),r.prototype._read=function(){this._helper.resume()},y.exports=r},{"../utils":32,"readable-stream":16}],14:[function(n,y,f){y.exports={isNode:typeof Buffer<"u",newBufferFrom:function(t,r){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(t,r);if(typeof t=="number")throw new Error('The "data" argument must not be a number');return new Buffer(t,r)},allocBuffer:function(t){if(Buffer.alloc)return Buffer.alloc(t);var r=new Buffer(t);return r.fill(0),r},isBuffer:function(t){return Buffer.isBuffer(t)},isStream:function(t){return t&&typeof t.on=="function"&&typeof t.pause=="function"&&typeof t.resume=="function"}}},{}],15:[function(n,y,f){function t(w,R,D){var O,I=i.getTypeOf(R),F=i.extend(D||{},d);F.date=F.date||new Date,F.compression!==null&&(F.compression=F.compression.toUpperCase()),typeof F.unixPermissions=="string"&&(F.unixPermissions=parseInt(F.unixPermissions,8)),F.unixPermissions&&16384&F.unixPermissions&&(F.dir=!0),F.dosPermissions&&16&F.dosPermissions&&(F.dir=!0),F.dir&&(w=l(w)),F.createFolders&&(O=p(w))&&x.call(this,O,!0);var L=I==="string"&&F.binary===!1&&F.base64===!1;D&&D.binary!==void 0||(F.binary=!L),(R instanceof h&&R.uncompressedSize===0||F.dir||!R||R.length===0)&&(F.base64=!1,F.binary=!0,R="",F.compression="STORE",I="string");var g=null;g=R instanceof h||R instanceof o?R:m.isNode&&m.isStream(R)?new s(w,R):i.prepareContent(w,R,F.binary,F.optimizedBinaryString,F.base64);var T=new v(w,g,F);this.files[w]=T}var r=n("./utf8"),i=n("./utils"),o=n("./stream/GenericWorker"),u=n("./stream/StreamHelper"),d=n("./defaults"),h=n("./compressedObject"),v=n("./zipObject"),c=n("./generate"),m=n("./nodejsUtils"),s=n("./nodejs/NodejsStreamInputAdapter"),p=function(w){w.slice(-1)==="/"&&(w=w.substring(0,w.length-1));var R=w.lastIndexOf("/");return 0<R?w.substring(0,R):""},l=function(w){return w.slice(-1)!=="/"&&(w+="/"),w},x=function(w,R){return R=R!==void 0?R:d.createFolders,w=l(w),this.files[w]||t.call(this,w,null,{dir:!0,createFolders:R}),this.files[w]};function E(w){return Object.prototype.toString.call(w)==="[object RegExp]"}var A={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(w){var R,D,O;for(R in this.files)O=this.files[R],(D=R.slice(this.root.length,R.length))&&R.slice(0,this.root.length)===this.root&&w(D,O)},filter:function(w){var R=[];return this.forEach(function(D,O){w(D,O)&&R.push(O)}),R},file:function(w,R,D){if(arguments.length!==1)return w=this.root+w,t.call(this,w,R,D),this;if(E(w)){var O=w;return this.filter(function(F,L){return!L.dir&&O.test(F)})}var I=this.files[this.root+w];return I&&!I.dir?I:null},folder:function(w){if(!w)return this;if(E(w))return this.filter(function(I,F){return F.dir&&w.test(I)});var R=this.root+w,D=x.call(this,R),O=this.clone();return O.root=D.name,O},remove:function(w){w=this.root+w;var R=this.files[w];if(R||(w.slice(-1)!=="/"&&(w+="/"),R=this.files[w]),R&&!R.dir)delete this.files[w];else for(var D=this.filter(function(I,F){return F.name.slice(0,w.length)===w}),O=0;O<D.length;O++)delete this.files[D[O].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(w){var R,D={};try{if((D=i.extend(w||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:r.utf8encode})).type=D.type.toLowerCase(),D.compression=D.compression.toUpperCase(),D.type==="binarystring"&&(D.type="string"),!D.type)throw new Error("No output type specified.");i.checkSupport(D.type),D.platform!=="darwin"&&D.platform!=="freebsd"&&D.platform!=="linux"&&D.platform!=="sunos"||(D.platform="UNIX"),D.platform==="win32"&&(D.platform="DOS");var O=D.comment||this.comment||"";R=c.generateWorker(this,D,O)}catch(I){(R=new o("error")).error(I)}return new u(R,D.type||"string",D.mimeType)},generateAsync:function(w,R){return this.generateInternalStream(w).accumulate(R)},generateNodeStream:function(w,R){return(w=w||{}).type||(w.type="nodebuffer"),this.generateInternalStream(w).toNodejsStream(R)}};y.exports=A},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(n,y,f){y.exports=n("stream")},{stream:void 0}],17:[function(n,y,f){var t=n("./DataReader");function r(i){t.call(this,i);for(var o=0;o<this.data.length;o++)i[o]=255&i[o]}n("../utils").inherits(r,t),r.prototype.byteAt=function(i){return this.data[this.zero+i]},r.prototype.lastIndexOfSignature=function(i){for(var o=i.charCodeAt(0),u=i.charCodeAt(1),d=i.charCodeAt(2),h=i.charCodeAt(3),v=this.length-4;0<=v;--v)if(this.data[v]===o&&this.data[v+1]===u&&this.data[v+2]===d&&this.data[v+3]===h)return v-this.zero;return-1},r.prototype.readAndCheckSignature=function(i){var o=i.charCodeAt(0),u=i.charCodeAt(1),d=i.charCodeAt(2),h=i.charCodeAt(3),v=this.readData(4);return o===v[0]&&u===v[1]&&d===v[2]&&h===v[3]},r.prototype.readData=function(i){if(this.checkOffset(i),i===0)return[];var o=this.data.slice(this.zero+this.index,this.zero+this.index+i);return this.index+=i,o},y.exports=r},{"../utils":32,"./DataReader":18}],18:[function(n,y,f){var t=n("../utils");function r(i){this.data=i,this.length=i.length,this.index=0,this.zero=0}r.prototype={checkOffset:function(i){this.checkIndex(this.index+i)},checkIndex:function(i){if(this.length<this.zero+i||i<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+i+"). Corrupted zip ?")},setIndex:function(i){this.checkIndex(i),this.index=i},skip:function(i){this.setIndex(this.index+i)},byteAt:function(){},readInt:function(i){var o,u=0;for(this.checkOffset(i),o=this.index+i-1;o>=this.index;o--)u=(u<<8)+this.byteAt(o);return this.index+=i,u},readString:function(i){return t.transformTo("string",this.readData(i))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var i=this.readInt(4);return new Date(Date.UTC(1980+(i>>25&127),(i>>21&15)-1,i>>16&31,i>>11&31,i>>5&63,(31&i)<<1))}},y.exports=r},{"../utils":32}],19:[function(n,y,f){var t=n("./Uint8ArrayReader");function r(i){t.call(this,i)}n("../utils").inherits(r,t),r.prototype.readData=function(i){this.checkOffset(i);var o=this.data.slice(this.zero+this.index,this.zero+this.index+i);return this.index+=i,o},y.exports=r},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(n,y,f){var t=n("./DataReader");function r(i){t.call(this,i)}n("../utils").inherits(r,t),r.prototype.byteAt=function(i){return this.data.charCodeAt(this.zero+i)},r.prototype.lastIndexOfSignature=function(i){return this.data.lastIndexOf(i)-this.zero},r.prototype.readAndCheckSignature=function(i){return i===this.readData(4)},r.prototype.readData=function(i){this.checkOffset(i);var o=this.data.slice(this.zero+this.index,this.zero+this.index+i);return this.index+=i,o},y.exports=r},{"../utils":32,"./DataReader":18}],21:[function(n,y,f){var t=n("./ArrayReader");function r(i){t.call(this,i)}n("../utils").inherits(r,t),r.prototype.readData=function(i){if(this.checkOffset(i),i===0)return new Uint8Array(0);var o=this.data.subarray(this.zero+this.index,this.zero+this.index+i);return this.index+=i,o},y.exports=r},{"../utils":32,"./ArrayReader":17}],22:[function(n,y,f){var t=n("../utils"),r=n("../support"),i=n("./ArrayReader"),o=n("./StringReader"),u=n("./NodeBufferReader"),d=n("./Uint8ArrayReader");y.exports=function(h){var v=t.getTypeOf(h);return t.checkSupport(v),v!=="string"||r.uint8array?v==="nodebuffer"?new u(h):r.uint8array?new d(t.transformTo("uint8array",h)):new i(t.transformTo("array",h)):new o(h)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(n,y,f){f.LOCAL_FILE_HEADER="PK",f.CENTRAL_FILE_HEADER="PK",f.CENTRAL_DIRECTORY_END="PK",f.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",f.ZIP64_CENTRAL_DIRECTORY_END="PK",f.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(n,y,f){var t=n("./GenericWorker"),r=n("../utils");function i(o){t.call(this,"ConvertWorker to "+o),this.destType=o}r.inherits(i,t),i.prototype.processChunk=function(o){this.push({data:r.transformTo(this.destType,o.data),meta:o.meta})},y.exports=i},{"../utils":32,"./GenericWorker":28}],25:[function(n,y,f){var t=n("./GenericWorker"),r=n("../crc32");function i(){t.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}n("../utils").inherits(i,t),i.prototype.processChunk=function(o){this.streamInfo.crc32=r(o.data,this.streamInfo.crc32||0),this.push(o)},y.exports=i},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(n,y,f){var t=n("../utils"),r=n("./GenericWorker");function i(o){r.call(this,"DataLengthProbe for "+o),this.propName=o,this.withStreamInfo(o,0)}t.inherits(i,r),i.prototype.processChunk=function(o){if(o){var u=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=u+o.data.length}r.prototype.processChunk.call(this,o)},y.exports=i},{"../utils":32,"./GenericWorker":28}],27:[function(n,y,f){var t=n("../utils"),r=n("./GenericWorker");function i(o){r.call(this,"DataWorker");var u=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,o.then(function(d){u.dataIsReady=!0,u.data=d,u.max=d&&d.length||0,u.type=t.getTypeOf(d),u.isPaused||u._tickAndRepeat()},function(d){u.error(d)})}t.inherits(i,r),i.prototype.cleanUp=function(){r.prototype.cleanUp.call(this),this.data=null},i.prototype.resume=function(){return!!r.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,t.delay(this._tickAndRepeat,[],this)),!0)},i.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(t.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},i.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var o=null,u=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":o=this.data.substring(this.index,u);break;case"uint8array":o=this.data.subarray(this.index,u);break;case"array":case"nodebuffer":o=this.data.slice(this.index,u)}return this.index=u,this.push({data:o,meta:{percent:this.max?this.index/this.max*100:0}})},y.exports=i},{"../utils":32,"./GenericWorker":28}],28:[function(n,y,f){function t(r){this.name=r||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}t.prototype={push:function(r){this.emit("data",r)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(r){this.emit("error",r)}return!0},error:function(r){return!this.isFinished&&(this.isPaused?this.generatedError=r:(this.isFinished=!0,this.emit("error",r),this.previous&&this.previous.error(r),this.cleanUp()),!0)},on:function(r,i){return this._listeners[r].push(i),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(r,i){if(this._listeners[r])for(var o=0;o<this._listeners[r].length;o++)this._listeners[r][o].call(this,i)},pipe:function(r){return r.registerPrevious(this)},registerPrevious:function(r){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=r.streamInfo,this.mergeStreamInfo(),this.previous=r;var i=this;return r.on("data",function(o){i.processChunk(o)}),r.on("end",function(){i.end()}),r.on("error",function(o){i.error(o)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var r=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),r=!0),this.previous&&this.previous.resume(),!r},flush:function(){},processChunk:function(r){this.push(r)},withStreamInfo:function(r,i){return this.extraStreamInfo[r]=i,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var r in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,r)&&(this.streamInfo[r]=this.extraStreamInfo[r])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var r="Worker "+this.name;return this.previous?this.previous+" -> "+r:r}},y.exports=t},{}],29:[function(n,y,f){var t=n("../utils"),r=n("./ConvertWorker"),i=n("./GenericWorker"),o=n("../base64"),u=n("../support"),d=n("../external"),h=null;if(u.nodestream)try{h=n("../nodejs/NodejsStreamOutputAdapter")}catch{}function v(m,s){return new d.Promise(function(p,l){var x=[],E=m._internalType,A=m._outputType,w=m._mimeType;m.on("data",function(R,D){x.push(R),s&&s(D)}).on("error",function(R){x=[],l(R)}).on("end",function(){try{var R=function(D,O,I){switch(D){case"blob":return t.newBlob(t.transformTo("arraybuffer",O),I);case"base64":return o.encode(O);default:return t.transformTo(D,O)}}(A,function(D,O){var I,F=0,L=null,g=0;for(I=0;I<O.length;I++)g+=O[I].length;switch(D){case"string":return O.join("");case"array":return Array.prototype.concat.apply([],O);case"uint8array":for(L=new Uint8Array(g),I=0;I<O.length;I++)L.set(O[I],F),F+=O[I].length;return L;case"nodebuffer":return Buffer.concat(O);default:throw new Error("concat : unsupported type '"+D+"'")}}(E,x),w);p(R)}catch(D){l(D)}x=[]}).resume()})}function c(m,s,p){var l=s;switch(s){case"blob":case"arraybuffer":l="uint8array";break;case"base64":l="string"}try{this._internalType=l,this._outputType=s,this._mimeType=p,t.checkSupport(l),this._worker=m.pipe(new r(l)),m.lock()}catch(x){this._worker=new i("error"),this._worker.error(x)}}c.prototype={accumulate:function(m){return v(this,m)},on:function(m,s){var p=this;return m==="data"?this._worker.on(m,function(l){s.call(p,l.data,l.meta)}):this._worker.on(m,function(){t.delay(s,arguments,p)}),this},resume:function(){return t.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(m){if(t.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new h(this,{objectMode:this._outputType!=="nodebuffer"},m)}},y.exports=c},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(n,y,f){if(f.base64=!0,f.array=!0,f.string=!0,f.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",f.nodebuffer=typeof Buffer<"u",f.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")f.blob=!1;else{var t=new ArrayBuffer(0);try{f.blob=new Blob([t],{type:"application/zip"}).size===0}catch{try{var r=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);r.append(t),f.blob=r.getBlob("application/zip").size===0}catch{f.blob=!1}}}try{f.nodestream=!!n("readable-stream").Readable}catch{f.nodestream=!1}},{"readable-stream":16}],31:[function(n,y,f){for(var t=n("./utils"),r=n("./support"),i=n("./nodejsUtils"),o=n("./stream/GenericWorker"),u=new Array(256),d=0;d<256;d++)u[d]=252<=d?6:248<=d?5:240<=d?4:224<=d?3:192<=d?2:1;u[254]=u[254]=1;function h(){o.call(this,"utf-8 decode"),this.leftOver=null}function v(){o.call(this,"utf-8 encode")}f.utf8encode=function(c){return r.nodebuffer?i.newBufferFrom(c,"utf-8"):function(m){var s,p,l,x,E,A=m.length,w=0;for(x=0;x<A;x++)(64512&(p=m.charCodeAt(x)))==55296&&x+1<A&&(64512&(l=m.charCodeAt(x+1)))==56320&&(p=65536+(p-55296<<10)+(l-56320),x++),w+=p<128?1:p<2048?2:p<65536?3:4;for(s=r.uint8array?new Uint8Array(w):new Array(w),x=E=0;E<w;x++)(64512&(p=m.charCodeAt(x)))==55296&&x+1<A&&(64512&(l=m.charCodeAt(x+1)))==56320&&(p=65536+(p-55296<<10)+(l-56320),x++),p<128?s[E++]=p:(p<2048?s[E++]=192|p>>>6:(p<65536?s[E++]=224|p>>>12:(s[E++]=240|p>>>18,s[E++]=128|p>>>12&63),s[E++]=128|p>>>6&63),s[E++]=128|63&p);return s}(c)},f.utf8decode=function(c){return r.nodebuffer?t.transformTo("nodebuffer",c).toString("utf-8"):function(m){var s,p,l,x,E=m.length,A=new Array(2*E);for(s=p=0;s<E;)if((l=m[s++])<128)A[p++]=l;else if(4<(x=u[l]))A[p++]=65533,s+=x-1;else{for(l&=x===2?31:x===3?15:7;1<x&&s<E;)l=l<<6|63&m[s++],x--;1<x?A[p++]=65533:l<65536?A[p++]=l:(l-=65536,A[p++]=55296|l>>10&1023,A[p++]=56320|1023&l)}return A.length!==p&&(A.subarray?A=A.subarray(0,p):A.length=p),t.applyFromCharCode(A)}(c=t.transformTo(r.uint8array?"uint8array":"array",c))},t.inherits(h,o),h.prototype.processChunk=function(c){var m=t.transformTo(r.uint8array?"uint8array":"array",c.data);if(this.leftOver&&this.leftOver.length){if(r.uint8array){var s=m;(m=new Uint8Array(s.length+this.leftOver.length)).set(this.leftOver,0),m.set(s,this.leftOver.length)}else m=this.leftOver.concat(m);this.leftOver=null}var p=function(x,E){var A;for((E=E||x.length)>x.length&&(E=x.length),A=E-1;0<=A&&(192&x[A])==128;)A--;return A<0||A===0?E:A+u[x[A]]>E?A:E}(m),l=m;p!==m.length&&(r.uint8array?(l=m.subarray(0,p),this.leftOver=m.subarray(p,m.length)):(l=m.slice(0,p),this.leftOver=m.slice(p,m.length))),this.push({data:f.utf8decode(l),meta:c.meta})},h.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:f.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},f.Utf8DecodeWorker=h,t.inherits(v,o),v.prototype.processChunk=function(c){this.push({data:f.utf8encode(c.data),meta:c.meta})},f.Utf8EncodeWorker=v},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(n,y,f){var t=n("./support"),r=n("./base64"),i=n("./nodejsUtils"),o=n("./external");function u(s){return s}function d(s,p){for(var l=0;l<s.length;++l)p[l]=255&s.charCodeAt(l);return p}n("setimmediate"),f.newBlob=function(s,p){f.checkSupport("blob");try{return new Blob([s],{type:p})}catch{try{var l=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return l.append(s),l.getBlob(p)}catch{throw new Error("Bug : can't construct the Blob.")}}};var h={stringifyByChunk:function(s,p,l){var x=[],E=0,A=s.length;if(A<=l)return String.fromCharCode.apply(null,s);for(;E<A;)p==="array"||p==="nodebuffer"?x.push(String.fromCharCode.apply(null,s.slice(E,Math.min(E+l,A)))):x.push(String.fromCharCode.apply(null,s.subarray(E,Math.min(E+l,A)))),E+=l;return x.join("")},stringifyByChar:function(s){for(var p="",l=0;l<s.length;l++)p+=String.fromCharCode(s[l]);return p},applyCanBeUsed:{uint8array:function(){try{return t.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}}(),nodebuffer:function(){try{return t.nodebuffer&&String.fromCharCode.apply(null,i.allocBuffer(1)).length===1}catch{return!1}}()}};function v(s){var p=65536,l=f.getTypeOf(s),x=!0;if(l==="uint8array"?x=h.applyCanBeUsed.uint8array:l==="nodebuffer"&&(x=h.applyCanBeUsed.nodebuffer),x)for(;1<p;)try{return h.stringifyByChunk(s,l,p)}catch{p=Math.floor(p/2)}return h.stringifyByChar(s)}function c(s,p){for(var l=0;l<s.length;l++)p[l]=s[l];return p}f.applyFromCharCode=v;var m={};m.string={string:u,array:function(s){return d(s,new Array(s.length))},arraybuffer:function(s){return m.string.uint8array(s).buffer},uint8array:function(s){return d(s,new Uint8Array(s.length))},nodebuffer:function(s){return d(s,i.allocBuffer(s.length))}},m.array={string:v,array:u,arraybuffer:function(s){return new Uint8Array(s).buffer},uint8array:function(s){return new Uint8Array(s)},nodebuffer:function(s){return i.newBufferFrom(s)}},m.arraybuffer={string:function(s){return v(new Uint8Array(s))},array:function(s){return c(new Uint8Array(s),new Array(s.byteLength))},arraybuffer:u,uint8array:function(s){return new Uint8Array(s)},nodebuffer:function(s){return i.newBufferFrom(new Uint8Array(s))}},m.uint8array={string:v,array:function(s){return c(s,new Array(s.length))},arraybuffer:function(s){return s.buffer},uint8array:u,nodebuffer:function(s){return i.newBufferFrom(s)}},m.nodebuffer={string:v,array:function(s){return c(s,new Array(s.length))},arraybuffer:function(s){return m.nodebuffer.uint8array(s).buffer},uint8array:function(s){return c(s,new Uint8Array(s.length))},nodebuffer:u},f.transformTo=function(s,p){if(p=p||"",!s)return p;f.checkSupport(s);var l=f.getTypeOf(p);return m[l][s](p)},f.resolve=function(s){for(var p=s.split("/"),l=[],x=0;x<p.length;x++){var E=p[x];E==="."||E===""&&x!==0&&x!==p.length-1||(E===".."?l.pop():l.push(E))}return l.join("/")},f.getTypeOf=function(s){return typeof s=="string"?"string":Object.prototype.toString.call(s)==="[object Array]"?"array":t.nodebuffer&&i.isBuffer(s)?"nodebuffer":t.uint8array&&s instanceof Uint8Array?"uint8array":t.arraybuffer&&s instanceof ArrayBuffer?"arraybuffer":void 0},f.checkSupport=function(s){if(!t[s.toLowerCase()])throw new Error(s+" is not supported by this platform")},f.MAX_VALUE_16BITS=65535,f.MAX_VALUE_32BITS=-1,f.pretty=function(s){var p,l,x="";for(l=0;l<(s||"").length;l++)x+="\\x"+((p=s.charCodeAt(l))<16?"0":"")+p.toString(16).toUpperCase();return x},f.delay=function(s,p,l){setImmediate(function(){s.apply(l||null,p||[])})},f.inherits=function(s,p){function l(){}l.prototype=p.prototype,s.prototype=new l},f.extend=function(){var s,p,l={};for(s=0;s<arguments.length;s++)for(p in arguments[s])Object.prototype.hasOwnProperty.call(arguments[s],p)&&l[p]===void 0&&(l[p]=arguments[s][p]);return l},f.prepareContent=function(s,p,l,x,E){return o.Promise.resolve(p).then(function(A){return t.blob&&(A instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(A))!==-1)&&typeof FileReader<"u"?new o.Promise(function(w,R){var D=new FileReader;D.onload=function(O){w(O.target.result)},D.onerror=function(O){R(O.target.error)},D.readAsArrayBuffer(A)}):A}).then(function(A){var w=f.getTypeOf(A);return w?(w==="arraybuffer"?A=f.transformTo("uint8array",A):w==="string"&&(E?A=r.decode(A):l&&x!==!0&&(A=function(R){return d(R,t.uint8array?new Uint8Array(R.length):new Array(R.length))}(A))),A):o.Promise.reject(new Error("Can't read the data of '"+s+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(n,y,f){var t=n("./reader/readerFor"),r=n("./utils"),i=n("./signature"),o=n("./zipEntry"),u=n("./support");function d(h){this.files=[],this.loadOptions=h}d.prototype={checkSignature:function(h){if(!this.reader.readAndCheckSignature(h)){this.reader.index-=4;var v=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+r.pretty(v)+", expected "+r.pretty(h)+")")}},isSignature:function(h,v){var c=this.reader.index;this.reader.setIndex(h);var m=this.reader.readString(4)===v;return this.reader.setIndex(c),m},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var h=this.reader.readData(this.zipCommentLength),v=u.uint8array?"uint8array":"array",c=r.transformTo(v,h);this.zipComment=this.loadOptions.decodeFileName(c)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var h,v,c,m=this.zip64EndOfCentralSize-44;0<m;)h=this.reader.readInt(2),v=this.reader.readInt(4),c=this.reader.readData(v),this.zip64ExtensibleData[h]={id:h,length:v,value:c}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var h,v;for(h=0;h<this.files.length;h++)v=this.files[h],this.reader.setIndex(v.localHeaderOffset),this.checkSignature(i.LOCAL_FILE_HEADER),v.readLocalPart(this.reader),v.handleUTF8(),v.processAttributes()},readCentralDir:function(){var h;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(i.CENTRAL_FILE_HEADER);)(h=new o({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(h);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var h=this.reader.lastIndexOfSignature(i.CENTRAL_DIRECTORY_END);if(h<0)throw this.isSignature(0,i.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(h);var v=h;if(this.checkSignature(i.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===r.MAX_VALUE_16BITS||this.diskWithCentralDirStart===r.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===r.MAX_VALUE_16BITS||this.centralDirRecords===r.MAX_VALUE_16BITS||this.centralDirSize===r.MAX_VALUE_32BITS||this.centralDirOffset===r.MAX_VALUE_32BITS){if(this.zip64=!0,(h=this.reader.lastIndexOfSignature(i.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(h),this.checkSignature(i.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,i.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(i.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(i.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var c=this.centralDirOffset+this.centralDirSize;this.zip64&&(c+=20,c+=12+this.zip64EndOfCentralSize);var m=v-c;if(0<m)this.isSignature(v,i.CENTRAL_FILE_HEADER)||(this.reader.zero=m);else if(m<0)throw new Error("Corrupted zip: missing "+Math.abs(m)+" bytes.")},prepareReader:function(h){this.reader=t(h)},load:function(h){this.prepareReader(h),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},y.exports=d},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(n,y,f){var t=n("./reader/readerFor"),r=n("./utils"),i=n("./compressedObject"),o=n("./crc32"),u=n("./utf8"),d=n("./compressions"),h=n("./support");function v(c,m){this.options=c,this.loadOptions=m}v.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(c){var m,s;if(c.skip(22),this.fileNameLength=c.readInt(2),s=c.readInt(2),this.fileName=c.readData(this.fileNameLength),c.skip(s),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((m=function(p){for(var l in d)if(Object.prototype.hasOwnProperty.call(d,l)&&d[l].magic===p)return d[l];return null}(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+r.pretty(this.compressionMethod)+" unknown (inner file : "+r.transformTo("string",this.fileName)+")");this.decompressed=new i(this.compressedSize,this.uncompressedSize,this.crc32,m,c.readData(this.compressedSize))},readCentralPart:function(c){this.versionMadeBy=c.readInt(2),c.skip(2),this.bitFlag=c.readInt(2),this.compressionMethod=c.readString(2),this.date=c.readDate(),this.crc32=c.readInt(4),this.compressedSize=c.readInt(4),this.uncompressedSize=c.readInt(4);var m=c.readInt(2);if(this.extraFieldsLength=c.readInt(2),this.fileCommentLength=c.readInt(2),this.diskNumberStart=c.readInt(2),this.internalFileAttributes=c.readInt(2),this.externalFileAttributes=c.readInt(4),this.localHeaderOffset=c.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");c.skip(m),this.readExtraFields(c),this.parseZIP64ExtraField(c),this.fileComment=c.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var c=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),c==0&&(this.dosPermissions=63&this.externalFileAttributes),c==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var c=t(this.extraFields[1].value);this.uncompressedSize===r.MAX_VALUE_32BITS&&(this.uncompressedSize=c.readInt(8)),this.compressedSize===r.MAX_VALUE_32BITS&&(this.compressedSize=c.readInt(8)),this.localHeaderOffset===r.MAX_VALUE_32BITS&&(this.localHeaderOffset=c.readInt(8)),this.diskNumberStart===r.MAX_VALUE_32BITS&&(this.diskNumberStart=c.readInt(4))}},readExtraFields:function(c){var m,s,p,l=c.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});c.index+4<l;)m=c.readInt(2),s=c.readInt(2),p=c.readData(s),this.extraFields[m]={id:m,length:s,value:p};c.setIndex(l)},handleUTF8:function(){var c=h.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=u.utf8decode(this.fileName),this.fileCommentStr=u.utf8decode(this.fileComment);else{var m=this.findExtraFieldUnicodePath();if(m!==null)this.fileNameStr=m;else{var s=r.transformTo(c,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(s)}var p=this.findExtraFieldUnicodeComment();if(p!==null)this.fileCommentStr=p;else{var l=r.transformTo(c,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(l)}}},findExtraFieldUnicodePath:function(){var c=this.extraFields[28789];if(c){var m=t(c.value);return m.readInt(1)!==1||o(this.fileName)!==m.readInt(4)?null:u.utf8decode(m.readData(c.length-5))}return null},findExtraFieldUnicodeComment:function(){var c=this.extraFields[25461];if(c){var m=t(c.value);return m.readInt(1)!==1||o(this.fileComment)!==m.readInt(4)?null:u.utf8decode(m.readData(c.length-5))}return null}},y.exports=v},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(n,y,f){function t(m,s,p){this.name=m,this.dir=p.dir,this.date=p.date,this.comment=p.comment,this.unixPermissions=p.unixPermissions,this.dosPermissions=p.dosPermissions,this._data=s,this._dataBinary=p.binary,this.options={compression:p.compression,compressionOptions:p.compressionOptions}}var r=n("./stream/StreamHelper"),i=n("./stream/DataWorker"),o=n("./utf8"),u=n("./compressedObject"),d=n("./stream/GenericWorker");t.prototype={internalStream:function(m){var s=null,p="string";try{if(!m)throw new Error("No output type specified.");var l=(p=m.toLowerCase())==="string"||p==="text";p!=="binarystring"&&p!=="text"||(p="string"),s=this._decompressWorker();var x=!this._dataBinary;x&&!l&&(s=s.pipe(new o.Utf8EncodeWorker)),!x&&l&&(s=s.pipe(new o.Utf8DecodeWorker))}catch(E){(s=new d("error")).error(E)}return new r(s,p,"")},async:function(m,s){return this.internalStream(m).accumulate(s)},nodeStream:function(m,s){return this.internalStream(m||"nodebuffer").toNodejsStream(s)},_compressWorker:function(m,s){if(this._data instanceof u&&this._data.compression.magic===m.magic)return this._data.getCompressedWorker();var p=this._decompressWorker();return this._dataBinary||(p=p.pipe(new o.Utf8EncodeWorker)),u.createWorkerFrom(p,m,s)},_decompressWorker:function(){return this._data instanceof u?this._data.getContentWorker():this._data instanceof d?this._data:new i(this._data)}};for(var h=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],v=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},c=0;c<h.length;c++)t.prototype[h[c]]=v;y.exports=t},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(n,y,f){(function(t){var r,i,o=t.MutationObserver||t.WebKitMutationObserver;if(o){var u=0,d=new o(m),h=t.document.createTextNode("");d.observe(h,{characterData:!0}),r=function(){h.data=u=++u%2}}else if(t.setImmediate||t.MessageChannel===void 0)r="document"in t&&"onreadystatechange"in t.document.createElement("script")?function(){var s=t.document.createElement("script");s.onreadystatechange=function(){m(),s.onreadystatechange=null,s.parentNode.removeChild(s),s=null},t.document.documentElement.appendChild(s)}:function(){setTimeout(m,0)};else{var v=new t.MessageChannel;v.port1.onmessage=m,r=function(){v.port2.postMessage(0)}}var c=[];function m(){var s,p;i=!0;for(var l=c.length;l;){for(p=c,c=[],s=-1;++s<l;)p[s]();l=c.length}i=!1}y.exports=function(s){c.push(s)!==1||i||r()}}).call(this,typeof wt<"u"?wt:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(n,y,f){var t=n("immediate");function r(){}var i={},o=["REJECTED"],u=["FULFILLED"],d=["PENDING"];function h(l){if(typeof l!="function")throw new TypeError("resolver must be a function");this.state=d,this.queue=[],this.outcome=void 0,l!==r&&s(this,l)}function v(l,x,E){this.promise=l,typeof x=="function"&&(this.onFulfilled=x,this.callFulfilled=this.otherCallFulfilled),typeof E=="function"&&(this.onRejected=E,this.callRejected=this.otherCallRejected)}function c(l,x,E){t(function(){var A;try{A=x(E)}catch(w){return i.reject(l,w)}A===l?i.reject(l,new TypeError("Cannot resolve promise with itself")):i.resolve(l,A)})}function m(l){var x=l&&l.then;if(l&&(typeof l=="object"||typeof l=="function")&&typeof x=="function")return function(){x.apply(l,arguments)}}function s(l,x){var E=!1;function A(D){E||(E=!0,i.reject(l,D))}function w(D){E||(E=!0,i.resolve(l,D))}var R=p(function(){x(w,A)});R.status==="error"&&A(R.value)}function p(l,x){var E={};try{E.value=l(x),E.status="success"}catch(A){E.status="error",E.value=A}return E}(y.exports=h).prototype.finally=function(l){if(typeof l!="function")return this;var x=this.constructor;return this.then(function(E){return x.resolve(l()).then(function(){return E})},function(E){return x.resolve(l()).then(function(){throw E})})},h.prototype.catch=function(l){return this.then(null,l)},h.prototype.then=function(l,x){if(typeof l!="function"&&this.state===u||typeof x!="function"&&this.state===o)return this;var E=new this.constructor(r);return this.state!==d?c(E,this.state===u?l:x,this.outcome):this.queue.push(new v(E,l,x)),E},v.prototype.callFulfilled=function(l){i.resolve(this.promise,l)},v.prototype.otherCallFulfilled=function(l){c(this.promise,this.onFulfilled,l)},v.prototype.callRejected=function(l){i.reject(this.promise,l)},v.prototype.otherCallRejected=function(l){c(this.promise,this.onRejected,l)},i.resolve=function(l,x){var E=p(m,x);if(E.status==="error")return i.reject(l,E.value);var A=E.value;if(A)s(l,A);else{l.state=u,l.outcome=x;for(var w=-1,R=l.queue.length;++w<R;)l.queue[w].callFulfilled(x)}return l},i.reject=function(l,x){l.state=o,l.outcome=x;for(var E=-1,A=l.queue.length;++E<A;)l.queue[E].callRejected(x);return l},h.resolve=function(l){return l instanceof this?l:i.resolve(new this(r),l)},h.reject=function(l){var x=new this(r);return i.reject(x,l)},h.all=function(l){var x=this;if(Object.prototype.toString.call(l)!=="[object Array]")return this.reject(new TypeError("must be an array"));var E=l.length,A=!1;if(!E)return this.resolve([]);for(var w=new Array(E),R=0,D=-1,O=new this(r);++D<E;)I(l[D],D);return O;function I(F,L){x.resolve(F).then(function(g){w[L]=g,++R!==E||A||(A=!0,i.resolve(O,w))},function(g){A||(A=!0,i.reject(O,g))})}},h.race=function(l){var x=this;if(Object.prototype.toString.call(l)!=="[object Array]")return this.reject(new TypeError("must be an array"));var E=l.length,A=!1;if(!E)return this.resolve([]);for(var w=-1,R=new this(r);++w<E;)D=l[w],x.resolve(D).then(function(O){A||(A=!0,i.resolve(R,O))},function(O){A||(A=!0,i.reject(R,O))});var D;return R}},{immediate:36}],38:[function(n,y,f){var t={};(0,n("./lib/utils/common").assign)(t,n("./lib/deflate"),n("./lib/inflate"),n("./lib/zlib/constants")),y.exports=t},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(n,y,f){var t=n("./zlib/deflate"),r=n("./utils/common"),i=n("./utils/strings"),o=n("./zlib/messages"),u=n("./zlib/zstream"),d=Object.prototype.toString,h=0,v=-1,c=0,m=8;function s(l){if(!(this instanceof s))return new s(l);this.options=r.assign({level:v,method:m,chunkSize:16384,windowBits:15,memLevel:8,strategy:c,to:""},l||{});var x=this.options;x.raw&&0<x.windowBits?x.windowBits=-x.windowBits:x.gzip&&0<x.windowBits&&x.windowBits<16&&(x.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new u,this.strm.avail_out=0;var E=t.deflateInit2(this.strm,x.level,x.method,x.windowBits,x.memLevel,x.strategy);if(E!==h)throw new Error(o[E]);if(x.header&&t.deflateSetHeader(this.strm,x.header),x.dictionary){var A;if(A=typeof x.dictionary=="string"?i.string2buf(x.dictionary):d.call(x.dictionary)==="[object ArrayBuffer]"?new Uint8Array(x.dictionary):x.dictionary,(E=t.deflateSetDictionary(this.strm,A))!==h)throw new Error(o[E]);this._dict_set=!0}}function p(l,x){var E=new s(x);if(E.push(l,!0),E.err)throw E.msg||o[E.err];return E.result}s.prototype.push=function(l,x){var E,A,w=this.strm,R=this.options.chunkSize;if(this.ended)return!1;A=x===~~x?x:x===!0?4:0,typeof l=="string"?w.input=i.string2buf(l):d.call(l)==="[object ArrayBuffer]"?w.input=new Uint8Array(l):w.input=l,w.next_in=0,w.avail_in=w.input.length;do{if(w.avail_out===0&&(w.output=new r.Buf8(R),w.next_out=0,w.avail_out=R),(E=t.deflate(w,A))!==1&&E!==h)return this.onEnd(E),!(this.ended=!0);w.avail_out!==0&&(w.avail_in!==0||A!==4&&A!==2)||(this.options.to==="string"?this.onData(i.buf2binstring(r.shrinkBuf(w.output,w.next_out))):this.onData(r.shrinkBuf(w.output,w.next_out)))}while((0<w.avail_in||w.avail_out===0)&&E!==1);return A===4?(E=t.deflateEnd(this.strm),this.onEnd(E),this.ended=!0,E===h):A!==2||(this.onEnd(h),!(w.avail_out=0))},s.prototype.onData=function(l){this.chunks.push(l)},s.prototype.onEnd=function(l){l===h&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=r.flattenChunks(this.chunks)),this.chunks=[],this.err=l,this.msg=this.strm.msg},f.Deflate=s,f.deflate=p,f.deflateRaw=function(l,x){return(x=x||{}).raw=!0,p(l,x)},f.gzip=function(l,x){return(x=x||{}).gzip=!0,p(l,x)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(n,y,f){var t=n("./zlib/inflate"),r=n("./utils/common"),i=n("./utils/strings"),o=n("./zlib/constants"),u=n("./zlib/messages"),d=n("./zlib/zstream"),h=n("./zlib/gzheader"),v=Object.prototype.toString;function c(s){if(!(this instanceof c))return new c(s);this.options=r.assign({chunkSize:16384,windowBits:0,to:""},s||{});var p=this.options;p.raw&&0<=p.windowBits&&p.windowBits<16&&(p.windowBits=-p.windowBits,p.windowBits===0&&(p.windowBits=-15)),!(0<=p.windowBits&&p.windowBits<16)||s&&s.windowBits||(p.windowBits+=32),15<p.windowBits&&p.windowBits<48&&!(15&p.windowBits)&&(p.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new d,this.strm.avail_out=0;var l=t.inflateInit2(this.strm,p.windowBits);if(l!==o.Z_OK)throw new Error(u[l]);this.header=new h,t.inflateGetHeader(this.strm,this.header)}function m(s,p){var l=new c(p);if(l.push(s,!0),l.err)throw l.msg||u[l.err];return l.result}c.prototype.push=function(s,p){var l,x,E,A,w,R,D=this.strm,O=this.options.chunkSize,I=this.options.dictionary,F=!1;if(this.ended)return!1;x=p===~~p?p:p===!0?o.Z_FINISH:o.Z_NO_FLUSH,typeof s=="string"?D.input=i.binstring2buf(s):v.call(s)==="[object ArrayBuffer]"?D.input=new Uint8Array(s):D.input=s,D.next_in=0,D.avail_in=D.input.length;do{if(D.avail_out===0&&(D.output=new r.Buf8(O),D.next_out=0,D.avail_out=O),(l=t.inflate(D,o.Z_NO_FLUSH))===o.Z_NEED_DICT&&I&&(R=typeof I=="string"?i.string2buf(I):v.call(I)==="[object ArrayBuffer]"?new Uint8Array(I):I,l=t.inflateSetDictionary(this.strm,R)),l===o.Z_BUF_ERROR&&F===!0&&(l=o.Z_OK,F=!1),l!==o.Z_STREAM_END&&l!==o.Z_OK)return this.onEnd(l),!(this.ended=!0);D.next_out&&(D.avail_out!==0&&l!==o.Z_STREAM_END&&(D.avail_in!==0||x!==o.Z_FINISH&&x!==o.Z_SYNC_FLUSH)||(this.options.to==="string"?(E=i.utf8border(D.output,D.next_out),A=D.next_out-E,w=i.buf2string(D.output,E),D.next_out=A,D.avail_out=O-A,A&&r.arraySet(D.output,D.output,E,A,0),this.onData(w)):this.onData(r.shrinkBuf(D.output,D.next_out)))),D.avail_in===0&&D.avail_out===0&&(F=!0)}while((0<D.avail_in||D.avail_out===0)&&l!==o.Z_STREAM_END);return l===o.Z_STREAM_END&&(x=o.Z_FINISH),x===o.Z_FINISH?(l=t.inflateEnd(this.strm),this.onEnd(l),this.ended=!0,l===o.Z_OK):x!==o.Z_SYNC_FLUSH||(this.onEnd(o.Z_OK),!(D.avail_out=0))},c.prototype.onData=function(s){this.chunks.push(s)},c.prototype.onEnd=function(s){s===o.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=r.flattenChunks(this.chunks)),this.chunks=[],this.err=s,this.msg=this.strm.msg},f.Inflate=c,f.inflate=m,f.inflateRaw=function(s,p){return(p=p||{}).raw=!0,m(s,p)},f.ungzip=m},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(n,y,f){var t=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";f.assign=function(o){for(var u=Array.prototype.slice.call(arguments,1);u.length;){var d=u.shift();if(d){if(typeof d!="object")throw new TypeError(d+"must be non-object");for(var h in d)d.hasOwnProperty(h)&&(o[h]=d[h])}}return o},f.shrinkBuf=function(o,u){return o.length===u?o:o.subarray?o.subarray(0,u):(o.length=u,o)};var r={arraySet:function(o,u,d,h,v){if(u.subarray&&o.subarray)o.set(u.subarray(d,d+h),v);else for(var c=0;c<h;c++)o[v+c]=u[d+c]},flattenChunks:function(o){var u,d,h,v,c,m;for(u=h=0,d=o.length;u<d;u++)h+=o[u].length;for(m=new Uint8Array(h),u=v=0,d=o.length;u<d;u++)c=o[u],m.set(c,v),v+=c.length;return m}},i={arraySet:function(o,u,d,h,v){for(var c=0;c<h;c++)o[v+c]=u[d+c]},flattenChunks:function(o){return[].concat.apply([],o)}};f.setTyped=function(o){o?(f.Buf8=Uint8Array,f.Buf16=Uint16Array,f.Buf32=Int32Array,f.assign(f,r)):(f.Buf8=Array,f.Buf16=Array,f.Buf32=Array,f.assign(f,i))},f.setTyped(t)},{}],42:[function(n,y,f){var t=n("./common"),r=!0,i=!0;try{String.fromCharCode.apply(null,[0])}catch{r=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{i=!1}for(var o=new t.Buf8(256),u=0;u<256;u++)o[u]=252<=u?6:248<=u?5:240<=u?4:224<=u?3:192<=u?2:1;function d(h,v){if(v<65537&&(h.subarray&&i||!h.subarray&&r))return String.fromCharCode.apply(null,t.shrinkBuf(h,v));for(var c="",m=0;m<v;m++)c+=String.fromCharCode(h[m]);return c}o[254]=o[254]=1,f.string2buf=function(h){var v,c,m,s,p,l=h.length,x=0;for(s=0;s<l;s++)(64512&(c=h.charCodeAt(s)))==55296&&s+1<l&&(64512&(m=h.charCodeAt(s+1)))==56320&&(c=65536+(c-55296<<10)+(m-56320),s++),x+=c<128?1:c<2048?2:c<65536?3:4;for(v=new t.Buf8(x),s=p=0;p<x;s++)(64512&(c=h.charCodeAt(s)))==55296&&s+1<l&&(64512&(m=h.charCodeAt(s+1)))==56320&&(c=65536+(c-55296<<10)+(m-56320),s++),c<128?v[p++]=c:(c<2048?v[p++]=192|c>>>6:(c<65536?v[p++]=224|c>>>12:(v[p++]=240|c>>>18,v[p++]=128|c>>>12&63),v[p++]=128|c>>>6&63),v[p++]=128|63&c);return v},f.buf2binstring=function(h){return d(h,h.length)},f.binstring2buf=function(h){for(var v=new t.Buf8(h.length),c=0,m=v.length;c<m;c++)v[c]=h.charCodeAt(c);return v},f.buf2string=function(h,v){var c,m,s,p,l=v||h.length,x=new Array(2*l);for(c=m=0;c<l;)if((s=h[c++])<128)x[m++]=s;else if(4<(p=o[s]))x[m++]=65533,c+=p-1;else{for(s&=p===2?31:p===3?15:7;1<p&&c<l;)s=s<<6|63&h[c++],p--;1<p?x[m++]=65533:s<65536?x[m++]=s:(s-=65536,x[m++]=55296|s>>10&1023,x[m++]=56320|1023&s)}return d(x,m)},f.utf8border=function(h,v){var c;for((v=v||h.length)>h.length&&(v=h.length),c=v-1;0<=c&&(192&h[c])==128;)c--;return c<0||c===0?v:c+o[h[c]]>v?c:v}},{"./common":41}],43:[function(n,y,f){y.exports=function(t,r,i,o){for(var u=65535&t|0,d=t>>>16&65535|0,h=0;i!==0;){for(i-=h=2e3<i?2e3:i;d=d+(u=u+r[o++]|0)|0,--h;);u%=65521,d%=65521}return u|d<<16|0}},{}],44:[function(n,y,f){y.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(n,y,f){var t=function(){for(var r,i=[],o=0;o<256;o++){r=o;for(var u=0;u<8;u++)r=1&r?3988292384^r>>>1:r>>>1;i[o]=r}return i}();y.exports=function(r,i,o,u){var d=t,h=u+o;r^=-1;for(var v=u;v<h;v++)r=r>>>8^d[255&(r^i[v])];return-1^r}},{}],46:[function(n,y,f){var t,r=n("../utils/common"),i=n("./trees"),o=n("./adler32"),u=n("./crc32"),d=n("./messages"),h=0,v=4,c=0,m=-2,s=-1,p=4,l=2,x=8,E=9,A=286,w=30,R=19,D=2*A+1,O=15,I=3,F=258,L=F+I+1,g=42,T=113,a=1,P=2,te=3,N=4;function K(e,U){return e.msg=d[U],U}function j(e){return(e<<1)-(4<e?9:0)}function ee(e){for(var U=e.length;0<=--U;)e[U]=0}function C(e){var U=e.state,M=U.pending;M>e.avail_out&&(M=e.avail_out),M!==0&&(r.arraySet(e.output,U.pending_buf,U.pending_out,M,e.next_out),e.next_out+=M,U.pending_out+=M,e.total_out+=M,e.avail_out-=M,U.pending-=M,U.pending===0&&(U.pending_out=0))}function $(e,U){i._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,U),e.block_start=e.strstart,C(e.strm)}function ae(e,U){e.pending_buf[e.pending++]=U}function J(e,U){e.pending_buf[e.pending++]=U>>>8&255,e.pending_buf[e.pending++]=255&U}function Z(e,U){var M,_,b=e.max_chain_length,k=e.strstart,V=e.prev_length,G=e.nice_match,B=e.strstart>e.w_size-L?e.strstart-(e.w_size-L):0,q=e.window,ne=e.w_mask,Y=e.prev,ie=e.strstart+F,ge=q[k+V-1],re=q[k+V];e.prev_length>=e.good_match&&(b>>=2),G>e.lookahead&&(G=e.lookahead);do if(q[(M=U)+V]===re&&q[M+V-1]===ge&&q[M]===q[k]&&q[++M]===q[k+1]){k+=2,M++;do;while(q[++k]===q[++M]&&q[++k]===q[++M]&&q[++k]===q[++M]&&q[++k]===q[++M]&&q[++k]===q[++M]&&q[++k]===q[++M]&&q[++k]===q[++M]&&q[++k]===q[++M]&&k<ie);if(_=F-(ie-k),k=ie-F,V<_){if(e.match_start=U,G<=(V=_))break;ge=q[k+V-1],re=q[k+V]}}while((U=Y[U&ne])>B&&--b!=0);return V<=e.lookahead?V:e.lookahead}function fe(e){var U,M,_,b,k,V,G,B,q,ne,Y=e.w_size;do{if(b=e.window_size-e.lookahead-e.strstart,e.strstart>=Y+(Y-L)){for(r.arraySet(e.window,e.window,Y,Y,0),e.match_start-=Y,e.strstart-=Y,e.block_start-=Y,U=M=e.hash_size;_=e.head[--U],e.head[U]=Y<=_?_-Y:0,--M;);for(U=M=Y;_=e.prev[--U],e.prev[U]=Y<=_?_-Y:0,--M;);b+=Y}if(e.strm.avail_in===0)break;if(V=e.strm,G=e.window,B=e.strstart+e.lookahead,q=b,ne=void 0,ne=V.avail_in,q<ne&&(ne=q),M=ne===0?0:(V.avail_in-=ne,r.arraySet(G,V.input,V.next_in,ne,B),V.state.wrap===1?V.adler=o(V.adler,G,ne,B):V.state.wrap===2&&(V.adler=u(V.adler,G,ne,B)),V.next_in+=ne,V.total_in+=ne,ne),e.lookahead+=M,e.lookahead+e.insert>=I)for(k=e.strstart-e.insert,e.ins_h=e.window[k],e.ins_h=(e.ins_h<<e.hash_shift^e.window[k+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[k+I-1])&e.hash_mask,e.prev[k&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=k,k++,e.insert--,!(e.lookahead+e.insert<I)););}while(e.lookahead<L&&e.strm.avail_in!==0)}function ke(e,U){for(var M,_;;){if(e.lookahead<L){if(fe(e),e.lookahead<L&&U===h)return a;if(e.lookahead===0)break}if(M=0,e.lookahead>=I&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+I-1])&e.hash_mask,M=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),M!==0&&e.strstart-M<=e.w_size-L&&(e.match_length=Z(e,M)),e.match_length>=I)if(_=i._tr_tally(e,e.strstart-e.match_start,e.match_length-I),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=I){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+I-1])&e.hash_mask,M=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,--e.match_length!=0;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else _=i._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(_&&($(e,!1),e.strm.avail_out===0))return a}return e.insert=e.strstart<I-1?e.strstart:I-1,U===v?($(e,!0),e.strm.avail_out===0?te:N):e.last_lit&&($(e,!1),e.strm.avail_out===0)?a:P}function ce(e,U){for(var M,_,b;;){if(e.lookahead<L){if(fe(e),e.lookahead<L&&U===h)return a;if(e.lookahead===0)break}if(M=0,e.lookahead>=I&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+I-1])&e.hash_mask,M=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=I-1,M!==0&&e.prev_length<e.max_lazy_match&&e.strstart-M<=e.w_size-L&&(e.match_length=Z(e,M),e.match_length<=5&&(e.strategy===1||e.match_length===I&&4096<e.strstart-e.match_start)&&(e.match_length=I-1)),e.prev_length>=I&&e.match_length<=e.prev_length){for(b=e.strstart+e.lookahead-I,_=i._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-I),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=b&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+I-1])&e.hash_mask,M=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),--e.prev_length!=0;);if(e.match_available=0,e.match_length=I-1,e.strstart++,_&&($(e,!1),e.strm.avail_out===0))return a}else if(e.match_available){if((_=i._tr_tally(e,0,e.window[e.strstart-1]))&&$(e,!1),e.strstart++,e.lookahead--,e.strm.avail_out===0)return a}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(_=i._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<I-1?e.strstart:I-1,U===v?($(e,!0),e.strm.avail_out===0?te:N):e.last_lit&&($(e,!1),e.strm.avail_out===0)?a:P}function me(e,U,M,_,b){this.good_length=e,this.max_lazy=U,this.nice_length=M,this.max_chain=_,this.func=b}function be(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=x,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new r.Buf16(2*D),this.dyn_dtree=new r.Buf16(2*(2*w+1)),this.bl_tree=new r.Buf16(2*(2*R+1)),ee(this.dyn_ltree),ee(this.dyn_dtree),ee(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new r.Buf16(O+1),this.heap=new r.Buf16(2*A+1),ee(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new r.Buf16(2*A+1),ee(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Ae(e){var U;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=l,(U=e.state).pending=0,U.pending_out=0,U.wrap<0&&(U.wrap=-U.wrap),U.status=U.wrap?g:T,e.adler=U.wrap===2?0:1,U.last_flush=h,i._tr_init(U),c):K(e,m)}function ze(e){var U=Ae(e);return U===c&&function(M){M.window_size=2*M.w_size,ee(M.head),M.max_lazy_match=t[M.level].max_lazy,M.good_match=t[M.level].good_length,M.nice_match=t[M.level].nice_length,M.max_chain_length=t[M.level].max_chain,M.strstart=0,M.block_start=0,M.lookahead=0,M.insert=0,M.match_length=M.prev_length=I-1,M.match_available=0,M.ins_h=0}(e.state),U}function Be(e,U,M,_,b,k){if(!e)return m;var V=1;if(U===s&&(U=6),_<0?(V=0,_=-_):15<_&&(V=2,_-=16),b<1||E<b||M!==x||_<8||15<_||U<0||9<U||k<0||p<k)return K(e,m);_===8&&(_=9);var G=new be;return(e.state=G).strm=e,G.wrap=V,G.gzhead=null,G.w_bits=_,G.w_size=1<<G.w_bits,G.w_mask=G.w_size-1,G.hash_bits=b+7,G.hash_size=1<<G.hash_bits,G.hash_mask=G.hash_size-1,G.hash_shift=~~((G.hash_bits+I-1)/I),G.window=new r.Buf8(2*G.w_size),G.head=new r.Buf16(G.hash_size),G.prev=new r.Buf16(G.w_size),G.lit_bufsize=1<<b+6,G.pending_buf_size=4*G.lit_bufsize,G.pending_buf=new r.Buf8(G.pending_buf_size),G.d_buf=1*G.lit_bufsize,G.l_buf=3*G.lit_bufsize,G.level=U,G.strategy=k,G.method=M,ze(e)}t=[new me(0,0,0,0,function(e,U){var M=65535;for(M>e.pending_buf_size-5&&(M=e.pending_buf_size-5);;){if(e.lookahead<=1){if(fe(e),e.lookahead===0&&U===h)return a;if(e.lookahead===0)break}e.strstart+=e.lookahead,e.lookahead=0;var _=e.block_start+M;if((e.strstart===0||e.strstart>=_)&&(e.lookahead=e.strstart-_,e.strstart=_,$(e,!1),e.strm.avail_out===0)||e.strstart-e.block_start>=e.w_size-L&&($(e,!1),e.strm.avail_out===0))return a}return e.insert=0,U===v?($(e,!0),e.strm.avail_out===0?te:N):(e.strstart>e.block_start&&($(e,!1),e.strm.avail_out),a)}),new me(4,4,8,4,ke),new me(4,5,16,8,ke),new me(4,6,32,32,ke),new me(4,4,16,16,ce),new me(8,16,32,32,ce),new me(8,16,128,128,ce),new me(8,32,128,256,ce),new me(32,128,258,1024,ce),new me(32,258,258,4096,ce)],f.deflateInit=function(e,U){return Be(e,U,x,15,8,0)},f.deflateInit2=Be,f.deflateReset=ze,f.deflateResetKeep=Ae,f.deflateSetHeader=function(e,U){return e&&e.state?e.state.wrap!==2?m:(e.state.gzhead=U,c):m},f.deflate=function(e,U){var M,_,b,k;if(!e||!e.state||5<U||U<0)return e?K(e,m):m;if(_=e.state,!e.output||!e.input&&e.avail_in!==0||_.status===666&&U!==v)return K(e,e.avail_out===0?-5:m);if(_.strm=e,M=_.last_flush,_.last_flush=U,_.status===g)if(_.wrap===2)e.adler=0,ae(_,31),ae(_,139),ae(_,8),_.gzhead?(ae(_,(_.gzhead.text?1:0)+(_.gzhead.hcrc?2:0)+(_.gzhead.extra?4:0)+(_.gzhead.name?8:0)+(_.gzhead.comment?16:0)),ae(_,255&_.gzhead.time),ae(_,_.gzhead.time>>8&255),ae(_,_.gzhead.time>>16&255),ae(_,_.gzhead.time>>24&255),ae(_,_.level===9?2:2<=_.strategy||_.level<2?4:0),ae(_,255&_.gzhead.os),_.gzhead.extra&&_.gzhead.extra.length&&(ae(_,255&_.gzhead.extra.length),ae(_,_.gzhead.extra.length>>8&255)),_.gzhead.hcrc&&(e.adler=u(e.adler,_.pending_buf,_.pending,0)),_.gzindex=0,_.status=69):(ae(_,0),ae(_,0),ae(_,0),ae(_,0),ae(_,0),ae(_,_.level===9?2:2<=_.strategy||_.level<2?4:0),ae(_,3),_.status=T);else{var V=x+(_.w_bits-8<<4)<<8;V|=(2<=_.strategy||_.level<2?0:_.level<6?1:_.level===6?2:3)<<6,_.strstart!==0&&(V|=32),V+=31-V%31,_.status=T,J(_,V),_.strstart!==0&&(J(_,e.adler>>>16),J(_,65535&e.adler)),e.adler=1}if(_.status===69)if(_.gzhead.extra){for(b=_.pending;_.gzindex<(65535&_.gzhead.extra.length)&&(_.pending!==_.pending_buf_size||(_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),C(e),b=_.pending,_.pending!==_.pending_buf_size));)ae(_,255&_.gzhead.extra[_.gzindex]),_.gzindex++;_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),_.gzindex===_.gzhead.extra.length&&(_.gzindex=0,_.status=73)}else _.status=73;if(_.status===73)if(_.gzhead.name){b=_.pending;do{if(_.pending===_.pending_buf_size&&(_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),C(e),b=_.pending,_.pending===_.pending_buf_size)){k=1;break}k=_.gzindex<_.gzhead.name.length?255&_.gzhead.name.charCodeAt(_.gzindex++):0,ae(_,k)}while(k!==0);_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),k===0&&(_.gzindex=0,_.status=91)}else _.status=91;if(_.status===91)if(_.gzhead.comment){b=_.pending;do{if(_.pending===_.pending_buf_size&&(_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),C(e),b=_.pending,_.pending===_.pending_buf_size)){k=1;break}k=_.gzindex<_.gzhead.comment.length?255&_.gzhead.comment.charCodeAt(_.gzindex++):0,ae(_,k)}while(k!==0);_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),k===0&&(_.status=103)}else _.status=103;if(_.status===103&&(_.gzhead.hcrc?(_.pending+2>_.pending_buf_size&&C(e),_.pending+2<=_.pending_buf_size&&(ae(_,255&e.adler),ae(_,e.adler>>8&255),e.adler=0,_.status=T)):_.status=T),_.pending!==0){if(C(e),e.avail_out===0)return _.last_flush=-1,c}else if(e.avail_in===0&&j(U)<=j(M)&&U!==v)return K(e,-5);if(_.status===666&&e.avail_in!==0)return K(e,-5);if(e.avail_in!==0||_.lookahead!==0||U!==h&&_.status!==666){var G=_.strategy===2?function(B,q){for(var ne;;){if(B.lookahead===0&&(fe(B),B.lookahead===0)){if(q===h)return a;break}if(B.match_length=0,ne=i._tr_tally(B,0,B.window[B.strstart]),B.lookahead--,B.strstart++,ne&&($(B,!1),B.strm.avail_out===0))return a}return B.insert=0,q===v?($(B,!0),B.strm.avail_out===0?te:N):B.last_lit&&($(B,!1),B.strm.avail_out===0)?a:P}(_,U):_.strategy===3?function(B,q){for(var ne,Y,ie,ge,re=B.window;;){if(B.lookahead<=F){if(fe(B),B.lookahead<=F&&q===h)return a;if(B.lookahead===0)break}if(B.match_length=0,B.lookahead>=I&&0<B.strstart&&(Y=re[ie=B.strstart-1])===re[++ie]&&Y===re[++ie]&&Y===re[++ie]){ge=B.strstart+F;do;while(Y===re[++ie]&&Y===re[++ie]&&Y===re[++ie]&&Y===re[++ie]&&Y===re[++ie]&&Y===re[++ie]&&Y===re[++ie]&&Y===re[++ie]&&ie<ge);B.match_length=F-(ge-ie),B.match_length>B.lookahead&&(B.match_length=B.lookahead)}if(B.match_length>=I?(ne=i._tr_tally(B,1,B.match_length-I),B.lookahead-=B.match_length,B.strstart+=B.match_length,B.match_length=0):(ne=i._tr_tally(B,0,B.window[B.strstart]),B.lookahead--,B.strstart++),ne&&($(B,!1),B.strm.avail_out===0))return a}return B.insert=0,q===v?($(B,!0),B.strm.avail_out===0?te:N):B.last_lit&&($(B,!1),B.strm.avail_out===0)?a:P}(_,U):t[_.level].func(_,U);if(G!==te&&G!==N||(_.status=666),G===a||G===te)return e.avail_out===0&&(_.last_flush=-1),c;if(G===P&&(U===1?i._tr_align(_):U!==5&&(i._tr_stored_block(_,0,0,!1),U===3&&(ee(_.head),_.lookahead===0&&(_.strstart=0,_.block_start=0,_.insert=0))),C(e),e.avail_out===0))return _.last_flush=-1,c}return U!==v?c:_.wrap<=0?1:(_.wrap===2?(ae(_,255&e.adler),ae(_,e.adler>>8&255),ae(_,e.adler>>16&255),ae(_,e.adler>>24&255),ae(_,255&e.total_in),ae(_,e.total_in>>8&255),ae(_,e.total_in>>16&255),ae(_,e.total_in>>24&255)):(J(_,e.adler>>>16),J(_,65535&e.adler)),C(e),0<_.wrap&&(_.wrap=-_.wrap),_.pending!==0?c:1)},f.deflateEnd=function(e){var U;return e&&e.state?(U=e.state.status)!==g&&U!==69&&U!==73&&U!==91&&U!==103&&U!==T&&U!==666?K(e,m):(e.state=null,U===T?K(e,-3):c):m},f.deflateSetDictionary=function(e,U){var M,_,b,k,V,G,B,q,ne=U.length;if(!e||!e.state||(k=(M=e.state).wrap)===2||k===1&&M.status!==g||M.lookahead)return m;for(k===1&&(e.adler=o(e.adler,U,ne,0)),M.wrap=0,ne>=M.w_size&&(k===0&&(ee(M.head),M.strstart=0,M.block_start=0,M.insert=0),q=new r.Buf8(M.w_size),r.arraySet(q,U,ne-M.w_size,M.w_size,0),U=q,ne=M.w_size),V=e.avail_in,G=e.next_in,B=e.input,e.avail_in=ne,e.next_in=0,e.input=U,fe(M);M.lookahead>=I;){for(_=M.strstart,b=M.lookahead-(I-1);M.ins_h=(M.ins_h<<M.hash_shift^M.window[_+I-1])&M.hash_mask,M.prev[_&M.w_mask]=M.head[M.ins_h],M.head[M.ins_h]=_,_++,--b;);M.strstart=_,M.lookahead=I-1,fe(M)}return M.strstart+=M.lookahead,M.block_start=M.strstart,M.insert=M.lookahead,M.lookahead=0,M.match_length=M.prev_length=I-1,M.match_available=0,e.next_in=G,e.input=B,e.avail_in=V,M.wrap=k,c},f.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(n,y,f){y.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(n,y,f){y.exports=function(t,r){var i,o,u,d,h,v,c,m,s,p,l,x,E,A,w,R,D,O,I,F,L,g,T,a,P;i=t.state,o=t.next_in,a=t.input,u=o+(t.avail_in-5),d=t.next_out,P=t.output,h=d-(r-t.avail_out),v=d+(t.avail_out-257),c=i.dmax,m=i.wsize,s=i.whave,p=i.wnext,l=i.window,x=i.hold,E=i.bits,A=i.lencode,w=i.distcode,R=(1<<i.lenbits)-1,D=(1<<i.distbits)-1;e:do{E<15&&(x+=a[o++]<<E,E+=8,x+=a[o++]<<E,E+=8),O=A[x&R];t:for(;;){if(x>>>=I=O>>>24,E-=I,(I=O>>>16&255)===0)P[d++]=65535&O;else{if(!(16&I)){if(!(64&I)){O=A[(65535&O)+(x&(1<<I)-1)];continue t}if(32&I){i.mode=12;break e}t.msg="invalid literal/length code",i.mode=30;break e}F=65535&O,(I&=15)&&(E<I&&(x+=a[o++]<<E,E+=8),F+=x&(1<<I)-1,x>>>=I,E-=I),E<15&&(x+=a[o++]<<E,E+=8,x+=a[o++]<<E,E+=8),O=w[x&D];a:for(;;){if(x>>>=I=O>>>24,E-=I,!(16&(I=O>>>16&255))){if(!(64&I)){O=w[(65535&O)+(x&(1<<I)-1)];continue a}t.msg="invalid distance code",i.mode=30;break e}if(L=65535&O,E<(I&=15)&&(x+=a[o++]<<E,(E+=8)<I&&(x+=a[o++]<<E,E+=8)),c<(L+=x&(1<<I)-1)){t.msg="invalid distance too far back",i.mode=30;break e}if(x>>>=I,E-=I,(I=d-h)<L){if(s<(I=L-I)&&i.sane){t.msg="invalid distance too far back",i.mode=30;break e}if(T=l,(g=0)===p){if(g+=m-I,I<F){for(F-=I;P[d++]=l[g++],--I;);g=d-L,T=P}}else if(p<I){if(g+=m+p-I,(I-=p)<F){for(F-=I;P[d++]=l[g++],--I;);if(g=0,p<F){for(F-=I=p;P[d++]=l[g++],--I;);g=d-L,T=P}}}else if(g+=p-I,I<F){for(F-=I;P[d++]=l[g++],--I;);g=d-L,T=P}for(;2<F;)P[d++]=T[g++],P[d++]=T[g++],P[d++]=T[g++],F-=3;F&&(P[d++]=T[g++],1<F&&(P[d++]=T[g++]))}else{for(g=d-L;P[d++]=P[g++],P[d++]=P[g++],P[d++]=P[g++],2<(F-=3););F&&(P[d++]=P[g++],1<F&&(P[d++]=P[g++]))}break}}break}}while(o<u&&d<v);o-=F=E>>3,x&=(1<<(E-=F<<3))-1,t.next_in=o,t.next_out=d,t.avail_in=o<u?u-o+5:5-(o-u),t.avail_out=d<v?v-d+257:257-(d-v),i.hold=x,i.bits=E}},{}],49:[function(n,y,f){var t=n("../utils/common"),r=n("./adler32"),i=n("./crc32"),o=n("./inffast"),u=n("./inftrees"),d=1,h=2,v=0,c=-2,m=1,s=852,p=592;function l(g){return(g>>>24&255)+(g>>>8&65280)+((65280&g)<<8)+((255&g)<<24)}function x(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new t.Buf16(320),this.work=new t.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function E(g){var T;return g&&g.state?(T=g.state,g.total_in=g.total_out=T.total=0,g.msg="",T.wrap&&(g.adler=1&T.wrap),T.mode=m,T.last=0,T.havedict=0,T.dmax=32768,T.head=null,T.hold=0,T.bits=0,T.lencode=T.lendyn=new t.Buf32(s),T.distcode=T.distdyn=new t.Buf32(p),T.sane=1,T.back=-1,v):c}function A(g){var T;return g&&g.state?((T=g.state).wsize=0,T.whave=0,T.wnext=0,E(g)):c}function w(g,T){var a,P;return g&&g.state?(P=g.state,T<0?(a=0,T=-T):(a=1+(T>>4),T<48&&(T&=15)),T&&(T<8||15<T)?c:(P.window!==null&&P.wbits!==T&&(P.window=null),P.wrap=a,P.wbits=T,A(g))):c}function R(g,T){var a,P;return g?(P=new x,(g.state=P).window=null,(a=w(g,T))!==v&&(g.state=null),a):c}var D,O,I=!0;function F(g){if(I){var T;for(D=new t.Buf32(512),O=new t.Buf32(32),T=0;T<144;)g.lens[T++]=8;for(;T<256;)g.lens[T++]=9;for(;T<280;)g.lens[T++]=7;for(;T<288;)g.lens[T++]=8;for(u(d,g.lens,0,288,D,0,g.work,{bits:9}),T=0;T<32;)g.lens[T++]=5;u(h,g.lens,0,32,O,0,g.work,{bits:5}),I=!1}g.lencode=D,g.lenbits=9,g.distcode=O,g.distbits=5}function L(g,T,a,P){var te,N=g.state;return N.window===null&&(N.wsize=1<<N.wbits,N.wnext=0,N.whave=0,N.window=new t.Buf8(N.wsize)),P>=N.wsize?(t.arraySet(N.window,T,a-N.wsize,N.wsize,0),N.wnext=0,N.whave=N.wsize):(P<(te=N.wsize-N.wnext)&&(te=P),t.arraySet(N.window,T,a-P,te,N.wnext),(P-=te)?(t.arraySet(N.window,T,a-P,P,0),N.wnext=P,N.whave=N.wsize):(N.wnext+=te,N.wnext===N.wsize&&(N.wnext=0),N.whave<N.wsize&&(N.whave+=te))),0}f.inflateReset=A,f.inflateReset2=w,f.inflateResetKeep=E,f.inflateInit=function(g){return R(g,15)},f.inflateInit2=R,f.inflate=function(g,T){var a,P,te,N,K,j,ee,C,$,ae,J,Z,fe,ke,ce,me,be,Ae,ze,Be,e,U,M,_,b=0,k=new t.Buf8(4),V=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!g||!g.state||!g.output||!g.input&&g.avail_in!==0)return c;(a=g.state).mode===12&&(a.mode=13),K=g.next_out,te=g.output,ee=g.avail_out,N=g.next_in,P=g.input,j=g.avail_in,C=a.hold,$=a.bits,ae=j,J=ee,U=v;e:for(;;)switch(a.mode){case m:if(a.wrap===0){a.mode=13;break}for(;$<16;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if(2&a.wrap&&C===35615){k[a.check=0]=255&C,k[1]=C>>>8&255,a.check=i(a.check,k,2,0),$=C=0,a.mode=2;break}if(a.flags=0,a.head&&(a.head.done=!1),!(1&a.wrap)||(((255&C)<<8)+(C>>8))%31){g.msg="incorrect header check",a.mode=30;break}if((15&C)!=8){g.msg="unknown compression method",a.mode=30;break}if($-=4,e=8+(15&(C>>>=4)),a.wbits===0)a.wbits=e;else if(e>a.wbits){g.msg="invalid window size",a.mode=30;break}a.dmax=1<<e,g.adler=a.check=1,a.mode=512&C?10:12,$=C=0;break;case 2:for(;$<16;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if(a.flags=C,(255&a.flags)!=8){g.msg="unknown compression method",a.mode=30;break}if(57344&a.flags){g.msg="unknown header flags set",a.mode=30;break}a.head&&(a.head.text=C>>8&1),512&a.flags&&(k[0]=255&C,k[1]=C>>>8&255,a.check=i(a.check,k,2,0)),$=C=0,a.mode=3;case 3:for(;$<32;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}a.head&&(a.head.time=C),512&a.flags&&(k[0]=255&C,k[1]=C>>>8&255,k[2]=C>>>16&255,k[3]=C>>>24&255,a.check=i(a.check,k,4,0)),$=C=0,a.mode=4;case 4:for(;$<16;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}a.head&&(a.head.xflags=255&C,a.head.os=C>>8),512&a.flags&&(k[0]=255&C,k[1]=C>>>8&255,a.check=i(a.check,k,2,0)),$=C=0,a.mode=5;case 5:if(1024&a.flags){for(;$<16;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}a.length=C,a.head&&(a.head.extra_len=C),512&a.flags&&(k[0]=255&C,k[1]=C>>>8&255,a.check=i(a.check,k,2,0)),$=C=0}else a.head&&(a.head.extra=null);a.mode=6;case 6:if(1024&a.flags&&(j<(Z=a.length)&&(Z=j),Z&&(a.head&&(e=a.head.extra_len-a.length,a.head.extra||(a.head.extra=new Array(a.head.extra_len)),t.arraySet(a.head.extra,P,N,Z,e)),512&a.flags&&(a.check=i(a.check,P,Z,N)),j-=Z,N+=Z,a.length-=Z),a.length))break e;a.length=0,a.mode=7;case 7:if(2048&a.flags){if(j===0)break e;for(Z=0;e=P[N+Z++],a.head&&e&&a.length<65536&&(a.head.name+=String.fromCharCode(e)),e&&Z<j;);if(512&a.flags&&(a.check=i(a.check,P,Z,N)),j-=Z,N+=Z,e)break e}else a.head&&(a.head.name=null);a.length=0,a.mode=8;case 8:if(4096&a.flags){if(j===0)break e;for(Z=0;e=P[N+Z++],a.head&&e&&a.length<65536&&(a.head.comment+=String.fromCharCode(e)),e&&Z<j;);if(512&a.flags&&(a.check=i(a.check,P,Z,N)),j-=Z,N+=Z,e)break e}else a.head&&(a.head.comment=null);a.mode=9;case 9:if(512&a.flags){for(;$<16;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if(C!==(65535&a.check)){g.msg="header crc mismatch",a.mode=30;break}$=C=0}a.head&&(a.head.hcrc=a.flags>>9&1,a.head.done=!0),g.adler=a.check=0,a.mode=12;break;case 10:for(;$<32;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}g.adler=a.check=l(C),$=C=0,a.mode=11;case 11:if(a.havedict===0)return g.next_out=K,g.avail_out=ee,g.next_in=N,g.avail_in=j,a.hold=C,a.bits=$,2;g.adler=a.check=1,a.mode=12;case 12:if(T===5||T===6)break e;case 13:if(a.last){C>>>=7&$,$-=7&$,a.mode=27;break}for(;$<3;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}switch(a.last=1&C,$-=1,3&(C>>>=1)){case 0:a.mode=14;break;case 1:if(F(a),a.mode=20,T!==6)break;C>>>=2,$-=2;break e;case 2:a.mode=17;break;case 3:g.msg="invalid block type",a.mode=30}C>>>=2,$-=2;break;case 14:for(C>>>=7&$,$-=7&$;$<32;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if((65535&C)!=(C>>>16^65535)){g.msg="invalid stored block lengths",a.mode=30;break}if(a.length=65535&C,$=C=0,a.mode=15,T===6)break e;case 15:a.mode=16;case 16:if(Z=a.length){if(j<Z&&(Z=j),ee<Z&&(Z=ee),Z===0)break e;t.arraySet(te,P,N,Z,K),j-=Z,N+=Z,ee-=Z,K+=Z,a.length-=Z;break}a.mode=12;break;case 17:for(;$<14;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if(a.nlen=257+(31&C),C>>>=5,$-=5,a.ndist=1+(31&C),C>>>=5,$-=5,a.ncode=4+(15&C),C>>>=4,$-=4,286<a.nlen||30<a.ndist){g.msg="too many length or distance symbols",a.mode=30;break}a.have=0,a.mode=18;case 18:for(;a.have<a.ncode;){for(;$<3;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}a.lens[V[a.have++]]=7&C,C>>>=3,$-=3}for(;a.have<19;)a.lens[V[a.have++]]=0;if(a.lencode=a.lendyn,a.lenbits=7,M={bits:a.lenbits},U=u(0,a.lens,0,19,a.lencode,0,a.work,M),a.lenbits=M.bits,U){g.msg="invalid code lengths set",a.mode=30;break}a.have=0,a.mode=19;case 19:for(;a.have<a.nlen+a.ndist;){for(;me=(b=a.lencode[C&(1<<a.lenbits)-1])>>>16&255,be=65535&b,!((ce=b>>>24)<=$);){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if(be<16)C>>>=ce,$-=ce,a.lens[a.have++]=be;else{if(be===16){for(_=ce+2;$<_;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if(C>>>=ce,$-=ce,a.have===0){g.msg="invalid bit length repeat",a.mode=30;break}e=a.lens[a.have-1],Z=3+(3&C),C>>>=2,$-=2}else if(be===17){for(_=ce+3;$<_;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}$-=ce,e=0,Z=3+(7&(C>>>=ce)),C>>>=3,$-=3}else{for(_=ce+7;$<_;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}$-=ce,e=0,Z=11+(127&(C>>>=ce)),C>>>=7,$-=7}if(a.have+Z>a.nlen+a.ndist){g.msg="invalid bit length repeat",a.mode=30;break}for(;Z--;)a.lens[a.have++]=e}}if(a.mode===30)break;if(a.lens[256]===0){g.msg="invalid code -- missing end-of-block",a.mode=30;break}if(a.lenbits=9,M={bits:a.lenbits},U=u(d,a.lens,0,a.nlen,a.lencode,0,a.work,M),a.lenbits=M.bits,U){g.msg="invalid literal/lengths set",a.mode=30;break}if(a.distbits=6,a.distcode=a.distdyn,M={bits:a.distbits},U=u(h,a.lens,a.nlen,a.ndist,a.distcode,0,a.work,M),a.distbits=M.bits,U){g.msg="invalid distances set",a.mode=30;break}if(a.mode=20,T===6)break e;case 20:a.mode=21;case 21:if(6<=j&&258<=ee){g.next_out=K,g.avail_out=ee,g.next_in=N,g.avail_in=j,a.hold=C,a.bits=$,o(g,J),K=g.next_out,te=g.output,ee=g.avail_out,N=g.next_in,P=g.input,j=g.avail_in,C=a.hold,$=a.bits,a.mode===12&&(a.back=-1);break}for(a.back=0;me=(b=a.lencode[C&(1<<a.lenbits)-1])>>>16&255,be=65535&b,!((ce=b>>>24)<=$);){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if(me&&!(240&me)){for(Ae=ce,ze=me,Be=be;me=(b=a.lencode[Be+((C&(1<<Ae+ze)-1)>>Ae)])>>>16&255,be=65535&b,!(Ae+(ce=b>>>24)<=$);){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}C>>>=Ae,$-=Ae,a.back+=Ae}if(C>>>=ce,$-=ce,a.back+=ce,a.length=be,me===0){a.mode=26;break}if(32&me){a.back=-1,a.mode=12;break}if(64&me){g.msg="invalid literal/length code",a.mode=30;break}a.extra=15&me,a.mode=22;case 22:if(a.extra){for(_=a.extra;$<_;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}a.length+=C&(1<<a.extra)-1,C>>>=a.extra,$-=a.extra,a.back+=a.extra}a.was=a.length,a.mode=23;case 23:for(;me=(b=a.distcode[C&(1<<a.distbits)-1])>>>16&255,be=65535&b,!((ce=b>>>24)<=$);){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if(!(240&me)){for(Ae=ce,ze=me,Be=be;me=(b=a.distcode[Be+((C&(1<<Ae+ze)-1)>>Ae)])>>>16&255,be=65535&b,!(Ae+(ce=b>>>24)<=$);){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}C>>>=Ae,$-=Ae,a.back+=Ae}if(C>>>=ce,$-=ce,a.back+=ce,64&me){g.msg="invalid distance code",a.mode=30;break}a.offset=be,a.extra=15&me,a.mode=24;case 24:if(a.extra){for(_=a.extra;$<_;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}a.offset+=C&(1<<a.extra)-1,C>>>=a.extra,$-=a.extra,a.back+=a.extra}if(a.offset>a.dmax){g.msg="invalid distance too far back",a.mode=30;break}a.mode=25;case 25:if(ee===0)break e;if(Z=J-ee,a.offset>Z){if((Z=a.offset-Z)>a.whave&&a.sane){g.msg="invalid distance too far back",a.mode=30;break}fe=Z>a.wnext?(Z-=a.wnext,a.wsize-Z):a.wnext-Z,Z>a.length&&(Z=a.length),ke=a.window}else ke=te,fe=K-a.offset,Z=a.length;for(ee<Z&&(Z=ee),ee-=Z,a.length-=Z;te[K++]=ke[fe++],--Z;);a.length===0&&(a.mode=21);break;case 26:if(ee===0)break e;te[K++]=a.length,ee--,a.mode=21;break;case 27:if(a.wrap){for(;$<32;){if(j===0)break e;j--,C|=P[N++]<<$,$+=8}if(J-=ee,g.total_out+=J,a.total+=J,J&&(g.adler=a.check=a.flags?i(a.check,te,J,K-J):r(a.check,te,J,K-J)),J=ee,(a.flags?C:l(C))!==a.check){g.msg="incorrect data check",a.mode=30;break}$=C=0}a.mode=28;case 28:if(a.wrap&&a.flags){for(;$<32;){if(j===0)break e;j--,C+=P[N++]<<$,$+=8}if(C!==(4294967295&a.total)){g.msg="incorrect length check",a.mode=30;break}$=C=0}a.mode=29;case 29:U=1;break e;case 30:U=-3;break e;case 31:return-4;case 32:default:return c}return g.next_out=K,g.avail_out=ee,g.next_in=N,g.avail_in=j,a.hold=C,a.bits=$,(a.wsize||J!==g.avail_out&&a.mode<30&&(a.mode<27||T!==4))&&L(g,g.output,g.next_out,J-g.avail_out)?(a.mode=31,-4):(ae-=g.avail_in,J-=g.avail_out,g.total_in+=ae,g.total_out+=J,a.total+=J,a.wrap&&J&&(g.adler=a.check=a.flags?i(a.check,te,J,g.next_out-J):r(a.check,te,J,g.next_out-J)),g.data_type=a.bits+(a.last?64:0)+(a.mode===12?128:0)+(a.mode===20||a.mode===15?256:0),(ae==0&&J===0||T===4)&&U===v&&(U=-5),U)},f.inflateEnd=function(g){if(!g||!g.state)return c;var T=g.state;return T.window&&(T.window=null),g.state=null,v},f.inflateGetHeader=function(g,T){var a;return g&&g.state&&2&(a=g.state).wrap?((a.head=T).done=!1,v):c},f.inflateSetDictionary=function(g,T){var a,P=T.length;return g&&g.state?(a=g.state).wrap!==0&&a.mode!==11?c:a.mode===11&&r(1,T,P,0)!==a.check?-3:L(g,T,P,P)?(a.mode=31,-4):(a.havedict=1,v):c},f.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(n,y,f){var t=n("../utils/common"),r=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],i=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],o=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],u=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];y.exports=function(d,h,v,c,m,s,p,l){var x,E,A,w,R,D,O,I,F,L=l.bits,g=0,T=0,a=0,P=0,te=0,N=0,K=0,j=0,ee=0,C=0,$=null,ae=0,J=new t.Buf16(16),Z=new t.Buf16(16),fe=null,ke=0;for(g=0;g<=15;g++)J[g]=0;for(T=0;T<c;T++)J[h[v+T]]++;for(te=L,P=15;1<=P&&J[P]===0;P--);if(P<te&&(te=P),P===0)return m[s++]=20971520,m[s++]=20971520,l.bits=1,0;for(a=1;a<P&&J[a]===0;a++);for(te<a&&(te=a),g=j=1;g<=15;g++)if(j<<=1,(j-=J[g])<0)return-1;if(0<j&&(d===0||P!==1))return-1;for(Z[1]=0,g=1;g<15;g++)Z[g+1]=Z[g]+J[g];for(T=0;T<c;T++)h[v+T]!==0&&(p[Z[h[v+T]]++]=T);if(D=d===0?($=fe=p,19):d===1?($=r,ae-=257,fe=i,ke-=257,256):($=o,fe=u,-1),g=a,R=s,K=T=C=0,A=-1,w=(ee=1<<(N=te))-1,d===1&&852<ee||d===2&&592<ee)return 1;for(;;){for(O=g-K,F=p[T]<D?(I=0,p[T]):p[T]>D?(I=fe[ke+p[T]],$[ae+p[T]]):(I=96,0),x=1<<g-K,a=E=1<<N;m[R+(C>>K)+(E-=x)]=O<<24|I<<16|F|0,E!==0;);for(x=1<<g-1;C&x;)x>>=1;if(x!==0?(C&=x-1,C+=x):C=0,T++,--J[g]==0){if(g===P)break;g=h[v+p[T]]}if(te<g&&(C&w)!==A){for(K===0&&(K=te),R+=a,j=1<<(N=g-K);N+K<P&&!((j-=J[N+K])<=0);)N++,j<<=1;if(ee+=1<<N,d===1&&852<ee||d===2&&592<ee)return 1;m[A=C&w]=te<<24|N<<16|R-s|0}}return C!==0&&(m[R+C]=g-K<<24|64<<16|0),l.bits=te,0}},{"../utils/common":41}],51:[function(n,y,f){y.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(n,y,f){var t=n("../utils/common"),r=0,i=1;function o(b){for(var k=b.length;0<=--k;)b[k]=0}var u=0,d=29,h=256,v=h+1+d,c=30,m=19,s=2*v+1,p=15,l=16,x=7,E=256,A=16,w=17,R=18,D=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],O=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],I=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],F=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],L=new Array(2*(v+2));o(L);var g=new Array(2*c);o(g);var T=new Array(512);o(T);var a=new Array(256);o(a);var P=new Array(d);o(P);var te,N,K,j=new Array(c);function ee(b,k,V,G,B){this.static_tree=b,this.extra_bits=k,this.extra_base=V,this.elems=G,this.max_length=B,this.has_stree=b&&b.length}function C(b,k){this.dyn_tree=b,this.max_code=0,this.stat_desc=k}function $(b){return b<256?T[b]:T[256+(b>>>7)]}function ae(b,k){b.pending_buf[b.pending++]=255&k,b.pending_buf[b.pending++]=k>>>8&255}function J(b,k,V){b.bi_valid>l-V?(b.bi_buf|=k<<b.bi_valid&65535,ae(b,b.bi_buf),b.bi_buf=k>>l-b.bi_valid,b.bi_valid+=V-l):(b.bi_buf|=k<<b.bi_valid&65535,b.bi_valid+=V)}function Z(b,k,V){J(b,V[2*k],V[2*k+1])}function fe(b,k){for(var V=0;V|=1&b,b>>>=1,V<<=1,0<--k;);return V>>>1}function ke(b,k,V){var G,B,q=new Array(p+1),ne=0;for(G=1;G<=p;G++)q[G]=ne=ne+V[G-1]<<1;for(B=0;B<=k;B++){var Y=b[2*B+1];Y!==0&&(b[2*B]=fe(q[Y]++,Y))}}function ce(b){var k;for(k=0;k<v;k++)b.dyn_ltree[2*k]=0;for(k=0;k<c;k++)b.dyn_dtree[2*k]=0;for(k=0;k<m;k++)b.bl_tree[2*k]=0;b.dyn_ltree[2*E]=1,b.opt_len=b.static_len=0,b.last_lit=b.matches=0}function me(b){8<b.bi_valid?ae(b,b.bi_buf):0<b.bi_valid&&(b.pending_buf[b.pending++]=b.bi_buf),b.bi_buf=0,b.bi_valid=0}function be(b,k,V,G){var B=2*k,q=2*V;return b[B]<b[q]||b[B]===b[q]&&G[k]<=G[V]}function Ae(b,k,V){for(var G=b.heap[V],B=V<<1;B<=b.heap_len&&(B<b.heap_len&&be(k,b.heap[B+1],b.heap[B],b.depth)&&B++,!be(k,G,b.heap[B],b.depth));)b.heap[V]=b.heap[B],V=B,B<<=1;b.heap[V]=G}function ze(b,k,V){var G,B,q,ne,Y=0;if(b.last_lit!==0)for(;G=b.pending_buf[b.d_buf+2*Y]<<8|b.pending_buf[b.d_buf+2*Y+1],B=b.pending_buf[b.l_buf+Y],Y++,G===0?Z(b,B,k):(Z(b,(q=a[B])+h+1,k),(ne=D[q])!==0&&J(b,B-=P[q],ne),Z(b,q=$(--G),V),(ne=O[q])!==0&&J(b,G-=j[q],ne)),Y<b.last_lit;);Z(b,E,k)}function Be(b,k){var V,G,B,q=k.dyn_tree,ne=k.stat_desc.static_tree,Y=k.stat_desc.has_stree,ie=k.stat_desc.elems,ge=-1;for(b.heap_len=0,b.heap_max=s,V=0;V<ie;V++)q[2*V]!==0?(b.heap[++b.heap_len]=ge=V,b.depth[V]=0):q[2*V+1]=0;for(;b.heap_len<2;)q[2*(B=b.heap[++b.heap_len]=ge<2?++ge:0)]=1,b.depth[B]=0,b.opt_len--,Y&&(b.static_len-=ne[2*B+1]);for(k.max_code=ge,V=b.heap_len>>1;1<=V;V--)Ae(b,q,V);for(B=ie;V=b.heap[1],b.heap[1]=b.heap[b.heap_len--],Ae(b,q,1),G=b.heap[1],b.heap[--b.heap_max]=V,b.heap[--b.heap_max]=G,q[2*B]=q[2*V]+q[2*G],b.depth[B]=(b.depth[V]>=b.depth[G]?b.depth[V]:b.depth[G])+1,q[2*V+1]=q[2*G+1]=B,b.heap[1]=B++,Ae(b,q,1),2<=b.heap_len;);b.heap[--b.heap_max]=b.heap[1],function(re,De){var je,Re,Ze,z,X,W,Q=De.dyn_tree,oe=De.max_code,we=De.stat_desc.static_tree,Ee=De.stat_desc.has_stree,de=De.stat_desc.extra_bits,$e=De.stat_desc.extra_base,Ce=De.stat_desc.max_length,Oe=0;for(z=0;z<=p;z++)re.bl_count[z]=0;for(Q[2*re.heap[re.heap_max]+1]=0,je=re.heap_max+1;je<s;je++)Ce<(z=Q[2*Q[2*(Re=re.heap[je])+1]+1]+1)&&(z=Ce,Oe++),Q[2*Re+1]=z,oe<Re||(re.bl_count[z]++,X=0,$e<=Re&&(X=de[Re-$e]),W=Q[2*Re],re.opt_len+=W*(z+X),Ee&&(re.static_len+=W*(we[2*Re+1]+X)));if(Oe!==0){do{for(z=Ce-1;re.bl_count[z]===0;)z--;re.bl_count[z]--,re.bl_count[z+1]+=2,re.bl_count[Ce]--,Oe-=2}while(0<Oe);for(z=Ce;z!==0;z--)for(Re=re.bl_count[z];Re!==0;)oe<(Ze=re.heap[--je])||(Q[2*Ze+1]!==z&&(re.opt_len+=(z-Q[2*Ze+1])*Q[2*Ze],Q[2*Ze+1]=z),Re--)}}(b,k),ke(q,ge,b.bl_count)}function e(b,k,V){var G,B,q=-1,ne=k[1],Y=0,ie=7,ge=4;for(ne===0&&(ie=138,ge=3),k[2*(V+1)+1]=65535,G=0;G<=V;G++)B=ne,ne=k[2*(G+1)+1],++Y<ie&&B===ne||(Y<ge?b.bl_tree[2*B]+=Y:B!==0?(B!==q&&b.bl_tree[2*B]++,b.bl_tree[2*A]++):Y<=10?b.bl_tree[2*w]++:b.bl_tree[2*R]++,q=B,ge=(Y=0)===ne?(ie=138,3):B===ne?(ie=6,3):(ie=7,4))}function U(b,k,V){var G,B,q=-1,ne=k[1],Y=0,ie=7,ge=4;for(ne===0&&(ie=138,ge=3),G=0;G<=V;G++)if(B=ne,ne=k[2*(G+1)+1],!(++Y<ie&&B===ne)){if(Y<ge)for(;Z(b,B,b.bl_tree),--Y!=0;);else B!==0?(B!==q&&(Z(b,B,b.bl_tree),Y--),Z(b,A,b.bl_tree),J(b,Y-3,2)):Y<=10?(Z(b,w,b.bl_tree),J(b,Y-3,3)):(Z(b,R,b.bl_tree),J(b,Y-11,7));q=B,ge=(Y=0)===ne?(ie=138,3):B===ne?(ie=6,3):(ie=7,4)}}o(j);var M=!1;function _(b,k,V,G){J(b,(u<<1)+(G?1:0),3),function(B,q,ne,Y){me(B),ae(B,ne),ae(B,~ne),t.arraySet(B.pending_buf,B.window,q,ne,B.pending),B.pending+=ne}(b,k,V)}f._tr_init=function(b){M||(function(){var k,V,G,B,q,ne=new Array(p+1);for(B=G=0;B<d-1;B++)for(P[B]=G,k=0;k<1<<D[B];k++)a[G++]=B;for(a[G-1]=B,B=q=0;B<16;B++)for(j[B]=q,k=0;k<1<<O[B];k++)T[q++]=B;for(q>>=7;B<c;B++)for(j[B]=q<<7,k=0;k<1<<O[B]-7;k++)T[256+q++]=B;for(V=0;V<=p;V++)ne[V]=0;for(k=0;k<=143;)L[2*k+1]=8,k++,ne[8]++;for(;k<=255;)L[2*k+1]=9,k++,ne[9]++;for(;k<=279;)L[2*k+1]=7,k++,ne[7]++;for(;k<=287;)L[2*k+1]=8,k++,ne[8]++;for(ke(L,v+1,ne),k=0;k<c;k++)g[2*k+1]=5,g[2*k]=fe(k,5);te=new ee(L,D,h+1,v,p),N=new ee(g,O,0,c,p),K=new ee(new Array(0),I,0,m,x)}(),M=!0),b.l_desc=new C(b.dyn_ltree,te),b.d_desc=new C(b.dyn_dtree,N),b.bl_desc=new C(b.bl_tree,K),b.bi_buf=0,b.bi_valid=0,ce(b)},f._tr_stored_block=_,f._tr_flush_block=function(b,k,V,G){var B,q,ne=0;0<b.level?(b.strm.data_type===2&&(b.strm.data_type=function(Y){var ie,ge=4093624447;for(ie=0;ie<=31;ie++,ge>>>=1)if(1&ge&&Y.dyn_ltree[2*ie]!==0)return r;if(Y.dyn_ltree[18]!==0||Y.dyn_ltree[20]!==0||Y.dyn_ltree[26]!==0)return i;for(ie=32;ie<h;ie++)if(Y.dyn_ltree[2*ie]!==0)return i;return r}(b)),Be(b,b.l_desc),Be(b,b.d_desc),ne=function(Y){var ie;for(e(Y,Y.dyn_ltree,Y.l_desc.max_code),e(Y,Y.dyn_dtree,Y.d_desc.max_code),Be(Y,Y.bl_desc),ie=m-1;3<=ie&&Y.bl_tree[2*F[ie]+1]===0;ie--);return Y.opt_len+=3*(ie+1)+5+5+4,ie}(b),B=b.opt_len+3+7>>>3,(q=b.static_len+3+7>>>3)<=B&&(B=q)):B=q=V+5,V+4<=B&&k!==-1?_(b,k,V,G):b.strategy===4||q===B?(J(b,2+(G?1:0),3),ze(b,L,g)):(J(b,4+(G?1:0),3),function(Y,ie,ge,re){var De;for(J(Y,ie-257,5),J(Y,ge-1,5),J(Y,re-4,4),De=0;De<re;De++)J(Y,Y.bl_tree[2*F[De]+1],3);U(Y,Y.dyn_ltree,ie-1),U(Y,Y.dyn_dtree,ge-1)}(b,b.l_desc.max_code+1,b.d_desc.max_code+1,ne+1),ze(b,b.dyn_ltree,b.dyn_dtree)),ce(b),G&&me(b)},f._tr_tally=function(b,k,V){return b.pending_buf[b.d_buf+2*b.last_lit]=k>>>8&255,b.pending_buf[b.d_buf+2*b.last_lit+1]=255&k,b.pending_buf[b.l_buf+b.last_lit]=255&V,b.last_lit++,k===0?b.dyn_ltree[2*V]++:(b.matches++,k--,b.dyn_ltree[2*(a[V]+h+1)]++,b.dyn_dtree[2*$(k)]++),b.last_lit===b.lit_bufsize-1},f._tr_align=function(b){J(b,2,3),Z(b,E,L),function(k){k.bi_valid===16?(ae(k,k.bi_buf),k.bi_buf=0,k.bi_valid=0):8<=k.bi_valid&&(k.pending_buf[k.pending++]=255&k.bi_buf,k.bi_buf>>=8,k.bi_valid-=8)}(b)}},{"../utils/common":41}],53:[function(n,y,f){y.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(n,y,f){(function(t){(function(r,i){if(!r.setImmediate){var o,u,d,h,v=1,c={},m=!1,s=r.document,p=Object.getPrototypeOf&&Object.getPrototypeOf(r);p=p&&p.setTimeout?p:r,o={}.toString.call(r.process)==="[object process]"?function(A){process.nextTick(function(){x(A)})}:function(){if(r.postMessage&&!r.importScripts){var A=!0,w=r.onmessage;return r.onmessage=function(){A=!1},r.postMessage("","*"),r.onmessage=w,A}}()?(h="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",E,!1):r.attachEvent("onmessage",E),function(A){r.postMessage(h+A,"*")}):r.MessageChannel?((d=new MessageChannel).port1.onmessage=function(A){x(A.data)},function(A){d.port2.postMessage(A)}):s&&"onreadystatechange"in s.createElement("script")?(u=s.documentElement,function(A){var w=s.createElement("script");w.onreadystatechange=function(){x(A),w.onreadystatechange=null,u.removeChild(w),w=null},u.appendChild(w)}):function(A){setTimeout(x,0,A)},p.setImmediate=function(A){typeof A!="function"&&(A=new Function(""+A));for(var w=new Array(arguments.length-1),R=0;R<w.length;R++)w[R]=arguments[R+1];var D={callback:A,args:w};return c[v]=D,o(v),v++},p.clearImmediate=l}function l(A){delete c[A]}function x(A){if(m)setTimeout(x,0,A);else{var w=c[A];if(w){m=!0;try{(function(R){var D=R.callback,O=R.args;switch(O.length){case 0:D();break;case 1:D(O[0]);break;case 2:D(O[0],O[1]);break;case 3:D(O[0],O[1],O[2]);break;default:D.apply(i,O)}})(w)}finally{l(A),m=!1}}}}function E(A){A.source===r&&typeof A.data=="string"&&A.data.indexOf(h)===0&&x(+A.data.slice(h.length))}})(typeof self>"u"?t===void 0?this:t:self)}).call(this,typeof wt<"u"?wt:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(ra);var Ea=ra.exports;const Ia=_a(Ea);async function Le(S){const n=(window.getPageContainer||(y=>y||document.getElementById("page-content")))(S);if(n){n.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando documentos electrónicos...</div>';try{await ca(n)}catch(y){n.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(y.message)}</div>`}}}async function ca(S){var m,s,p,l,x,E,A,w,R,D,O;const[H,n,y]=await Promise.all([window.pb.listAll("electronic_documents",{sort:"-issue_date",expand:"transaction_id"}),window.pb.listAll("homologation_rules"),window.API.getSetting("company_nit").catch(()=>"")]),f=H.length,t=H.filter(I=>I.status==="pendiente").length,r=H.filter(I=>I.status==="contabilizado").length,i=H.filter(I=>I.radian_030_status==="sent").length,o=H.filter(I=>I.radian_032_status==="sent").length,u=H.filter(I=>I.radian_033_status==="sent").length;S.innerHTML=`
    <!-- Header & Acciones de Ingesta -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">Centro de Documentos Electrónicos & Buzón RADIAN</h3>
        <span class="badge badge-indigo text-[11px] font-semibold">RADIAN · XML</span>
        ${(window.gravyInfoTip||(()=>""))({title:"Buzón Tributario & RADIAN",normative:"Res. DIAN 000085/2022 · Art. 616-1 ET",whatIs:"Recepción centralizada de facturas electrónicas de proveedores (IMAP, Excel DIAN, XML o CUFE).",purpose:"Emitir eventos RADIAN (Acuse de recibo, Recibo de mercancía, Aceptación) para habilitar la deducibilidad fiscal y contabilizar en el ERP.",howItWorks:"Sincroniza desde DIAN/correo o arrastra archivos XML/ZIP; luego emite los eventos y causa la factura."})}
      </div>
      <div class="flex flex-wrap gap-2">
        <button class="btn btn-primary" id="btn-sync-dian-token" style="background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%); color: white; border: none; box-shadow: 0 4px 12px rgba(37,99,235,0.25);" title="Descargar facturas emitidas y recibidas directamente desde la DIAN con el enlace de acceso del representante legal"><i class="fas fa-bolt mr-1.5 text-amber-300"></i>Sincronizar DIAN con Token</button>
        <button class="btn btn-outline" id="btn-audit-dian" style="border-color: #0284C7; color: #0369A1;" title="Auditoría tributaria y cruce automático de compras y ventas GRAVY vs DIAN con detección de compras manuales"><i class="fas fa-scale-balanced mr-1.5 text-sky-600"></i>Auditoría Fiscal DIAN</button>
        <button class="btn btn-outline" id="btn-sync-imap" title="Conectar al buzón de correo IMAP y sincronizar facturas"><i class="fas fa-inbox mr-1.5"></i>Sincronizar Correo</button>
        <button class="btn btn-outline" id="btn-import-excel-dian" title="Importar reporte oficial Excel descargado de DIAN Muisca"><i class="fas fa-file-excel mr-1.5 text-emerald-600"></i>Importar Excel DIAN</button>
        <button class="btn btn-outline" id="btn-import-cufe" title="Importar documento directamente por su CUFE / TrackId"><i class="fas fa-barcode mr-1.5 text-indigo-600"></i>Importar CUFE</button>
        <button class="btn btn-outline" id="btn-cde-config" title="Configurar cuentas predeterminadas y reglas"><i class="fas fa-gear mr-1"></i>Configuración</button>
      </div>
    </div>

    <!-- KPIs -->
    <div class="grid grid-cols-2 md:grid-cols-6 gap-3 mb-5">
      ${ut("Total Documentos",f,"fas fa-file-invoice","#7C3AED","#EDE9FE")}
      ${ut("Pendientes ERP",t,"fas fa-clock","#D97706","#FEF3C7")}
      ${ut("Acuse DIAN (030)",i,"fas fa-envelope-circle-check","#0284C7","#E0F2FE")}
      ${ut("Recibo Bien (032)",o,"fas fa-box-open","#7C3AED","#EDE9FE")}
      ${ut("Título Valor (033)",u,"fas fa-award","#059669","#DCFCE7")}
      ${ut("Contabilizados",r,"fas fa-circle-check","#059669","#DCFCE7")}
    </div>

    <!-- Drag & Drop Zone -->
    <div id="cde-drop-zone" class="border-2 border-dashed rounded-2xl p-8 mb-5 text-center cursor-pointer transition-all hover:bg-slate-50 flex flex-col items-center justify-center" 
         style="border-color: #CBD5E1; background: #FAFDFE;">
      <i class="fas fa-cloud-arrow-up text-4xl mb-3" style="color: #64748B;"></i>
      <h4 class="font-bold text-sm" style="color: #334155;">Arrastra tus archivos XML, ZIP o PDF+XML aquí</h4>
      <p class="text-xs mt-1" style="color: #64748B;">O haz clic para seleccionar archivos desde tu equipo (almacena automáticamente el XML y el PDF original del proveedor)</p>
      <input type="file" id="cde-file-input" multiple accept=".xml,.zip,.pdf" class="hidden">
    </div>

    <!-- Progress Indicator -->
    <div id="cde-progress-container" class="hidden bg-white border rounded-2xl p-4 mb-5" style="border-color: #F0F0F0;">
      <div class="flex items-center justify-between mb-2">
        <span id="cde-progress-label" class="text-xs font-semibold" style="color: #475569;">Procesando archivos...</span>
        <span id="cde-progress-percent" class="text-xs font-bold" style="color: #7C3AED;">0%</span>
      </div>
      <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div id="cde-progress-bar" class="bg-violet-600 h-full w-0 transition-all duration-300"></div>
      </div>
    </div>

    <!-- Filtros -->
    <div class="bg-white rounded-2xl border p-3 mb-4 flex flex-wrap gap-3 items-center" style="border-color:#F0F0F0">
      <input id="cde-q" class="form-input flex-1 min-w-48" placeholder="Buscar por número, proveedor o CUFE...">
      <select id="cde-status-f" class="form-input" style="max-width:180px">
        <option value="">Todos los estados ERP</option>
        <option value="pendiente">Pendiente</option>
        <option value="homologado">Homologado</option>
        <option value="contabilizado">Contabilizado</option>
        <option value="error">Con Error</option>
      </select>
      <select id="cde-radian-f" class="form-input" style="max-width:200px">
        <option value="">Todos los eventos DIAN</option>
        <option value="contado">Pago de Contado (Sin RADIAN)</option>
        <option value="pending_030">Pendiente Acuse (030)</option>
        <option value="pending_032">Pendiente Recibo Bien (032)</option>
        <option value="033">Aceptada Título (033)</option>
        <option value="031">Reclamada DIAN (031)</option>
      </select>
      <select id="cde-source-f" class="form-input" style="max-width:160px">
        <option value="">Todos los orígenes</option>
        <option value="dian_token">Token DIAN</option>
        <option value="email">Buzón IMAP</option>
        <option value="excel_dian">Excel DIAN</option>
        <option value="manual_cufe">CUFE Manual</option>
        <option value="xml">Carga XML/ZIP</option>
      </select>
      <button class="btn btn-outline btn-sm text-xs" id="btn-cde-clear" title="Restablecer todos los filtros">
        <i class="fas fa-eraser mr-1"></i>Limpiar
      </button>
    </div>

    <!-- Tabla -->
    <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
      <div class="overflow-x-auto">
        <table class="data-table" id="cde-table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Número</th>
              <th>Emisor (Proveedor)</th>
              <th>Fecha Emisión</th>
              <th class="text-right">Subtotal</th>
              <th class="text-right">IVA</th>
              <th class="text-right">Total</th>
              <th>Estado ERP</th>
              <th>Eventos RADIAN (DIAN)</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="cde-tbody">
            ${H.length?H.map(I=>Aa(I)).join(""):'<tr><td colspan="10" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-file-invoice mr-2"></i>No hay documentos electrónicos en el buzón.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `;const d=document.getElementById("cde-drop-zone"),h=document.getElementById("cde-file-input");d==null||d.addEventListener("click",()=>h==null?void 0:h.click()),h==null||h.addEventListener("change",I=>ia(I.target.files,S)),(m=document.getElementById("btn-sync-dian-token"))==null||m.addEventListener("click",()=>Pa()),(s=document.getElementById("btn-audit-dian"))==null||s.addEventListener("click",()=>ma()),(p=document.getElementById("btn-cde-config"))==null||p.addEventListener("click",()=>la(S)),(l=document.getElementById("btn-sync-imap"))==null||l.addEventListener("click",()=>ua()),(x=document.getElementById("btn-import-excel-dian"))==null||x.addEventListener("click",()=>pa()),(E=document.getElementById("btn-import-cufe"))==null||E.addEventListener("click",()=>fa()),d==null||d.addEventListener("dragover",I=>{I.preventDefault(),d&&(d.style.borderColor="#7C3AED")}),d==null||d.addEventListener("dragleave",()=>{d&&(d.style.borderColor="#CBD5E1")}),d==null||d.addEventListener("drop",I=>{var F;I.preventDefault(),d&&(d.style.borderColor="#CBD5E1"),(F=I.dataTransfer)!=null&&F.files&&ia(I.dataTransfer.files,S)});const v=()=>{var a,P,te,N;const I=(a=document.getElementById("cde-q"))==null?void 0:a.value.toLowerCase().trim(),F=(P=document.getElementById("cde-status-f"))==null?void 0:P.value,L=(te=document.getElementById("cde-radian-f"))==null?void 0:te.value,g=(N=document.getElementById("cde-source-f"))==null?void 0:N.value;document.querySelectorAll("#cde-tbody tr").forEach(K=>{if(K.children.length===1&&K.textContent.includes("No hay"))return;const j=K.textContent.toLowerCase(),ee=K.dataset.status,C=K.dataset.radian,$=K.dataset.source,ae=!I||j.includes(I),J=!F||ee===F;let Z=!0;L==="contado"?Z=C==="contado":L==="pending_030"?Z=C!=="030"&&C!=="032"&&C!=="033"&&C!=="031"&&C!=="contado":L==="pending_032"?Z=C==="030":L&&(Z=C===L);const fe=!g||$===g;K.style.display=ae&&J&&Z&&fe?"":"none"})};(A=document.getElementById("cde-q"))==null||A.addEventListener("input",v),(w=document.getElementById("cde-status-f"))==null||w.addEventListener("change",v),(R=document.getElementById("cde-radian-f"))==null||R.addEventListener("change",v),(D=document.getElementById("cde-source-f"))==null||D.addEventListener("change",v),(O=document.getElementById("btn-cde-clear"))==null||O.addEventListener("click",()=>{const I=document.getElementById("cde-q"),F=document.getElementById("cde-status-f"),L=document.getElementById("cde-radian-f"),g=document.getElementById("cde-source-f");I&&(I.value=""),F&&(F.value=""),L&&(L.value=""),g&&(g.value=""),v()});const c=document.getElementById("cde-table");c&&window.makeTableSortable(c)}function ut(S,H,n,y,f){return`
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${S}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${y};background:${f}">
          <i class="${n}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950 font-mono" style="font-variant-numeric:tabular-nums">${H}</p>
    </div>
  `}function Aa(S){var p,l,x;const H={invoice_purchase:"Compra / Servicio",invoice_sale:"Venta",credit_note:"Nota Crédito",debit_note:"Nota Débito",support_document:"Doc. Soporte",payroll:"Nómina",payroll_adjust:"Ajuste Nómina"},n={pendiente:"badge-gray",homologado:"badge-blue",contabilizado:"badge-green",error:"badge-red"},y={invoice_purchase:"fa-cart-shopping text-blue-500",invoice_sale:"fa-file-invoice text-emerald-500",credit_note:"fa-file-signature text-orange-500",debit_note:"fa-file-lines text-red-500",support_document:"fa-file-contract text-purple-500"},f=(p=S.expand)==null?void 0:p.transaction_id,t=(f==null?void 0:f.number)||"",i=((f==null?void 0:f.status)||"")==="draft",o=(((l=window.pb.currentUser)==null?void 0:l.role)||"").toLowerCase(),u=window.can?window.can("canApprove"):["superadmin","administrador","admin","contador"].includes(o),d=["superadmin","administrador","admin","contador"].includes(o),h=S.document_type==="invoice_purchase"||!S.document_type.includes("sale");let v="";const c=S.radian_030_status==="not_applicable"||S.radian_030_status==="contado"||S.radian_last_response&&S.radian_last_response.toLowerCase().includes("contado");if(!h)v='<span class="text-[11px] text-slate-400 italic">Emisión Propia</span>';else if(c)v=`
      <div class="flex items-center gap-1.5" title="Factura de Contado: Conforme a la Res. DIAN 000085 de 2022, no requiere ni admite acuses de recibo en RADIAN al no constituir título valor para circulación.">
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          <i class="fas fa-money-bill-wave text-slate-400 text-[9px]"></i>
          Pago de Contado
        </span>
        <span class="text-[10px] text-slate-400 cursor-help" title="Exenta de eventos RADIAN por pago de contado (Res. DIAN 000085 de 2022)">
          <i class="fas fa-circle-info hover:text-slate-600"></i>
        </span>
      </div>
    `;else if(S.radian_031_status==="sent")v=`
      <div class="flex items-center gap-1.5 flex-wrap">
        <span class="badge bg-rose-100 text-rose-800 text-[10px] font-bold border border-rose-300" title="Causal ${S.radian_031_claim_code||"01"}: ${window.esc(S.radian_031_notes||"")}">
          <i class="fas fa-ban mr-1"></i>031 Reclamada
        </span>
        <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1 text-slate-400 hover:text-slate-700" title="Ver auditoría de eventos DIAN" onclick="window.openRadianHistoryModal('${S.id}')">
          <i class="fas fa-clock-rotate-left"></i>
        </button>
      </div>
    `;else if(S.radian_033_status==="sent")v=`
      <div class="flex items-center gap-1.5 flex-wrap">
        <span class="badge bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-300" title="Título Valor RADIAN constituido (${S.radian_033_date||""})">
          <i class="fas fa-award mr-1"></i>033 Título Valor
        </span>
        <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1 text-slate-400 hover:text-slate-700" title="Ver auditoría de eventos DIAN" onclick="window.openRadianHistoryModal('${S.id}')">
          <i class="fas fa-clock-rotate-left"></i>
        </button>
      </div>
    `;else{const E=S.radian_030_status==="sent",A=S.radian_032_status==="sent";v=`
      <div class="relative inline-block text-left" id="radian-dropdown-wrapper-${S.id}">
        <div class="flex items-center gap-1 flex-wrap">
          ${E?`
            <span class="badge badge-green text-[10px] font-semibold" title="DIAN 030 - Acuse de Recibo enviado (${S.radian_030_date||""})">
              <i class="fas fa-check mr-0.5"></i>030
            </span>
          `:""}

          ${A?`
            <span class="badge badge-green text-[10px] font-semibold" title="DIAN 032 - Recibo de bien/servicio confirmado (${S.radian_032_date||""})">
              <i class="fas fa-check mr-0.5"></i>032
            </span>
          `:""}

          <!-- Botón Menú Desplegable [ Emitir Evento ▼ ] -->
          <button type="button" class="btn btn-outline btn-sm text-[10px] py-0.5 px-2 font-medium border-violet-300 text-violet-700 hover:bg-violet-50 flex items-center gap-1 rounded-md transition active:scale-98" onclick="window._toggleRadianMenu(event, '${S.id}')" title="Opciones de eventos y reclamos DIAN">
            <span>Emitir Evento</span>
            <i class="fas fa-chevron-down text-[8px] ml-0.5"></i>
          </button>

          <!-- Historial -->
          <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1 text-slate-400 hover:text-slate-700 ml-0.5" title="Ver auditoría de eventos DIAN" onclick="window.openRadianHistoryModal('${S.id}')">
            <i class="fas fa-clock-rotate-left"></i>
          </button>
        </div>

        <!-- Menú Flotante de Opciones RADIAN -->
        <div id="radian-menu-${S.id}" class="radian-dropdown-menu hidden absolute left-0 z-50 mt-1 w-56 rounded-xl shadow-xl bg-white border border-slate-200 py-1.5 ring-1 ring-black ring-opacity-5 divide-y divide-slate-100 text-left">
          <div class="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Eventos RADIAN DIAN
          </div>
          <div class="py-1">
            ${E?`
              <div class="px-3 py-1.5 flex items-center justify-between text-slate-400 bg-slate-50 text-[11px] cursor-default">
                <span class="flex items-center gap-1.5"><i class="fas fa-check text-emerald-500"></i>030 Acuse de Recibo</span>
                <span class="text-[9px] text-emerald-600 font-mono font-bold">Enviado</span>
              </div>
            `:`
              <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window.openRadianEventModal('${S.id}', '030')" class="px-3 py-2 flex items-center justify-between text-slate-700 hover:bg-violet-50 hover:text-violet-700 text-[11px] font-medium transition">
                <span class="flex items-center gap-1.5"><i class="fas fa-envelope-open-text text-violet-600"></i>030 Acuse de Recibo</span>
                <span class="text-[9px] text-violet-600 bg-violet-100 px-1.5 py-0.2 rounded font-bold">Paso 1</span>
              </a>
            `}

            ${A?`
              <div class="px-3 py-1.5 flex items-center justify-between text-slate-400 bg-slate-50 text-[11px] cursor-default">
                <span class="flex items-center gap-1.5"><i class="fas fa-check text-emerald-500"></i>032 Recibo del Bien</span>
                <span class="text-[9px] text-emerald-600 font-mono font-bold">Enviado</span>
              </div>
            `:E?`
              <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window.openRadianEventModal('${S.id}', '032')" class="px-3 py-2 flex items-center justify-between text-slate-700 hover:bg-violet-50 hover:text-violet-700 text-[11px] font-medium transition">
                <span class="flex items-center gap-1.5"><i class="fas fa-box-open text-indigo-600"></i>032 Recibo del Bien</span>
                <span class="text-[9px] text-indigo-600 bg-indigo-100 px-1.5 py-0.2 rounded font-bold">Paso 2</span>
              </a>
            `:`
              <div class="px-3 py-1.5 flex items-center justify-between text-slate-300 text-[11px] cursor-not-allowed" title="Requiere emitir primero el Evento 030">
                <span class="flex items-center gap-1.5"><i class="fas fa-lock text-slate-300"></i>032 Recibo del Bien</span>
                <span class="text-[9px] text-slate-400">Req. 030</span>
              </div>
            `}

            ${A?`
              <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window.openRadianEventModal('${S.id}', '033')" class="px-3 py-2 flex items-center justify-between text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 text-[11px] font-medium transition">
                <span class="flex items-center gap-1.5"><i class="fas fa-award text-emerald-600"></i>033 Aceptación Expresa</span>
                <span class="text-[9px] text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded font-bold">Título</span>
              </a>
            `:`
              <div class="px-3 py-1.5 flex items-center justify-between text-slate-300 text-[11px] cursor-not-allowed" title="Requiere confirmar primero el Recibo del Bien (032)">
                <span class="flex items-center gap-1.5"><i class="fas fa-lock text-slate-300"></i>033 Aceptación Expresa</span>
                <span class="text-[9px] text-slate-400">Req. 032</span>
              </div>
            `}
          </div>

          <div class="py-1">
            <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window.openRadianClaimModal('${S.id}', '${window.esc(S.number)}', '${window.esc(S.supplier_name)}')" class="px-3 py-2 flex items-center justify-between text-rose-600 hover:bg-rose-50 hover:text-rose-700 text-[11px] font-medium transition">
              <span class="flex items-center gap-1.5"><i class="fas fa-triangle-exclamation text-rose-500"></i>031 Reclamo / Rechazo</span>
              <span class="text-[9px] text-rose-700 bg-rose-100 border border-rose-200 px-1.5 py-0.2 rounded font-semibold">Disputa</span>
            </a>
          </div>

          <div class="py-1 border-t border-slate-100 bg-slate-50/70 rounded-b-xl">
            <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window._syncRadianDocEvents('${S.id}')" class="px-3 py-2 flex items-center justify-between text-indigo-600 hover:bg-indigo-50 hover:text-indigo-800 text-[11px] font-semibold transition" title="Consultar en tiempo real ante la DIAN si este documento ya tiene eventos registrados (030, 032, 033)">
              <span class="flex items-center gap-1.5"><i class="fas fa-arrows-rotate text-indigo-500"></i>Sincronizar Eventos DIAN</span>
              <span class="text-[9px] text-indigo-700 bg-indigo-100 border border-indigo-200 px-1.5 py-0.2 rounded font-bold">Consultar</span>
            </a>
          </div>
        </div>
      </div>
    `}const m=c?"contado":S.radian_031_status==="sent"?"031":S.radian_033_status==="sent"?"033":S.radian_032_status==="sent"?"032":S.radian_030_status==="sent"?"030":"none",s=S.reception_source||"xml";return`
    <tr data-id="${S.id}" data-status="${S.status}" data-radian="${m}" data-source="${s}">
      <td class="font-medium text-xs">
        <i class="fas ${y[S.document_type]||"fa-file text-slate-500"} mr-2"></i>
        ${H[S.document_type]||S.document_type}
      </td>
      <td><span class="font-mono font-semibold">${window.esc(S.number)}</span></td>
      <td>
        <div class="font-medium text-xs">${window.esc(S.supplier_name)}</div>
        <div class="text-[10px] text-gray-400">NIT: ${window.esc(S.supplier_nit)}</div>
      </td>
      <td><span class="text-xs">${window.esc(S.issue_date)}</span></td>
      <td class="text-right font-mono text-xs" style="font-variant-numeric:tabular-nums">${window.fmt(S.subtotal)}</td>
      <td class="text-right font-mono text-xs" style="font-variant-numeric:tabular-nums">${window.fmt(S.tax_amount)}</td>
      <td class="text-right font-mono text-xs font-bold text-violet-800" style="font-variant-numeric:tabular-nums">${window.fmt(S.total)}</td>
      <td>
        <span class="badge ${n[S.status]||"badge-gray"} text-xs capitalize">${window.esc(window.translateStatus?window.translateStatus(S.status):S.status)}</span>
      </td>
      <td>
        ${v}
      </td>
      <td>
        <div class="flex items-center gap-1.5">
          <button class="btn btn-outline btn-sm text-[11px] py-1 px-2" title="Ver Detalle XML" onclick="viewDocXmlDetails('${S.id}')">
            <i class="fas fa-eye"></i>
          </button>
          ${S.pdf_file?`
            <a href="${(window.PB_URL||((x=window.pb)==null?void 0:x.baseUrl)||"").replace(/\/+$/,"")}/api/files/electronic_documents/${S.id}/${encodeURIComponent(S.pdf_file)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm text-rose-600 hover:bg-rose-50 border-rose-200 text-[11px] py-1 px-2 transition" title="Ver PDF original del proveedor">
              <i class="fas fa-file-pdf"></i>
            </a>
          `:`
            <button type="button" disabled class="btn btn-outline btn-sm text-slate-300 border-slate-200 text-[11px] py-1 px-2 cursor-not-allowed opacity-60" title="Sin PDF original adjunto">
              <i class="fas fa-file-pdf"></i>
            </button>
          `}

          ${S.status!=="contabilizado"?`
            <button class="btn btn-primary btn-sm text-[11px] py-1 px-2" title="Homologar y Contabilizar en ERP" onclick="openDocHomologationModal('${S.id}')">
              <i class="fas fa-magic"></i> Contabilizar
            </button>
            <button class="btn btn-outline btn-sm text-red-500 hover:bg-red-50 text-[11px] py-1 px-2 transition" title="Eliminar registro no contabilizado" onclick="deleteDocElectronico('${S.id}')">
              <i class="fas fa-trash-can"></i>
            </button>
          `:`
            ${i?`
              <span class="badge badge-orange text-xs" title="Comprobante en Borrador: ${t}">
                <i class="fas fa-file-pen mr-1"></i>${t||"Borrador"}
              </span>
              ${u?`
                <button class="btn btn-primary btn-sm text-[10px] py-0.5 px-1.5 transition ml-1" title="Aprobar comprobante contable y aplicar inventario" onclick="window.approveCdeTx('${S.id}', '${f==null?void 0:f.id}')">
                  <i class="fas fa-check mr-0.5"></i> Aprobar
                </button>
              `:""}
            `:`
              <span class="text-xs text-emerald-600 font-semibold" title="Transacción Aprobada: ${t}">
                <i class="fas fa-check-double mr-1"></i>${t||"Listo"}
              </span>
            `}
            ${d?`
              <button class="btn btn-outline btn-sm text-red-500 hover:bg-red-50 text-[10px] py-0.5 px-1.5 transition ml-1" title="Reversar contabilización" onclick="window.reverseDocContabilization('${S.id}')">
                <i class="fas fa-undo"></i> Reversar
              </button>
            `:""}
          `}
        </div>
      </td>
    </tr>
  `}async function ia(S,H){var w,R,D;if(!S||!S.length)return;const n=document.getElementById("cde-progress-container"),y=document.getElementById("cde-progress-label"),f=document.getElementById("cde-progress-percent"),t=document.getElementById("cde-progress-bar");n==null||n.classList.remove("hidden"),A(0,"Iniciando importación...");let r=0,i=0,o=0,u=0,d=0;const h=20*1024*1024,v=O=>{var F;return(((F=O.split("/").pop())==null?void 0:F.split("\\").pop())||O).replace(/\.[^/.]+$/,"")},c=(O,I)=>{if(!O.length||!I.length)return;const F=(L,g)=>{var T;if(g.blob.size>h){window.showToast(`El PDF "${g.name}" supera los 20 MB y fue omitido.`,"warning"),g.used=!0;return}L.pdfName=((T=g.name.split("/").pop())==null?void 0:T.split("\\").pop())||g.name,L.pdfBlob=g.blob,g.used=!0};if(O.length===1&&I.length===1){F(O[0],I[0]);return}for(const L of O){const g=v(L.name).toLowerCase();let T=I.find(a=>!a.used&&v(a.name).toLowerCase()===g);if(!T){const a=String(L.parsedData.number||"").trim().toLowerCase(),P=a.replace(/[^a-z0-9]/g,"");a.length>=3&&(T=I.find(te=>{if(te.used)return!1;const N=v(te.name).toLowerCase();return N.includes(a)||P.length>=3&&N.replace(/[^a-z0-9]/g,"").includes(P)}))}T&&F(L,T)}},m=[],s=[],p=[];for(let O=0;O<S.length;O++){const I=S[O],F=I.name.toLowerCase();if(A(0,`Abriendo ${I.name}...`),F.endsWith(".zip"))try{const L=await Ia.loadAsync(I),g=[],T=[],a=Object.keys(L.files).filter(P=>!L.files[P].dir);for(const P of a){const te=P.toLowerCase();if(te.endsWith(".xml")){const N=await L.files[P].async("string");try{const K=sa(N);K?g.push({name:P,content:N,parsedData:K}):d++}catch{d++}}else if(te.endsWith(".pdf")){const N=await L.files[P].async("blob");T.push({name:P,blob:new Blob([N],{type:"application/pdf"}),used:!1})}}c(g,T),g.length===0&&T.length>0&&(u+=T.length),m.push(...g)}catch(L){console.error(`Error descompresión ZIP ${I.name}:`,L),d++}else if(F.endsWith(".xml"))try{const L=await Ca(I),g=sa(L);g?s.push({name:I.name,content:L,parsedData:g}):d++}catch(L){console.error(`Error leyendo XML ${I.name}:`,L),d++}else F.endsWith(".pdf")&&p.push({name:I.name,blob:new Blob([I],{type:"application/pdf"}),used:!1})}c(s,p),s.length===0&&p.length>0&&(u+=p.length),m.push(...s);const l=m.length;if(!l){A(100,"Completado");const O=u>0?`Se omitieron ${u} PDF(s) sin XML/CUFE válido.`:"No se encontraron archivos XML válidos para importar";window.showToast(O,"warning"),setTimeout(()=>n==null?void 0:n.classList.add("hidden"),2500);return}const x=window.pb.currentUser;for(let O=0;O<l;O++){const I=m[O],F=Math.round(O/l*100);A(F,`Procesando ${I.name} (${O+1}/${l})...`);try{const L=I.parsedData,g=await window.pb.list("electronic_documents",{filter:`uuid = "${window.pb.escapeFilterValue(L.uuid)}"`,perPage:1});if(g.items.length){const N=g.items[0],K=!N.pdf_file&&I.pdfBlob,j=!N.xml_file&&I.content;if(K||j){const ee=new FormData;if(K&&I.pdfBlob){const C=(I.pdfName||`factura_${L.number||L.uuid.slice(0,12)}.pdf`).replace(/[^a-zA-Z0-9_\-\.]/g,"_");ee.append("pdf_file",I.pdfBlob,C)}if(j){const C=(((w=I.name.split("/").pop())==null?void 0:w.split("\\").pop())||`factura_${L.number||L.uuid.slice(0,12)}.xml`).replace(/[^a-zA-Z0-9_\-\.]/g,"_");ee.append("xml_file",new Blob([I.content],{type:"text/xml"}),C)}await window.pb.update("electronic_documents",N.id,ee),K&&o++}i++;continue}const T={uuid:L.uuid,number:L.number,document_type:L.documentType,status:"pendiente",issue_date:L.issueDate,supplier_nit:L.supplierNit,supplier_name:L.supplierName,customer_nit:L.customerNit,customer_name:L.customerName,subtotal:L.subtotal,tax_amount:L.taxAmount,total:L.total,processed:!1,import_date:window.todayStr(),user_id:(x==null?void 0:x.id)||"",supplier_details:JSON.stringify(L.supplierDetails)},a=new FormData;Object.entries(T).forEach(([N,K])=>{K!=null&&a.append(N,String(K))});const P=(((R=I.name.split("/").pop())==null?void 0:R.split("\\").pop())||`factura_${L.number||L.uuid.slice(0,12)}.xml`).replace(/[^a-zA-Z0-9_\-\.]/g,"_");if(a.append("xml_file",new Blob([I.content],{type:"text/xml"}),P),I.pdfBlob){const N=(I.pdfName||`factura_${L.number||L.uuid.slice(0,12)}.pdf`).replace(/[^a-zA-Z0-9_\-\.]/g,"_");a.append("pdf_file",I.pdfBlob,N)}const te=await window.pb.create("electronic_documents",a);if(L.uuid){const N=window.PB_URL||((D=window.pb)==null?void 0:D.baseUrl)||"";fetch(`${N}/api/radian/import-cufe`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cufe:L.uuid,number:L.number,supplier_name:L.supplierName,supplier_nit:L.supplierNit})}).catch(()=>{})}for(const N of L.lines)await window.pb.create("electronic_document_items",{document_id:te.id,code:N.code,unspsc_code:N.unspscCode,description:N.description,qty:N.qty,price:N.price,subtotal:N.subtotal});for(const N of L.taxes)await window.pb.create("electronic_document_taxes",{document_id:te.id,tax_type:N.taxType,rate:N.rate,base:N.base,amount:N.amount});r++}catch(L){console.error(`Error parseando/guardando XML ${I.name}:`,L),d++}}const E=[o>0?`PDFs adjuntados a existentes: ${o}`:"",u>0?`PDFs sin XML omitidos: ${u}`:""].filter(Boolean).join(", ");A(100,`Importación finalizada. Nuevos: ${r}, Omitidos: ${i}, Errores: ${d}${E?` (${E})`:""}`),window.showToast(`Importación masiva: ${r} nuevos, ${i} duplicados${E?` (${E})`:""}.`,"success"),setTimeout(()=>{n==null||n.classList.add("hidden"),ca(H)},3500);function A(O,I){f&&(f.textContent=`${O}%`),y&&(y.textContent=I),t&&(t.style.width=`${O}%`)}}function Ca(S){return new Promise((H,n)=>{const y=new FileReader;y.onload=()=>H(y.result),y.onerror=()=>n(y.error),y.readAsText(S)})}function da(S,H){let n=S.getElementsByTagName(H)[0];if(!n){const y=H.split(":").pop()||"";n=S.getElementsByTagName(y)[0],n||(n=S.querySelector(`[localName="${y}"]`))}return n}function Ue(S,H){const n=da(S,H);return n?n.textContent.trim():""}function Ct(S,H){let n=S;for(const y of H)if(n=da(n,y),!n)return null;return n}function xe(S,H){const n=Ct(S,H);return n?n.textContent.trim():""}function kt(S,H=0,n=0){if(!S||!S.length)return[];const y={};for(const t of S){const r=(t.tax_type||t.taxType||"iva").toLowerCase(),i=parseFloat(t.rate)||0,o=`${r}_${i}`;y[o]||(y[o]=[]),y[o].push(t)}const f=[];for(const t of Object.keys(y)){const r=y[t],i=r.find(o=>Math.abs(parseFloat(o.amount||0)-n)<.05&&parseFloat(o.amount||0)>0||Math.abs(parseFloat(o.base||0)-H)<.05&&parseFloat(o.base||0)>0);if(i&&r.length>1)f.push({id:i.id,tax_type:(i.tax_type||i.taxType||"iva").toLowerCase(),taxType:(i.tax_type||i.taxType||"iva").toLowerCase(),rate:parseFloat(i.rate)||0,base:parseFloat(i.base)||H,amount:parseFloat(i.amount)||n});else{const o=r[0],u=r.length>1&&r.every(v=>Math.abs(parseFloat(v.base||0)-parseFloat(o.base||0))<.01&&Math.abs(parseFloat(v.amount||0)-parseFloat(o.amount||0))<.01);let d=0,h=0;u&&(Math.abs(parseFloat(o.amount||0)-n)<.05||Math.abs(parseFloat(o.base||0)-H)<.05)?(d=parseFloat(o.base)||0,h=parseFloat(o.amount)||0):(d=r.reduce((v,c)=>v+(parseFloat(c.base)||0),0),h=r.reduce((v,c)=>v+(parseFloat(c.amount)||0),0)),f.push({id:o.id,tax_type:(o.tax_type||o.taxType||"iva").toLowerCase(),taxType:(o.tax_type||o.taxType||"iva").toLowerCase(),rate:parseFloat(o.rate)||0,base:Math.round(d*100)/100,amount:Math.round(h*100)/100})}}return f}function sa(S){let n=new DOMParser().parseFromString(S,"text/xml");if(n.getElementsByTagName("parsererror").length)throw new Error("El archivo XML no tiene un formato válido.");let y=n.documentElement;if(y.localName==="AttachedDocument"||y.tagName.endsWith("AttachedDocument")){const N=n.getElementsByTagName("cbc:Description")[0]||n.getElementsByTagName("Description")[0];if(N&&N.textContent){const K=N.textContent.trim();n=new DOMParser().parseFromString(K,"text/xml"),y=n.documentElement}}const f=y.localName||y.tagName.split(":").pop()||"";if(!["Invoice","CreditNote","DebitNote"].includes(f))throw new Error(`Tipo de documento XML no soportado: ${f}`);const r=Ue(n,"cbc:UUID")||Ue(n,"UUID"),i=Ue(n,"cbc:ID")||Ue(n,"ID"),o=Ue(n,"cbc:IssueDate")||Ue(n,"IssueDate");if(!r||!i)throw new Error("No se pudo extraer el CUFE o el número del documento.");let u=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyTaxScheme","cbc:CompanyID"]);u||(u=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyIdentification","cbc:ID"]));let d=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyLegalEntity","cbc:RegistrationName"]);d||(d=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyName","cbc:Name"])),d||(d=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyLegalEntity","cbc:Name"]));const h=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:Contact","cbc:ElectronicMail"]),v=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:Contact","cbc:Telephone"]);let c=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PhysicalLocation","cac:Address","cac:AddressLine","cbc:Line"]);c||(c=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:RegistrationAddress","cac:AddressLine","cbc:Line"]));let m=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PhysicalLocation","cac:Address","cbc:CityName"]);m||(m=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:RegistrationAddress","cbc:CityName"]));let s=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PhysicalLocation","cac:Address","cbc:CountrySubentity"]);s||(s=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:RegistrationAddress","cbc:CountrySubentity"]));let p=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PhysicalLocation","cac:Address","cac:Country","cbc:IdentificationCode"]);p||(p=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:RegistrationAddress","cac:Country","cbc:IdentificationCode"])||"CO");const l=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyTaxScheme","cbc:TaxLevelCode"]);let x="COMUN";l&&(l.includes("O-13")?x="GRAN_CONTR":l.includes("O-48")||l.includes("R-99")?x="NO_RESP":l.includes("O-49")&&(x="SIMPLIFICADO"));const E=Ct(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyTaxScheme","cbc:CompanyID"])||Ct(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyIdentification","cbc:ID"]),A=E&&E.getAttribute("schemeID")||"";let w=xe(n,["cac:AccountingCustomerParty","cac:Party","cac:PartyTaxScheme","cbc:CompanyID"]);w||(w=xe(n,["cac:AccountingCustomerParty","cac:Party","cac:PartyIdentification","cbc:ID"]));let R=xe(n,["cac:AccountingCustomerParty","cac:Party","cac:PartyLegalEntity","cbc:RegistrationName"]);R||(R=xe(n,["cac:AccountingCustomerParty","cac:Party","cac:PartyName","cbc:Name"]));const D=parseFloat(xe(n,["cac:LegalMonetaryTotal","cbc:LineExtensionAmount"]))||0,O=parseFloat(Ue(n,"cbc:TaxAmount"))||0;let I=parseFloat(xe(n,["cac:LegalMonetaryTotal","cbc:PayableAmount"]))||0;I||(I=parseFloat(xe(n,["cac:LegalMonetaryTotal","cbc:TaxInclusiveAmount"]))||0);let F="invoice_purchase";f==="CreditNote"?F="credit_note":f==="DebitNote"&&(F="debit_note");const L=[],g=f==="Invoice"?"cac:InvoiceLine":f==="CreditNote"?"cac:CreditNoteLine":"cac:DebitNoteLine",T=n.getElementsByTagName(g);for(let N=0;N<T.length;N++){const K=T[N],j=Ue(K,"cbc:ID"),ee=xe(K,["cac:Item","cbc:Description"]),C=xe(K,["cac:Item","cac:SellersItemIdentification","cbc:ID"]),$=xe(K,["cac:Item","cac:StandardItemIdentification","cbc:ID"]);let ae=K.getElementsByTagName("cbc:InvoicedQuantity")[0]||K.getElementsByTagName("cbc:CreditedQuantity")[0]||K.getElementsByTagName("cbc:DebitedQuantity")[0];ae||(ae=K.querySelector('*[tagName*="Quantity"]'));const J=parseFloat((ae==null?void 0:ae.textContent)||"0")||0,Z=parseFloat(Ue(K,"cbc:LineExtensionAmount"))||0,fe=parseFloat(xe(K,["cac:Price","cbc:PriceAmount"]))||Z/(J||1);L.push({code:C||j,unspscCode:$,description:ee,qty:J,price:fe,subtotal:Z})}const a=[],P=n.getElementsByTagName("cac:TaxTotal");for(let N=0;N<P.length;N++){const K=P[N];if(K.parentNode!==y)continue;const j=K.getElementsByTagName("cac:TaxSubtotal");for(let ee=0;ee<j.length;ee++){const C=j[ee],$=xe(C,["cac:TaxCategory","cac:TaxScheme","cbc:ID"]),ae=parseFloat(xe(C,["cac:TaxCategory","cbc:Percent"]))||0,J=parseFloat(Ue(C,"cbc:TaxableAmount"))||0,Z=parseFloat(Ue(C,"cbc:TaxAmount"))||0;let fe="iva";$==="02"?fe="ica":($==="03"||$==="04")&&(fe="inc"),a.push({taxType:fe,rate:ae,base:J,amount:Z})}}const te=kt(a,D,O);return{uuid:r,number:i,documentType:F,issueDate:o,supplierNit:u.replace(/[^0-9\-]/g,""),supplierName:d||"Proveedor Desconocido",customerNit:w.replace(/[^0-9\-]/g,""),customerName:R||"Adquirente",subtotal:D,taxAmount:O,total:I,lines:L,taxes:te,supplierDetails:{email:h||"",phone:v||"",address:c||"",city:m||"",department:s||"",country:p||"",dv:A||"",tax_regime:x,person_type:u.replace(/[^0-9]/g,"").length>=9&&(u.startsWith("8")||u.startsWith("9"))?"JURIDICA":"NATURAL"}}}async function ka(S){try{const H=await window.pb.get("electronic_documents",S);if(H.status==="contabilizado")return window.showToast("No se puede eliminar un documento que ya fue contabilizado. Reversa la contabilización primero.","warning");if(!confirm(`¿Estás seguro de eliminar el documento ${H.number} (${H.supplier_name})? Esta acción borrará el registro del grid.`))return;const[n,y]=await Promise.all([window.pb.listAll("electronic_document_items",{filter:`document_id = "${S}"`}),window.pb.listAll("electronic_document_taxes",{filter:`document_id = "${S}"`})]);for(const f of n)await window.pb.delete("electronic_document_items",f.id).catch(()=>{});for(const f of y)await window.pb.delete("electronic_document_taxes",f.id).catch(()=>{});await window.pb.delete("electronic_documents",S),window.showToast("Documento electrónico eliminado correctamente","success"),Le()}catch(H){window.showToast(`Error al eliminar documento: ${H.message}`,"error")}}async function Sa(S){try{const H=await window.pb.get("electronic_documents",S),n=await window.pb.listAll("electronic_document_items",{filter:`document_id = "${S}"`}),y=await window.pb.listAll("electronic_document_taxes",{filter:`document_id = "${S}"`}),f=kt(y,H.subtotal,H.tax_amount),t=`
      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-2 text-xs border-b pb-3">
          <div><strong>CUFE/CUDE:</strong> <span class="font-mono break-all text-[11px]">${H.uuid}</span></div>
          <div><strong>Número:</strong> <span class="font-mono font-bold text-slate-800">${H.number}</span></div>
          <div><strong>Emisor (Proveedor):</strong> ${H.supplier_name} (NIT: ${H.supplier_nit})</div>
          <div><strong>Receptor:</strong> ${H.customer_name} (NIT: ${H.customer_nit})</div>
          <div><strong>Fecha Emisión:</strong> ${H.issue_date}</div>
          <div><strong>Importado:</strong> ${H.import_date}</div>
        </div>

        <div class="font-semibold text-xs text-slate-700">Ítems del XML (${n.length}):</div>
        <div class="border rounded-lg overflow-hidden max-h-56 overflow-y-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b sticky top-0">
              <tr>
                <th class="p-2">Cód. / Ref. XML</th>
                <th class="p-2">Descripción</th>
                <th class="p-2 text-right">Cant.</th>
                <th class="p-2 text-right">Precio Unit.</th>
                <th class="p-2 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${n.map(r=>`
                <tr class="border-b hover:bg-slate-50">
                  <td class="p-2 font-mono text-[11px] text-slate-600">${window.esc(r.code||"N/A")}</td>
                  <td class="p-2">
                    ${window.esc(r.description)}
                    ${r.unspsc_code?`<span class="text-[9px] text-gray-400 block">UNSPSC: ${r.unspsc_code}</span>`:""}
                  </td>
                  <td class="p-2 text-right font-mono">${window.fmtN(r.qty)}</td>
                  <td class="p-2 text-right font-mono">${window.fmt(r.price)}</td>
                  <td class="p-2 text-right font-mono font-bold">${window.fmt(r.subtotal)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="grid grid-cols-2 gap-4 pt-2">
          <div>
            <div class="font-semibold text-xs text-slate-700 mb-1">Impuestos declarados:</div>
            <div class="border rounded-lg p-2 text-xs space-y-1 bg-slate-50">
              ${f.length?f.map(r=>`
                <div class="flex justify-between font-mono">
                  <span>${r.tax_type.toUpperCase()} (${r.rate}%)</span>
                  <span>Base: ${window.fmt(r.base)} | Imp: ${window.fmt(r.amount)}</span>
                </div>
              `).join(""):'<div class="text-gray-400 text-center">Exento de impuestos</div>'}
            </div>
          </div>
          <div class="flex flex-col justify-end items-end space-y-1 text-xs">
            <div>Subtotal: <span class="font-mono font-semibold">${window.fmt(H.subtotal)}</span></div>
            <div>Impuestos: <span class="font-mono font-semibold">${window.fmt(H.tax_amount)}</span></div>
            <div class="text-sm font-bold" style="color: #7C3AED;">Total: <span class="font-mono">${window.fmt(H.total)}</span></div>
          </div>
        </div>
      </div>
    `;window.openModal("Detalles de XML Factura Electrónica",t,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0)}catch(H){window.showToast(H.message,"error")}}async function At(S){if(!S)return null;const H=String(S).trim(),n=H.split("-")[0].replace(/[^0-9a-zA-Z]/g,""),y=H.replace(/[^0-9a-zA-Z]/g,"");try{let f=await window.pb.list("third_parties",{filter:`doc_number = "${H}" || doc_number = "${n}" || doc_number = "${y}"`,perPage:1}).catch(()=>({items:[]}));if(f.items&&f.items.length)return f.items[0];if(n){const t=await window.pb.listAll("third_parties",{filter:`doc_number ~ "${n}"`}).catch(()=>[]);if(t&&t.length){const r=t.find(i=>{const o=(i.doc_number||"").replace(/[^0-9a-zA-Z]/g,"");return o===n||o===y||o.includes(n)});if(r)return r}}}catch(f){console.warn("[findThirdPartyByNit] Error al buscar tercero:",f)}return null}async function $a(S){var H,n,y,f;try{const t=await window.pb.get("electronic_documents",S),r=await window.pb.listAll("electronic_document_items",{filter:`document_id = "${S}"`}),i=await window.pb.listAll("electronic_document_taxes",{filter:`document_id = "${S}"`}),o=kt(i,t.subtotal,t.tax_amount),u=t.supplier_nit.split("-")[0].trim();let d=await At(t.supplier_nit);const h=await window.pb.listAll("homologation_rules"),v=h.find(z=>z.rule_type==="supplier"&&(z.key_value===t.supplier_nit||z.key_value===u)),c=`OPT_AUTORULES_${u}`,m=h.find(z=>z.rule_type==="keyword"&&z.key_value===c),s=m?m.account_code!=="disabled":!0,[p,l,x,E]=await Promise.all([window.API.getAccounts(!0),window.pb.listAll("transaction_types",{filter:"active=true"}),window.pb.listAll("products",{filter:"active=true",sort:"name"}),window.pb.listAll("bank_accounts",{filter:"active=true",sort:"name",expand:"account_id"}).catch(()=>[])]),A=p.filter(z=>z.active!==!1&&(z.code.startsWith("1105")||z.code.startsWith("1110")||z.code.startsWith("1120"))).sort((z,X)=>z.code.localeCompare(X.code)),w=p.filter(z=>z.active!==!1&&(z.code.startsWith("22")||z.code.startsWith("23"))).sort((z,X)=>z.code.localeCompare(X.code)),R=await window.API.getSetting("cde_default_payable_account").catch(()=>"")||"220501",O=((z,X=30)=>{try{const W=new Date((z||window.todayStr())+"T12:00:00");return W.setDate(W.getDate()+X),window.getColombiaDateStr(W)}catch{return z||window.todayStr()}})(t.issue_date||t.date,30),I=await window.API.getSetting("cde_default_expense_account").catch(()=>"")||"519530",F=await window.API.getSetting("cde_default_inventory_account").catch(()=>"")||"143501",L=(v==null?void 0:v.account_code)||I,g=await window.API.getSetting("cde_consolidate_accounting").catch(()=>"")==="true",T=!!d,a=(d==null?void 0:d.tax_regime)||"COMUN",P=a==="AUTORRETENEDOR"||a==="REGIMEN_SIMPLE",te=a==="GRAN_CONTR";let N="COMPRAS_DECL",K=2.5,j=!0;P?(K=0,j=!1):(d==null?void 0:d.person_type)==="NATURAL"&&(N="COMPRAS_NODECL",K=3.5);const ee=await window.API.getSetting("company_third_party_id").catch(()=>"");let C=null;if(ee&&(C=await window.pb.get("third_parties",ee).catch(()=>null)),!C){const z=t.customer_nit||await window.API.getSetting("company_nit").catch(()=>"");z&&(C=await At(z))}const $=((C==null?void 0:C.tax_regime)||"").toUpperCase();let ae=[];if(C!=null&&C.resp)try{ae=typeof C.resp=="string"?JSON.parse(C.resp):C.resp}catch{}const J=$==="NO_RESP"||$==="SIMPLIFICADO"||ae.includes("49")||ae.includes("53")||(C==null?void 0:C.tax_regime)==="NO_RESP",Z=J?"MAYOR_COSTO":"DESCONTABLE",fe=z=>{var X;if(z==="invoice_purchase"){let W=l.find(Q=>Q.prefix==="FC");if(W||(W=l.find(Q=>{var oe;return((oe=Q.prefix)==null?void 0:oe.startsWith("FC"))&&!Q.prefix.includes("NC")&&!Q.prefix.includes("ND")}),W)||(W=l.find(Q=>{var oe;return(oe=Q.name)==null?void 0:oe.toLowerCase().includes("factura de compra")}),W)||(W=l.find(Q=>{const oe=(Q.name||"").toLowerCase(),we=(Q.prefix||"").toUpperCase();return oe.includes("compra")&&!oe.includes("crédito")&&!oe.includes("credito")&&!oe.includes("débito")&&!oe.includes("debito")&&!oe.includes("devolución")&&!oe.includes("devolucion")&&!we.startsWith("NC")&&!we.startsWith("ND")}),W))return W.id}else if(z==="credit_note"){let W=l.find(Q=>Q.prefix==="NCFC"||Q.prefix==="NCC");if(W||(W=l.find(Q=>{var oe,we,Ee,de,$e;return(((oe=Q.prefix)==null?void 0:oe.startsWith("NC"))||((we=Q.name)==null?void 0:we.toLowerCase().includes("crédito"))||((Ee=Q.name)==null?void 0:Ee.toLowerCase().includes("credito")))&&(((de=Q.name)==null?void 0:de.toLowerCase().includes("compra"))||(($e=Q.name)==null?void 0:$e.toLowerCase().includes("devolución")))}),W)||(W=l.find(Q=>{var oe;return(oe=Q.prefix)==null?void 0:oe.startsWith("NC")}),W))return W.id}else if(z==="debit_note"){let W=l.find(Q=>Q.prefix==="NDFC"||Q.prefix==="NDC");if(W||(W=l.find(Q=>{var oe;return(oe=Q.prefix)==null?void 0:oe.startsWith("ND")}),W))return W.id}else if(z==="support_document"){let W=l.find(Q=>Q.prefix==="DS");if(W||(W=l.find(Q=>{var oe;return(oe=Q.name)==null?void 0:oe.toLowerCase().includes("soporte")}),W))return W.id}return((X=l[0])==null?void 0:X.id)||""},ke=fe(t.document_type||"invoice_purchase"),ce=t.document_type==="invoice_purchase"||t.document_type==="credit_note",me=z=>{if(z.unspsc_code){const W=h.find(Q=>Q.rule_type==="unspsc"&&Q.key_value===z.unspsc_code);if(W)return W.account_code}if(z.code){const W=String(z.code).trim(),Q=h.find(oe=>oe.rule_type==="keyword"&&(oe.key_value===`EXP_${u}_${W}`||oe.key_value===`EXP_${t.supplier_nit}_${W}`));if(Q)return Q.account_code}const X=h.find(W=>{var Q;return W.rule_type==="keyword"&&!W.key_value.startsWith("OPT_")&&!W.key_value.startsWith("SKU_")&&!W.key_value.startsWith("INVACC_")&&!W.key_value.startsWith("EXP_")&&((Q=z.description)==null?void 0:Q.toLowerCase().includes(W.key_value.toLowerCase()))});return X?X.account_code:L},be=z=>{const X=z.code?String(z.code).trim():"";if(X){const W=`SKU_${u}_${X}`,Q=`${u}_${X}`,oe=`${t.supplier_nit}_${X}`,we=h.find(de=>de.rule_type==="keyword"&&(de.key_value===W||de.key_value===Q||de.key_value===oe));if(we&&we.account_code){const de=x.find($e=>$e.code.toLowerCase()===we.account_code.toLowerCase());if(de)return de}const Ee=x.find(de=>de.code.toLowerCase()===X.toLowerCase());if(Ee)return Ee}return null},Ae=(z,X)=>{if(X&&X.inventory_account_id){const Q=p.find(oe=>oe.id===X.inventory_account_id);if(Q)return Q.code}const W=z.code?String(z.code).trim():"";if(W){const Q=`INVACC_${u}_${W}`,oe=h.find(we=>we.rule_type==="keyword"&&(we.key_value===Q||we.key_value===`INVACC_${t.supplier_nit}_${W}`));if(oe&&oe.account_code)return oe.account_code}return F},ze=`
      <div class="space-y-4 text-xs">
        <!-- Encabezado Proveedor -->
        <div class="bg-slate-50 border rounded-xl p-3 grid grid-cols-2 md:grid-cols-4 gap-2">
          <div><span class="text-slate-400 block text-[10px]">PROVEEDOR</span> <strong>${window.esc(t.supplier_name)}</strong> (NIT: ${window.esc(t.supplier_nit)})</div>
          <div><span class="text-slate-400 block text-[10px]">DOCUMENTO NRO</span> <strong class="font-mono">${window.esc(t.number)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">FECHA EMISIÓN</span> ${t.issue_date}</div>
          <div><span class="text-slate-400 block text-[10px]">VALOR TOTAL</span> <strong class="text-sm font-mono" style="color: #7C3AED;">${window.fmt(t.total)}</strong></div>
        </div>

        ${t.radian_031_status==="sent"?`
          <div class="p-3 rounded-xl border bg-rose-50 border-rose-200 text-rose-900 flex items-start gap-2.5">
            <i class="fas fa-triangle-exclamation text-rose-600 mt-0.5 text-base"></i>
            <div>
              <div class="font-bold text-xs">Aviso DIAN / Fiscal: Factura Reclamada Formalmente (Evento 031)</div>
              <div class="text-[11px] text-rose-700 mt-0.5 leading-relaxed">
                Esta factura tiene un Reclamo registrado ante la DIAN (Causal ${t.radian_031_claim_code||"01"}: ${window.esc(t.radian_031_notes||"Reclamada")}).
                Como líder contable, puedes continuar con la homologación si requiere registro contable interno bajo tu criterio.
              </div>
            </div>
          </div>
        `:""}

        <!-- Alerta de Tercero y Perfil Fiscal -->
        <div id="cde-thirdparty-warning" class="p-3 rounded-xl border flex items-center justify-between ${T?"bg-emerald-50 border-emerald-200 text-emerald-800":"bg-amber-50 border-amber-200 text-amber-800"}">
          <div>
            <i class="fas ${T?"fa-circle-check":"fa-circle-exclamation"} mr-2"></i>
            <span>
              ${T?`
                Tercero: <strong>${window.esc(d.name)}</strong> | Régimen: <span class="badge ${P?"badge-blue":"badge-gray"} uppercase">${a}</span>
                ${P?'<strong class="ml-1 text-indigo-700">(Exento ReteFuente)</strong>':""}
              `:`El proveedor <strong>${window.esc(t.supplier_name)}</strong> no está registrado en GRAVY.`}
            </span>
          </div>
          ${T?"":`
            <button class="btn btn-secondary btn-sm text-xs py-1 px-3" id="btn-cde-create-tp">
              <i class="fas fa-user-plus mr-1"></i> Registrar Tercero Automático
            </button>
          `}
        </div>

        <!-- Resumen de Impuestos Declarados en el XML (Múltiples Tarifas IVA 5%, 19%, etc.) -->
        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div class="font-bold text-slate-700 mb-1 flex items-center justify-between">
            <span><i class="fas fa-percent mr-1 text-indigo-600"></i> Tarifas de Impuestos Declaradas en XML</span>
            <span class="font-mono text-slate-500">Subtotal: ${window.fmt(t.subtotal)} | IVA Total: ${window.fmt(t.tax_amount)}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
            ${o.length?o.map(z=>`
              <div class="bg-white p-2 rounded-lg border flex justify-between items-center text-xs font-mono">
                <span class="font-bold text-indigo-900">${z.tax_type.toUpperCase()} (${z.rate}%)</span>
                <span>Base: ${window.fmt(z.base)} <br><strong>Imp: ${window.fmt(z.amount)}</strong></span>
              </div>
            `).join(""):'<div class="text-slate-400 text-xs italic">Sin impuestos declarados (0% Exento)</div>'}
          </div>
        </div>

        <!-- Tratamiento Contable del IVA (Mayor Valor del Costo vs Descontable - Art. 488/490 E.T.) -->
        <div class="bg-indigo-50/50 border border-indigo-200 p-3 rounded-xl space-y-2">
          <div class="flex items-center justify-between font-bold text-indigo-950 text-xs">
            <span class="flex items-center gap-1.5">
              <i class="fas fa-balance-scale text-indigo-600"></i>
              <span>Tratamiento Contable del IVA en la Compra (NIIF / Estatuto Tributario / Exógena)</span>
            </span>
            <span class="text-[10px] text-indigo-700 font-semibold px-2 py-0.5 rounded-full ${J?"bg-amber-100 text-amber-900 border border-amber-300":"bg-emerald-100 text-emerald-900 border border-emerald-300"}">
              ${J?"⚠️ Empresa Receptora: No Responsable de IVA":"✓ Empresa Receptora: Responsable de IVA"}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-center pt-1">
            <div>
              <label class="block text-[11px] font-semibold text-slate-700 mb-1">Destino Contable del IVA</label>
              <select id="cde-iva-treatment" class="form-input w-full font-bold text-xs" style="border-color:#818CF8;">
                <option value="MAYOR_COSTO" ${Z==="MAYOR_COSTO"?"selected":""}>
                  📦 IVA Mayor Valor del Costo / Gasto (Art. 488 E.T.)
                </option>
                <option value="DESCONTABLE" ${Z==="DESCONTABLE"?"selected":""}>
                  📊 IVA Descontable en Compras (Cuenta PUC 2408)
                </option>
              </select>
            </div>

            <div id="cde-iva-treatment-info" class="text-[11px] p-2.5 rounded-lg border ${Z==="MAYOR_COSTO"?"bg-amber-50/80 border-amber-200 text-amber-900":"bg-indigo-50/80 border-indigo-200 text-indigo-950"} leading-tight">
              ${Z==="MAYOR_COSTO"?`
                <i class="fas fa-info-circle mr-1 text-amber-600"></i>
                <strong>Mayor Valor del Costo/Gasto:</strong> El IVA (${window.fmt(t.tax_amount)}) se acumulará directamente a las cuentas de inventario o gasto del comprobante. No se debitará saldo a la cuenta 2408.
              `:`
                <i class="fas fa-info-circle mr-1 text-indigo-600"></i>
                <strong>IVA Descontable:</strong> El IVA (${window.fmt(t.tax_amount)}) se causará a la cuenta PUC 2408 para deducción en la declaración bimestral/cuatrimestral de IVA ante la DIAN.
              `}
            </div>
          </div>
        </div>

        <!-- Selección Tipo de Documento ERP & Tipo de Transacción -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border">
          <div>
            <label class="block font-bold text-slate-700 mb-1">1. Clasificación del Documento</label>
            <select id="cde-doc-type-select" class="form-input w-full">
              <option value="invoice_purchase" ${t.document_type==="invoice_purchase"?"selected":""}>Factura de Compra / Servicios</option>
              <option value="credit_note" ${t.document_type==="credit_note"?"selected":""}>Nota Crédito de Proveedor</option>
              <option value="debit_note" ${t.document_type==="debit_note"?"selected":""}>Nota Débito de Proveedor</option>
              <option value="support_document" ${t.document_type==="support_document"?"selected":""}>Documento Soporte Electrónico</option>
            </select>
          </div>

          <div>
            <label class="block font-bold text-slate-700 mb-1">2. Tipo de Comprobante Contable (Serie ERP)</label>
            <select id="cde-tx-type-id" class="form-input w-full">
              ${l.map(z=>`
                <option value="${z.id}" ${z.id===ke?"selected":""}>[${z.prefix}] ${z.name}</option>
              `).join("")}
            </select>
          </div>
        </div>

        <!-- Selección de Forma de Pago: Contado vs Crédito y Medios de Pago / Cruce -->
        <div class="bg-indigo-50/40 border border-indigo-200 p-3 rounded-xl space-y-3">
          <div class="font-bold text-indigo-900 flex items-center justify-between text-xs">
            <span><i class="fas fa-wallet mr-1 text-indigo-600"></i> Forma y Medio de Pago de la Transacción</span>
            <span class="text-[10px] text-indigo-600 font-normal">Contado o Crédito Comercial</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Forma de Pago</label>
              <select id="cde-payment-form" class="form-input w-full font-bold text-xs">
                <option value="CREDITO" ${t.payment_form==="2"||t.payment_method==="CREDITO"?"selected":""}>💳 A Crédito (Cuentas por Pagar CxP)</option>
                <option value="CONTADO" ${t.payment_form==="1"||t.payment_form!=="2"&&t.payment_method!=="CREDITO"?"selected":""}>💵 De Contado (Pago Inmediato)</option>
              </select>
            </div>

            <!-- Modo CONTADO: Selección de Cuentas y Métodos Registrados en Tesorería -->
            <div id="cde-panel-contado" class="${t.payment_form==="1"||t.payment_form!=="2"&&t.payment_method!=="CREDITO"?"":"hidden"}">
              <label class="block font-semibold mb-1 text-slate-700">Cuenta y Método de Pago (Módulo de Tesorería)</label>
              <select id="cde-payment-account-id" class="form-input w-full font-mono text-xs font-semibold">
                ${E.length?E.map(z=>{var oe,we;const X=((we=(oe=z.expand)==null?void 0:oe.account_id)==null?void 0:we.code)||"",W=z.number?` N° ${z.number}`:"",Q=X?` — PUC: ${X}`:"";return`
                    <option value="${z.id}">
                      🏦 ${window.esc(z.name)}${window.esc(W)}${Q}
                    </option>
                  `}).join(""):`
                  ${A.map(z=>`
                    <option value="${z.id}">
                      [${z.code}] ${z.name} (${z.code.startsWith("1105")?"💵 Efectivo / Caja":"🏦 Banco / Tarjeta"})
                    </option>
                  `).join("")}
                `}
              </select>
            </div>

            <!-- Modo CRÉDITO: Cuenta CxP / Pasivo, Documento de Cruce y Fecha de Vencimiento -->
            <div id="cde-panel-credito" class="${t.payment_form==="2"||t.payment_method==="CREDITO"?"":"hidden"} space-y-2">
              <div>
                <label class="block font-semibold mb-1 text-slate-700">Cuenta Pasivo / CxP (Proveedores 2205 / Gastos 2335)</label>
                <select id="cde-payable-account-code" class="form-input w-full font-mono text-xs font-semibold">
                  ${w.map(z=>`
                    <option value="${z.code}" ${z.code===R||z.code.startsWith("2205")&&R.startsWith("2205")?"selected":""}>
                      [${z.code}] ${z.name}
                    </option>
                  `).join("")}
                </select>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block font-semibold mb-1 text-slate-700">Doc. Cruce CxP</label>
                  <input type="text" id="cde-cross-doc-ref" class="form-input w-full font-mono text-xs font-bold" value="${window.esc(t.number)}">
                </div>
                <div>
                  <label class="block font-semibold mb-1 text-slate-700">F. Vencimiento</label>
                  <input type="date" id="cde-due-date" class="form-input w-full font-mono text-xs" value="${O}">
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Panel de Retenciones Fiscales Dinámicas (ReteFuente, ReteIVA, ReteICA) -->
        <div class="bg-indigo-50/50 border border-indigo-200 p-3 rounded-xl space-y-2.5">
          <div class="flex items-center justify-between font-bold text-indigo-900 text-xs">
            <span class="flex items-center gap-1.5">
              <i class="fas fa-hand-holding-dollar text-indigo-600"></i>
              <span>Retenciones Fiscales (Causación de Compra / NIIF)</span>
            </span>
            <span class="text-[10px] text-indigo-700 font-medium">Sugerencia según perfil fiscal del tercero</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <!-- 1. ReteFuente (Renta) -->
            <div class="bg-white p-2.5 rounded-lg border border-indigo-100 flex flex-col justify-between space-y-2 shadow-xs">
              <div class="flex items-center justify-between">
                <label for="cde-apply-reterenta" class="font-bold cursor-pointer select-none text-slate-800 text-xs flex items-center gap-1.5">
                  <input type="checkbox" id="cde-apply-reterenta" class="w-4 h-4 accent-indigo-600 cursor-pointer" ${j?"checked":""}>
                  <span>ReteFuente (Renta)</span>
                </label>
                <span id="cde-val-reterenta" class="font-mono font-bold text-indigo-900 text-xs">$ 0</span>
              </div>
              <div>
                <label class="block text-[10px] text-slate-500 font-semibold mb-0.5">Concepto Tributario DIAN</label>
                <select id="cde-concept-reterenta" class="form-input text-xs w-full py-1 px-2 font-medium">
                  <option value="COMPRAS_DECL" data-rate="2.5" data-acc="236540" ${N==="COMPRAS_DECL"?"selected":""}>Compras Generales - Declarante (2.5%)</option>
                  <option value="COMPRAS_NODECL" data-rate="3.5" data-acc="236540" ${N==="COMPRAS_NODECL"?"selected":""}>Compras Generales - No Declarante (3.5%)</option>
                  <option value="SERVICIOS_DECL" data-rate="4.0" data-acc="236525">Servicios Generales - Declarante (4.0%)</option>
                  <option value="SERVICIOS_NODECL" data-rate="6.0" data-acc="236525">Servicios Generales - No Declarante (6.0%)</option>
                  <option value="TRANSPORTE" data-rate="1.0" data-acc="236525">Transporte de Carga y Fletes (1.0%)</option>
                  <option value="ARRIENDO_INM" data-rate="3.5" data-acc="236530">Arrendamiento Inmuebles (3.5%)</option>
                  <option value="ARRIENDO_MUEB" data-rate="4.0" data-acc="236530">Arrendamiento Bienes Muebles (4.0%)</option>
                  <option value="HONORARIOS_PN" data-rate="10.0" data-acc="236515">Honorarios / Comisiones PN (10.0%)</option>
                  <option value="HONORARIOS_PJ" data-rate="11.0" data-acc="236515">Honorarios / Consultoría PJ (11.0%)</option>
                  <option value="COMBUSTIBLES" data-rate="0.1" data-acc="236540">Combustibles y Derivados (0.1%)</option>
                  <option value="CUSTOM" data-rate="${K}" data-acc="236540">Personalizada / Otra Tarifa...</option>
                </select>
              </div>
              <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                <span class="text-[10px] text-slate-500 font-mono">Base: ${window.fmt(t.subtotal)}</span>
                <div class="flex items-center gap-1">
                  <span class="text-[10px] text-slate-400">Tarifa:</span>
                  <input type="number" step="0.1" id="cde-rate-reterenta" class="form-input text-xs w-16 py-0.5 px-1 font-bold font-mono text-right" value="${K}">
                  <span class="text-xs font-mono font-bold">%</span>
                </div>
              </div>
            </div>

            <!-- 2. ReteIVA -->
            <div class="bg-white p-2.5 rounded-lg border border-indigo-100 flex flex-col justify-between space-y-2 shadow-xs">
              <div class="flex items-center justify-between">
                <label for="cde-apply-reteiva" class="font-bold cursor-pointer select-none text-slate-800 text-xs flex items-center gap-1.5">
                  <input type="checkbox" id="cde-apply-reteiva" class="w-4 h-4 accent-indigo-600 cursor-pointer" ${te?"checked":""}>
                  <span>ReteIVA (del IVA facturado)</span>
                </label>
                <span id="cde-val-reteiva" class="font-mono font-bold text-indigo-900 text-xs">$ 0</span>
              </div>
              <div>
                <label class="block text-[10px] text-slate-500 font-semibold mb-0.5">Concepto / Aplicabilidad</label>
                <select id="cde-concept-reteiva" class="form-input text-xs w-full py-1 px-2 font-medium">
                  <option value="GEN_15" data-rate="15.0" selected>Tarifa General DIAN (15% del IVA - Art. 437-1)</option>
                  <option value="EXT_100" data-rate="100.0">Servicios Prestados en Exterior (100% del IVA)</option>
                  <option value="CUSTOM" data-rate="15.0">Personalizada / Otra Tarifa...</option>
                </select>
              </div>
              <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                <span class="text-[10px] text-slate-500 font-mono">IVA Base: ${window.fmt(t.tax_amount)}</span>
                <div class="flex items-center gap-1">
                  <span class="text-[10px] text-slate-400">Tarifa:</span>
                  <input type="number" step="0.1" id="cde-rate-reteiva" class="form-input text-xs w-16 py-0.5 px-1 font-bold font-mono text-right" value="15">
                  <span class="text-xs font-mono font-bold">%</span>
                </div>
              </div>
            </div>

            <!-- 3. ReteICA -->
            <div class="bg-white p-2.5 rounded-lg border border-indigo-100 flex flex-col justify-between space-y-2 shadow-xs">
              <div class="flex items-center justify-between">
                <label for="cde-apply-reteica" class="font-bold cursor-pointer select-none text-slate-800 text-xs flex items-center gap-1.5">
                  <input type="checkbox" id="cde-apply-reteica" class="w-4 h-4 accent-indigo-600 cursor-pointer">
                  <span>ReteICA (x mil municipal)</span>
                </label>
                <span id="cde-val-reteica" class="font-mono font-bold text-slate-800 text-xs">$ 0</span>
              </div>
              <div>
                <label class="block text-[10px] text-slate-500 font-semibold mb-0.5">Actividad Económica / Tarifa Municipal</label>
                <select id="cde-concept-reteica" class="form-input text-xs w-full py-1 px-2 font-medium">
                  <option value="ICA_7_70" data-rate="7.7" data-acc="236840" selected>Comercial General (7.70 ‰)</option>
                  <option value="ICA_4_14" data-rate="4.14" data-acc="236801">Comercial / Industrial (4.14 ‰)</option>
                  <option value="ICA_6_90" data-rate="6.9" data-acc="236801">Servicios / Comercial (6.90 ‰)</option>
                  <option value="ICA_7_00" data-rate="7.0" data-acc="236801">Producción Industrial (7.00 ‰)</option>
                  <option value="ICA_8_00" data-rate="8.0" data-acc="236801">Comercial Minorista (8.00 ‰)</option>
                  <option value="ICA_9_66" data-rate="9.66" data-acc="236801">Servicios Profesionales (9.66 ‰)</option>
                  <option value="ICA_10_00" data-rate="10.0" data-acc="236801">Servicios Especiales (10.00 ‰)</option>
                  <option value="ICA_11_04" data-rate="11.04" data-acc="236801">Comercio al por Menor (11.04 ‰)</option>
                  <option value="ICA_13_80" data-rate="13.8" data-acc="236801">Servicios Financieros (13.80 ‰)</option>
                  <option value="CUSTOM" data-rate="7.7" data-acc="236840">Personalizada / Otra Tarifa...</option>
                </select>
              </div>
              <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                <span class="text-[10px] text-slate-500 font-mono">Base: ${window.fmt(t.subtotal)}</span>
                <div class="flex items-center gap-1">
                  <span class="text-[10px] text-slate-400">Tarifa:</span>
                  <input type="number" step="0.01" id="cde-rate-reteica" class="form-input text-xs w-16 py-0.5 px-1 font-bold font-mono text-right" value="7.7">
                  <span class="text-xs font-mono font-bold">‰</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-indigo-200 text-xs font-semibold">
            <span>Total Retenciones: <strong id="cde-total-retenciones-val" class="font-mono text-amber-700">$ 0</strong></span>
            <span>Neto a Pagar Proveedor (CxP): <strong id="cde-neto-cxp-val" class="font-mono text-indigo-900 text-sm font-extrabold">${window.fmt(t.total)}</strong></span>
          </div>
        </div>

        <!-- Checkbox de Contabilización Consolidada per Documento -->
        <div class="form-group flex items-center justify-between bg-indigo-50/70 border border-indigo-200 p-3 rounded-xl">
          <label for="cde-doc-consolidate" class="font-bold text-indigo-950 cursor-pointer flex items-center gap-2 select-none text-xs">
            <input type="checkbox" id="cde-doc-consolidate" class="w-4 h-4 accent-indigo-600 cursor-pointer" ${g?"checked":""}>
            <span>Consolidar contabilización (Un solo asiento contable global para todo el documento)</span>
          </label>
        </div>

        <!-- Panel 1: Consolidado General (Modo Consolidado) -->
        <div id="cde-consolidated-panel" class="${g?"":"hidden"} border rounded-xl p-3 bg-white grid grid-cols-1 md:grid-cols-2 gap-3 items-center shadow-sm border-slate-200">
          <div>
            <div class="font-semibold text-slate-800">Consolidado General de Compra / Gasto</div>
            <div id="cde-consolidated-help-text" class="text-[10px] text-gray-500 mt-0.5">
              ${Z==="MAYOR_COSTO"?`Se imputará el total completo ($ ${window.fmt(t.subtotal+t.tax_amount)} con IVA incluido) a una sola cuenta contable global.`:`Se imputará el subtotal completo ($ ${window.fmt(t.subtotal)}) a una sola cuenta contable global.`}
            </div>
          </div>
          <div class="relative">
            <label class="block text-[10px] uppercase font-bold text-slate-600 mb-1">Cuenta PUC (Gasto / Activo)</label>
            <input type="text" 
                   class="form-input cde-account-search w-full text-xs font-mono" 
                   id="cde-acc-input-0" 
                   data-index="0" 
                   placeholder="Buscar cuenta PUC por código o nombre..." 
                   value="${L}">
            <input type="hidden" id="cde-acc-code-0" value="${L}">
            <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-40 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-acc-results-0"></div>
          </div>
        </div>

        <!-- Panel 2: Detallado por Ítems -->
        <div id="cde-itemized-panel" class="${g?"hidden":""} space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div class="font-bold text-slate-800 text-sm">
              <i class="fas fa-boxes-stacked mr-1 text-indigo-600"></i> Asignación de Códigos ERP & Buscador Dinámico (${r.length} Ítems)
            </div>
            <div class="flex gap-1.5">
              <button class="btn btn-outline btn-xs py-1 px-2 text-[10px]" id="btn-cde-all-inv" title="Marcar todas las líneas como Inventario / Producto">
                <i class="fas fa-boxes-packing text-indigo-500 mr-1"></i>Todos a Inventario
              </button>
              <button class="btn btn-outline btn-xs py-1 px-2 text-[10px]" id="btn-cde-all-exp" title="Marcar todas las líneas como Servicio / Gasto">
                <i class="fas fa-receipt text-amber-500 mr-1"></i>Todos a Gasto
              </button>
            </div>
          </div>

          <!-- Opción global de Cálculo Automático de Precio 1 para Productos de esta Compra -->
          <div class="border p-3.5 rounded-xl bg-slate-50/80 border-slate-200">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-1">
              <div class="flex items-center gap-2">
                <input type="checkbox" id="cde-auto-calc-price-global" class="rounded text-blue-600 focus:ring-blue-500 h-4 w-4 cursor-pointer">
                <label for="cde-auto-calc-price-global" class="form-label mb-0 cursor-pointer font-bold text-gray-800 text-xs select-none">
                  <i class="fas fa-calculator mr-1 text-blue-600"></i> APLICAR FACTOR / MARGEN % PARA CALCULAR PRECIO 1 AUTOMÁTICAMENTE (OPCIONAL)
                </label>
              </div>
              <span id="cde-calc-preview-badge-global" class="text-xs px-2.5 py-1 rounded-full font-semibold bg-gray-100 text-gray-600 border border-gray-200">
                Sin cálculo automático
              </span>
            </div>

            <div id="cde-calc-container-global" class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3" style="display:none;">
              <div class="form-group mb-0">
                <label class="form-label text-xs">FACTOR O % MARGEN</label>
                <div class="relative">
                  <input id="cde-margin-factor-global" type="number" min="0" step="0.01" class="form-input text-xs text-right pr-7 font-bold" value="" placeholder="Ej: 30">
                  <span id="cde-margin-unit-label-global" class="absolute right-2.5 top-2 text-xs font-semibold text-gray-400">%</span>
                </div>
              </div>

              <div class="form-group mb-0">
                <label class="form-label text-xs">TIPO DE MARGEN</label>
                <select id="cde-margin-type-global" class="form-input text-xs font-medium">
                  <option value="MARKUP_COST" selected>Margen % sobre Costo (Markup)</option>
                  <option value="MARGIN_SALE">Margen % sobre Venta (Utilidad)</option>
                  <option value="FACTOR">Factor Multiplicador Directo (x N)</option>
                </select>
              </div>

              <div class="form-group mb-0">
                <label class="form-label text-xs">REGLA DE REDONDEO COMERCIAL</label>
                <select id="cde-rounding-type-global" class="form-input text-xs font-medium">
                  <option value="NEAREST_100" selected>A la centena más cercana ($100)</option>
                  <option value="NEAREST_1000">Al millar más cercano ($1,000)</option>
                  <option value="CEIL_100">Techo centena ($100 arriba)</option>
                  <option value="CEIL_1000">Techo millar ($1,000 arriba)</option>
                  <option value="NEAREST_10">A la decena más cercana ($10)</option>
                  <option value="NONE">Sin redondeo (Decimal exacto)</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Anotación General al inicio de la toma de productos -->
          <div class="px-3 py-2 bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200/80 rounded-xl flex items-center justify-between text-xs text-indigo-900 shadow-sm">
            <div class="flex items-center gap-2">
              <i class="fas fa-info-circle text-indigo-600 text-sm"></i>
              <span>
                <strong>Catálogo & Kardex:</strong> Si el producto no existe en el catálogo ERP, se creará automáticamente con el SKU especificado, su costo unitario y la cuenta PUC seleccionada.
              </span>
            </div>
            <span class="text-[10px] font-semibold text-indigo-700 bg-white/90 px-2 py-0.5 rounded-full border border-indigo-200 shadow-xs">
              <i class="fas fa-magic mr-1 text-indigo-500"></i>Auto-alta activa
            </span>
          </div>

          <div class="space-y-2 max-h-96 overflow-y-auto pr-1">
            ${r.map((z,X)=>{const W=be(z),Q=ce?"inventory":"expense",oe=me(z),we=Ae(z,W),Ee=W?W.code:z.code||"",de=W?`${W.code} — ${W.name}`:"",$e=W?W.id:"";return`
                <div class="border rounded-xl p-2.5 bg-white space-y-2 shadow-sm border-slate-200 hover:border-indigo-200 transition-colors" id="cde-item-card-${X}">
                  <!-- Encabezado del Ítem XML -->
                  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                    <div class="flex-1 min-w-[240px]">
                      <span class="font-bold text-slate-800 text-xs">${X+1}. ${window.esc(z.description)}</span>
                      <div class="text-[10px] text-slate-500 font-mono mt-0.5">
                        Cód. Proveedor XML: <strong class="text-slate-700">${window.esc(z.code||"S/N")}</strong> 
                        ${z.unspsc_code?` | UNSPSC: ${z.unspsc_code}`:""} | 
                        Cant: ${window.fmtN(z.qty)} | Val Unit: ${window.fmt(z.price)} | 
                        <strong>Subtotal: ${window.fmt(z.subtotal)}</strong>
                      </div>
                    </div>
                    <!-- Dropdown de Tipo de Imputación -->
                    <div class="flex items-center gap-1">
                      <label class="text-[10px] font-bold text-slate-500">Destino:</label>
                      <select class="form-input text-xs py-1 px-2 font-bold cde-line-type-select ${Q==="inventory"?"bg-indigo-50 text-indigo-700 border-indigo-300":"bg-amber-50 text-amber-700 border-amber-300"}" 
                              id="cde-line-type-${X}" data-index="${X}">
                        <option value="inventory" ${Q==="inventory"?"selected":""}>📦 Inventario (Kardex)</option>
                        <option value="expense" ${Q==="expense"?"selected":""}>📋 Servicio / Gasto (PUC)</option>
                      </select>
                    </div>
                  </div>

                  <!-- Panel MODO 1: Producto Inventario (1 Sola Fila Compacta: PUC | SKU | Buscador Dinámico) -->
                  <div id="cde-panel-inventory-${X}" class="${Q==="inventory"?"":"hidden"} bg-indigo-50/40 p-2 rounded-xl border border-indigo-100">
                    <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                      
                      <!-- Campo A: Cuenta PUC Inventario (3 de 12) -->
                      <div class="md:col-span-3 relative">
                        <label class="block text-[9px] uppercase font-bold text-slate-600 mb-0.5">
                          <i class="fas fa-book-bookmark mr-1 text-indigo-500"></i> Cuenta PUC Inventario
                        </label>
                        <input type="text" 
                               class="form-input cde-account-search w-full text-xs font-mono bg-white" 
                               id="cde-inv-acc-input-${X}" 
                               data-index="${X}" 
                               placeholder="Ej. 143501" 
                               value="${we}">
                        <input type="hidden" id="cde-inv-acc-code-${X}" value="${we}">
                        <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-40 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-inv-acc-results-${X}"></div>
                      </div>

                      <!-- Campo B: Código / SKU Interno ERP (3 de 12) -->
                      <div class="md:col-span-3">
                        <label class="block text-[9px] uppercase font-bold text-slate-600 mb-0.5">
                          <i class="fas fa-barcode mr-1 text-indigo-500"></i> Cód. / SKU Interno ERP
                        </label>
                        <input type="text" 
                               class="form-input w-full font-mono font-bold text-xs border-indigo-200 focus:border-indigo-600 bg-white" 
                               id="cde-prod-sku-${X}" 
                               placeholder="Ej. REF-1002" 
                               value="${window.esc(Ee)}">
                      </div>

                      <!-- Campo C: BUSCADOR DINÁMICO de Productos ERP en Vivo (6 de 12) -->
                      <div class="md:col-span-6 relative">
                        <div class="flex justify-between items-center mb-0.5">
                          <label class="block text-[9px] uppercase font-bold text-slate-600">
                            <i class="fas fa-magnifying-glass mr-1 text-indigo-500"></i> Buscador Dinámico de Producto ERP
                          </label>
                          <span id="cde-prod-status-badge-${X}" class="text-[9px] px-1.5 py-0.2 rounded font-semibold ${W?"bg-emerald-50 text-emerald-700 border border-emerald-200":"bg-amber-50 text-amber-700 border border-amber-200"}">
                            ${W?"✓ En Catálogo ERP":"★ Nuevo Producto"}
                          </span>
                        </div>
                        <input type="text" 
                               class="form-input cde-product-search w-full text-xs bg-white font-medium" 
                               id="cde-prod-input-${X}" 
                               data-index="${X}" 
                               placeholder="Buscar por código o nombre en catálogo ERP..." 
                               value="${window.esc(de)}">
                        <input type="hidden" id="cde-prod-id-${X}" value="${$e}">
                        <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-48 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-prod-results-${X}"></div>
                      </div>

                    </div>
                  </div>

                  <!-- Panel MODO 2: Cuenta PUC Servicio / Gasto -->
                  <div id="cde-panel-expense-${X}" class="${Q==="expense"?"":"hidden"} space-y-1 bg-amber-50/50 p-2.5 rounded-xl border border-amber-100 relative">
                    <label class="block text-[9px] uppercase font-bold text-amber-900 mb-0.5">
                      <i class="fas fa-book-bookmark mr-1 text-amber-600"></i> Cuenta Contable PUC (Gasto / Servicio)
                    </label>
                    <input type="text" 
                           class="form-input cde-account-search w-full text-xs font-mono bg-white" 
                           id="cde-acc-input-${X}" 
                           data-index="${X}" 
                           placeholder="Buscar código PUC (ej. 519530) o nombre..." 
                           value="${oe}">
                    <input type="hidden" id="cde-acc-code-${X}" value="${oe}">
                    <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-40 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-acc-results-${X}"></div>
                  </div>

                </div>
              `}).join("")}
          </div>
        </div>

        <div class="flex items-center gap-2 pt-2 border-t">
          <input type="checkbox" id="cde-save-rules" ${s?"checked":""} class="w-4 h-4 accent-indigo-600 cursor-pointer">
          <label for="cde-save-rules" class="cursor-pointer font-medium select-none text-slate-700">
            Recordar estos códigos SKU y cuentas PUC como reglas de homologación automáticas para este proveedor
            ${s?"":'<span class="ml-2 text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200"><i class="fas fa-ban mr-1"></i>Preferencia guardada: Desactivado para este NIT</span>'}
          </label>
        </div>
      </div>
    `,Be=`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-cde-submit-accounting" ${T?"":"disabled"}>
        <i class="fas fa-receipt mr-1"></i> Contabilizar Transacción
      </button>
    `;window.openModal("Homologación & Asignación de Códigos ERP",ze,Be,!0);const e=document.getElementById("cde-payment-form"),U=document.getElementById("cde-panel-contado"),M=document.getElementById("cde-panel-credito");e==null||e.addEventListener("change",()=>{e.value==="CONTADO"?(U==null||U.classList.remove("hidden"),M==null||M.classList.add("hidden")):(M==null||M.classList.remove("hidden"),U==null||U.classList.add("hidden"))});const _=document.getElementById("cde-doc-consolidate"),b=document.getElementById("cde-consolidated-panel"),k=document.getElementById("cde-itemized-panel");_==null||_.addEventListener("change",()=>{_.checked?(b==null||b.classList.remove("hidden"),k==null||k.classList.add("hidden")):(k==null||k.classList.remove("hidden"),b==null||b.classList.add("hidden"))}),We(document.getElementById("cde-acc-input-0"),document.getElementById("cde-acc-code-0"),document.getElementById("cde-acc-results-0"),p);const V=()=>{var Qe,et,gt,tt,st,rt;const z=t.subtotal||0,X=t.tax_amount||0,W=t.total||0,Q=(Qe=document.getElementById("cde-apply-reterenta"))==null?void 0:Qe.checked,oe=(et=document.getElementById("cde-apply-reteiva"))==null?void 0:et.checked,we=(gt=document.getElementById("cde-apply-reteica"))==null?void 0:gt.checked,Ee=parseFloat(((tt=document.getElementById("cde-rate-reterenta"))==null?void 0:tt.value)||"0")||0,de=parseFloat(((st=document.getElementById("cde-rate-reteiva"))==null?void 0:st.value)||"0")||0,$e=parseFloat(((rt=document.getElementById("cde-rate-reteica"))==null?void 0:rt.value)||"0")||0,Ce=Q?Math.round(z*(Ee/100)):0,Oe=oe?Math.round(X*(de/100)):0,qe=we?Math.round(z*($e/1e3)):0,Ke=Ce+Oe+qe,Ve=W-Ke,ot=document.getElementById("cde-val-reterenta"),Ge=document.getElementById("cde-val-reteiva"),it=document.getElementById("cde-val-reteica"),Ye=document.getElementById("cde-total-retenciones-val"),Je=document.getElementById("cde-neto-cxp-val");ot&&(ot.textContent=window.fmt(Ce)),Ge&&(Ge.textContent=window.fmt(Oe)),it&&(it.textContent=window.fmt(qe)),Ye&&(Ye.textContent=window.fmt(Ke)),Je&&(Je.textContent=window.fmt(Ve))},G=document.getElementById("cde-concept-reterenta"),B=document.getElementById("cde-rate-reterenta");G==null||G.addEventListener("change",()=>{const z=G.options[G.selectedIndex],X=z.getAttribute("data-rate");X!==null&&z.value!=="CUSTOM"&&(B.value=X),V()}),B==null||B.addEventListener("input",()=>{G.options[G.selectedIndex].getAttribute("data-rate")!==B.value&&(G.value="CUSTOM"),V()});const q=document.getElementById("cde-concept-reteiva"),ne=document.getElementById("cde-rate-reteiva");q==null||q.addEventListener("change",()=>{const z=q.options[q.selectedIndex],X=z.getAttribute("data-rate");X!==null&&z.value!=="CUSTOM"&&(ne.value=X),V()}),ne==null||ne.addEventListener("input",()=>{q.options[q.selectedIndex].getAttribute("data-rate")!==ne.value&&(q.value="CUSTOM"),V()});const Y=document.getElementById("cde-concept-reteica"),ie=document.getElementById("cde-rate-reteica");Y==null||Y.addEventListener("change",()=>{const z=Y.options[Y.selectedIndex],X=z.getAttribute("data-rate");X!==null&&z.value!=="CUSTOM"&&(ie.value=X),V()}),ie==null||ie.addEventListener("input",()=>{Y.options[Y.selectedIndex].getAttribute("data-rate")!==ie.value&&(Y.value="CUSTOM"),V()}),["cde-apply-reterenta","cde-apply-reteiva","cde-apply-reteica","cde-rate-reterenta","cde-rate-reteiva","cde-rate-reteica"].forEach(z=>{const X=document.getElementById(z);X==null||X.addEventListener("change",V),X==null||X.addEventListener("input",V)}),V();const ge=document.getElementById("cde-iva-treatment"),re=document.getElementById("cde-iva-treatment-info"),De=document.getElementById("cde-consolidated-help-text");ge==null||ge.addEventListener("change",()=>{const z=ge.value==="MAYOR_COSTO";re&&(z?(re.className="text-[11px] p-2.5 rounded-lg border bg-amber-50/80 border-amber-200 text-amber-900 leading-tight",re.innerHTML=`
            <i class="fas fa-info-circle mr-1 text-amber-600"></i>
            <strong>Mayor Valor del Costo/Gasto:</strong> El IVA (${window.fmt(t.tax_amount)}) se acumulará directamente a las cuentas de inventario o gasto del comprobante. No se debitará saldo a la cuenta 2408.
          `):(re.className="text-[11px] p-2.5 rounded-lg border bg-indigo-50/80 border-indigo-200 text-indigo-950 leading-tight",re.innerHTML=`
            <i class="fas fa-info-circle mr-1 text-indigo-600"></i>
            <strong>IVA Descontable:</strong> El IVA (${window.fmt(t.tax_amount)}) se causará a la cuenta PUC 2408 para deducción en la declaración bimestral/cuatrimestral de IVA ante la DIAN.
          `)),De&&(De.textContent=z?`Se imputará el total completo ($ ${window.fmt(t.subtotal+t.tax_amount)} con IVA incluido) a una sola cuenta contable global.`:`Se imputará el subtotal completo ($ ${window.fmt(t.subtotal)}) a una sola cuenta contable global.`)});const je=()=>{const z=document.getElementById("cde-auto-calc-price-global"),X=document.getElementById("cde-calc-container-global"),W=document.getElementById("cde-calc-preview-badge-global"),Q=document.getElementById("cde-margin-unit-label-global"),oe=document.getElementById("cde-margin-type-global"),we=document.getElementById("cde-margin-factor-global"),Ee=document.getElementById("cde-rounding-type-global"),de=(z==null?void 0:z.checked)||!1;if(X&&(X.style.display=de?"":"none"),Q&&oe&&(Q.textContent=oe.value==="FACTOR"?"x":"%"),!de){W&&(W.className="text-xs px-2.5 py-1 rounded-full font-semibold bg-gray-100 text-gray-600 border border-gray-200",W.textContent="Sin cálculo automático");return}const $e=parseFloat((we==null?void 0:we.value)||"0")||0,Ce=(oe==null?void 0:oe.value)||"MARKUP_COST",Oe=(Ee==null?void 0:Ee.value)||"NEAREST_100";if($e<=0){W&&(W.className="text-xs px-2.5 py-1 rounded-full font-semibold bg-amber-50 text-amber-700 border border-amber-200",W.textContent="Ingresa Factor / Margen > 0 para calcular");return}const qe=r.find(Ve=>(Ve.price||0)>0)||r[0],Ke=qe&&Number(qe.price)||0;if(Ke>0){const Ve=It(Ke,$e,Ce,Oe);if(W){const ot=Ce==="MARGIN_SALE"?"s/Venta":Ce==="FACTOR"?"Mult.":"Markup";W.className="text-xs px-2.5 py-1 rounded-full font-semibold bg-blue-50 text-blue-700 border border-blue-200",W.innerHTML=`<i class="fas fa-check-circle mr-1 text-blue-600"></i>Ejemplo Precio 1: ${window.fmt(Ve.price)} <span class="opacity-80 font-normal ml-1">(Ganancia: ${window.fmt(Ve.profit)} · ${Ve.marginOnSalePercent.toFixed(1)}% ${ot})</span>`}}else W&&(W.className="text-xs px-2.5 py-1 rounded-full font-semibold bg-blue-50 text-blue-700 border border-blue-200",W.textContent="Cálculo automático activo para la compra")};["cde-auto-calc-price-global","cde-margin-factor-global","cde-margin-type-global","cde-rounding-type-global"].forEach(z=>{const X=document.getElementById(z);X==null||X.addEventListener("change",je),X==null||X.addEventListener("input",je)}),je(),(H=document.getElementById("btn-cde-all-inv"))==null||H.addEventListener("click",()=>{r.forEach((z,X)=>{const W=document.getElementById(`cde-line-type-${X}`);W&&(W.value="inventory",W.dispatchEvent(new Event("change")))})}),(n=document.getElementById("btn-cde-all-exp"))==null||n.addEventListener("click",()=>{r.forEach((z,X)=>{const W=document.getElementById(`cde-line-type-${X}`);W&&(W.value="expense",W.dispatchEvent(new Event("change")))})});const Re=document.getElementById("cde-doc-type-select"),Ze=document.getElementById("cde-tx-type-id");Re==null||Re.addEventListener("change",()=>{const z=Re.value,X=fe(z);X&&(Ze.value=X)}),T||(y=document.getElementById("btn-cde-create-tp"))==null||y.addEventListener("click",async()=>{try{let z={};if(t.supplier_details)try{z=JSON.parse(t.supplier_details)}catch(oe){console.warn("Error parsing supplier details:",oe)}const X={name:t.supplier_name,doc_type:"NIT",doc_number:u,type:"PROVEEDOR",person_type:z.person_type||(u.length>=9?"JURIDICA":"NATURAL"),active:!0,email:z.email||"",phone:z.phone||"",address:z.address||"",city:z.city||"",department:z.department||"",country:z.country||"CO",dv:z.dv||"",tax_regime:z.tax_regime||"COMUN"};d=await window.pb.create("third_parties",X),window.showToast("Tercero registrado exitosamente","success");const W=document.getElementById("cde-thirdparty-warning");W&&(W.className="p-3 rounded-xl border flex items-center justify-between bg-emerald-50 border-emerald-200 text-emerald-800",W.innerHTML=`<div><i class="fas fa-circle-check mr-2"></i>Tercero registrado: <strong>${window.esc(X.name)}</strong></div>`);const Q=document.getElementById("btn-cde-submit-accounting");Q&&(Q.disabled=!1)}catch(z){window.showToast(z.message,"error")}}),r.forEach((z,X)=>{const W=document.getElementById(`cde-line-type-${X}`),Q=document.getElementById(`cde-panel-expense-${X}`),oe=document.getElementById(`cde-panel-inventory-${X}`);W==null||W.addEventListener("change",()=>{W.value==="inventory"?(W.className="form-input text-xs py-1 px-2.5 font-bold cde-line-type-select bg-indigo-50 text-indigo-700 border-indigo-300",Q==null||Q.classList.add("hidden"),oe==null||oe.classList.remove("hidden")):(W.className="form-input text-xs py-1 px-2.5 font-bold cde-line-type-select bg-amber-50 text-amber-700 border-amber-300",oe==null||oe.classList.add("hidden"),Q==null||Q.classList.remove("hidden"))}),We(document.getElementById(`cde-acc-input-${X}`),document.getElementById(`cde-acc-code-${X}`),document.getElementById(`cde-acc-results-${X}`),p),We(document.getElementById(`cde-inv-acc-input-${X}`),document.getElementById(`cde-inv-acc-code-${X}`),document.getElementById(`cde-inv-acc-results-${X}`),p),Ta(document.getElementById(`cde-prod-input-${X}`),document.getElementById(`cde-prod-id-${X}`),document.getElementById(`cde-prod-sku-${X}`),document.getElementById(`cde-prod-results-${X}`),x,document.getElementById(`cde-prod-status-badge-${X}`),document.getElementById(`cde-inv-acc-input-${X}`),document.getElementById(`cde-inv-acc-code-${X}`),p)}),(f=document.getElementById("btn-cde-submit-accounting"))==null||f.addEventListener("click",async()=>{var $t,Tt,Dt,Rt,Pt,Bt,Nt,Lt,zt,Ot,Mt,Ft,Ut,jt,Vt,Ht,Wt,Gt,Xt,Zt,qt,Kt,Yt,Jt,Qt,ea,ta,aa,na;const z=document.getElementById("cde-doc-type-select").value,X=document.getElementById("cde-tx-type-id").value,W=document.getElementById("cde-save-rules").checked,Q=`OPT_AUTORULES_${u}`;if(await He("keyword",Q,W?"enabled":"disabled",`Preferencia auto-homologación proveedor NIT ${u}: ${W?"Activa":"Desactivada"}`),(!d||!d.id)&&(d=await At(t.supplier_nit)),!d||!d.id)return window.showToast(`El proveedor ${t.supplier_name} (NIT: ${t.supplier_nit}) debe estar registrado en el sistema para poder contabilizar.`,"error");const oe=($t=document.getElementById("cde-doc-consolidate"))==null?void 0:$t.checked,Ee=(((Tt=document.getElementById("cde-iva-treatment"))==null?void 0:Tt.value)||"MAYOR_COSTO")==="MAYOR_COSTO",de=[],$e=[],Ce=z==="credit_note";if(oe){const le=document.getElementById("cde-acc-code-0").value,he=await window.pb.list("accounts",{filter:`code="${le}"`,perPage:1});if(!he.items.length)return window.showToast(`La cuenta contable ${le} no existe en el PUC.`,"error");const ye=he.items[0].id,pe=Ee?t.subtotal+t.tax_amount:t.subtotal;Ce?de.push({account_id:ye,third_party_id:d.id,debit:0,credit:pe,description:`Nota Crédito XML Consolidada${Ee&&t.tax_amount>0?" (IVA Inc.)":""}: ${t.supplier_name}`}):de.push({account_id:ye,third_party_id:d.id,debit:pe,credit:0,description:`Compra/Gasto XML Consolidado${Ee&&t.tax_amount>0?" (IVA Inc.)":""}: ${t.supplier_name}`}),W&&(He("supplier",u,le,`Regla consolidada de ${t.supplier_name}`),t.supplier_nit!==u&&He("supplier",t.supplier_nit,le,`Regla consolidada de ${t.supplier_name}`))}else{const le=((Dt=document.getElementById("cde-auto-calc-price-global"))==null?void 0:Dt.checked)||!1,he=parseFloat(((Rt=document.getElementById("cde-margin-factor-global"))==null?void 0:Rt.value)||"0")||0,ye=((Pt=document.getElementById("cde-margin-type-global"))==null?void 0:Pt.value)||"MARKUP_COST",pe=((Bt=document.getElementById("cde-rounding-type-global"))==null?void 0:Bt.value)||"NEAREST_100",ue=await window.API.getDefaultProductAccountingAndTaxConfig().catch(()=>null);let se=t.tax_amount||0;for(let Ie=0;Ie<r.length;Ie++){const ve=r[Ie],Me=document.getElementById(`cde-line-type-${Ie}`),Pe=(Me==null?void 0:Me.value)==="inventory";let Te=0;Ee&&t.tax_amount>0&&(Ie===r.length-1?Te=Math.round(se*100)/100:(Te=Math.round((ve.subtotal||0)/(t.subtotal||1)*t.tax_amount*100)/100,se-=Te));const Se=Ee?ve.subtotal+Te:ve.subtotal;let dt="";if(Pe){const Xe=document.getElementById(`cde-prod-id-${Ie}`).value,Fe=((Nt=document.getElementById(`cde-prod-sku-${Ie}`))==null?void 0:Nt.value.trim())||ve.code||`PROD-${Date.now()}`,ft=((Lt=document.getElementById(`cde-inv-acc-code-${Ie}`))==null?void 0:Lt.value)||F;let Ne=null;if(Xe)Ne=x.find(_e=>_e.id===Xe);else if(Fe){const _e=window.pb.escapeFilterValue(Fe),lt=await window.pb.list("products",{filter:`code="${_e}"`,perPage:1});lt.items.length&&(Ne=lt.items[0])}const oa=((zt=(await window.pb.list("accounts",{filter:`code="${ft}"`,perPage:1})).items[0])==null?void 0:zt.id)||"",at=Ee&&ve.qty>0?Se/ve.qty:Number(ve.price)||0;let xt=at>0?at*1.3:0,mt=!1,nt=0,ht="MARKUP_COST",bt="NEAREST_100";if(le&&he>0){mt=!0,nt=he,ht=ye,bt=pe;const _e=It(at,he,ye,pe);_e.price>0&&(xt=_e.price)}else if(Ne&&Ne.auto_calc_price&&Ne.margin_factor>0){mt=!0,nt=Ne.margin_factor,ht=Ne.margin_type||"MARKUP_COST",bt=Ne.rounding_type||"NEAREST_100";const _e=It(at,nt,ht,bt);_e.price>0&&(xt=_e.price)}if(Ne){const _e={cost_price:at};(mt||le&&he>0)&&(_e.base_price=xt,_e.auto_calc_price=mt,nt>0&&(_e.margin_factor=nt),_e.margin_type=ht,_e.rounding_type=bt),await window.pb.update("products",Ne.id,_e).catch(lt=>{console.warn("Error updating existing product price on purchase contabilización:",lt)})}else{const _e=Number(ve.tax_rate??ve.iva_rate??(ue==null?void 0:ue.defaultIvaRate)??19);Ne=await window.pb.create("products",{code:Fe,name:ve.description,description:`Producto cargado desde XML DIAN — Proveedor ${t.supplier_name}`,type:"BIEN",unit:"94",unspsc_code:ve.unspsc_code||"",active:!0,cost_price:at,base_price:xt,auto_calc_price:mt,margin_factor:nt>0?nt:null,margin_type:ht,rounding_type:bt,iva_rate:_e,income_account_id:(ue==null?void 0:ue.incomeAccountId)||"",cost_account_id:(ue==null?void 0:ue.costAccountId)||"",inventory_account_id:oa||(ue==null?void 0:ue.inventoryAccountId)||""})}if(dt=Ne.inventory_account_id||oa,dt||(dt=((Ot=(await window.pb.list("accounts",{filter:`code="${F}"`,perPage:1})).items[0])==null?void 0:Ot.id)||""),$e.push({item:ve,product_id:Ne.id,sku:Fe,unit_cost:at}),W&&ve.code){const _e=String(ve.code).trim(),lt=`${t.supplier_nit}_${_e}`,wa=`SKU_${u}_${_e}`,ya=`INVACC_${u}_${_e}`;He("keyword",lt,Fe,`Homologación ítem XML ${_e} -> SKU ERP ${Fe}`),He("keyword",wa,Fe,`SKU ítem XML ${_e} -> ${Fe}`),ft&&He("keyword",ya,ft,`Cuenta PUC Inventario ítem ${_e} (NIT ${u})`)}}else{const Xe=document.getElementById(`cde-acc-code-${Ie}`).value,Fe=await window.pb.list("accounts",{filter:`code="${Xe}"`,perPage:1});if(!Fe.items.length)return window.showToast(`La cuenta contable ${Xe} no existe en el PUC.`,"error");if(dt=Fe.items[0].id,W)if(ve.unspsc_code)He("unspsc",ve.unspsc_code,Xe,`Regla UNSPSC ${ve.unspsc_code}`);else if(ve.code){const ft=`EXP_${u}_${String(ve.code).trim()}`;He("keyword",ft,Xe,`Gasto ítem ${ve.code} (${t.supplier_name})`)}else He("supplier",u,Xe,`Regla de ${t.supplier_name}`)}Ce?de.push({account_id:dt,third_party_id:d.id,debit:0,credit:Se,description:`NC XML [${Pe?"INV":"GASTO"}]${Ee&&Te>0?" (IVA Inc.)":""}: ${ve.description}`}):de.push({account_id:dt,third_party_id:d.id,debit:Se,credit:0,description:`Compra XML [${Pe?"INV":"GASTO"}]${Ee&&Te>0?" (IVA Inc.)":""}: ${ve.description}`})}}if(!Ee){const le=await window.API.getSetting("cde_iva_19_account").catch(()=>"")||"240810",he=await window.API.getSetting("cde_iva_5_account").catch(()=>"")||"240805",ye=await window.API.getSetting("cde_other_taxes_account").catch(()=>"")||"240890";for(const pe of o){if(!pe.amount)continue;let ue=ye;if(pe.tax_type==="iva"){const Ie=parseFloat(pe.rate)||0;Math.abs(Ie-19)<.1?ue=le:Math.abs(Ie-5)<.1&&(ue=he)}let se=await window.pb.list("accounts",{filter:`code="${ue}"`,perPage:1});se.items.length||(se=await window.pb.list("accounts",{filter:'code="240810"',perPage:1})),se.items.length&&(Ce?de.push({account_id:se.items[0].id,third_party_id:d.id,debit:0,credit:pe.amount,description:`${pe.tax_type.toUpperCase()} (${pe.rate}%) NC ${t.number}`}):de.push({account_id:se.items[0].id,third_party_id:d.id,debit:pe.amount,credit:0,description:`${pe.tax_type.toUpperCase()} (${pe.rate}%) Factura ${t.number}`}))}}const Oe=t.subtotal||0,qe=t.tax_amount||0,Ke=(Mt=document.getElementById("cde-apply-reterenta"))==null?void 0:Mt.checked,Ve=(Ft=document.getElementById("cde-apply-reteiva"))==null?void 0:Ft.checked,ot=(Ut=document.getElementById("cde-apply-reteica"))==null?void 0:Ut.checked,Ge=parseFloat(((jt=document.getElementById("cde-rate-reterenta"))==null?void 0:jt.value)||"0")||0,it=parseFloat(((Vt=document.getElementById("cde-rate-reteiva"))==null?void 0:Vt.value)||"0")||0,Ye=parseFloat(((Ht=document.getElementById("cde-rate-reteica"))==null?void 0:Ht.value)||"0")||0,Je=Ke?Math.round(Oe*(Ge/100)):0,Qe=Ve?Math.round(qe*(it/100)):0,et=ot?Math.round(Oe*(Ye/1e3)):0,gt=Je+Qe+et,tt=t.total-gt;if(Je>0){const le=document.getElementById("cde-concept-reterenta"),he=le==null?void 0:le.options[le.selectedIndex],ye=(he==null?void 0:he.getAttribute("data-acc"))||"236540";let pe=await window.pb.list("accounts",{filter:`active=true && (code="${ye}" || code ~ "${ye}")`,sort:"-code",perPage:15}).catch(()=>({items:[]})),ue=pe.items.find(se=>se.name.includes(`${Ge}%`)||se.name.includes(`${Ge}`))||pe.items.find(se=>se.code.length>6)||pe.items[0];ue||(ue=(await window.pb.list("accounts",{filter:'code ~ "2365"',perPage:1}).catch(()=>({items:[]}))).items[0]),ue!=null&&ue.id&&(Ce?de.push({account_id:ue.id,third_party_id:d.id,debit:Je,credit:0,description:`Reversión ReteFuente (${Ge}%) NC ${t.number}`}):de.push({account_id:ue.id,third_party_id:d.id,debit:0,credit:Je,description:`Retención en la Fuente (${Ge}%) Factura ${t.number}`}))}if(Qe>0){let le=await window.pb.list("accounts",{filter:'active=true && (code ~ "236705" || code ~ "236701" || code ~ "2367")',sort:"-code",perPage:10}).catch(()=>({items:[]}));const he=le.items.find(ye=>ye.code.length>6)||le.items[0];he!=null&&he.id&&(Ce?de.push({account_id:he.id,third_party_id:d.id,debit:Qe,credit:0,description:`Reversión ReteIVA (${it}%) NC ${t.number}`}):de.push({account_id:he.id,third_party_id:d.id,debit:0,credit:Qe,description:`ReteIVA (${it}%) Factura ${t.number}`}))}if(et>0){const le=document.getElementById("cde-concept-reteica"),he=le==null?void 0:le.options[le.selectedIndex],ye=(he==null?void 0:he.getAttribute("data-acc"))||"236801";let pe=await window.pb.list("accounts",{filter:`active=true && (code ~ "${ye}" || code ~ "2368")`,sort:"-code",perPage:15}).catch(()=>({items:[]}));const ue=pe.items.find(se=>se.name.includes(`${Ye}`)||se.code.length>6)||pe.items[0];ue!=null&&ue.id&&(Ce?de.push({account_id:ue.id,third_party_id:d.id,debit:et,credit:0,description:`Reversión ReteICA (${Ye}‰) NC ${t.number}`}):de.push({account_id:ue.id,third_party_id:d.id,debit:0,credit:et,description:`ReteICA (${Ye}‰) Factura ${t.number}`}))}const st=((Wt=document.getElementById("cde-payment-form"))==null?void 0:Wt.value)||"CREDITO",rt=(Gt=document.getElementById("cde-payment-account-id"))==null?void 0:Gt.value,pt=((Xt=document.getElementById("cde-cross-doc-ref"))==null?void 0:Xt.value.trim())||t.number,vt=((Zt=document.getElementById("cde-due-date"))==null?void 0:Zt.value)||t.issue_date;if(st==="CONTADO"){if(!rt)return window.showToast("Debes seleccionar un método o cuenta de tesorería para la compra de contado.","error");let le="",he="Tesorería";const ye=E.find(pe=>pe.id===rt);if(ye&&(he=ye.name,le=ye.account_id||((Kt=(qt=ye.expand)==null?void 0:qt.account_id)==null?void 0:Kt.id)||"",!le&&((Jt=(Yt=ye.expand)==null?void 0:Yt.account_id)!=null&&Jt.code)&&(le=((Qt=(await window.pb.list("accounts",{filter:`code="${ye.expand.account_id.code}"`,perPage:1}).catch(()=>({items:[]}))).items[0])==null?void 0:Qt.id)||"")),!le){const pe=A.find(ue=>ue.id===rt);pe&&(le=pe.id,he=pe.name)}if(le||(le=((ea=(await window.pb.list("accounts",{filter:'code="110505"',perPage:1}).catch(()=>({items:[]}))).items[0])==null?void 0:ea.id)||""),!le)return window.showToast("La cuenta de tesorería seleccionada no tiene una cuenta PUC auxiliar (1105 / 1110) vinculada.","error");Ce?de.push({account_id:le,third_party_id:d.id,debit:tt,credit:0,description:`Reembolso de Contado (${he}) NC ${t.number}`}):de.push({account_id:le,third_party_id:d.id,debit:0,credit:tt,description:`Pago de Contado (${he}) Factura ${t.number}`})}else{const le=((ta=document.getElementById("cde-payable-account-code"))==null?void 0:ta.value)||await window.API.getSetting("cde_default_payable_account").catch(()=>"")||"220501",he=await window.pb.list("accounts",{filter:`code="${le}"`,perPage:1});if(!he.items.length)return window.showToast(`La cuenta de pasivo/proveedores ${le} no existe en el PUC.`,"error");Ce?de.push({account_id:he.items[0].id,third_party_id:d.id,debit:tt,credit:0,description:`Disminución CxP Proveedor ${t.supplier_name} - NC ${t.number}`,cross_doc_ref:pt,cross_doc_date:t.issue_date,due_date:vt,doc_cruce:pt,fecha_doc_cruce:t.issue_date,fecha_vencimiento:vt}):de.push({account_id:he.items[0].id,third_party_id:d.id,debit:0,credit:tt,description:`CxP Proveedor ${t.supplier_name} - Factura ${t.number}`,cross_doc_ref:pt,cross_doc_date:t.issue_date,due_date:vt,doc_cruce:pt,fecha_doc_cruce:t.issue_date,fecha_vencimiento:vt})}const ba=(((aa=window.pb.currentUser)==null?void 0:aa.role)||"").toLowerCase(),ga=window.can?window.can("canApprove"):["superadmin","administrador","admin","contador"].includes(ba),va=await window.API.getSetting("cde_immediate_posting").catch(()=>"false")==="true",Et=ga&&va,xa={tx_type_id:X,number:"AUTO",date:t.issue_date,description:`Contabilización automática XML DIAN: Doc ${t.number} (${t.supplier_name})`,third_party_id:d.id,cross_doc_ref:st==="CREDITO"?pt:"",cross_enabled:st==="CREDITO",status:Et?"active":"draft",user_id:((na=window.pb.currentUser)==null?void 0:na.id)||""},ct=document.getElementById("btn-cde-submit-accounting");ct&&(ct.disabled=!0,ct.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i> Procesando...');try{const he=(pe=>{const ue=new Map;for(const se of pe){if(!se.account_id)continue;const Ie=se.third_party_id||(d==null?void 0:d.id)||"",ve=`${se.account_id}_${Ie}`,Me=se.cross_doc_ref||se.doc_cruce||"",Pe=se.cross_doc_date||se.fecha_doc_cruce||"",Te=se.due_date||se.fecha_vencimiento||"";if(ue.has(ve)){const Se=ue.get(ve);Se.debit+=se.debit||0,Se.credit+=se.credit||0,Se.count+=1,se.description&&!Se.descriptions.includes(se.description)&&Se.descriptions.push(se.description),Me&&!Se.cross_doc_ref&&(Se.cross_doc_ref=Me,Se.doc_cruce=Me),Pe&&!Se.cross_doc_date&&(Se.cross_doc_date=Pe,Se.fecha_doc_cruce=Pe),Te&&!Se.due_date&&(Se.due_date=Te,Se.fecha_vencimiento=Te),!Se.third_party_id&&Ie&&(Se.third_party_id=Ie)}else ue.set(ve,{account_id:se.account_id,third_party_id:Ie,debit:se.debit||0,credit:se.credit||0,descriptions:se.description?[se.description]:[],count:1,cross_doc_ref:Me,cross_doc_date:Pe,due_date:Te,doc_cruce:Me,fecha_doc_cruce:Pe,fecha_vencimiento:Te})}return Array.from(ue.values()).map(se=>{let Ie=se.descriptions[0]||`Causación CDE — Doc ${t.number}`;return se.count>1&&(Ie=`${Ie.split(":")[0]||"Causación CDE"} (${se.count} ítems acumulados — Doc ${t.number})`),{account_id:se.account_id,third_party_id:se.third_party_id||(d==null?void 0:d.id)||"",debit:Math.round(se.debit),credit:Math.round(se.credit),description:Ie,cross_doc_ref:se.cross_doc_ref||"",cross_doc_date:se.cross_doc_date||"",due_date:se.due_date||"",doc_cruce:se.cross_doc_ref||"",fecha_doc_cruce:se.cross_doc_date||"",fecha_vencimiento:se.due_date||""}})})(de),ye=await window.API.createTransaction(xa,he);if($e.length>0)try{const pe=await window.pb.listAll("warehouses",{filter:"active=true"});if(pe.length){const ue=pe[0].id,se=window.todayStr(),Ie=Ce?"SALIDA":"ENTRADA",ve=await window.API.getNextInventoryMovementNumber(se,Ie),Me=await window.pb.create("inventory_movements",{number:ve,mov_type:Ie,date:se,warehouse_id:ue,third_party_id:d.id,notes:`Movimiento automático por CDE - Documento ${t.number}`,status:"draft",tx_id:ye.id});for(let Pe=0;Pe<$e.length;Pe++){const Te=$e[Pe];await window.pb.create("inventory_movement_lines",{movement_id:Me.id,product_id:Te.product_id,qty:Te.item.qty,unit_cost:Te.unit_cost!==void 0?Te.unit_cost:Te.item.price,notes:`SKU ERP: ${Te.sku} | Doc XML ${t.number}`,line_order:Pe+1})}Et&&await window.API.applyInventoryMovement(Me.id)}}catch(pe){console.error("[CDE-INVENTARIOS] Error al procesar inventarios:",pe),window.showToast(`Advertencia: Transacción creada pero falló el ingreso de inventario: ${pe.message}`,"warning")}await window.pb.update("electronic_documents",t.id,{document_type:z,status:"contabilizado",processed:!0,transaction_id:ye.id}),Et?window.showToast(`Transacción ${ye.number||""} contabilizada y aprobada exitosamente`,"success"):window.showToast(`Transacción ${ye.number||""} guardada en Borrador. Pendiente de aprobación por Administrador o Contador.`,"success"),window.closeModal(),Le()}catch(le){window.showToast(`Error al contabilizar: ${le.message}`,"error"),ct&&(ct.disabled=!1,ct.innerHTML='<i class="fas fa-receipt"></i> Contabilizar Transacción')}})}catch(t){window.showToast(t.message,"error")}}function We(S,H,n,y){if(!S||!n)return;let f=-1;const t=()=>{const o=S.value.toLowerCase().trim();if(!o){n.innerHTML="",n.classList.add("hidden"),f=-1;return}const u=y.filter(d=>d.code.startsWith(o)||d.name.toLowerCase().includes(o)).slice(0,15);if(!u.length){n.innerHTML='<div class="p-2.5 text-slate-400 text-center text-xs">No se encontraron cuentas PUC</div>',n.classList.remove("hidden"),f=-1;return}n.innerHTML=u.map((d,h)=>`
      <div class="p-2 hover:bg-indigo-50 cursor-pointer border-b font-mono text-xs flex justify-between items-center transition cde-acc-opt ${h===f?"bg-indigo-100 text-indigo-900 font-bold":""}" 
           data-index="${h}" 
           data-code="${d.code}" 
           data-name="${window.esc(d.name)}">
        <strong class="text-indigo-700 font-bold">${d.code}</strong>
        <span class="text-slate-600 text-right truncate max-w-48 ml-2 font-sans">${window.esc(d.name)}</span>
      </div>
    `).join(""),n.classList.remove("hidden"),n.querySelectorAll(".cde-acc-opt").forEach(d=>{d.addEventListener("click",h=>{h.stopPropagation(),r(d)}),d.addEventListener("mouseenter",()=>{n.querySelectorAll(".cde-acc-opt").forEach(h=>h.classList.remove("bg-indigo-100","text-indigo-900","font-bold")),d.classList.add("bg-indigo-100","text-indigo-900","font-bold"),f=parseInt(d.dataset.index||"0")})})},r=o=>{const u=o.getAttribute("data-code")||"",d=o.getAttribute("data-name")||"";S.value=`${u} — ${d}`,H&&(H.value=u),n.classList.add("hidden"),f=-1};S.addEventListener("focus",t),S.addEventListener("input",()=>{f=-1,t()}),S.addEventListener("keydown",o=>{const u=n.querySelectorAll(".cde-acc-opt");n.classList.contains("hidden")||!u.length||(o.key==="ArrowDown"?(o.preventDefault(),f=(f+1)%u.length,i(u)):o.key==="ArrowUp"?(o.preventDefault(),f=(f-1+u.length)%u.length,i(u)):o.key==="Enter"?(o.preventDefault(),f>=0&&u[f]?r(u[f]):u[0]&&r(u[0])):o.key==="Escape"&&(n.classList.add("hidden"),f=-1))});const i=o=>{o.forEach((u,d)=>{d===f?(u.classList.add("bg-indigo-100","text-indigo-900","font-bold"),u.scrollIntoView({block:"nearest"})):u.classList.remove("bg-indigo-100","text-indigo-900","font-bold")})};document.addEventListener("click",o=>{!S.contains(o.target)&&!n.contains(o.target)&&(n.classList.add("hidden"),f=-1)})}function Ta(S,H,n,y,f,t,r,i,o){if(!S||!y)return;let u=-1;const d=()=>{const c=S.value.toLowerCase().trim();if(!c){y.innerHTML="",y.classList.add("hidden"),u=-1,t&&(t.className="text-[9px] px-1.5 py-0.2 rounded font-semibold bg-amber-50 text-amber-700 border border-amber-200",t.textContent="★ Nuevo Producto");return}const m=f.filter(s=>s.code.toLowerCase().includes(c)||s.name.toLowerCase().includes(c)).slice(0,15);if(!m.length){y.innerHTML='<div class="p-2.5 text-slate-500 text-center text-xs">Sin coincidencias exactas (se creará con SKU asignado)</div>',y.classList.remove("hidden"),u=-1;return}y.innerHTML=m.map((s,p)=>`
      <div class="p-2 hover:bg-indigo-50/70 cursor-pointer border-b text-xs flex justify-between items-center transition cde-prod-opt ${p===u?"bg-indigo-100 text-indigo-900 font-bold":""}" 
           data-index="${p}" 
           data-id="${s.id}" 
           data-code="${s.code}" 
           data-name="${window.esc(s.name)}">
        <div>
          <strong class="font-mono text-indigo-700 mr-1">[${s.code}]</strong>
          <span class="font-semibold text-slate-800">${window.esc(s.name)}</span>
        </div>
        <span class="text-slate-500 font-mono text-[10px] ml-2">${window.fmt(s.cost_price)}</span>
      </div>
    `).join(""),y.classList.remove("hidden"),y.querySelectorAll(".cde-prod-opt").forEach(s=>{s.addEventListener("click",p=>{p.stopPropagation(),h(s)}),s.addEventListener("mouseenter",()=>{y.querySelectorAll(".cde-prod-opt").forEach(p=>p.classList.remove("bg-indigo-100","text-indigo-900","font-bold")),s.classList.add("bg-indigo-100","text-indigo-900","font-bold"),u=parseInt(s.dataset.index||"0")})})},h=c=>{const m=c.getAttribute("data-id")||"",s=c.getAttribute("data-code")||"",p=c.getAttribute("data-name")||"";if(S.value=`${s} — ${p}`,H&&(H.value=m),n&&(n.value=s),t&&(t.className="text-[9px] px-1.5 py-0.2 rounded font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200",t.textContent="✓ En Catálogo ERP"),m&&f.length&&r&&i&&o){const l=f.find(x=>x.id===m);if(l&&l.inventory_account_id){const x=o.find(E=>E.id===l.inventory_account_id);x&&(r.value=`${x.code} — ${x.name}`,i.value=x.code)}}y.classList.add("hidden"),u=-1};S.addEventListener("focus",d),S.addEventListener("input",()=>{u=-1,H&&(H.value=""),t&&(t.className="text-[9px] px-1.5 py-0.2 rounded font-semibold bg-amber-50 text-amber-700 border border-amber-200",t.textContent="★ Nuevo Producto"),d()}),S.addEventListener("keydown",c=>{const m=y.querySelectorAll(".cde-prod-opt");y.classList.contains("hidden")||!m.length||(c.key==="ArrowDown"?(c.preventDefault(),u=(u+1)%m.length,v(m)):c.key==="ArrowUp"?(c.preventDefault(),u=(u-1+m.length)%m.length,v(m)):c.key==="Enter"?(c.preventDefault(),u>=0&&m[u]?h(m[u]):m[0]&&h(m[0])):c.key==="Escape"&&(y.classList.add("hidden"),u=-1))});const v=c=>{c.forEach((m,s)=>{s===u?(m.classList.add("bg-indigo-100","text-indigo-900","font-bold"),m.scrollIntoView({block:"nearest"})):m.classList.remove("bg-indigo-100","text-indigo-900","font-bold")})};document.addEventListener("click",c=>{!S.contains(c.target)&&!y.contains(c.target)&&(y.classList.add("hidden"),u=-1)})}async function He(S,H,n,y){try{const f=await window.pb.list("homologation_rules",{filter:`rule_type="${S}" && key_value="${H}"`,perPage:1});f.items.length?await window.pb.update("homologation_rules",f.items[0].id,{account_code:n}):await window.pb.create("homologation_rules",{rule_type:S,key_value:H,account_code:n,description:y})}catch(f){console.warn("Aviso: no se pudo guardar regla de homologación:",f)}}async function la(S){var H,n;try{const[y,f,t,r,i,o,u,d,h,v,c,m,s,p,l]=await Promise.all([window.API.getSetting("cde_default_expense_account").catch(()=>"")||"519530",window.API.getSetting("cde_default_payable_account").catch(()=>"")||"220501",window.API.getSetting("cde_default_inventory_account").catch(()=>"")||"143501",window.API.getSetting("cde_iva_19_account").catch(()=>"")||"240810",window.API.getSetting("cde_iva_5_account").catch(()=>"")||"240805",window.API.getSetting("cde_other_taxes_account").catch(()=>"")||"240890",window.API.getSetting("cde_immediate_posting").catch(()=>"")==="true",window.pb.listAll("homologation_rules",{sort:"-id"}),window.API.getAccounts(!0),window.API.getSetting("radian_responsible_dni").catch(()=>""),window.API.getSetting("radian_responsible_first_name").catch(()=>""),window.API.getSetting("radian_responsible_last_name").catch(()=>""),window.API.getSetting("radian_responsible_job_title").catch(()=>""),window.API.getSetting("radian_responsible_department").catch(()=>""),window.API.getSetting("radian_responsible_email").catch(()=>"")]),x=`
      <div class="space-y-4 text-xs">
        <div class="flex border-b" style="border-color: #E2E8F0;">
          <button class="px-4 py-2 font-bold border-b-2" id="tab-cde-defaults" style="border-color: #7C3AED; color: #7C3AED;" onclick="window._cdeSwitchTab(0)">Cuentas por Defecto</button>
          <button class="px-4 py-2 font-bold border-b-2 border-transparent text-slate-500" id="tab-cde-rules" onclick="window._cdeSwitchTab(1)">Reglas Guardadas (${d.length})</button>
          <button class="px-4 py-2 font-bold border-b-2 border-transparent text-slate-500" id="tab-cde-responsible" onclick="window._cdeSwitchTab(2)">Responsable RADIAN</button>
        </div>

        <!-- Panel 1: Defaults -->
        <div id="panel-cde-defaults" class="space-y-3 pt-2">
          <p class="text-slate-500 mb-2">Define las cuentas PUC predeterminadas que se sugerirán o utilizarán automáticamente al procesar compras, inventarios y servicios.</p>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="form-group relative">
              <label class="block font-semibold mb-1">Cuenta de Gasto Predeterminada</label>
              <input type="text" id="cde-cfg-expense-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${y}">
              <input type="hidden" id="cde-cfg-expense-code" value="${y}">
              <div id="cde-cfg-expense-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
            </div>

            <div class="form-group relative">
              <label class="block font-semibold mb-1">Cuenta de Inventario Predeterminada</label>
              <input type="text" id="cde-cfg-inventory-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${t}">
              <input type="hidden" id="cde-cfg-inventory-code" value="${t}">
              <div id="cde-cfg-inventory-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
            </div>

            <div class="form-group relative">
              <label class="block font-semibold mb-1">Cuenta de Proveedores (CxP)</label>
              <input type="text" id="cde-cfg-payable-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${f}">
              <input type="hidden" id="cde-cfg-payable-code" value="${f}">
              <div id="cde-cfg-payable-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
            </div>
          </div>

          <div class="border-t pt-3 mt-3" style="border-color: #E2E8F0;">
            <span class="block font-bold text-slate-700 mb-2">Configuración de Cuentas de Impuestos por Tarifa:</span>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div class="form-group relative">
                <label class="block font-semibold mb-1">IVA del 19%</label>
                <input type="text" id="cde-cfg-iva19-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${r}">
                <input type="hidden" id="cde-cfg-iva19-code" value="${r}">
                <div id="cde-cfg-iva19-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
              </div>

              <div class="form-group relative">
                <label class="block font-semibold mb-1">IVA del 5%</label>
                <input type="text" id="cde-cfg-iva5-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${i}">
                <input type="hidden" id="cde-cfg-iva5-code" value="${i}">
                <div id="cde-cfg-iva5-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
              </div>

              <div class="form-group relative">
                <label class="block font-semibold mb-1">Otros Impuestos</label>
                <input type="text" id="cde-cfg-other-taxes-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${o}">
                <input type="hidden" id="cde-cfg-other-taxes-code" value="${o}">
                <div id="cde-cfg-other-taxes-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
              </div>
            </div>
          </div>

          <div class="border-t pt-3 mt-3 space-y-2" style="border-color: #E2E8F0;">
            <span class="block font-bold text-slate-700 mb-1">Aprobación y Contabilización Directa:</span>
            <label class="flex items-start gap-3 cursor-pointer select-none text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 hover:bg-slate-100 transition">
              <input type="checkbox" id="cde-cfg-immediate-posting" ${u?"checked":""} class="w-4 h-4 mt-0.5 accent-indigo-600">
              <div>
                <span class="font-bold text-slate-800 text-xs">Contabilización directa / Aprobación automática</span>
                <p class="text-[11px] text-slate-500 font-normal mt-0.5">Si está activado y el usuario tiene rol de Administrador o Contador, los comprobantes y movimientos de inventario se aprueban inmediatamente (estado Activo). Si está desactivado, se guardan en estado <strong>Borrador</strong> para su debida revisión y visto bueno contable.</p>
              </div>
            </label>
          </div>
        </div>

        <!-- Panel 2: Rules -->
        <div id="panel-cde-rules" class="hidden pt-2 space-y-2">
          <p class="text-slate-500 mb-2">Aquí puedes ver y eliminar las reglas de homologación que el sistema ha "aprendido" al asociar proveedores con cuentas contables o códigos SKU de producto.</p>
          <div class="max-h-64 overflow-y-auto border rounded-lg" style="border-color: #E2E8F0;">
            <table class="data-table w-full text-left" style="font-size: 11px;">
              <thead>
                <tr class="bg-slate-50">
                  <th class="p-2 border-b">Tipo / Clave</th>
                  <th class="p-2 border-b">Cuenta / SKU Asignado</th>
                  <th class="p-2 border-b text-center" style="width: 60px;">Acción</th>
                </tr>
              </thead>
              <tbody>
                ${d.length?d.map(w=>`
                  <tr class="hover:bg-slate-50" id="row-rule-${w.id}">
                    <td class="p-2 border-b font-semibold">
                      <span class="badge badge-blue text-[9px] uppercase mr-1">${w.rule_type}</span>
                      ${window.esc(w.key_value)} 
                      <span class="block text-slate-400 font-normal">${window.esc(w.description||"Regla homologada")}</span>
                    </td>
                    <td class="p-2 border-b font-mono font-bold">${window.esc(w.account_code)}</td>
                    <td class="p-2 border-b text-center">
                      <button class="p-1 text-red-500 hover:text-red-700 transition" onclick="window.deleteCdeRule('${w.id}')" title="Eliminar regla">
                        <i class="fas fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                `).join(""):`
                  <tr>
                    <td colspan="3" class="text-center py-6 text-slate-400">No hay reglas de homologación registradas aún.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Panel 3: Responsable RADIAN -->
        <div id="panel-cde-responsible" class="hidden pt-2 space-y-3">
          <div class="p-3 bg-violet-50 rounded-xl border border-violet-200 text-violet-950">
            <div class="font-bold mb-1 flex items-center gap-1.5"><i class="fas fa-user-shield text-violet-700"></i> Responsable Legal de Eventos RADIAN</div>
            <p class="text-[11px] text-slate-600">Persona natural autorizada por la empresa para certificar acuses de recibo y recibo de bienes ante la DIAN (Res. 000085 de 2022).</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Cédula de Ciudadanía (DNI) *</label>
              <input type="text" id="cde-cfg-resp-dni" class="form-input w-full text-xs" placeholder="Ej: 1130636393" value="${window.esc(v||"")}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Correo Electrónico</label>
              <input type="email" id="cde-cfg-resp-email" class="form-input w-full text-xs" placeholder="Ej: contacto@empresa.com" value="${window.esc(l||"")}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Nombres *</label>
              <input type="text" id="cde-cfg-resp-first-name" class="form-input w-full text-xs" placeholder="Ej: Julian" value="${window.esc(c||"")}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Apellidos *</label>
              <input type="text" id="cde-cfg-resp-last-name" class="form-input w-full text-xs" placeholder="Ej: Espinosa Arrubla" value="${window.esc(m||"")}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Cargo u Ocupación</label>
              <input type="text" id="cde-cfg-resp-job-title" class="form-input w-full text-xs" placeholder="Ej: Representante Legal / Contador" value="${window.esc(s||"Representante Legal / Contador")}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Área o Departamento</label>
              <input type="text" id="cde-cfg-resp-dept" class="form-input w-full text-xs" placeholder="Ej: Contabilidad / Dirección" value="${window.esc(p||"Contabilidad")}">
            </div>
          </div>

          <!-- Estado y Vinculación con DIAN API -->
          <div class="mt-4 pt-3 border-t border-violet-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-violet-50/70 p-3.5 rounded-xl border border-violet-200">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider text-violet-700 mb-0.5">Estado en Proveedor Tecnológico DIAN (DIAN API)</div>
              <div id="matias-sync-status-indicator" class="flex items-center gap-1.5 mt-1">
                <span class="badge bg-slate-100 text-slate-500 text-[11px]"><i class="fas fa-spinner fa-spin mr-1"></i>Consultando DIAN API...</span>
              </div>
            </div>
            <div>
              <button type="button" id="btn-sync-matias-person" class="btn btn-sm btn-outline border-violet-400 text-violet-700 hover:bg-violet-600 hover:text-white text-xs py-1.5 px-3 rounded-lg flex items-center gap-1.5 font-semibold transition active:scale-98">
                <i class="fas fa-cloud-arrow-up"></i>Vincular Firmante en DIAN API
              </button>
            </div>
          </div>
        </div>
      </div>
    `;window.openModal("Configuración del CDE",x,`
      <div class="flex gap-2">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary" id="btn-cde-save-settings"><i class="fas fa-floppy-disk mr-1"></i>Guardar Cambios</button>
      </div>
    `,!1),window._cdeSwitchTab=w=>{const R=document.getElementById("tab-cde-defaults"),D=document.getElementById("tab-cde-rules"),O=document.getElementById("panel-cde-defaults"),I=document.getElementById("panel-cde-rules"),F=document.getElementById("tab-cde-responsible"),L=document.getElementById("panel-cde-responsible"),g=[R,D,F],T=[O,I,L];g.forEach((a,P)=>{P===w?(a==null||a.classList.add("border-b-2"),a==null||a.classList.remove("border-transparent","text-slate-500"),a==null||a.setAttribute("style","border-color: #7C3AED; color: #7C3AED;")):(a==null||a.classList.remove("border-b-2"),a==null||a.classList.add("border-transparent","text-slate-500"),a==null||a.removeAttribute("style"))}),T.forEach((a,P)=>{P===w?a==null||a.classList.remove("hidden"):a==null||a.classList.add("hidden")})},window.deleteCdeRule=async w=>{var R;if(confirm("¿Estás seguro de eliminar esta regla de homologación contable? El sistema tendrá que volver a aprender la cuenta o SKU."))try{await window.pb.delete("homologation_rules",w),(R=document.getElementById(`row-rule-${w}`))==null||R.remove(),window.showToast("Regla eliminada correctamente","success")}catch(D){window.showToast(`Error al eliminar: ${D.message}`,"error")}},We(document.getElementById("cde-cfg-expense-search"),document.getElementById("cde-cfg-expense-code"),document.getElementById("cde-cfg-expense-results"),h),We(document.getElementById("cde-cfg-inventory-search"),document.getElementById("cde-cfg-inventory-code"),document.getElementById("cde-cfg-inventory-results"),h),We(document.getElementById("cde-cfg-payable-search"),document.getElementById("cde-cfg-payable-code"),document.getElementById("cde-cfg-payable-results"),h),We(document.getElementById("cde-cfg-iva19-search"),document.getElementById("cde-cfg-iva19-code"),document.getElementById("cde-cfg-iva19-results"),h),We(document.getElementById("cde-cfg-iva5-search"),document.getElementById("cde-cfg-iva5-code"),document.getElementById("cde-cfg-iva5-results"),h),We(document.getElementById("cde-cfg-other-taxes-search"),document.getElementById("cde-cfg-other-taxes-code"),document.getElementById("cde-cfg-other-taxes-results"),h);const A=async()=>{var R,D;const w=document.getElementById("matias-sync-status-indicator");if(w)try{const O=((R=window.pb)==null?void 0:R.baseUrl)||window.PB_URL||window.location.origin,I=((D=window.pb)==null?void 0:D.authToken)||"",L=await(await fetch(`${O}/api/radian/reception-person-status`,{headers:I?{Authorization:`Bearer ${I}`}:{}})).json();if(L.success&&L.linked&&L.default_person){const g=L.default_person;w.innerHTML=`
            <span class="badge bg-emerald-100 text-emerald-800 text-[11px] font-semibold border border-emerald-300 flex items-center gap-1">
              <i class="fas fa-circle-check text-emerald-600"></i>Vinculado como Firmante Principal: <strong>${window.esc(g.first_name)} ${window.esc(g.last_name)}</strong> (CC: ${window.esc(g.dni)})
            </span>
          `}else w.innerHTML=`
            <span class="badge bg-amber-100 text-amber-800 text-[11px] font-semibold border border-amber-300 flex items-center gap-1">
              <i class="fas fa-triangle-exclamation text-amber-600"></i>Sin vincular en DIAN API. Presione el botón lateral para sincronizar.
            </span>
          `}catch{w.innerHTML=`
          <span class="badge bg-slate-100 text-slate-500 text-[11px]">No se pudo verificar el estado con DIAN API</span>
        `}};A(),(H=document.getElementById("btn-sync-matias-person"))==null||H.addEventListener("click",async()=>{var T,a,P,te,N,K,j,ee;const w=document.getElementById("btn-sync-matias-person"),R=(T=document.getElementById("cde-cfg-resp-dni"))==null?void 0:T.value.trim(),D=(a=document.getElementById("cde-cfg-resp-first-name"))==null?void 0:a.value.trim(),O=(P=document.getElementById("cde-cfg-resp-last-name"))==null?void 0:P.value.trim(),I=(te=document.getElementById("cde-cfg-resp-email"))==null?void 0:te.value.trim(),F=(N=document.getElementById("cde-cfg-resp-job-title"))==null?void 0:N.value.trim(),L=(K=document.getElementById("cde-cfg-resp-dept"))==null?void 0:K.value.trim();if(!R||!D)return window.showToast("Cédula y Nombres del responsable son obligatorios para vincular.","error");const g=w.innerHTML;w.disabled=!0,w.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Vinculando en DIAN API...';try{await Promise.all([window.API.setSetting("radian_responsible_dni",R),window.API.setSetting("radian_responsible_first_name",D),window.API.setSetting("radian_responsible_last_name",O),window.API.setSetting("radian_responsible_email",I),window.API.setSetting("radian_responsible_job_title",F),window.API.setSetting("radian_responsible_department",L)]);const C=((j=window.pb)==null?void 0:j.baseUrl)||window.PB_URL||window.location.origin,$=((ee=window.pb)==null?void 0:ee.authToken)||"",ae=await fetch(`${C}/api/radian/sync-reception-person`,{method:"POST",headers:{"Content-Type":"application/json",...$?{Authorization:`Bearer ${$}`}:{}},body:JSON.stringify({dni:R,first_name:D,last_name:O,email:I,job_title:F,department:L})}),J=await ae.json();if(!ae.ok||!J.success)throw new Error(J.error||"Error al vincular persona en DIAN API");window.showToast(J.message||"Firmante vinculado exitosamente en DIAN API.","success"),await A()}catch(C){window.showToast(`Error al sincronizar firmante: ${C.message}`,"error")}finally{w.disabled=!1,w.innerHTML=g}}),(n=document.getElementById("btn-cde-save-settings"))==null||n.addEventListener("click",async()=>{var K,j,ee,C,$,ae,J;const w=document.getElementById("cde-cfg-expense-search"),R=document.getElementById("cde-cfg-inventory-search"),D=document.getElementById("cde-cfg-payable-search"),O=document.getElementById("cde-cfg-iva19-search"),I=document.getElementById("cde-cfg-iva5-search"),F=document.getElementById("cde-cfg-other-taxes-search"),L=w.value.split("—")[0].trim(),g=R.value.split("—")[0].trim(),T=D.value.split("—")[0].trim(),a=O.value.split("—")[0].trim(),P=I.value.split("—")[0].trim(),te=F.value.split("—")[0].trim(),N=(K=document.getElementById("cde-cfg-immediate-posting"))!=null&&K.checked?"true":"false";if(!L||!g||!T||!a||!P||!te)return window.showToast("Todas las cuentas PUC de configuración son obligatorias.","error");try{await Promise.all([window.API.setSetting("cde_default_expense_account",L),window.API.setSetting("cde_default_inventory_account",g),window.API.setSetting("cde_default_payable_account",T),window.API.setSetting("cde_iva_19_account",a),window.API.setSetting("cde_iva_5_account",P),window.API.setSetting("cde_other_taxes_account",te),window.API.setSetting("cde_immediate_posting",N),window.API.setSetting("radian_responsible_dni",((j=document.getElementById("cde-cfg-resp-dni"))==null?void 0:j.value.trim())||""),window.API.setSetting("radian_responsible_first_name",((ee=document.getElementById("cde-cfg-resp-first-name"))==null?void 0:ee.value.trim())||""),window.API.setSetting("radian_responsible_last_name",((C=document.getElementById("cde-cfg-resp-last-name"))==null?void 0:C.value.trim())||""),window.API.setSetting("radian_responsible_job_title",(($=document.getElementById("cde-cfg-resp-job-title"))==null?void 0:$.value.trim())||""),window.API.setSetting("radian_responsible_department",((ae=document.getElementById("cde-cfg-resp-dept"))==null?void 0:ae.value.trim())||""),window.API.setSetting("radian_responsible_email",((J=document.getElementById("cde-cfg-resp-email"))==null?void 0:J.value.trim())||"")]),window.showToast("Configuración del CDE guardada con éxito","success"),window.closeModal(),Le(S)}catch(Z){window.showToast(`Error al guardar configuración: ${Z.message}`,"error")}})}catch(y){window.showToast(`Error al cargar configuración: ${y.message}`,"error")}}async function Da(S,H){var f;const n=(((f=window.pb.currentUser)==null?void 0:f.role)||"").toLowerCase();if(!(window.can?window.can("canApprove"):["superadmin","administrador","admin","contador"].includes(n)))return window.showToast("Solo el contador o administrador pueden aprobar transacciones contables.","error");try{const t=await window.API.approveTx(H),r=await window.pb.listAll("inventory_movements",{filter:`tx_id = "${H}" && status = "draft"`}).catch(()=>[]);for(const i of r)try{await window.API.applyInventoryMovement(i.id)}catch(o){console.warn("Advertencia al aplicar movimiento de inventario al aprobar:",o)}window.showToast(`Transacción ${t.number||""} aprobada exitosamente y contabilizada en libros.`,"success"),Le()}catch(t){window.showToast(`Error al aprobar transacción: ${t.message}`,"error")}}async function Ra(S){var y;const H=(((y=window.pb.currentUser)==null?void 0:y.role)||"").toLowerCase();if(!["superadmin","administrador","admin","contador"].includes(H))return window.showToast("Solo los usuarios administradores o contadores pueden reversar contabilizaciones.","error");if(confirm("¿Estás seguro de reversar la contabilización de este documento? Esto eliminará la transacción contable del PUC y revertirá/eliminará cualquier movimiento de inventario asociado."))try{const f=await window.pb.get("electronic_documents",S);if(!f.transaction_id)return window.showToast("El documento no tiene una transacción asociada.","warning");const t=await window.pb.listAll("inventory_movements",{filter:`tx_id = "${f.transaction_id}"`});for(const r of t)try{r.status==="applied"&&await window.API.voidInventoryMovement(r.id,"Reversión automática de CDE"),await window.pb.delete("inventory_movements",r.id)}catch(i){console.warn("Advertencia al anular movimiento de inventario:",i)}await window.pb.delete("transactions",f.transaction_id),await window.pb.update("electronic_documents",f.id,{status:"pendiente",processed:!1,transaction_id:""}),window.showToast("Contabilización reversada correctamente.","success"),Le()}catch(f){window.showToast(`Error al reversar: ${f.message}`,"error")}}async function ua(){var H,n;const S=document.getElementById("btn-sync-imap");S&&(S.disabled=!0,S.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Sincronizando buzón...'),window.showToast("Conectando al servidor IMAP y analizando facturas XML adjuntas...","info");try{const y=await window.pb.send("/api/radian/sync-email",{method:"POST"});if(!y||!y.success)throw new Error((y==null?void 0:y.error)||"Error al sincronizar buzón IMAP.");window.showToast(y.message||`Buzón sincronizado. Nuevas: ${y.importedCount}, Existentes: ${y.existingCount}`,"success"),Le()}catch(y){const f=((H=y==null?void 0:y.data)==null?void 0:H.error)||((n=y==null?void 0:y.data)==null?void 0:n.message)||(y==null?void 0:y.message)||"Error desconocido";window.showToast(`Error IMAP: ${f}`,"error")}finally{S&&(S.disabled=!1,S.innerHTML='<i class="fas fa-inbox mr-1.5"></i>Sincronizar Correo')}}function pa(){window.openModal("Importación Masiva de Facturas desde Excel DIAN",`
    <div class="space-y-4 text-xs">
      <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 leading-relaxed">
        <i class="fas fa-info-circle mr-1.5 text-blue-600"></i>
        Descargue el archivo Excel de <strong>Documentos Recibidos</strong> desde el portal <strong>DIAN Muisca</strong> (Menú Facturación Electrónica -> Documentos Recibidos -> Descargar Excel). Al procesarlo, el sistema validará los CUFEs y los incorporará al buzón tributario oficial.
      </div>
      <div id="excel-drop-zone" class="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center cursor-pointer hover:bg-slate-50 transition">
        <i class="fas fa-file-excel text-4xl text-emerald-600 mb-2"></i>
        <p class="font-bold text-slate-700">Arrastre su archivo Excel (.xlsx / .xls) aquí</p>
        <p class="text-slate-400 text-[11px] mt-1">O haga clic para seleccionarlo desde su equipo</p>
        <input type="file" id="excel-file-input" accept=".xlsx,.xls" class="hidden">
      </div>
      <div id="excel-file-name" class="hidden text-xs text-emerald-700 font-semibold p-2 bg-emerald-50 rounded-lg border border-emerald-200"></div>
    </div>
  `,`
    <div class="flex gap-2">
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-submit-excel-import" disabled>
        <i class="fas fa-upload mr-1"></i>Procesar Excel DIAN
      </button>
    </div>
  `,!1);let n=null;const y=document.getElementById("excel-drop-zone"),f=document.getElementById("excel-file-input"),t=document.getElementById("excel-file-name"),r=document.getElementById("btn-submit-excel-import"),i=o=>{if(!o.name.endsWith(".xlsx")&&!o.name.endsWith(".xls"))return window.showToast("Seleccione un archivo Excel válido (.xlsx o .xls)","warning");n=o,t&&(t.textContent=`Archivo seleccionado: ${o.name} (${Math.round(o.size/1024)} KB)`,t.classList.remove("hidden")),r&&(r.disabled=!1)};y==null||y.addEventListener("click",()=>f==null?void 0:f.click()),f==null||f.addEventListener("change",o=>{var u;(u=o.target.files)!=null&&u[0]&&i(o.target.files[0])}),y==null||y.addEventListener("dragover",o=>{o.preventDefault(),y.style.borderColor="#10B981"}),y==null||y.addEventListener("dragleave",()=>{y.style.borderColor="#CBD5E1"}),y==null||y.addEventListener("drop",o=>{var u,d;o.preventDefault(),y.style.borderColor="#CBD5E1",(d=(u=o.dataTransfer)==null?void 0:u.files)!=null&&d[0]&&i(o.dataTransfer.files[0])}),r==null||r.addEventListener("click",async()=>{if(n){r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Transmitiendo a la DIAN...';try{const o=new FileReader;o.onload=async()=>{var u;try{const d=o.result.split(",")[1],h=window.PB_URL||((u=window.pb)==null?void 0:u.baseUrl)||"",v=await fetch(`${h}/api/radian/import-excel`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({document_base64:d})}),c=await v.json();if(!v.ok||!c.success)throw new Error(c.error||"Error procesando el archivo Excel.");window.closeModal(),window.showToast(c.message||"Excel procesado con éxito.","success"),Le()}catch(d){r.disabled=!1,r.innerHTML='<i class="fas fa-upload mr-1"></i>Procesar Excel DIAN',window.showToast(`Error: ${d.message}`,"error")}},o.readAsDataURL(n)}catch(o){r.disabled=!1,r.innerHTML='<i class="fas fa-upload mr-1"></i>Procesar Excel DIAN',window.showToast(`Error de lectura: ${o.message}`,"error")}}})}function fa(){var n;window.openModal("Importar Factura por CUFE",`
    <div class="space-y-4 text-xs">
      <p class="text-slate-500">Ingrese el CUFE (Código Único de Factura Electrónica) o TrackID del documento para solicitar su consulta y vinculación ante la DIAN.</p>
      <div>
        <label class="block font-bold mb-1 text-slate-700">CUFE / TrackID *</label>
        <textarea id="cufe-import-input" class="form-input w-full font-mono text-xs h-24" placeholder="Pegue aquí el CUFE alfanumérico (ej: ad20e8c21f359c96...)"></textarea>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block font-bold mb-1 text-slate-700">Número de Factura (Opcional)</label>
          <input type="text" id="cufe-import-num" class="form-input w-full text-xs" placeholder="Ej: SETP123">
        </div>
        <div>
          <label class="block font-bold mb-1 text-slate-700">Nombre del Emisor (Opcional)</label>
          <input type="text" id="cufe-import-name" class="form-input w-full text-xs" placeholder="Ej: PROVEEDOR S.A.S.">
        </div>
      </div>
    </div>
  `,`
    <div class="flex gap-2">
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-submit-cufe-import">
        <i class="fas fa-check mr-1"></i>Importar a Buzón
      </button>
    </div>
  `,!1),(n=document.getElementById("btn-submit-cufe-import"))==null||n.addEventListener("click",async()=>{var i,o,u,d;const y=(i=document.getElementById("cufe-import-input"))==null?void 0:i.value.trim(),f=(o=document.getElementById("cufe-import-num"))==null?void 0:o.value.trim(),t=(u=document.getElementById("cufe-import-name"))==null?void 0:u.value.trim();if(!y)return window.showToast("Debe ingresar un CUFE válido.","warning");const r=document.getElementById("btn-submit-cufe-import");r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Consultando...';try{const h=window.PB_URL||((d=window.pb)==null?void 0:d.baseUrl)||"",v=await fetch(`${h}/api/radian/import-cufe`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cufe:y,number:f,supplier_name:t})}),c=await v.json();if(!v.ok||!c.success)throw new Error(c.error||"No se pudo importar el documento.");window.closeModal(),window.showToast(c.message||"Factura importada correctamente.","success"),Le()}catch(h){r.disabled=!1,r.innerHTML='<i class="fas fa-check mr-1"></i>Importar a Buzón',window.showToast(`Error: ${h.message}`,"error")}})}function Pa(){var c;const S=new Date,H=S.getFullYear(),n=String(S.getMonth()+1).padStart(2,"0"),y=String(S.getDate()).padStart(2,"0"),f=`${H}-${n}-01`,t=`${H}-${n}-${y}`,r=new Date(H,S.getMonth()-1,1),i=new Date(H,S.getMonth(),0),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-01`,u=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,d=`
    <div class="space-y-4 text-xs" id="dian-token-modal-content">
      <!-- Explicativo Normativo y Operativo -->
      <div class="p-3.5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl flex items-start gap-3">
        <div class="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
          <i class="fas fa-key text-sm"></i>
        </div>
        <div class="leading-relaxed text-slate-700">
          <div class="font-bold text-blue-950 text-xs mb-0.5">Autenticación Segura mediante Token Único DIAN</div>
          Pegue el enlace oficial o código Token enviado al correo del Representante Legal tras solicitar el ingreso en 
          <strong class="text-blue-700">catalogo-vpfe.dian.gov.co</strong>. GRAVY establecerá la sesión autenticada y conciliará los documentos oficiales directamente en su buzón tributario.
        </div>
      </div>

      <!-- Campo de Entrada del Token -->
      <div class="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
        <div class="flex items-center justify-between">
          <label class="block font-bold text-slate-800 text-xs">
            <i class="fas fa-link text-indigo-500 mr-1"></i>Enlace de Acceso / Token DIAN *
          </label>
          <button type="button" id="btn-paste-dian-token" class="text-[11px] text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 transition">
            <i class="fas fa-paste"></i>Pegar del Portapapeles
          </button>
        </div>
        <textarea id="dian-token-input" rows="3" 
          class="form-input w-full font-mono text-xs p-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" 
          placeholder="Pegue aquí el enlace completo recibido (ej: https://catalogo-vpfe.dian.gov.co/User/AuthToken?token=... o el GUID)"></textarea>
        <p class="text-[11px] text-slate-400">
          <i class="fas fa-clock mr-1"></i>Vigencia DIAN: Recuerde que el token vence a los 60 minutos o tras ser consumido en otra ventana.
        </p>
      </div>

      <!-- Selector de Tipo de Documentos y Fechas -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <!-- Grupo de Documentos -->
        <div class="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
          <label class="block font-bold text-slate-800 text-xs">
            <i class="fas fa-folder-tree text-amber-500 mr-1"></i>Grupo de Documentos
          </label>
          <div class="space-y-1.5 pt-1">
            <label class="flex items-center gap-2 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50 transition">
              <input type="radio" name="dian-doc-group" value="received" checked class="text-blue-600 focus:ring-blue-500">
              <span class="font-medium text-slate-700">Documentos Recibidos (Compras)</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50 transition">
              <input type="radio" name="dian-doc-group" value="sent" class="text-blue-600 focus:ring-blue-500">
              <span class="font-medium text-slate-700">Documentos Emitidos (Ventas)</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50 transition">
              <input type="radio" name="dian-doc-group" value="all" class="text-blue-600 focus:ring-blue-500">
              <span class="font-medium text-slate-700">Todos (Conciliación Global)</span>
            </label>
          </div>
        </div>

        <!-- Rango de Fechas con Presets -->
        <div class="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
          <label class="block font-bold text-slate-800 text-xs">
            <i class="fas fa-calendar-day text-blue-500 mr-1"></i>Rango de Fechas
          </label>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <span class="text-[10px] text-slate-400 font-semibold block mb-0.5">Desde</span>
              <input type="date" id="dian-sync-from" class="form-input w-full text-xs" value="${f}">
            </div>
            <div>
              <span class="text-[10px] text-slate-400 font-semibold block mb-0.5">Hasta</span>
              <input type="date" id="dian-sync-to" class="form-input w-full text-xs" value="${t}">
            </div>
          </div>
          <div class="flex gap-1.5 pt-1">
            <button type="button" class="btn-preset-date text-[10px] px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded-md text-slate-700 font-medium transition" 
              data-from="${f}" data-to="${t}">Mes Actual</button>
            <button type="button" class="btn-preset-date text-[10px] px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded-md text-slate-700 font-medium transition" 
              data-from="${o}" data-to="${u}">Mes Anterior</button>
          </div>
        </div>
      </div>

      <!-- Opciones Avanzadas -->
      <div class="flex items-center justify-between px-1">
        <label class="flex items-center gap-2 cursor-pointer text-[11px] text-slate-600 font-medium">
          <input type="checkbox" id="dian-dry-run-check" class="rounded text-blue-600 focus:ring-blue-500">
          <span>Solo previsualizar conciliación (Sin alterar registros de la base)</span>
        </label>
      </div>

      <!-- Contenedor Dinámico de Progreso / Resultados -->
      <div id="dian-sync-progress-area" class="hidden"></div>
    </div>
  `;window.openModal("Sincronización Oficial DIAN vía Token de Acceso",d,`
    <div class="flex items-center justify-between w-full" id="dian-token-modal-footer">
      <div class="text-[11px] text-slate-400 flex items-center gap-1.5">
        <i class="fas fa-shield-halved text-emerald-600"></i>Cifrado TLS 1.3 directo con DIAN
      </div>
      <div class="flex gap-2">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary" id="btn-submit-dian-sync" style="background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);">
          <i class="fas fa-cloud-arrow-down mr-1.5"></i>Iniciar Descarga y Conciliación
        </button>
      </div>
    </div>
  `,!1),(c=document.getElementById("btn-paste-dian-token"))==null||c.addEventListener("click",async()=>{try{const m=await navigator.clipboard.readText(),s=document.getElementById("dian-token-input");s&&m&&(s.value=m.trim(),window.showToast("Enlace pegado desde el portapapeles.","info"))}catch{window.showToast("Haga clic derecho o Ctrl+V para pegar el enlace.","info")}}),document.querySelectorAll(".btn-preset-date").forEach(m=>{m.addEventListener("click",()=>{const s=document.getElementById("dian-sync-from"),p=document.getElementById("dian-sync-to");s&&m.dataset.from&&(s.value=m.dataset.from),p&&m.dataset.to&&(p.value=m.dataset.to)})});const v=document.getElementById("btn-submit-dian-sync");v==null||v.addEventListener("click",async()=>{var w,R,D,O,I,F,L;const m=(w=document.getElementById("dian-token-input"))==null?void 0:w.value.trim();if(!m)return window.showToast("Por favor ingrese el enlace o código Token de la DIAN.","warning");const s=((R=document.querySelector('input[name="dian-doc-group"]:checked'))==null?void 0:R.value)||"received",p=(D=document.getElementById("dian-sync-from"))==null?void 0:D.value,l=(O=document.getElementById("dian-sync-to"))==null?void 0:O.value,x=(I=document.getElementById("dian-dry-run-check"))==null?void 0:I.checked,E=document.getElementById("dian-sync-progress-area");E&&(E.classList.remove("hidden"),E.innerHTML=`
        <div class="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
          <div class="flex items-center justify-between text-xs font-bold text-slate-700">
            <span id="dian-sync-status-msg"><i class="fas fa-spinner fa-spin mr-2 text-blue-600"></i>Estableciendo conexión segura con DIAN...</span>
            <span class="text-blue-600" id="dian-sync-step-badge">Fase 1/4</span>
          </div>
          <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div id="dian-sync-progress-bar" class="bg-blue-600 h-full w-1/4 transition-all duration-500"></div>
          </div>
          <div class="grid grid-cols-4 gap-2 text-[10px] text-slate-400 font-medium text-center pt-1">
            <div class="text-blue-600 font-bold" id="step-lbl-1"><i class="fas fa-circle-check mr-1"></i>1. Token</div>
            <div id="step-lbl-2">2. Sesión ASP</div>
            <div id="step-lbl-3">3. Listados</div>
            <div id="step-lbl-4">4. Conciliar</div>
          </div>
        </div>
      `),v.disabled=!0,v.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Procesando...';const A=(g,T,a)=>{var K;const P=document.getElementById("dian-sync-status-msg"),te=document.getElementById("dian-sync-step-badge"),N=document.getElementById("dian-sync-progress-bar");P&&(P.innerHTML=`<i class="fas fa-spinner fa-spin mr-2 text-blue-600"></i>${T}`),te&&(te.textContent=`Fase ${g}/4`),N&&(N.style.width=a);for(let j=1;j<=4;j++){const ee=document.getElementById(`step-lbl-${j}`);ee&&(j<g?(ee.className="text-emerald-600 font-bold",ee.innerHTML=`<i class="fas fa-circle-check mr-1"></i>${(K=ee.textContent)==null?void 0:K.replace(/^[0-9]\.\s*/,"")}`):j===g?ee.className="text-blue-600 font-bold":ee.className="text-slate-400")}};setTimeout(()=>A(2,"Validando cookies y sesión segura en catalogo-vpfe...","50%"),800),setTimeout(()=>A(3,"Extrayendo reportes oficiales de documentos...","75%"),1800);try{const g=window.PB_URL||((F=window.pb)==null?void 0:F.baseUrl)||"",T=await fetch(`${g}/api/dian/sync-by-token`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token_url:m,document_group:s,date_from:p,date_to:l,dry_run:x})}),a=await T.json();if(A(4,"Finalizando conciliación en base de datos local...","100%"),!T.ok||!a.success)throw new Error(a.error||"La DIAN no autorizó la sesión o el token es inválido.");const P=a.summary||{},te=a.reconciliation||[],N=P.totalEvaluated||0,K=P.created||0,j=P.updated||0,ee=document.getElementById("dian-token-modal-content");ee&&(ee.innerHTML=`
          <div class="space-y-4 text-xs animate-fadeIn">
            <!-- Header Éxito -->
            <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3.5">
              <div class="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 text-lg shadow-sm">
                <i class="fas fa-circle-check"></i>
              </div>
              <div>
                <h4 class="font-bold text-emerald-950 text-sm">Sincronización Oficial DIAN Finalizada</h4>
                <p class="text-emerald-800 text-xs mt-0.5">${a.message||"La consulta tributaria concluyó exitosamente."}</p>
              </div>
            </div>

            <!-- KPIs de Conciliación -->
            <div class="grid grid-cols-3 gap-3">
              <div class="p-3 bg-white rounded-xl border border-slate-200 text-center">
                <div class="text-[11px] text-slate-400 font-semibold uppercase">Documentos DIAN</div>
                <div class="text-xl font-bold text-slate-800 mt-0.5">${N}</div>
              </div>
              <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-center">
                <div class="text-[11px] text-emerald-700 font-semibold uppercase">Nuevos en ERP</div>
                <div class="text-xl font-bold text-emerald-700 mt-0.5">+${K}</div>
              </div>
              <div class="p-3 bg-blue-50 rounded-xl border border-blue-200 text-center">
                <div class="text-[11px] text-blue-700 font-semibold uppercase">Verificados/Al Día</div>
                <div class="text-xl font-bold text-blue-700 mt-0.5">${j}</div>
              </div>
            </div>

            <!-- Tabla de Documentos Conciliados -->
            <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div class="p-2.5 bg-slate-50 border-b border-slate-200 font-bold text-slate-700 text-xs flex justify-between items-center">
                <span><i class="fas fa-list-check mr-1.5 text-blue-600"></i>Detalle de Documentos Conciliados</span>
                <span class="text-[10px] text-slate-400 font-normal">Período: ${P.dateFrom} al ${P.dateTo}</span>
              </div>
              <div class="max-h-56 overflow-y-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-slate-50 text-slate-500 font-semibold text-[11px] border-b border-slate-200 sticky top-0">
                    <tr>
                      <th class="p-2">Número</th>
                      <th class="p-2">Emisor</th>
                      <th class="p-2 text-right">Total</th>
                      <th class="p-2 text-center">Resultado</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${te.length>0?te.map($=>`
                      <tr class="hover:bg-slate-50">
                        <td class="p-2 font-mono font-bold text-slate-800">${window.esc($.number||"RECIBIDA")}</td>
                        <td class="p-2 text-slate-600 truncate max-w-44">${window.esc($.emitter||"PROVEEDOR")}</td>
                        <td class="p-2 text-right font-semibold text-slate-800">$${Number($.total||0).toLocaleString("es-CO")}</td>
                        <td class="p-2 text-center">
                          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${$.action==="created"?"bg-emerald-100 text-emerald-800":"bg-blue-100 text-blue-800"}">
                            ${$.action==="created"?'<i class="fas fa-plus mr-1"></i>Incorporado':'<i class="fas fa-check mr-1"></i>Conciliado'}
                          </span>
                        </td>
                      </tr>
                    `).join(""):`
                      <tr>
                        <td colspan="4" class="p-6 text-center text-slate-400">
                          <i class="fas fa-inbox text-2xl mb-1 block"></i>
                          No se encontraron documentos adicionales en el período seleccionado.
                        </td>
                      </tr>
                    `}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `);const C=document.getElementById("dian-token-modal-footer");C&&(C.innerHTML=`
          <div class="text-[11px] text-emerald-600 font-semibold flex items-center gap-1.5">
            <i class="fas fa-circle-check"></i>Buzón sincronizado en el Centro de Documentos
          </div>
          <div>
            <button class="btn btn-primary" id="btn-close-and-refresh-cde" style="background: linear-gradient(135deg, #059669 0%, #047857 100%);">
              <i class="fas fa-check mr-1.5"></i>Aceptar y Ver en Buzón
            </button>
          </div>
        `,(L=document.getElementById("btn-close-and-refresh-cde"))==null||L.addEventListener("click",()=>{window.closeModal(),Le()})),window.showToast("Sincronización completada exitosamente.","success")}catch(g){E&&E.classList.add("hidden"),v.disabled=!1,v.innerHTML='<i class="fas fa-cloud-arrow-down mr-1.5"></i>Iniciar Descarga y Conciliación',window.showToast(g.message,"error",8e3)}})}async function ma(){var p,l,x;const S=new Date,H=S.getFullYear(),n=String(S.getMonth()+1).padStart(2,"0"),y=String(S.getDate()).padStart(2,"0"),f=`${H}-${n}-${y}`,t=new Date(Date.now()-90*24*60*60*1e3),r=t.getFullYear(),i=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0"),u=`${r}-${i}-${o}`;let d=null,h="all";const v=`
    <div class="space-y-4 text-xs font-sans max-h-[82vh] flex flex-col" id="dian-audit-container">
      <!-- Toolbar Superior: Fechas y Botones de Acción -->
      <div class="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div class="flex flex-wrap items-center gap-2">
          <label class="font-bold text-slate-700 text-xs">Período de Cruce:</label>
          <div class="flex items-center gap-1.5">
            <input type="date" id="audit-date-from" value="${u}" class="form-input text-xs py-1 px-2 rounded-lg border-slate-300">
            <span class="text-slate-400 font-semibold">a</span>
            <input type="date" id="audit-date-to" value="${f}" class="form-input text-xs py-1 px-2 rounded-lg border-slate-300">
          </div>
          <button class="btn btn-primary btn-sm py-1 px-3 text-xs" id="btn-run-audit-query">
            <i class="fas fa-arrows-rotate mr-1"></i>Cruzar Ahora
          </button>
        </div>

        <div class="flex items-center gap-2">
          <button class="btn btn-outline btn-sm py-1 px-2.5 text-xs text-emerald-700 border-emerald-300 hover:bg-emerald-50" id="btn-export-audit-excel" title="Exportar papel de trabajo de auditoría a Excel">
            <i class="fas fa-file-excel mr-1 text-emerald-600"></i>Excel (.xlsx)
          </button>
          <button class="btn btn-outline btn-sm py-1 px-2.5 text-xs text-blue-700 border-blue-300 hover:bg-blue-50" id="btn-trigger-xml-sync" title="Encolar y descargar XMLs oficiales vía DIAN API">
            <i class="fas fa-cloud-arrow-down mr-1 text-blue-600"></i>Descargar XMLs
          </button>
        </div>
      </div>

      <!-- Tarjetas KPI -->
      <div class="grid grid-cols-2 md:grid-cols-6 gap-2 shrink-0" id="audit-kpi-cards">
        <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-center">
          <div class="text-[10px] text-slate-500 font-semibold uppercase">Total DIAN</div>
          <div class="text-sm font-bold text-slate-800 mt-0.5" id="kpi-total-dian">$0</div>
          <div class="text-[10px] text-slate-400" id="kpi-count-dian">0 documentos</div>
        </div>
        <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-center">
          <div class="text-[10px] text-slate-500 font-semibold uppercase">Total ERP</div>
          <div class="text-sm font-bold text-slate-800 mt-0.5" id="kpi-total-erp">$0</div>
          <div class="text-[10px] text-slate-400" id="kpi-count-erp">Causado en libros</div>
        </div>
        <div class="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
          <div class="text-[10px] text-emerald-700 font-semibold uppercase">Conciliados 100%</div>
          <div class="text-sm font-bold text-emerald-700 mt-0.5" id="kpi-conciliados">0</div>
          <div class="text-[10px] text-emerald-600">Pleno soporte</div>
        </div>
        <div class="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-center">
          <div class="text-[10px] text-amber-700 font-semibold uppercase">Manuales por Unificar</div>
          <div class="text-sm font-bold text-amber-700 mt-0.5" id="kpi-manual-match">0</div>
          <div class="text-[10px] text-amber-600">Evita duplicado</div>
        </div>
        <div class="p-2.5 bg-blue-50 border border-blue-200 rounded-xl text-center">
          <div class="text-[10px] text-blue-700 font-semibold uppercase">Pendientes en ERP</div>
          <div class="text-sm font-bold text-blue-700 mt-0.5" id="kpi-pending">0</div>
          <div class="text-[10px] text-blue-600">Por contabilizar</div>
        </div>
        <div class="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-center">
          <div class="text-[10px] text-rose-700 font-semibold uppercase">Riesgo Fiscal</div>
          <div class="text-sm font-bold text-rose-700 mt-0.5" id="kpi-riesgo">0</div>
          <div class="text-[10px] text-rose-600">Solo en ERP</div>
        </div>
      </div>

      <!-- Pestañas de Filtro Rápido -->
      <div class="flex items-center gap-1 border-b border-slate-200 pb-1 text-xs shrink-0 overflow-x-auto" id="audit-filter-tabs">
        <button class="px-3 py-1 font-bold text-blue-600 border-b-2 border-blue-600 audit-tab-btn" data-filter="all">
          Todos (<span id="tab-count-all">0</span>)
        </button>
        <button class="px-3 py-1 font-semibold text-slate-500 hover:text-slate-700 audit-tab-btn" data-filter="manual">
          <i class="fas fa-link text-amber-500 mr-1"></i>Manuales por Unificar (<span id="tab-count-manual">0</span>)
        </button>
        <button class="px-3 py-1 font-semibold text-slate-500 hover:text-slate-700 audit-tab-btn" data-filter="pending">
          <i class="fas fa-clock text-blue-500 mr-1"></i>Pendientes Contabilizar (<span id="tab-count-pending">0</span>)
        </button>
        <button class="px-3 py-1 font-semibold text-slate-500 hover:text-slate-700 audit-tab-btn" data-filter="conciliated">
          <i class="fas fa-circle-check text-emerald-500 mr-1"></i>Conciliados 100% (<span id="tab-count-conciliated">0</span>)
        </button>
        <button class="px-3 py-1 font-semibold text-slate-500 hover:text-slate-700 audit-tab-btn" data-filter="risk">
          <i class="fas fa-triangle-exclamation text-rose-500 mr-1"></i>Riesgo Fiscal (<span id="tab-count-risk">0</span>)
        </button>
      </div>

      <!-- Tabla de Cruce Fila a Fila con Scroll -->
      <div class="flex-1 overflow-y-auto border border-slate-200 rounded-xl bg-white min-h-[300px]">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
            <tr>
              <th class="p-2.5">Estado Cruce</th>
              <th class="p-2.5">Fecha</th>
              <th class="p-2.5">Folio / Número</th>
              <th class="p-2.5">Proveedor / Tercero</th>
              <th class="p-2.5 text-right">Total DIAN</th>
              <th class="p-2.5 text-right">Total ERP</th>
              <th class="p-2.5 text-center">XML</th>
              <th class="p-2.5 text-center">Acción</th>
            </tr>
          </thead>
          <tbody id="audit-table-body" class="divide-y divide-slate-100">
            <tr>
              <td colspan="8" class="p-8 text-center text-slate-400">
                <i class="fas fa-arrows-rotate fa-spin text-2xl mb-2 block"></i>
                Ejecutando cruce tributario inteligente...
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;window.openModal("Auditoría & Cruce Fiscal DIAN vs GRAVY",v,`
    <div class="flex items-center justify-between w-full text-xs">
      <div class="text-slate-500 flex items-center gap-1.5">
        <i class="fas fa-shield-halved text-blue-600"></i> Auditoría fiscal en tiempo real conforme a la Resolución 000085 de 2022 y Art. 771-2 E.T.
      </div>
      <div>
        <button class="btn btn-outline text-xs py-1.5 px-3" onclick="window.closeModal()">Cerrar</button>
      </div>
    </div>
  `,!0);function m(){if(!d||!d.items)return;const E=document.getElementById("audit-table-body");if(!E)return;let A=d.items;if(h==="manual"?A=A.filter(w=>w.match_type==="coincidencia_manual_exacta"||w.match_type==="coincidencia_manual_fuzzy"):h==="pending"?A=A.filter(w=>w.match_type==="pendiente"):h==="conciliated"?A=A.filter(w=>w.match_type==="conciliado_100"):h==="risk"&&(A=A.filter(w=>w.match_type==="solo_en_erp_riesgo")),A.length===0){E.innerHTML=`
        <tr>
          <td colspan="8" class="p-8 text-center text-slate-400">
            <i class="fas fa-inbox text-2xl mb-1 block"></i>
            No hay documentos en este criterio de auditoría.
          </td>
        </tr>
      `;return}E.innerHTML=A.map(w=>{var F;let R="",D="";if(w.match_type==="conciliado_100")R='<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800"><i class="fas fa-check-circle mr-1"></i>100% Conciliado</span>',D='<span class="text-emerald-600 font-semibold text-[11px]"><i class="fas fa-lock mr-1"></i>Al Día</span>';else if(w.match_type==="coincidencia_manual_exacta"||w.match_type==="coincidencia_manual_fuzzy"){const L=w.match_type==="coincidencia_manual_exacta";R=`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800" title="Detectada compra manual en ERP (${w.matched_erp_number||""}) sin CUFE"><i class="fas fa-link mr-1"></i>${L?"Compra Manual (Exacta)":"Posible Manual (Fuzzy)"}</span>`,D=`
          <button class="btn btn-warning btn-xs py-1 px-2 text-[10px] font-bold" onclick="window._linkDianManualPurchase('${w.cufe}', '${w.matched_erp_id}', '${w.matched_erp_type}')" title="Asignar CUFE y XML oficial a la compra manual existente sin duplicar contabilidad">
            <i class="fas fa-link mr-1"></i>Unificar CUFE
          </button>
        `}else w.match_type==="solo_en_erp_riesgo"?(R='<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800" title="Gasto o compra registrado en ERP que no figura en la DIAN"><i class="fas fa-triangle-exclamation mr-1"></i>Solo en ERP (Riesgo)</span>',D='<span class="text-rose-600 font-semibold text-[11px]"><i class="fas fa-flag mr-1"></i>Sin Soporte DIAN</span>'):(R='<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800"><i class="fas fa-clock mr-1"></i>Pendiente ERP</span>',D=`
          <button class="btn btn-primary btn-xs py-1 px-2 text-[10px] font-bold" onclick="window.openDocHomologationModal('${w.id}')" title="Homologar y Contabilizar en ERP">
            <i class="fas fa-magic mr-1"></i>Contabilizar
          </button>
        `);const O=window.PB_URL||((F=window.pb)==null?void 0:F.baseUrl)||"",I=w.has_xml?`<a href="${O}/api/files/electronic_documents/${w.id}/${w.xml_file||""}?download=1" target="_blank" class="text-emerald-600 hover:text-emerald-800 font-bold" title="Descargar XML oficial DIAN"><i class="fas fa-file-code text-base"></i></a>`:'<span class="text-slate-300" title="XML pendiente de descarga"><i class="fas fa-file-code text-sm"></i></span>';return`
        <tr class="hover:bg-slate-50">
          <td class="p-2.5">${R}</td>
          <td class="p-2.5 font-mono text-slate-600">${w.date||""}</td>
          <td class="p-2.5 font-bold font-mono text-slate-800">${window.esc(w.number||"")}</td>
          <td class="p-2.5">
            <div class="font-semibold text-slate-800 truncate max-w-44">${window.esc(w.emitter_name||"")}</div>
            <div class="text-[10px] text-slate-400 font-mono">NIT: ${w.emitter_nit||""}</div>
          </td>
          <td class="p-2.5 text-right font-mono font-bold text-slate-800">$${Number(w.total_dian||0).toLocaleString("es-CO")}</td>
          <td class="p-2.5 text-right font-mono text-slate-700">$${Number(w.total_erp||0).toLocaleString("es-CO")}</td>
          <td class="p-2.5 text-center">${I}</td>
          <td class="p-2.5 text-center">${D}</td>
        </tr>
      `}).join("")}async function s(){var R,D,O,I,F,L;const E=((R=document.getElementById("audit-date-from"))==null?void 0:R.value)||"",A=((D=document.getElementById("audit-date-to"))==null?void 0:D.value)||"",w=document.getElementById("audit-table-body");w&&(w.innerHTML=`
        <tr>
          <td colspan="8" class="p-8 text-center text-slate-400">
            <i class="fas fa-arrows-rotate fa-spin text-2xl mb-2 block text-blue-600"></i>
            Cruzando registros contables y fiscales...
          </td>
        </tr>
      `);try{const g=window.PB_URL||((O=window.pb)==null?void 0:O.baseUrl)||"",T=((I=window.pb)==null?void 0:I.authToken)||((L=(F=window.pb)==null?void 0:F.authStore)==null?void 0:L.token)||localStorage.getItem("pb_token")||"",P=await(await fetch(`${g}/api/dian/audit-reconciliation`,{method:"POST",headers:{"Content-Type":"application/json",...T?{Authorization:`Bearer ${T}`}:{}},body:JSON.stringify({date_from:E,date_to:A})})).json();if(!P.success)throw new Error(P.error||"Fallo al ejecutar auditoría.");d=P;const te=P.kpis||{},N=document.getElementById("kpi-total-dian");N&&(N.textContent=`$${Number(te.totalDianAmount||0).toLocaleString("es-CO")}`);const K=document.getElementById("kpi-count-dian");K&&(K.textContent=`${(P.items||[]).filter(be=>be.total_dian>0).length} en DIAN`);const j=document.getElementById("kpi-total-erp");j&&(j.textContent=`$${Number(te.totalErpAmount||0).toLocaleString("es-CO")}`);const ee=document.getElementById("kpi-conciliados");ee&&(ee.textContent=String(te.countConciliados||0));const C=document.getElementById("kpi-manual-match");C&&(C.textContent=String(te.countManualMatch||0));const $=document.getElementById("kpi-pending");$&&($.textContent=String(te.countPending||0));const ae=document.getElementById("kpi-riesgo");ae&&(ae.textContent=String(te.countRiesgo||0));const J=P.items||[],Z=document.getElementById("tab-count-all");Z&&(Z.textContent=String(J.length));const fe=document.getElementById("tab-count-manual");fe&&(fe.textContent=String(J.filter(be=>be.match_type==="coincidencia_manual_exacta"||be.match_type==="coincidencia_manual_fuzzy").length));const ke=document.getElementById("tab-count-pending");ke&&(ke.textContent=String(J.filter(be=>be.match_type==="pendiente").length));const ce=document.getElementById("tab-count-conciliated");ce&&(ce.textContent=String(J.filter(be=>be.match_type==="conciliado_100").length));const me=document.getElementById("tab-count-risk");me&&(me.textContent=String(J.filter(be=>be.match_type==="solo_en_erp_riesgo").length)),m()}catch(g){w&&(w.innerHTML=`
          <tr>
            <td colspan="8" class="p-8 text-center text-rose-500 font-semibold">
              <i class="fas fa-circle-exclamation text-2xl mb-1 block"></i>
              ${g.message}
            </td>
          </tr>
        `)}}document.querySelectorAll(".audit-tab-btn").forEach(E=>{E.addEventListener("click",A=>{document.querySelectorAll(".audit-tab-btn").forEach(R=>{R.classList.remove("font-bold","text-blue-600","border-b-2","border-blue-600"),R.classList.add("font-semibold","text-slate-500")});const w=A.currentTarget;w.classList.remove("text-slate-500"),w.classList.add("font-bold","text-blue-600","border-b-2","border-blue-600"),h=w.getAttribute("data-filter")||"all",m()})}),(p=document.getElementById("btn-run-audit-query"))==null||p.addEventListener("click",()=>s()),(l=document.getElementById("btn-trigger-xml-sync"))==null||l.addEventListener("click",async()=>{var A,w,R,D;const E=document.getElementById("btn-trigger-xml-sync");E&&(E.disabled=!0,E.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Descargando XMLs...');try{const O=window.PB_URL||((A=window.pb)==null?void 0:A.baseUrl)||"",I=((w=window.pb)==null?void 0:w.authToken)||((D=(R=window.pb)==null?void 0:R.authStore)==null?void 0:D.token)||localStorage.getItem("pb_token")||"";let F=[];d&&Array.isArray(d.items)&&(F=d.items.filter(T=>!T.has_xml&&T.cufe).map(T=>T.cufe));const g=await(await fetch(`${O}/api/dian/sync-xml-files`,{method:"POST",headers:{"Content-Type":"application/json",...I?{Authorization:`Bearer ${I}`}:{}},body:JSON.stringify({cufes:F.slice(0,50),limit:50})})).json();window.showToast(g.message||"Descarga de XMLs procesada.",g.downloaded>0?"success":"info"),s()}catch(O){window.showToast(`Error al descargar XMLs: ${O.message}`,"error")}finally{E&&(E.disabled=!1,E.innerHTML='<i class="fas fa-cloud-arrow-down mr-1 text-blue-600"></i>Descargar XMLs')}}),(x=document.getElementById("btn-export-audit-excel"))==null||x.addEventListener("click",()=>{if(!d||!d.items)return window.showToast("No hay datos para exportar. Ejecute el cruce primero.","warning");const E=window.XLSX;if(!E)return window.showToast("Librería XLSX no disponible.","error");const A=d.items,w=d.kpis||{},R=[["AUDITORÍA Y CRUCE FISCAL DIAN vs GRAVY"],["Fecha de Generación:",new Date().toLocaleString("es-CO")],["Período Evaluado:",`${d.date_from||"Histórico"} al ${d.date_to||"Hoy"}`],[],["INDICADOR DE CONCILIACIÓN","VALOR"],["Total Facturación DIAN:",w.totalDianAmount||0],["Total Causado en ERP:",w.totalErpAmount||0],["Tasa de Conciliación:",`${w.reconciliationRate||0}%`],["Documentos 100% Conciliados:",w.countConciliados||0],["Compras Manuales por Unificar:",w.countManualMatch||0],["Pendientes de Causar en ERP:",w.countPending||0],["Riesgo Fiscal (Solo en ERP):",w.countRiesgo||0]],D=[["Estado Cruce","Fecha Emisión","Folio / Número","NIT Proveedor","Razón Social Proveedor","Total DIAN (COP)","Total ERP (COP)","Diferencia (COP)","XML Descargado","CUFE Oficial","Ref. Compra ERP"]];A.forEach(L=>{let g="Pendiente ERP";L.match_type==="conciliado_100"?g="100% Conciliado":L.match_type==="coincidencia_manual_exacta"?g="Compra Manual (Exacta)":L.match_type==="coincidencia_manual_fuzzy"?g="Compra Manual (Aproximada)":L.match_type==="solo_en_erp_riesgo"&&(g="Solo en ERP (Riesgo Fiscal)"),D.push([g,L.date||"",L.number||"",L.emitter_nit||"",L.emitter_name||"",L.total_dian||0,L.total_erp||0,L.difference||0,L.has_xml?"SÍ":"NO",L.cufe||"",L.matched_erp_number||""])});const O=E.utils.book_new(),I=E.utils.aoa_to_sheet(R),F=E.utils.aoa_to_sheet(D);E.utils.book_append_sheet(O,I,"Resumen_Ejecutivo"),E.utils.book_append_sheet(O,F,"Detalle_Cruce_Fiscal"),E.writeFile(O,`Auditoria_DIAN_vs_GRAVY_${f}.xlsx`),window.showToast("Archivo Excel descargado exitosamente.","success")}),s()}window._linkDianManualPurchase=async function(S,H,n){var y,f,t,r;if(confirm("¿Confirma unificar esta compra manual con el documento oficial DIAN? El CUFE y el XML quedarán asociados al registro contable existente sin duplicar el asiento."))try{const i=window.PB_URL||((y=window.pb)==null?void 0:y.baseUrl)||"",o=((f=window.pb)==null?void 0:f.authToken)||((r=(t=window.pb)==null?void 0:t.authStore)==null?void 0:r.token)||localStorage.getItem("pb_token")||"",d=await(await fetch(`${i}/api/dian/link-manual-purchase`,{method:"POST",headers:{"Content-Type":"application/json",...o?{Authorization:`Bearer ${o}`}:{}},body:JSON.stringify({cufe:S,erp_id:H,erp_type:n})})).json();if(!d.success)throw new Error(d.error||"Error al unificar compra.");window.showToast(d.message||"Compra manual unificada exitosamente.","success");const h=document.getElementById("btn-run-audit-query");h&&h.click()}catch(i){window.showToast(`Error al unificar: ${i.message}`,"error")}};window.openDianAuditModal=ma;async function Ba(S,H){var n;try{const[y,f,t,r,i]=await Promise.all([window.pb.get("electronic_documents",S),window.API.getSetting("radian_responsible_dni").catch(()=>""),window.API.getSetting("radian_responsible_first_name").catch(()=>""),window.API.getSetting("radian_responsible_last_name").catch(()=>""),window.API.getSetting("radian_responsible_job_title").catch(()=>"Representante Legal / Contador")]),o={"030":{title:"DIAN - Evento 030: Acuse de Recibo de Factura Electrónica",subtitle:"Certificación oficial ante la DIAN de la recepción formal del documento electrónico conforme a la Resolución 000085 de 2022.",defaultNote:"Acuse de recibo de factura electrónica conforme a la Resolución DIAN 000085 de 2022",badgeColor:"bg-blue-50 border-blue-200 text-blue-900"},"032":{title:"DIAN - Evento 032: Recibo del Bien y/o Prestación del Servicio",subtitle:"Certificación de recibo a entera satisfacción. Requisito tributario obligatorio para la procedencia de costos, deducciones e impuestos descontables (Estatuto Tributario Art. 616-1).",defaultNote:"Recibo del bien y/o prestación del servicio a entera satisfacción conforme a la normativa DIAN",badgeColor:"bg-indigo-50 border-indigo-200 text-indigo-900"},"033":{title:"DIAN - Evento 033: Aceptación Expresa (Título Valor)",subtitle:"Aceptación formal que convierte la factura electrónica en título valor negociable en el sistema RADIAN para su libre circulación comercial.",defaultNote:"Aceptación expresa de la factura electrónica como título valor conforme a la normativa DIAN",badgeColor:"bg-emerald-50 border-emerald-200 text-emerald-900"}};if(y.radian_030_status==="not_applicable"||y.radian_030_status==="contado"||y.radian_last_response&&y.radian_last_response.toLowerCase().includes("contado")){window.showToast("Esta factura fue emitida como Pago de Contado y no admite eventos RADIAN (Res. DIAN 000085/2022).","info");return}const u=o[H]||o["030"],d=`
      <div class="space-y-4 text-xs">
        <div class="p-3 border rounded-xl ${u.badgeColor} leading-relaxed">
          <div class="font-bold flex items-center gap-1.5 mb-1">
            <i class="fas fa-shield-halved"></i>
            ${u.title}
          </div>
          <p class="text-[11px] opacity-90">${u.subtitle}</p>
        </div>

        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div class="font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-2">Detalles del Documento</div>
          <div class="grid grid-cols-2 gap-2 text-slate-600">
            <div><span class="text-slate-400">Factura:</span> <strong class="font-mono text-slate-800">${window.esc(y.number)}</strong></div>
            <div><span class="text-slate-400">Fecha Emisión:</span> <strong class="text-slate-800">${window.esc(y.issue_date)}</strong></div>
            <div class="col-span-2"><span class="text-slate-400">Emisor:</span> <strong class="text-slate-800">${window.esc(y.supplier_name)}</strong> (NIT: ${window.esc(y.supplier_nit)})</div>
            <div><span class="text-slate-400">Total:</span> <strong class="font-bold text-indigo-700">${window.fmt(y.total)}</strong></div>
            <div><span class="text-slate-400">Origen:</span> <span class="capitalize font-mono text-[11px]">${window.esc(y.reception_source||"XML")}</span></div>
          </div>
        </div>

        <div class="p-3 border rounded-xl bg-violet-50/70 border-violet-200">
          <div class="font-bold text-violet-950 flex items-center justify-between mb-1">
            <span class="flex items-center gap-1.5"><i class="fas fa-user-shield text-violet-600"></i> Firmante Responsable DIAN:</span>
            ${f?'<span class="badge bg-emerald-100 text-emerald-800 text-[10px] font-semibold">Configurado</span>':'<span class="badge bg-amber-100 text-amber-800 text-[10px] font-semibold">Sin configurar</span>'}
          </div>
          ${f?`
            <div class="text-[11px] text-slate-700 leading-normal">
              <strong>${window.esc(t)} ${window.esc(r)}</strong> — ${window.esc(i)} (CC: <span class="font-mono font-bold">${window.esc(f)}</span>)
            </div>
          `:`
            <div class="text-[11px] text-amber-800 leading-normal">
              No ha definido el responsable de recepción en GRAVY. Ingréselo abajo para adjuntarlo al evento:
            </div>
            <div class="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-violet-200">
              <div>
                <label class="block text-[10px] font-bold text-slate-600">Cédula (DNI) *</label>
                <input id="quick-resp-dni" class="form-input w-full text-xs py-1" placeholder="Ej: 1130636393" value="">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600">Nombre Completo *</label>
                <input id="quick-resp-name" class="form-input w-full text-xs py-1" placeholder="Ej: Julian Espinosa" value="">
              </div>
            </div>
          `}
        </div>

        <div>
          <label class="block font-bold mb-1 text-slate-700">Observaciones Oficiales del Evento</label>
          <textarea id="radian-event-notes" class="form-input w-full text-xs h-20">${window.esc(u.defaultNote)}</textarea>
        </div>

        <div class="flex items-center gap-2 p-2.5 bg-slate-100 rounded-xl">
          <input type="checkbox" id="radian-event-notify" class="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" checked>
          <label for="radian-event-notify" class="cursor-pointer text-slate-700 font-medium select-none">
            Notificar electrónicamente al emisor al registrar la autorización DIAN
          </label>
        </div>
      </div>
    `,h=`
      <div class="flex justify-end gap-2">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary" id="btn-submit-radian-event">
          <i class="fas fa-paper-plane mr-1.5"></i>Transmitir a la DIAN (${H})
        </button>
      </div>
    `;window.openModal(u.title,d,h,!1),(n=document.getElementById("btn-submit-radian-event"))==null||n.addEventListener("click",async()=>{var x,E,A,w;const v=(x=document.getElementById("radian-event-notes"))==null?void 0:x.value.trim(),c=(E=document.getElementById("radian-event-notify"))==null?void 0:E.checked,m=(A=document.getElementById("quick-resp-dni"))==null?void 0:A.value.trim(),s=(w=document.getElementById("quick-resp-name"))==null?void 0:w.value.trim();let p;if(m&&s){const R=s.split(" ");p={dni:m,first_name:R.slice(0,Math.ceil(R.length/2)).join(" "),last_name:R.slice(Math.ceil(R.length/2)).join(" ")||s,job_title:"Representante Legal / Contador"};try{API.setSetting("radian_responsible_dni",m).catch(()=>{}),API.setSetting("radian_responsible_first_name",p.first_name).catch(()=>{}),API.setSetting("radian_responsible_last_name",p.last_name).catch(()=>{}),API.setSetting("radian_responsible_job_title",p.job_title).catch(()=>{})}catch{}}const l=document.getElementById("btn-submit-radian-event");l&&(l.disabled=!0,l.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Transmitiendo a la DIAN...'),window.closeModal(),await St(S,H,void 0,v,c,p)})}catch(y){window.showToast(`Error al preparar evento: ${y.message}`,"error")}}async function St(S,H,n,y,f=!1,t){var i,o;const r={"030":"DIAN - Evento 030 (Acuse de Recibo)","032":"DIAN - Evento 032 (Recibo del Bien o Servicio)","033":"DIAN - Evento 033 (Aceptación Expresa)","031":"DIAN - Evento 031 (Reclamo Formal)"};window.showToast(`Transmitiendo ${r[H]} a la DIAN...`,"info");try{const u=((i=window.pb)==null?void 0:i.baseUrl)||window.PB_URL||window.location.origin,d=((o=window.pb)==null?void 0:o.authToken)||"",h=await fetch(`${u}/api/radian/send-event`,{method:"POST",headers:{"Content-Type":"application/json",...d?{Authorization:`Bearer ${d}`}:{}},body:JSON.stringify({docId:S,code:H,claim_code:n,notes:y,notifySupplier:f,reception_person:t})}),v=await h.json();if(!h.ok||!v.success)throw new Error(v.error||"Error al emitir evento ante la DIAN");window.showToast(v.message||`DIAN - Evento ${H} autorizado exitosamente.`,"success"),Le()}catch(u){window.showToast(`Error en transmisión DIAN: ${u.message}`,"error")}}async function Na(S,H,n){var y;try{const[f,t,r,i]=await Promise.all([window.API.getSetting("radian_responsible_dni").catch(()=>""),window.API.getSetting("radian_responsible_first_name").catch(()=>""),window.API.getSetting("radian_responsible_last_name").catch(()=>""),window.API.getSetting("radian_responsible_job_title").catch(()=>"")]),o=`
      <div class="space-y-4 text-xs">
        <div class="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800">
          <i class="fas fa-triangle-exclamation mr-1.5 text-red-600"></i>
          Está a punto de emitir un <strong>Reclamo Legal (Evento 031)</strong> ante la DIAN para la factura <strong>${window.esc(H)}</strong> de <strong>${window.esc(n)}</strong>.
        </div>

        <div class="p-2.5 bg-violet-50/70 border border-violet-200 rounded-xl">
          <div class="text-[10px] font-bold text-violet-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <i class="fas fa-user-shield"></i> Responsable Legal del Reclamo (Res. DIAN 000085):
          </div>
          <div class="text-[11px] text-slate-700">
            <strong>${window.esc(t||"")} ${window.esc(r||"")}</strong> — ${window.esc(i||"Representante Legal")} (CC: ${window.esc(f||"N/A")})
          </div>
        </div>

        <div>
          <label class="block font-bold mb-1 text-slate-700">Causal Legal de Reclamo DIAN *</label>
          <select id="radian-claim-code" class="form-input w-full text-xs font-semibold">
            <option value="01">01 - Documento con inconsistencias</option>
            <option value="02">02 - Mercancía no entregada totalmente</option>
            <option value="03">03 - Mercancía no entregada parcialmente</option>
            <option value="04">04 - Servicio no prestado</option>
          </select>
        </div>
        <div>
          <label class="block font-bold mb-1 text-slate-700">Observaciones / Motivo Detallado del Reclamo *</label>
          <textarea id="radian-claim-notes" class="form-input w-full text-xs h-20" placeholder="Escriba la justificación fiscal o comercial detallada del reclamo..."></textarea>
        </div>
        <div class="flex items-center gap-2 p-2.5 bg-slate-100 rounded-xl">
          <input type="checkbox" id="radian-claim-notify" class="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" checked>
          <label for="radian-claim-notify" class="cursor-pointer text-slate-700 font-medium select-none text-[11px]">
            Notificar electrónicamente por correo al emisor al registrar el reclamo formal ante la DIAN
          </label>
        </div>
      </div>
    `;window.openModal("DIAN - Evento 031: Reclamo Formal de Factura Electrónica",o,`
      <div class="flex gap-2">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-danger" id="btn-submit-radian-claim" style="background:#DC2626;color:#fff;">
          <i class="fas fa-ban mr-1"></i>Transmitir Reclamo a la DIAN (031)
        </button>
      </div>
    `,!1),(y=document.getElementById("btn-submit-radian-claim"))==null||y.addEventListener("click",async()=>{var m,s,p;const d=(m=document.getElementById("radian-claim-code"))==null?void 0:m.value,h=(s=document.getElementById("radian-claim-notes"))==null?void 0:s.value.trim(),v=(p=document.getElementById("radian-claim-notify"))==null?void 0:p.checked;if(!h)return window.showToast("Debe ingresar una observación o motivo para el reclamo.","warning");const c=document.getElementById("btn-submit-radian-claim");c&&(c.disabled=!0,c.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Transmitiendo Reclamo a la DIAN...'),window.closeModal(),await St(S,"031",d,h,v)})}catch(f){window.showToast(`Error al preparar reclamo: ${f.message}`,"error")}}async function ha(S){var H;try{const n=await window.pb.get("electronic_documents",S),y=(r,i,o,u,d,h)=>{const v=o==="sent";return`
        <div class="p-3 border rounded-xl ${v?"bg-emerald-50/70 border-emerald-200":"bg-slate-50 border-slate-200"}">
          <div class="flex items-center justify-between mb-1">
            <span class="font-bold text-xs ${v?"text-emerald-800":"text-slate-600"}">
              <i class="fas ${v?"fa-circle-check text-emerald-600":"fa-circle-pause text-slate-400"} mr-1.5"></i>
              DIAN - Evento ${r}: ${i}
            </span>
            <span class="badge ${v?"badge-green":"badge-gray"} text-[10px]">
              ${v?"AUTORIZADO DIAN":"PENDIENTE"}
            </span>
          </div>
          <p class="text-[11px] text-slate-500 mb-1">${h}</p>
          ${v?`
            <div class="text-[10px] text-slate-600 mt-2 space-y-1 font-mono bg-white/70 p-2 rounded-lg border border-emerald-100">
              <div><strong>Fecha DIAN:</strong> ${n[`radian_${r}_date`]||"Registrado"}</div>
              ${d?`
                <div class="flex items-center justify-between gap-2">
                  <div class="truncate"><strong>CUDE:</strong> ${window.esc(d)}</div>
                  <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1.5 text-indigo-600 hover:bg-indigo-50" title="Copiar CUDE" onclick="navigator.clipboard.writeText('${window.esc(d)}'); window.showToast('CUDE copiado al portapapeles', 'info')">
                    <i class="fas fa-copy mr-1"></i>Copiar
                  </button>
                </div>
              `:'<div class="text-amber-600 font-sans text-[10px]"><i class="fas fa-clock mr-1"></i>En proceso de validación final por la DIAN</div>'}
            </div>
          `:""}
        </div>
      `},f=`
      <div class="space-y-3 text-xs">
        <div class="flex justify-between items-center p-3 bg-slate-100 rounded-xl">
          <div>
            <div class="font-bold text-sm text-slate-800">${window.esc(n.number)}</div>
            <div class="text-slate-500 text-[11px]">${window.esc(n.supplier_name)} (NIT: ${window.esc(n.supplier_nit)})</div>
          </div>
          <div class="text-right">
            <div class="font-bold text-sm text-slate-800">${window.fmt(n.total)}</div>
            <div class="text-[10px] text-slate-400">Origen: ${n.reception_source||"XML Directo"}</div>
          </div>
        </div>

        <div class="space-y-2">
          ${y("030","Acuse de Recibo de Factura",n.radian_030_status,n.radian_030_date,n.radian_030_cude,"Confirma a la DIAN la recepción formal del documento electrónico.")}
          ${y("032","Recibo del Bien y/o Servicio",n.radian_032_status,n.radian_032_date,n.radian_032_cude,"Certifica que la mercancía o prestación del servicio fue recibida a satisfacción (Requisito DIAN para deducción de costos y gastos).")}
          ${y("033","Aceptación Expresa (Título Valor)",n.radian_033_status,n.radian_033_date,n.radian_033_cude,"Convierte formalmente la factura en título valor transferible y negociable en el sistema RADIAN.")}
        </div>

        ${n.radian_031_status==="sent"?`
          <div class="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800">
            <div class="font-bold text-xs"><i class="fas fa-ban mr-1.5"></i>DIAN - Evento 031: Reclamo Registrado</div>
            <div class="text-[11px] mt-1"><strong>Causal:</strong> ${n.radian_031_claim_code}</div>
            <div class="text-[11px] mt-0.5"><strong>Motivo:</strong> ${window.esc(n.radian_031_notes||"Sin notas")}</div>
          </div>
        `:""}

        ${n.radian_last_response?`
          <div class="p-2.5 bg-slate-50 border rounded-lg text-[10px] text-slate-600">
            <strong>Respuesta de Validación DIAN:</strong> ${window.esc(n.radian_last_response)}
          </div>
        `:""}
      </div>
    `;window.openModal(`Historial de Eventos DIAN — ${window.esc(n.number)}`,f,`
      <div class="flex justify-between items-center w-full">
        <button class="btn btn-outline text-indigo-600 border-indigo-200 hover:bg-indigo-50 text-xs" id="btn-sync-dian-status" title="Consultar estado de autorización en tiempo real ante la DIAN">
          <i class="fas fa-arrows-rotate mr-1.5"></i>Sincronizar con DIAN
        </button>
        <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      </div>
    `,!1),(H=document.getElementById("btn-sync-dian-status"))==null||H.addEventListener("click",async()=>{var i;const r=document.getElementById("btn-sync-dian-status");r&&(r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Consultando DIAN...');try{const o=window.PB_URL||((i=window.pb)==null?void 0:i.baseUrl)||"",u=await fetch(`${o}/api/radian/sync-event-status`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({docId:S})}),d=await u.json();if(u.ok&&d.success){const h=d.hasEvents===!1?"info":"success";window.showToast(d.message||"Estado DIAN sincronizado correctamente.",h),window.closeModal(),ha(S),Le()}else throw new Error(d.error||"No se pudo sincronizar con la DIAN.")}catch(o){window.showToast(o.message,"warning"),r&&(r.disabled=!1,r.innerHTML='<i class="fas fa-arrows-rotate mr-1.5"></i>Sincronizar con DIAN')}})}catch(n){window.showToast(`Error al cargar historial: ${n.message}`,"error")}}function _t(){document.querySelectorAll(".radian-dropdown-menu").forEach(S=>S.classList.add("hidden"))}function La(S,H){S.stopPropagation();const n=S.currentTarget,y=document.getElementById(`radian-menu-${H}`),f=y==null?void 0:y.classList.contains("hidden");if(_t(),f&&y&&n){const t=n.getBoundingClientRect();y.style.position="fixed",y.style.top=`${t.bottom+4}px`,y.style.left=`${Math.min(t.left,window.innerWidth-240)}px`,y.style.zIndex="9999",y.classList.remove("hidden")}}typeof window<"u"&&!window._radianMenuListenerAttached&&(window.addEventListener("click",()=>_t()),window.addEventListener("scroll",()=>_t(),!0),window._radianMenuListenerAttached=!0);async function za(S){var H,n,y,f;try{window.showToast("Consultando estado de eventos ante la DIAN...","info");const t=window.PB_URL||((H=window.pb)==null?void 0:H.baseUrl)||"",r=((n=window.pb)==null?void 0:n.authToken)||((f=(y=window.pb)==null?void 0:y.authStore)==null?void 0:f.token)||localStorage.getItem("pb_token")||"",i=await fetch(`${t}/api/radian/sync-event-status`,{method:"POST",headers:{"Content-Type":"application/json",...r?{Authorization:`Bearer ${r}`}:{}},body:JSON.stringify({docId:S})}),o=await i.json();if(i.ok&&o.success){const u=o.hasEvents?"success":o.isContado?"info":"warning";window.showToast(o.message||"Estado DIAN sincronizado correctamente.",u),await Le()}else throw new Error(o.error||"No se pudo sincronizar los eventos con la DIAN.")}catch(t){window.showToast(`Error al sincronizar eventos: ${t.message}`,"error")}}window._syncRadianDocEvents=za;window._toggleRadianMenu=La;window._closeAllRadianMenus=_t;window.viewDocXmlDetails=Sa;window.openDocHomologationModal=$a;window.renderDocumentosElectronicos=Le;window.openCdeSettingsModal=la;window.approveCdeTx=Da;window.reverseDocContabilization=Ra;window.deleteDocElectronico=ka;window.syncImapInbox=ua;window.openExcelImportModal=pa;window.openCufeImportModal=fa;window.openRadianEventModal=Ba;window.sendRadianEvent=St;window.openRadianClaimModal=Na;window.openRadianHistoryModal=ha;export{Le as renderDocumentosElectronicos};
