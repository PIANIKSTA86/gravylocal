import{g as ya,c as wt}from"./_commonjsHelpers-Cpj98o6Y.js";import{c as It}from"./main-CbS6wio7.js";import"./style-BGEaCBSK.js";function yt(S){throw new Error('Could not dynamically require "'+S+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var sa={exports:{}};/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/(function(S,V){(function(n){S.exports=n()})(function(){return function n(w,m,t){function r(u,l){if(!m[u]){if(!w[u]){var h=typeof yt=="function"&&yt;if(!l&&h)return h(u,!0);if(s)return s(u,!0);var g=new Error("Cannot find module '"+u+"'");throw g.code="MODULE_NOT_FOUND",g}var c=m[u]={exports:{}};w[u][0].call(c.exports,function(f){var i=w[u][1][f];return r(i||f)},c,c.exports,n,w,m,t)}return m[u].exports}for(var s=typeof yt=="function"&&yt,o=0;o<t.length;o++)r(t[o]);return r}({1:[function(n,w,m){var t=n("./utils"),r=n("./support"),s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";m.encode=function(o){for(var u,l,h,g,c,f,i,p=[],d=0,v=o.length,E=v,I=t.getTypeOf(o)!=="string";d<o.length;)E=v-d,h=I?(u=o[d++],l=d<v?o[d++]:0,d<v?o[d++]:0):(u=o.charCodeAt(d++),l=d<v?o.charCodeAt(d++):0,d<v?o.charCodeAt(d++):0),g=u>>2,c=(3&u)<<4|l>>4,f=1<E?(15&l)<<2|h>>6:64,i=2<E?63&h:64,p.push(s.charAt(g)+s.charAt(c)+s.charAt(f)+s.charAt(i));return p.join("")},m.decode=function(o){var u,l,h,g,c,f,i=0,p=0,d="data:";if(o.substr(0,d.length)===d)throw new Error("Invalid base64 input, it looks like a data url.");var v,E=3*(o=o.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(o.charAt(o.length-1)===s.charAt(64)&&E--,o.charAt(o.length-2)===s.charAt(64)&&E--,E%1!=0)throw new Error("Invalid base64 input, bad content length.");for(v=r.uint8array?new Uint8Array(0|E):new Array(0|E);i<o.length;)u=s.indexOf(o.charAt(i++))<<2|(g=s.indexOf(o.charAt(i++)))>>4,l=(15&g)<<4|(c=s.indexOf(o.charAt(i++)))>>2,h=(3&c)<<6|(f=s.indexOf(o.charAt(i++))),v[p++]=u,c!==64&&(v[p++]=l),f!==64&&(v[p++]=h);return v}},{"./support":30,"./utils":32}],2:[function(n,w,m){var t=n("./external"),r=n("./stream/DataWorker"),s=n("./stream/Crc32Probe"),o=n("./stream/DataLengthProbe");function u(l,h,g,c,f){this.compressedSize=l,this.uncompressedSize=h,this.crc32=g,this.compression=c,this.compressedContent=f}u.prototype={getContentWorker:function(){var l=new r(t.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new o("data_length")),h=this;return l.on("end",function(){if(this.streamInfo.data_length!==h.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),l},getCompressedWorker:function(){return new r(t.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},u.createWorkerFrom=function(l,h,g){return l.pipe(new s).pipe(new o("uncompressedSize")).pipe(h.compressWorker(g)).pipe(new o("compressedSize")).withStreamInfo("compression",h)},w.exports=u},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(n,w,m){var t=n("./stream/GenericWorker");m.STORE={magic:"\0\0",compressWorker:function(){return new t("STORE compression")},uncompressWorker:function(){return new t("STORE decompression")}},m.DEFLATE=n("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(n,w,m){var t=n("./utils"),r=function(){for(var s,o=[],u=0;u<256;u++){s=u;for(var l=0;l<8;l++)s=1&s?3988292384^s>>>1:s>>>1;o[u]=s}return o}();w.exports=function(s,o){return s!==void 0&&s.length?t.getTypeOf(s)!=="string"?function(u,l,h,g){var c=r,f=g+h;u^=-1;for(var i=g;i<f;i++)u=u>>>8^c[255&(u^l[i])];return-1^u}(0|o,s,s.length,0):function(u,l,h,g){var c=r,f=g+h;u^=-1;for(var i=g;i<f;i++)u=u>>>8^c[255&(u^l.charCodeAt(i))];return-1^u}(0|o,s,s.length,0):0}},{"./utils":32}],5:[function(n,w,m){m.base64=!1,m.binary=!1,m.dir=!1,m.createFolders=!0,m.date=null,m.compression=null,m.compressionOptions=null,m.comment=null,m.unixPermissions=null,m.dosPermissions=null},{}],6:[function(n,w,m){var t=null;t=typeof Promise<"u"?Promise:n("lie"),w.exports={Promise:t}},{lie:37}],7:[function(n,w,m){var t=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",r=n("pako"),s=n("./utils"),o=n("./stream/GenericWorker"),u=t?"uint8array":"array";function l(h,g){o.call(this,"FlateWorker/"+h),this._pako=null,this._pakoAction=h,this._pakoOptions=g,this.meta={}}m.magic="\b\0",s.inherits(l,o),l.prototype.processChunk=function(h){this.meta=h.meta,this._pako===null&&this._createPako(),this._pako.push(s.transformTo(u,h.data),!1)},l.prototype.flush=function(){o.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},l.prototype.cleanUp=function(){o.prototype.cleanUp.call(this),this._pako=null},l.prototype._createPako=function(){this._pako=new r[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var h=this;this._pako.onData=function(g){h.push({data:g,meta:h.meta})}},m.compressWorker=function(h){return new l("Deflate",h)},m.uncompressWorker=function(){return new l("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(n,w,m){function t(c,f){var i,p="";for(i=0;i<f;i++)p+=String.fromCharCode(255&c),c>>>=8;return p}function r(c,f,i,p,d,v){var E,I,x=c.file,R=c.compression,D=v!==u.utf8encode,O=s.transformTo("string",v(x.name)),k=s.transformTo("string",u.utf8encode(x.name)),M=x.comment,q=s.transformTo("string",v(M)),y=s.transformTo("string",u.utf8encode(M)),N=k.length!==x.name.length,a=y.length!==M.length,B="",ne="",z="",J=x.dir,U=x.date,ee={crc32:0,compressedSize:0,uncompressedSize:0};f&&!i||(ee.crc32=c.crc32,ee.compressedSize=c.compressedSize,ee.uncompressedSize=c.uncompressedSize);var C=0;f&&(C|=8),D||!N&&!a||(C|=2048);var T=0,te=0;J&&(T|=16),d==="UNIX"?(te=798,T|=function(X,fe){var ke=X;return X||(ke=fe?16893:33204),(65535&ke)<<16}(x.unixPermissions,J)):(te=20,T|=function(X){return 63&(X||0)}(x.dosPermissions)),E=U.getUTCHours(),E<<=6,E|=U.getUTCMinutes(),E<<=5,E|=U.getUTCSeconds()/2,I=U.getUTCFullYear()-1980,I<<=4,I|=U.getUTCMonth()+1,I<<=5,I|=U.getUTCDate(),N&&(ne=t(1,1)+t(l(O),4)+k,B+="up"+t(ne.length,2)+ne),a&&(z=t(1,1)+t(l(q),4)+y,B+="uc"+t(z.length,2)+z);var Y="";return Y+=`
\0`,Y+=t(C,2),Y+=R.magic,Y+=t(E,2),Y+=t(I,2),Y+=t(ee.crc32,4),Y+=t(ee.compressedSize,4),Y+=t(ee.uncompressedSize,4),Y+=t(O.length,2),Y+=t(B.length,2),{fileRecord:h.LOCAL_FILE_HEADER+Y+O+B,dirRecord:h.CENTRAL_FILE_HEADER+t(te,2)+Y+t(q.length,2)+"\0\0\0\0"+t(T,4)+t(p,4)+O+B+q}}var s=n("../utils"),o=n("../stream/GenericWorker"),u=n("../utf8"),l=n("../crc32"),h=n("../signature");function g(c,f,i,p){o.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=f,this.zipPlatform=i,this.encodeFileName=p,this.streamFiles=c,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}s.inherits(g,o),g.prototype.push=function(c){var f=c.meta.percent||0,i=this.entriesCount,p=this._sources.length;this.accumulate?this.contentBuffer.push(c):(this.bytesWritten+=c.data.length,o.prototype.push.call(this,{data:c.data,meta:{currentFile:this.currentFile,percent:i?(f+100*(i-p-1))/i:100}}))},g.prototype.openedSource=function(c){this.currentSourceOffset=this.bytesWritten,this.currentFile=c.file.name;var f=this.streamFiles&&!c.file.dir;if(f){var i=r(c,f,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:i.fileRecord,meta:{percent:0}})}else this.accumulate=!0},g.prototype.closedSource=function(c){this.accumulate=!1;var f=this.streamFiles&&!c.file.dir,i=r(c,f,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(i.dirRecord),f)this.push({data:function(p){return h.DATA_DESCRIPTOR+t(p.crc32,4)+t(p.compressedSize,4)+t(p.uncompressedSize,4)}(c),meta:{percent:100}});else for(this.push({data:i.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},g.prototype.flush=function(){for(var c=this.bytesWritten,f=0;f<this.dirRecords.length;f++)this.push({data:this.dirRecords[f],meta:{percent:100}});var i=this.bytesWritten-c,p=function(d,v,E,I,x){var R=s.transformTo("string",x(I));return h.CENTRAL_DIRECTORY_END+"\0\0\0\0"+t(d,2)+t(d,2)+t(v,4)+t(E,4)+t(R.length,2)+R}(this.dirRecords.length,i,c,this.zipComment,this.encodeFileName);this.push({data:p,meta:{percent:100}})},g.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},g.prototype.registerPrevious=function(c){this._sources.push(c);var f=this;return c.on("data",function(i){f.processChunk(i)}),c.on("end",function(){f.closedSource(f.previous.streamInfo),f._sources.length?f.prepareNextSource():f.end()}),c.on("error",function(i){f.error(i)}),this},g.prototype.resume=function(){return!!o.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},g.prototype.error=function(c){var f=this._sources;if(!o.prototype.error.call(this,c))return!1;for(var i=0;i<f.length;i++)try{f[i].error(c)}catch{}return!0},g.prototype.lock=function(){o.prototype.lock.call(this);for(var c=this._sources,f=0;f<c.length;f++)c[f].lock()},w.exports=g},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(n,w,m){var t=n("../compressions"),r=n("./ZipFileWorker");m.generateWorker=function(s,o,u){var l=new r(o.streamFiles,u,o.platform,o.encodeFileName),h=0;try{s.forEach(function(g,c){h++;var f=function(v,E){var I=v||E,x=t[I];if(!x)throw new Error(I+" is not a valid compression method !");return x}(c.options.compression,o.compression),i=c.options.compressionOptions||o.compressionOptions||{},p=c.dir,d=c.date;c._compressWorker(f,i).withStreamInfo("file",{name:g,dir:p,date:d,comment:c.comment||"",unixPermissions:c.unixPermissions,dosPermissions:c.dosPermissions}).pipe(l)}),l.entriesCount=h}catch(g){l.error(g)}return l}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(n,w,m){function t(){if(!(this instanceof t))return new t;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var r=new t;for(var s in this)typeof this[s]!="function"&&(r[s]=this[s]);return r}}(t.prototype=n("./object")).loadAsync=n("./load"),t.support=n("./support"),t.defaults=n("./defaults"),t.version="3.10.1",t.loadAsync=function(r,s){return new t().loadAsync(r,s)},t.external=n("./external"),w.exports=t},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(n,w,m){var t=n("./utils"),r=n("./external"),s=n("./utf8"),o=n("./zipEntries"),u=n("./stream/Crc32Probe"),l=n("./nodejsUtils");function h(g){return new r.Promise(function(c,f){var i=g.decompressed.getContentWorker().pipe(new u);i.on("error",function(p){f(p)}).on("end",function(){i.streamInfo.crc32!==g.decompressed.crc32?f(new Error("Corrupted zip : CRC32 mismatch")):c()}).resume()})}w.exports=function(g,c){var f=this;return c=t.extend(c||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:s.utf8decode}),l.isNode&&l.isStream(g)?r.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):t.prepareContent("the loaded zip file",g,!0,c.optimizedBinaryString,c.base64).then(function(i){var p=new o(c);return p.load(i),p}).then(function(i){var p=[r.Promise.resolve(i)],d=i.files;if(c.checkCRC32)for(var v=0;v<d.length;v++)p.push(h(d[v]));return r.Promise.all(p)}).then(function(i){for(var p=i.shift(),d=p.files,v=0;v<d.length;v++){var E=d[v],I=E.fileNameStr,x=t.resolve(E.fileNameStr);f.file(x,E.decompressed,{binary:!0,optimizedBinaryString:!0,date:E.date,dir:E.dir,comment:E.fileCommentStr.length?E.fileCommentStr:null,unixPermissions:E.unixPermissions,dosPermissions:E.dosPermissions,createFolders:c.createFolders}),E.dir||(f.file(x).unsafeOriginalName=I)}return p.zipComment.length&&(f.comment=p.zipComment),f})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(n,w,m){var t=n("../utils"),r=n("../stream/GenericWorker");function s(o,u){r.call(this,"Nodejs stream input adapter for "+o),this._upstreamEnded=!1,this._bindStream(u)}t.inherits(s,r),s.prototype._bindStream=function(o){var u=this;(this._stream=o).pause(),o.on("data",function(l){u.push({data:l,meta:{percent:0}})}).on("error",function(l){u.isPaused?this.generatedError=l:u.error(l)}).on("end",function(){u.isPaused?u._upstreamEnded=!0:u.end()})},s.prototype.pause=function(){return!!r.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!r.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},w.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(n,w,m){var t=n("readable-stream").Readable;function r(s,o,u){t.call(this,o),this._helper=s;var l=this;s.on("data",function(h,g){l.push(h)||l._helper.pause(),u&&u(g)}).on("error",function(h){l.emit("error",h)}).on("end",function(){l.push(null)})}n("../utils").inherits(r,t),r.prototype._read=function(){this._helper.resume()},w.exports=r},{"../utils":32,"readable-stream":16}],14:[function(n,w,m){w.exports={isNode:typeof Buffer<"u",newBufferFrom:function(t,r){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(t,r);if(typeof t=="number")throw new Error('The "data" argument must not be a number');return new Buffer(t,r)},allocBuffer:function(t){if(Buffer.alloc)return Buffer.alloc(t);var r=new Buffer(t);return r.fill(0),r},isBuffer:function(t){return Buffer.isBuffer(t)},isStream:function(t){return t&&typeof t.on=="function"&&typeof t.pause=="function"&&typeof t.resume=="function"}}},{}],15:[function(n,w,m){function t(x,R,D){var O,k=s.getTypeOf(R),M=s.extend(D||{},l);M.date=M.date||new Date,M.compression!==null&&(M.compression=M.compression.toUpperCase()),typeof M.unixPermissions=="string"&&(M.unixPermissions=parseInt(M.unixPermissions,8)),M.unixPermissions&&16384&M.unixPermissions&&(M.dir=!0),M.dosPermissions&&16&M.dosPermissions&&(M.dir=!0),M.dir&&(x=d(x)),M.createFolders&&(O=p(x))&&v.call(this,O,!0);var q=k==="string"&&M.binary===!1&&M.base64===!1;D&&D.binary!==void 0||(M.binary=!q),(R instanceof h&&R.uncompressedSize===0||M.dir||!R||R.length===0)&&(M.base64=!1,M.binary=!0,R="",M.compression="STORE",k="string");var y=null;y=R instanceof h||R instanceof o?R:f.isNode&&f.isStream(R)?new i(x,R):s.prepareContent(x,R,M.binary,M.optimizedBinaryString,M.base64);var N=new g(x,y,M);this.files[x]=N}var r=n("./utf8"),s=n("./utils"),o=n("./stream/GenericWorker"),u=n("./stream/StreamHelper"),l=n("./defaults"),h=n("./compressedObject"),g=n("./zipObject"),c=n("./generate"),f=n("./nodejsUtils"),i=n("./nodejs/NodejsStreamInputAdapter"),p=function(x){x.slice(-1)==="/"&&(x=x.substring(0,x.length-1));var R=x.lastIndexOf("/");return 0<R?x.substring(0,R):""},d=function(x){return x.slice(-1)!=="/"&&(x+="/"),x},v=function(x,R){return R=R!==void 0?R:l.createFolders,x=d(x),this.files[x]||t.call(this,x,null,{dir:!0,createFolders:R}),this.files[x]};function E(x){return Object.prototype.toString.call(x)==="[object RegExp]"}var I={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(x){var R,D,O;for(R in this.files)O=this.files[R],(D=R.slice(this.root.length,R.length))&&R.slice(0,this.root.length)===this.root&&x(D,O)},filter:function(x){var R=[];return this.forEach(function(D,O){x(D,O)&&R.push(O)}),R},file:function(x,R,D){if(arguments.length!==1)return x=this.root+x,t.call(this,x,R,D),this;if(E(x)){var O=x;return this.filter(function(M,q){return!q.dir&&O.test(M)})}var k=this.files[this.root+x];return k&&!k.dir?k:null},folder:function(x){if(!x)return this;if(E(x))return this.filter(function(k,M){return M.dir&&x.test(k)});var R=this.root+x,D=v.call(this,R),O=this.clone();return O.root=D.name,O},remove:function(x){x=this.root+x;var R=this.files[x];if(R||(x.slice(-1)!=="/"&&(x+="/"),R=this.files[x]),R&&!R.dir)delete this.files[x];else for(var D=this.filter(function(k,M){return M.name.slice(0,x.length)===x}),O=0;O<D.length;O++)delete this.files[D[O].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(x){var R,D={};try{if((D=s.extend(x||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:r.utf8encode})).type=D.type.toLowerCase(),D.compression=D.compression.toUpperCase(),D.type==="binarystring"&&(D.type="string"),!D.type)throw new Error("No output type specified.");s.checkSupport(D.type),D.platform!=="darwin"&&D.platform!=="freebsd"&&D.platform!=="linux"&&D.platform!=="sunos"||(D.platform="UNIX"),D.platform==="win32"&&(D.platform="DOS");var O=D.comment||this.comment||"";R=c.generateWorker(this,D,O)}catch(k){(R=new o("error")).error(k)}return new u(R,D.type||"string",D.mimeType)},generateAsync:function(x,R){return this.generateInternalStream(x).accumulate(R)},generateNodeStream:function(x,R){return(x=x||{}).type||(x.type="nodebuffer"),this.generateInternalStream(x).toNodejsStream(R)}};w.exports=I},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(n,w,m){w.exports=n("stream")},{stream:void 0}],17:[function(n,w,m){var t=n("./DataReader");function r(s){t.call(this,s);for(var o=0;o<this.data.length;o++)s[o]=255&s[o]}n("../utils").inherits(r,t),r.prototype.byteAt=function(s){return this.data[this.zero+s]},r.prototype.lastIndexOfSignature=function(s){for(var o=s.charCodeAt(0),u=s.charCodeAt(1),l=s.charCodeAt(2),h=s.charCodeAt(3),g=this.length-4;0<=g;--g)if(this.data[g]===o&&this.data[g+1]===u&&this.data[g+2]===l&&this.data[g+3]===h)return g-this.zero;return-1},r.prototype.readAndCheckSignature=function(s){var o=s.charCodeAt(0),u=s.charCodeAt(1),l=s.charCodeAt(2),h=s.charCodeAt(3),g=this.readData(4);return o===g[0]&&u===g[1]&&l===g[2]&&h===g[3]},r.prototype.readData=function(s){if(this.checkOffset(s),s===0)return[];var o=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,o},w.exports=r},{"../utils":32,"./DataReader":18}],18:[function(n,w,m){var t=n("../utils");function r(s){this.data=s,this.length=s.length,this.index=0,this.zero=0}r.prototype={checkOffset:function(s){this.checkIndex(this.index+s)},checkIndex:function(s){if(this.length<this.zero+s||s<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+s+"). Corrupted zip ?")},setIndex:function(s){this.checkIndex(s),this.index=s},skip:function(s){this.setIndex(this.index+s)},byteAt:function(){},readInt:function(s){var o,u=0;for(this.checkOffset(s),o=this.index+s-1;o>=this.index;o--)u=(u<<8)+this.byteAt(o);return this.index+=s,u},readString:function(s){return t.transformTo("string",this.readData(s))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var s=this.readInt(4);return new Date(Date.UTC(1980+(s>>25&127),(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(31&s)<<1))}},w.exports=r},{"../utils":32}],19:[function(n,w,m){var t=n("./Uint8ArrayReader");function r(s){t.call(this,s)}n("../utils").inherits(r,t),r.prototype.readData=function(s){this.checkOffset(s);var o=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,o},w.exports=r},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(n,w,m){var t=n("./DataReader");function r(s){t.call(this,s)}n("../utils").inherits(r,t),r.prototype.byteAt=function(s){return this.data.charCodeAt(this.zero+s)},r.prototype.lastIndexOfSignature=function(s){return this.data.lastIndexOf(s)-this.zero},r.prototype.readAndCheckSignature=function(s){return s===this.readData(4)},r.prototype.readData=function(s){this.checkOffset(s);var o=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,o},w.exports=r},{"../utils":32,"./DataReader":18}],21:[function(n,w,m){var t=n("./ArrayReader");function r(s){t.call(this,s)}n("../utils").inherits(r,t),r.prototype.readData=function(s){if(this.checkOffset(s),s===0)return new Uint8Array(0);var o=this.data.subarray(this.zero+this.index,this.zero+this.index+s);return this.index+=s,o},w.exports=r},{"../utils":32,"./ArrayReader":17}],22:[function(n,w,m){var t=n("../utils"),r=n("../support"),s=n("./ArrayReader"),o=n("./StringReader"),u=n("./NodeBufferReader"),l=n("./Uint8ArrayReader");w.exports=function(h){var g=t.getTypeOf(h);return t.checkSupport(g),g!=="string"||r.uint8array?g==="nodebuffer"?new u(h):r.uint8array?new l(t.transformTo("uint8array",h)):new s(t.transformTo("array",h)):new o(h)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(n,w,m){m.LOCAL_FILE_HEADER="PK",m.CENTRAL_FILE_HEADER="PK",m.CENTRAL_DIRECTORY_END="PK",m.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",m.ZIP64_CENTRAL_DIRECTORY_END="PK",m.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(n,w,m){var t=n("./GenericWorker"),r=n("../utils");function s(o){t.call(this,"ConvertWorker to "+o),this.destType=o}r.inherits(s,t),s.prototype.processChunk=function(o){this.push({data:r.transformTo(this.destType,o.data),meta:o.meta})},w.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(n,w,m){var t=n("./GenericWorker"),r=n("../crc32");function s(){t.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}n("../utils").inherits(s,t),s.prototype.processChunk=function(o){this.streamInfo.crc32=r(o.data,this.streamInfo.crc32||0),this.push(o)},w.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(n,w,m){var t=n("../utils"),r=n("./GenericWorker");function s(o){r.call(this,"DataLengthProbe for "+o),this.propName=o,this.withStreamInfo(o,0)}t.inherits(s,r),s.prototype.processChunk=function(o){if(o){var u=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=u+o.data.length}r.prototype.processChunk.call(this,o)},w.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(n,w,m){var t=n("../utils"),r=n("./GenericWorker");function s(o){r.call(this,"DataWorker");var u=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,o.then(function(l){u.dataIsReady=!0,u.data=l,u.max=l&&l.length||0,u.type=t.getTypeOf(l),u.isPaused||u._tickAndRepeat()},function(l){u.error(l)})}t.inherits(s,r),s.prototype.cleanUp=function(){r.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!r.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,t.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(t.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var o=null,u=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":o=this.data.substring(this.index,u);break;case"uint8array":o=this.data.subarray(this.index,u);break;case"array":case"nodebuffer":o=this.data.slice(this.index,u)}return this.index=u,this.push({data:o,meta:{percent:this.max?this.index/this.max*100:0}})},w.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(n,w,m){function t(r){this.name=r||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}t.prototype={push:function(r){this.emit("data",r)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(r){this.emit("error",r)}return!0},error:function(r){return!this.isFinished&&(this.isPaused?this.generatedError=r:(this.isFinished=!0,this.emit("error",r),this.previous&&this.previous.error(r),this.cleanUp()),!0)},on:function(r,s){return this._listeners[r].push(s),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(r,s){if(this._listeners[r])for(var o=0;o<this._listeners[r].length;o++)this._listeners[r][o].call(this,s)},pipe:function(r){return r.registerPrevious(this)},registerPrevious:function(r){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=r.streamInfo,this.mergeStreamInfo(),this.previous=r;var s=this;return r.on("data",function(o){s.processChunk(o)}),r.on("end",function(){s.end()}),r.on("error",function(o){s.error(o)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var r=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),r=!0),this.previous&&this.previous.resume(),!r},flush:function(){},processChunk:function(r){this.push(r)},withStreamInfo:function(r,s){return this.extraStreamInfo[r]=s,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var r in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,r)&&(this.streamInfo[r]=this.extraStreamInfo[r])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var r="Worker "+this.name;return this.previous?this.previous+" -> "+r:r}},w.exports=t},{}],29:[function(n,w,m){var t=n("../utils"),r=n("./ConvertWorker"),s=n("./GenericWorker"),o=n("../base64"),u=n("../support"),l=n("../external"),h=null;if(u.nodestream)try{h=n("../nodejs/NodejsStreamOutputAdapter")}catch{}function g(f,i){return new l.Promise(function(p,d){var v=[],E=f._internalType,I=f._outputType,x=f._mimeType;f.on("data",function(R,D){v.push(R),i&&i(D)}).on("error",function(R){v=[],d(R)}).on("end",function(){try{var R=function(D,O,k){switch(D){case"blob":return t.newBlob(t.transformTo("arraybuffer",O),k);case"base64":return o.encode(O);default:return t.transformTo(D,O)}}(I,function(D,O){var k,M=0,q=null,y=0;for(k=0;k<O.length;k++)y+=O[k].length;switch(D){case"string":return O.join("");case"array":return Array.prototype.concat.apply([],O);case"uint8array":for(q=new Uint8Array(y),k=0;k<O.length;k++)q.set(O[k],M),M+=O[k].length;return q;case"nodebuffer":return Buffer.concat(O);default:throw new Error("concat : unsupported type '"+D+"'")}}(E,v),x);p(R)}catch(D){d(D)}v=[]}).resume()})}function c(f,i,p){var d=i;switch(i){case"blob":case"arraybuffer":d="uint8array";break;case"base64":d="string"}try{this._internalType=d,this._outputType=i,this._mimeType=p,t.checkSupport(d),this._worker=f.pipe(new r(d)),f.lock()}catch(v){this._worker=new s("error"),this._worker.error(v)}}c.prototype={accumulate:function(f){return g(this,f)},on:function(f,i){var p=this;return f==="data"?this._worker.on(f,function(d){i.call(p,d.data,d.meta)}):this._worker.on(f,function(){t.delay(i,arguments,p)}),this},resume:function(){return t.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(f){if(t.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new h(this,{objectMode:this._outputType!=="nodebuffer"},f)}},w.exports=c},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(n,w,m){if(m.base64=!0,m.array=!0,m.string=!0,m.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",m.nodebuffer=typeof Buffer<"u",m.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")m.blob=!1;else{var t=new ArrayBuffer(0);try{m.blob=new Blob([t],{type:"application/zip"}).size===0}catch{try{var r=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);r.append(t),m.blob=r.getBlob("application/zip").size===0}catch{m.blob=!1}}}try{m.nodestream=!!n("readable-stream").Readable}catch{m.nodestream=!1}},{"readable-stream":16}],31:[function(n,w,m){for(var t=n("./utils"),r=n("./support"),s=n("./nodejsUtils"),o=n("./stream/GenericWorker"),u=new Array(256),l=0;l<256;l++)u[l]=252<=l?6:248<=l?5:240<=l?4:224<=l?3:192<=l?2:1;u[254]=u[254]=1;function h(){o.call(this,"utf-8 decode"),this.leftOver=null}function g(){o.call(this,"utf-8 encode")}m.utf8encode=function(c){return r.nodebuffer?s.newBufferFrom(c,"utf-8"):function(f){var i,p,d,v,E,I=f.length,x=0;for(v=0;v<I;v++)(64512&(p=f.charCodeAt(v)))==55296&&v+1<I&&(64512&(d=f.charCodeAt(v+1)))==56320&&(p=65536+(p-55296<<10)+(d-56320),v++),x+=p<128?1:p<2048?2:p<65536?3:4;for(i=r.uint8array?new Uint8Array(x):new Array(x),v=E=0;E<x;v++)(64512&(p=f.charCodeAt(v)))==55296&&v+1<I&&(64512&(d=f.charCodeAt(v+1)))==56320&&(p=65536+(p-55296<<10)+(d-56320),v++),p<128?i[E++]=p:(p<2048?i[E++]=192|p>>>6:(p<65536?i[E++]=224|p>>>12:(i[E++]=240|p>>>18,i[E++]=128|p>>>12&63),i[E++]=128|p>>>6&63),i[E++]=128|63&p);return i}(c)},m.utf8decode=function(c){return r.nodebuffer?t.transformTo("nodebuffer",c).toString("utf-8"):function(f){var i,p,d,v,E=f.length,I=new Array(2*E);for(i=p=0;i<E;)if((d=f[i++])<128)I[p++]=d;else if(4<(v=u[d]))I[p++]=65533,i+=v-1;else{for(d&=v===2?31:v===3?15:7;1<v&&i<E;)d=d<<6|63&f[i++],v--;1<v?I[p++]=65533:d<65536?I[p++]=d:(d-=65536,I[p++]=55296|d>>10&1023,I[p++]=56320|1023&d)}return I.length!==p&&(I.subarray?I=I.subarray(0,p):I.length=p),t.applyFromCharCode(I)}(c=t.transformTo(r.uint8array?"uint8array":"array",c))},t.inherits(h,o),h.prototype.processChunk=function(c){var f=t.transformTo(r.uint8array?"uint8array":"array",c.data);if(this.leftOver&&this.leftOver.length){if(r.uint8array){var i=f;(f=new Uint8Array(i.length+this.leftOver.length)).set(this.leftOver,0),f.set(i,this.leftOver.length)}else f=this.leftOver.concat(f);this.leftOver=null}var p=function(v,E){var I;for((E=E||v.length)>v.length&&(E=v.length),I=E-1;0<=I&&(192&v[I])==128;)I--;return I<0||I===0?E:I+u[v[I]]>E?I:E}(f),d=f;p!==f.length&&(r.uint8array?(d=f.subarray(0,p),this.leftOver=f.subarray(p,f.length)):(d=f.slice(0,p),this.leftOver=f.slice(p,f.length))),this.push({data:m.utf8decode(d),meta:c.meta})},h.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:m.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},m.Utf8DecodeWorker=h,t.inherits(g,o),g.prototype.processChunk=function(c){this.push({data:m.utf8encode(c.data),meta:c.meta})},m.Utf8EncodeWorker=g},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(n,w,m){var t=n("./support"),r=n("./base64"),s=n("./nodejsUtils"),o=n("./external");function u(i){return i}function l(i,p){for(var d=0;d<i.length;++d)p[d]=255&i.charCodeAt(d);return p}n("setimmediate"),m.newBlob=function(i,p){m.checkSupport("blob");try{return new Blob([i],{type:p})}catch{try{var d=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return d.append(i),d.getBlob(p)}catch{throw new Error("Bug : can't construct the Blob.")}}};var h={stringifyByChunk:function(i,p,d){var v=[],E=0,I=i.length;if(I<=d)return String.fromCharCode.apply(null,i);for(;E<I;)p==="array"||p==="nodebuffer"?v.push(String.fromCharCode.apply(null,i.slice(E,Math.min(E+d,I)))):v.push(String.fromCharCode.apply(null,i.subarray(E,Math.min(E+d,I)))),E+=d;return v.join("")},stringifyByChar:function(i){for(var p="",d=0;d<i.length;d++)p+=String.fromCharCode(i[d]);return p},applyCanBeUsed:{uint8array:function(){try{return t.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}}(),nodebuffer:function(){try{return t.nodebuffer&&String.fromCharCode.apply(null,s.allocBuffer(1)).length===1}catch{return!1}}()}};function g(i){var p=65536,d=m.getTypeOf(i),v=!0;if(d==="uint8array"?v=h.applyCanBeUsed.uint8array:d==="nodebuffer"&&(v=h.applyCanBeUsed.nodebuffer),v)for(;1<p;)try{return h.stringifyByChunk(i,d,p)}catch{p=Math.floor(p/2)}return h.stringifyByChar(i)}function c(i,p){for(var d=0;d<i.length;d++)p[d]=i[d];return p}m.applyFromCharCode=g;var f={};f.string={string:u,array:function(i){return l(i,new Array(i.length))},arraybuffer:function(i){return f.string.uint8array(i).buffer},uint8array:function(i){return l(i,new Uint8Array(i.length))},nodebuffer:function(i){return l(i,s.allocBuffer(i.length))}},f.array={string:g,array:u,arraybuffer:function(i){return new Uint8Array(i).buffer},uint8array:function(i){return new Uint8Array(i)},nodebuffer:function(i){return s.newBufferFrom(i)}},f.arraybuffer={string:function(i){return g(new Uint8Array(i))},array:function(i){return c(new Uint8Array(i),new Array(i.byteLength))},arraybuffer:u,uint8array:function(i){return new Uint8Array(i)},nodebuffer:function(i){return s.newBufferFrom(new Uint8Array(i))}},f.uint8array={string:g,array:function(i){return c(i,new Array(i.length))},arraybuffer:function(i){return i.buffer},uint8array:u,nodebuffer:function(i){return s.newBufferFrom(i)}},f.nodebuffer={string:g,array:function(i){return c(i,new Array(i.length))},arraybuffer:function(i){return f.nodebuffer.uint8array(i).buffer},uint8array:function(i){return c(i,new Uint8Array(i.length))},nodebuffer:u},m.transformTo=function(i,p){if(p=p||"",!i)return p;m.checkSupport(i);var d=m.getTypeOf(p);return f[d][i](p)},m.resolve=function(i){for(var p=i.split("/"),d=[],v=0;v<p.length;v++){var E=p[v];E==="."||E===""&&v!==0&&v!==p.length-1||(E===".."?d.pop():d.push(E))}return d.join("/")},m.getTypeOf=function(i){return typeof i=="string"?"string":Object.prototype.toString.call(i)==="[object Array]"?"array":t.nodebuffer&&s.isBuffer(i)?"nodebuffer":t.uint8array&&i instanceof Uint8Array?"uint8array":t.arraybuffer&&i instanceof ArrayBuffer?"arraybuffer":void 0},m.checkSupport=function(i){if(!t[i.toLowerCase()])throw new Error(i+" is not supported by this platform")},m.MAX_VALUE_16BITS=65535,m.MAX_VALUE_32BITS=-1,m.pretty=function(i){var p,d,v="";for(d=0;d<(i||"").length;d++)v+="\\x"+((p=i.charCodeAt(d))<16?"0":"")+p.toString(16).toUpperCase();return v},m.delay=function(i,p,d){setImmediate(function(){i.apply(d||null,p||[])})},m.inherits=function(i,p){function d(){}d.prototype=p.prototype,i.prototype=new d},m.extend=function(){var i,p,d={};for(i=0;i<arguments.length;i++)for(p in arguments[i])Object.prototype.hasOwnProperty.call(arguments[i],p)&&d[p]===void 0&&(d[p]=arguments[i][p]);return d},m.prepareContent=function(i,p,d,v,E){return o.Promise.resolve(p).then(function(I){return t.blob&&(I instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(I))!==-1)&&typeof FileReader<"u"?new o.Promise(function(x,R){var D=new FileReader;D.onload=function(O){x(O.target.result)},D.onerror=function(O){R(O.target.error)},D.readAsArrayBuffer(I)}):I}).then(function(I){var x=m.getTypeOf(I);return x?(x==="arraybuffer"?I=m.transformTo("uint8array",I):x==="string"&&(E?I=r.decode(I):d&&v!==!0&&(I=function(R){return l(R,t.uint8array?new Uint8Array(R.length):new Array(R.length))}(I))),I):o.Promise.reject(new Error("Can't read the data of '"+i+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(n,w,m){var t=n("./reader/readerFor"),r=n("./utils"),s=n("./signature"),o=n("./zipEntry"),u=n("./support");function l(h){this.files=[],this.loadOptions=h}l.prototype={checkSignature:function(h){if(!this.reader.readAndCheckSignature(h)){this.reader.index-=4;var g=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+r.pretty(g)+", expected "+r.pretty(h)+")")}},isSignature:function(h,g){var c=this.reader.index;this.reader.setIndex(h);var f=this.reader.readString(4)===g;return this.reader.setIndex(c),f},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var h=this.reader.readData(this.zipCommentLength),g=u.uint8array?"uint8array":"array",c=r.transformTo(g,h);this.zipComment=this.loadOptions.decodeFileName(c)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var h,g,c,f=this.zip64EndOfCentralSize-44;0<f;)h=this.reader.readInt(2),g=this.reader.readInt(4),c=this.reader.readData(g),this.zip64ExtensibleData[h]={id:h,length:g,value:c}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var h,g;for(h=0;h<this.files.length;h++)g=this.files[h],this.reader.setIndex(g.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),g.readLocalPart(this.reader),g.handleUTF8(),g.processAttributes()},readCentralDir:function(){var h;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(h=new o({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(h);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var h=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(h<0)throw this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(h);var g=h;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===r.MAX_VALUE_16BITS||this.diskWithCentralDirStart===r.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===r.MAX_VALUE_16BITS||this.centralDirRecords===r.MAX_VALUE_16BITS||this.centralDirSize===r.MAX_VALUE_32BITS||this.centralDirOffset===r.MAX_VALUE_32BITS){if(this.zip64=!0,(h=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(h),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var c=this.centralDirOffset+this.centralDirSize;this.zip64&&(c+=20,c+=12+this.zip64EndOfCentralSize);var f=g-c;if(0<f)this.isSignature(g,s.CENTRAL_FILE_HEADER)||(this.reader.zero=f);else if(f<0)throw new Error("Corrupted zip: missing "+Math.abs(f)+" bytes.")},prepareReader:function(h){this.reader=t(h)},load:function(h){this.prepareReader(h),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},w.exports=l},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(n,w,m){var t=n("./reader/readerFor"),r=n("./utils"),s=n("./compressedObject"),o=n("./crc32"),u=n("./utf8"),l=n("./compressions"),h=n("./support");function g(c,f){this.options=c,this.loadOptions=f}g.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(c){var f,i;if(c.skip(22),this.fileNameLength=c.readInt(2),i=c.readInt(2),this.fileName=c.readData(this.fileNameLength),c.skip(i),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((f=function(p){for(var d in l)if(Object.prototype.hasOwnProperty.call(l,d)&&l[d].magic===p)return l[d];return null}(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+r.pretty(this.compressionMethod)+" unknown (inner file : "+r.transformTo("string",this.fileName)+")");this.decompressed=new s(this.compressedSize,this.uncompressedSize,this.crc32,f,c.readData(this.compressedSize))},readCentralPart:function(c){this.versionMadeBy=c.readInt(2),c.skip(2),this.bitFlag=c.readInt(2),this.compressionMethod=c.readString(2),this.date=c.readDate(),this.crc32=c.readInt(4),this.compressedSize=c.readInt(4),this.uncompressedSize=c.readInt(4);var f=c.readInt(2);if(this.extraFieldsLength=c.readInt(2),this.fileCommentLength=c.readInt(2),this.diskNumberStart=c.readInt(2),this.internalFileAttributes=c.readInt(2),this.externalFileAttributes=c.readInt(4),this.localHeaderOffset=c.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");c.skip(f),this.readExtraFields(c),this.parseZIP64ExtraField(c),this.fileComment=c.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var c=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),c==0&&(this.dosPermissions=63&this.externalFileAttributes),c==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var c=t(this.extraFields[1].value);this.uncompressedSize===r.MAX_VALUE_32BITS&&(this.uncompressedSize=c.readInt(8)),this.compressedSize===r.MAX_VALUE_32BITS&&(this.compressedSize=c.readInt(8)),this.localHeaderOffset===r.MAX_VALUE_32BITS&&(this.localHeaderOffset=c.readInt(8)),this.diskNumberStart===r.MAX_VALUE_32BITS&&(this.diskNumberStart=c.readInt(4))}},readExtraFields:function(c){var f,i,p,d=c.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});c.index+4<d;)f=c.readInt(2),i=c.readInt(2),p=c.readData(i),this.extraFields[f]={id:f,length:i,value:p};c.setIndex(d)},handleUTF8:function(){var c=h.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=u.utf8decode(this.fileName),this.fileCommentStr=u.utf8decode(this.fileComment);else{var f=this.findExtraFieldUnicodePath();if(f!==null)this.fileNameStr=f;else{var i=r.transformTo(c,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(i)}var p=this.findExtraFieldUnicodeComment();if(p!==null)this.fileCommentStr=p;else{var d=r.transformTo(c,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(d)}}},findExtraFieldUnicodePath:function(){var c=this.extraFields[28789];if(c){var f=t(c.value);return f.readInt(1)!==1||o(this.fileName)!==f.readInt(4)?null:u.utf8decode(f.readData(c.length-5))}return null},findExtraFieldUnicodeComment:function(){var c=this.extraFields[25461];if(c){var f=t(c.value);return f.readInt(1)!==1||o(this.fileComment)!==f.readInt(4)?null:u.utf8decode(f.readData(c.length-5))}return null}},w.exports=g},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(n,w,m){function t(f,i,p){this.name=f,this.dir=p.dir,this.date=p.date,this.comment=p.comment,this.unixPermissions=p.unixPermissions,this.dosPermissions=p.dosPermissions,this._data=i,this._dataBinary=p.binary,this.options={compression:p.compression,compressionOptions:p.compressionOptions}}var r=n("./stream/StreamHelper"),s=n("./stream/DataWorker"),o=n("./utf8"),u=n("./compressedObject"),l=n("./stream/GenericWorker");t.prototype={internalStream:function(f){var i=null,p="string";try{if(!f)throw new Error("No output type specified.");var d=(p=f.toLowerCase())==="string"||p==="text";p!=="binarystring"&&p!=="text"||(p="string"),i=this._decompressWorker();var v=!this._dataBinary;v&&!d&&(i=i.pipe(new o.Utf8EncodeWorker)),!v&&d&&(i=i.pipe(new o.Utf8DecodeWorker))}catch(E){(i=new l("error")).error(E)}return new r(i,p,"")},async:function(f,i){return this.internalStream(f).accumulate(i)},nodeStream:function(f,i){return this.internalStream(f||"nodebuffer").toNodejsStream(i)},_compressWorker:function(f,i){if(this._data instanceof u&&this._data.compression.magic===f.magic)return this._data.getCompressedWorker();var p=this._decompressWorker();return this._dataBinary||(p=p.pipe(new o.Utf8EncodeWorker)),u.createWorkerFrom(p,f,i)},_decompressWorker:function(){return this._data instanceof u?this._data.getContentWorker():this._data instanceof l?this._data:new s(this._data)}};for(var h=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],g=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},c=0;c<h.length;c++)t.prototype[h[c]]=g;w.exports=t},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(n,w,m){(function(t){var r,s,o=t.MutationObserver||t.WebKitMutationObserver;if(o){var u=0,l=new o(f),h=t.document.createTextNode("");l.observe(h,{characterData:!0}),r=function(){h.data=u=++u%2}}else if(t.setImmediate||t.MessageChannel===void 0)r="document"in t&&"onreadystatechange"in t.document.createElement("script")?function(){var i=t.document.createElement("script");i.onreadystatechange=function(){f(),i.onreadystatechange=null,i.parentNode.removeChild(i),i=null},t.document.documentElement.appendChild(i)}:function(){setTimeout(f,0)};else{var g=new t.MessageChannel;g.port1.onmessage=f,r=function(){g.port2.postMessage(0)}}var c=[];function f(){var i,p;s=!0;for(var d=c.length;d;){for(p=c,c=[],i=-1;++i<d;)p[i]();d=c.length}s=!1}w.exports=function(i){c.push(i)!==1||s||r()}}).call(this,typeof wt<"u"?wt:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(n,w,m){var t=n("immediate");function r(){}var s={},o=["REJECTED"],u=["FULFILLED"],l=["PENDING"];function h(d){if(typeof d!="function")throw new TypeError("resolver must be a function");this.state=l,this.queue=[],this.outcome=void 0,d!==r&&i(this,d)}function g(d,v,E){this.promise=d,typeof v=="function"&&(this.onFulfilled=v,this.callFulfilled=this.otherCallFulfilled),typeof E=="function"&&(this.onRejected=E,this.callRejected=this.otherCallRejected)}function c(d,v,E){t(function(){var I;try{I=v(E)}catch(x){return s.reject(d,x)}I===d?s.reject(d,new TypeError("Cannot resolve promise with itself")):s.resolve(d,I)})}function f(d){var v=d&&d.then;if(d&&(typeof d=="object"||typeof d=="function")&&typeof v=="function")return function(){v.apply(d,arguments)}}function i(d,v){var E=!1;function I(D){E||(E=!0,s.reject(d,D))}function x(D){E||(E=!0,s.resolve(d,D))}var R=p(function(){v(x,I)});R.status==="error"&&I(R.value)}function p(d,v){var E={};try{E.value=d(v),E.status="success"}catch(I){E.status="error",E.value=I}return E}(w.exports=h).prototype.finally=function(d){if(typeof d!="function")return this;var v=this.constructor;return this.then(function(E){return v.resolve(d()).then(function(){return E})},function(E){return v.resolve(d()).then(function(){throw E})})},h.prototype.catch=function(d){return this.then(null,d)},h.prototype.then=function(d,v){if(typeof d!="function"&&this.state===u||typeof v!="function"&&this.state===o)return this;var E=new this.constructor(r);return this.state!==l?c(E,this.state===u?d:v,this.outcome):this.queue.push(new g(E,d,v)),E},g.prototype.callFulfilled=function(d){s.resolve(this.promise,d)},g.prototype.otherCallFulfilled=function(d){c(this.promise,this.onFulfilled,d)},g.prototype.callRejected=function(d){s.reject(this.promise,d)},g.prototype.otherCallRejected=function(d){c(this.promise,this.onRejected,d)},s.resolve=function(d,v){var E=p(f,v);if(E.status==="error")return s.reject(d,E.value);var I=E.value;if(I)i(d,I);else{d.state=u,d.outcome=v;for(var x=-1,R=d.queue.length;++x<R;)d.queue[x].callFulfilled(v)}return d},s.reject=function(d,v){d.state=o,d.outcome=v;for(var E=-1,I=d.queue.length;++E<I;)d.queue[E].callRejected(v);return d},h.resolve=function(d){return d instanceof this?d:s.resolve(new this(r),d)},h.reject=function(d){var v=new this(r);return s.reject(v,d)},h.all=function(d){var v=this;if(Object.prototype.toString.call(d)!=="[object Array]")return this.reject(new TypeError("must be an array"));var E=d.length,I=!1;if(!E)return this.resolve([]);for(var x=new Array(E),R=0,D=-1,O=new this(r);++D<E;)k(d[D],D);return O;function k(M,q){v.resolve(M).then(function(y){x[q]=y,++R!==E||I||(I=!0,s.resolve(O,x))},function(y){I||(I=!0,s.reject(O,y))})}},h.race=function(d){var v=this;if(Object.prototype.toString.call(d)!=="[object Array]")return this.reject(new TypeError("must be an array"));var E=d.length,I=!1;if(!E)return this.resolve([]);for(var x=-1,R=new this(r);++x<E;)D=d[x],v.resolve(D).then(function(O){I||(I=!0,s.resolve(R,O))},function(O){I||(I=!0,s.reject(R,O))});var D;return R}},{immediate:36}],38:[function(n,w,m){var t={};(0,n("./lib/utils/common").assign)(t,n("./lib/deflate"),n("./lib/inflate"),n("./lib/zlib/constants")),w.exports=t},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(n,w,m){var t=n("./zlib/deflate"),r=n("./utils/common"),s=n("./utils/strings"),o=n("./zlib/messages"),u=n("./zlib/zstream"),l=Object.prototype.toString,h=0,g=-1,c=0,f=8;function i(d){if(!(this instanceof i))return new i(d);this.options=r.assign({level:g,method:f,chunkSize:16384,windowBits:15,memLevel:8,strategy:c,to:""},d||{});var v=this.options;v.raw&&0<v.windowBits?v.windowBits=-v.windowBits:v.gzip&&0<v.windowBits&&v.windowBits<16&&(v.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new u,this.strm.avail_out=0;var E=t.deflateInit2(this.strm,v.level,v.method,v.windowBits,v.memLevel,v.strategy);if(E!==h)throw new Error(o[E]);if(v.header&&t.deflateSetHeader(this.strm,v.header),v.dictionary){var I;if(I=typeof v.dictionary=="string"?s.string2buf(v.dictionary):l.call(v.dictionary)==="[object ArrayBuffer]"?new Uint8Array(v.dictionary):v.dictionary,(E=t.deflateSetDictionary(this.strm,I))!==h)throw new Error(o[E]);this._dict_set=!0}}function p(d,v){var E=new i(v);if(E.push(d,!0),E.err)throw E.msg||o[E.err];return E.result}i.prototype.push=function(d,v){var E,I,x=this.strm,R=this.options.chunkSize;if(this.ended)return!1;I=v===~~v?v:v===!0?4:0,typeof d=="string"?x.input=s.string2buf(d):l.call(d)==="[object ArrayBuffer]"?x.input=new Uint8Array(d):x.input=d,x.next_in=0,x.avail_in=x.input.length;do{if(x.avail_out===0&&(x.output=new r.Buf8(R),x.next_out=0,x.avail_out=R),(E=t.deflate(x,I))!==1&&E!==h)return this.onEnd(E),!(this.ended=!0);x.avail_out!==0&&(x.avail_in!==0||I!==4&&I!==2)||(this.options.to==="string"?this.onData(s.buf2binstring(r.shrinkBuf(x.output,x.next_out))):this.onData(r.shrinkBuf(x.output,x.next_out)))}while((0<x.avail_in||x.avail_out===0)&&E!==1);return I===4?(E=t.deflateEnd(this.strm),this.onEnd(E),this.ended=!0,E===h):I!==2||(this.onEnd(h),!(x.avail_out=0))},i.prototype.onData=function(d){this.chunks.push(d)},i.prototype.onEnd=function(d){d===h&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=r.flattenChunks(this.chunks)),this.chunks=[],this.err=d,this.msg=this.strm.msg},m.Deflate=i,m.deflate=p,m.deflateRaw=function(d,v){return(v=v||{}).raw=!0,p(d,v)},m.gzip=function(d,v){return(v=v||{}).gzip=!0,p(d,v)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(n,w,m){var t=n("./zlib/inflate"),r=n("./utils/common"),s=n("./utils/strings"),o=n("./zlib/constants"),u=n("./zlib/messages"),l=n("./zlib/zstream"),h=n("./zlib/gzheader"),g=Object.prototype.toString;function c(i){if(!(this instanceof c))return new c(i);this.options=r.assign({chunkSize:16384,windowBits:0,to:""},i||{});var p=this.options;p.raw&&0<=p.windowBits&&p.windowBits<16&&(p.windowBits=-p.windowBits,p.windowBits===0&&(p.windowBits=-15)),!(0<=p.windowBits&&p.windowBits<16)||i&&i.windowBits||(p.windowBits+=32),15<p.windowBits&&p.windowBits<48&&!(15&p.windowBits)&&(p.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new l,this.strm.avail_out=0;var d=t.inflateInit2(this.strm,p.windowBits);if(d!==o.Z_OK)throw new Error(u[d]);this.header=new h,t.inflateGetHeader(this.strm,this.header)}function f(i,p){var d=new c(p);if(d.push(i,!0),d.err)throw d.msg||u[d.err];return d.result}c.prototype.push=function(i,p){var d,v,E,I,x,R,D=this.strm,O=this.options.chunkSize,k=this.options.dictionary,M=!1;if(this.ended)return!1;v=p===~~p?p:p===!0?o.Z_FINISH:o.Z_NO_FLUSH,typeof i=="string"?D.input=s.binstring2buf(i):g.call(i)==="[object ArrayBuffer]"?D.input=new Uint8Array(i):D.input=i,D.next_in=0,D.avail_in=D.input.length;do{if(D.avail_out===0&&(D.output=new r.Buf8(O),D.next_out=0,D.avail_out=O),(d=t.inflate(D,o.Z_NO_FLUSH))===o.Z_NEED_DICT&&k&&(R=typeof k=="string"?s.string2buf(k):g.call(k)==="[object ArrayBuffer]"?new Uint8Array(k):k,d=t.inflateSetDictionary(this.strm,R)),d===o.Z_BUF_ERROR&&M===!0&&(d=o.Z_OK,M=!1),d!==o.Z_STREAM_END&&d!==o.Z_OK)return this.onEnd(d),!(this.ended=!0);D.next_out&&(D.avail_out!==0&&d!==o.Z_STREAM_END&&(D.avail_in!==0||v!==o.Z_FINISH&&v!==o.Z_SYNC_FLUSH)||(this.options.to==="string"?(E=s.utf8border(D.output,D.next_out),I=D.next_out-E,x=s.buf2string(D.output,E),D.next_out=I,D.avail_out=O-I,I&&r.arraySet(D.output,D.output,E,I,0),this.onData(x)):this.onData(r.shrinkBuf(D.output,D.next_out)))),D.avail_in===0&&D.avail_out===0&&(M=!0)}while((0<D.avail_in||D.avail_out===0)&&d!==o.Z_STREAM_END);return d===o.Z_STREAM_END&&(v=o.Z_FINISH),v===o.Z_FINISH?(d=t.inflateEnd(this.strm),this.onEnd(d),this.ended=!0,d===o.Z_OK):v!==o.Z_SYNC_FLUSH||(this.onEnd(o.Z_OK),!(D.avail_out=0))},c.prototype.onData=function(i){this.chunks.push(i)},c.prototype.onEnd=function(i){i===o.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=r.flattenChunks(this.chunks)),this.chunks=[],this.err=i,this.msg=this.strm.msg},m.Inflate=c,m.inflate=f,m.inflateRaw=function(i,p){return(p=p||{}).raw=!0,f(i,p)},m.ungzip=f},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(n,w,m){var t=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";m.assign=function(o){for(var u=Array.prototype.slice.call(arguments,1);u.length;){var l=u.shift();if(l){if(typeof l!="object")throw new TypeError(l+"must be non-object");for(var h in l)l.hasOwnProperty(h)&&(o[h]=l[h])}}return o},m.shrinkBuf=function(o,u){return o.length===u?o:o.subarray?o.subarray(0,u):(o.length=u,o)};var r={arraySet:function(o,u,l,h,g){if(u.subarray&&o.subarray)o.set(u.subarray(l,l+h),g);else for(var c=0;c<h;c++)o[g+c]=u[l+c]},flattenChunks:function(o){var u,l,h,g,c,f;for(u=h=0,l=o.length;u<l;u++)h+=o[u].length;for(f=new Uint8Array(h),u=g=0,l=o.length;u<l;u++)c=o[u],f.set(c,g),g+=c.length;return f}},s={arraySet:function(o,u,l,h,g){for(var c=0;c<h;c++)o[g+c]=u[l+c]},flattenChunks:function(o){return[].concat.apply([],o)}};m.setTyped=function(o){o?(m.Buf8=Uint8Array,m.Buf16=Uint16Array,m.Buf32=Int32Array,m.assign(m,r)):(m.Buf8=Array,m.Buf16=Array,m.Buf32=Array,m.assign(m,s))},m.setTyped(t)},{}],42:[function(n,w,m){var t=n("./common"),r=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch{r=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{s=!1}for(var o=new t.Buf8(256),u=0;u<256;u++)o[u]=252<=u?6:248<=u?5:240<=u?4:224<=u?3:192<=u?2:1;function l(h,g){if(g<65537&&(h.subarray&&s||!h.subarray&&r))return String.fromCharCode.apply(null,t.shrinkBuf(h,g));for(var c="",f=0;f<g;f++)c+=String.fromCharCode(h[f]);return c}o[254]=o[254]=1,m.string2buf=function(h){var g,c,f,i,p,d=h.length,v=0;for(i=0;i<d;i++)(64512&(c=h.charCodeAt(i)))==55296&&i+1<d&&(64512&(f=h.charCodeAt(i+1)))==56320&&(c=65536+(c-55296<<10)+(f-56320),i++),v+=c<128?1:c<2048?2:c<65536?3:4;for(g=new t.Buf8(v),i=p=0;p<v;i++)(64512&(c=h.charCodeAt(i)))==55296&&i+1<d&&(64512&(f=h.charCodeAt(i+1)))==56320&&(c=65536+(c-55296<<10)+(f-56320),i++),c<128?g[p++]=c:(c<2048?g[p++]=192|c>>>6:(c<65536?g[p++]=224|c>>>12:(g[p++]=240|c>>>18,g[p++]=128|c>>>12&63),g[p++]=128|c>>>6&63),g[p++]=128|63&c);return g},m.buf2binstring=function(h){return l(h,h.length)},m.binstring2buf=function(h){for(var g=new t.Buf8(h.length),c=0,f=g.length;c<f;c++)g[c]=h.charCodeAt(c);return g},m.buf2string=function(h,g){var c,f,i,p,d=g||h.length,v=new Array(2*d);for(c=f=0;c<d;)if((i=h[c++])<128)v[f++]=i;else if(4<(p=o[i]))v[f++]=65533,c+=p-1;else{for(i&=p===2?31:p===3?15:7;1<p&&c<d;)i=i<<6|63&h[c++],p--;1<p?v[f++]=65533:i<65536?v[f++]=i:(i-=65536,v[f++]=55296|i>>10&1023,v[f++]=56320|1023&i)}return l(v,f)},m.utf8border=function(h,g){var c;for((g=g||h.length)>h.length&&(g=h.length),c=g-1;0<=c&&(192&h[c])==128;)c--;return c<0||c===0?g:c+o[h[c]]>g?c:g}},{"./common":41}],43:[function(n,w,m){w.exports=function(t,r,s,o){for(var u=65535&t|0,l=t>>>16&65535|0,h=0;s!==0;){for(s-=h=2e3<s?2e3:s;l=l+(u=u+r[o++]|0)|0,--h;);u%=65521,l%=65521}return u|l<<16|0}},{}],44:[function(n,w,m){w.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(n,w,m){var t=function(){for(var r,s=[],o=0;o<256;o++){r=o;for(var u=0;u<8;u++)r=1&r?3988292384^r>>>1:r>>>1;s[o]=r}return s}();w.exports=function(r,s,o,u){var l=t,h=u+o;r^=-1;for(var g=u;g<h;g++)r=r>>>8^l[255&(r^s[g])];return-1^r}},{}],46:[function(n,w,m){var t,r=n("../utils/common"),s=n("./trees"),o=n("./adler32"),u=n("./crc32"),l=n("./messages"),h=0,g=4,c=0,f=-2,i=-1,p=4,d=2,v=8,E=9,I=286,x=30,R=19,D=2*I+1,O=15,k=3,M=258,q=M+k+1,y=42,N=113,a=1,B=2,ne=3,z=4;function J(e,F){return e.msg=l[F],F}function U(e){return(e<<1)-(4<e?9:0)}function ee(e){for(var F=e.length;0<=--F;)e[F]=0}function C(e){var F=e.state,L=F.pending;L>e.avail_out&&(L=e.avail_out),L!==0&&(r.arraySet(e.output,F.pending_buf,F.pending_out,L,e.next_out),e.next_out+=L,F.pending_out+=L,e.total_out+=L,e.avail_out-=L,F.pending-=L,F.pending===0&&(F.pending_out=0))}function T(e,F){s._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,F),e.block_start=e.strstart,C(e.strm)}function te(e,F){e.pending_buf[e.pending++]=F}function Y(e,F){e.pending_buf[e.pending++]=F>>>8&255,e.pending_buf[e.pending++]=255&F}function X(e,F){var L,_,b=e.max_chain_length,A=e.strstart,j=e.prev_length,W=e.nice_match,$=e.strstart>e.w_size-q?e.strstart-(e.w_size-q):0,Z=e.window,ae=e.w_mask,K=e.prev,oe=e.strstart+M,ge=Z[A+j-1],re=Z[A+j];e.prev_length>=e.good_match&&(b>>=2),W>e.lookahead&&(W=e.lookahead);do if(Z[(L=F)+j]===re&&Z[L+j-1]===ge&&Z[L]===Z[A]&&Z[++L]===Z[A+1]){A+=2,L++;do;while(Z[++A]===Z[++L]&&Z[++A]===Z[++L]&&Z[++A]===Z[++L]&&Z[++A]===Z[++L]&&Z[++A]===Z[++L]&&Z[++A]===Z[++L]&&Z[++A]===Z[++L]&&Z[++A]===Z[++L]&&A<oe);if(_=M-(oe-A),A=oe-M,j<_){if(e.match_start=F,W<=(j=_))break;ge=Z[A+j-1],re=Z[A+j]}}while((F=K[F&ae])>$&&--b!=0);return j<=e.lookahead?j:e.lookahead}function fe(e){var F,L,_,b,A,j,W,$,Z,ae,K=e.w_size;do{if(b=e.window_size-e.lookahead-e.strstart,e.strstart>=K+(K-q)){for(r.arraySet(e.window,e.window,K,K,0),e.match_start-=K,e.strstart-=K,e.block_start-=K,F=L=e.hash_size;_=e.head[--F],e.head[F]=K<=_?_-K:0,--L;);for(F=L=K;_=e.prev[--F],e.prev[F]=K<=_?_-K:0,--L;);b+=K}if(e.strm.avail_in===0)break;if(j=e.strm,W=e.window,$=e.strstart+e.lookahead,Z=b,ae=void 0,ae=j.avail_in,Z<ae&&(ae=Z),L=ae===0?0:(j.avail_in-=ae,r.arraySet(W,j.input,j.next_in,ae,$),j.state.wrap===1?j.adler=o(j.adler,W,ae,$):j.state.wrap===2&&(j.adler=u(j.adler,W,ae,$)),j.next_in+=ae,j.total_in+=ae,ae),e.lookahead+=L,e.lookahead+e.insert>=k)for(A=e.strstart-e.insert,e.ins_h=e.window[A],e.ins_h=(e.ins_h<<e.hash_shift^e.window[A+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[A+k-1])&e.hash_mask,e.prev[A&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=A,A++,e.insert--,!(e.lookahead+e.insert<k)););}while(e.lookahead<q&&e.strm.avail_in!==0)}function ke(e,F){for(var L,_;;){if(e.lookahead<q){if(fe(e),e.lookahead<q&&F===h)return a;if(e.lookahead===0)break}if(L=0,e.lookahead>=k&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+k-1])&e.hash_mask,L=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),L!==0&&e.strstart-L<=e.w_size-q&&(e.match_length=X(e,L)),e.match_length>=k)if(_=s._tr_tally(e,e.strstart-e.match_start,e.match_length-k),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=k){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+k-1])&e.hash_mask,L=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,--e.match_length!=0;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else _=s._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(_&&(T(e,!1),e.strm.avail_out===0))return a}return e.insert=e.strstart<k-1?e.strstart:k-1,F===g?(T(e,!0),e.strm.avail_out===0?ne:z):e.last_lit&&(T(e,!1),e.strm.avail_out===0)?a:B}function ce(e,F){for(var L,_,b;;){if(e.lookahead<q){if(fe(e),e.lookahead<q&&F===h)return a;if(e.lookahead===0)break}if(L=0,e.lookahead>=k&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+k-1])&e.hash_mask,L=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=k-1,L!==0&&e.prev_length<e.max_lazy_match&&e.strstart-L<=e.w_size-q&&(e.match_length=X(e,L),e.match_length<=5&&(e.strategy===1||e.match_length===k&&4096<e.strstart-e.match_start)&&(e.match_length=k-1)),e.prev_length>=k&&e.match_length<=e.prev_length){for(b=e.strstart+e.lookahead-k,_=s._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-k),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=b&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+k-1])&e.hash_mask,L=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),--e.prev_length!=0;);if(e.match_available=0,e.match_length=k-1,e.strstart++,_&&(T(e,!1),e.strm.avail_out===0))return a}else if(e.match_available){if((_=s._tr_tally(e,0,e.window[e.strstart-1]))&&T(e,!1),e.strstart++,e.lookahead--,e.strm.avail_out===0)return a}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(_=s._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<k-1?e.strstart:k-1,F===g?(T(e,!0),e.strm.avail_out===0?ne:z):e.last_lit&&(T(e,!1),e.strm.avail_out===0)?a:B}function me(e,F,L,_,b){this.good_length=e,this.max_lazy=F,this.nice_length=L,this.max_chain=_,this.func=b}function be(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new r.Buf16(2*D),this.dyn_dtree=new r.Buf16(2*(2*x+1)),this.bl_tree=new r.Buf16(2*(2*R+1)),ee(this.dyn_ltree),ee(this.dyn_dtree),ee(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new r.Buf16(O+1),this.heap=new r.Buf16(2*I+1),ee(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new r.Buf16(2*I+1),ee(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Ae(e){var F;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=d,(F=e.state).pending=0,F.pending_out=0,F.wrap<0&&(F.wrap=-F.wrap),F.status=F.wrap?y:N,e.adler=F.wrap===2?0:1,F.last_flush=h,s._tr_init(F),c):J(e,f)}function Oe(e){var F=Ae(e);return F===c&&function(L){L.window_size=2*L.w_size,ee(L.head),L.max_lazy_match=t[L.level].max_lazy,L.good_match=t[L.level].good_length,L.nice_match=t[L.level].nice_length,L.max_chain_length=t[L.level].max_chain,L.strstart=0,L.block_start=0,L.lookahead=0,L.insert=0,L.match_length=L.prev_length=k-1,L.match_available=0,L.ins_h=0}(e.state),F}function Ne(e,F,L,_,b,A){if(!e)return f;var j=1;if(F===i&&(F=6),_<0?(j=0,_=-_):15<_&&(j=2,_-=16),b<1||E<b||L!==v||_<8||15<_||F<0||9<F||A<0||p<A)return J(e,f);_===8&&(_=9);var W=new be;return(e.state=W).strm=e,W.wrap=j,W.gzhead=null,W.w_bits=_,W.w_size=1<<W.w_bits,W.w_mask=W.w_size-1,W.hash_bits=b+7,W.hash_size=1<<W.hash_bits,W.hash_mask=W.hash_size-1,W.hash_shift=~~((W.hash_bits+k-1)/k),W.window=new r.Buf8(2*W.w_size),W.head=new r.Buf16(W.hash_size),W.prev=new r.Buf16(W.w_size),W.lit_bufsize=1<<b+6,W.pending_buf_size=4*W.lit_bufsize,W.pending_buf=new r.Buf8(W.pending_buf_size),W.d_buf=1*W.lit_bufsize,W.l_buf=3*W.lit_bufsize,W.level=F,W.strategy=A,W.method=L,Oe(e)}t=[new me(0,0,0,0,function(e,F){var L=65535;for(L>e.pending_buf_size-5&&(L=e.pending_buf_size-5);;){if(e.lookahead<=1){if(fe(e),e.lookahead===0&&F===h)return a;if(e.lookahead===0)break}e.strstart+=e.lookahead,e.lookahead=0;var _=e.block_start+L;if((e.strstart===0||e.strstart>=_)&&(e.lookahead=e.strstart-_,e.strstart=_,T(e,!1),e.strm.avail_out===0)||e.strstart-e.block_start>=e.w_size-q&&(T(e,!1),e.strm.avail_out===0))return a}return e.insert=0,F===g?(T(e,!0),e.strm.avail_out===0?ne:z):(e.strstart>e.block_start&&(T(e,!1),e.strm.avail_out),a)}),new me(4,4,8,4,ke),new me(4,5,16,8,ke),new me(4,6,32,32,ke),new me(4,4,16,16,ce),new me(8,16,32,32,ce),new me(8,16,128,128,ce),new me(8,32,128,256,ce),new me(32,128,258,1024,ce),new me(32,258,258,4096,ce)],m.deflateInit=function(e,F){return Ne(e,F,v,15,8,0)},m.deflateInit2=Ne,m.deflateReset=Oe,m.deflateResetKeep=Ae,m.deflateSetHeader=function(e,F){return e&&e.state?e.state.wrap!==2?f:(e.state.gzhead=F,c):f},m.deflate=function(e,F){var L,_,b,A;if(!e||!e.state||5<F||F<0)return e?J(e,f):f;if(_=e.state,!e.output||!e.input&&e.avail_in!==0||_.status===666&&F!==g)return J(e,e.avail_out===0?-5:f);if(_.strm=e,L=_.last_flush,_.last_flush=F,_.status===y)if(_.wrap===2)e.adler=0,te(_,31),te(_,139),te(_,8),_.gzhead?(te(_,(_.gzhead.text?1:0)+(_.gzhead.hcrc?2:0)+(_.gzhead.extra?4:0)+(_.gzhead.name?8:0)+(_.gzhead.comment?16:0)),te(_,255&_.gzhead.time),te(_,_.gzhead.time>>8&255),te(_,_.gzhead.time>>16&255),te(_,_.gzhead.time>>24&255),te(_,_.level===9?2:2<=_.strategy||_.level<2?4:0),te(_,255&_.gzhead.os),_.gzhead.extra&&_.gzhead.extra.length&&(te(_,255&_.gzhead.extra.length),te(_,_.gzhead.extra.length>>8&255)),_.gzhead.hcrc&&(e.adler=u(e.adler,_.pending_buf,_.pending,0)),_.gzindex=0,_.status=69):(te(_,0),te(_,0),te(_,0),te(_,0),te(_,0),te(_,_.level===9?2:2<=_.strategy||_.level<2?4:0),te(_,3),_.status=N);else{var j=v+(_.w_bits-8<<4)<<8;j|=(2<=_.strategy||_.level<2?0:_.level<6?1:_.level===6?2:3)<<6,_.strstart!==0&&(j|=32),j+=31-j%31,_.status=N,Y(_,j),_.strstart!==0&&(Y(_,e.adler>>>16),Y(_,65535&e.adler)),e.adler=1}if(_.status===69)if(_.gzhead.extra){for(b=_.pending;_.gzindex<(65535&_.gzhead.extra.length)&&(_.pending!==_.pending_buf_size||(_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),C(e),b=_.pending,_.pending!==_.pending_buf_size));)te(_,255&_.gzhead.extra[_.gzindex]),_.gzindex++;_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),_.gzindex===_.gzhead.extra.length&&(_.gzindex=0,_.status=73)}else _.status=73;if(_.status===73)if(_.gzhead.name){b=_.pending;do{if(_.pending===_.pending_buf_size&&(_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),C(e),b=_.pending,_.pending===_.pending_buf_size)){A=1;break}A=_.gzindex<_.gzhead.name.length?255&_.gzhead.name.charCodeAt(_.gzindex++):0,te(_,A)}while(A!==0);_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),A===0&&(_.gzindex=0,_.status=91)}else _.status=91;if(_.status===91)if(_.gzhead.comment){b=_.pending;do{if(_.pending===_.pending_buf_size&&(_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),C(e),b=_.pending,_.pending===_.pending_buf_size)){A=1;break}A=_.gzindex<_.gzhead.comment.length?255&_.gzhead.comment.charCodeAt(_.gzindex++):0,te(_,A)}while(A!==0);_.gzhead.hcrc&&_.pending>b&&(e.adler=u(e.adler,_.pending_buf,_.pending-b,b)),A===0&&(_.status=103)}else _.status=103;if(_.status===103&&(_.gzhead.hcrc?(_.pending+2>_.pending_buf_size&&C(e),_.pending+2<=_.pending_buf_size&&(te(_,255&e.adler),te(_,e.adler>>8&255),e.adler=0,_.status=N)):_.status=N),_.pending!==0){if(C(e),e.avail_out===0)return _.last_flush=-1,c}else if(e.avail_in===0&&U(F)<=U(L)&&F!==g)return J(e,-5);if(_.status===666&&e.avail_in!==0)return J(e,-5);if(e.avail_in!==0||_.lookahead!==0||F!==h&&_.status!==666){var W=_.strategy===2?function($,Z){for(var ae;;){if($.lookahead===0&&(fe($),$.lookahead===0)){if(Z===h)return a;break}if($.match_length=0,ae=s._tr_tally($,0,$.window[$.strstart]),$.lookahead--,$.strstart++,ae&&(T($,!1),$.strm.avail_out===0))return a}return $.insert=0,Z===g?(T($,!0),$.strm.avail_out===0?ne:z):$.last_lit&&(T($,!1),$.strm.avail_out===0)?a:B}(_,F):_.strategy===3?function($,Z){for(var ae,K,oe,ge,re=$.window;;){if($.lookahead<=M){if(fe($),$.lookahead<=M&&Z===h)return a;if($.lookahead===0)break}if($.match_length=0,$.lookahead>=k&&0<$.strstart&&(K=re[oe=$.strstart-1])===re[++oe]&&K===re[++oe]&&K===re[++oe]){ge=$.strstart+M;do;while(K===re[++oe]&&K===re[++oe]&&K===re[++oe]&&K===re[++oe]&&K===re[++oe]&&K===re[++oe]&&K===re[++oe]&&K===re[++oe]&&oe<ge);$.match_length=M-(ge-oe),$.match_length>$.lookahead&&($.match_length=$.lookahead)}if($.match_length>=k?(ae=s._tr_tally($,1,$.match_length-k),$.lookahead-=$.match_length,$.strstart+=$.match_length,$.match_length=0):(ae=s._tr_tally($,0,$.window[$.strstart]),$.lookahead--,$.strstart++),ae&&(T($,!1),$.strm.avail_out===0))return a}return $.insert=0,Z===g?(T($,!0),$.strm.avail_out===0?ne:z):$.last_lit&&(T($,!1),$.strm.avail_out===0)?a:B}(_,F):t[_.level].func(_,F);if(W!==ne&&W!==z||(_.status=666),W===a||W===ne)return e.avail_out===0&&(_.last_flush=-1),c;if(W===B&&(F===1?s._tr_align(_):F!==5&&(s._tr_stored_block(_,0,0,!1),F===3&&(ee(_.head),_.lookahead===0&&(_.strstart=0,_.block_start=0,_.insert=0))),C(e),e.avail_out===0))return _.last_flush=-1,c}return F!==g?c:_.wrap<=0?1:(_.wrap===2?(te(_,255&e.adler),te(_,e.adler>>8&255),te(_,e.adler>>16&255),te(_,e.adler>>24&255),te(_,255&e.total_in),te(_,e.total_in>>8&255),te(_,e.total_in>>16&255),te(_,e.total_in>>24&255)):(Y(_,e.adler>>>16),Y(_,65535&e.adler)),C(e),0<_.wrap&&(_.wrap=-_.wrap),_.pending!==0?c:1)},m.deflateEnd=function(e){var F;return e&&e.state?(F=e.state.status)!==y&&F!==69&&F!==73&&F!==91&&F!==103&&F!==N&&F!==666?J(e,f):(e.state=null,F===N?J(e,-3):c):f},m.deflateSetDictionary=function(e,F){var L,_,b,A,j,W,$,Z,ae=F.length;if(!e||!e.state||(A=(L=e.state).wrap)===2||A===1&&L.status!==y||L.lookahead)return f;for(A===1&&(e.adler=o(e.adler,F,ae,0)),L.wrap=0,ae>=L.w_size&&(A===0&&(ee(L.head),L.strstart=0,L.block_start=0,L.insert=0),Z=new r.Buf8(L.w_size),r.arraySet(Z,F,ae-L.w_size,L.w_size,0),F=Z,ae=L.w_size),j=e.avail_in,W=e.next_in,$=e.input,e.avail_in=ae,e.next_in=0,e.input=F,fe(L);L.lookahead>=k;){for(_=L.strstart,b=L.lookahead-(k-1);L.ins_h=(L.ins_h<<L.hash_shift^L.window[_+k-1])&L.hash_mask,L.prev[_&L.w_mask]=L.head[L.ins_h],L.head[L.ins_h]=_,_++,--b;);L.strstart=_,L.lookahead=k-1,fe(L)}return L.strstart+=L.lookahead,L.block_start=L.strstart,L.insert=L.lookahead,L.lookahead=0,L.match_length=L.prev_length=k-1,L.match_available=0,e.next_in=W,e.input=$,e.avail_in=j,L.wrap=A,c},m.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(n,w,m){w.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(n,w,m){w.exports=function(t,r){var s,o,u,l,h,g,c,f,i,p,d,v,E,I,x,R,D,O,k,M,q,y,N,a,B;s=t.state,o=t.next_in,a=t.input,u=o+(t.avail_in-5),l=t.next_out,B=t.output,h=l-(r-t.avail_out),g=l+(t.avail_out-257),c=s.dmax,f=s.wsize,i=s.whave,p=s.wnext,d=s.window,v=s.hold,E=s.bits,I=s.lencode,x=s.distcode,R=(1<<s.lenbits)-1,D=(1<<s.distbits)-1;e:do{E<15&&(v+=a[o++]<<E,E+=8,v+=a[o++]<<E,E+=8),O=I[v&R];t:for(;;){if(v>>>=k=O>>>24,E-=k,(k=O>>>16&255)===0)B[l++]=65535&O;else{if(!(16&k)){if(!(64&k)){O=I[(65535&O)+(v&(1<<k)-1)];continue t}if(32&k){s.mode=12;break e}t.msg="invalid literal/length code",s.mode=30;break e}M=65535&O,(k&=15)&&(E<k&&(v+=a[o++]<<E,E+=8),M+=v&(1<<k)-1,v>>>=k,E-=k),E<15&&(v+=a[o++]<<E,E+=8,v+=a[o++]<<E,E+=8),O=x[v&D];a:for(;;){if(v>>>=k=O>>>24,E-=k,!(16&(k=O>>>16&255))){if(!(64&k)){O=x[(65535&O)+(v&(1<<k)-1)];continue a}t.msg="invalid distance code",s.mode=30;break e}if(q=65535&O,E<(k&=15)&&(v+=a[o++]<<E,(E+=8)<k&&(v+=a[o++]<<E,E+=8)),c<(q+=v&(1<<k)-1)){t.msg="invalid distance too far back",s.mode=30;break e}if(v>>>=k,E-=k,(k=l-h)<q){if(i<(k=q-k)&&s.sane){t.msg="invalid distance too far back",s.mode=30;break e}if(N=d,(y=0)===p){if(y+=f-k,k<M){for(M-=k;B[l++]=d[y++],--k;);y=l-q,N=B}}else if(p<k){if(y+=f+p-k,(k-=p)<M){for(M-=k;B[l++]=d[y++],--k;);if(y=0,p<M){for(M-=k=p;B[l++]=d[y++],--k;);y=l-q,N=B}}}else if(y+=p-k,k<M){for(M-=k;B[l++]=d[y++],--k;);y=l-q,N=B}for(;2<M;)B[l++]=N[y++],B[l++]=N[y++],B[l++]=N[y++],M-=3;M&&(B[l++]=N[y++],1<M&&(B[l++]=N[y++]))}else{for(y=l-q;B[l++]=B[y++],B[l++]=B[y++],B[l++]=B[y++],2<(M-=3););M&&(B[l++]=B[y++],1<M&&(B[l++]=B[y++]))}break}}break}}while(o<u&&l<g);o-=M=E>>3,v&=(1<<(E-=M<<3))-1,t.next_in=o,t.next_out=l,t.avail_in=o<u?u-o+5:5-(o-u),t.avail_out=l<g?g-l+257:257-(l-g),s.hold=v,s.bits=E}},{}],49:[function(n,w,m){var t=n("../utils/common"),r=n("./adler32"),s=n("./crc32"),o=n("./inffast"),u=n("./inftrees"),l=1,h=2,g=0,c=-2,f=1,i=852,p=592;function d(y){return(y>>>24&255)+(y>>>8&65280)+((65280&y)<<8)+((255&y)<<24)}function v(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new t.Buf16(320),this.work=new t.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function E(y){var N;return y&&y.state?(N=y.state,y.total_in=y.total_out=N.total=0,y.msg="",N.wrap&&(y.adler=1&N.wrap),N.mode=f,N.last=0,N.havedict=0,N.dmax=32768,N.head=null,N.hold=0,N.bits=0,N.lencode=N.lendyn=new t.Buf32(i),N.distcode=N.distdyn=new t.Buf32(p),N.sane=1,N.back=-1,g):c}function I(y){var N;return y&&y.state?((N=y.state).wsize=0,N.whave=0,N.wnext=0,E(y)):c}function x(y,N){var a,B;return y&&y.state?(B=y.state,N<0?(a=0,N=-N):(a=1+(N>>4),N<48&&(N&=15)),N&&(N<8||15<N)?c:(B.window!==null&&B.wbits!==N&&(B.window=null),B.wrap=a,B.wbits=N,I(y))):c}function R(y,N){var a,B;return y?(B=new v,(y.state=B).window=null,(a=x(y,N))!==g&&(y.state=null),a):c}var D,O,k=!0;function M(y){if(k){var N;for(D=new t.Buf32(512),O=new t.Buf32(32),N=0;N<144;)y.lens[N++]=8;for(;N<256;)y.lens[N++]=9;for(;N<280;)y.lens[N++]=7;for(;N<288;)y.lens[N++]=8;for(u(l,y.lens,0,288,D,0,y.work,{bits:9}),N=0;N<32;)y.lens[N++]=5;u(h,y.lens,0,32,O,0,y.work,{bits:5}),k=!1}y.lencode=D,y.lenbits=9,y.distcode=O,y.distbits=5}function q(y,N,a,B){var ne,z=y.state;return z.window===null&&(z.wsize=1<<z.wbits,z.wnext=0,z.whave=0,z.window=new t.Buf8(z.wsize)),B>=z.wsize?(t.arraySet(z.window,N,a-z.wsize,z.wsize,0),z.wnext=0,z.whave=z.wsize):(B<(ne=z.wsize-z.wnext)&&(ne=B),t.arraySet(z.window,N,a-B,ne,z.wnext),(B-=ne)?(t.arraySet(z.window,N,a-B,B,0),z.wnext=B,z.whave=z.wsize):(z.wnext+=ne,z.wnext===z.wsize&&(z.wnext=0),z.whave<z.wsize&&(z.whave+=ne))),0}m.inflateReset=I,m.inflateReset2=x,m.inflateResetKeep=E,m.inflateInit=function(y){return R(y,15)},m.inflateInit2=R,m.inflate=function(y,N){var a,B,ne,z,J,U,ee,C,T,te,Y,X,fe,ke,ce,me,be,Ae,Oe,Ne,e,F,L,_,b=0,A=new t.Buf8(4),j=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!y||!y.state||!y.output||!y.input&&y.avail_in!==0)return c;(a=y.state).mode===12&&(a.mode=13),J=y.next_out,ne=y.output,ee=y.avail_out,z=y.next_in,B=y.input,U=y.avail_in,C=a.hold,T=a.bits,te=U,Y=ee,F=g;e:for(;;)switch(a.mode){case f:if(a.wrap===0){a.mode=13;break}for(;T<16;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if(2&a.wrap&&C===35615){A[a.check=0]=255&C,A[1]=C>>>8&255,a.check=s(a.check,A,2,0),T=C=0,a.mode=2;break}if(a.flags=0,a.head&&(a.head.done=!1),!(1&a.wrap)||(((255&C)<<8)+(C>>8))%31){y.msg="incorrect header check",a.mode=30;break}if((15&C)!=8){y.msg="unknown compression method",a.mode=30;break}if(T-=4,e=8+(15&(C>>>=4)),a.wbits===0)a.wbits=e;else if(e>a.wbits){y.msg="invalid window size",a.mode=30;break}a.dmax=1<<e,y.adler=a.check=1,a.mode=512&C?10:12,T=C=0;break;case 2:for(;T<16;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if(a.flags=C,(255&a.flags)!=8){y.msg="unknown compression method",a.mode=30;break}if(57344&a.flags){y.msg="unknown header flags set",a.mode=30;break}a.head&&(a.head.text=C>>8&1),512&a.flags&&(A[0]=255&C,A[1]=C>>>8&255,a.check=s(a.check,A,2,0)),T=C=0,a.mode=3;case 3:for(;T<32;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}a.head&&(a.head.time=C),512&a.flags&&(A[0]=255&C,A[1]=C>>>8&255,A[2]=C>>>16&255,A[3]=C>>>24&255,a.check=s(a.check,A,4,0)),T=C=0,a.mode=4;case 4:for(;T<16;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}a.head&&(a.head.xflags=255&C,a.head.os=C>>8),512&a.flags&&(A[0]=255&C,A[1]=C>>>8&255,a.check=s(a.check,A,2,0)),T=C=0,a.mode=5;case 5:if(1024&a.flags){for(;T<16;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}a.length=C,a.head&&(a.head.extra_len=C),512&a.flags&&(A[0]=255&C,A[1]=C>>>8&255,a.check=s(a.check,A,2,0)),T=C=0}else a.head&&(a.head.extra=null);a.mode=6;case 6:if(1024&a.flags&&(U<(X=a.length)&&(X=U),X&&(a.head&&(e=a.head.extra_len-a.length,a.head.extra||(a.head.extra=new Array(a.head.extra_len)),t.arraySet(a.head.extra,B,z,X,e)),512&a.flags&&(a.check=s(a.check,B,X,z)),U-=X,z+=X,a.length-=X),a.length))break e;a.length=0,a.mode=7;case 7:if(2048&a.flags){if(U===0)break e;for(X=0;e=B[z+X++],a.head&&e&&a.length<65536&&(a.head.name+=String.fromCharCode(e)),e&&X<U;);if(512&a.flags&&(a.check=s(a.check,B,X,z)),U-=X,z+=X,e)break e}else a.head&&(a.head.name=null);a.length=0,a.mode=8;case 8:if(4096&a.flags){if(U===0)break e;for(X=0;e=B[z+X++],a.head&&e&&a.length<65536&&(a.head.comment+=String.fromCharCode(e)),e&&X<U;);if(512&a.flags&&(a.check=s(a.check,B,X,z)),U-=X,z+=X,e)break e}else a.head&&(a.head.comment=null);a.mode=9;case 9:if(512&a.flags){for(;T<16;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if(C!==(65535&a.check)){y.msg="header crc mismatch",a.mode=30;break}T=C=0}a.head&&(a.head.hcrc=a.flags>>9&1,a.head.done=!0),y.adler=a.check=0,a.mode=12;break;case 10:for(;T<32;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}y.adler=a.check=d(C),T=C=0,a.mode=11;case 11:if(a.havedict===0)return y.next_out=J,y.avail_out=ee,y.next_in=z,y.avail_in=U,a.hold=C,a.bits=T,2;y.adler=a.check=1,a.mode=12;case 12:if(N===5||N===6)break e;case 13:if(a.last){C>>>=7&T,T-=7&T,a.mode=27;break}for(;T<3;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}switch(a.last=1&C,T-=1,3&(C>>>=1)){case 0:a.mode=14;break;case 1:if(M(a),a.mode=20,N!==6)break;C>>>=2,T-=2;break e;case 2:a.mode=17;break;case 3:y.msg="invalid block type",a.mode=30}C>>>=2,T-=2;break;case 14:for(C>>>=7&T,T-=7&T;T<32;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if((65535&C)!=(C>>>16^65535)){y.msg="invalid stored block lengths",a.mode=30;break}if(a.length=65535&C,T=C=0,a.mode=15,N===6)break e;case 15:a.mode=16;case 16:if(X=a.length){if(U<X&&(X=U),ee<X&&(X=ee),X===0)break e;t.arraySet(ne,B,z,X,J),U-=X,z+=X,ee-=X,J+=X,a.length-=X;break}a.mode=12;break;case 17:for(;T<14;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if(a.nlen=257+(31&C),C>>>=5,T-=5,a.ndist=1+(31&C),C>>>=5,T-=5,a.ncode=4+(15&C),C>>>=4,T-=4,286<a.nlen||30<a.ndist){y.msg="too many length or distance symbols",a.mode=30;break}a.have=0,a.mode=18;case 18:for(;a.have<a.ncode;){for(;T<3;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}a.lens[j[a.have++]]=7&C,C>>>=3,T-=3}for(;a.have<19;)a.lens[j[a.have++]]=0;if(a.lencode=a.lendyn,a.lenbits=7,L={bits:a.lenbits},F=u(0,a.lens,0,19,a.lencode,0,a.work,L),a.lenbits=L.bits,F){y.msg="invalid code lengths set",a.mode=30;break}a.have=0,a.mode=19;case 19:for(;a.have<a.nlen+a.ndist;){for(;me=(b=a.lencode[C&(1<<a.lenbits)-1])>>>16&255,be=65535&b,!((ce=b>>>24)<=T);){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if(be<16)C>>>=ce,T-=ce,a.lens[a.have++]=be;else{if(be===16){for(_=ce+2;T<_;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if(C>>>=ce,T-=ce,a.have===0){y.msg="invalid bit length repeat",a.mode=30;break}e=a.lens[a.have-1],X=3+(3&C),C>>>=2,T-=2}else if(be===17){for(_=ce+3;T<_;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}T-=ce,e=0,X=3+(7&(C>>>=ce)),C>>>=3,T-=3}else{for(_=ce+7;T<_;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}T-=ce,e=0,X=11+(127&(C>>>=ce)),C>>>=7,T-=7}if(a.have+X>a.nlen+a.ndist){y.msg="invalid bit length repeat",a.mode=30;break}for(;X--;)a.lens[a.have++]=e}}if(a.mode===30)break;if(a.lens[256]===0){y.msg="invalid code -- missing end-of-block",a.mode=30;break}if(a.lenbits=9,L={bits:a.lenbits},F=u(l,a.lens,0,a.nlen,a.lencode,0,a.work,L),a.lenbits=L.bits,F){y.msg="invalid literal/lengths set",a.mode=30;break}if(a.distbits=6,a.distcode=a.distdyn,L={bits:a.distbits},F=u(h,a.lens,a.nlen,a.ndist,a.distcode,0,a.work,L),a.distbits=L.bits,F){y.msg="invalid distances set",a.mode=30;break}if(a.mode=20,N===6)break e;case 20:a.mode=21;case 21:if(6<=U&&258<=ee){y.next_out=J,y.avail_out=ee,y.next_in=z,y.avail_in=U,a.hold=C,a.bits=T,o(y,Y),J=y.next_out,ne=y.output,ee=y.avail_out,z=y.next_in,B=y.input,U=y.avail_in,C=a.hold,T=a.bits,a.mode===12&&(a.back=-1);break}for(a.back=0;me=(b=a.lencode[C&(1<<a.lenbits)-1])>>>16&255,be=65535&b,!((ce=b>>>24)<=T);){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if(me&&!(240&me)){for(Ae=ce,Oe=me,Ne=be;me=(b=a.lencode[Ne+((C&(1<<Ae+Oe)-1)>>Ae)])>>>16&255,be=65535&b,!(Ae+(ce=b>>>24)<=T);){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}C>>>=Ae,T-=Ae,a.back+=Ae}if(C>>>=ce,T-=ce,a.back+=ce,a.length=be,me===0){a.mode=26;break}if(32&me){a.back=-1,a.mode=12;break}if(64&me){y.msg="invalid literal/length code",a.mode=30;break}a.extra=15&me,a.mode=22;case 22:if(a.extra){for(_=a.extra;T<_;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}a.length+=C&(1<<a.extra)-1,C>>>=a.extra,T-=a.extra,a.back+=a.extra}a.was=a.length,a.mode=23;case 23:for(;me=(b=a.distcode[C&(1<<a.distbits)-1])>>>16&255,be=65535&b,!((ce=b>>>24)<=T);){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if(!(240&me)){for(Ae=ce,Oe=me,Ne=be;me=(b=a.distcode[Ne+((C&(1<<Ae+Oe)-1)>>Ae)])>>>16&255,be=65535&b,!(Ae+(ce=b>>>24)<=T);){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}C>>>=Ae,T-=Ae,a.back+=Ae}if(C>>>=ce,T-=ce,a.back+=ce,64&me){y.msg="invalid distance code",a.mode=30;break}a.offset=be,a.extra=15&me,a.mode=24;case 24:if(a.extra){for(_=a.extra;T<_;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}a.offset+=C&(1<<a.extra)-1,C>>>=a.extra,T-=a.extra,a.back+=a.extra}if(a.offset>a.dmax){y.msg="invalid distance too far back",a.mode=30;break}a.mode=25;case 25:if(ee===0)break e;if(X=Y-ee,a.offset>X){if((X=a.offset-X)>a.whave&&a.sane){y.msg="invalid distance too far back",a.mode=30;break}fe=X>a.wnext?(X-=a.wnext,a.wsize-X):a.wnext-X,X>a.length&&(X=a.length),ke=a.window}else ke=ne,fe=J-a.offset,X=a.length;for(ee<X&&(X=ee),ee-=X,a.length-=X;ne[J++]=ke[fe++],--X;);a.length===0&&(a.mode=21);break;case 26:if(ee===0)break e;ne[J++]=a.length,ee--,a.mode=21;break;case 27:if(a.wrap){for(;T<32;){if(U===0)break e;U--,C|=B[z++]<<T,T+=8}if(Y-=ee,y.total_out+=Y,a.total+=Y,Y&&(y.adler=a.check=a.flags?s(a.check,ne,Y,J-Y):r(a.check,ne,Y,J-Y)),Y=ee,(a.flags?C:d(C))!==a.check){y.msg="incorrect data check",a.mode=30;break}T=C=0}a.mode=28;case 28:if(a.wrap&&a.flags){for(;T<32;){if(U===0)break e;U--,C+=B[z++]<<T,T+=8}if(C!==(4294967295&a.total)){y.msg="incorrect length check",a.mode=30;break}T=C=0}a.mode=29;case 29:F=1;break e;case 30:F=-3;break e;case 31:return-4;case 32:default:return c}return y.next_out=J,y.avail_out=ee,y.next_in=z,y.avail_in=U,a.hold=C,a.bits=T,(a.wsize||Y!==y.avail_out&&a.mode<30&&(a.mode<27||N!==4))&&q(y,y.output,y.next_out,Y-y.avail_out)?(a.mode=31,-4):(te-=y.avail_in,Y-=y.avail_out,y.total_in+=te,y.total_out+=Y,a.total+=Y,a.wrap&&Y&&(y.adler=a.check=a.flags?s(a.check,ne,Y,y.next_out-Y):r(a.check,ne,Y,y.next_out-Y)),y.data_type=a.bits+(a.last?64:0)+(a.mode===12?128:0)+(a.mode===20||a.mode===15?256:0),(te==0&&Y===0||N===4)&&F===g&&(F=-5),F)},m.inflateEnd=function(y){if(!y||!y.state)return c;var N=y.state;return N.window&&(N.window=null),y.state=null,g},m.inflateGetHeader=function(y,N){var a;return y&&y.state&&2&(a=y.state).wrap?((a.head=N).done=!1,g):c},m.inflateSetDictionary=function(y,N){var a,B=N.length;return y&&y.state?(a=y.state).wrap!==0&&a.mode!==11?c:a.mode===11&&r(1,N,B,0)!==a.check?-3:q(y,N,B,B)?(a.mode=31,-4):(a.havedict=1,g):c},m.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(n,w,m){var t=n("../utils/common"),r=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],s=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],o=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],u=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];w.exports=function(l,h,g,c,f,i,p,d){var v,E,I,x,R,D,O,k,M,q=d.bits,y=0,N=0,a=0,B=0,ne=0,z=0,J=0,U=0,ee=0,C=0,T=null,te=0,Y=new t.Buf16(16),X=new t.Buf16(16),fe=null,ke=0;for(y=0;y<=15;y++)Y[y]=0;for(N=0;N<c;N++)Y[h[g+N]]++;for(ne=q,B=15;1<=B&&Y[B]===0;B--);if(B<ne&&(ne=B),B===0)return f[i++]=20971520,f[i++]=20971520,d.bits=1,0;for(a=1;a<B&&Y[a]===0;a++);for(ne<a&&(ne=a),y=U=1;y<=15;y++)if(U<<=1,(U-=Y[y])<0)return-1;if(0<U&&(l===0||B!==1))return-1;for(X[1]=0,y=1;y<15;y++)X[y+1]=X[y]+Y[y];for(N=0;N<c;N++)h[g+N]!==0&&(p[X[h[g+N]]++]=N);if(D=l===0?(T=fe=p,19):l===1?(T=r,te-=257,fe=s,ke-=257,256):(T=o,fe=u,-1),y=a,R=i,J=N=C=0,I=-1,x=(ee=1<<(z=ne))-1,l===1&&852<ee||l===2&&592<ee)return 1;for(;;){for(O=y-J,M=p[N]<D?(k=0,p[N]):p[N]>D?(k=fe[ke+p[N]],T[te+p[N]]):(k=96,0),v=1<<y-J,a=E=1<<z;f[R+(C>>J)+(E-=v)]=O<<24|k<<16|M|0,E!==0;);for(v=1<<y-1;C&v;)v>>=1;if(v!==0?(C&=v-1,C+=v):C=0,N++,--Y[y]==0){if(y===B)break;y=h[g+p[N]]}if(ne<y&&(C&x)!==I){for(J===0&&(J=ne),R+=a,U=1<<(z=y-J);z+J<B&&!((U-=Y[z+J])<=0);)z++,U<<=1;if(ee+=1<<z,l===1&&852<ee||l===2&&592<ee)return 1;f[I=C&x]=ne<<24|z<<16|R-i|0}}return C!==0&&(f[R+C]=y-J<<24|64<<16|0),d.bits=ne,0}},{"../utils/common":41}],51:[function(n,w,m){w.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(n,w,m){var t=n("../utils/common"),r=0,s=1;function o(b){for(var A=b.length;0<=--A;)b[A]=0}var u=0,l=29,h=256,g=h+1+l,c=30,f=19,i=2*g+1,p=15,d=16,v=7,E=256,I=16,x=17,R=18,D=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],O=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],k=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],M=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],q=new Array(2*(g+2));o(q);var y=new Array(2*c);o(y);var N=new Array(512);o(N);var a=new Array(256);o(a);var B=new Array(l);o(B);var ne,z,J,U=new Array(c);function ee(b,A,j,W,$){this.static_tree=b,this.extra_bits=A,this.extra_base=j,this.elems=W,this.max_length=$,this.has_stree=b&&b.length}function C(b,A){this.dyn_tree=b,this.max_code=0,this.stat_desc=A}function T(b){return b<256?N[b]:N[256+(b>>>7)]}function te(b,A){b.pending_buf[b.pending++]=255&A,b.pending_buf[b.pending++]=A>>>8&255}function Y(b,A,j){b.bi_valid>d-j?(b.bi_buf|=A<<b.bi_valid&65535,te(b,b.bi_buf),b.bi_buf=A>>d-b.bi_valid,b.bi_valid+=j-d):(b.bi_buf|=A<<b.bi_valid&65535,b.bi_valid+=j)}function X(b,A,j){Y(b,j[2*A],j[2*A+1])}function fe(b,A){for(var j=0;j|=1&b,b>>>=1,j<<=1,0<--A;);return j>>>1}function ke(b,A,j){var W,$,Z=new Array(p+1),ae=0;for(W=1;W<=p;W++)Z[W]=ae=ae+j[W-1]<<1;for($=0;$<=A;$++){var K=b[2*$+1];K!==0&&(b[2*$]=fe(Z[K]++,K))}}function ce(b){var A;for(A=0;A<g;A++)b.dyn_ltree[2*A]=0;for(A=0;A<c;A++)b.dyn_dtree[2*A]=0;for(A=0;A<f;A++)b.bl_tree[2*A]=0;b.dyn_ltree[2*E]=1,b.opt_len=b.static_len=0,b.last_lit=b.matches=0}function me(b){8<b.bi_valid?te(b,b.bi_buf):0<b.bi_valid&&(b.pending_buf[b.pending++]=b.bi_buf),b.bi_buf=0,b.bi_valid=0}function be(b,A,j,W){var $=2*A,Z=2*j;return b[$]<b[Z]||b[$]===b[Z]&&W[A]<=W[j]}function Ae(b,A,j){for(var W=b.heap[j],$=j<<1;$<=b.heap_len&&($<b.heap_len&&be(A,b.heap[$+1],b.heap[$],b.depth)&&$++,!be(A,W,b.heap[$],b.depth));)b.heap[j]=b.heap[$],j=$,$<<=1;b.heap[j]=W}function Oe(b,A,j){var W,$,Z,ae,K=0;if(b.last_lit!==0)for(;W=b.pending_buf[b.d_buf+2*K]<<8|b.pending_buf[b.d_buf+2*K+1],$=b.pending_buf[b.l_buf+K],K++,W===0?X(b,$,A):(X(b,(Z=a[$])+h+1,A),(ae=D[Z])!==0&&Y(b,$-=B[Z],ae),X(b,Z=T(--W),j),(ae=O[Z])!==0&&Y(b,W-=U[Z],ae)),K<b.last_lit;);X(b,E,A)}function Ne(b,A){var j,W,$,Z=A.dyn_tree,ae=A.stat_desc.static_tree,K=A.stat_desc.has_stree,oe=A.stat_desc.elems,ge=-1;for(b.heap_len=0,b.heap_max=i,j=0;j<oe;j++)Z[2*j]!==0?(b.heap[++b.heap_len]=ge=j,b.depth[j]=0):Z[2*j+1]=0;for(;b.heap_len<2;)Z[2*($=b.heap[++b.heap_len]=ge<2?++ge:0)]=1,b.depth[$]=0,b.opt_len--,K&&(b.static_len-=ae[2*$+1]);for(A.max_code=ge,j=b.heap_len>>1;1<=j;j--)Ae(b,Z,j);for($=oe;j=b.heap[1],b.heap[1]=b.heap[b.heap_len--],Ae(b,Z,1),W=b.heap[1],b.heap[--b.heap_max]=j,b.heap[--b.heap_max]=W,Z[2*$]=Z[2*j]+Z[2*W],b.depth[$]=(b.depth[j]>=b.depth[W]?b.depth[j]:b.depth[W])+1,Z[2*j+1]=Z[2*W+1]=$,b.heap[1]=$++,Ae(b,Z,1),2<=b.heap_len;);b.heap[--b.heap_max]=b.heap[1],function(re,De){var je,Re,Xe,P,G,H,Q=De.dyn_tree,ie=De.max_code,we=De.stat_desc.static_tree,Ee=De.stat_desc.has_stree,de=De.stat_desc.extra_bits,Te=De.stat_desc.extra_base,Ce=De.stat_desc.max_length,ze=0;for(P=0;P<=p;P++)re.bl_count[P]=0;for(Q[2*re.heap[re.heap_max]+1]=0,je=re.heap_max+1;je<i;je++)Ce<(P=Q[2*Q[2*(Re=re.heap[je])+1]+1]+1)&&(P=Ce,ze++),Q[2*Re+1]=P,ie<Re||(re.bl_count[P]++,G=0,Te<=Re&&(G=de[Re-Te]),H=Q[2*Re],re.opt_len+=H*(P+G),Ee&&(re.static_len+=H*(we[2*Re+1]+G)));if(ze!==0){do{for(P=Ce-1;re.bl_count[P]===0;)P--;re.bl_count[P]--,re.bl_count[P+1]+=2,re.bl_count[Ce]--,ze-=2}while(0<ze);for(P=Ce;P!==0;P--)for(Re=re.bl_count[P];Re!==0;)ie<(Xe=re.heap[--je])||(Q[2*Xe+1]!==P&&(re.opt_len+=(P-Q[2*Xe+1])*Q[2*Xe],Q[2*Xe+1]=P),Re--)}}(b,A),ke(Z,ge,b.bl_count)}function e(b,A,j){var W,$,Z=-1,ae=A[1],K=0,oe=7,ge=4;for(ae===0&&(oe=138,ge=3),A[2*(j+1)+1]=65535,W=0;W<=j;W++)$=ae,ae=A[2*(W+1)+1],++K<oe&&$===ae||(K<ge?b.bl_tree[2*$]+=K:$!==0?($!==Z&&b.bl_tree[2*$]++,b.bl_tree[2*I]++):K<=10?b.bl_tree[2*x]++:b.bl_tree[2*R]++,Z=$,ge=(K=0)===ae?(oe=138,3):$===ae?(oe=6,3):(oe=7,4))}function F(b,A,j){var W,$,Z=-1,ae=A[1],K=0,oe=7,ge=4;for(ae===0&&(oe=138,ge=3),W=0;W<=j;W++)if($=ae,ae=A[2*(W+1)+1],!(++K<oe&&$===ae)){if(K<ge)for(;X(b,$,b.bl_tree),--K!=0;);else $!==0?($!==Z&&(X(b,$,b.bl_tree),K--),X(b,I,b.bl_tree),Y(b,K-3,2)):K<=10?(X(b,x,b.bl_tree),Y(b,K-3,3)):(X(b,R,b.bl_tree),Y(b,K-11,7));Z=$,ge=(K=0)===ae?(oe=138,3):$===ae?(oe=6,3):(oe=7,4)}}o(U);var L=!1;function _(b,A,j,W){Y(b,(u<<1)+(W?1:0),3),function($,Z,ae,K){me($),te($,ae),te($,~ae),t.arraySet($.pending_buf,$.window,Z,ae,$.pending),$.pending+=ae}(b,A,j)}m._tr_init=function(b){L||(function(){var A,j,W,$,Z,ae=new Array(p+1);for($=W=0;$<l-1;$++)for(B[$]=W,A=0;A<1<<D[$];A++)a[W++]=$;for(a[W-1]=$,$=Z=0;$<16;$++)for(U[$]=Z,A=0;A<1<<O[$];A++)N[Z++]=$;for(Z>>=7;$<c;$++)for(U[$]=Z<<7,A=0;A<1<<O[$]-7;A++)N[256+Z++]=$;for(j=0;j<=p;j++)ae[j]=0;for(A=0;A<=143;)q[2*A+1]=8,A++,ae[8]++;for(;A<=255;)q[2*A+1]=9,A++,ae[9]++;for(;A<=279;)q[2*A+1]=7,A++,ae[7]++;for(;A<=287;)q[2*A+1]=8,A++,ae[8]++;for(ke(q,g+1,ae),A=0;A<c;A++)y[2*A+1]=5,y[2*A]=fe(A,5);ne=new ee(q,D,h+1,g,p),z=new ee(y,O,0,c,p),J=new ee(new Array(0),k,0,f,v)}(),L=!0),b.l_desc=new C(b.dyn_ltree,ne),b.d_desc=new C(b.dyn_dtree,z),b.bl_desc=new C(b.bl_tree,J),b.bi_buf=0,b.bi_valid=0,ce(b)},m._tr_stored_block=_,m._tr_flush_block=function(b,A,j,W){var $,Z,ae=0;0<b.level?(b.strm.data_type===2&&(b.strm.data_type=function(K){var oe,ge=4093624447;for(oe=0;oe<=31;oe++,ge>>>=1)if(1&ge&&K.dyn_ltree[2*oe]!==0)return r;if(K.dyn_ltree[18]!==0||K.dyn_ltree[20]!==0||K.dyn_ltree[26]!==0)return s;for(oe=32;oe<h;oe++)if(K.dyn_ltree[2*oe]!==0)return s;return r}(b)),Ne(b,b.l_desc),Ne(b,b.d_desc),ae=function(K){var oe;for(e(K,K.dyn_ltree,K.l_desc.max_code),e(K,K.dyn_dtree,K.d_desc.max_code),Ne(K,K.bl_desc),oe=f-1;3<=oe&&K.bl_tree[2*M[oe]+1]===0;oe--);return K.opt_len+=3*(oe+1)+5+5+4,oe}(b),$=b.opt_len+3+7>>>3,(Z=b.static_len+3+7>>>3)<=$&&($=Z)):$=Z=j+5,j+4<=$&&A!==-1?_(b,A,j,W):b.strategy===4||Z===$?(Y(b,2+(W?1:0),3),Oe(b,q,y)):(Y(b,4+(W?1:0),3),function(K,oe,ge,re){var De;for(Y(K,oe-257,5),Y(K,ge-1,5),Y(K,re-4,4),De=0;De<re;De++)Y(K,K.bl_tree[2*M[De]+1],3);F(K,K.dyn_ltree,oe-1),F(K,K.dyn_dtree,ge-1)}(b,b.l_desc.max_code+1,b.d_desc.max_code+1,ae+1),Oe(b,b.dyn_ltree,b.dyn_dtree)),ce(b),W&&me(b)},m._tr_tally=function(b,A,j){return b.pending_buf[b.d_buf+2*b.last_lit]=A>>>8&255,b.pending_buf[b.d_buf+2*b.last_lit+1]=255&A,b.pending_buf[b.l_buf+b.last_lit]=255&j,b.last_lit++,A===0?b.dyn_ltree[2*j]++:(b.matches++,A--,b.dyn_ltree[2*(a[j]+h+1)]++,b.dyn_dtree[2*T(A)]++),b.last_lit===b.lit_bufsize-1},m._tr_align=function(b){Y(b,2,3),X(b,E,q),function(A){A.bi_valid===16?(te(A,A.bi_buf),A.bi_buf=0,A.bi_valid=0):8<=A.bi_valid&&(A.pending_buf[A.pending++]=255&A.bi_buf,A.bi_buf>>=8,A.bi_valid-=8)}(b)}},{"../utils/common":41}],53:[function(n,w,m){w.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(n,w,m){(function(t){(function(r,s){if(!r.setImmediate){var o,u,l,h,g=1,c={},f=!1,i=r.document,p=Object.getPrototypeOf&&Object.getPrototypeOf(r);p=p&&p.setTimeout?p:r,o={}.toString.call(r.process)==="[object process]"?function(I){process.nextTick(function(){v(I)})}:function(){if(r.postMessage&&!r.importScripts){var I=!0,x=r.onmessage;return r.onmessage=function(){I=!1},r.postMessage("","*"),r.onmessage=x,I}}()?(h="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",E,!1):r.attachEvent("onmessage",E),function(I){r.postMessage(h+I,"*")}):r.MessageChannel?((l=new MessageChannel).port1.onmessage=function(I){v(I.data)},function(I){l.port2.postMessage(I)}):i&&"onreadystatechange"in i.createElement("script")?(u=i.documentElement,function(I){var x=i.createElement("script");x.onreadystatechange=function(){v(I),x.onreadystatechange=null,u.removeChild(x),x=null},u.appendChild(x)}):function(I){setTimeout(v,0,I)},p.setImmediate=function(I){typeof I!="function"&&(I=new Function(""+I));for(var x=new Array(arguments.length-1),R=0;R<x.length;R++)x[R]=arguments[R+1];var D={callback:I,args:x};return c[g]=D,o(g),g++},p.clearImmediate=d}function d(I){delete c[I]}function v(I){if(f)setTimeout(v,0,I);else{var x=c[I];if(x){f=!0;try{(function(R){var D=R.callback,O=R.args;switch(O.length){case 0:D();break;case 1:D(O[0]);break;case 2:D(O[0],O[1]);break;case 3:D(O[0],O[1],O[2]);break;default:D.apply(s,O)}})(x)}finally{d(I),f=!1}}}}function E(I){I.source===r&&typeof I.data=="string"&&I.data.indexOf(h)===0&&v(+I.data.slice(h.length))}})(typeof self>"u"?t===void 0?this:t:self)}).call(this,typeof wt<"u"?wt:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(sa);var _a=sa.exports;const Ea=ya(_a);async function Le(S){const n=(window.getPageContainer||(w=>w||document.getElementById("page-content")))(S);if(n){n.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando documentos electrónicos...</div>';try{await ra(n)}catch(w){n.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(w.message)}</div>`}}}async function ra(S){var f,i,p,d,v,E,I,x,R,D,O;const[V,n,w]=await Promise.all([window.pb.listAll("electronic_documents",{sort:"-issue_date",expand:"transaction_id"}),window.pb.listAll("homologation_rules"),window.API.getSetting("company_nit").catch(()=>"")]),m=V.length,t=V.filter(k=>k.status==="pendiente").length,r=V.filter(k=>k.status==="contabilizado").length,s=V.filter(k=>k.radian_030_status==="sent").length,o=V.filter(k=>k.radian_032_status==="sent").length,u=V.filter(k=>k.radian_033_status==="sent").length;S.innerHTML=`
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
      ${ut("Total Documentos",m,"fas fa-file-invoice","#7C3AED","#EDE9FE")}
      ${ut("Pendientes ERP",t,"fas fa-clock","#D97706","#FEF3C7")}
      ${ut("Acuse DIAN (030)",s,"fas fa-envelope-circle-check","#0284C7","#E0F2FE")}
      ${ut("Recibo Bien (032)",o,"fas fa-box-open","#7C3AED","#EDE9FE")}
      ${ut("Título Valor (033)",u,"fas fa-award","#059669","#DCFCE7")}
      ${ut("Contabilizados",r,"fas fa-circle-check","#059669","#DCFCE7")}
    </div>

    <!-- Drag & Drop Zone -->
    <div id="cde-drop-zone" class="border-2 border-dashed rounded-2xl p-8 mb-5 text-center cursor-pointer transition-all hover:bg-slate-50 flex flex-col items-center justify-center" 
         style="border-color: #CBD5E1; background: #FAFDFE;">
      <i class="fas fa-cloud-arrow-up text-4xl mb-3" style="color: #64748B;"></i>
      <h4 class="font-bold text-sm" style="color: #334155;">Arrastra tus archivos XML o ZIP aquí</h4>
      <p class="text-xs mt-1" style="color: #64748B;">O haz clic para seleccionar archivos desde tu equipo (soporta múltiples XML o ZIP comprimidos)</p>
      <input type="file" id="cde-file-input" multiple accept=".xml,.zip" class="hidden">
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
            ${V.length?V.map(k=>Ia(k)).join(""):'<tr><td colspan="10" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-file-invoice mr-2"></i>No hay documentos electrónicos en el buzón.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `;const l=document.getElementById("cde-drop-zone"),h=document.getElementById("cde-file-input");l==null||l.addEventListener("click",()=>h==null?void 0:h.click()),h==null||h.addEventListener("change",k=>oa(k.target.files,S)),(f=document.getElementById("btn-sync-dian-token"))==null||f.addEventListener("click",()=>Pa()),(i=document.getElementById("btn-audit-dian"))==null||i.addEventListener("click",()=>fa()),(p=document.getElementById("btn-cde-config"))==null||p.addEventListener("click",()=>da(S)),(d=document.getElementById("btn-sync-imap"))==null||d.addEventListener("click",()=>la()),(v=document.getElementById("btn-import-excel-dian"))==null||v.addEventListener("click",()=>ua()),(E=document.getElementById("btn-import-cufe"))==null||E.addEventListener("click",()=>pa()),l==null||l.addEventListener("dragover",k=>{k.preventDefault(),l&&(l.style.borderColor="#7C3AED")}),l==null||l.addEventListener("dragleave",()=>{l&&(l.style.borderColor="#CBD5E1")}),l==null||l.addEventListener("drop",k=>{var M;k.preventDefault(),l&&(l.style.borderColor="#CBD5E1"),(M=k.dataTransfer)!=null&&M.files&&oa(k.dataTransfer.files,S)});const g=()=>{var a,B,ne,z;const k=(a=document.getElementById("cde-q"))==null?void 0:a.value.toLowerCase().trim(),M=(B=document.getElementById("cde-status-f"))==null?void 0:B.value,q=(ne=document.getElementById("cde-radian-f"))==null?void 0:ne.value,y=(z=document.getElementById("cde-source-f"))==null?void 0:z.value;document.querySelectorAll("#cde-tbody tr").forEach(J=>{if(J.children.length===1&&J.textContent.includes("No hay"))return;const U=J.textContent.toLowerCase(),ee=J.dataset.status,C=J.dataset.radian,T=J.dataset.source,te=!k||U.includes(k),Y=!M||ee===M;let X=!0;q==="contado"?X=C==="contado":q==="pending_030"?X=C!=="030"&&C!=="032"&&C!=="033"&&C!=="031"&&C!=="contado":q==="pending_032"?X=C==="030":q&&(X=C===q);const fe=!y||T===y;J.style.display=te&&Y&&X&&fe?"":"none"})};(I=document.getElementById("cde-q"))==null||I.addEventListener("input",g),(x=document.getElementById("cde-status-f"))==null||x.addEventListener("change",g),(R=document.getElementById("cde-radian-f"))==null||R.addEventListener("change",g),(D=document.getElementById("cde-source-f"))==null||D.addEventListener("change",g),(O=document.getElementById("btn-cde-clear"))==null||O.addEventListener("click",()=>{const k=document.getElementById("cde-q"),M=document.getElementById("cde-status-f"),q=document.getElementById("cde-radian-f"),y=document.getElementById("cde-source-f");k&&(k.value=""),M&&(M.value=""),q&&(q.value=""),y&&(y.value=""),g()});const c=document.getElementById("cde-table");c&&window.makeTableSortable(c)}function ut(S,V,n,w,m){return`
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${S}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${w};background:${m}">
          <i class="${n}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950 font-mono" style="font-variant-numeric:tabular-nums">${V}</p>
    </div>
  `}function Ia(S){var p,d;const V={invoice_purchase:"Compra / Servicio",invoice_sale:"Venta",credit_note:"Nota Crédito",debit_note:"Nota Débito",support_document:"Doc. Soporte",payroll:"Nómina",payroll_adjust:"Ajuste Nómina"},n={pendiente:"badge-gray",homologado:"badge-blue",contabilizado:"badge-green",error:"badge-red"},w={invoice_purchase:"fa-cart-shopping text-blue-500",invoice_sale:"fa-file-invoice text-emerald-500",credit_note:"fa-file-signature text-orange-500",debit_note:"fa-file-lines text-red-500",support_document:"fa-file-contract text-purple-500"},m=(p=S.expand)==null?void 0:p.transaction_id,t=(m==null?void 0:m.number)||"",s=((m==null?void 0:m.status)||"")==="draft",o=(((d=window.pb.currentUser)==null?void 0:d.role)||"").toLowerCase(),u=window.can?window.can("canApprove"):["superadmin","administrador","admin","contador"].includes(o),l=["superadmin","administrador","admin","contador"].includes(o),h=S.document_type==="invoice_purchase"||!S.document_type.includes("sale");let g="";const c=S.radian_030_status==="not_applicable"||S.radian_030_status==="contado"||S.radian_last_response&&S.radian_last_response.toLowerCase().includes("contado");if(!h)g='<span class="text-[11px] text-slate-400 italic">Emisión Propia</span>';else if(c)g=`
      <div class="flex items-center gap-1.5" title="Factura de Contado: Conforme a la Res. DIAN 000085 de 2022, no requiere ni admite acuses de recibo en RADIAN al no constituir título valor para circulación.">
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          <i class="fas fa-money-bill-wave text-slate-400 text-[9px]"></i>
          Pago de Contado
        </span>
        <span class="text-[10px] text-slate-400 cursor-help" title="Exenta de eventos RADIAN por pago de contado (Res. DIAN 000085 de 2022)">
          <i class="fas fa-circle-info hover:text-slate-600"></i>
        </span>
      </div>
    `;else if(S.radian_031_status==="sent")g=`
      <div class="flex items-center gap-1.5 flex-wrap">
        <span class="badge bg-rose-100 text-rose-800 text-[10px] font-bold border border-rose-300" title="Causal ${S.radian_031_claim_code||"01"}: ${window.esc(S.radian_031_notes||"")}">
          <i class="fas fa-ban mr-1"></i>031 Reclamada
        </span>
        <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1 text-slate-400 hover:text-slate-700" title="Ver auditoría de eventos DIAN" onclick="window.openRadianHistoryModal('${S.id}')">
          <i class="fas fa-clock-rotate-left"></i>
        </button>
      </div>
    `;else if(S.radian_033_status==="sent")g=`
      <div class="flex items-center gap-1.5 flex-wrap">
        <span class="badge bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-300" title="Título Valor RADIAN constituido (${S.radian_033_date||""})">
          <i class="fas fa-award mr-1"></i>033 Título Valor
        </span>
        <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1 text-slate-400 hover:text-slate-700" title="Ver auditoría de eventos DIAN" onclick="window.openRadianHistoryModal('${S.id}')">
          <i class="fas fa-clock-rotate-left"></i>
        </button>
      </div>
    `;else{const v=S.radian_030_status==="sent",E=S.radian_032_status==="sent";g=`
      <div class="relative inline-block text-left" id="radian-dropdown-wrapper-${S.id}">
        <div class="flex items-center gap-1 flex-wrap">
          ${v?`
            <span class="badge badge-green text-[10px] font-semibold" title="DIAN 030 - Acuse de Recibo enviado (${S.radian_030_date||""})">
              <i class="fas fa-check mr-0.5"></i>030
            </span>
          `:""}

          ${E?`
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
            ${v?`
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

            ${E?`
              <div class="px-3 py-1.5 flex items-center justify-between text-slate-400 bg-slate-50 text-[11px] cursor-default">
                <span class="flex items-center gap-1.5"><i class="fas fa-check text-emerald-500"></i>032 Recibo del Bien</span>
                <span class="text-[9px] text-emerald-600 font-mono font-bold">Enviado</span>
              </div>
            `:v?`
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

            ${E?`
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
    `}const f=c?"contado":S.radian_031_status==="sent"?"031":S.radian_033_status==="sent"?"033":S.radian_032_status==="sent"?"032":S.radian_030_status==="sent"?"030":"none",i=S.reception_source||"xml";return`
    <tr data-id="${S.id}" data-status="${S.status}" data-radian="${f}" data-source="${i}">
      <td class="font-medium text-xs">
        <i class="fas ${w[S.document_type]||"fa-file text-slate-500"} mr-2"></i>
        ${V[S.document_type]||S.document_type}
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
        ${g}
      </td>
      <td>
        <div class="flex items-center gap-1.5">
          <button class="btn btn-outline btn-sm text-[11px] py-1 px-2" title="Ver Detalle XML" onclick="viewDocXmlDetails('${S.id}')">
            <i class="fas fa-eye"></i>
          </button>

          ${S.status!=="contabilizado"?`
            <button class="btn btn-primary btn-sm text-[11px] py-1 px-2" title="Homologar y Contabilizar en ERP" onclick="openDocHomologationModal('${S.id}')">
              <i class="fas fa-magic"></i> Contabilizar
            </button>
            <button class="btn btn-outline btn-sm text-red-500 hover:bg-red-50 text-[11px] py-1 px-2 transition" title="Eliminar registro no contabilizado" onclick="deleteDocElectronico('${S.id}')">
              <i class="fas fa-trash-can"></i>
            </button>
          `:`
            ${s?`
              <span class="badge badge-orange text-xs" title="Comprobante en Borrador: ${t}">
                <i class="fas fa-file-pen mr-1"></i>${t||"Borrador"}
              </span>
              ${u?`
                <button class="btn btn-primary btn-sm text-[10px] py-0.5 px-1.5 transition ml-1" title="Aprobar comprobante contable y aplicar inventario" onclick="window.approveCdeTx('${S.id}', '${m==null?void 0:m.id}')">
                  <i class="fas fa-check mr-0.5"></i> Aprobar
                </button>
              `:""}
            `:`
              <span class="text-xs text-emerald-600 font-semibold" title="Transacción Aprobada: ${t}">
                <i class="fas fa-check-double mr-1"></i>${t||"Listo"}
              </span>
            `}
            ${l?`
              <button class="btn btn-outline btn-sm text-red-500 hover:bg-red-50 text-[10px] py-0.5 px-1.5 transition ml-1" title="Reversar contabilización" onclick="window.reverseDocContabilization('${S.id}')">
                <i class="fas fa-undo"></i> Reversar
              </button>
            `:""}
          `}
        </div>
      </td>
    </tr>
  `}async function oa(S,V){var c;if(!S||!S.length)return;const n=document.getElementById("cde-progress-container"),w=document.getElementById("cde-progress-label"),m=document.getElementById("cde-progress-percent"),t=document.getElementById("cde-progress-bar");n==null||n.classList.remove("hidden"),g(0,"Iniciando importación...");let r=0,s=0,o=0;const u=[];for(let f=0;f<S.length;f++){const i=S[f];if(g(0,`Abriendo ${i.name}...`),i.name.endsWith(".zip"))try{const p=await Ea.loadAsync(i),d=Object.keys(p.files).filter(v=>v.endsWith(".xml"));for(const v of d){const E=await p.files[v].async("string");u.push({name:v,content:E})}}catch(p){console.error(`Error descompresión ZIP ${i.name}:`,p),o++}else if(i.name.endsWith(".xml"))try{const p=await Aa(i);u.push({name:i.name,content:p})}catch(p){console.error(`Error leyendo XML ${i.name}:`,p),o++}}const l=u.length;if(!l){g(100,"Completado"),window.showToast("No se encontraron archivos XML válidos para importar","warning"),setTimeout(()=>n==null?void 0:n.classList.add("hidden"),2e3);return}const h=window.pb.currentUser;for(let f=0;f<l;f++){const i=u[f],p=Math.round(f/l*100);g(p,`Procesando ${i.name} (${f+1}/${l})...`);try{const d=Ca(i.content);if(!d){o++;continue}if((await window.pb.list("electronic_documents",{filter:`uuid = "${window.pb.escapeFilterValue(d.uuid)}"`,perPage:1})).items.length){s++;continue}const E={uuid:d.uuid,number:d.number,document_type:d.documentType,status:"pendiente",issue_date:d.issueDate,supplier_nit:d.supplierNit,supplier_name:d.supplierName,customer_nit:d.customerNit,customer_name:d.customerName,subtotal:d.subtotal,tax_amount:d.taxAmount,total:d.total,processed:!1,import_date:window.todayStr(),user_id:(h==null?void 0:h.id)||"",supplier_details:JSON.stringify(d.supplierDetails)},I=await window.pb.create("electronic_documents",E);if(d.uuid){const x=window.PB_URL||((c=window.pb)==null?void 0:c.baseUrl)||"";fetch(`${x}/api/radian/import-cufe`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cufe:d.uuid,number:d.number,supplier_name:d.supplierName,supplier_nit:d.supplierNit})}).catch(()=>{})}for(const x of d.lines)await window.pb.create("electronic_document_items",{document_id:I.id,code:x.code,unspsc_code:x.unspscCode,description:x.description,qty:x.qty,price:x.price,subtotal:x.subtotal});for(const x of d.taxes)await window.pb.create("electronic_document_taxes",{document_id:I.id,tax_type:x.taxType,rate:x.rate,base:x.base,amount:x.amount});r++}catch(d){console.error(`Error parseando/guardando XML ${i.name}:`,d),o++}}g(100,`Importación finalizada. Nuevos: ${r}, Omitidos: ${s}, Errores: ${o}`),window.showToast(`Importación masiva: ${r} nuevos importados, ${s} duplicados omitidos.`,"success"),setTimeout(()=>{n==null||n.classList.add("hidden"),ra(V)},3500);function g(f,i){m&&(m.textContent=`${f}%`),w&&(w.textContent=i),t&&(t.style.width=`${f}%`)}}function Aa(S){return new Promise((V,n)=>{const w=new FileReader;w.onload=()=>V(w.result),w.onerror=()=>n(w.error),w.readAsText(S)})}function ca(S,V){let n=S.getElementsByTagName(V)[0];if(!n){const w=V.split(":").pop()||"";n=S.getElementsByTagName(w)[0],n||(n=S.querySelector(`[localName="${w}"]`))}return n}function Ue(S,V){const n=ca(S,V);return n?n.textContent.trim():""}function Ct(S,V){let n=S;for(const w of V)if(n=ca(n,w),!n)return null;return n}function xe(S,V){const n=Ct(S,V);return n?n.textContent.trim():""}function kt(S,V=0,n=0){if(!S||!S.length)return[];const w={};for(const t of S){const r=(t.tax_type||t.taxType||"iva").toLowerCase(),s=parseFloat(t.rate)||0,o=`${r}_${s}`;w[o]||(w[o]=[]),w[o].push(t)}const m=[];for(const t of Object.keys(w)){const r=w[t],s=r.find(o=>Math.abs(parseFloat(o.amount||0)-n)<.05&&parseFloat(o.amount||0)>0||Math.abs(parseFloat(o.base||0)-V)<.05&&parseFloat(o.base||0)>0);if(s&&r.length>1)m.push({id:s.id,tax_type:(s.tax_type||s.taxType||"iva").toLowerCase(),taxType:(s.tax_type||s.taxType||"iva").toLowerCase(),rate:parseFloat(s.rate)||0,base:parseFloat(s.base)||V,amount:parseFloat(s.amount)||n});else{const o=r[0],u=r.length>1&&r.every(g=>Math.abs(parseFloat(g.base||0)-parseFloat(o.base||0))<.01&&Math.abs(parseFloat(g.amount||0)-parseFloat(o.amount||0))<.01);let l=0,h=0;u&&(Math.abs(parseFloat(o.amount||0)-n)<.05||Math.abs(parseFloat(o.base||0)-V)<.05)?(l=parseFloat(o.base)||0,h=parseFloat(o.amount)||0):(l=r.reduce((g,c)=>g+(parseFloat(c.base)||0),0),h=r.reduce((g,c)=>g+(parseFloat(c.amount)||0),0)),m.push({id:o.id,tax_type:(o.tax_type||o.taxType||"iva").toLowerCase(),taxType:(o.tax_type||o.taxType||"iva").toLowerCase(),rate:parseFloat(o.rate)||0,base:Math.round(l*100)/100,amount:Math.round(h*100)/100})}}return m}function Ca(S){let n=new DOMParser().parseFromString(S,"text/xml");if(n.getElementsByTagName("parsererror").length)throw new Error("El archivo XML no tiene un formato válido.");let w=n.documentElement;if(w.localName==="AttachedDocument"||w.tagName.endsWith("AttachedDocument")){const z=n.getElementsByTagName("cbc:Description")[0]||n.getElementsByTagName("Description")[0];if(z&&z.textContent){const J=z.textContent.trim();n=new DOMParser().parseFromString(J,"text/xml"),w=n.documentElement}}const m=w.localName||w.tagName.split(":").pop()||"";if(!["Invoice","CreditNote","DebitNote"].includes(m))throw new Error(`Tipo de documento XML no soportado: ${m}`);const r=Ue(n,"cbc:UUID")||Ue(n,"UUID"),s=Ue(n,"cbc:ID")||Ue(n,"ID"),o=Ue(n,"cbc:IssueDate")||Ue(n,"IssueDate");if(!r||!s)throw new Error("No se pudo extraer el CUFE o el número del documento.");let u=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyTaxScheme","cbc:CompanyID"]);u||(u=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyIdentification","cbc:ID"]));let l=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyLegalEntity","cbc:RegistrationName"]);l||(l=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyName","cbc:Name"])),l||(l=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyLegalEntity","cbc:Name"]));const h=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:Contact","cbc:ElectronicMail"]),g=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:Contact","cbc:Telephone"]);let c=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PhysicalLocation","cac:Address","cac:AddressLine","cbc:Line"]);c||(c=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:RegistrationAddress","cac:AddressLine","cbc:Line"]));let f=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PhysicalLocation","cac:Address","cbc:CityName"]);f||(f=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:RegistrationAddress","cbc:CityName"]));let i=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PhysicalLocation","cac:Address","cbc:CountrySubentity"]);i||(i=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:RegistrationAddress","cbc:CountrySubentity"]));let p=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PhysicalLocation","cac:Address","cac:Country","cbc:IdentificationCode"]);p||(p=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:RegistrationAddress","cac:Country","cbc:IdentificationCode"])||"CO");const d=xe(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyTaxScheme","cbc:TaxLevelCode"]);let v="COMUN";d&&(d.includes("O-13")?v="GRAN_CONTR":d.includes("O-48")||d.includes("R-99")?v="NO_RESP":d.includes("O-49")&&(v="SIMPLIFICADO"));const E=Ct(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyTaxScheme","cbc:CompanyID"])||Ct(n,["cac:AccountingSupplierParty","cac:Party","cac:PartyIdentification","cbc:ID"]),I=E&&E.getAttribute("schemeID")||"";let x=xe(n,["cac:AccountingCustomerParty","cac:Party","cac:PartyTaxScheme","cbc:CompanyID"]);x||(x=xe(n,["cac:AccountingCustomerParty","cac:Party","cac:PartyIdentification","cbc:ID"]));let R=xe(n,["cac:AccountingCustomerParty","cac:Party","cac:PartyLegalEntity","cbc:RegistrationName"]);R||(R=xe(n,["cac:AccountingCustomerParty","cac:Party","cac:PartyName","cbc:Name"]));const D=parseFloat(xe(n,["cac:LegalMonetaryTotal","cbc:LineExtensionAmount"]))||0,O=parseFloat(Ue(n,"cbc:TaxAmount"))||0;let k=parseFloat(xe(n,["cac:LegalMonetaryTotal","cbc:PayableAmount"]))||0;k||(k=parseFloat(xe(n,["cac:LegalMonetaryTotal","cbc:TaxInclusiveAmount"]))||0);let M="invoice_purchase";m==="CreditNote"?M="credit_note":m==="DebitNote"&&(M="debit_note");const q=[],y=m==="Invoice"?"cac:InvoiceLine":m==="CreditNote"?"cac:CreditNoteLine":"cac:DebitNoteLine",N=n.getElementsByTagName(y);for(let z=0;z<N.length;z++){const J=N[z],U=Ue(J,"cbc:ID"),ee=xe(J,["cac:Item","cbc:Description"]),C=xe(J,["cac:Item","cac:SellersItemIdentification","cbc:ID"]),T=xe(J,["cac:Item","cac:StandardItemIdentification","cbc:ID"]);let te=J.getElementsByTagName("cbc:InvoicedQuantity")[0]||J.getElementsByTagName("cbc:CreditedQuantity")[0]||J.getElementsByTagName("cbc:DebitedQuantity")[0];te||(te=J.querySelector('*[tagName*="Quantity"]'));const Y=parseFloat((te==null?void 0:te.textContent)||"0")||0,X=parseFloat(Ue(J,"cbc:LineExtensionAmount"))||0,fe=parseFloat(xe(J,["cac:Price","cbc:PriceAmount"]))||X/(Y||1);q.push({code:C||U,unspscCode:T,description:ee,qty:Y,price:fe,subtotal:X})}const a=[],B=n.getElementsByTagName("cac:TaxTotal");for(let z=0;z<B.length;z++){const J=B[z];if(J.parentNode!==w)continue;const U=J.getElementsByTagName("cac:TaxSubtotal");for(let ee=0;ee<U.length;ee++){const C=U[ee],T=xe(C,["cac:TaxCategory","cac:TaxScheme","cbc:ID"]),te=parseFloat(xe(C,["cac:TaxCategory","cbc:Percent"]))||0,Y=parseFloat(Ue(C,"cbc:TaxableAmount"))||0,X=parseFloat(Ue(C,"cbc:TaxAmount"))||0;let fe="iva";T==="02"?fe="ica":(T==="03"||T==="04")&&(fe="inc"),a.push({taxType:fe,rate:te,base:Y,amount:X})}}const ne=kt(a,D,O);return{uuid:r,number:s,documentType:M,issueDate:o,supplierNit:u.replace(/[^0-9\-]/g,""),supplierName:l||"Proveedor Desconocido",customerNit:x.replace(/[^0-9\-]/g,""),customerName:R||"Adquirente",subtotal:D,taxAmount:O,total:k,lines:q,taxes:ne,supplierDetails:{email:h||"",phone:g||"",address:c||"",city:f||"",department:i||"",country:p||"",dv:I||"",tax_regime:v,person_type:u.replace(/[^0-9]/g,"").length>=9&&(u.startsWith("8")||u.startsWith("9"))?"JURIDICA":"NATURAL"}}}async function ka(S){try{const V=await window.pb.get("electronic_documents",S);if(V.status==="contabilizado")return window.showToast("No se puede eliminar un documento que ya fue contabilizado. Reversa la contabilización primero.","warning");if(!confirm(`¿Estás seguro de eliminar el documento ${V.number} (${V.supplier_name})? Esta acción borrará el registro del grid.`))return;const[n,w]=await Promise.all([window.pb.listAll("electronic_document_items",{filter:`document_id = "${S}"`}),window.pb.listAll("electronic_document_taxes",{filter:`document_id = "${S}"`})]);for(const m of n)await window.pb.delete("electronic_document_items",m.id).catch(()=>{});for(const m of w)await window.pb.delete("electronic_document_taxes",m.id).catch(()=>{});await window.pb.delete("electronic_documents",S),window.showToast("Documento electrónico eliminado correctamente","success"),Le()}catch(V){window.showToast(`Error al eliminar documento: ${V.message}`,"error")}}async function Sa(S){try{const V=await window.pb.get("electronic_documents",S),n=await window.pb.listAll("electronic_document_items",{filter:`document_id = "${S}"`}),w=await window.pb.listAll("electronic_document_taxes",{filter:`document_id = "${S}"`}),m=kt(w,V.subtotal,V.tax_amount),t=`
      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-2 text-xs border-b pb-3">
          <div><strong>CUFE/CUDE:</strong> <span class="font-mono break-all text-[11px]">${V.uuid}</span></div>
          <div><strong>Número:</strong> <span class="font-mono font-bold text-slate-800">${V.number}</span></div>
          <div><strong>Emisor (Proveedor):</strong> ${V.supplier_name} (NIT: ${V.supplier_nit})</div>
          <div><strong>Receptor:</strong> ${V.customer_name} (NIT: ${V.customer_nit})</div>
          <div><strong>Fecha Emisión:</strong> ${V.issue_date}</div>
          <div><strong>Importado:</strong> ${V.import_date}</div>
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
              ${m.length?m.map(r=>`
                <div class="flex justify-between font-mono">
                  <span>${r.tax_type.toUpperCase()} (${r.rate}%)</span>
                  <span>Base: ${window.fmt(r.base)} | Imp: ${window.fmt(r.amount)}</span>
                </div>
              `).join(""):'<div class="text-gray-400 text-center">Exento de impuestos</div>'}
            </div>
          </div>
          <div class="flex flex-col justify-end items-end space-y-1 text-xs">
            <div>Subtotal: <span class="font-mono font-semibold">${window.fmt(V.subtotal)}</span></div>
            <div>Impuestos: <span class="font-mono font-semibold">${window.fmt(V.tax_amount)}</span></div>
            <div class="text-sm font-bold" style="color: #7C3AED;">Total: <span class="font-mono">${window.fmt(V.total)}</span></div>
          </div>
        </div>
      </div>
    `;window.openModal("Detalles de XML Factura Electrónica",t,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0)}catch(V){window.showToast(V.message,"error")}}async function At(S){if(!S)return null;const V=String(S).trim(),n=V.split("-")[0].replace(/[^0-9a-zA-Z]/g,""),w=V.replace(/[^0-9a-zA-Z]/g,"");try{let m=await window.pb.list("third_parties",{filter:`doc_number = "${V}" || doc_number = "${n}" || doc_number = "${w}"`,perPage:1}).catch(()=>({items:[]}));if(m.items&&m.items.length)return m.items[0];if(n){const t=await window.pb.listAll("third_parties",{filter:`doc_number ~ "${n}"`}).catch(()=>[]);if(t&&t.length){const r=t.find(s=>{const o=(s.doc_number||"").replace(/[^0-9a-zA-Z]/g,"");return o===n||o===w||o.includes(n)});if(r)return r}}}catch(m){console.warn("[findThirdPartyByNit] Error al buscar tercero:",m)}return null}async function Ta(S){var V,n,w,m;try{const t=await window.pb.get("electronic_documents",S),r=await window.pb.listAll("electronic_document_items",{filter:`document_id = "${S}"`}),s=await window.pb.listAll("electronic_document_taxes",{filter:`document_id = "${S}"`}),o=kt(s,t.subtotal,t.tax_amount),u=t.supplier_nit.split("-")[0].trim();let l=await At(t.supplier_nit);const h=await window.pb.listAll("homologation_rules"),g=h.find(P=>P.rule_type==="supplier"&&(P.key_value===t.supplier_nit||P.key_value===u)),c=`OPT_AUTORULES_${u}`,f=h.find(P=>P.rule_type==="keyword"&&P.key_value===c),i=f?f.account_code!=="disabled":!0,[p,d,v,E]=await Promise.all([window.API.getAccounts(!0),window.pb.listAll("transaction_types",{filter:"active=true"}),window.pb.listAll("products",{filter:"active=true",sort:"name"}),window.pb.listAll("bank_accounts",{filter:"active=true",sort:"name",expand:"account_id"}).catch(()=>[])]),I=p.filter(P=>P.active!==!1&&(P.code.startsWith("1105")||P.code.startsWith("1110")||P.code.startsWith("1120"))).sort((P,G)=>P.code.localeCompare(G.code)),x=p.filter(P=>P.active!==!1&&(P.code.startsWith("22")||P.code.startsWith("23"))).sort((P,G)=>P.code.localeCompare(G.code)),R=await window.API.getSetting("cde_default_payable_account").catch(()=>"")||"220501",O=((P,G=30)=>{try{const H=new Date((P||window.todayStr())+"T12:00:00");return H.setDate(H.getDate()+G),window.getColombiaDateStr(H)}catch{return P||window.todayStr()}})(t.issue_date||t.date,30),k=await window.API.getSetting("cde_default_expense_account").catch(()=>"")||"519530",M=await window.API.getSetting("cde_default_inventory_account").catch(()=>"")||"143501",q=(g==null?void 0:g.account_code)||k,y=await window.API.getSetting("cde_consolidate_accounting").catch(()=>"")==="true",N=!!l,a=(l==null?void 0:l.tax_regime)||"COMUN",B=a==="AUTORRETENEDOR"||a==="REGIMEN_SIMPLE",ne=a==="GRAN_CONTR";let z="COMPRAS_DECL",J=2.5,U=!0;B?(J=0,U=!1):(l==null?void 0:l.person_type)==="NATURAL"&&(z="COMPRAS_NODECL",J=3.5);const ee=await window.API.getSetting("company_third_party_id").catch(()=>"");let C=null;if(ee&&(C=await window.pb.get("third_parties",ee).catch(()=>null)),!C){const P=t.customer_nit||await window.API.getSetting("company_nit").catch(()=>"");P&&(C=await At(P))}const T=((C==null?void 0:C.tax_regime)||"").toUpperCase();let te=[];if(C!=null&&C.resp)try{te=typeof C.resp=="string"?JSON.parse(C.resp):C.resp}catch{}const Y=T==="NO_RESP"||T==="SIMPLIFICADO"||te.includes("49")||te.includes("53")||(C==null?void 0:C.tax_regime)==="NO_RESP",X=Y?"MAYOR_COSTO":"DESCONTABLE",fe=P=>{var G;if(P==="invoice_purchase"){let H=d.find(Q=>Q.prefix==="FC");if(H||(H=d.find(Q=>{var ie;return((ie=Q.prefix)==null?void 0:ie.startsWith("FC"))&&!Q.prefix.includes("NC")&&!Q.prefix.includes("ND")}),H)||(H=d.find(Q=>{var ie;return(ie=Q.name)==null?void 0:ie.toLowerCase().includes("factura de compra")}),H)||(H=d.find(Q=>{const ie=(Q.name||"").toLowerCase(),we=(Q.prefix||"").toUpperCase();return ie.includes("compra")&&!ie.includes("crédito")&&!ie.includes("credito")&&!ie.includes("débito")&&!ie.includes("debito")&&!ie.includes("devolución")&&!ie.includes("devolucion")&&!we.startsWith("NC")&&!we.startsWith("ND")}),H))return H.id}else if(P==="credit_note"){let H=d.find(Q=>Q.prefix==="NCFC"||Q.prefix==="NCC");if(H||(H=d.find(Q=>{var ie,we,Ee,de,Te;return(((ie=Q.prefix)==null?void 0:ie.startsWith("NC"))||((we=Q.name)==null?void 0:we.toLowerCase().includes("crédito"))||((Ee=Q.name)==null?void 0:Ee.toLowerCase().includes("credito")))&&(((de=Q.name)==null?void 0:de.toLowerCase().includes("compra"))||((Te=Q.name)==null?void 0:Te.toLowerCase().includes("devolución")))}),H)||(H=d.find(Q=>{var ie;return(ie=Q.prefix)==null?void 0:ie.startsWith("NC")}),H))return H.id}else if(P==="debit_note"){let H=d.find(Q=>Q.prefix==="NDFC"||Q.prefix==="NDC");if(H||(H=d.find(Q=>{var ie;return(ie=Q.prefix)==null?void 0:ie.startsWith("ND")}),H))return H.id}else if(P==="support_document"){let H=d.find(Q=>Q.prefix==="DS");if(H||(H=d.find(Q=>{var ie;return(ie=Q.name)==null?void 0:ie.toLowerCase().includes("soporte")}),H))return H.id}return((G=d[0])==null?void 0:G.id)||""},ke=fe(t.document_type||"invoice_purchase"),ce=t.document_type==="invoice_purchase"||t.document_type==="credit_note",me=P=>{if(P.unspsc_code){const H=h.find(Q=>Q.rule_type==="unspsc"&&Q.key_value===P.unspsc_code);if(H)return H.account_code}if(P.code){const H=String(P.code).trim(),Q=h.find(ie=>ie.rule_type==="keyword"&&(ie.key_value===`EXP_${u}_${H}`||ie.key_value===`EXP_${t.supplier_nit}_${H}`));if(Q)return Q.account_code}const G=h.find(H=>{var Q;return H.rule_type==="keyword"&&!H.key_value.startsWith("OPT_")&&!H.key_value.startsWith("SKU_")&&!H.key_value.startsWith("INVACC_")&&!H.key_value.startsWith("EXP_")&&((Q=P.description)==null?void 0:Q.toLowerCase().includes(H.key_value.toLowerCase()))});return G?G.account_code:q},be=P=>{const G=P.code?String(P.code).trim():"";if(G){const H=`SKU_${u}_${G}`,Q=`${u}_${G}`,ie=`${t.supplier_nit}_${G}`,we=h.find(de=>de.rule_type==="keyword"&&(de.key_value===H||de.key_value===Q||de.key_value===ie));if(we&&we.account_code){const de=v.find(Te=>Te.code.toLowerCase()===we.account_code.toLowerCase());if(de)return de}const Ee=v.find(de=>de.code.toLowerCase()===G.toLowerCase());if(Ee)return Ee}return null},Ae=(P,G)=>{if(G&&G.inventory_account_id){const Q=p.find(ie=>ie.id===G.inventory_account_id);if(Q)return Q.code}const H=P.code?String(P.code).trim():"";if(H){const Q=`INVACC_${u}_${H}`,ie=h.find(we=>we.rule_type==="keyword"&&(we.key_value===Q||we.key_value===`INVACC_${t.supplier_nit}_${H}`));if(ie&&ie.account_code)return ie.account_code}return M},Oe=`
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
        <div id="cde-thirdparty-warning" class="p-3 rounded-xl border flex items-center justify-between ${N?"bg-emerald-50 border-emerald-200 text-emerald-800":"bg-amber-50 border-amber-200 text-amber-800"}">
          <div>
            <i class="fas ${N?"fa-circle-check":"fa-circle-exclamation"} mr-2"></i>
            <span>
              ${N?`
                Tercero: <strong>${window.esc(l.name)}</strong> | Régimen: <span class="badge ${B?"badge-blue":"badge-gray"} uppercase">${a}</span>
                ${B?'<strong class="ml-1 text-indigo-700">(Exento ReteFuente)</strong>':""}
              `:`El proveedor <strong>${window.esc(t.supplier_name)}</strong> no está registrado en GRAVY.`}
            </span>
          </div>
          ${N?"":`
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
            ${o.length?o.map(P=>`
              <div class="bg-white p-2 rounded-lg border flex justify-between items-center text-xs font-mono">
                <span class="font-bold text-indigo-900">${P.tax_type.toUpperCase()} (${P.rate}%)</span>
                <span>Base: ${window.fmt(P.base)} <br><strong>Imp: ${window.fmt(P.amount)}</strong></span>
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
            <span class="text-[10px] text-indigo-700 font-semibold px-2 py-0.5 rounded-full ${Y?"bg-amber-100 text-amber-900 border border-amber-300":"bg-emerald-100 text-emerald-900 border border-emerald-300"}">
              ${Y?"⚠️ Empresa Receptora: No Responsable de IVA":"✓ Empresa Receptora: Responsable de IVA"}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-center pt-1">
            <div>
              <label class="block text-[11px] font-semibold text-slate-700 mb-1">Destino Contable del IVA</label>
              <select id="cde-iva-treatment" class="form-input w-full font-bold text-xs" style="border-color:#818CF8;">
                <option value="MAYOR_COSTO" ${X==="MAYOR_COSTO"?"selected":""}>
                  📦 IVA Mayor Valor del Costo / Gasto (Art. 488 E.T.)
                </option>
                <option value="DESCONTABLE" ${X==="DESCONTABLE"?"selected":""}>
                  📊 IVA Descontable en Compras (Cuenta PUC 2408)
                </option>
              </select>
            </div>

            <div id="cde-iva-treatment-info" class="text-[11px] p-2.5 rounded-lg border ${X==="MAYOR_COSTO"?"bg-amber-50/80 border-amber-200 text-amber-900":"bg-indigo-50/80 border-indigo-200 text-indigo-950"} leading-tight">
              ${X==="MAYOR_COSTO"?`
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
              ${d.map(P=>`
                <option value="${P.id}" ${P.id===ke?"selected":""}>[${P.prefix}] ${P.name}</option>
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
                ${E.length?E.map(P=>{var ie,we;const G=((we=(ie=P.expand)==null?void 0:ie.account_id)==null?void 0:we.code)||"",H=P.number?` N° ${P.number}`:"",Q=G?` — PUC: ${G}`:"";return`
                    <option value="${P.id}">
                      🏦 ${window.esc(P.name)}${window.esc(H)}${Q}
                    </option>
                  `}).join(""):`
                  ${I.map(P=>`
                    <option value="${P.id}">
                      [${P.code}] ${P.name} (${P.code.startsWith("1105")?"💵 Efectivo / Caja":"🏦 Banco / Tarjeta"})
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
                  ${x.map(P=>`
                    <option value="${P.code}" ${P.code===R||P.code.startsWith("2205")&&R.startsWith("2205")?"selected":""}>
                      [${P.code}] ${P.name}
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
                  <input type="checkbox" id="cde-apply-reterenta" class="w-4 h-4 accent-indigo-600 cursor-pointer" ${U?"checked":""}>
                  <span>ReteFuente (Renta)</span>
                </label>
                <span id="cde-val-reterenta" class="font-mono font-bold text-indigo-900 text-xs">$ 0</span>
              </div>
              <div>
                <label class="block text-[10px] text-slate-500 font-semibold mb-0.5">Concepto Tributario DIAN</label>
                <select id="cde-concept-reterenta" class="form-input text-xs w-full py-1 px-2 font-medium">
                  <option value="COMPRAS_DECL" data-rate="2.5" data-acc="236540" ${z==="COMPRAS_DECL"?"selected":""}>Compras Generales - Declarante (2.5%)</option>
                  <option value="COMPRAS_NODECL" data-rate="3.5" data-acc="236540" ${z==="COMPRAS_NODECL"?"selected":""}>Compras Generales - No Declarante (3.5%)</option>
                  <option value="SERVICIOS_DECL" data-rate="4.0" data-acc="236525">Servicios Generales - Declarante (4.0%)</option>
                  <option value="SERVICIOS_NODECL" data-rate="6.0" data-acc="236525">Servicios Generales - No Declarante (6.0%)</option>
                  <option value="TRANSPORTE" data-rate="1.0" data-acc="236525">Transporte de Carga y Fletes (1.0%)</option>
                  <option value="ARRIENDO_INM" data-rate="3.5" data-acc="236530">Arrendamiento Inmuebles (3.5%)</option>
                  <option value="ARRIENDO_MUEB" data-rate="4.0" data-acc="236530">Arrendamiento Bienes Muebles (4.0%)</option>
                  <option value="HONORARIOS_PN" data-rate="10.0" data-acc="236515">Honorarios / Comisiones PN (10.0%)</option>
                  <option value="HONORARIOS_PJ" data-rate="11.0" data-acc="236515">Honorarios / Consultoría PJ (11.0%)</option>
                  <option value="COMBUSTIBLES" data-rate="0.1" data-acc="236540">Combustibles y Derivados (0.1%)</option>
                  <option value="CUSTOM" data-rate="${J}" data-acc="236540">Personalizada / Otra Tarifa...</option>
                </select>
              </div>
              <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                <span class="text-[10px] text-slate-500 font-mono">Base: ${window.fmt(t.subtotal)}</span>
                <div class="flex items-center gap-1">
                  <span class="text-[10px] text-slate-400">Tarifa:</span>
                  <input type="number" step="0.1" id="cde-rate-reterenta" class="form-input text-xs w-16 py-0.5 px-1 font-bold font-mono text-right" value="${J}">
                  <span class="text-xs font-mono font-bold">%</span>
                </div>
              </div>
            </div>

            <!-- 2. ReteIVA -->
            <div class="bg-white p-2.5 rounded-lg border border-indigo-100 flex flex-col justify-between space-y-2 shadow-xs">
              <div class="flex items-center justify-between">
                <label for="cde-apply-reteiva" class="font-bold cursor-pointer select-none text-slate-800 text-xs flex items-center gap-1.5">
                  <input type="checkbox" id="cde-apply-reteiva" class="w-4 h-4 accent-indigo-600 cursor-pointer" ${ne?"checked":""}>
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
            <input type="checkbox" id="cde-doc-consolidate" class="w-4 h-4 accent-indigo-600 cursor-pointer" ${y?"checked":""}>
            <span>Consolidar contabilización (Un solo asiento contable global para todo el documento)</span>
          </label>
        </div>

        <!-- Panel 1: Consolidado General (Modo Consolidado) -->
        <div id="cde-consolidated-panel" class="${y?"":"hidden"} border rounded-xl p-3 bg-white grid grid-cols-1 md:grid-cols-2 gap-3 items-center shadow-sm border-slate-200">
          <div>
            <div class="font-semibold text-slate-800">Consolidado General de Compra / Gasto</div>
            <div id="cde-consolidated-help-text" class="text-[10px] text-gray-500 mt-0.5">
              ${X==="MAYOR_COSTO"?`Se imputará el total completo ($ ${window.fmt(t.subtotal+t.tax_amount)} con IVA incluido) a una sola cuenta contable global.`:`Se imputará el subtotal completo ($ ${window.fmt(t.subtotal)}) a una sola cuenta contable global.`}
            </div>
          </div>
          <div class="relative">
            <label class="block text-[10px] uppercase font-bold text-slate-600 mb-1">Cuenta PUC (Gasto / Activo)</label>
            <input type="text" 
                   class="form-input cde-account-search w-full text-xs font-mono" 
                   id="cde-acc-input-0" 
                   data-index="0" 
                   placeholder="Buscar cuenta PUC por código o nombre..." 
                   value="${q}">
            <input type="hidden" id="cde-acc-code-0" value="${q}">
            <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-40 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-acc-results-0"></div>
          </div>
        </div>

        <!-- Panel 2: Detallado por Ítems -->
        <div id="cde-itemized-panel" class="${y?"hidden":""} space-y-3">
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
            ${r.map((P,G)=>{const H=be(P),Q=ce?"inventory":"expense",ie=me(P),we=Ae(P,H),Ee=H?H.code:P.code||"",de=H?`${H.code} — ${H.name}`:"",Te=H?H.id:"";return`
                <div class="border rounded-xl p-2.5 bg-white space-y-2 shadow-sm border-slate-200 hover:border-indigo-200 transition-colors" id="cde-item-card-${G}">
                  <!-- Encabezado del Ítem XML -->
                  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                    <div class="flex-1 min-w-[240px]">
                      <span class="font-bold text-slate-800 text-xs">${G+1}. ${window.esc(P.description)}</span>
                      <div class="text-[10px] text-slate-500 font-mono mt-0.5">
                        Cód. Proveedor XML: <strong class="text-slate-700">${window.esc(P.code||"S/N")}</strong> 
                        ${P.unspsc_code?` | UNSPSC: ${P.unspsc_code}`:""} | 
                        Cant: ${window.fmtN(P.qty)} | Val Unit: ${window.fmt(P.price)} | 
                        <strong>Subtotal: ${window.fmt(P.subtotal)}</strong>
                      </div>
                    </div>
                    <!-- Dropdown de Tipo de Imputación -->
                    <div class="flex items-center gap-1">
                      <label class="text-[10px] font-bold text-slate-500">Destino:</label>
                      <select class="form-input text-xs py-1 px-2 font-bold cde-line-type-select ${Q==="inventory"?"bg-indigo-50 text-indigo-700 border-indigo-300":"bg-amber-50 text-amber-700 border-amber-300"}" 
                              id="cde-line-type-${G}" data-index="${G}">
                        <option value="inventory" ${Q==="inventory"?"selected":""}>📦 Inventario (Kardex)</option>
                        <option value="expense" ${Q==="expense"?"selected":""}>📋 Servicio / Gasto (PUC)</option>
                      </select>
                    </div>
                  </div>

                  <!-- Panel MODO 1: Producto Inventario (1 Sola Fila Compacta: PUC | SKU | Buscador Dinámico) -->
                  <div id="cde-panel-inventory-${G}" class="${Q==="inventory"?"":"hidden"} bg-indigo-50/40 p-2 rounded-xl border border-indigo-100">
                    <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                      
                      <!-- Campo A: Cuenta PUC Inventario (3 de 12) -->
                      <div class="md:col-span-3 relative">
                        <label class="block text-[9px] uppercase font-bold text-slate-600 mb-0.5">
                          <i class="fas fa-book-bookmark mr-1 text-indigo-500"></i> Cuenta PUC Inventario
                        </label>
                        <input type="text" 
                               class="form-input cde-account-search w-full text-xs font-mono bg-white" 
                               id="cde-inv-acc-input-${G}" 
                               data-index="${G}" 
                               placeholder="Ej. 143501" 
                               value="${we}">
                        <input type="hidden" id="cde-inv-acc-code-${G}" value="${we}">
                        <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-40 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-inv-acc-results-${G}"></div>
                      </div>

                      <!-- Campo B: Código / SKU Interno ERP (3 de 12) -->
                      <div class="md:col-span-3">
                        <label class="block text-[9px] uppercase font-bold text-slate-600 mb-0.5">
                          <i class="fas fa-barcode mr-1 text-indigo-500"></i> Cód. / SKU Interno ERP
                        </label>
                        <input type="text" 
                               class="form-input w-full font-mono font-bold text-xs border-indigo-200 focus:border-indigo-600 bg-white" 
                               id="cde-prod-sku-${G}" 
                               placeholder="Ej. REF-1002" 
                               value="${window.esc(Ee)}">
                      </div>

                      <!-- Campo C: BUSCADOR DINÁMICO de Productos ERP en Vivo (6 de 12) -->
                      <div class="md:col-span-6 relative">
                        <div class="flex justify-between items-center mb-0.5">
                          <label class="block text-[9px] uppercase font-bold text-slate-600">
                            <i class="fas fa-magnifying-glass mr-1 text-indigo-500"></i> Buscador Dinámico de Producto ERP
                          </label>
                          <span id="cde-prod-status-badge-${G}" class="text-[9px] px-1.5 py-0.2 rounded font-semibold ${H?"bg-emerald-50 text-emerald-700 border border-emerald-200":"bg-amber-50 text-amber-700 border border-amber-200"}">
                            ${H?"✓ En Catálogo ERP":"★ Nuevo Producto"}
                          </span>
                        </div>
                        <input type="text" 
                               class="form-input cde-product-search w-full text-xs bg-white font-medium" 
                               id="cde-prod-input-${G}" 
                               data-index="${G}" 
                               placeholder="Buscar por código o nombre en catálogo ERP..." 
                               value="${window.esc(de)}">
                        <input type="hidden" id="cde-prod-id-${G}" value="${Te}">
                        <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-48 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-prod-results-${G}"></div>
                      </div>

                    </div>
                  </div>

                  <!-- Panel MODO 2: Cuenta PUC Servicio / Gasto -->
                  <div id="cde-panel-expense-${G}" class="${Q==="expense"?"":"hidden"} space-y-1 bg-amber-50/50 p-2.5 rounded-xl border border-amber-100 relative">
                    <label class="block text-[9px] uppercase font-bold text-amber-900 mb-0.5">
                      <i class="fas fa-book-bookmark mr-1 text-amber-600"></i> Cuenta Contable PUC (Gasto / Servicio)
                    </label>
                    <input type="text" 
                           class="form-input cde-account-search w-full text-xs font-mono bg-white" 
                           id="cde-acc-input-${G}" 
                           data-index="${G}" 
                           placeholder="Buscar código PUC (ej. 519530) o nombre..." 
                           value="${ie}">
                    <input type="hidden" id="cde-acc-code-${G}" value="${ie}">
                    <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-40 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-acc-results-${G}"></div>
                  </div>

                </div>
              `}).join("")}
          </div>
        </div>

        <div class="flex items-center gap-2 pt-2 border-t">
          <input type="checkbox" id="cde-save-rules" ${i?"checked":""} class="w-4 h-4 accent-indigo-600 cursor-pointer">
          <label for="cde-save-rules" class="cursor-pointer font-medium select-none text-slate-700">
            Recordar estos códigos SKU y cuentas PUC como reglas de homologación automáticas para este proveedor
            ${i?"":'<span class="ml-2 text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200"><i class="fas fa-ban mr-1"></i>Preferencia guardada: Desactivado para este NIT</span>'}
          </label>
        </div>
      </div>
    `,Ne=`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-cde-submit-accounting" ${N?"":"disabled"}>
        <i class="fas fa-receipt mr-1"></i> Contabilizar Transacción
      </button>
    `;window.openModal("Homologación & Asignación de Códigos ERP",Oe,Ne,!0);const e=document.getElementById("cde-payment-form"),F=document.getElementById("cde-panel-contado"),L=document.getElementById("cde-panel-credito");e==null||e.addEventListener("change",()=>{e.value==="CONTADO"?(F==null||F.classList.remove("hidden"),L==null||L.classList.add("hidden")):(L==null||L.classList.remove("hidden"),F==null||F.classList.add("hidden"))});const _=document.getElementById("cde-doc-consolidate"),b=document.getElementById("cde-consolidated-panel"),A=document.getElementById("cde-itemized-panel");_==null||_.addEventListener("change",()=>{_.checked?(b==null||b.classList.remove("hidden"),A==null||A.classList.add("hidden")):(A==null||A.classList.remove("hidden"),b==null||b.classList.add("hidden"))}),We(document.getElementById("cde-acc-input-0"),document.getElementById("cde-acc-code-0"),document.getElementById("cde-acc-results-0"),p);const j=()=>{var Qe,et,gt,tt,st,rt;const P=t.subtotal||0,G=t.tax_amount||0,H=t.total||0,Q=(Qe=document.getElementById("cde-apply-reterenta"))==null?void 0:Qe.checked,ie=(et=document.getElementById("cde-apply-reteiva"))==null?void 0:et.checked,we=(gt=document.getElementById("cde-apply-reteica"))==null?void 0:gt.checked,Ee=parseFloat(((tt=document.getElementById("cde-rate-reterenta"))==null?void 0:tt.value)||"0")||0,de=parseFloat(((st=document.getElementById("cde-rate-reteiva"))==null?void 0:st.value)||"0")||0,Te=parseFloat(((rt=document.getElementById("cde-rate-reteica"))==null?void 0:rt.value)||"0")||0,Ce=Q?Math.round(P*(Ee/100)):0,ze=ie?Math.round(G*(de/100)):0,Ze=we?Math.round(P*(Te/1e3)):0,Ke=Ce+ze+Ze,Ve=H-Ke,it=document.getElementById("cde-val-reterenta"),Ge=document.getElementById("cde-val-reteiva"),ot=document.getElementById("cde-val-reteica"),Ye=document.getElementById("cde-total-retenciones-val"),Je=document.getElementById("cde-neto-cxp-val");it&&(it.textContent=window.fmt(Ce)),Ge&&(Ge.textContent=window.fmt(ze)),ot&&(ot.textContent=window.fmt(Ze)),Ye&&(Ye.textContent=window.fmt(Ke)),Je&&(Je.textContent=window.fmt(Ve))},W=document.getElementById("cde-concept-reterenta"),$=document.getElementById("cde-rate-reterenta");W==null||W.addEventListener("change",()=>{const P=W.options[W.selectedIndex],G=P.getAttribute("data-rate");G!==null&&P.value!=="CUSTOM"&&($.value=G),j()}),$==null||$.addEventListener("input",()=>{W.options[W.selectedIndex].getAttribute("data-rate")!==$.value&&(W.value="CUSTOM"),j()});const Z=document.getElementById("cde-concept-reteiva"),ae=document.getElementById("cde-rate-reteiva");Z==null||Z.addEventListener("change",()=>{const P=Z.options[Z.selectedIndex],G=P.getAttribute("data-rate");G!==null&&P.value!=="CUSTOM"&&(ae.value=G),j()}),ae==null||ae.addEventListener("input",()=>{Z.options[Z.selectedIndex].getAttribute("data-rate")!==ae.value&&(Z.value="CUSTOM"),j()});const K=document.getElementById("cde-concept-reteica"),oe=document.getElementById("cde-rate-reteica");K==null||K.addEventListener("change",()=>{const P=K.options[K.selectedIndex],G=P.getAttribute("data-rate");G!==null&&P.value!=="CUSTOM"&&(oe.value=G),j()}),oe==null||oe.addEventListener("input",()=>{K.options[K.selectedIndex].getAttribute("data-rate")!==oe.value&&(K.value="CUSTOM"),j()}),["cde-apply-reterenta","cde-apply-reteiva","cde-apply-reteica","cde-rate-reterenta","cde-rate-reteiva","cde-rate-reteica"].forEach(P=>{const G=document.getElementById(P);G==null||G.addEventListener("change",j),G==null||G.addEventListener("input",j)}),j();const ge=document.getElementById("cde-iva-treatment"),re=document.getElementById("cde-iva-treatment-info"),De=document.getElementById("cde-consolidated-help-text");ge==null||ge.addEventListener("change",()=>{const P=ge.value==="MAYOR_COSTO";re&&(P?(re.className="text-[11px] p-2.5 rounded-lg border bg-amber-50/80 border-amber-200 text-amber-900 leading-tight",re.innerHTML=`
            <i class="fas fa-info-circle mr-1 text-amber-600"></i>
            <strong>Mayor Valor del Costo/Gasto:</strong> El IVA (${window.fmt(t.tax_amount)}) se acumulará directamente a las cuentas de inventario o gasto del comprobante. No se debitará saldo a la cuenta 2408.
          `):(re.className="text-[11px] p-2.5 rounded-lg border bg-indigo-50/80 border-indigo-200 text-indigo-950 leading-tight",re.innerHTML=`
            <i class="fas fa-info-circle mr-1 text-indigo-600"></i>
            <strong>IVA Descontable:</strong> El IVA (${window.fmt(t.tax_amount)}) se causará a la cuenta PUC 2408 para deducción en la declaración bimestral/cuatrimestral de IVA ante la DIAN.
          `)),De&&(De.textContent=P?`Se imputará el total completo ($ ${window.fmt(t.subtotal+t.tax_amount)} con IVA incluido) a una sola cuenta contable global.`:`Se imputará el subtotal completo ($ ${window.fmt(t.subtotal)}) a una sola cuenta contable global.`)});const je=()=>{const P=document.getElementById("cde-auto-calc-price-global"),G=document.getElementById("cde-calc-container-global"),H=document.getElementById("cde-calc-preview-badge-global"),Q=document.getElementById("cde-margin-unit-label-global"),ie=document.getElementById("cde-margin-type-global"),we=document.getElementById("cde-margin-factor-global"),Ee=document.getElementById("cde-rounding-type-global"),de=(P==null?void 0:P.checked)||!1;if(G&&(G.style.display=de?"":"none"),Q&&ie&&(Q.textContent=ie.value==="FACTOR"?"x":"%"),!de){H&&(H.className="text-xs px-2.5 py-1 rounded-full font-semibold bg-gray-100 text-gray-600 border border-gray-200",H.textContent="Sin cálculo automático");return}const Te=parseFloat((we==null?void 0:we.value)||"0")||0,Ce=(ie==null?void 0:ie.value)||"MARKUP_COST",ze=(Ee==null?void 0:Ee.value)||"NEAREST_100";if(Te<=0){H&&(H.className="text-xs px-2.5 py-1 rounded-full font-semibold bg-amber-50 text-amber-700 border border-amber-200",H.textContent="Ingresa Factor / Margen > 0 para calcular");return}const Ze=r.find(Ve=>(Ve.price||0)>0)||r[0],Ke=Ze&&Number(Ze.price)||0;if(Ke>0){const Ve=It(Ke,Te,Ce,ze);if(H){const it=Ce==="MARGIN_SALE"?"s/Venta":Ce==="FACTOR"?"Mult.":"Markup";H.className="text-xs px-2.5 py-1 rounded-full font-semibold bg-blue-50 text-blue-700 border border-blue-200",H.innerHTML=`<i class="fas fa-check-circle mr-1 text-blue-600"></i>Ejemplo Precio 1: ${window.fmt(Ve.price)} <span class="opacity-80 font-normal ml-1">(Ganancia: ${window.fmt(Ve.profit)} · ${Ve.marginOnSalePercent.toFixed(1)}% ${it})</span>`}}else H&&(H.className="text-xs px-2.5 py-1 rounded-full font-semibold bg-blue-50 text-blue-700 border border-blue-200",H.textContent="Cálculo automático activo para la compra")};["cde-auto-calc-price-global","cde-margin-factor-global","cde-margin-type-global","cde-rounding-type-global"].forEach(P=>{const G=document.getElementById(P);G==null||G.addEventListener("change",je),G==null||G.addEventListener("input",je)}),je(),(V=document.getElementById("btn-cde-all-inv"))==null||V.addEventListener("click",()=>{r.forEach((P,G)=>{const H=document.getElementById(`cde-line-type-${G}`);H&&(H.value="inventory",H.dispatchEvent(new Event("change")))})}),(n=document.getElementById("btn-cde-all-exp"))==null||n.addEventListener("click",()=>{r.forEach((P,G)=>{const H=document.getElementById(`cde-line-type-${G}`);H&&(H.value="expense",H.dispatchEvent(new Event("change")))})});const Re=document.getElementById("cde-doc-type-select"),Xe=document.getElementById("cde-tx-type-id");Re==null||Re.addEventListener("change",()=>{const P=Re.value,G=fe(P);G&&(Xe.value=G)}),N||(w=document.getElementById("btn-cde-create-tp"))==null||w.addEventListener("click",async()=>{try{let P={};if(t.supplier_details)try{P=JSON.parse(t.supplier_details)}catch(ie){console.warn("Error parsing supplier details:",ie)}const G={name:t.supplier_name,doc_type:"NIT",doc_number:u,type:"PROVEEDOR",person_type:P.person_type||(u.length>=9?"JURIDICA":"NATURAL"),active:!0,email:P.email||"",phone:P.phone||"",address:P.address||"",city:P.city||"",department:P.department||"",country:P.country||"CO",dv:P.dv||"",tax_regime:P.tax_regime||"COMUN"};l=await window.pb.create("third_parties",G),window.showToast("Tercero registrado exitosamente","success");const H=document.getElementById("cde-thirdparty-warning");H&&(H.className="p-3 rounded-xl border flex items-center justify-between bg-emerald-50 border-emerald-200 text-emerald-800",H.innerHTML=`<div><i class="fas fa-circle-check mr-2"></i>Tercero registrado: <strong>${window.esc(G.name)}</strong></div>`);const Q=document.getElementById("btn-cde-submit-accounting");Q&&(Q.disabled=!1)}catch(P){window.showToast(P.message,"error")}}),r.forEach((P,G)=>{const H=document.getElementById(`cde-line-type-${G}`),Q=document.getElementById(`cde-panel-expense-${G}`),ie=document.getElementById(`cde-panel-inventory-${G}`);H==null||H.addEventListener("change",()=>{H.value==="inventory"?(H.className="form-input text-xs py-1 px-2.5 font-bold cde-line-type-select bg-indigo-50 text-indigo-700 border-indigo-300",Q==null||Q.classList.add("hidden"),ie==null||ie.classList.remove("hidden")):(H.className="form-input text-xs py-1 px-2.5 font-bold cde-line-type-select bg-amber-50 text-amber-700 border-amber-300",ie==null||ie.classList.add("hidden"),Q==null||Q.classList.remove("hidden"))}),We(document.getElementById(`cde-acc-input-${G}`),document.getElementById(`cde-acc-code-${G}`),document.getElementById(`cde-acc-results-${G}`),p),We(document.getElementById(`cde-inv-acc-input-${G}`),document.getElementById(`cde-inv-acc-code-${G}`),document.getElementById(`cde-inv-acc-results-${G}`),p),$a(document.getElementById(`cde-prod-input-${G}`),document.getElementById(`cde-prod-id-${G}`),document.getElementById(`cde-prod-sku-${G}`),document.getElementById(`cde-prod-results-${G}`),v,document.getElementById(`cde-prod-status-badge-${G}`),document.getElementById(`cde-inv-acc-input-${G}`),document.getElementById(`cde-inv-acc-code-${G}`),p)}),(m=document.getElementById("btn-cde-submit-accounting"))==null||m.addEventListener("click",async()=>{var Tt,$t,Dt,Rt,Pt,Nt,Bt,Lt,Ot,zt,Mt,Ft,Ut,jt,Vt,Ht,Wt,Gt,qt,Xt,Zt,Kt,Yt,Jt,Qt,ea,ta,aa,na;const P=document.getElementById("cde-doc-type-select").value,G=document.getElementById("cde-tx-type-id").value,H=document.getElementById("cde-save-rules").checked,Q=`OPT_AUTORULES_${u}`;if(await He("keyword",Q,H?"enabled":"disabled",`Preferencia auto-homologación proveedor NIT ${u}: ${H?"Activa":"Desactivada"}`),(!l||!l.id)&&(l=await At(t.supplier_nit)),!l||!l.id)return window.showToast(`El proveedor ${t.supplier_name} (NIT: ${t.supplier_nit}) debe estar registrado en el sistema para poder contabilizar.`,"error");const ie=(Tt=document.getElementById("cde-doc-consolidate"))==null?void 0:Tt.checked,Ee=((($t=document.getElementById("cde-iva-treatment"))==null?void 0:$t.value)||"MAYOR_COSTO")==="MAYOR_COSTO",de=[],Te=[],Ce=P==="credit_note";if(ie){const le=document.getElementById("cde-acc-code-0").value,he=await window.pb.list("accounts",{filter:`code="${le}"`,perPage:1});if(!he.items.length)return window.showToast(`La cuenta contable ${le} no existe en el PUC.`,"error");const ye=he.items[0].id,pe=Ee?t.subtotal+t.tax_amount:t.subtotal;Ce?de.push({account_id:ye,third_party_id:l.id,debit:0,credit:pe,description:`Nota Crédito XML Consolidada${Ee&&t.tax_amount>0?" (IVA Inc.)":""}: ${t.supplier_name}`}):de.push({account_id:ye,third_party_id:l.id,debit:pe,credit:0,description:`Compra/Gasto XML Consolidado${Ee&&t.tax_amount>0?" (IVA Inc.)":""}: ${t.supplier_name}`}),H&&(He("supplier",u,le,`Regla consolidada de ${t.supplier_name}`),t.supplier_nit!==u&&He("supplier",t.supplier_nit,le,`Regla consolidada de ${t.supplier_name}`))}else{const le=((Dt=document.getElementById("cde-auto-calc-price-global"))==null?void 0:Dt.checked)||!1,he=parseFloat(((Rt=document.getElementById("cde-margin-factor-global"))==null?void 0:Rt.value)||"0")||0,ye=((Pt=document.getElementById("cde-margin-type-global"))==null?void 0:Pt.value)||"MARKUP_COST",pe=((Nt=document.getElementById("cde-rounding-type-global"))==null?void 0:Nt.value)||"NEAREST_100",ue=await window.API.getDefaultProductAccountingAndTaxConfig().catch(()=>null);let se=t.tax_amount||0;for(let Ie=0;Ie<r.length;Ie++){const ve=r[Ie],Me=document.getElementById(`cde-line-type-${Ie}`),Pe=(Me==null?void 0:Me.value)==="inventory";let $e=0;Ee&&t.tax_amount>0&&(Ie===r.length-1?$e=Math.round(se*100)/100:($e=Math.round((ve.subtotal||0)/(t.subtotal||1)*t.tax_amount*100)/100,se-=$e));const Se=Ee?ve.subtotal+$e:ve.subtotal;let dt="";if(Pe){const qe=document.getElementById(`cde-prod-id-${Ie}`).value,Fe=((Bt=document.getElementById(`cde-prod-sku-${Ie}`))==null?void 0:Bt.value.trim())||ve.code||`PROD-${Date.now()}`,ft=((Lt=document.getElementById(`cde-inv-acc-code-${Ie}`))==null?void 0:Lt.value)||M;let Be=null;if(qe)Be=v.find(_e=>_e.id===qe);else if(Fe){const _e=window.pb.escapeFilterValue(Fe),lt=await window.pb.list("products",{filter:`code="${_e}"`,perPage:1});lt.items.length&&(Be=lt.items[0])}const ia=((Ot=(await window.pb.list("accounts",{filter:`code="${ft}"`,perPage:1})).items[0])==null?void 0:Ot.id)||"",at=Ee&&ve.qty>0?Se/ve.qty:Number(ve.price)||0;let xt=at>0?at*1.3:0,mt=!1,nt=0,ht="MARKUP_COST",bt="NEAREST_100";if(le&&he>0){mt=!0,nt=he,ht=ye,bt=pe;const _e=It(at,he,ye,pe);_e.price>0&&(xt=_e.price)}else if(Be&&Be.auto_calc_price&&Be.margin_factor>0){mt=!0,nt=Be.margin_factor,ht=Be.margin_type||"MARKUP_COST",bt=Be.rounding_type||"NEAREST_100";const _e=It(at,nt,ht,bt);_e.price>0&&(xt=_e.price)}if(Be){const _e={cost_price:at};(mt||le&&he>0)&&(_e.base_price=xt,_e.auto_calc_price=mt,nt>0&&(_e.margin_factor=nt),_e.margin_type=ht,_e.rounding_type=bt),await window.pb.update("products",Be.id,_e).catch(lt=>{console.warn("Error updating existing product price on purchase contabilización:",lt)})}else{const _e=Number(ve.tax_rate??ve.iva_rate??(ue==null?void 0:ue.defaultIvaRate)??19);Be=await window.pb.create("products",{code:Fe,name:ve.description,description:`Producto cargado desde XML DIAN — Proveedor ${t.supplier_name}`,type:"BIEN",unit:"94",unspsc_code:ve.unspsc_code||"",active:!0,cost_price:at,base_price:xt,auto_calc_price:mt,margin_factor:nt>0?nt:null,margin_type:ht,rounding_type:bt,iva_rate:_e,income_account_id:(ue==null?void 0:ue.incomeAccountId)||"",cost_account_id:(ue==null?void 0:ue.costAccountId)||"",inventory_account_id:ia||(ue==null?void 0:ue.inventoryAccountId)||""})}if(dt=Be.inventory_account_id||ia,dt||(dt=((zt=(await window.pb.list("accounts",{filter:`code="${M}"`,perPage:1})).items[0])==null?void 0:zt.id)||""),Te.push({item:ve,product_id:Be.id,sku:Fe,unit_cost:at}),H&&ve.code){const _e=String(ve.code).trim(),lt=`${t.supplier_nit}_${_e}`,xa=`SKU_${u}_${_e}`,wa=`INVACC_${u}_${_e}`;He("keyword",lt,Fe,`Homologación ítem XML ${_e} -> SKU ERP ${Fe}`),He("keyword",xa,Fe,`SKU ítem XML ${_e} -> ${Fe}`),ft&&He("keyword",wa,ft,`Cuenta PUC Inventario ítem ${_e} (NIT ${u})`)}}else{const qe=document.getElementById(`cde-acc-code-${Ie}`).value,Fe=await window.pb.list("accounts",{filter:`code="${qe}"`,perPage:1});if(!Fe.items.length)return window.showToast(`La cuenta contable ${qe} no existe en el PUC.`,"error");if(dt=Fe.items[0].id,H)if(ve.unspsc_code)He("unspsc",ve.unspsc_code,qe,`Regla UNSPSC ${ve.unspsc_code}`);else if(ve.code){const ft=`EXP_${u}_${String(ve.code).trim()}`;He("keyword",ft,qe,`Gasto ítem ${ve.code} (${t.supplier_name})`)}else He("supplier",u,qe,`Regla de ${t.supplier_name}`)}Ce?de.push({account_id:dt,third_party_id:l.id,debit:0,credit:Se,description:`NC XML [${Pe?"INV":"GASTO"}]${Ee&&$e>0?" (IVA Inc.)":""}: ${ve.description}`}):de.push({account_id:dt,third_party_id:l.id,debit:Se,credit:0,description:`Compra XML [${Pe?"INV":"GASTO"}]${Ee&&$e>0?" (IVA Inc.)":""}: ${ve.description}`})}}if(!Ee){const le=await window.API.getSetting("cde_iva_19_account").catch(()=>"")||"240810",he=await window.API.getSetting("cde_iva_5_account").catch(()=>"")||"240805",ye=await window.API.getSetting("cde_other_taxes_account").catch(()=>"")||"240890";for(const pe of o){if(!pe.amount)continue;let ue=ye;if(pe.tax_type==="iva"){const Ie=parseFloat(pe.rate)||0;Math.abs(Ie-19)<.1?ue=le:Math.abs(Ie-5)<.1&&(ue=he)}let se=await window.pb.list("accounts",{filter:`code="${ue}"`,perPage:1});se.items.length||(se=await window.pb.list("accounts",{filter:'code="240810"',perPage:1})),se.items.length&&(Ce?de.push({account_id:se.items[0].id,third_party_id:l.id,debit:0,credit:pe.amount,description:`${pe.tax_type.toUpperCase()} (${pe.rate}%) NC ${t.number}`}):de.push({account_id:se.items[0].id,third_party_id:l.id,debit:pe.amount,credit:0,description:`${pe.tax_type.toUpperCase()} (${pe.rate}%) Factura ${t.number}`}))}}const ze=t.subtotal||0,Ze=t.tax_amount||0,Ke=(Mt=document.getElementById("cde-apply-reterenta"))==null?void 0:Mt.checked,Ve=(Ft=document.getElementById("cde-apply-reteiva"))==null?void 0:Ft.checked,it=(Ut=document.getElementById("cde-apply-reteica"))==null?void 0:Ut.checked,Ge=parseFloat(((jt=document.getElementById("cde-rate-reterenta"))==null?void 0:jt.value)||"0")||0,ot=parseFloat(((Vt=document.getElementById("cde-rate-reteiva"))==null?void 0:Vt.value)||"0")||0,Ye=parseFloat(((Ht=document.getElementById("cde-rate-reteica"))==null?void 0:Ht.value)||"0")||0,Je=Ke?Math.round(ze*(Ge/100)):0,Qe=Ve?Math.round(Ze*(ot/100)):0,et=it?Math.round(ze*(Ye/1e3)):0,gt=Je+Qe+et,tt=t.total-gt;if(Je>0){const le=document.getElementById("cde-concept-reterenta"),he=le==null?void 0:le.options[le.selectedIndex],ye=(he==null?void 0:he.getAttribute("data-acc"))||"236540";let pe=await window.pb.list("accounts",{filter:`active=true && (code="${ye}" || code ~ "${ye}")`,sort:"-code",perPage:15}).catch(()=>({items:[]})),ue=pe.items.find(se=>se.name.includes(`${Ge}%`)||se.name.includes(`${Ge}`))||pe.items.find(se=>se.code.length>6)||pe.items[0];ue||(ue=(await window.pb.list("accounts",{filter:'code ~ "2365"',perPage:1}).catch(()=>({items:[]}))).items[0]),ue!=null&&ue.id&&(Ce?de.push({account_id:ue.id,third_party_id:l.id,debit:Je,credit:0,description:`Reversión ReteFuente (${Ge}%) NC ${t.number}`}):de.push({account_id:ue.id,third_party_id:l.id,debit:0,credit:Je,description:`Retención en la Fuente (${Ge}%) Factura ${t.number}`}))}if(Qe>0){let le=await window.pb.list("accounts",{filter:'active=true && (code ~ "236705" || code ~ "236701" || code ~ "2367")',sort:"-code",perPage:10}).catch(()=>({items:[]}));const he=le.items.find(ye=>ye.code.length>6)||le.items[0];he!=null&&he.id&&(Ce?de.push({account_id:he.id,third_party_id:l.id,debit:Qe,credit:0,description:`Reversión ReteIVA (${ot}%) NC ${t.number}`}):de.push({account_id:he.id,third_party_id:l.id,debit:0,credit:Qe,description:`ReteIVA (${ot}%) Factura ${t.number}`}))}if(et>0){const le=document.getElementById("cde-concept-reteica"),he=le==null?void 0:le.options[le.selectedIndex],ye=(he==null?void 0:he.getAttribute("data-acc"))||"236801";let pe=await window.pb.list("accounts",{filter:`active=true && (code ~ "${ye}" || code ~ "2368")`,sort:"-code",perPage:15}).catch(()=>({items:[]}));const ue=pe.items.find(se=>se.name.includes(`${Ye}`)||se.code.length>6)||pe.items[0];ue!=null&&ue.id&&(Ce?de.push({account_id:ue.id,third_party_id:l.id,debit:et,credit:0,description:`Reversión ReteICA (${Ye}‰) NC ${t.number}`}):de.push({account_id:ue.id,third_party_id:l.id,debit:0,credit:et,description:`ReteICA (${Ye}‰) Factura ${t.number}`}))}const st=((Wt=document.getElementById("cde-payment-form"))==null?void 0:Wt.value)||"CREDITO",rt=(Gt=document.getElementById("cde-payment-account-id"))==null?void 0:Gt.value,pt=((qt=document.getElementById("cde-cross-doc-ref"))==null?void 0:qt.value.trim())||t.number,vt=((Xt=document.getElementById("cde-due-date"))==null?void 0:Xt.value)||t.issue_date;if(st==="CONTADO"){if(!rt)return window.showToast("Debes seleccionar un método o cuenta de tesorería para la compra de contado.","error");let le="",he="Tesorería";const ye=E.find(pe=>pe.id===rt);if(ye&&(he=ye.name,le=ye.account_id||((Kt=(Zt=ye.expand)==null?void 0:Zt.account_id)==null?void 0:Kt.id)||"",!le&&((Jt=(Yt=ye.expand)==null?void 0:Yt.account_id)!=null&&Jt.code)&&(le=((Qt=(await window.pb.list("accounts",{filter:`code="${ye.expand.account_id.code}"`,perPage:1}).catch(()=>({items:[]}))).items[0])==null?void 0:Qt.id)||"")),!le){const pe=I.find(ue=>ue.id===rt);pe&&(le=pe.id,he=pe.name)}if(le||(le=((ea=(await window.pb.list("accounts",{filter:'code="110505"',perPage:1}).catch(()=>({items:[]}))).items[0])==null?void 0:ea.id)||""),!le)return window.showToast("La cuenta de tesorería seleccionada no tiene una cuenta PUC auxiliar (1105 / 1110) vinculada.","error");Ce?de.push({account_id:le,third_party_id:l.id,debit:tt,credit:0,description:`Reembolso de Contado (${he}) NC ${t.number}`}):de.push({account_id:le,third_party_id:l.id,debit:0,credit:tt,description:`Pago de Contado (${he}) Factura ${t.number}`})}else{const le=((ta=document.getElementById("cde-payable-account-code"))==null?void 0:ta.value)||await window.API.getSetting("cde_default_payable_account").catch(()=>"")||"220501",he=await window.pb.list("accounts",{filter:`code="${le}"`,perPage:1});if(!he.items.length)return window.showToast(`La cuenta de pasivo/proveedores ${le} no existe en el PUC.`,"error");Ce?de.push({account_id:he.items[0].id,third_party_id:l.id,debit:tt,credit:0,description:`Disminución CxP Proveedor ${t.supplier_name} - NC ${t.number}`,cross_doc_ref:pt,cross_doc_date:t.issue_date,due_date:vt,doc_cruce:pt,fecha_doc_cruce:t.issue_date,fecha_vencimiento:vt}):de.push({account_id:he.items[0].id,third_party_id:l.id,debit:0,credit:tt,description:`CxP Proveedor ${t.supplier_name} - Factura ${t.number}`,cross_doc_ref:pt,cross_doc_date:t.issue_date,due_date:vt,doc_cruce:pt,fecha_doc_cruce:t.issue_date,fecha_vencimiento:vt})}const ha=(((aa=window.pb.currentUser)==null?void 0:aa.role)||"").toLowerCase(),ba=window.can?window.can("canApprove"):["superadmin","administrador","admin","contador"].includes(ha),ga=await window.API.getSetting("cde_immediate_posting").catch(()=>"false")==="true",Et=ba&&ga,va={tx_type_id:G,number:"AUTO",date:t.issue_date,description:`Contabilización automática XML DIAN: Doc ${t.number} (${t.supplier_name})`,third_party_id:l.id,cross_doc_ref:st==="CREDITO"?pt:"",cross_enabled:st==="CREDITO",status:Et?"active":"draft",user_id:((na=window.pb.currentUser)==null?void 0:na.id)||""},ct=document.getElementById("btn-cde-submit-accounting");ct&&(ct.disabled=!0,ct.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i> Procesando...');try{const he=(pe=>{const ue=new Map;for(const se of pe){if(!se.account_id)continue;const Ie=se.third_party_id||(l==null?void 0:l.id)||"",ve=`${se.account_id}_${Ie}`,Me=se.cross_doc_ref||se.doc_cruce||"",Pe=se.cross_doc_date||se.fecha_doc_cruce||"",$e=se.due_date||se.fecha_vencimiento||"";if(ue.has(ve)){const Se=ue.get(ve);Se.debit+=se.debit||0,Se.credit+=se.credit||0,Se.count+=1,se.description&&!Se.descriptions.includes(se.description)&&Se.descriptions.push(se.description),Me&&!Se.cross_doc_ref&&(Se.cross_doc_ref=Me,Se.doc_cruce=Me),Pe&&!Se.cross_doc_date&&(Se.cross_doc_date=Pe,Se.fecha_doc_cruce=Pe),$e&&!Se.due_date&&(Se.due_date=$e,Se.fecha_vencimiento=$e),!Se.third_party_id&&Ie&&(Se.third_party_id=Ie)}else ue.set(ve,{account_id:se.account_id,third_party_id:Ie,debit:se.debit||0,credit:se.credit||0,descriptions:se.description?[se.description]:[],count:1,cross_doc_ref:Me,cross_doc_date:Pe,due_date:$e,doc_cruce:Me,fecha_doc_cruce:Pe,fecha_vencimiento:$e})}return Array.from(ue.values()).map(se=>{let Ie=se.descriptions[0]||`Causación CDE — Doc ${t.number}`;return se.count>1&&(Ie=`${Ie.split(":")[0]||"Causación CDE"} (${se.count} ítems acumulados — Doc ${t.number})`),{account_id:se.account_id,third_party_id:se.third_party_id||(l==null?void 0:l.id)||"",debit:Math.round(se.debit),credit:Math.round(se.credit),description:Ie,cross_doc_ref:se.cross_doc_ref||"",cross_doc_date:se.cross_doc_date||"",due_date:se.due_date||"",doc_cruce:se.cross_doc_ref||"",fecha_doc_cruce:se.cross_doc_date||"",fecha_vencimiento:se.due_date||""}})})(de),ye=await window.API.createTransaction(va,he);if(Te.length>0)try{const pe=await window.pb.listAll("warehouses",{filter:"active=true"});if(pe.length){const ue=pe[0].id,se=window.todayStr(),Ie=Ce?"SALIDA":"ENTRADA",ve=await window.API.getNextInventoryMovementNumber(se,Ie),Me=await window.pb.create("inventory_movements",{number:ve,mov_type:Ie,date:se,warehouse_id:ue,third_party_id:l.id,notes:`Movimiento automático por CDE - Documento ${t.number}`,status:"draft",tx_id:ye.id});for(let Pe=0;Pe<Te.length;Pe++){const $e=Te[Pe];await window.pb.create("inventory_movement_lines",{movement_id:Me.id,product_id:$e.product_id,qty:$e.item.qty,unit_cost:$e.unit_cost!==void 0?$e.unit_cost:$e.item.price,notes:`SKU ERP: ${$e.sku} | Doc XML ${t.number}`,line_order:Pe+1})}Et&&await window.API.applyInventoryMovement(Me.id)}}catch(pe){console.error("[CDE-INVENTARIOS] Error al procesar inventarios:",pe),window.showToast(`Advertencia: Transacción creada pero falló el ingreso de inventario: ${pe.message}`,"warning")}await window.pb.update("electronic_documents",t.id,{document_type:P,status:"contabilizado",processed:!0,transaction_id:ye.id}),Et?window.showToast(`Transacción ${ye.number||""} contabilizada y aprobada exitosamente`,"success"):window.showToast(`Transacción ${ye.number||""} guardada en Borrador. Pendiente de aprobación por Administrador o Contador.`,"success"),window.closeModal(),Le()}catch(le){window.showToast(`Error al contabilizar: ${le.message}`,"error"),ct&&(ct.disabled=!1,ct.innerHTML='<i class="fas fa-receipt"></i> Contabilizar Transacción')}})}catch(t){window.showToast(t.message,"error")}}function We(S,V,n,w){if(!S||!n)return;let m=-1;const t=()=>{const o=S.value.toLowerCase().trim();if(!o){n.innerHTML="",n.classList.add("hidden"),m=-1;return}const u=w.filter(l=>l.code.startsWith(o)||l.name.toLowerCase().includes(o)).slice(0,15);if(!u.length){n.innerHTML='<div class="p-2.5 text-slate-400 text-center text-xs">No se encontraron cuentas PUC</div>',n.classList.remove("hidden"),m=-1;return}n.innerHTML=u.map((l,h)=>`
      <div class="p-2 hover:bg-indigo-50 cursor-pointer border-b font-mono text-xs flex justify-between items-center transition cde-acc-opt ${h===m?"bg-indigo-100 text-indigo-900 font-bold":""}" 
           data-index="${h}" 
           data-code="${l.code}" 
           data-name="${window.esc(l.name)}">
        <strong class="text-indigo-700 font-bold">${l.code}</strong>
        <span class="text-slate-600 text-right truncate max-w-48 ml-2 font-sans">${window.esc(l.name)}</span>
      </div>
    `).join(""),n.classList.remove("hidden"),n.querySelectorAll(".cde-acc-opt").forEach(l=>{l.addEventListener("click",h=>{h.stopPropagation(),r(l)}),l.addEventListener("mouseenter",()=>{n.querySelectorAll(".cde-acc-opt").forEach(h=>h.classList.remove("bg-indigo-100","text-indigo-900","font-bold")),l.classList.add("bg-indigo-100","text-indigo-900","font-bold"),m=parseInt(l.dataset.index||"0")})})},r=o=>{const u=o.getAttribute("data-code")||"",l=o.getAttribute("data-name")||"";S.value=`${u} — ${l}`,V&&(V.value=u),n.classList.add("hidden"),m=-1};S.addEventListener("focus",t),S.addEventListener("input",()=>{m=-1,t()}),S.addEventListener("keydown",o=>{const u=n.querySelectorAll(".cde-acc-opt");n.classList.contains("hidden")||!u.length||(o.key==="ArrowDown"?(o.preventDefault(),m=(m+1)%u.length,s(u)):o.key==="ArrowUp"?(o.preventDefault(),m=(m-1+u.length)%u.length,s(u)):o.key==="Enter"?(o.preventDefault(),m>=0&&u[m]?r(u[m]):u[0]&&r(u[0])):o.key==="Escape"&&(n.classList.add("hidden"),m=-1))});const s=o=>{o.forEach((u,l)=>{l===m?(u.classList.add("bg-indigo-100","text-indigo-900","font-bold"),u.scrollIntoView({block:"nearest"})):u.classList.remove("bg-indigo-100","text-indigo-900","font-bold")})};document.addEventListener("click",o=>{!S.contains(o.target)&&!n.contains(o.target)&&(n.classList.add("hidden"),m=-1)})}function $a(S,V,n,w,m,t,r,s,o){if(!S||!w)return;let u=-1;const l=()=>{const c=S.value.toLowerCase().trim();if(!c){w.innerHTML="",w.classList.add("hidden"),u=-1,t&&(t.className="text-[9px] px-1.5 py-0.2 rounded font-semibold bg-amber-50 text-amber-700 border border-amber-200",t.textContent="★ Nuevo Producto");return}const f=m.filter(i=>i.code.toLowerCase().includes(c)||i.name.toLowerCase().includes(c)).slice(0,15);if(!f.length){w.innerHTML='<div class="p-2.5 text-slate-500 text-center text-xs">Sin coincidencias exactas (se creará con SKU asignado)</div>',w.classList.remove("hidden"),u=-1;return}w.innerHTML=f.map((i,p)=>`
      <div class="p-2 hover:bg-indigo-50/70 cursor-pointer border-b text-xs flex justify-between items-center transition cde-prod-opt ${p===u?"bg-indigo-100 text-indigo-900 font-bold":""}" 
           data-index="${p}" 
           data-id="${i.id}" 
           data-code="${i.code}" 
           data-name="${window.esc(i.name)}">
        <div>
          <strong class="font-mono text-indigo-700 mr-1">[${i.code}]</strong>
          <span class="font-semibold text-slate-800">${window.esc(i.name)}</span>
        </div>
        <span class="text-slate-500 font-mono text-[10px] ml-2">${window.fmt(i.cost_price)}</span>
      </div>
    `).join(""),w.classList.remove("hidden"),w.querySelectorAll(".cde-prod-opt").forEach(i=>{i.addEventListener("click",p=>{p.stopPropagation(),h(i)}),i.addEventListener("mouseenter",()=>{w.querySelectorAll(".cde-prod-opt").forEach(p=>p.classList.remove("bg-indigo-100","text-indigo-900","font-bold")),i.classList.add("bg-indigo-100","text-indigo-900","font-bold"),u=parseInt(i.dataset.index||"0")})})},h=c=>{const f=c.getAttribute("data-id")||"",i=c.getAttribute("data-code")||"",p=c.getAttribute("data-name")||"";if(S.value=`${i} — ${p}`,V&&(V.value=f),n&&(n.value=i),t&&(t.className="text-[9px] px-1.5 py-0.2 rounded font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200",t.textContent="✓ En Catálogo ERP"),f&&m.length&&r&&s&&o){const d=m.find(v=>v.id===f);if(d&&d.inventory_account_id){const v=o.find(E=>E.id===d.inventory_account_id);v&&(r.value=`${v.code} — ${v.name}`,s.value=v.code)}}w.classList.add("hidden"),u=-1};S.addEventListener("focus",l),S.addEventListener("input",()=>{u=-1,V&&(V.value=""),t&&(t.className="text-[9px] px-1.5 py-0.2 rounded font-semibold bg-amber-50 text-amber-700 border border-amber-200",t.textContent="★ Nuevo Producto"),l()}),S.addEventListener("keydown",c=>{const f=w.querySelectorAll(".cde-prod-opt");w.classList.contains("hidden")||!f.length||(c.key==="ArrowDown"?(c.preventDefault(),u=(u+1)%f.length,g(f)):c.key==="ArrowUp"?(c.preventDefault(),u=(u-1+f.length)%f.length,g(f)):c.key==="Enter"?(c.preventDefault(),u>=0&&f[u]?h(f[u]):f[0]&&h(f[0])):c.key==="Escape"&&(w.classList.add("hidden"),u=-1))});const g=c=>{c.forEach((f,i)=>{i===u?(f.classList.add("bg-indigo-100","text-indigo-900","font-bold"),f.scrollIntoView({block:"nearest"})):f.classList.remove("bg-indigo-100","text-indigo-900","font-bold")})};document.addEventListener("click",c=>{!S.contains(c.target)&&!w.contains(c.target)&&(w.classList.add("hidden"),u=-1)})}async function He(S,V,n,w){try{const m=await window.pb.list("homologation_rules",{filter:`rule_type="${S}" && key_value="${V}"`,perPage:1});m.items.length?await window.pb.update("homologation_rules",m.items[0].id,{account_code:n}):await window.pb.create("homologation_rules",{rule_type:S,key_value:V,account_code:n,description:w})}catch(m){console.warn("Aviso: no se pudo guardar regla de homologación:",m)}}async function da(S){var V,n;try{const[w,m,t,r,s,o,u,l,h,g,c,f,i,p,d]=await Promise.all([window.API.getSetting("cde_default_expense_account").catch(()=>"")||"519530",window.API.getSetting("cde_default_payable_account").catch(()=>"")||"220501",window.API.getSetting("cde_default_inventory_account").catch(()=>"")||"143501",window.API.getSetting("cde_iva_19_account").catch(()=>"")||"240810",window.API.getSetting("cde_iva_5_account").catch(()=>"")||"240805",window.API.getSetting("cde_other_taxes_account").catch(()=>"")||"240890",window.API.getSetting("cde_immediate_posting").catch(()=>"")==="true",window.pb.listAll("homologation_rules",{sort:"-id"}),window.API.getAccounts(!0),window.API.getSetting("radian_responsible_dni").catch(()=>""),window.API.getSetting("radian_responsible_first_name").catch(()=>""),window.API.getSetting("radian_responsible_last_name").catch(()=>""),window.API.getSetting("radian_responsible_job_title").catch(()=>""),window.API.getSetting("radian_responsible_department").catch(()=>""),window.API.getSetting("radian_responsible_email").catch(()=>"")]),v=`
      <div class="space-y-4 text-xs">
        <div class="flex border-b" style="border-color: #E2E8F0;">
          <button class="px-4 py-2 font-bold border-b-2" id="tab-cde-defaults" style="border-color: #7C3AED; color: #7C3AED;" onclick="window._cdeSwitchTab(0)">Cuentas por Defecto</button>
          <button class="px-4 py-2 font-bold border-b-2 border-transparent text-slate-500" id="tab-cde-rules" onclick="window._cdeSwitchTab(1)">Reglas Guardadas (${l.length})</button>
          <button class="px-4 py-2 font-bold border-b-2 border-transparent text-slate-500" id="tab-cde-responsible" onclick="window._cdeSwitchTab(2)">Responsable RADIAN</button>
        </div>

        <!-- Panel 1: Defaults -->
        <div id="panel-cde-defaults" class="space-y-3 pt-2">
          <p class="text-slate-500 mb-2">Define las cuentas PUC predeterminadas que se sugerirán o utilizarán automáticamente al procesar compras, inventarios y servicios.</p>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="form-group relative">
              <label class="block font-semibold mb-1">Cuenta de Gasto Predeterminada</label>
              <input type="text" id="cde-cfg-expense-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${w}">
              <input type="hidden" id="cde-cfg-expense-code" value="${w}">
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
              <input type="text" id="cde-cfg-payable-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${m}">
              <input type="hidden" id="cde-cfg-payable-code" value="${m}">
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
                <input type="text" id="cde-cfg-iva5-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${s}">
                <input type="hidden" id="cde-cfg-iva5-code" value="${s}">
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
                ${l.length?l.map(x=>`
                  <tr class="hover:bg-slate-50" id="row-rule-${x.id}">
                    <td class="p-2 border-b font-semibold">
                      <span class="badge badge-blue text-[9px] uppercase mr-1">${x.rule_type}</span>
                      ${window.esc(x.key_value)} 
                      <span class="block text-slate-400 font-normal">${window.esc(x.description||"Regla homologada")}</span>
                    </td>
                    <td class="p-2 border-b font-mono font-bold">${window.esc(x.account_code)}</td>
                    <td class="p-2 border-b text-center">
                      <button class="p-1 text-red-500 hover:text-red-700 transition" onclick="window.deleteCdeRule('${x.id}')" title="Eliminar regla">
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
              <input type="text" id="cde-cfg-resp-dni" class="form-input w-full text-xs" placeholder="Ej: 1130636393" value="${window.esc(g||"")}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Correo Electrónico</label>
              <input type="email" id="cde-cfg-resp-email" class="form-input w-full text-xs" placeholder="Ej: contacto@empresa.com" value="${window.esc(d||"")}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Nombres *</label>
              <input type="text" id="cde-cfg-resp-first-name" class="form-input w-full text-xs" placeholder="Ej: Julian" value="${window.esc(c||"")}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Apellidos *</label>
              <input type="text" id="cde-cfg-resp-last-name" class="form-input w-full text-xs" placeholder="Ej: Espinosa Arrubla" value="${window.esc(f||"")}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Cargo u Ocupación</label>
              <input type="text" id="cde-cfg-resp-job-title" class="form-input w-full text-xs" placeholder="Ej: Representante Legal / Contador" value="${window.esc(i||"Representante Legal / Contador")}">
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
    `;window.openModal("Configuración del CDE",v,`
      <div class="flex gap-2">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary" id="btn-cde-save-settings"><i class="fas fa-floppy-disk mr-1"></i>Guardar Cambios</button>
      </div>
    `,!1),window._cdeSwitchTab=x=>{const R=document.getElementById("tab-cde-defaults"),D=document.getElementById("tab-cde-rules"),O=document.getElementById("panel-cde-defaults"),k=document.getElementById("panel-cde-rules"),M=document.getElementById("tab-cde-responsible"),q=document.getElementById("panel-cde-responsible"),y=[R,D,M],N=[O,k,q];y.forEach((a,B)=>{B===x?(a==null||a.classList.add("border-b-2"),a==null||a.classList.remove("border-transparent","text-slate-500"),a==null||a.setAttribute("style","border-color: #7C3AED; color: #7C3AED;")):(a==null||a.classList.remove("border-b-2"),a==null||a.classList.add("border-transparent","text-slate-500"),a==null||a.removeAttribute("style"))}),N.forEach((a,B)=>{B===x?a==null||a.classList.remove("hidden"):a==null||a.classList.add("hidden")})},window.deleteCdeRule=async x=>{var R;if(confirm("¿Estás seguro de eliminar esta regla de homologación contable? El sistema tendrá que volver a aprender la cuenta o SKU."))try{await window.pb.delete("homologation_rules",x),(R=document.getElementById(`row-rule-${x}`))==null||R.remove(),window.showToast("Regla eliminada correctamente","success")}catch(D){window.showToast(`Error al eliminar: ${D.message}`,"error")}},We(document.getElementById("cde-cfg-expense-search"),document.getElementById("cde-cfg-expense-code"),document.getElementById("cde-cfg-expense-results"),h),We(document.getElementById("cde-cfg-inventory-search"),document.getElementById("cde-cfg-inventory-code"),document.getElementById("cde-cfg-inventory-results"),h),We(document.getElementById("cde-cfg-payable-search"),document.getElementById("cde-cfg-payable-code"),document.getElementById("cde-cfg-payable-results"),h),We(document.getElementById("cde-cfg-iva19-search"),document.getElementById("cde-cfg-iva19-code"),document.getElementById("cde-cfg-iva19-results"),h),We(document.getElementById("cde-cfg-iva5-search"),document.getElementById("cde-cfg-iva5-code"),document.getElementById("cde-cfg-iva5-results"),h),We(document.getElementById("cde-cfg-other-taxes-search"),document.getElementById("cde-cfg-other-taxes-code"),document.getElementById("cde-cfg-other-taxes-results"),h);const I=async()=>{var R,D;const x=document.getElementById("matias-sync-status-indicator");if(x)try{const O=((R=window.pb)==null?void 0:R.baseUrl)||window.PB_URL||window.location.origin,k=((D=window.pb)==null?void 0:D.authToken)||"",q=await(await fetch(`${O}/api/radian/reception-person-status`,{headers:k?{Authorization:`Bearer ${k}`}:{}})).json();if(q.success&&q.linked&&q.default_person){const y=q.default_person;x.innerHTML=`
            <span class="badge bg-emerald-100 text-emerald-800 text-[11px] font-semibold border border-emerald-300 flex items-center gap-1">
              <i class="fas fa-circle-check text-emerald-600"></i>Vinculado como Firmante Principal: <strong>${window.esc(y.first_name)} ${window.esc(y.last_name)}</strong> (CC: ${window.esc(y.dni)})
            </span>
          `}else x.innerHTML=`
            <span class="badge bg-amber-100 text-amber-800 text-[11px] font-semibold border border-amber-300 flex items-center gap-1">
              <i class="fas fa-triangle-exclamation text-amber-600"></i>Sin vincular en DIAN API. Presione el botón lateral para sincronizar.
            </span>
          `}catch{x.innerHTML=`
          <span class="badge bg-slate-100 text-slate-500 text-[11px]">No se pudo verificar el estado con DIAN API</span>
        `}};I(),(V=document.getElementById("btn-sync-matias-person"))==null||V.addEventListener("click",async()=>{var N,a,B,ne,z,J,U,ee;const x=document.getElementById("btn-sync-matias-person"),R=(N=document.getElementById("cde-cfg-resp-dni"))==null?void 0:N.value.trim(),D=(a=document.getElementById("cde-cfg-resp-first-name"))==null?void 0:a.value.trim(),O=(B=document.getElementById("cde-cfg-resp-last-name"))==null?void 0:B.value.trim(),k=(ne=document.getElementById("cde-cfg-resp-email"))==null?void 0:ne.value.trim(),M=(z=document.getElementById("cde-cfg-resp-job-title"))==null?void 0:z.value.trim(),q=(J=document.getElementById("cde-cfg-resp-dept"))==null?void 0:J.value.trim();if(!R||!D)return window.showToast("Cédula y Nombres del responsable son obligatorios para vincular.","error");const y=x.innerHTML;x.disabled=!0,x.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Vinculando en DIAN API...';try{await Promise.all([window.API.setSetting("radian_responsible_dni",R),window.API.setSetting("radian_responsible_first_name",D),window.API.setSetting("radian_responsible_last_name",O),window.API.setSetting("radian_responsible_email",k),window.API.setSetting("radian_responsible_job_title",M),window.API.setSetting("radian_responsible_department",q)]);const C=((U=window.pb)==null?void 0:U.baseUrl)||window.PB_URL||window.location.origin,T=((ee=window.pb)==null?void 0:ee.authToken)||"",te=await fetch(`${C}/api/radian/sync-reception-person`,{method:"POST",headers:{"Content-Type":"application/json",...T?{Authorization:`Bearer ${T}`}:{}},body:JSON.stringify({dni:R,first_name:D,last_name:O,email:k,job_title:M,department:q})}),Y=await te.json();if(!te.ok||!Y.success)throw new Error(Y.error||"Error al vincular persona en DIAN API");window.showToast(Y.message||"Firmante vinculado exitosamente en DIAN API.","success"),await I()}catch(C){window.showToast(`Error al sincronizar firmante: ${C.message}`,"error")}finally{x.disabled=!1,x.innerHTML=y}}),(n=document.getElementById("btn-cde-save-settings"))==null||n.addEventListener("click",async()=>{var J,U,ee,C,T,te,Y;const x=document.getElementById("cde-cfg-expense-search"),R=document.getElementById("cde-cfg-inventory-search"),D=document.getElementById("cde-cfg-payable-search"),O=document.getElementById("cde-cfg-iva19-search"),k=document.getElementById("cde-cfg-iva5-search"),M=document.getElementById("cde-cfg-other-taxes-search"),q=x.value.split("—")[0].trim(),y=R.value.split("—")[0].trim(),N=D.value.split("—")[0].trim(),a=O.value.split("—")[0].trim(),B=k.value.split("—")[0].trim(),ne=M.value.split("—")[0].trim(),z=(J=document.getElementById("cde-cfg-immediate-posting"))!=null&&J.checked?"true":"false";if(!q||!y||!N||!a||!B||!ne)return window.showToast("Todas las cuentas PUC de configuración son obligatorias.","error");try{await Promise.all([window.API.setSetting("cde_default_expense_account",q),window.API.setSetting("cde_default_inventory_account",y),window.API.setSetting("cde_default_payable_account",N),window.API.setSetting("cde_iva_19_account",a),window.API.setSetting("cde_iva_5_account",B),window.API.setSetting("cde_other_taxes_account",ne),window.API.setSetting("cde_immediate_posting",z),window.API.setSetting("radian_responsible_dni",((U=document.getElementById("cde-cfg-resp-dni"))==null?void 0:U.value.trim())||""),window.API.setSetting("radian_responsible_first_name",((ee=document.getElementById("cde-cfg-resp-first-name"))==null?void 0:ee.value.trim())||""),window.API.setSetting("radian_responsible_last_name",((C=document.getElementById("cde-cfg-resp-last-name"))==null?void 0:C.value.trim())||""),window.API.setSetting("radian_responsible_job_title",((T=document.getElementById("cde-cfg-resp-job-title"))==null?void 0:T.value.trim())||""),window.API.setSetting("radian_responsible_department",((te=document.getElementById("cde-cfg-resp-dept"))==null?void 0:te.value.trim())||""),window.API.setSetting("radian_responsible_email",((Y=document.getElementById("cde-cfg-resp-email"))==null?void 0:Y.value.trim())||"")]),window.showToast("Configuración del CDE guardada con éxito","success"),window.closeModal(),Le(S)}catch(X){window.showToast(`Error al guardar configuración: ${X.message}`,"error")}})}catch(w){window.showToast(`Error al cargar configuración: ${w.message}`,"error")}}async function Da(S,V){var m;const n=(((m=window.pb.currentUser)==null?void 0:m.role)||"").toLowerCase();if(!(window.can?window.can("canApprove"):["superadmin","administrador","admin","contador"].includes(n)))return window.showToast("Solo el contador o administrador pueden aprobar transacciones contables.","error");try{const t=await window.API.approveTx(V),r=await window.pb.listAll("inventory_movements",{filter:`tx_id = "${V}" && status = "draft"`}).catch(()=>[]);for(const s of r)try{await window.API.applyInventoryMovement(s.id)}catch(o){console.warn("Advertencia al aplicar movimiento de inventario al aprobar:",o)}window.showToast(`Transacción ${t.number||""} aprobada exitosamente y contabilizada en libros.`,"success"),Le()}catch(t){window.showToast(`Error al aprobar transacción: ${t.message}`,"error")}}async function Ra(S){var w;const V=(((w=window.pb.currentUser)==null?void 0:w.role)||"").toLowerCase();if(!["superadmin","administrador","admin","contador"].includes(V))return window.showToast("Solo los usuarios administradores o contadores pueden reversar contabilizaciones.","error");if(confirm("¿Estás seguro de reversar la contabilización de este documento? Esto eliminará la transacción contable del PUC y revertirá/eliminará cualquier movimiento de inventario asociado."))try{const m=await window.pb.get("electronic_documents",S);if(!m.transaction_id)return window.showToast("El documento no tiene una transacción asociada.","warning");const t=await window.pb.listAll("inventory_movements",{filter:`tx_id = "${m.transaction_id}"`});for(const r of t)try{r.status==="applied"&&await window.API.voidInventoryMovement(r.id,"Reversión automática de CDE"),await window.pb.delete("inventory_movements",r.id)}catch(s){console.warn("Advertencia al anular movimiento de inventario:",s)}await window.pb.delete("transactions",m.transaction_id),await window.pb.update("electronic_documents",m.id,{status:"pendiente",processed:!1,transaction_id:""}),window.showToast("Contabilización reversada correctamente.","success"),Le()}catch(m){window.showToast(`Error al reversar: ${m.message}`,"error")}}async function la(){var V,n;const S=document.getElementById("btn-sync-imap");S&&(S.disabled=!0,S.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Sincronizando buzón...'),window.showToast("Conectando al servidor IMAP y analizando facturas XML adjuntas...","info");try{const w=await window.pb.send("/api/radian/sync-email",{method:"POST"});if(!w||!w.success)throw new Error((w==null?void 0:w.error)||"Error al sincronizar buzón IMAP.");window.showToast(w.message||`Buzón sincronizado. Nuevas: ${w.importedCount}, Existentes: ${w.existingCount}`,"success"),Le()}catch(w){const m=((V=w==null?void 0:w.data)==null?void 0:V.error)||((n=w==null?void 0:w.data)==null?void 0:n.message)||(w==null?void 0:w.message)||"Error desconocido";window.showToast(`Error IMAP: ${m}`,"error")}finally{S&&(S.disabled=!1,S.innerHTML='<i class="fas fa-inbox mr-1.5"></i>Sincronizar Correo')}}function ua(){window.openModal("Importación Masiva de Facturas desde Excel DIAN",`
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
  `,!1);let n=null;const w=document.getElementById("excel-drop-zone"),m=document.getElementById("excel-file-input"),t=document.getElementById("excel-file-name"),r=document.getElementById("btn-submit-excel-import"),s=o=>{if(!o.name.endsWith(".xlsx")&&!o.name.endsWith(".xls"))return window.showToast("Seleccione un archivo Excel válido (.xlsx o .xls)","warning");n=o,t&&(t.textContent=`Archivo seleccionado: ${o.name} (${Math.round(o.size/1024)} KB)`,t.classList.remove("hidden")),r&&(r.disabled=!1)};w==null||w.addEventListener("click",()=>m==null?void 0:m.click()),m==null||m.addEventListener("change",o=>{var u;(u=o.target.files)!=null&&u[0]&&s(o.target.files[0])}),w==null||w.addEventListener("dragover",o=>{o.preventDefault(),w.style.borderColor="#10B981"}),w==null||w.addEventListener("dragleave",()=>{w.style.borderColor="#CBD5E1"}),w==null||w.addEventListener("drop",o=>{var u,l;o.preventDefault(),w.style.borderColor="#CBD5E1",(l=(u=o.dataTransfer)==null?void 0:u.files)!=null&&l[0]&&s(o.dataTransfer.files[0])}),r==null||r.addEventListener("click",async()=>{if(n){r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Transmitiendo a la DIAN...';try{const o=new FileReader;o.onload=async()=>{var u;try{const l=o.result.split(",")[1],h=window.PB_URL||((u=window.pb)==null?void 0:u.baseUrl)||"",g=await fetch(`${h}/api/radian/import-excel`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({document_base64:l})}),c=await g.json();if(!g.ok||!c.success)throw new Error(c.error||"Error procesando el archivo Excel.");window.closeModal(),window.showToast(c.message||"Excel procesado con éxito.","success"),Le()}catch(l){r.disabled=!1,r.innerHTML='<i class="fas fa-upload mr-1"></i>Procesar Excel DIAN',window.showToast(`Error: ${l.message}`,"error")}},o.readAsDataURL(n)}catch(o){r.disabled=!1,r.innerHTML='<i class="fas fa-upload mr-1"></i>Procesar Excel DIAN',window.showToast(`Error de lectura: ${o.message}`,"error")}}})}function pa(){var n;window.openModal("Importar Factura por CUFE",`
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
  `,!1),(n=document.getElementById("btn-submit-cufe-import"))==null||n.addEventListener("click",async()=>{var s,o,u,l;const w=(s=document.getElementById("cufe-import-input"))==null?void 0:s.value.trim(),m=(o=document.getElementById("cufe-import-num"))==null?void 0:o.value.trim(),t=(u=document.getElementById("cufe-import-name"))==null?void 0:u.value.trim();if(!w)return window.showToast("Debe ingresar un CUFE válido.","warning");const r=document.getElementById("btn-submit-cufe-import");r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Consultando...';try{const h=window.PB_URL||((l=window.pb)==null?void 0:l.baseUrl)||"",g=await fetch(`${h}/api/radian/import-cufe`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cufe:w,number:m,supplier_name:t})}),c=await g.json();if(!g.ok||!c.success)throw new Error(c.error||"No se pudo importar el documento.");window.closeModal(),window.showToast(c.message||"Factura importada correctamente.","success"),Le()}catch(h){r.disabled=!1,r.innerHTML='<i class="fas fa-check mr-1"></i>Importar a Buzón',window.showToast(`Error: ${h.message}`,"error")}})}function Pa(){var c;const S=new Date,V=S.getFullYear(),n=String(S.getMonth()+1).padStart(2,"0"),w=String(S.getDate()).padStart(2,"0"),m=`${V}-${n}-01`,t=`${V}-${n}-${w}`,r=new Date(V,S.getMonth()-1,1),s=new Date(V,S.getMonth(),0),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-01`,u=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`,l=`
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
              <input type="date" id="dian-sync-from" class="form-input w-full text-xs" value="${m}">
            </div>
            <div>
              <span class="text-[10px] text-slate-400 font-semibold block mb-0.5">Hasta</span>
              <input type="date" id="dian-sync-to" class="form-input w-full text-xs" value="${t}">
            </div>
          </div>
          <div class="flex gap-1.5 pt-1">
            <button type="button" class="btn-preset-date text-[10px] px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded-md text-slate-700 font-medium transition" 
              data-from="${m}" data-to="${t}">Mes Actual</button>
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
  `;window.openModal("Sincronización Oficial DIAN vía Token de Acceso",l,`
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
  `,!1),(c=document.getElementById("btn-paste-dian-token"))==null||c.addEventListener("click",async()=>{try{const f=await navigator.clipboard.readText(),i=document.getElementById("dian-token-input");i&&f&&(i.value=f.trim(),window.showToast("Enlace pegado desde el portapapeles.","info"))}catch{window.showToast("Haga clic derecho o Ctrl+V para pegar el enlace.","info")}}),document.querySelectorAll(".btn-preset-date").forEach(f=>{f.addEventListener("click",()=>{const i=document.getElementById("dian-sync-from"),p=document.getElementById("dian-sync-to");i&&f.dataset.from&&(i.value=f.dataset.from),p&&f.dataset.to&&(p.value=f.dataset.to)})});const g=document.getElementById("btn-submit-dian-sync");g==null||g.addEventListener("click",async()=>{var x,R,D,O,k,M,q;const f=(x=document.getElementById("dian-token-input"))==null?void 0:x.value.trim();if(!f)return window.showToast("Por favor ingrese el enlace o código Token de la DIAN.","warning");const i=((R=document.querySelector('input[name="dian-doc-group"]:checked'))==null?void 0:R.value)||"received",p=(D=document.getElementById("dian-sync-from"))==null?void 0:D.value,d=(O=document.getElementById("dian-sync-to"))==null?void 0:O.value,v=(k=document.getElementById("dian-dry-run-check"))==null?void 0:k.checked,E=document.getElementById("dian-sync-progress-area");E&&(E.classList.remove("hidden"),E.innerHTML=`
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
      `),g.disabled=!0,g.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Procesando...';const I=(y,N,a)=>{var J;const B=document.getElementById("dian-sync-status-msg"),ne=document.getElementById("dian-sync-step-badge"),z=document.getElementById("dian-sync-progress-bar");B&&(B.innerHTML=`<i class="fas fa-spinner fa-spin mr-2 text-blue-600"></i>${N}`),ne&&(ne.textContent=`Fase ${y}/4`),z&&(z.style.width=a);for(let U=1;U<=4;U++){const ee=document.getElementById(`step-lbl-${U}`);ee&&(U<y?(ee.className="text-emerald-600 font-bold",ee.innerHTML=`<i class="fas fa-circle-check mr-1"></i>${(J=ee.textContent)==null?void 0:J.replace(/^[0-9]\.\s*/,"")}`):U===y?ee.className="text-blue-600 font-bold":ee.className="text-slate-400")}};setTimeout(()=>I(2,"Validando cookies y sesión segura en catalogo-vpfe...","50%"),800),setTimeout(()=>I(3,"Extrayendo reportes oficiales de documentos...","75%"),1800);try{const y=window.PB_URL||((M=window.pb)==null?void 0:M.baseUrl)||"",N=await fetch(`${y}/api/dian/sync-by-token`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token_url:f,document_group:i,date_from:p,date_to:d,dry_run:v})}),a=await N.json();if(I(4,"Finalizando conciliación en base de datos local...","100%"),!N.ok||!a.success)throw new Error(a.error||"La DIAN no autorizó la sesión o el token es inválido.");const B=a.summary||{},ne=a.reconciliation||[],z=B.totalEvaluated||0,J=B.created||0,U=B.updated||0,ee=document.getElementById("dian-token-modal-content");ee&&(ee.innerHTML=`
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
                <div class="text-xl font-bold text-slate-800 mt-0.5">${z}</div>
              </div>
              <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-center">
                <div class="text-[11px] text-emerald-700 font-semibold uppercase">Nuevos en ERP</div>
                <div class="text-xl font-bold text-emerald-700 mt-0.5">+${J}</div>
              </div>
              <div class="p-3 bg-blue-50 rounded-xl border border-blue-200 text-center">
                <div class="text-[11px] text-blue-700 font-semibold uppercase">Verificados/Al Día</div>
                <div class="text-xl font-bold text-blue-700 mt-0.5">${U}</div>
              </div>
            </div>

            <!-- Tabla de Documentos Conciliados -->
            <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div class="p-2.5 bg-slate-50 border-b border-slate-200 font-bold text-slate-700 text-xs flex justify-between items-center">
                <span><i class="fas fa-list-check mr-1.5 text-blue-600"></i>Detalle de Documentos Conciliados</span>
                <span class="text-[10px] text-slate-400 font-normal">Período: ${B.dateFrom} al ${B.dateTo}</span>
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
                    ${ne.length>0?ne.map(T=>`
                      <tr class="hover:bg-slate-50">
                        <td class="p-2 font-mono font-bold text-slate-800">${window.esc(T.number||"RECIBIDA")}</td>
                        <td class="p-2 text-slate-600 truncate max-w-44">${window.esc(T.emitter||"PROVEEDOR")}</td>
                        <td class="p-2 text-right font-semibold text-slate-800">$${Number(T.total||0).toLocaleString("es-CO")}</td>
                        <td class="p-2 text-center">
                          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${T.action==="created"?"bg-emerald-100 text-emerald-800":"bg-blue-100 text-blue-800"}">
                            ${T.action==="created"?'<i class="fas fa-plus mr-1"></i>Incorporado':'<i class="fas fa-check mr-1"></i>Conciliado'}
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
        `,(q=document.getElementById("btn-close-and-refresh-cde"))==null||q.addEventListener("click",()=>{window.closeModal(),Le()})),window.showToast("Sincronización completada exitosamente.","success")}catch(y){E&&E.classList.add("hidden"),g.disabled=!1,g.innerHTML='<i class="fas fa-cloud-arrow-down mr-1.5"></i>Iniciar Descarga y Conciliación',window.showToast(y.message,"error",8e3)}})}async function fa(){var p,d,v;const S=new Date,V=S.getFullYear(),n=String(S.getMonth()+1).padStart(2,"0"),w=String(S.getDate()).padStart(2,"0"),m=`${V}-${n}-${w}`,t=new Date(Date.now()-90*24*60*60*1e3),r=t.getFullYear(),s=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0"),u=`${r}-${s}-${o}`;let l=null,h="all";const g=`
    <div class="space-y-4 text-xs font-sans max-h-[82vh] flex flex-col" id="dian-audit-container">
      <!-- Toolbar Superior: Fechas y Botones de Acción -->
      <div class="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div class="flex flex-wrap items-center gap-2">
          <label class="font-bold text-slate-700 text-xs">Período de Cruce:</label>
          <div class="flex items-center gap-1.5">
            <input type="date" id="audit-date-from" value="${u}" class="form-input text-xs py-1 px-2 rounded-lg border-slate-300">
            <span class="text-slate-400 font-semibold">a</span>
            <input type="date" id="audit-date-to" value="${m}" class="form-input text-xs py-1 px-2 rounded-lg border-slate-300">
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
  `;window.openModal("Auditoría & Cruce Fiscal DIAN vs GRAVY",g,`
    <div class="flex items-center justify-between w-full text-xs">
      <div class="text-slate-500 flex items-center gap-1.5">
        <i class="fas fa-shield-halved text-blue-600"></i> Auditoría fiscal en tiempo real conforme a la Resolución 000085 de 2022 y Art. 771-2 E.T.
      </div>
      <div>
        <button class="btn btn-outline text-xs py-1.5 px-3" onclick="window.closeModal()">Cerrar</button>
      </div>
    </div>
  `,!0);function f(){if(!l||!l.items)return;const E=document.getElementById("audit-table-body");if(!E)return;let I=l.items;if(h==="manual"?I=I.filter(x=>x.match_type==="coincidencia_manual_exacta"||x.match_type==="coincidencia_manual_fuzzy"):h==="pending"?I=I.filter(x=>x.match_type==="pendiente"):h==="conciliated"?I=I.filter(x=>x.match_type==="conciliado_100"):h==="risk"&&(I=I.filter(x=>x.match_type==="solo_en_erp_riesgo")),I.length===0){E.innerHTML=`
        <tr>
          <td colspan="8" class="p-8 text-center text-slate-400">
            <i class="fas fa-inbox text-2xl mb-1 block"></i>
            No hay documentos en este criterio de auditoría.
          </td>
        </tr>
      `;return}E.innerHTML=I.map(x=>{var M;let R="",D="";if(x.match_type==="conciliado_100")R='<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800"><i class="fas fa-check-circle mr-1"></i>100% Conciliado</span>',D='<span class="text-emerald-600 font-semibold text-[11px]"><i class="fas fa-lock mr-1"></i>Al Día</span>';else if(x.match_type==="coincidencia_manual_exacta"||x.match_type==="coincidencia_manual_fuzzy"){const q=x.match_type==="coincidencia_manual_exacta";R=`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800" title="Detectada compra manual en ERP (${x.matched_erp_number||""}) sin CUFE"><i class="fas fa-link mr-1"></i>${q?"Compra Manual (Exacta)":"Posible Manual (Fuzzy)"}</span>`,D=`
          <button class="btn btn-warning btn-xs py-1 px-2 text-[10px] font-bold" onclick="window._linkDianManualPurchase('${x.cufe}', '${x.matched_erp_id}', '${x.matched_erp_type}')" title="Asignar CUFE y XML oficial a la compra manual existente sin duplicar contabilidad">
            <i class="fas fa-link mr-1"></i>Unificar CUFE
          </button>
        `}else x.match_type==="solo_en_erp_riesgo"?(R='<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800" title="Gasto o compra registrado en ERP que no figura en la DIAN"><i class="fas fa-triangle-exclamation mr-1"></i>Solo en ERP (Riesgo)</span>',D='<span class="text-rose-600 font-semibold text-[11px]"><i class="fas fa-flag mr-1"></i>Sin Soporte DIAN</span>'):(R='<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800"><i class="fas fa-clock mr-1"></i>Pendiente ERP</span>',D=`
          <button class="btn btn-primary btn-xs py-1 px-2 text-[10px] font-bold" onclick="window.openDocHomologationModal('${x.id}')" title="Homologar y Contabilizar en ERP">
            <i class="fas fa-magic mr-1"></i>Contabilizar
          </button>
        `);const O=window.PB_URL||((M=window.pb)==null?void 0:M.baseUrl)||"",k=x.has_xml?`<a href="${O}/api/files/electronic_documents/${x.id}/${x.xml_file||""}?download=1" target="_blank" class="text-emerald-600 hover:text-emerald-800 font-bold" title="Descargar XML oficial DIAN"><i class="fas fa-file-code text-base"></i></a>`:'<span class="text-slate-300" title="XML pendiente de descarga"><i class="fas fa-file-code text-sm"></i></span>';return`
        <tr class="hover:bg-slate-50">
          <td class="p-2.5">${R}</td>
          <td class="p-2.5 font-mono text-slate-600">${x.date||""}</td>
          <td class="p-2.5 font-bold font-mono text-slate-800">${window.esc(x.number||"")}</td>
          <td class="p-2.5">
            <div class="font-semibold text-slate-800 truncate max-w-44">${window.esc(x.emitter_name||"")}</div>
            <div class="text-[10px] text-slate-400 font-mono">NIT: ${x.emitter_nit||""}</div>
          </td>
          <td class="p-2.5 text-right font-mono font-bold text-slate-800">$${Number(x.total_dian||0).toLocaleString("es-CO")}</td>
          <td class="p-2.5 text-right font-mono text-slate-700">$${Number(x.total_erp||0).toLocaleString("es-CO")}</td>
          <td class="p-2.5 text-center">${k}</td>
          <td class="p-2.5 text-center">${D}</td>
        </tr>
      `}).join("")}async function i(){var R,D,O,k,M,q;const E=((R=document.getElementById("audit-date-from"))==null?void 0:R.value)||"",I=((D=document.getElementById("audit-date-to"))==null?void 0:D.value)||"",x=document.getElementById("audit-table-body");x&&(x.innerHTML=`
        <tr>
          <td colspan="8" class="p-8 text-center text-slate-400">
            <i class="fas fa-arrows-rotate fa-spin text-2xl mb-2 block text-blue-600"></i>
            Cruzando registros contables y fiscales...
          </td>
        </tr>
      `);try{const y=window.PB_URL||((O=window.pb)==null?void 0:O.baseUrl)||"",N=((k=window.pb)==null?void 0:k.authToken)||((q=(M=window.pb)==null?void 0:M.authStore)==null?void 0:q.token)||localStorage.getItem("pb_token")||"",B=await(await fetch(`${y}/api/dian/audit-reconciliation`,{method:"POST",headers:{"Content-Type":"application/json",...N?{Authorization:`Bearer ${N}`}:{}},body:JSON.stringify({date_from:E,date_to:I})})).json();if(!B.success)throw new Error(B.error||"Fallo al ejecutar auditoría.");l=B;const ne=B.kpis||{},z=document.getElementById("kpi-total-dian");z&&(z.textContent=`$${Number(ne.totalDianAmount||0).toLocaleString("es-CO")}`);const J=document.getElementById("kpi-count-dian");J&&(J.textContent=`${(B.items||[]).filter(be=>be.total_dian>0).length} en DIAN`);const U=document.getElementById("kpi-total-erp");U&&(U.textContent=`$${Number(ne.totalErpAmount||0).toLocaleString("es-CO")}`);const ee=document.getElementById("kpi-conciliados");ee&&(ee.textContent=String(ne.countConciliados||0));const C=document.getElementById("kpi-manual-match");C&&(C.textContent=String(ne.countManualMatch||0));const T=document.getElementById("kpi-pending");T&&(T.textContent=String(ne.countPending||0));const te=document.getElementById("kpi-riesgo");te&&(te.textContent=String(ne.countRiesgo||0));const Y=B.items||[],X=document.getElementById("tab-count-all");X&&(X.textContent=String(Y.length));const fe=document.getElementById("tab-count-manual");fe&&(fe.textContent=String(Y.filter(be=>be.match_type==="coincidencia_manual_exacta"||be.match_type==="coincidencia_manual_fuzzy").length));const ke=document.getElementById("tab-count-pending");ke&&(ke.textContent=String(Y.filter(be=>be.match_type==="pendiente").length));const ce=document.getElementById("tab-count-conciliated");ce&&(ce.textContent=String(Y.filter(be=>be.match_type==="conciliado_100").length));const me=document.getElementById("tab-count-risk");me&&(me.textContent=String(Y.filter(be=>be.match_type==="solo_en_erp_riesgo").length)),f()}catch(y){x&&(x.innerHTML=`
          <tr>
            <td colspan="8" class="p-8 text-center text-rose-500 font-semibold">
              <i class="fas fa-circle-exclamation text-2xl mb-1 block"></i>
              ${y.message}
            </td>
          </tr>
        `)}}document.querySelectorAll(".audit-tab-btn").forEach(E=>{E.addEventListener("click",I=>{document.querySelectorAll(".audit-tab-btn").forEach(R=>{R.classList.remove("font-bold","text-blue-600","border-b-2","border-blue-600"),R.classList.add("font-semibold","text-slate-500")});const x=I.currentTarget;x.classList.remove("text-slate-500"),x.classList.add("font-bold","text-blue-600","border-b-2","border-blue-600"),h=x.getAttribute("data-filter")||"all",f()})}),(p=document.getElementById("btn-run-audit-query"))==null||p.addEventListener("click",()=>i()),(d=document.getElementById("btn-trigger-xml-sync"))==null||d.addEventListener("click",async()=>{var I,x,R,D;const E=document.getElementById("btn-trigger-xml-sync");E&&(E.disabled=!0,E.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Descargando XMLs...');try{const O=window.PB_URL||((I=window.pb)==null?void 0:I.baseUrl)||"",k=((x=window.pb)==null?void 0:x.authToken)||((D=(R=window.pb)==null?void 0:R.authStore)==null?void 0:D.token)||localStorage.getItem("pb_token")||"";let M=[];l&&Array.isArray(l.items)&&(M=l.items.filter(N=>!N.has_xml&&N.cufe).map(N=>N.cufe));const y=await(await fetch(`${O}/api/dian/sync-xml-files`,{method:"POST",headers:{"Content-Type":"application/json",...k?{Authorization:`Bearer ${k}`}:{}},body:JSON.stringify({cufes:M.slice(0,50),limit:50})})).json();window.showToast(y.message||"Descarga de XMLs procesada.",y.downloaded>0?"success":"info"),i()}catch(O){window.showToast(`Error al descargar XMLs: ${O.message}`,"error")}finally{E&&(E.disabled=!1,E.innerHTML='<i class="fas fa-cloud-arrow-down mr-1 text-blue-600"></i>Descargar XMLs')}}),(v=document.getElementById("btn-export-audit-excel"))==null||v.addEventListener("click",()=>{if(!l||!l.items)return window.showToast("No hay datos para exportar. Ejecute el cruce primero.","warning");const E=window.XLSX;if(!E)return window.showToast("Librería XLSX no disponible.","error");const I=l.items,x=l.kpis||{},R=[["AUDITORÍA Y CRUCE FISCAL DIAN vs GRAVY"],["Fecha de Generación:",new Date().toLocaleString("es-CO")],["Período Evaluado:",`${l.date_from||"Histórico"} al ${l.date_to||"Hoy"}`],[],["INDICADOR DE CONCILIACIÓN","VALOR"],["Total Facturación DIAN:",x.totalDianAmount||0],["Total Causado en ERP:",x.totalErpAmount||0],["Tasa de Conciliación:",`${x.reconciliationRate||0}%`],["Documentos 100% Conciliados:",x.countConciliados||0],["Compras Manuales por Unificar:",x.countManualMatch||0],["Pendientes de Causar en ERP:",x.countPending||0],["Riesgo Fiscal (Solo en ERP):",x.countRiesgo||0]],D=[["Estado Cruce","Fecha Emisión","Folio / Número","NIT Proveedor","Razón Social Proveedor","Total DIAN (COP)","Total ERP (COP)","Diferencia (COP)","XML Descargado","CUFE Oficial","Ref. Compra ERP"]];I.forEach(q=>{let y="Pendiente ERP";q.match_type==="conciliado_100"?y="100% Conciliado":q.match_type==="coincidencia_manual_exacta"?y="Compra Manual (Exacta)":q.match_type==="coincidencia_manual_fuzzy"?y="Compra Manual (Aproximada)":q.match_type==="solo_en_erp_riesgo"&&(y="Solo en ERP (Riesgo Fiscal)"),D.push([y,q.date||"",q.number||"",q.emitter_nit||"",q.emitter_name||"",q.total_dian||0,q.total_erp||0,q.difference||0,q.has_xml?"SÍ":"NO",q.cufe||"",q.matched_erp_number||""])});const O=E.utils.book_new(),k=E.utils.aoa_to_sheet(R),M=E.utils.aoa_to_sheet(D);E.utils.book_append_sheet(O,k,"Resumen_Ejecutivo"),E.utils.book_append_sheet(O,M,"Detalle_Cruce_Fiscal"),E.writeFile(O,`Auditoria_DIAN_vs_GRAVY_${m}.xlsx`),window.showToast("Archivo Excel descargado exitosamente.","success")}),i()}window._linkDianManualPurchase=async function(S,V,n){var w,m,t,r;if(confirm("¿Confirma unificar esta compra manual con el documento oficial DIAN? El CUFE y el XML quedarán asociados al registro contable existente sin duplicar el asiento."))try{const s=window.PB_URL||((w=window.pb)==null?void 0:w.baseUrl)||"",o=((m=window.pb)==null?void 0:m.authToken)||((r=(t=window.pb)==null?void 0:t.authStore)==null?void 0:r.token)||localStorage.getItem("pb_token")||"",l=await(await fetch(`${s}/api/dian/link-manual-purchase`,{method:"POST",headers:{"Content-Type":"application/json",...o?{Authorization:`Bearer ${o}`}:{}},body:JSON.stringify({cufe:S,erp_id:V,erp_type:n})})).json();if(!l.success)throw new Error(l.error||"Error al unificar compra.");window.showToast(l.message||"Compra manual unificada exitosamente.","success");const h=document.getElementById("btn-run-audit-query");h&&h.click()}catch(s){window.showToast(`Error al unificar: ${s.message}`,"error")}};window.openDianAuditModal=fa;async function Na(S,V){var n;try{const[w,m,t,r,s]=await Promise.all([window.pb.get("electronic_documents",S),window.API.getSetting("radian_responsible_dni").catch(()=>""),window.API.getSetting("radian_responsible_first_name").catch(()=>""),window.API.getSetting("radian_responsible_last_name").catch(()=>""),window.API.getSetting("radian_responsible_job_title").catch(()=>"Representante Legal / Contador")]),o={"030":{title:"DIAN - Evento 030: Acuse de Recibo de Factura Electrónica",subtitle:"Certificación oficial ante la DIAN de la recepción formal del documento electrónico conforme a la Resolución 000085 de 2022.",defaultNote:"Acuse de recibo de factura electrónica conforme a la Resolución DIAN 000085 de 2022",badgeColor:"bg-blue-50 border-blue-200 text-blue-900"},"032":{title:"DIAN - Evento 032: Recibo del Bien y/o Prestación del Servicio",subtitle:"Certificación de recibo a entera satisfacción. Requisito tributario obligatorio para la procedencia de costos, deducciones e impuestos descontables (Estatuto Tributario Art. 616-1).",defaultNote:"Recibo del bien y/o prestación del servicio a entera satisfacción conforme a la normativa DIAN",badgeColor:"bg-indigo-50 border-indigo-200 text-indigo-900"},"033":{title:"DIAN - Evento 033: Aceptación Expresa (Título Valor)",subtitle:"Aceptación formal que convierte la factura electrónica en título valor negociable en el sistema RADIAN para su libre circulación comercial.",defaultNote:"Aceptación expresa de la factura electrónica como título valor conforme a la normativa DIAN",badgeColor:"bg-emerald-50 border-emerald-200 text-emerald-900"}};if(w.radian_030_status==="not_applicable"||w.radian_030_status==="contado"||w.radian_last_response&&w.radian_last_response.toLowerCase().includes("contado")){window.showToast("Esta factura fue emitida como Pago de Contado y no admite eventos RADIAN (Res. DIAN 000085/2022).","info");return}const u=o[V]||o["030"],l=`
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
            <div><span class="text-slate-400">Factura:</span> <strong class="font-mono text-slate-800">${window.esc(w.number)}</strong></div>
            <div><span class="text-slate-400">Fecha Emisión:</span> <strong class="text-slate-800">${window.esc(w.issue_date)}</strong></div>
            <div class="col-span-2"><span class="text-slate-400">Emisor:</span> <strong class="text-slate-800">${window.esc(w.supplier_name)}</strong> (NIT: ${window.esc(w.supplier_nit)})</div>
            <div><span class="text-slate-400">Total:</span> <strong class="font-bold text-indigo-700">${window.fmt(w.total)}</strong></div>
            <div><span class="text-slate-400">Origen:</span> <span class="capitalize font-mono text-[11px]">${window.esc(w.reception_source||"XML")}</span></div>
          </div>
        </div>

        <div class="p-3 border rounded-xl bg-violet-50/70 border-violet-200">
          <div class="font-bold text-violet-950 flex items-center justify-between mb-1">
            <span class="flex items-center gap-1.5"><i class="fas fa-user-shield text-violet-600"></i> Firmante Responsable DIAN:</span>
            ${m?'<span class="badge bg-emerald-100 text-emerald-800 text-[10px] font-semibold">Configurado</span>':'<span class="badge bg-amber-100 text-amber-800 text-[10px] font-semibold">Sin configurar</span>'}
          </div>
          ${m?`
            <div class="text-[11px] text-slate-700 leading-normal">
              <strong>${window.esc(t)} ${window.esc(r)}</strong> — ${window.esc(s)} (CC: <span class="font-mono font-bold">${window.esc(m)}</span>)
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
          <i class="fas fa-paper-plane mr-1.5"></i>Transmitir a la DIAN (${V})
        </button>
      </div>
    `;window.openModal(u.title,l,h,!1),(n=document.getElementById("btn-submit-radian-event"))==null||n.addEventListener("click",async()=>{var v,E,I,x;const g=(v=document.getElementById("radian-event-notes"))==null?void 0:v.value.trim(),c=(E=document.getElementById("radian-event-notify"))==null?void 0:E.checked,f=(I=document.getElementById("quick-resp-dni"))==null?void 0:I.value.trim(),i=(x=document.getElementById("quick-resp-name"))==null?void 0:x.value.trim();let p;if(f&&i){const R=i.split(" ");p={dni:f,first_name:R.slice(0,Math.ceil(R.length/2)).join(" "),last_name:R.slice(Math.ceil(R.length/2)).join(" ")||i,job_title:"Representante Legal / Contador"};try{API.setSetting("radian_responsible_dni",f).catch(()=>{}),API.setSetting("radian_responsible_first_name",p.first_name).catch(()=>{}),API.setSetting("radian_responsible_last_name",p.last_name).catch(()=>{}),API.setSetting("radian_responsible_job_title",p.job_title).catch(()=>{})}catch{}}const d=document.getElementById("btn-submit-radian-event");d&&(d.disabled=!0,d.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Transmitiendo a la DIAN...'),window.closeModal(),await St(S,V,void 0,g,c,p)})}catch(w){window.showToast(`Error al preparar evento: ${w.message}`,"error")}}async function St(S,V,n,w,m=!1,t){var s,o;const r={"030":"DIAN - Evento 030 (Acuse de Recibo)","032":"DIAN - Evento 032 (Recibo del Bien o Servicio)","033":"DIAN - Evento 033 (Aceptación Expresa)","031":"DIAN - Evento 031 (Reclamo Formal)"};window.showToast(`Transmitiendo ${r[V]} a la DIAN...`,"info");try{const u=((s=window.pb)==null?void 0:s.baseUrl)||window.PB_URL||window.location.origin,l=((o=window.pb)==null?void 0:o.authToken)||"",h=await fetch(`${u}/api/radian/send-event`,{method:"POST",headers:{"Content-Type":"application/json",...l?{Authorization:`Bearer ${l}`}:{}},body:JSON.stringify({docId:S,code:V,claim_code:n,notes:w,notifySupplier:m,reception_person:t})}),g=await h.json();if(!h.ok||!g.success)throw new Error(g.error||"Error al emitir evento ante la DIAN");window.showToast(g.message||`DIAN - Evento ${V} autorizado exitosamente.`,"success"),Le()}catch(u){window.showToast(`Error en transmisión DIAN: ${u.message}`,"error")}}async function Ba(S,V,n){var w;try{const[m,t,r,s]=await Promise.all([window.API.getSetting("radian_responsible_dni").catch(()=>""),window.API.getSetting("radian_responsible_first_name").catch(()=>""),window.API.getSetting("radian_responsible_last_name").catch(()=>""),window.API.getSetting("radian_responsible_job_title").catch(()=>"")]),o=`
      <div class="space-y-4 text-xs">
        <div class="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800">
          <i class="fas fa-triangle-exclamation mr-1.5 text-red-600"></i>
          Está a punto de emitir un <strong>Reclamo Legal (Evento 031)</strong> ante la DIAN para la factura <strong>${window.esc(V)}</strong> de <strong>${window.esc(n)}</strong>.
        </div>

        <div class="p-2.5 bg-violet-50/70 border border-violet-200 rounded-xl">
          <div class="text-[10px] font-bold text-violet-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <i class="fas fa-user-shield"></i> Responsable Legal del Reclamo (Res. DIAN 000085):
          </div>
          <div class="text-[11px] text-slate-700">
            <strong>${window.esc(t||"")} ${window.esc(r||"")}</strong> — ${window.esc(s||"Representante Legal")} (CC: ${window.esc(m||"N/A")})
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
    `,!1),(w=document.getElementById("btn-submit-radian-claim"))==null||w.addEventListener("click",async()=>{var f,i,p;const l=(f=document.getElementById("radian-claim-code"))==null?void 0:f.value,h=(i=document.getElementById("radian-claim-notes"))==null?void 0:i.value.trim(),g=(p=document.getElementById("radian-claim-notify"))==null?void 0:p.checked;if(!h)return window.showToast("Debe ingresar una observación o motivo para el reclamo.","warning");const c=document.getElementById("btn-submit-radian-claim");c&&(c.disabled=!0,c.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Transmitiendo Reclamo a la DIAN...'),window.closeModal(),await St(S,"031",l,h,g)})}catch(m){window.showToast(`Error al preparar reclamo: ${m.message}`,"error")}}async function ma(S){var V;try{const n=await window.pb.get("electronic_documents",S),w=(r,s,o,u,l,h)=>{const g=o==="sent";return`
        <div class="p-3 border rounded-xl ${g?"bg-emerald-50/70 border-emerald-200":"bg-slate-50 border-slate-200"}">
          <div class="flex items-center justify-between mb-1">
            <span class="font-bold text-xs ${g?"text-emerald-800":"text-slate-600"}">
              <i class="fas ${g?"fa-circle-check text-emerald-600":"fa-circle-pause text-slate-400"} mr-1.5"></i>
              DIAN - Evento ${r}: ${s}
            </span>
            <span class="badge ${g?"badge-green":"badge-gray"} text-[10px]">
              ${g?"AUTORIZADO DIAN":"PENDIENTE"}
            </span>
          </div>
          <p class="text-[11px] text-slate-500 mb-1">${h}</p>
          ${g?`
            <div class="text-[10px] text-slate-600 mt-2 space-y-1 font-mono bg-white/70 p-2 rounded-lg border border-emerald-100">
              <div><strong>Fecha DIAN:</strong> ${n[`radian_${r}_date`]||"Registrado"}</div>
              ${l?`
                <div class="flex items-center justify-between gap-2">
                  <div class="truncate"><strong>CUDE:</strong> ${window.esc(l)}</div>
                  <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1.5 text-indigo-600 hover:bg-indigo-50" title="Copiar CUDE" onclick="navigator.clipboard.writeText('${window.esc(l)}'); window.showToast('CUDE copiado al portapapeles', 'info')">
                    <i class="fas fa-copy mr-1"></i>Copiar
                  </button>
                </div>
              `:'<div class="text-amber-600 font-sans text-[10px]"><i class="fas fa-clock mr-1"></i>En proceso de validación final por la DIAN</div>'}
            </div>
          `:""}
        </div>
      `},m=`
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
          ${w("030","Acuse de Recibo de Factura",n.radian_030_status,n.radian_030_date,n.radian_030_cude,"Confirma a la DIAN la recepción formal del documento electrónico.")}
          ${w("032","Recibo del Bien y/o Servicio",n.radian_032_status,n.radian_032_date,n.radian_032_cude,"Certifica que la mercancía o prestación del servicio fue recibida a satisfacción (Requisito DIAN para deducción de costos y gastos).")}
          ${w("033","Aceptación Expresa (Título Valor)",n.radian_033_status,n.radian_033_date,n.radian_033_cude,"Convierte formalmente la factura en título valor transferible y negociable en el sistema RADIAN.")}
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
    `;window.openModal(`Historial de Eventos DIAN — ${window.esc(n.number)}`,m,`
      <div class="flex justify-between items-center w-full">
        <button class="btn btn-outline text-indigo-600 border-indigo-200 hover:bg-indigo-50 text-xs" id="btn-sync-dian-status" title="Consultar estado de autorización en tiempo real ante la DIAN">
          <i class="fas fa-arrows-rotate mr-1.5"></i>Sincronizar con DIAN
        </button>
        <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      </div>
    `,!1),(V=document.getElementById("btn-sync-dian-status"))==null||V.addEventListener("click",async()=>{var s;const r=document.getElementById("btn-sync-dian-status");r&&(r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Consultando DIAN...');try{const o=window.PB_URL||((s=window.pb)==null?void 0:s.baseUrl)||"",u=await fetch(`${o}/api/radian/sync-event-status`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({docId:S})}),l=await u.json();if(u.ok&&l.success){const h=l.hasEvents===!1?"info":"success";window.showToast(l.message||"Estado DIAN sincronizado correctamente.",h),window.closeModal(),ma(S),Le()}else throw new Error(l.error||"No se pudo sincronizar con la DIAN.")}catch(o){window.showToast(o.message,"warning"),r&&(r.disabled=!1,r.innerHTML='<i class="fas fa-arrows-rotate mr-1.5"></i>Sincronizar con DIAN')}})}catch(n){window.showToast(`Error al cargar historial: ${n.message}`,"error")}}function _t(){document.querySelectorAll(".radian-dropdown-menu").forEach(S=>S.classList.add("hidden"))}function La(S,V){S.stopPropagation();const n=S.currentTarget,w=document.getElementById(`radian-menu-${V}`),m=w==null?void 0:w.classList.contains("hidden");if(_t(),m&&w&&n){const t=n.getBoundingClientRect();w.style.position="fixed",w.style.top=`${t.bottom+4}px`,w.style.left=`${Math.min(t.left,window.innerWidth-240)}px`,w.style.zIndex="9999",w.classList.remove("hidden")}}typeof window<"u"&&!window._radianMenuListenerAttached&&(window.addEventListener("click",()=>_t()),window.addEventListener("scroll",()=>_t(),!0),window._radianMenuListenerAttached=!0);async function Oa(S){var V,n,w,m;try{window.showToast("Consultando estado de eventos ante la DIAN...","info");const t=window.PB_URL||((V=window.pb)==null?void 0:V.baseUrl)||"",r=((n=window.pb)==null?void 0:n.authToken)||((m=(w=window.pb)==null?void 0:w.authStore)==null?void 0:m.token)||localStorage.getItem("pb_token")||"",s=await fetch(`${t}/api/radian/sync-event-status`,{method:"POST",headers:{"Content-Type":"application/json",...r?{Authorization:`Bearer ${r}`}:{}},body:JSON.stringify({docId:S})}),o=await s.json();if(s.ok&&o.success){const u=o.hasEvents?"success":o.isContado?"info":"warning";window.showToast(o.message||"Estado DIAN sincronizado correctamente.",u),await Le()}else throw new Error(o.error||"No se pudo sincronizar los eventos con la DIAN.")}catch(t){window.showToast(`Error al sincronizar eventos: ${t.message}`,"error")}}window._syncRadianDocEvents=Oa;window._toggleRadianMenu=La;window._closeAllRadianMenus=_t;window.viewDocXmlDetails=Sa;window.openDocHomologationModal=Ta;window.renderDocumentosElectronicos=Le;window.openCdeSettingsModal=da;window.approveCdeTx=Da;window.reverseDocContabilization=Ra;window.deleteDocElectronico=ka;window.syncImapInbox=la;window.openExcelImportModal=ua;window.openCufeImportModal=pa;window.openRadianEventModal=Na;window.sendRadianEvent=St;window.openRadianClaimModal=Ba;window.openRadianHistoryModal=ma;export{Le as renderDocumentosElectronicos};
