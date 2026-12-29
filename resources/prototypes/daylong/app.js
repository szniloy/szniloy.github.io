var Rd=1,bc=2,pi=3,Ni=0,Gt=1,_c=2;var Ki=100;var _l=204,Ml=205;var Cd=0,ju=1,qu=2,Di=0,Yu=1,Zu=2,Ju=3,Mc=4,Ku=5,Qu=6;var Ld=300,$s=301,Hs=302,wl=303,Sl=304,ro=306,wr=1e3,mi=1001,Tl=1002,Jt=1003,ih=1004;var zo=1005;var Vn=1006,ep=1007;var Pa=1008;var ns=1009;var wc=1012,Pd=1013,Pi=1014,Ii=1015,Sr=1016,Id=1017,Dd=1018,is=1020;var ti=1023;var ss=1026,Gs=1027;var Ud=1029;var Nd=1031,kd=1033,Fo=33776,Bo=33777,$o=33778,Ho=33779,sh=35840,rh=35841,ah=35842,oh=35843,Od=36196,lh=37492,ch=37496,hh=37808,dh=37809,uh=37810,ph=37811,mh=37812,fh=37813,gh=37814,vh=37815,yh=37816,xh=37817,bh=37818,_h=37819,Mh=37820,wh=37821,Go=36492,Sh=36494,Th=36495;var Eh=36284,Ah=36285,Rh=36286;var Ia=2300,Da=2301,Vo=2302,Ch=2400,Lh=2401,Ph=2402;var zd=3e3,rs=3001;var Sn="",St="srgb",fi="srgb-linear",Sc="display-p3",ao="display-p3-linear",Ua="linear",ft="srgb",Na="rec709",ka="p3";var Ms=7680;var Ih=35044;var Dh="300 es",El=1035,Vs=2e3,Oa=2001,ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let i=s.indexOf(t);i!==-1&&s.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let s=t.slice(0);for(let i=0,r=s.length;i<r;i++)s[i].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var La=Math.PI/180,Al=180/Math.PI;function Js(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,s=4294967295*Math.random()|0;return(Bt[255&n]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[255&e]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[63&t|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[255&s]+Bt[s>>8&255]+Bt[s>>16&255]+Bt[s>>24&255]).toLowerCase()}function Ot(n,e,t){return Math.max(e,Math.min(t,n))}function tp(n,e){return(n%e+e)%e}function Wo(n,e,t){return(1-t)*n+t*e}function Uh(n){return(n&n-1)==0&&n!==0}function Rl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,s=this.y,i=e.elements;return this.x=i[0]*t+i[3]*s+i[6],this.y=i[1]*t+i[4]*s+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Ot(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let s=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*s-a*i+e.x,this.y=r*i+a*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class n{constructor(e,t,s,i,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,i,r,a,o,l,c)}set(e,t,s,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=s,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,r=this.elements,a=s[0],o=s[3],l=s[6],c=s[1],h=s[4],u=s[7],d=s[2],p=s[5],f=s[8],g=i[0],m=i[3],x=i[6],v=i[1],y=i[4],S=i[7],T=i[2],b=i[5],E=i[8];return r[0]=a*g+o*v+l*T,r[3]=a*m+o*y+l*b,r[6]=a*x+o*S+l*E,r[1]=c*g+h*v+u*T,r[4]=c*m+h*y+u*b,r[7]=c*x+h*S+u*E,r[2]=d*g+p*v+f*T,r[5]=d*m+p*y+f*b,r[8]=d*x+p*S+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-s*r*h+s*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=t*u+s*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(i*c-h*s)*g,e[2]=(o*s-i*a)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=p*g,e[7]=(s*l-c*t)*g,e[8]=(a*t-s*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(s*l,s*c,-s*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xo.makeScale(e,t)),this}rotate(e){return this.premultiply(Xo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<9;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xo=new et;function Fd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function np(){let n=za("canvas");return n.style.display="block",n}var Nh={};function yr(n){n in Nh||(Nh[n]=!0,console.warn(n))}var kh=new et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Oh=new et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ta={[fi]:{transfer:Ua,primaries:Na,toReference:n=>n,fromReference:n=>n},[St]:{transfer:ft,primaries:Na,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ao]:{transfer:Ua,primaries:ka,toReference:n=>n.applyMatrix3(Oh),fromReference:n=>n.applyMatrix3(kh)},[Sc]:{transfer:ft,primaries:ka,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Oh),fromReference:n=>n.applyMatrix3(kh).convertLinearToSRGB()}},ip=new Set([fi,ao]),lt={enabled:!0,_workingColorSpace:fi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ip.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let s=ta[e].toReference;return(0,ta[t].fromReference)(s(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ta[n].primaries},getTransfer:function(n){return n===Sn?Ua:ta[n].transfer}};function Fs(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function jo(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var ws,Fa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ws===void 0&&(ws=za("canvas")),ws.width=e.width,ws.height=e.height;let s=ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=za("canvas");t.width=e.width,t.height=e.height;let s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);let i=s.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=255*Fs(r[a]/255);return s.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(255*Fs(t[s]/255)):t[s]=Fs(t[s]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sp=0,Ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Js(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(qo(i[a].image)):r.push(qo(i[a]))}else r=qo(i);s.url=r}return t||(e.images[this.uuid]=s),s}};function qo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rp=0,Tn=class n extends ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,s=1001,i=1001,r=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Js(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(yr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===rs?St:Sn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return yr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===St?rs:zd}set encoding(e){yr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===rs?St:Sn}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=Ld,Tn.DEFAULT_ANISOTROPY=1;var pt=class n{constructor(e=0,t=0,s=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,i){return this.x=e,this.y=t,this.z=s,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*s+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*s+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*s+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*s+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(p+1)/2,T=(x+1)/2,b=(h+d)/4,E=(u+g)/4,D=(f+m)/4;return y>S&&y>T?y<.01?(s=0,i=.707106781,r=.707106781):(s=Math.sqrt(y),i=b/s,r=E/s):S>T?S<.01?(s=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),s=b/i,r=D/i):T<.01?(s=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),s=E/r,i=D/r),this.set(s,i,r,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends ki{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:1};s.encoding!==void 0&&(yr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),s.colorSpace=s.encoding===rs?St:Sn),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},s),this.texture=new Tn(i,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=s.generateMipmaps,this.texture.internalFormat=s.internalFormat,this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}setSize(e,t,s=1){this.width===e&&this.height===t&&this.depth===s||(this.width=e,this.height=t,this.depth=s,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=s,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ba(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Cl{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}},$a=class extends Tn{constructor(e=null,t=1,s=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ll=class extends Tn{constructor(e=null,t=1,s=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(e=0,t=0,s=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=i}static slerpFlat(e,t,s,i,r,a,o){let l=s[i+0],c=s[i+1],h=s[i+2],u=s[i+3],d=r[a+0],p=r[a+1],f=r[a+2],g=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,x=l*d+c*p+h*f+u*g,v=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let T=Math.sqrt(y),b=Math.atan2(T,x*v);m=Math.sin(m*b)/T,o=Math.sin(o*b)/T}let S=o*v;if(l=l*m+d*S,c=c*m+p*S,h=h*m+f*S,u=u*m+g*S,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,s,i,r,a){let o=s[i],l=s[i+1],c=s[i+2],h=s[i+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,i){return this._x=e,this._y=t,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let s=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(s/2),h=o(i/2),u=o(r/2),d=l(s/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let s=t/2,i=Math.sin(s);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,s=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=s+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(s>o&&s>u){let p=2*Math.sqrt(1+s-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-s-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-s-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let s=this.angleTo(e);if(s===0)return this;let i=Math.min(1,t/s);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let s=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=s*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-s*c,this._z=r*h+a*c+s*l-i*o,this._w=a*h-s*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let s=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+s*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=s,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*s+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=s*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){let e=Math.random(),t=Math.sqrt(1-e),s=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),s*Math.sin(r),s*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,t=0,s=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,s=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*s+r[6]*i,this.y=r[1]*t+r[4]*s+r[7]*i,this.z=r[2]*t+r[5]*s+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*s+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*s+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*s+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*s+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,s=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*s),h=2*(o*t-r*i),u=2*(r*s-a*t);return this.x=t+l*c+a*u-o*h,this.y=s+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,s=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*s+r[8]*i,this.y=r[1]*t+r[5]*s+r[9]*i,this.z=r[2]*t+r[6]*s+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let s=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-s*l,this.z=s*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Ot(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y,i=this.z-e.z;return t*t+s*s+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){let i=Math.sin(t)*e;return this.x=i*Math.sin(s),this.y=Math.cos(t)*e,this.z=i*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,s=Math.sqrt(1-e**2);return this.x=s*Math.cos(t),this.y=s*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yo=new C,zh=new mn,ni=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let s=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let s=e.geometry;if(s!==void 0){let r=s.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),na.copy(s.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),ia.subVectors(this.max,ur),Ss.subVectors(e.a,ur),Ts.subVectors(e.b,ur),Es.subVectors(e.c,ur),Ei.subVectors(Ts,Ss),Ai.subVectors(Es,Ts),ji.subVectors(Ss,Es);let t=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-ji.z,ji.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,ji.z,0,-ji.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-ji.y,ji.x,0];return!!Zo(t,Ss,Ts,Es,ia)&&(t=[1,0,0,0,1,0,0,0,1],!!Zo(t,Ss,Ts,Es,ia)&&(sa.crossVectors(Ei,Ai),t=[sa.x,sa.y,sa.z],Zo(t,Ss,Ts,Es,ia)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize($n).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},li=[new C,new C,new C,new C,new C,new C,new C,new C],$n=new C,na=new ni,Ss=new C,Ts=new C,Es=new C,Ei=new C,Ai=new C,ji=new C,ur=new C,ia=new C,sa=new C,qi=new C;function Zo(n,e,t,s,i){for(let r=0,a=n.length-3;r<=a;r+=3){qi.fromArray(n,r);let o=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=s.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ap=new ni,pr=new C,Jo=new C,ii=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let s=this.center;t!==void 0?s.copy(t):ap.setFromPoints(e).getCenter(s);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,s.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let s=Math.sqrt(t),i=.5*(s-this.radius);this.center.addScaledVector(pr,i/s),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Jo)),this.expandByPoint(pr.copy(e.center).sub(Jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new C,Ko=new C,ra=new C,Ri=new C,Qo=new C,aa=new C,el=new C,as=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,s,i){Ko.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(Ko);let r=.5*e.distanceTo(t),a=-this.direction.dot(ra),o=Ri.dot(this.direction),l=-Ri.dot(ra),c=Ri.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ko).addScaledVector(ra,d),p}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let s=ci.dot(this.direction),i=ci.dot(ci)-s*s,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=s-a,l=s+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){let s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(s=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(s=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),s>a||r>i?null:((r>s||isNaN(s))&&(s=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),s>l||o>i?null:((o>s||s!=s)&&(s=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(s>=0?s:i,t)))}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,s,i,r){Qo.subVectors(t,e),aa.subVectors(s,e),el.crossVectors(Qo,aa);let a,o=this.direction.dot(el);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ri.subVectors(this.origin,e);let l=a*this.direction.dot(aa.crossVectors(Ri,aa));if(l<0)return null;let c=a*this.direction.dot(Qo.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(el);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class n{constructor(e,t,s,i,r,a,o,l,c,h,u,d,p,f,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,i,r,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,s,i,r,a,o,l,c,h,u,d,p,f,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=s,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=f,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){let t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,s=e.elements,i=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=s[0]*i,t[1]=s[1]*i,t[2]=s[2]*i,t[3]=0,t[4]=s[4]*r,t[5]=s[5]*r,t[6]=s[6]*r,t[7]=0,t[8]=s[8]*a,t[9]=s[9]*a,t[10]=s[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,s=e.x,i=e.y,r=e.z,a=Math.cos(s),o=Math.sin(s),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,lp)}lookAt(e,t,s){let i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Ci.crossVectors(s,un),Ci.lengthSq()===0&&(Math.abs(s.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ci.crossVectors(s,un)),Ci.normalize(),oa.crossVectors(un,Ci),i[0]=Ci.x,i[4]=oa.x,i[8]=un.x,i[1]=Ci.y,i[5]=oa.y,i[9]=un.y,i[2]=Ci.z,i[6]=oa.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,r=this.elements,a=s[0],o=s[4],l=s[8],c=s[12],h=s[1],u=s[5],d=s[9],p=s[13],f=s[2],g=s[6],m=s[10],x=s[14],v=s[3],y=s[7],S=s[11],T=s[15],b=i[0],E=i[4],D=i[8],k=i[12],G=i[1],q=i[5],R=i[9],B=i[13],U=i[2],le=i[6],Se=i[10],ge=i[14],de=i[3],ve=i[7],Y=i[11],ne=i[15];return r[0]=a*b+o*G+l*U+c*de,r[4]=a*E+o*q+l*le+c*ve,r[8]=a*D+o*R+l*Se+c*Y,r[12]=a*k+o*B+l*ge+c*ne,r[1]=h*b+u*G+d*U+p*de,r[5]=h*E+u*q+d*le+p*ve,r[9]=h*D+u*R+d*Se+p*Y,r[13]=h*k+u*B+d*ge+p*ne,r[2]=f*b+g*G+m*U+x*de,r[6]=f*E+g*q+m*le+x*ve,r[10]=f*D+g*R+m*Se+x*Y,r[14]=f*k+g*B+m*ge+x*ne,r[3]=v*b+y*G+S*U+T*de,r[7]=v*E+y*q+S*le+T*ve,r[11]=v*D+y*R+S*Se+T*Y,r[15]=v*k+y*B+S*ge+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*l*u-i*c*u-r*o*d+s*c*d+i*o*p-s*l*p)+e[7]*(+t*l*p-t*c*d+r*a*d-i*a*p+i*c*h-r*l*h)+e[11]*(+t*c*u-t*o*p-r*a*u+s*a*p+r*o*h-s*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-s*a*d+s*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=s),this}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],x=e[15],v=u*m*c-g*d*c+g*l*p-o*m*p-u*l*x+o*d*x,y=f*d*c-h*m*c-f*l*p+a*m*p+h*l*x-a*d*x,S=h*g*c-f*u*c+f*o*p-a*g*p-h*o*x+a*u*x,T=f*u*l-h*g*l-f*o*d+a*g*d+h*o*m-a*u*m,b=t*v+s*y+i*S+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=v*E,e[1]=(g*d*r-u*m*r-g*i*p+s*m*p+u*i*x-s*d*x)*E,e[2]=(o*m*r-g*l*r+g*i*c-s*m*c-o*i*x+s*l*x)*E,e[3]=(u*l*r-o*d*r-u*i*c+s*d*c+o*i*p-s*l*p)*E,e[4]=y*E,e[5]=(h*m*r-f*d*r+f*i*p-t*m*p-h*i*x+t*d*x)*E,e[6]=(f*l*r-a*m*r-f*i*c+t*m*c+a*i*x-t*l*x)*E,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*p+t*l*p)*E,e[8]=S*E,e[9]=(f*u*r-h*g*r-f*s*p+t*g*p+h*s*x-t*u*x)*E,e[10]=(a*g*r-f*o*r+f*s*c-t*g*c-a*s*x+t*o*x)*E,e[11]=(h*o*r-a*u*r-h*s*c+t*u*c+a*s*p-t*o*p)*E,e[12]=T*E,e[13]=(h*g*i-f*u*i+f*s*d-t*g*d-h*s*m+t*u*m)*E,e[14]=(f*o*i-a*g*i-f*s*l+t*g*l+a*s*m-t*o*m)*E,e[15]=(a*u*i-h*o*i+h*s*l-t*u*l-a*s*d+t*o*d)*E,this}scale(e){let t=this.elements,s=e.x,i=e.y,r=e.z;return t[0]*=s,t[4]*=i,t[8]*=r,t[1]*=s,t[5]*=i,t[9]*=r,t[2]*=s,t[6]*=i,t[10]*=r,t[3]*=s,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,i))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let s=Math.cos(t),i=Math.sin(t),r=1-s,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+s,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+s,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,i,r,a){return this.set(1,s,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,s){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,g=a*h,m=a*u,x=o*u,v=l*c,y=l*h,S=l*u,T=s.x,b=s.y,E=s.z;return i[0]=(1-(g+x))*T,i[1]=(p+S)*T,i[2]=(f-y)*T,i[3]=0,i[4]=(p-S)*b,i[5]=(1-(d+x))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(f+y)*E,i[9]=(m-v)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,s){let i=this.elements,r=As.set(i[0],i[1],i[2]).length(),a=As.set(i[4],i[5],i[6]).length(),o=As.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Hn.copy(this);let l=1/r,c=1/a,h=1/o;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=c,Hn.elements[5]*=c,Hn.elements[6]*=c,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),s.x=r,s.y=a,s.z=o,this}makePerspective(e,t,s,i,r,a,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(s-i),u=(t+e)/(t-e),d=(s+i)/(s-i),p,f;if(o===Vs)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else{if(o!==Oa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),f=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,s,i,r,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(s-i),u=1/(a-r),d=(t+e)*c,p=(s+i)*h,f,g;if(o===Vs)f=(a+r)*u,g=-2*u;else{if(o!==Oa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=r*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<16;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}},As=new C,Hn=new Ze,op=new C(0,0,0),lp=new C(1,1,1),Ci=new C,oa=new C,un=new C,Fh=new Ze,Bh=new mn,Ws=class n{constructor(e=0,t=0,s=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,i=this._order){return this._x=e,this._y=t,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ws.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},cp=0,$h=new C,Rs=new mn,hi=new Ze,la=new C,mr=new C,hp=new C,dp=new mn,Hh=new C(1,0,0),Gh=new C(0,1,0),Vh=new C(0,0,1),up={type:"added"},pp={type:"removed"},Kt=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Ws,s=new mn,i=new C(1,1,1);t._onChange((function(){s.setFromEuler(t,!1)})),s._onChange((function(){t.setFromQuaternion(s,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new et}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(Gh,e)}rotateZ(e){return this.rotateOnAxis(Vh,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(Gh,e)}translateZ(e){return this.translateOnAxis(Vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?la.copy(e):la.set(e,t,s);let i=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(mr,la,this.up):hi.lookAt(la,mr,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(hi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(up)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,i=this.children.length;s<i;s++){let r=this.children[s].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let s=0,i=t.length;s<i;s++){let r=t[s];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let s=this.parent;if(e===!0&&s!==null&&s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(s.geometries=o),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),u.length>0&&(s.shapes=u),d.length>0&&(s.skeletons=d),p.length>0&&(s.animations=p),f.length>0&&(s.nodes=f)}return s.object=i,s;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){let i=e.children[s];this.add(i.clone())}return this}};Kt.DEFAULT_UP=new C(0,1,0),Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new C,di=new C,tl=new C,ui=new C,Cs=new C,Ls=new C,Wh=new C,nl=new C,il=new C,sl=new C,ca=!1,ts=class n{constructor(e=new C,t=new C,s=new C){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,i){i.subVectors(s,t),Gn.subVectors(e,t),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,s,i,r){Gn.subVectors(i,t),di.subVectors(s,t),tl.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(di),l=Gn.dot(tl),c=di.dot(di),h=di.dot(tl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,s,i){return this.getBarycoord(e,t,s,i,ui)!==null&&ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getUV(e,t,s,i,r,a,o,l){return ca===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ca=!0),this.getInterpolation(e,t,s,i,r,a,o,l)}static getInterpolation(e,t,s,i,r,a,o,l){return this.getBarycoord(e,t,s,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static isFrontFacing(e,t,s,i){return Gn.subVectors(s,t),di.subVectors(e,t),Gn.cross(di).dot(i)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,i){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,s,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),.5*Gn.cross(di).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,s,i,r){return ca===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ca=!0),n.getInterpolation(e,this.a,this.b,this.c,t,s,i,r)}getInterpolation(e,t,s,i,r){return n.getInterpolation(e,this.a,this.b,this.c,t,s,i,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let s=this.a,i=this.b,r=this.c,a,o;Cs.subVectors(i,s),Ls.subVectors(r,s),nl.subVectors(e,s);let l=Cs.dot(nl),c=Ls.dot(nl);if(l<=0&&c<=0)return t.copy(s);il.subVectors(e,i);let h=Cs.dot(il),u=Ls.dot(il);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(s).addScaledVector(Cs,a);sl.subVectors(e,r);let p=Cs.dot(sl),f=Ls.dot(sl);if(f>=0&&p<=f)return t.copy(r);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(s).addScaledVector(Ls,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Wh.subVectors(r,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(Wh,o);let x=1/(m+g+d);return a=g*x,o=d*x,t.copy(s).addScaledVector(Cs,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ha={h:0,s:0,l:0};function rl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ve=class{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,s,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=s,lt.toWorkingColorSpace(this,i),this}setHSL(e,t,s,i=lt.workingColorSpace){if(e=tp(e,1),t=Ot(t,0,1),s=Ot(s,0,1),t===0)this.r=this.g=this.b=s;else{let r=s<=.5?s*(1+t):s+t-s*t,a=2*s-r;this.r=rl(a,r,e+1/3),this.g=rl(a,r,e),this.b=rl(a,r,e-1/3)}return lt.toWorkingColorSpace(this,i),this}setStyle(e,t=St){function s(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return s(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return s(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return s(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let s=Bd[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}copyLinearToSRGB(e){return this.r=jo(e.r),this.g=jo(e.g),this.b=jo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return lt.fromWorkingColorSpace($t.copy(this),e),65536*Math.round(Ot(255*$t.r,0,255))+256*Math.round(Ot(255*$t.g,0,255))+Math.round(Ot(255*$t.b,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace($t.copy(this),t);let s=$t.r,i=$t.g,r=$t.b,a=Math.max(s,i,r),o=Math.min(s,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case s:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-s)/u+2;break;case r:l=(s-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=St){lt.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,s=$t.g,i=$t.b;return e!==St?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*s)},${Math.round(255*i)})`}offsetHSL(e,t,s){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(ha);let s=Wo(Li.h,ha.h,t),i=Wo(Li.s,ha.s,t),r=Wo(Li.l,ha.l,t);return this.setHSL(s,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,s=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*s+r[6]*i,this.g=r[1]*t+r[4]*s+r[7]*i,this.b=r[2]*t+r[5]*s+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Ve;Ve.NAMES=Bd;var mp=0,os=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=1,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=Ml,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(s):i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[t]=s:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(s.blending=this.blending),this.side!==Ni&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==_l&&(s.blendSrc=this.blendSrc),this.blendDst!==Ml&&(s.blendDst=this.blendDst),this.blendEquation!==Ki&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData),t){let r=i(e.textures),a=i(e.images);r.length>0&&(s.textures=r),a.length>0&&(s.images=a)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,s=null;if(t!==null){let i=t.length;s=new Array(i);for(let r=0;r!==i;++r)s[r]=t[r].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},En=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=fp();function fp(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),s=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(s[l]=0,s[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(s[l]=1024>>-c-14,s[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(s[l]=c+15<<10,s[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(s[l]=31744,s[256|l]=64512,i[l]=24,i[256|l]=24):(s[l]=31744,s[256|l]=64512,i[l]=13,i[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:s,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}var Lt=new C,da=new Me,Vt=class{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Ih,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[s+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=dr(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=an(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),s=an(s,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this}setXYZW(e,t,s,i,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),s=an(s,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ih&&(e.usage=this.usage),e}};var Ha=class extends Vt{constructor(e,t,s){super(new Uint16Array(e),t,s)}};var Ga=class extends Vt{constructor(e,t,s){super(new Uint32Array(e),t,s)}};var ze=class extends Vt{constructor(e,t,s){super(new Float32Array(e),t,s)}};var gp=0,wn=new Ze,al=new Kt,Ps=new C,pn=new ni,fr=new ni,Nt=new C,ht=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fd(e)?Ga:Ha)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let r=new et().getNormalMatrix(e);s.applyNormalMatrix(r),s.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,s){return wn.makeTranslation(e,t,s),this.applyMatrix4(wn),this}scale(e,t,s){return wn.makeScale(e,t,s),this.applyMatrix4(wn),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=[];for(let s=0,i=e.length;s<i;s++){let r=e[s];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ze(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,i=t.length;s<i;s++){let r=t[s];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new C,1/0);if(e){let s=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(pn.min,fr.min),pn.expandByPoint(Nt),Nt.addVectors(pn.max,fr.max),pn.expandByPoint(Nt)):(pn.expandByPoint(fr.min),pn.expandByPoint(fr.max))}pn.getCenter(s);let i=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),i=Math.max(i,s.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(e,c),Nt.add(Ps)),i=Math.max(i,s.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let s=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let G=0;G<o;G++)c[G]=new C,h[G]=new C;let u=new C,d=new C,p=new C,f=new Me,g=new Me,m=new Me,x=new C,v=new C;function y(G,q,R){u.fromArray(i,3*G),d.fromArray(i,3*q),p.fromArray(i,3*R),f.fromArray(a,2*G),g.fromArray(a,2*q),m.fromArray(a,2*R),d.sub(u),p.sub(u),g.sub(f),m.sub(f);let B=1/(g.x*m.y-m.x*g.y);isFinite(B)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(B),v.copy(p).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(B),c[G].add(x),c[q].add(x),c[R].add(x),h[G].add(v),h[q].add(v),h[R].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:s.length}]);for(let G=0,q=S.length;G<q;++G){let R=S[G],B=R.start;for(let U=B,le=B+R.count;U<le;U+=3)y(s[U+0],s[U+1],s[U+2])}let T=new C,b=new C,E=new C,D=new C;function k(G){E.fromArray(r,3*G),D.copy(E);let q=c[G];T.copy(q),T.sub(E.multiplyScalar(E.dot(q))).normalize(),b.crossVectors(D,q);let R=b.dot(h[G])<0?-1:1;l[4*G]=T.x,l[4*G+1]=T.y,l[4*G+2]=T.z,l[4*G+3]=R}for(let G=0,q=S.length;G<q;++G){let R=S[G],B=R.start;for(let U=B,le=B+R.count;U<le;U+=3)k(s[U+0]),k(s[U+1]),k(s[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Vt(new Float32Array(3*t.count),3),this.setAttribute("normal",s);else for(let d=0,p=s.count;d<p;d++)s.setXYZ(d,0,0,0);let i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(s,f),l.fromBufferAttribute(s,g),c.fromBufferAttribute(s,m),o.add(h),l.add(h),c.add(h),s.setXYZ(f,o.x,o.y,o.z),s.setXYZ(g,l.x,l.y,l.z),s.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),s.setXYZ(d+0,h.x,h.y,h.z),s.setXYZ(d+1,h.x,h.y,h.z),s.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let x=0;x<h;x++)d[f++]=c[p++]}return new Vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,s=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],s);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],s);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let s=this.attributes;for(let l in s){let c=s[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let s=e.index;s!==null&&this.setIndex(s.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new Ze,Yi=new as,ua=new ii,jh=new C,Is=new C,Ds=new C,Us=new C,ol=new C,pa=new C,ma=new Me,fa=new Me,ga=new Me,qh=new C,Yh=new C,Zh=new C,va=new C,ya=new C,bt=class extends Kt{constructor(e=new ht,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let s=e[t[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let a=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let s=this.geometry,i=s.attributes.position,r=s.morphAttributes.position,a=s.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ol.fromBufferAttribute(u,e),a?pa.addScaledVector(ol,h):pa.addScaledVector(ol.sub(t),h))}t.add(pa)}return t}raycast(e,t){let s=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(s.boundingSphere===null&&s.computeBoundingSphere(),ua.copy(s.boundingSphere),ua.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),ua.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ua,jh)===null||Yi.origin.distanceToSquared(jh)>(e.far-e.near)**2))return;Xh.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Xh),s.boundingBox!==null&&Yi.intersectsBox(s.boundingBox)===!1||this._computeIntersections(e,t,Yi)}}_computeIntersections(e,t,s){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],x=a[m.materialIndex];for(let v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));v<y;v+=3)i=xa(this,x,e,s,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)i=xa(this,a,e,s,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],x=a[m.materialIndex];for(let v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));v<y;v+=3)i=xa(this,x,e,s,c,h,u,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)i=xa(this,a,e,s,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function xa(n,e,t,s,i,r,a,o,l,c){n.getVertexPosition(o,Is),n.getVertexPosition(l,Ds),n.getVertexPosition(c,Us);let h=(function(u,d,p,f,g,m,x,v){let y;if(y=d.side===Gt?f.intersectTriangle(x,m,g,!0,v):f.intersectTriangle(g,m,x,d.side===Ni,v),y===null)return null;ya.copy(v),ya.applyMatrix4(u.matrixWorld);let S=p.ray.origin.distanceTo(ya);return S<p.near||S>p.far?null:{distance:S,point:ya.clone(),object:u}})(n,e,t,s,Is,Ds,Us,va);if(h){i&&(ma.fromBufferAttribute(i,o),fa.fromBufferAttribute(i,l),ga.fromBufferAttribute(i,c),h.uv=ts.getInterpolation(va,Is,Ds,Us,ma,fa,ga,new Me)),r&&(ma.fromBufferAttribute(r,o),fa.fromBufferAttribute(r,l),ga.fromBufferAttribute(r,c),h.uv1=ts.getInterpolation(va,Is,Ds,Us,ma,fa,ga,new Me),h.uv2=h.uv1),a&&(qh.fromBufferAttribute(a,o),Yh.fromBufferAttribute(a,l),Zh.fromBufferAttribute(a,c),h.normal=ts.getInterpolation(va,Is,Ds,Us,qh,Yh,Zh,new C),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};ts.getNormal(Is,Ds,Us,u.normal),h.face=u}return h}var fn=class n extends ht{constructor(e=1,t=1,s=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,x,v,y,S,T,b,E,D,k){let G=S/E,q=T/D,R=S/2,B=T/2,U=b/2,le=E+1,Se=D+1,ge=0,de=0,ve=new C;for(let Y=0;Y<Se;Y++){let ne=Y*q-B;for(let he=0;he<le;he++){let L=he*G-R;ve[g]=L*v,ve[m]=ne*y,ve[x]=U,c.push(ve.x,ve.y,ve.z),ve[g]=0,ve[m]=0,ve[x]=b>0?1:-1,h.push(ve.x,ve.y,ve.z),u.push(he/E),u.push(1-Y/D),ge+=1}}for(let Y=0;Y<D;Y++)for(let ne=0;ne<E;ne++){let he=d+ne+le*Y,L=d+ne+le*(Y+1),P=d+(ne+1)+le*(Y+1),j=d+(ne+1)+le*Y;l.push(he,L,j),l.push(L,P,j),de+=6}o.addGroup(p,de,k),p+=de,d+=ge}f("z","y","x",-1,-1,s,t,e,a,r,0),f("z","y","x",1,-1,s,t,-e,a,r,1),f("x","z","y",1,1,e,s,t,i,a,2),f("x","z","y",1,-1,e,s,-t,i,a,3),f("x","y","z",1,-1,e,t,s,i,r,4),f("x","y","z",-1,-1,e,t,-s,i,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let s in n[t]){let i=n[t][s];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=i.clone():Array.isArray(i)?e[t][s]=i.slice():e[t][s]=i}}return e}function Zt(n){let e={};for(let t=0;t<n.length;t++){let s=Xs(n[t]);for(let i in s)e[i]=s[i]}return e}function $d(n){return n.getRenderTarget()===null?n.outputColorSpace:lt.workingColorSpace}var vp={clone:Xs,merge:Zt},jn=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=(function(t){let s=[];for(let i=0;i<t.length;i++)s.push(t[i].clone());return s})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let s={};for(let i in this.extensions)this.extensions[i]===!0&&(s[i]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}},Er=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Vs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ht=class extends Er{constructor(e=50,t=1,s=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Al*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*La*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Al*Math.atan(Math.tan(.5*La*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,s,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*La*this.fov)/this.zoom,s=2*t,i=this.aspect*s,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*s/c,i*=a.width/l,s*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=-90,Pl=class extends Kt{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(Ns,1,e,t);i.layers=this.layers,this.add(i);let r=new Ht(Ns,1,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Ns,1,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Ns,1,e,t);o.layers=this.layers,this.add(o);let l=new Ht(Ns,1,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Ns,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[s,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vs)s.up.set(0,1,0),s.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Oa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);s.up.set(0,-1,0),s.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,i),e.render(t,r),e.setRenderTarget(s,1,i),e.render(t,a),e.setRenderTarget(s,2,i),e.render(t,o),e.setRenderTarget(s,3,i),e.render(t,l),e.setRenderTarget(s,4,i),e.render(t,c),s.texture.generateMipmaps=g,e.setRenderTarget(s,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,s.texture.needsPMREMUpdate=!0}},Va=class extends Tn{constructor(e,t,s,i,r,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:$s,s,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Il=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let s={width:e,height:e,depth:1},i=[s,s,s,s,s,s];t.encoding!==void 0&&(yr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===rs?St:Sn),this.texture=new Va(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new fn(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Xs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Gt,blending:0});r.uniforms.tEquirect.value=t;let a=new bt(i,r),o=t.minFilter;return t.minFilter===Pa&&(t.minFilter=Vn),new Pl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,s,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,s,i);e.setRenderTarget(r)}},ll=new C,yp=new C,xp=new et,Wn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,i){return this.normal.set(e,t,s),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){let i=ll.subVectors(s,t).cross(yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let s=e.delta(ll),i=this.normal.dot(s);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let s=t||xp.getNormalMatrix(e),i=this.coplanarPoint(ll).applyMatrix4(e),r=this.normal.applyMatrix3(s).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new ii,ba=new C,js=class{constructor(e=new Wn,t=new Wn,s=new Wn,i=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,s,i,r,a]}set(e,t,s,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(s),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=2e3){let s=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],g=i[10],m=i[11],x=i[12],v=i[13],y=i[14],S=i[15];if(s[0].setComponents(l-r,d-c,m-p,S-x).normalize(),s[1].setComponents(l+r,d+c,m+p,S+x).normalize(),s[2].setComponents(l+a,d+h,m+f,S+v).normalize(),s[3].setComponents(l-a,d-h,m-f,S-v).normalize(),s[4].setComponents(l-o,d-u,m-g,S-y).normalize(),t===Vs)s[5].setComponents(l+o,d+u,m+g,S+y).normalize();else{if(t!==Oa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(o,u,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,s=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(s)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let s=0;s<6;s++){let i=t[s];if(ba.x=i.normal.x>0?e.max.x:e.min.x,ba.y=i.normal.y>0?e.max.y:e.min.y,ba.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hd(){let n=null,e=!1,t=null,s=null;function i(r,a){t(r,a),s=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(s=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bp(n,e){let t=e.isWebGL2,s=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),s.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let r=s.get(i);r&&(n.deleteBuffer(r.buffer),s.delete(i))},update:function(i,r){if(i.isGLBufferAttribute){let o=s.get(i);return void((!o||o.version<i.version)&&s.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=s.get(i);if(a===void 0)s.set(i,(function(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer(),p;if(n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=n.HALF_FLOAT}else p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=n.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}})(i,r));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,u=l._updateRange,d=l.updateRanges;if(n.bindBuffer(c,o),u.count===-1&&d.length===0&&n.bufferSubData(c,0,h),d.length!==0){for(let p=0,f=d.length;p<f;p++){let g=d[p];t?n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count):n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h.subarray(g.start,g.start+g.count))}l.clearUpdateRanges()}u.count!==-1&&(t?n.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):n.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),l.onUploadCallback()})(a.buffer,i,r),a.version=i.version}}}}var Oi=class n extends ht{constructor(e=1,t=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(s),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let x=0;x<h;x++){let v=x*d-a;for(let y=0;y<c;y++){let S=y*u-r;f.push(S,-v,0),g.push(0,0,1),m.push(y/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let y=v+c*x,S=v+c*(x+1),T=v+1+c*(x+1),b=v+1+c*x;p.push(y,S,b),p.push(S,T,b)}this.setIndex(p),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(g,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ye={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Le={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ei={basic:{uniforms:Zt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Zt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Zt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Zt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Zt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Zt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Zt([Le.points,Le.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Zt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Zt([Le.common,Le.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Zt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Zt([Le.sprite,Le.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Zt([Le.common,Le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Zt([Le.lights,Le.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ei.physical={uniforms:Zt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var _a={r:0,b:0,g:0};function _p(n,e,t,s,i,r,a){let o=new Ve(0),l,c,h=r===!0?0:1,u=null,d=0,p=null;function f(g,m){g.getRGB(_a,$d(n)),s.buffers.color.setClear(_a.r,_a.g,_a.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,f(o,h)},render:function(g,m){let x=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?f(o,h):v&&v.isColor&&(f(v,1),x=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?s.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===ro)?(c===void 0&&(c=new bt(new fn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Xs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=lt.getTransfer(v.colorSpace)!==ft,u===v&&d===v.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new bt(new Oi(2,2),new jn({name:"BackgroundMaterial",uniforms:Xs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=lt.getTransfer(v.colorSpace)!==ft,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}}}function Mp(n,e,t,s){let i=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=s.isWebGL2?null:e.get("OES_vertex_array_object"),a=s.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(T){return s.isWebGL2?n.bindVertexArray(T):r.bindVertexArrayOES(T)}function d(T){return s.isWebGL2?n.deleteVertexArray(T):r.deleteVertexArrayOES(T)}function p(T){let b=[],E=[],D=[];for(let k=0;k<i;k++)b[k]=0,E[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:E,attributeDivisors:D,object:T,attributes:{},index:null}}function f(){let T=c.newAttributes;for(let b=0,E=T.length;b<E;b++)T[b]=0}function g(T){m(T,0)}function m(T,b){let E=c.newAttributes,D=c.enabledAttributes,k=c.attributeDivisors;E[T]=1,D[T]===0&&(n.enableVertexAttribArray(T),D[T]=1),k[T]!==b&&((s.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[s.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,b),k[T]=b)}function x(){let T=c.newAttributes,b=c.enabledAttributes;for(let E=0,D=b.length;E<D;E++)b[E]!==T[E]&&(n.disableVertexAttribArray(E),b[E]=0)}function v(T,b,E,D,k,G,q){q===!0?n.vertexAttribIPointer(T,b,E,k,G):n.vertexAttribPointer(T,b,E,D,k,G)}function y(){S(),h=!0,c!==l&&(c=l,u(c.object))}function S(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(T,b,E,D,k){let G=!1;if(a){let q=(function(R,B,U){let le=U.wireframe===!0,Se=o[R.id];Se===void 0&&(Se={},o[R.id]=Se);let ge=Se[B.id];ge===void 0&&(ge={},Se[B.id]=ge);let de=ge[le];return de===void 0&&(de=p(s.isWebGL2?n.createVertexArray():r.createVertexArrayOES()),ge[le]=de),de})(D,E,b);c!==q&&(c=q,u(c.object)),G=(function(R,B,U,le){let Se=c.attributes,ge=B.attributes,de=0,ve=U.getAttributes();for(let Y in ve)if(ve[Y].location>=0){let ne=Se[Y],he=ge[Y];if(he===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),ne===void 0||ne.attribute!==he||he&&ne.data!==he.data)return!0;de++}return c.attributesNum!==de||c.index!==le})(T,D,E,k),G&&(function(R,B,U,le){let Se={},ge=B.attributes,de=0,ve=U.getAttributes();for(let Y in ve)if(ve[Y].location>=0){let ne=ge[Y];ne===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor));let he={};he.attribute=ne,ne&&ne.data&&(he.data=ne.data),Se[Y]=he,de++}c.attributes=Se,c.attributesNum=de,c.index=le})(T,D,E,k)}else{let q=b.wireframe===!0;c.geometry===D.id&&c.program===E.id&&c.wireframe===q||(c.geometry=D.id,c.program=E.id,c.wireframe=q,G=!0)}k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,(function(q,R,B,U){if(s.isWebGL2===!1&&(q.isInstancedMesh||U.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let le=U.attributes,Se=B.getAttributes(),ge=R.defaultAttributeValues;for(let de in Se){let ve=Se[de];if(ve.location>=0){let Y=le[de];if(Y===void 0&&(de==="instanceMatrix"&&q.instanceMatrix&&(Y=q.instanceMatrix),de==="instanceColor"&&q.instanceColor&&(Y=q.instanceColor)),Y!==void 0){let ne=Y.normalized,he=Y.itemSize,L=t.get(Y);if(L===void 0)continue;let P=L.buffer,j=L.type,K=L.bytesPerElement,O=s.isWebGL2===!0&&(j===n.INT||j===n.UNSIGNED_INT||Y.gpuType===Pd);if(Y.isInterleavedBufferAttribute){let ie=Y.data,X=ie.stride,W=Y.offset;if(ie.isInstancedInterleavedBuffer){for(let Z=0;Z<ve.locationSize;Z++)m(ve.location+Z,ie.meshPerAttribute);q.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Z=0;Z<ve.locationSize;Z++)g(ve.location+Z);n.bindBuffer(n.ARRAY_BUFFER,P);for(let Z=0;Z<ve.locationSize;Z++)v(ve.location+Z,he/ve.locationSize,j,ne,X*K,(W+he/ve.locationSize*Z)*K,O)}else{if(Y.isInstancedBufferAttribute){for(let ie=0;ie<ve.locationSize;ie++)m(ve.location+ie,Y.meshPerAttribute);q.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ie=0;ie<ve.locationSize;ie++)g(ve.location+ie);n.bindBuffer(n.ARRAY_BUFFER,P);for(let ie=0;ie<ve.locationSize;ie++)v(ve.location+ie,he/ve.locationSize,j,ne,he*K,he/ve.locationSize*ie*K,O)}}else if(ge!==void 0){let ne=ge[de];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(ve.location,ne);break;case 3:n.vertexAttrib3fv(ve.location,ne);break;case 4:n.vertexAttrib4fv(ve.location,ne);break;default:n.vertexAttrib1fv(ve.location,ne)}}}}x()})(T,b,E,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))},reset:y,resetDefaultState:S,dispose:function(){y();for(let T in o){let b=o[T];for(let E in b){let D=b[E];for(let k in D)d(D[k].object),delete D[k];delete b[E]}delete o[T]}},releaseStatesOfGeometry:function(T){if(o[T.id]===void 0)return;let b=o[T.id];for(let E in b){let D=b[E];for(let k in D)d(D[k].object),delete D[k];delete b[E]}delete o[T.id]},releaseStatesOfProgram:function(T){for(let b in o){let E=o[b];if(E[T.id]===void 0)continue;let D=E[T.id];for(let k in D)d(D[k].object),delete D[k];delete E[T.id]}},initAttributes:f,enableAttribute:g,disableUnusedAttributes:x}}function wp(n,e,t,s){let i=s.isWebGL2,r;this.setMode=function(a){r=a},this.render=function(a,o){n.drawArrays(r,a,o),t.update(o,r,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=n,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](r,a,o,l),t.update(o,r,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(r,a,0,o,0,l);let h=0;for(let u=0;u<l;u++)h+=o[u];t.update(h,r,1)}}}function Sp(n,e,t){let s;function i(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=r||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,y=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:l,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:v&&y,maxSamples:r?n.getParameter(n.MAX_SAMPLES):0}}function Tp(n){let e=this,t=null,s=0,i=!1,r=!1,a=new Wn,o=new et,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==f;++v,y+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||s!==0||i;return i=u,s=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!i||p===null||p.length===0||r&&!g)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0})();else{let x=r?0:s,v=4*x,y=m.clippingState||null;l.value=y,y=c(p,u,v,d);for(let S=0;S!==v;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=x}}}function Ep(n){let e=new WeakMap;function t(i,r){return r===wl?i.mapping=$s:r===Sl&&(i.mapping=Hs),i}function s(i){let r=i.target;r.removeEventListener("dispose",s);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===wl||r===Sl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Il(a.height/2);return o.fromEquirectangularTexture(n,i),e.set(i,o),i.addEventListener("dispose",s),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Wa=class extends Er{constructor(e=-1,t=1,s=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=s-e,a=s+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jh=[.125,.215,.35,.446,.526,.582],gr=20,cl=new Wa,Kh=new Ve,hl=null,dl=0,ul=0,Ji=(1+Math.sqrt(5))/2,ks=1/Ji,Qh=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Ji,ks),new C(0,Ji,-ks),new C(ks,0,Ji),new C(-ks,0,Ji),new C(Ji,ks,0),new C(-Ji,ks,0)],qs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,i=100){hl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,s,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hl,dl,ul),e.scissorTest=!1,Ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel();let s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Sr,format:ti,colorSpace:fi,depthBuffer:!1},i=ed(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ed(e,t,s);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Jh.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=Jh[d-a+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,x=1+g,v=[m,m,x,m,x,x,m,m,x,x,m,x],y=6,S=6,T=3,b=2,E=1,D=new Float32Array(T*S*y),k=new Float32Array(b*S*y),G=new Float32Array(E*S*y);for(let R=0;R<y;R++){let B=R%3*2/3-1,U=R>2?0:-1,le=[B,U,0,B+2/3,U,0,B+2/3,U+1,0,B,U,0,B+2/3,U+1,0,B,U+1,0];D.set(le,T*S*R),k.set(v,b*S*R);let Se=[R,R,R,R,R,R];G.set(Se,E*S*R)}let q=new ht;q.setAttribute("position",new Vt(D,T)),q.setAttribute("uv",new Vt(k,b)),q.setAttribute("faceIndex",new Vt(G,E)),o.push(q),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(gr),h=new C(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return i}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,cl)}_sceneToCubeUV(e,t,s,i){let r=new Ht(90,1,t,s),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Kh),l.toneMapping=Di,l.autoClear=!1;let u=new En({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),d=new bt(new fn,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Kh),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(r.up.set(0,a[g],0),r.lookAt(o[g],0,0)):m===1?(r.up.set(0,0,a[g]),r.lookAt(0,o[g],0)):(r.up.set(0,a[g],0),r.lookAt(0,0,o[g]));let x=this._cubeSize;Ma(i,m*x,g>2?x:0,x,x),l.setRenderTarget(i),p&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let s=this._renderer,i=e.mapping===$s||e.mapping===Hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=td());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Ma(t,0,0,3*o,2*o),s.setRenderTarget(t),s.render(a,cl)}_applyPMREM(e){let t=this._renderer,s=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Qh[(i-1)%Qh.length];this._blur(e,i-1,i,r,a)}t.autoClear=s}_blur(e,t,s,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,s,i,"latitudinal",r),this._halfBlur(a,e,s,s,i,"longitudinal",r)}_halfBlur(e,t,s,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new bt(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[s]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/p,g=isFinite(r)?1+Math.floor(3*f):gr;g>gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],x=0;for(let S=0;S<gr;++S){let T=S/f,b=Math.exp(-T*T/2);m.push(b),S===0?x+=b:S<g&&(x+=2*b)}for(let S=0;S<m.length;S++)m[S]=m[S]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-s;let y=this._sizeLods[i];Ma(t,3*y*(i>v-4?i-v+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,cl)}};function ed(n,e,t){let s=new gi(n,e,t);return s.texture.mapping=ro,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ma(n,e,t,s,i){n.viewport.set(e,t,s,i),n.scissor.set(e,t,s,i)}function td(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function nd(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ap(n){let e=new WeakMap,t=null;function s(i){let r=i.target;r.removeEventListener("dispose",s);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,a=r===wl||r===Sl,o=r===$s||r===Hs;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new qs(n)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,u=6;for(let d=0;d<u;d++)c[d]!==void 0&&h++;return h===u})(l)){t===null&&(t=new qs(n));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",s),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Rp(n){let e={};function t(s){if(e[s]!==void 0)return e[s];let i;switch(s){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(s)}return e[s]=i,i}return{has:function(s){return t(s)!==null},init:function(s){s.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(s){let i=t(s);return i===null&&console.warn("THREE.WebGLRenderer: "+s+" extension not supported."),i}}}function Cp(n,e,t,s){let i={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),s.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,x=g.length;m<x;m+=3){let v=g[m+0],y=g[m+1],S=g[m+2];c.push(v,y,y,S,S,v)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,x=g.length/3-1;m<x;m+=3){let v=m+0,y=m+1,S=m+2;c.push(v,y,y,S,S,v)}}}let p=new(Fd(c)?Ga:Ha)(c,1);p.version=d;let f=r.get(l);f&&e.remove(f),r.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function Lp(n,e,t,s){let i=s.isWebGL2,r,a,o;this.setMode=function(l){r=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){n.drawElements(r,c,a,l*o),t.update(c,r,1)},this.renderInstances=function(l,c,h){if(h===0)return;let u,d;if(i)u=n,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](r,c,a,l*o,h),t.update(c,r,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{u.multiDrawElementsWEBGL(r,c,0,a,l,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,r,1)}}}function Pp(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,s,i){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=i*(t/3);break;case n.LINES:e.lines+=i*(t/2);break;case n.LINE_STRIP:e.lines+=i*(t-1);break;case n.LINE_LOOP:e.lines+=i*t;break;case n.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s)}}}}function Ip(n,e){return n[0]-e[0]}function Dp(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Up(n,e,t){let s={},i=new Float32Array(8),r=new WeakMap,a=new pt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let u=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,f=r.get(c);if(f===void 0||f.count!==p){let B=function(){q.dispose(),r.delete(c),c.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let x=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,S=c.morphAttributes.position||[],T=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],E=0;x===!0&&(E=1),v===!0&&(E=2),y===!0&&(E=3);let D=c.attributes.position.count*E,k=1;D>e.maxTextureSize&&(k=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let G=new Float32Array(D*k*4*p),q=new $a(G,D,k,p);q.type=Ii,q.needsUpdate=!0;let R=4*E;for(let U=0;U<p;U++){let le=S[U],Se=T[U],ge=b[U],de=D*k*4*U;for(let ve=0;ve<le.count;ve++){let Y=ve*R;x===!0&&(a.fromBufferAttribute(le,ve),G[de+Y+0]=a.x,G[de+Y+1]=a.y,G[de+Y+2]=a.z,G[de+Y+3]=0),v===!0&&(a.fromBufferAttribute(Se,ve),G[de+Y+4]=a.x,G[de+Y+5]=a.y,G[de+Y+6]=a.z,G[de+Y+7]=0),y===!0&&(a.fromBufferAttribute(ge,ve),G[de+Y+8]=a.x,G[de+Y+9]=a.y,G[de+Y+10]=a.z,G[de+Y+11]=ge.itemSize===4?a.w:1)}}f={count:p,texture:q,size:new Me(D,k)},r.set(c,f),c.addEventListener("dispose",B)}let g=0;for(let x=0;x<u.length;x++)g+=u[x];let m=c.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",u),h.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}else{let d=u===void 0?0:u.length,p=s[c.id];if(p===void 0||p.length!==d){p=[];for(let v=0;v<d;v++)p[v]=[v,0];s[c.id]=p}for(let v=0;v<d;v++){let y=p[v];y[0]=v,y[1]=u[v]}p.sort(Dp);for(let v=0;v<8;v++)v<d&&p[v][1]?(o[v][0]=p[v][0],o[v][1]=p[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Ip);let f=c.morphAttributes.position,g=c.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let y=o[v],S=y[0],T=y[1];S!==Number.MAX_SAFE_INTEGER&&T?(f&&c.getAttribute("morphTarget"+v)!==f[S]&&c.setAttribute("morphTarget"+v,f[S]),g&&c.getAttribute("morphNormal"+v)!==g[S]&&c.setAttribute("morphNormal"+v,g[S]),i[v]=T,m+=T):(f&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),g&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),i[v]=0)}let x=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",x),h.getUniforms().setValue(n,"morphTargetInfluences",i)}}}}function Np(n,e,t,s){let i=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=s.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),i.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var Xa=class extends Tn{constructor(e,t,s,i,r,a,o,l,c,h){if((h=h!==void 0?h:ss)!==ss&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&h===ss&&(s=Pi),s===void 0&&h===Gs&&(s=is),super(null,i,r,a,o,l,h,s,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gd=new Tn,Vd=new Xa(1,1);Vd.compareFunction=515;var Wd=new $a,Xd=new Ll,jd=new Va,id=[],sd=[],rd=new Float32Array(16),ad=new Float32Array(9),od=new Float32Array(4);function Ks(n,e,t){let s=n[0];if(s<=0||s>0)return n;let i=e*t,r=id[i];if(r===void 0&&(r=new Float32Array(i),id[i]=r),e!==0){s.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,s=n.length;t<s;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,s=e.length;t<s;t++)n[t]=e[t]}function oo(n,e){let t=sd[e];t===void 0&&(t=new Int32Array(e),sd[e]=t);for(let s=0;s!==e;++s)t[s]=n.allocateTextureUnit();return t}function kp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Op(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function zp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function Fp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function Bp(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,s))return;od.set(s),n.uniformMatrix2fv(this.addr,!1,od),Dt(t,s)}}function $p(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,s))return;ad.set(s),n.uniformMatrix3fv(this.addr,!1,ad),Dt(t,s)}}function Hp(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,s))return;rd.set(s),n.uniformMatrix4fv(this.addr,!1,rd),Dt(t,s)}}function Gp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function Wp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function Xp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function jp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function Yp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Zp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function Jp(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i);let r=this.type===n.SAMPLER_2D_SHADOW?Vd:Gd;t.setTexture2D(e||r,i)}function Kp(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture3D(e||Xd,i)}function Qp(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTextureCube(e||jd,i)}function em(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture2DArray(e||Wd,i)}function tm(n,e){n.uniform1fv(this.addr,e)}function nm(n,e){let t=Ks(e,this.size,2);n.uniform2fv(this.addr,t)}function im(n,e){let t=Ks(e,this.size,3);n.uniform3fv(this.addr,t)}function sm(n,e){let t=Ks(e,this.size,4);n.uniform4fv(this.addr,t)}function rm(n,e){let t=Ks(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function am(n,e){let t=Ks(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function om(n,e){let t=Ks(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lm(n,e){n.uniform1iv(this.addr,e)}function cm(n,e){n.uniform2iv(this.addr,e)}function hm(n,e){n.uniform3iv(this.addr,e)}function dm(n,e){n.uniform4iv(this.addr,e)}function um(n,e){n.uniform1uiv(this.addr,e)}function pm(n,e){n.uniform2uiv(this.addr,e)}function mm(n,e){n.uniform3uiv(this.addr,e)}function fm(n,e){n.uniform4uiv(this.addr,e)}function gm(n,e,t){let s=this.cache,i=e.length,r=oo(t,i);It(s,r)||(n.uniform1iv(this.addr,r),Dt(s,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Gd,r[a])}function vm(n,e,t){let s=this.cache,i=e.length,r=oo(t,i);It(s,r)||(n.uniform1iv(this.addr,r),Dt(s,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Xd,r[a])}function ym(n,e,t){let s=this.cache,i=e.length,r=oo(t,i);It(s,r)||(n.uniform1iv(this.addr,r),Dt(s,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||jd,r[a])}function xm(n,e,t){let s=this.cache,i=e.length,r=oo(t,i);It(s,r)||(n.uniform1iv(this.addr,r),Dt(s,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Wd,r[a])}var Dl=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return kp;case 35664:return Op;case 35665:return zp;case 35666:return Fp;case 35674:return Bp;case 35675:return $p;case 35676:return Hp;case 5124:case 35670:return Gp;case 35667:case 35671:return Vp;case 35668:case 35672:return Wp;case 35669:case 35673:return Xp;case 5125:return jp;case 36294:return qp;case 36295:return Yp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return Kp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return em}})(t.type)}},Ul=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return tm;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return dm;case 5125:return um;case 36294:return pm;case 36295:return mm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return xm}})(t.type)}},Nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],s)}}},pl=/(\w+)(\])?(\[|\.)?/g;function ld(n,e){n.seq.push(e),n.map[e.id]=e}function bm(n,e,t){let s=n.name,i=s.length;for(pl.lastIndex=0;;){let r=pl.exec(s),a=pl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){ld(t,c===void 0?new Dl(o,n,e):new Ul(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Nl(o),ld(t,h)),t=h}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<s;++i){let r=e.getActiveUniform(t,i);bm(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,s,i){let r=this.map[t];r!==void 0&&r.setValue(e,s,i)}setOptional(e,t,s){let i=t[s];i!==void 0&&this.setValue(e,s,i)}static upload(e,t,s,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=s[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let s=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&s.push(a)}return s}};function cd(n,e,t){let s=n.createShader(e);return n.shaderSource(s,t),n.compileShader(s),s}var _m=37297,Mm=0;function hd(n,e,t){let s=n.getShaderParameter(e,n.COMPILE_STATUS),i=n.getShaderInfoLog(e).trim();if(s&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return i}function wm(n,e){let t=(function(s){let i=lt.getPrimaries(lt.workingColorSpace),r=lt.getPrimaries(s),a;switch(i===r?a="":i===ka&&r===Na?a="LinearDisplayP3ToLinearSRGB":i===Na&&r===ka&&(a="LinearSRGBToLinearDisplayP3"),s){case fi:case ao:return[a,"LinearTransferOETF"];case St:case Sc:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[a,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Sm(n,e){let t;switch(e){case Yu:t="Linear";break;case Zu:t="Reinhard";break;case Ju:t="OptimizedCineon";break;case Mc:t="ACESFilmic";break;case Qu:t="AgX";break;case Ku:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Os(n){return n!==""}function dd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ud(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(n){return n.replace(Tm,Am)}var Em=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Am(n,e){let t=Ye[e];if(t===void 0){let s=Em.get(e);if(s===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ye[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s)}return kl(t)}var Rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(n){return n.replace(Rm,Cm)}function Cm(n,e,t,s){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=s.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function md(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lm(n,e,t,s){let i=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(R){let B="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===Rd?B="SHADOWMAP_TYPE_PCF":R.shadowMapType===bc?B="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===pi&&(B="SHADOWMAP_TYPE_VSM"),B})(t),c=(function(R){let B="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case $s:case Hs:B="ENVMAP_TYPE_CUBE";break;case ro:B="ENVMAP_TYPE_CUBE_UV"}return B})(t),h=(function(R){let B="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===Hs&&(B="ENVMAP_MODE_REFRACTION"),B})(t),u=(function(R){let B="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case Cd:B="ENVMAP_BLENDING_MULTIPLY";break;case ju:B="ENVMAP_BLENDING_MIX";break;case qu:B="ENVMAP_BLENDING_ADD"}return B})(t),d=(function(R){let B=R.envMapCubeUVHeight;if(B===null)return null;let U=Math.log2(B)-2,le=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,U),112)),texelHeight:le,maxMip:U}})(t),p=t.isWebGL2?"":(function(R){return[R.extensionDerivatives||R.envMapCubeUVHeight||R.bumpMap||R.normalMapTangentSpace||R.clearcoatNormalMap||R.flatShading||R.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(R.extensionFragDepth||R.logarithmicDepthBuffer)&&R.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",R.extensionDrawBuffers&&R.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(R.extensionShaderTextureLOD||R.envMap||R.transmission)&&R.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Os).join(`
`)})(t),f=(function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Os).join(`
`)})(t),g=(function(R){let B=[];for(let U in R){let le=R[U];le!==!1&&B.push("#define "+U+" "+le)}return B.join(`
`)})(r),m=i.createProgram(),x,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),x.length>0&&(x+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),v.length>0&&(v+=`
`)):(x=[md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),v=[p,md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Di?Sm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,wm("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=kl(a),a=dd(a,t),a=ud(a,t),o=kl(o),o=dd(o,t),o=ud(o,t),a=pd(a),o=pd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=y+x+a,T=y+v+o,b=cd(i,i.VERTEX_SHADER,S),E=cd(i,i.FRAGMENT_SHADER,T);function D(R){if(n.debug.checkShaderErrors){let B=i.getProgramInfoLog(m).trim(),U=i.getShaderInfoLog(b).trim(),le=i.getShaderInfoLog(E).trim(),Se=!0,ge=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(Se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,m,b,E);else{let de=hd(i,b,"vertex"),ve=hd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+de+`
`+ve)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):U!==""&&le!==""||(ge=!1);ge&&(R.diagnostics={runnable:Se,programLog:B,vertexShader:{log:U,prefix:x},fragmentShader:{log:le,prefix:v}})}i.deleteShader(b),i.deleteShader(E),k=new Bs(i,m),G=(function(B,U){let le={},Se=B.getProgramParameter(U,B.ACTIVE_ATTRIBUTES);for(let ge=0;ge<Se;ge++){let de=B.getActiveAttrib(U,ge),ve=de.name,Y=1;de.type===B.FLOAT_MAT2&&(Y=2),de.type===B.FLOAT_MAT3&&(Y=3),de.type===B.FLOAT_MAT4&&(Y=4),le[ve]={type:de.type,location:B.getAttribLocation(U,ve),locationSize:Y}}return le})(i,m)}let k,G;i.attachShader(m,b),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return k===void 0&&D(this),k},this.getAttributes=function(){return G===void 0&&D(this),G};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=i.getProgramParameter(m,_m)),q},this.destroy=function(){s.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mm++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var Pm=0,Ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,s=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(s),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){let t=this.shaderCache,s=t.get(e);return s===void 0&&(s=new zl(e),t.set(e,s)),s}},zl=class{constructor(e){this.id=Pm++,this.code=e,this.usedTimes=0}};function Im(n,e,t,s,i,r,a){let o=new Tr,l=new Ol,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,x,v,y,S){let T=y.fog,b=S.geometry,E=m.isMeshStandardMaterial?y.environment:null,D=(m.isMeshStandardMaterial?t:e).get(m.envMap||E),k=D&&D.mapping===ro?D.image.height:null,G=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let q=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,R=q!==void 0?q.length:0,B,U,le,Se,ge=0;if(b.morphAttributes.position!==void 0&&(ge=1),b.morphAttributes.normal!==void 0&&(ge=2),b.morphAttributes.color!==void 0&&(ge=3),G){let ut=ei[G];B=ut.vertexShader,U=ut.fragmentShader}else B=m.vertexShader,U=m.fragmentShader,l.update(m),le=l.getVertexShaderID(m),Se=l.getFragmentShaderID(m);let de=n.getRenderTarget(),ve=S.isInstancedMesh===!0,Y=S.isBatchedMesh===!0,ne=!!m.map,he=!!m.matcap,L=!!D,P=!!m.aoMap,j=!!m.lightMap,K=!!m.bumpMap,O=!!m.normalMap,ie=!!m.displacementMap,X=!!m.emissiveMap,W=!!m.metalnessMap,Z=!!m.roughnessMap,xe=m.anisotropy>0,me=m.clearcoat>0,A=m.iridescence>0,be=m.sheen>0,J=m.transmission>0,Q=xe&&!!m.anisotropyMap,_e=me&&!!m.clearcoatMap,Pe=me&&!!m.clearcoatNormalMap,ce=me&&!!m.clearcoatRoughnessMap,Ce=A&&!!m.iridescenceMap,Re=A&&!!m.iridescenceThicknessMap,fe=be&&!!m.sheenColorMap,Ee=be&&!!m.sheenRoughnessMap,$e=!!m.specularMap,ot=!!m.specularColorMap,Ne=!!m.specularIntensityMap,Ke=J&&!!m.transmissionMap,Ge=J&&!!m.thicknessMap,Kn=!!m.gradientMap,Dn=!!m.alphaMap,Yt=m.alphaTest>0,Rt=!!m.alphaHash,st=!!m.extensions,wt=!!b.attributes.uv1,se=!!b.attributes.uv2,Un=!!b.attributes.uv3,hn=Di;return m.toneMapped&&(de!==null&&de.isXRRenderTarget!==!0||(hn=n.toneMapping)),{isWebGL2:h,shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:B,fragmentShader:U,defines:m.defines,customVertexShaderID:le,customFragmentShaderID:Se,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:Y,instancing:ve,instancingColor:ve&&S.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:fi,map:ne,matcap:he,envMap:L,envMapMode:L&&D.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:j,bumpMap:K,normalMap:O,displacementMap:d&&ie,emissiveMap:X,normalMapObjectSpace:O&&m.normalMapType===1,normalMapTangentSpace:O&&m.normalMapType===0,metalnessMap:W,roughnessMap:Z,anisotropy:xe,anisotropyMap:Q,clearcoat:me,clearcoatMap:_e,clearcoatNormalMap:Pe,clearcoatRoughnessMap:ce,iridescence:A,iridescenceMap:Ce,iridescenceThicknessMap:Re,sheen:be,sheenColorMap:fe,sheenRoughnessMap:Ee,specularMap:$e,specularColorMap:ot,specularIntensityMap:Ne,transmission:J,transmissionMap:Ke,thicknessMap:Ge,gradientMap:Kn,opaque:m.transparent===!1&&m.blending===1,alphaMap:Dn,alphaTest:Yt,alphaHash:Rt,combine:m.combine,mapUv:ne&&g(m.map.channel),aoMapUv:P&&g(m.aoMap.channel),lightMapUv:j&&g(m.lightMap.channel),bumpMapUv:K&&g(m.bumpMap.channel),normalMapUv:O&&g(m.normalMap.channel),displacementMapUv:ie&&g(m.displacementMap.channel),emissiveMapUv:X&&g(m.emissiveMap.channel),metalnessMapUv:W&&g(m.metalnessMap.channel),roughnessMapUv:Z&&g(m.roughnessMap.channel),anisotropyMapUv:Q&&g(m.anisotropyMap.channel),clearcoatMapUv:_e&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(m.sheenRoughnessMap.channel),specularMapUv:$e&&g(m.specularMap.channel),specularColorMapUv:ot&&g(m.specularColorMap.channel),specularIntensityMapUv:Ne&&g(m.specularIntensityMap.channel),transmissionMapUv:Ke&&g(m.transmissionMap.channel),thicknessMapUv:Ge&&g(m.thicknessMap.channel),alphaMapUv:Dn&&g(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(O||xe),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,vertexUv1s:wt,vertexUv2s:se,vertexUv3s:Un,pointsUvs:S.isPoints===!0&&!!b.attributes.uv&&(ne||Dn),fog:!!T,useFog:m.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:S.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:ge,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:hn,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ne&&m.map.isVideoTexture===!0&&lt.getTransfer(m.map.colorSpace)===ft,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Gt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:st&&m.extensions.derivatives===!0,extensionFragDepth:st&&m.extensions.fragDepth===!0,extensionDrawBuffers:st&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:st&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:st&&m.extensions.clipCullDistance&&s.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||s.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||s.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||s.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)x.push(v),x.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)})(x,m),(function(v,y){o.disableAll(),y.isWebGL2&&o.enable(0),y.supportsVertexTextures&&o.enable(1),y.instancing&&o.enable(2),y.instancingColor&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.skinning&&o.enable(4),y.morphTargets&&o.enable(5),y.morphNormals&&o.enable(6),y.morphColors&&o.enable(7),y.premultipliedAlpha&&o.enable(8),y.shadowMapEnabled&&o.enable(9),y.useLegacyLights&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(x,m),x.push(n.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()},getUniforms:function(m){let x=f[m.type],v;if(x){let y=ei[x];v=vp.clone(y.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,x){let v;for(let y=0,S=c.length;y<S;y++){let T=c[y];if(T.cacheKey===x){v=T,++v.usedTimes;break}}return v===void 0&&(v=new Lm(n,x,m,r),c.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let x=c.indexOf(m);c[x]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Dm(){let n=new WeakMap;return{get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,s){n.get(e)[t]=s},dispose:function(){n=new WeakMap}}}function Um(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function fd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gd(){let n=[],e=0,t=[],s=[],i=[];function r(a,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},n[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:s,transparent:i,init:function(){e=0,t.length=0,s.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?s.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?s.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Um),s.length>1&&s.sort(o||fd),i.length>1&&i.sort(o||fd)}}}function Nm(){let n=new WeakMap;return{get:function(e,t){let s=n.get(e),i;return s===void 0?(i=new gd,n.set(e,[i])):t>=s.length?(i=new gd,s.push(i)):i=s[t],i},dispose:function(){n=new WeakMap}}}function km(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ve};break;case"SpotLight":t={position:new C,direction:new C,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new C,halfWidth:new C,halfHeight:new C}}return n[e.id]=t,t}}}var Om=0;function zm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fm(n,e){let t=new km,s=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);let r=new C,a=new Ze,o=new Ze;return{setup:function(l,c){let h=0,u=0,d=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let p=0,f=0,g=0,m=0,x=0,v=0,y=0,S=0,T=0,b=0,E=0;l.sort(zm);let D=c===!0?Math.PI:1;for(let G=0,q=l.length;G<q;G++){let R=l[G],B=R.color,U=R.intensity,le=R.distance,Se=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*U*D,u+=B.g*U*D,d+=B.b*U*D;else if(R.isLightProbe){for(let ge=0;ge<9;ge++)i.probe[ge].addScaledVector(R.sh.coefficients[ge],U);E++}else if(R.isDirectionalLight){let ge=t.get(R);if(ge.color.copy(R.color).multiplyScalar(R.intensity*D),R.castShadow){let de=R.shadow,ve=s.get(R);ve.shadowBias=de.bias,ve.shadowNormalBias=de.normalBias,ve.shadowRadius=de.radius,ve.shadowMapSize=de.mapSize,i.directionalShadow[p]=ve,i.directionalShadowMap[p]=Se,i.directionalShadowMatrix[p]=R.shadow.matrix,v++}i.directional[p]=ge,p++}else if(R.isSpotLight){let ge=t.get(R);ge.position.setFromMatrixPosition(R.matrixWorld),ge.color.copy(B).multiplyScalar(U*D),ge.distance=le,ge.coneCos=Math.cos(R.angle),ge.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),ge.decay=R.decay,i.spot[g]=ge;let de=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,de.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[g]=de.matrix,R.castShadow){let ve=s.get(R);ve.shadowBias=de.bias,ve.shadowNormalBias=de.normalBias,ve.shadowRadius=de.radius,ve.shadowMapSize=de.mapSize,i.spotShadow[g]=ve,i.spotShadowMap[g]=Se,S++}g++}else if(R.isRectAreaLight){let ge=t.get(R);ge.color.copy(B).multiplyScalar(U),ge.halfWidth.set(.5*R.width,0,0),ge.halfHeight.set(0,.5*R.height,0),i.rectArea[m]=ge,m++}else if(R.isPointLight){let ge=t.get(R);if(ge.color.copy(R.color).multiplyScalar(R.intensity*D),ge.distance=R.distance,ge.decay=R.decay,R.castShadow){let de=R.shadow,ve=s.get(R);ve.shadowBias=de.bias,ve.shadowNormalBias=de.normalBias,ve.shadowRadius=de.radius,ve.shadowMapSize=de.mapSize,ve.shadowCameraNear=de.camera.near,ve.shadowCameraFar=de.camera.far,i.pointShadow[f]=ve,i.pointShadowMap[f]=Se,i.pointShadowMatrix[f]=R.shadow.matrix,y++}i.point[f]=ge,f++}else if(R.isHemisphereLight){let ge=t.get(R);ge.skyColor.copy(R.color).multiplyScalar(U*D),ge.groundColor.copy(R.groundColor).multiplyScalar(U*D),i.hemi[x]=ge,x++}}m>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let k=i.hash;k.directionalLength===p&&k.pointLength===f&&k.spotLength===g&&k.rectAreaLength===m&&k.hemiLength===x&&k.numDirectionalShadows===v&&k.numPointShadows===y&&k.numSpotShadows===S&&k.numSpotMaps===T&&k.numLightProbes===E||(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=f,i.hemi.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=S+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,k.directionalLength=p,k.pointLength=f,k.spotLength=g,k.rectAreaLength=m,k.hemiLength=x,k.numDirectionalShadows=v,k.numPointShadows=y,k.numSpotShadows=S,k.numSpotMaps=T,k.numLightProbes=E,i.version=Om++)},setupView:function(l,c){let h=0,u=0,d=0,p=0,f=0,g=c.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let v=l[m];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),h++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),a.copy(v.matrixWorld),a.premultiply(g),o.extractRotation(a),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let y=i.hemi[f];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),f++}}},state:i}}function vd(n,e){let t=new Fm(n,e),s=[],i=[];return{init:function(){s.length=0,i.length=0},state:{lightsArray:s,shadowsArray:i,lights:t},setupLights:function(r){t.setup(s,r)},setupLightsView:function(r){t.setupView(s,r)},pushLight:function(r){s.push(r)},pushShadow:function(r){i.push(r)}}}function Bm(n,e){let t=new WeakMap;return{get:function(s,i=0){let r=t.get(s),a;return r===void 0?(a=new vd(n,e),t.set(s,[a])):i>=r.length?(a=new vd(n,e),r.push(a)):a=r[i],a},dispose:function(){t=new WeakMap}}}var Fl=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $m(n,e,t){let s=new js,i=new Me,r=new Me,a=new pt,o=new Fl({depthPacking:3201}),l=new Bl,c={},h=t.maxTextureSize,u={[Ni]:Gt,[Gt]:Ni,2:2},d=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ht;f.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new bt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rd;let x=this.type;function v(b,E){let D=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gi(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(E,null,D,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(E,null,D,p,g,null)}function y(b,E,D,k){let G=null,q=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(q!==void 0)G=q;else if(G=D.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let R=G.uuid,B=E.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let le=U[B];le===void 0&&(le=G.clone(),U[B]=le,E.addEventListener("dispose",T)),G=le}return G.visible=E.visible,G.wireframe=E.wireframe,G.side=k===pi?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:u[E.side],G.alphaMap=E.alphaMap,G.alphaTest=E.alphaTest,G.map=E.map,G.clipShadows=E.clipShadows,G.clippingPlanes=E.clippingPlanes,G.clipIntersection=E.clipIntersection,G.displacementMap=E.displacementMap,G.displacementScale=E.displacementScale,G.displacementBias=E.displacementBias,G.wireframeLinewidth=E.wireframeLinewidth,G.linewidth=E.linewidth,D.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(n.properties.get(G).light=D),G}function S(b,E,D,k,G){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&G===pi)&&(!b.frustumCulled||s.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);let R=e.update(b),B=b.material;if(Array.isArray(B)){let U=R.groups;for(let le=0,Se=U.length;le<Se;le++){let ge=U[le],de=B[ge.materialIndex];if(de&&de.visible){let ve=y(b,de,k,G);b.onBeforeShadow(n,b,E,D,R,ve,ge),n.renderBufferDirect(D,null,R,ve,b,ge),b.onAfterShadow(n,b,E,D,R,ve,ge)}}}else if(B.visible){let U=y(b,B,k,G);b.onBeforeShadow(n,b,E,D,R,U,null),n.renderBufferDirect(D,null,R,U,b,null),b.onAfterShadow(n,b,E,D,R,U,null)}}let q=b.children;for(let R=0,B=q.length;R<B;R++)S(q[R],E,D,k,G)}function T(b){b.target.removeEventListener("dispose",T);for(let E in c){let D=c[E],k=b.target.uuid;k in D&&(D[k].dispose(),delete D[k])}}this.render=function(b,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let k=n.getRenderTarget(),G=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),R=n.state;R.setBlending(0),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let B=x!==pi&&this.type===pi,U=x===pi&&this.type!==pi;for(let le=0,Se=b.length;le<Se;le++){let ge=b[le],de=ge.shadow;if(de===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(de.autoUpdate===!1&&de.needsUpdate===!1)continue;i.copy(de.mapSize);let ve=de.getFrameExtents();if(i.multiply(ve),r.copy(de.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ve.x),i.x=r.x*ve.x,de.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ve.y),i.y=r.y*ve.y,de.mapSize.y=r.y)),de.map===null||B===!0||U===!0){let ne=this.type!==pi?{minFilter:Jt,magFilter:Jt}:{};de.map!==null&&de.map.dispose(),de.map=new gi(i.x,i.y,ne),de.map.texture.name=ge.name+".shadowMap",de.camera.updateProjectionMatrix()}n.setRenderTarget(de.map),n.clear();let Y=de.getViewportCount();for(let ne=0;ne<Y;ne++){let he=de.getViewport(ne);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),R.viewport(a),de.updateMatrices(ge,ne),s=de.getFrustum(),S(E,D,de.camera,ge,this.type)}de.isPointLightShadow!==!0&&this.type===pi&&v(de,D),de.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(k,G,q)}}function Hm(n,e,t){let s=t.isWebGL2,i=new function(){let A=!1,be=new pt,J=null,Q=new pt(0,0,0,0);return{setMask:function(_e){J===_e||A||(n.colorMask(_e,_e,_e,_e),J=_e)},setLocked:function(_e){A=_e},setClear:function(_e,Pe,ce,Ce,Re){Re===!0&&(_e*=Ce,Pe*=Ce,ce*=Ce),be.set(_e,Pe,ce,Ce),Q.equals(be)===!1&&(n.clearColor(_e,Pe,ce,Ce),Q.copy(be))},reset:function(){A=!1,J=null,Q.set(-1,0,0,0)}}},r=new function(){let A=!1,be=null,J=null,Q=null;return{setTest:function(_e){_e?K(n.DEPTH_TEST):O(n.DEPTH_TEST)},setMask:function(_e){be===_e||A||(n.depthMask(_e),be=_e)},setFunc:function(_e){if(J!==_e){switch(_e){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}J=_e}},setLocked:function(_e){A=_e},setClear:function(_e){Q!==_e&&(n.clearDepth(_e),Q=_e)},reset:function(){A=!1,be=null,J=null,Q=null}}},a=new function(){let A=!1,be=null,J=null,Q=null,_e=null,Pe=null,ce=null,Ce=null,Re=null;return{setTest:function(fe){A||(fe?K(n.STENCIL_TEST):O(n.STENCIL_TEST))},setMask:function(fe){be===fe||A||(n.stencilMask(fe),be=fe)},setFunc:function(fe,Ee,$e){J===fe&&Q===Ee&&_e===$e||(n.stencilFunc(fe,Ee,$e),J=fe,Q=Ee,_e=$e)},setOp:function(fe,Ee,$e){Pe===fe&&ce===Ee&&Ce===$e||(n.stencilOp(fe,Ee,$e),Pe=fe,ce=Ee,Ce=$e)},setLocked:function(fe){A=fe},setClear:function(fe){Re!==fe&&(n.clearStencil(fe),Re=fe)},reset:function(){A=!1,be=null,J=null,Q=null,_e=null,Pe=null,ce=null,Ce=null,Re=null}}},o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],p=null,f=!1,g=null,m=null,x=null,v=null,y=null,S=null,T=null,b=new Ve(0,0,0),E=0,D=!1,k=null,G=null,q=null,R=null,B=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,Se=0,ge=n.getParameter(n.VERSION);ge.indexOf("WebGL")!==-1?(Se=parseFloat(/^WebGL (\d)/.exec(ge)[1]),le=Se>=1):ge.indexOf("OpenGL ES")!==-1&&(Se=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),le=Se>=2);let de=null,ve={},Y=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),he=new pt().fromArray(Y),L=new pt().fromArray(ne);function P(A,be,J,Q){let _e=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(A,Pe),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<J;ce++)!s||A!==n.TEXTURE_3D&&A!==n.TEXTURE_2D_ARRAY?n.texImage2D(be+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage3D(be,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Pe}let j={};function K(A){c[A]!==!0&&(n.enable(A),c[A]=!0)}function O(A){c[A]!==!1&&(n.disable(A),c[A]=!1)}j[n.TEXTURE_2D]=P(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=P(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),s&&(j[n.TEXTURE_2D_ARRAY]=P(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=P(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),K(n.DEPTH_TEST),r.setFunc(3),Z(!1),xe(1),K(n.CULL_FACE),W(0);let ie={[Ki]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};if(s)ie[103]=n.MIN,ie[104]=n.MAX;else{let A=e.get("EXT_blend_minmax");A!==null&&(ie[103]=A.MIN_EXT,ie[104]=A.MAX_EXT)}let X={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[_l]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function W(A,be,J,Q,_e,Pe,ce,Ce,Re,fe){if(A!==0){if(f===!1&&(K(n.BLEND),f=!0),A===5)_e=_e||be,Pe=Pe||J,ce=ce||Q,be===m&&_e===y||(n.blendEquationSeparate(ie[be],ie[_e]),m=be,y=_e),J===x&&Q===v&&Pe===S&&ce===T||(n.blendFuncSeparate(X[J],X[Q],X[Pe],X[ce]),x=J,v=Q,S=Pe,T=ce),Ce.equals(b)!==!1&&Re===E||(n.blendColor(Ce.r,Ce.g,Ce.b,Re),b.copy(Ce),E=Re),g=A,D=!1;else if(A!==g||fe!==D){if(m===Ki&&y===Ki||(n.blendEquation(n.FUNC_ADD),m=Ki,y=Ki),fe)switch(A){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}x=null,v=null,S=null,T=null,b.set(0,0,0),E=0,g=A,D=fe}}else f===!0&&(O(n.BLEND),f=!1)}function Z(A){k!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),k=A)}function xe(A){A!==0?(K(n.CULL_FACE),A!==G&&(A===1?n.cullFace(n.BACK):A===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):O(n.CULL_FACE),G=A}function me(A,be,J){A?(K(n.POLYGON_OFFSET_FILL),R===be&&B===J||(n.polygonOffset(be,J),R=be,B=J)):O(n.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:a},enable:K,disable:O,bindFramebuffer:function(A,be){return h[A]!==be&&(n.bindFramebuffer(A,be),h[A]=be,s&&(A===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=be),A===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=be)),!0)},drawBuffers:function(A,be){let J=d,Q=!1;if(A)if(J=u.get(be),J===void 0&&(J=[],u.set(be,J)),A.isWebGLMultipleRenderTargets){let _e=A.texture;if(J.length!==_e.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,ce=_e.length;Pe<ce;Pe++)J[Pe]=n.COLOR_ATTACHMENT0+Pe;J.length=_e.length,Q=!0}}else J[0]!==n.COLOR_ATTACHMENT0&&(J[0]=n.COLOR_ATTACHMENT0,Q=!0);else J[0]!==n.BACK&&(J[0]=n.BACK,Q=!0);Q&&(t.isWebGL2?n.drawBuffers(J):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(J))},useProgram:function(A){return p!==A&&(n.useProgram(A),p=A,!0)},setBlending:W,setMaterial:function(A,be){A.side===2?O(n.CULL_FACE):K(n.CULL_FACE);let J=A.side===Gt;be&&(J=!J),Z(J),A.blending===1&&A.transparent===!1?W(0):W(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),i.setMask(A.colorWrite);let Q=A.stencilWrite;a.setTest(Q),Q&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),me(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):O(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Z,setCullFace:xe,setLineWidth:function(A){A!==q&&(le&&n.lineWidth(A),q=A)},setPolygonOffset:me,setScissorTest:function(A){A?K(n.SCISSOR_TEST):O(n.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=n.TEXTURE0+U-1),de!==A&&(n.activeTexture(A),de=A)},bindTexture:function(A,be,J){J===void 0&&(J=de===null?n.TEXTURE0+U-1:de);let Q=ve[J];Q===void 0&&(Q={type:void 0,texture:void 0},ve[J]=Q),Q.type===A&&Q.texture===be||(de!==J&&(n.activeTexture(J),de=J),n.bindTexture(A,be||j[A]),Q.type=A,Q.texture=be)},unbindTexture:function(){let A=ve[de];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,be){let J=l.get(be);J===void 0&&(J=new WeakMap,l.set(be,J));let Q=J.get(A);Q===void 0&&(Q=n.getUniformBlockIndex(be,A.name),J.set(A,Q))},uniformBlockBinding:function(A,be){let J=l.get(be).get(A);o.get(be)!==J&&(n.uniformBlockBinding(be,J,A.__bindingPointIndex),o.set(be,J))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},scissor:function(A){he.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),he.copy(A))},viewport:function(A){L.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),L.copy(A))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),s===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},de=null,ve={},h={},u=new WeakMap,d=[],p=null,f=!1,g=null,m=null,x=null,v=null,y=null,S=null,T=null,b=new Ve(0,0,0),E=0,D=!1,k=null,G=null,q=null,R=null,B=null,he.set(0,0,n.canvas.width,n.canvas.height),L.set(0,0,n.canvas.width,n.canvas.height),i.reset(),r.reset(),a.reset()}}}function Gm(n,e,t,s,i,r,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,P){return p?new OffscreenCanvas(L,P):za("canvas")}function g(L,P,j,K){let O=1;if((L.width>K||L.height>K)&&(O=K/Math.max(L.width,L.height)),O<1||P===!0){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let ie=P?Rl:Math.floor,X=ie(O*L.width),W=ie(O*L.height);u===void 0&&(u=f(X,W));let Z=j?f(X,W):u;return Z.width=X,Z.height=W,Z.getContext("2d").drawImage(L,0,0,X,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+X+"x"+W+")."),Z}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L}return L}function m(L){return Uh(L.width)&&Uh(L.height)}function x(L,P){return L.generateMipmaps&&P&&L.minFilter!==Jt&&L.minFilter!==Vn}function v(L){n.generateMipmap(L)}function y(L,P,j,K,O=!1){if(o===!1)return P;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=P;if(P===n.RED&&(j===n.FLOAT&&(ie=n.R32F),j===n.HALF_FLOAT&&(ie=n.R16F),j===n.UNSIGNED_BYTE&&(ie=n.R8)),P===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.R8UI),j===n.UNSIGNED_SHORT&&(ie=n.R16UI),j===n.UNSIGNED_INT&&(ie=n.R32UI),j===n.BYTE&&(ie=n.R8I),j===n.SHORT&&(ie=n.R16I),j===n.INT&&(ie=n.R32I)),P===n.RG&&(j===n.FLOAT&&(ie=n.RG32F),j===n.HALF_FLOAT&&(ie=n.RG16F),j===n.UNSIGNED_BYTE&&(ie=n.RG8)),P===n.RGBA){let X=O?Ua:lt.getTransfer(K);j===n.FLOAT&&(ie=n.RGBA32F),j===n.HALF_FLOAT&&(ie=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ie=X===ft?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return ie!==n.R16F&&ie!==n.R32F&&ie!==n.RG16F&&ie!==n.RG32F&&ie!==n.RGBA16F&&ie!==n.RGBA32F||e.get("EXT_color_buffer_float"),ie}function S(L,P,j){return x(L,j)===!0||L.isFramebufferTexture&&L.minFilter!==Jt&&L.minFilter!==Vn?Math.log2(Math.max(P.width,P.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?P.mipmaps.length:1}function T(L){return L===Jt||L===ih||L===zo?n.NEAREST:n.LINEAR}function b(L){let P=L.target;P.removeEventListener("dispose",b),(function(j){let K=s.get(j);if(K.__webglInit===void 0)return;let O=j.source,ie=d.get(O);if(ie){let X=ie[K.__cacheKey];X.usedTimes--,X.usedTimes===0&&D(j),Object.keys(ie).length===0&&d.delete(O)}s.remove(j)})(P),P.isVideoTexture&&h.delete(P)}function E(L){let P=L.target;P.removeEventListener("dispose",E),(function(j){let K=j.texture,O=s.get(j),ie=s.get(K);if(ie.__webglTexture!==void 0&&(n.deleteTexture(ie.__webglTexture),a.memory.textures--),j.depthTexture&&j.depthTexture.dispose(),j.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(O.__webglFramebuffer[X]))for(let W=0;W<O.__webglFramebuffer[X].length;W++)n.deleteFramebuffer(O.__webglFramebuffer[X][W]);else n.deleteFramebuffer(O.__webglFramebuffer[X]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[X])}else{if(Array.isArray(O.__webglFramebuffer))for(let X=0;X<O.__webglFramebuffer.length;X++)n.deleteFramebuffer(O.__webglFramebuffer[X]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let X=0;X<O.__webglColorRenderbuffer.length;X++)O.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[X]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(j.isWebGLMultipleRenderTargets)for(let X=0,W=K.length;X<W;X++){let Z=s.get(K[X]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),s.remove(K[X])}s.remove(K),s.remove(j)})(P)}function D(L){let P=s.get(L);n.deleteTexture(P.__webglTexture);let j=L.source;delete d.get(j)[P.__cacheKey],a.memory.textures--}let k=0;function G(L,P){let j=s.get(L);if(L.isVideoTexture&&(function(K){let O=a.render.frame;h.get(K)!==O&&(h.set(K,O),K.update())})(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){let K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(K.complete!==!1)return void Se(j,L,P);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+P)}let q={[wr]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},R={[Jt]:n.NEAREST,[ih]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[ep]:n.LINEAR_MIPMAP_NEAREST,[Pa]:n.LINEAR_MIPMAP_LINEAR},B={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function U(L,P,j){if(j?(n.texParameteri(L,n.TEXTURE_WRAP_S,q[P.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,q[P.wrapT]),L!==n.TEXTURE_3D&&L!==n.TEXTURE_2D_ARRAY||n.texParameteri(L,n.TEXTURE_WRAP_R,q[P.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,R[P.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,R[P.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),L!==n.TEXTURE_3D&&L!==n.TEXTURE_2D_ARRAY||n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),P.wrapS===mi&&P.wrapT===mi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,T(P.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,T(P.minFilter)),P.minFilter!==Jt&&P.minFilter!==Vn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),P.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,B[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let K=e.get("EXT_texture_filter_anisotropic");if(P.magFilter===Jt||P.minFilter!==zo&&P.minFilter!==Pa||P.type===Ii&&e.has("OES_texture_float_linear")===!1||o===!1&&P.type===Sr&&e.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||s.get(P).__currentAnisotropy)&&(n.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),s.get(P).__currentAnisotropy=P.anisotropy)}}function le(L,P){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,P.addEventListener("dispose",b));let K=P.source,O=d.get(K);O===void 0&&(O={},d.set(K,O));let ie=(function(X){let W=[];return W.push(X.wrapS),W.push(X.wrapT),W.push(X.wrapR||0),W.push(X.magFilter),W.push(X.minFilter),W.push(X.anisotropy),W.push(X.internalFormat),W.push(X.format),W.push(X.type),W.push(X.generateMipmaps),W.push(X.premultiplyAlpha),W.push(X.flipY),W.push(X.unpackAlignment),W.push(X.colorSpace),W.join()})(P);if(ie!==L.__cacheKey){O[ie]===void 0&&(O[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),O[ie].usedTimes++;let X=O[L.__cacheKey];X!==void 0&&(O[L.__cacheKey].usedTimes--,X.usedTimes===0&&D(P)),L.__cacheKey=ie,L.__webglTexture=O[ie].texture}return j}function Se(L,P,j){let K=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(K=n.TEXTURE_3D);let O=le(L,P),ie=P.source;t.bindTexture(K,L.__webglTexture,n.TEXTURE0+j);let X=s.get(ie);if(ie.version!==X.__version||O===!0){t.activeTexture(n.TEXTURE0+j);let W=lt.getPrimaries(lt.workingColorSpace),Z=P.colorSpace===Sn?null:lt.getPrimaries(P.colorSpace),xe=P.colorSpace===Sn||W===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let me=(function(Ee){return!o&&(Ee.wrapS!==mi||Ee.wrapT!==mi||Ee.minFilter!==Jt&&Ee.minFilter!==Vn)})(P)&&m(P.image)===!1,A=g(P.image,me,!1,i.maxTextureSize);A=he(P,A);let be=m(A)||o,J=r.convert(P.format,P.colorSpace),Q,_e=r.convert(P.type),Pe=y(P.internalFormat,J,_e,P.colorSpace,P.isVideoTexture);U(K,P,be);let ce=P.mipmaps,Ce=o&&P.isVideoTexture!==!0&&Pe!==Od,Re=X.__version===void 0||O===!0,fe=S(P,A,be);if(P.isDepthTexture)Pe=n.DEPTH_COMPONENT,o?Pe=P.type===Ii?n.DEPTH_COMPONENT32F:P.type===Pi?n.DEPTH_COMPONENT24:P.type===is?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT16:P.type===Ii&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===ss&&Pe===n.DEPTH_COMPONENT&&P.type!==wc&&P.type!==Pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=Pi,_e=r.convert(P.type)),P.format===Gs&&Pe===n.DEPTH_COMPONENT&&(Pe=n.DEPTH_STENCIL,P.type!==is&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=is,_e=r.convert(P.type))),Re&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,Pe,A.width,A.height):t.texImage2D(n.TEXTURE_2D,0,Pe,A.width,A.height,0,J,_e,null));else if(P.isDataTexture)if(ce.length>0&&be){Ce&&Re&&t.texStorage2D(n.TEXTURE_2D,fe,Pe,ce[0].width,ce[0].height);for(let Ee=0,$e=ce.length;Ee<$e;Ee++)Q=ce[Ee],Ce?t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Q.width,Q.height,J,_e,Q.data):t.texImage2D(n.TEXTURE_2D,Ee,Pe,Q.width,Q.height,0,J,_e,Q.data);P.generateMipmaps=!1}else Ce?(Re&&t.texStorage2D(n.TEXTURE_2D,fe,Pe,A.width,A.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,J,_e,A.data)):t.texImage2D(n.TEXTURE_2D,0,Pe,A.width,A.height,0,J,_e,A.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ce&&Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Pe,ce[0].width,ce[0].height,A.depth);for(let Ee=0,$e=ce.length;Ee<$e;Ee++)Q=ce[Ee],P.format!==ti?J!==null?Ce?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,Q.width,Q.height,A.depth,J,Q.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,Pe,Q.width,Q.height,A.depth,0,Q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,Q.width,Q.height,A.depth,J,_e,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,Pe,Q.width,Q.height,A.depth,0,J,_e,Q.data)}else{Ce&&Re&&t.texStorage2D(n.TEXTURE_2D,fe,Pe,ce[0].width,ce[0].height);for(let Ee=0,$e=ce.length;Ee<$e;Ee++)Q=ce[Ee],P.format!==ti?J!==null?Ce?t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,Q.width,Q.height,J,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,Pe,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Q.width,Q.height,J,_e,Q.data):t.texImage2D(n.TEXTURE_2D,Ee,Pe,Q.width,Q.height,0,J,_e,Q.data)}else if(P.isDataArrayTexture)Ce?(Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Pe,A.width,A.height,A.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,J,_e,A.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,A.width,A.height,A.depth,0,J,_e,A.data);else if(P.isData3DTexture)Ce?(Re&&t.texStorage3D(n.TEXTURE_3D,fe,Pe,A.width,A.height,A.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,J,_e,A.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,A.width,A.height,A.depth,0,J,_e,A.data);else if(P.isFramebufferTexture){if(Re)if(Ce)t.texStorage2D(n.TEXTURE_2D,fe,Pe,A.width,A.height);else{let Ee=A.width,$e=A.height;for(let ot=0;ot<fe;ot++)t.texImage2D(n.TEXTURE_2D,ot,Pe,Ee,$e,0,J,_e,null),Ee>>=1,$e>>=1}}else if(ce.length>0&&be){Ce&&Re&&t.texStorage2D(n.TEXTURE_2D,fe,Pe,ce[0].width,ce[0].height);for(let Ee=0,$e=ce.length;Ee<$e;Ee++)Q=ce[Ee],Ce?t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,J,_e,Q):t.texImage2D(n.TEXTURE_2D,Ee,Pe,J,_e,Q);P.generateMipmaps=!1}else Ce?(Re&&t.texStorage2D(n.TEXTURE_2D,fe,Pe,A.width,A.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,J,_e,A)):t.texImage2D(n.TEXTURE_2D,0,Pe,J,_e,A);x(P,be)&&v(K),X.__version=ie.version,P.onUpdate&&P.onUpdate(P)}L.__version=P.version}function ge(L,P,j,K,O,ie){let X=r.convert(j.format,j.colorSpace),W=r.convert(j.type),Z=y(j.internalFormat,X,W,j.colorSpace);if(!s.get(P).__hasExternalTextures){let xe=Math.max(1,P.width>>ie),me=Math.max(1,P.height>>ie);O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?t.texImage3D(O,ie,Z,xe,me,P.depth,0,X,W,null):t.texImage2D(O,ie,Z,xe,me,0,X,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ne(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,O,s.get(j).__webglTexture,0,Y(P)):(O===n.TEXTURE_2D||O>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,O,s.get(j).__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(L,P,j){if(n.bindRenderbuffer(n.RENDERBUFFER,L),P.depthBuffer&&!P.stencilBuffer){let K=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(j||ne(P)){let O=P.depthTexture;O&&O.isDepthTexture&&(O.type===Ii?K=n.DEPTH_COMPONENT32F:O.type===Pi&&(K=n.DEPTH_COMPONENT24));let ie=Y(P);ne(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,K,P.width,P.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,K,P.width,P.height)}else n.renderbufferStorage(n.RENDERBUFFER,K,P.width,P.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(P.depthBuffer&&P.stencilBuffer){let K=Y(P);j&&ne(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,K,n.DEPTH24_STENCIL8,P.width,P.height):ne(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K,n.DEPTH24_STENCIL8,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{let K=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let O=0;O<K.length;O++){let ie=K[O],X=r.convert(ie.format,ie.colorSpace),W=r.convert(ie.type),Z=y(ie.internalFormat,X,W,ie.colorSpace),xe=Y(P);j&&ne(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,Z,P.width,P.height):ne(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,Z,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Z,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(L){let P=s.get(L),j=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!P.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");(function(K,O){if(O&&O.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,K),!O.depthTexture||!O.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");s.get(O.depthTexture).__webglTexture&&O.depthTexture.image.width===O.width&&O.depthTexture.image.height===O.height||(O.depthTexture.image.width=O.width,O.depthTexture.image.height=O.height,O.depthTexture.needsUpdate=!0),G(O.depthTexture,0);let ie=s.get(O.depthTexture).__webglTexture,X=Y(O);if(O.depthTexture.format===ss)ne(O)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else{if(O.depthTexture.format!==Gs)throw new Error("Unknown depthTexture format");ne(O)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0)}})(P.__webglFramebuffer,L)}else if(j){P.__webglDepthbuffer=[];for(let K=0;K<6;K++)t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[K]),P.__webglDepthbuffer[K]=n.createRenderbuffer(),de(P.__webglDepthbuffer[K],L,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer=n.createRenderbuffer(),de(P.__webglDepthbuffer,L,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(L){return Math.min(i.maxSamples,L.samples)}function ne(L){let P=s.get(L);return o&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function he(L,P){let j=L.colorSpace,K=L.format,O=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===El||j!==fi&&j!==Sn&&(lt.getTransfer(j)===ft?o===!1?e.has("EXT_sRGB")===!0&&K===ti?(L.format=El,L.minFilter=Vn,L.generateMipmaps=!1):P=Fa.sRGBToLinear(P):K===ti&&O===ns||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),P}this.allocateTextureUnit=function(){let L=k;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),k+=1,L},this.resetTextureUnits=function(){k=0},this.setTexture2D=G,this.setTexture2DArray=function(L,P){let j=s.get(L);L.version>0&&j.__version!==L.version?Se(j,L,P):t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+P)},this.setTexture3D=function(L,P){let j=s.get(L);L.version>0&&j.__version!==L.version?Se(j,L,P):t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+P)},this.setTextureCube=function(L,P){let j=s.get(L);L.version>0&&j.__version!==L.version?(function(K,O,ie){if(O.image.length!==6)return;let X=le(K,O),W=O.source;t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+ie);let Z=s.get(W);if(W.version!==Z.__version||X===!0){t.activeTexture(n.TEXTURE0+ie);let xe=lt.getPrimaries(lt.workingColorSpace),me=O.colorSpace===Sn?null:lt.getPrimaries(O.colorSpace),A=O.colorSpace===Sn||xe===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,O.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,O.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);let be=O.isCompressedTexture||O.image[0].isCompressedTexture,J=O.image[0]&&O.image[0].isDataTexture,Q=[];for(let Ne=0;Ne<6;Ne++)Q[Ne]=be||J?J?O.image[Ne].image:O.image[Ne]:g(O.image[Ne],!1,!0,i.maxCubemapSize),Q[Ne]=he(O,Q[Ne]);let _e=Q[0],Pe=m(_e)||o,ce=r.convert(O.format,O.colorSpace),Ce=r.convert(O.type),Re=y(O.internalFormat,ce,Ce,O.colorSpace),fe=o&&O.isVideoTexture!==!0,Ee=Z.__version===void 0||X===!0,$e,ot=S(O,_e,Pe);if(U(n.TEXTURE_CUBE_MAP,O,Pe),be){fe&&Ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Re,_e.width,_e.height);for(let Ne=0;Ne<6;Ne++){$e=Q[Ne].mipmaps;for(let Ke=0;Ke<$e.length;Ke++){let Ge=$e[Ke];O.format!==ti?ce!==null?fe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ke,0,0,Ge.width,Ge.height,ce,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ke,Re,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ke,0,0,Ge.width,Ge.height,ce,Ce,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ke,Re,Ge.width,Ge.height,0,ce,Ce,Ge.data)}}}else{$e=O.mipmaps,fe&&Ee&&($e.length>0&&ot++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Re,Q[0].width,Q[0].height));for(let Ne=0;Ne<6;Ne++)if(J){fe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Q[Ne].width,Q[Ne].height,ce,Ce,Q[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,Q[Ne].width,Q[Ne].height,0,ce,Ce,Q[Ne].data);for(let Ke=0;Ke<$e.length;Ke++){let Ge=$e[Ke].image[Ne].image;fe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ke+1,0,0,Ge.width,Ge.height,ce,Ce,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ke+1,Re,Ge.width,Ge.height,0,ce,Ce,Ge.data)}}else{fe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ce,Ce,Q[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,ce,Ce,Q[Ne]);for(let Ke=0;Ke<$e.length;Ke++){let Ge=$e[Ke];fe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ke+1,0,0,ce,Ce,Ge.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ke+1,Re,ce,Ce,Ge.image[Ne])}}}x(O,Pe)&&v(n.TEXTURE_CUBE_MAP),Z.__version=W.version,O.onUpdate&&O.onUpdate(O)}K.__version=O.version})(j,L,P):t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+P)},this.rebindTextures=function(L,P,j){let K=s.get(L);P!==void 0&&ge(K.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ve(L)},this.setupRenderTarget=function(L){let P=L.texture,j=s.get(L),K=s.get(P);L.addEventListener("dispose",E),L.isWebGLMultipleRenderTargets!==!0&&(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=P.version,a.memory.textures++);let O=L.isWebGLCubeRenderTarget===!0,ie=L.isWebGLMultipleRenderTargets===!0,X=m(L)||o;if(O){j.__webglFramebuffer=[];for(let W=0;W<6;W++)if(o&&P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer[W]=[];for(let Z=0;Z<P.mipmaps.length;Z++)j.__webglFramebuffer[W][Z]=n.createFramebuffer()}else j.__webglFramebuffer[W]=n.createFramebuffer()}else{if(o&&P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer=[];for(let W=0;W<P.mipmaps.length;W++)j.__webglFramebuffer[W]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(ie)if(i.drawBuffers){let W=L.texture;for(let Z=0,xe=W.length;Z<xe;Z++){let me=s.get(W[Z]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&L.samples>0&&ne(L)===!1){let W=ie?P:[P];j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Z=0;Z<W.length;Z++){let xe=W[Z];j.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[Z]);let me=r.convert(xe.format,xe.colorSpace),A=r.convert(xe.type),be=y(xe.internalFormat,me,A,xe.colorSpace,L.isXRRenderTarget===!0),J=Y(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,be,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,j.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),de(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),U(n.TEXTURE_CUBE_MAP,P,X);for(let W=0;W<6;W++)if(o&&P.mipmaps&&P.mipmaps.length>0)for(let Z=0;Z<P.mipmaps.length;Z++)ge(j.__webglFramebuffer[W][Z],L,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Z);else ge(j.__webglFramebuffer[W],L,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);x(P,X)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let W=L.texture;for(let Z=0,xe=W.length;Z<xe;Z++){let me=W[Z],A=s.get(me);t.bindTexture(n.TEXTURE_2D,A.__webglTexture),U(n.TEXTURE_2D,me,X),ge(j.__webglFramebuffer,L,me,n.COLOR_ATTACHMENT0+Z,n.TEXTURE_2D,0),x(me,X)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(o?W=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(W,K.__webglTexture),U(W,P,X),o&&P.mipmaps&&P.mipmaps.length>0)for(let Z=0;Z<P.mipmaps.length;Z++)ge(j.__webglFramebuffer[Z],L,P,n.COLOR_ATTACHMENT0,W,Z);else ge(j.__webglFramebuffer,L,P,n.COLOR_ATTACHMENT0,W,0);x(P,X)&&v(W),t.unbindTexture()}L.depthBuffer&&ve(L)},this.updateRenderTargetMipmap=function(L){let P=m(L)||o,j=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let K=0,O=j.length;K<O;K++){let ie=j[K];if(x(ie,P)){let X=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,W=s.get(ie).__webglTexture;t.bindTexture(X,W),v(X),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(o&&L.samples>0&&ne(L)===!1){let P=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],j=L.width,K=L.height,O=n.COLOR_BUFFER_BIT,ie=[],X=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=s.get(L),Z=L.isWebGLMultipleRenderTargets===!0;if(Z)for(let xe=0;xe<P.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let xe=0;xe<P.length;xe++){ie.push(n.COLOR_ATTACHMENT0+xe),L.depthBuffer&&ie.push(X);let me=W.__ignoreDepthValues!==void 0&&W.__ignoreDepthValues;if(me===!1&&(L.depthBuffer&&(O|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(O|=n.STENCIL_BUFFER_BIT)),Z&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,W.__webglColorRenderbuffer[xe]),me===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[X]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[X])),Z){let A=s.get(P[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,j,K,0,0,j,K,O,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let xe=0;xe<P.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,W.__webglColorRenderbuffer[xe]);let me=s.get(P[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ne}function Vm(n,e,t){let s=t.isWebGL2;return{convert:function(i,r=""){let a,o=lt.getTransfer(r);if(i===ns)return n.UNSIGNED_BYTE;if(i===Id)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===wc)return n.UNSIGNED_SHORT;if(i===Pd)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Sr)return s?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return n.ALPHA;if(i===ti)return n.RGBA;if(i===1024)return n.LUMINANCE;if(i===1025)return n.LUMINANCE_ALPHA;if(i===ss)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===El)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return n.RED;if(i===Ud)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===Nd)return n.RG_INTEGER;if(i===kd)return n.RGBA_INTEGER;if(i===Fo||i===Bo||i===$o||i===Ho)if(o===ft){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===Fo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===Fo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===sh||i===rh||i===ah||i===oh){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===sh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Od)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===lh||i===ch){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===lh)return o===ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ch)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===hh||i===dh||i===uh||i===ph||i===mh||i===fh||i===gh||i===vh||i===yh||i===xh||i===bh||i===_h||i===Mh||i===wh){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===hh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_h)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===Go||i===Sh||i===Th){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===Go)return o===ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Eh||i===Ah||i===Rh){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===Go)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ah)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===is?s?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[i]!==void 0?n[i]:null}}}var $l=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},kt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wm={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,s),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,s),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let s=new kt;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}},Hl=class extends ki{constructor(e,t){super();let s=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=t.getContextAttributes(),m=null,x=null,v=[],y=[],S=new Me,T=null,b=new Ht;b.layers.enable(1),b.viewport=new pt;let E=new Ht;E.layers.enable(2),E.viewport=new pt;let D=[b,E],k=new $l;k.layers.enable(1),k.layers.enable(2);let G=null,q=null;function R(Y){let ne=y.indexOf(Y.inputSource);if(ne===-1)return;let he=v[ne];he!==void 0&&(he.update(Y.inputSource,Y.frame,c||a),he.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",U);for(let Y=0;Y<v.length;Y++){let ne=y[Y];ne!==null&&(y[Y]=null,v[Y].disconnect(ne))}G=null,q=null,e.setRenderTarget(m),p=null,d=null,u=null,i=null,x=null,ve.stop(),s.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),s.dispatchEvent({type:"sessionend"})}function U(Y){for(let ne=0;ne<Y.removed.length;ne++){let he=Y.removed[ne],L=y.indexOf(he);L>=0&&(y[L]=null,v[L].disconnect(he))}for(let ne=0;ne<Y.added.length;ne++){let he=Y.added[ne],L=y.indexOf(he);if(L===-1){for(let j=0;j<v.length;j++){if(j>=y.length){y.push(he),L=j;break}if(y[j]===null){y[j]=he,L=j;break}}if(L===-1)break}let P=v[L];P&&P.connect(he)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=v[Y];return ne===void 0&&(ne=new xr,v[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=v[Y];return ne===void 0&&(ne=new xr,v[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=v[Y];return ne===void 0&&(ne=new xr,v[Y]=ne),ne.getHandSpace()},this.setFramebufferScaleFactor=function(Y){r=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",B),i.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:i.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new gi(p.framebufferWidth,p.framebufferHeight,{format:ti,type:ns,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,he=null,L=null;g.depth&&(L=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?Gs:ss,he=g.stencil?is:Pi);let P={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(P),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new gi(d.textureWidth,d.textureHeight,{format:ti,type:ns,depthTexture:new Xa(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ve.setContext(i),ve.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let le=new C,Se=new C;function ge(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;k.near=E.near=b.near=Y.near,k.far=E.far=b.far=Y.far,G===k.near&&q===k.far||(i.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,q=k.far);let ne=Y.parent,he=k.cameras;ge(k,ne);for(let L=0;L<he.length;L++)ge(he[L],ne);he.length===2?(function(L,P,j){le.setFromMatrixPosition(P.matrixWorld),Se.setFromMatrixPosition(j.matrixWorld);let K=le.distanceTo(Se),O=P.projectionMatrix.elements,ie=j.projectionMatrix.elements,X=O[14]/(O[10]-1),W=O[14]/(O[10]+1),Z=(O[9]+1)/O[5],xe=(O[9]-1)/O[5],me=(O[8]-1)/O[0],A=(ie[8]+1)/ie[0],be=X*me,J=X*A,Q=K/(-me+A),_e=Q*-me;P.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(_e),L.translateZ(Q),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert();let Pe=X+Q,ce=W+Q,Ce=be-_e,Re=J+(K-_e),fe=Z*W/ce*Pe,Ee=xe*W/ce*Pe;L.projectionMatrix.makePerspective(Ce,Re,fe,Ee,Pe,ce),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()})(k,b,E):k.projectionMatrix.copy(b.projectionMatrix),(function(L,P,j){j===null?L.matrix.copy(P.matrixWorld):(L.matrix.copy(j.matrixWorld),L.matrix.invert(),L.matrix.multiply(P.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=2*Al*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)})(Y,k,ne)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)};let de=null,ve=new Hd;ve.setAnimationLoop((function(Y,ne){if(h=ne.getViewerPose(c||a),f=ne,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let L=!1;he.length!==k.cameras.length&&(k.cameras.length=0,L=!0);for(let P=0;P<he.length;P++){let j=he[P],K=null;if(p!==null)K=p.getViewport(j);else{let ie=u.getViewSubImage(d,j);K=ie.viewport,P===0&&(e.setRenderTargetTextures(x,ie.colorTexture,d.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(x))}let O=D[P];O===void 0&&(O=new Ht,O.layers.enable(P),O.viewport=new pt,D[P]=O),O.matrix.fromArray(j.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(j.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(K.x,K.y,K.width,K.height),P===0&&(k.matrix.copy(O.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),L===!0&&k.cameras.push(O)}}for(let he=0;he<v.length;he++){let L=y[he],P=v[he];L!==null&&P!==void 0&&P.update(L,ne,c||a)}de&&de(Y,ne),ne.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ne}),f=null})),this.setAnimationLoop=function(Y){de=Y},this.dispose=function(){}}};function Xm(n,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function s(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===Gt&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===Gt&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let a=e.get(r).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;let o=n._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*o,t(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,$d(n)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?s(i,r):r.isMeshToonMaterial?(s(i,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,r)):r.isMeshPhongMaterial?(s(i,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,r)):r.isMeshStandardMaterial?(s(i,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,r,l)):r.isMeshMatcapMaterial?(s(i,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,r)):r.isMeshDepthMaterial?s(i,r):r.isMeshDistanceMaterial?(s(i,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?s(i,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,r)):r.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function jm(n,e,t,s){let i={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let x=f[m];if(typeof g=="number"||typeof g=="boolean"){if(x!==g)return f[m]=g,!0}else if(x.equals(g)===!1)return x.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(i[d.id]),delete i[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;s.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let x=m.uniforms,v=0,y=16;for(let T=0,b=x.length;T<b;T++){let E=Array.isArray(x[T])?x[T]:[x[T]];for(let D=0,k=E.length;D<k;D++){let G=E[D],q=Array.isArray(G.value)?G.value:[G.value];for(let R=0,B=q.length;R<B;R++){let U=c(q[R]),le=v%y;le!==0&&y-le<U.boundary&&(v+=y-le),G.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=U.storage}}}let S=v%y;S>0&&(v+=y-S),m.__size=v,m.__cache={}})(u),p=(function(m){let x=(function(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=x;let v=n.createBuffer(),y=m.__size,S=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;s.updateUBOMapping(u,f);let g=e.render.frame;r[u.id]!==g&&((function(m){let x=i[m.id],v=m.uniforms,y=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,T=v.length;S<T;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let E=0,D=b.length;E<D;E++){let k=b[E];if(l(k,S,E,y)===!0){let G=k.__offset,q=Array.isArray(k.value)?k.value:[k.value],R=0;for(let B=0;B<q.length;B++){let U=q[B],le=c(U);typeof U=="number"||typeof U=="boolean"?(k.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,G+R,k.__data)):U.isMatrix3?(k.__data[0]=U.elements[0],k.__data[1]=U.elements[1],k.__data[2]=U.elements[2],k.__data[3]=0,k.__data[4]=U.elements[3],k.__data[5]=U.elements[4],k.__data[6]=U.elements[5],k.__data[7]=0,k.__data[8]=U.elements[6],k.__data[9]=U.elements[7],k.__data[10]=U.elements[8],k.__data[11]=0):(U.toArray(k.__data,R),R+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),r[u.id]=g)},dispose:function(){for(let u in i)n.deleteBuffer(i[u]);a=[],i={},r={}}}}var Ar=class{constructor(e={}){let{canvas:t=np(),context:s=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=s!==null?s.getContextAttributes().alpha:a;let p=new Uint32Array(4),f=new Int32Array(4),g=null,m=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this._useLegacyLights=!1,this.toneMapping=Di,this.toneMappingExposure=1;let y=this,S=!1,T=0,b=0,E=null,D=-1,k=null,G=new pt,q=new pt,R=null,B=new Ve(0),U=0,le=t.width,Se=t.height,ge=1,de=null,ve=null,Y=new pt(0,0,le,Se),ne=new pt(0,0,le,Se),he=!1,L=new js,P=!1,j=!1,K=null,O=new Ze,ie=new Me,X=new C,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Z(){return E===null?ge:1}let xe,me,A,be,J,Q,_e,Pe,ce,Ce,Re,fe,Ee,$e,ot,Ne,Ke,Ge,Kn,Dn,Yt,Rt,st,wt,se=s;function Un(w,F){for(let $=0;$<w.length;$++){let pe=w[$],ae=t.getContext(pe,F);if(ae!==null)return ae}return null}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",dn,!1),t.addEventListener("webglcontextrestored",bn,!1),t.addEventListener("webglcontextcreationerror",wi,!1),se===null){let F=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&F.shift(),se=Un(F,w),se===null)throw Un(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&se instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),se.getShaderPrecisionFormat===void 0&&(se.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function hn(){xe=new Rp(se),me=new Sp(se,xe,e),xe.init(me),Rt=new Vm(se,xe,me),A=new Hm(se,xe,me),be=new Pp(se),J=new Dm,Q=new Gm(se,xe,A,J,me,Rt,be),_e=new Ep(y),Pe=new Ap(y),ce=new bp(se,me),st=new Mp(se,xe,ce,me),Ce=new Cp(se,ce,be,st),Re=new Np(se,Ce,ce,be),Kn=new Up(se,me,Q),Ne=new Tp(J),fe=new Im(y,_e,Pe,xe,me,st,Ne),Ee=new Xm(y,J),$e=new Nm,ot=new Bm(xe,me),Ge=new _p(y,_e,Pe,A,Re,d,l),Ke=new $m(y,Re,me),wt=new jm(se,be,me,A),Dn=new wp(se,xe,be,me),Yt=new Lp(se,xe,be,me),be.programs=fe.programs,y.capabilities=me,y.extensions=xe,y.properties=J,y.renderLists=$e,y.shadowMap=Ke,y.state=A,y.info=be}hn();let ut=new Hl(y,se);function dn(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function bn(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let w=be.autoReset,F=Ke.enabled,$=Ke.autoUpdate,pe=Ke.needsUpdate,ae=Ke.type;hn(),be.autoReset=w,Ke.enabled=F,Ke.autoUpdate=$,Ke.needsUpdate=pe,Ke.type=ae}function wi(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nn(w){let F=w.target;F.removeEventListener("dispose",Nn),(function($){(function(pe){let ae=J.get(pe).programs;ae!==void 0&&(ae.forEach((function(Ae){fe.releaseProgram(Ae)})),pe.isShaderMaterial&&fe.releaseShaderCache(pe))})($),J.remove($)})(F)}function _n(w,F,$){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=Gt,w.needsUpdate=!0,z(w,F,$),w.side=Ni,w.needsUpdate=!0,z(w,F,$),w.side=2):z(w,F,$)}this.xr=ut,this.getContext=function(){return se},this.getContextAttributes=function(){return se.getContextAttributes()},this.forceContextLoss=function(){let w=xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w!==void 0&&(ge=w,this.setSize(le,Se,!1))},this.getSize=function(w){return w.set(le,Se)},this.setSize=function(w,F,$=!0){ut.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(le=w,Se=F,t.width=Math.floor(w*ge),t.height=Math.floor(F*ge),$===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F))},this.getDrawingBufferSize=function(w){return w.set(le*ge,Se*ge).floor()},this.setDrawingBufferSize=function(w,F,$){le=w,Se=F,ge=$,t.width=Math.floor(w*$),t.height=Math.floor(F*$),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(Y)},this.setViewport=function(w,F,$,pe){w.isVector4?Y.set(w.x,w.y,w.z,w.w):Y.set(w,F,$,pe),A.viewport(G.copy(Y).multiplyScalar(ge).floor())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,F,$,pe){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,F,$,pe),A.scissor(q.copy(ne).multiplyScalar(ge).floor())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){A.setScissorTest(he=w)},this.setOpaqueSort=function(w){de=w},this.setTransparentSort=function(w){ve=w},this.getClearColor=function(w){return w.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(w=!0,F=!0,$=!0){let pe=0;if(w){let ae=!1;if(E!==null){let Ae=E.texture.format;ae=Ae===kd||Ae===Nd||Ae===Ud}if(ae){let Ae=E.texture.type,_=Ae===ns||Ae===Pi||Ae===wc||Ae===is||Ae===Id||Ae===Dd,N=Ge.getClearColor(),V=Ge.getClearAlpha(),te=N.r,ye=N.g,we=N.b;_?(p[0]=te,p[1]=ye,p[2]=we,p[3]=V,se.clearBufferuiv(se.COLOR,0,p)):(f[0]=te,f[1]=ye,f[2]=we,f[3]=V,se.clearBufferiv(se.COLOR,0,f))}else pe|=se.COLOR_BUFFER_BIT}F&&(pe|=se.DEPTH_BUFFER_BIT),$&&(pe|=se.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",dn,!1),t.removeEventListener("webglcontextrestored",bn,!1),t.removeEventListener("webglcontextcreationerror",wi,!1),$e.dispose(),ot.dispose(),J.dispose(),_e.dispose(),Pe.dispose(),Re.dispose(),st.dispose(),wt.dispose(),fe.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",kn),ut.removeEventListener("sessionend",Si),K&&(K.dispose(),K=null),On.stop()},this.renderBufferDirect=function(w,F,$,pe,ae,Ae){F===null&&(F=W);let _=ae.isMesh&&ae.matrixWorld.determinant()<0,N=(function(rt,Ct,mt,Xe,Qe){Ct.isScene!==!0&&(Ct=W),Q.resetTextureUnits();let Ti=Ct.fog,Be=Xe.isMeshStandardMaterial?Ct.environment:null,Vi=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:fi,oi=(Xe.isMeshStandardMaterial?Pe:_e).get(Xe.envMap||Be),cr=Xe.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Uo=!!mt.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),$u=!!mt.morphAttributes.position,Hu=!!mt.morphAttributes.normal,Gu=!!mt.morphAttributes.color,Qc=Di;Xe.toneMapped&&(E!==null&&E.isXRRenderTarget!==!0||(Qc=y.toneMapping));let eh=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Vu=eh!==void 0?eh.length:0,it=J.get(Xe),Wu=m.state.lights;if(P===!0&&(j===!0||rt!==k)){let Mn=rt===k&&Xe.id===D;Ne.setState(Xe,rt,Mn)}let Fn=!1;Xe.version===it.__version?it.needsLights&&it.lightsStateVersion!==Wu.state.version||it.outputColorSpace!==Vi||Qe.isBatchedMesh&&it.batching===!1?Fn=!0:Qe.isBatchedMesh||it.batching!==!0?Qe.isInstancedMesh&&it.instancing===!1?Fn=!0:Qe.isInstancedMesh||it.instancing!==!0?Qe.isSkinnedMesh&&it.skinning===!1?Fn=!0:Qe.isSkinnedMesh||it.skinning!==!0?Qe.isInstancedMesh&&it.instancingColor===!0&&Qe.instanceColor===null||Qe.isInstancedMesh&&it.instancingColor===!1&&Qe.instanceColor!==null||it.envMap!==oi||Xe.fog===!0&&it.fog!==Ti?Fn=!0:it.numClippingPlanes===void 0||it.numClippingPlanes===Ne.numPlanes&&it.numIntersection===Ne.numIntersection?(it.vertexAlphas!==cr||it.vertexTangents!==Uo||it.morphTargets!==$u||it.morphNormals!==Hu||it.morphColors!==Gu||it.toneMapping!==Qc||me.isWebGL2===!0&&it.morphTargetsCount!==Vu)&&(Fn=!0):Fn=!0:Fn=!0:Fn=!0:Fn=!0:(Fn=!0,it.__version=Xe.version);let Wi=it.currentProgram;Fn===!0&&(Wi=z(Xe,Ct,Qe));let th=!1,hr=!1,No=!1,Ft=Wi.getUniforms(),Xi=it.uniforms;if(A.useProgram(Wi.program)&&(th=!0,hr=!0,No=!0),Xe.id!==D&&(D=Xe.id,hr=!0),th||k!==rt){Ft.setValue(se,"projectionMatrix",rt.projectionMatrix),Ft.setValue(se,"viewMatrix",rt.matrixWorldInverse);let Mn=Ft.map.cameraPosition;Mn!==void 0&&Mn.setValue(se,X.setFromMatrixPosition(rt.matrixWorld)),me.logarithmicDepthBuffer&&Ft.setValue(se,"logDepthBufFC",2/(Math.log(rt.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&Ft.setValue(se,"isOrthographic",rt.isOrthographicCamera===!0),k!==rt&&(k=rt,hr=!0,No=!0)}if(Qe.isSkinnedMesh){Ft.setOptional(se,Qe,"bindMatrix"),Ft.setOptional(se,Qe,"bindMatrixInverse");let Mn=Qe.skeleton;Mn&&(me.floatVertexTextures?(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ft.setValue(se,"boneTexture",Mn.boneTexture,Q)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Qe.isBatchedMesh&&(Ft.setOptional(se,Qe,"batchingTexture"),Ft.setValue(se,"batchingTexture",Qe._matricesTexture,Q));let ko=mt.morphAttributes;(ko.position!==void 0||ko.normal!==void 0||ko.color!==void 0&&me.isWebGL2===!0)&&Kn.update(Qe,mt,Wi),(hr||it.receiveShadow!==Qe.receiveShadow)&&(it.receiveShadow=Qe.receiveShadow,Ft.setValue(se,"receiveShadow",Qe.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(Xi.envMap.value=oi,Xi.flipEnvMap.value=oi.isCubeTexture&&oi.isRenderTargetTexture===!1?-1:1),hr&&(Ft.setValue(se,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&(Bn=No,(Qn=Xi).ambientLightColor.needsUpdate=Bn,Qn.lightProbe.needsUpdate=Bn,Qn.directionalLights.needsUpdate=Bn,Qn.directionalLightShadows.needsUpdate=Bn,Qn.pointLights.needsUpdate=Bn,Qn.pointLightShadows.needsUpdate=Bn,Qn.spotLights.needsUpdate=Bn,Qn.spotLightShadows.needsUpdate=Bn,Qn.rectAreaLights.needsUpdate=Bn,Qn.hemisphereLights.needsUpdate=Bn),Ti&&Xe.fog===!0&&Ee.refreshFogUniforms(Xi,Ti),Ee.refreshMaterialUniforms(Xi,Xe,ge,Se,K),Bs.upload(se,ee(it),Xi,Q));var Qn,Bn;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&(Bs.upload(se,ee(it),Xi,Q),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&Ft.setValue(se,"center",Qe.center),Ft.setValue(se,"modelViewMatrix",Qe.modelViewMatrix),Ft.setValue(se,"normalMatrix",Qe.normalMatrix),Ft.setValue(se,"modelMatrix",Qe.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let Mn=Xe.uniformsGroups;for(let Oo=0,Xu=Mn.length;Oo<Xu;Oo++)if(me.isWebGL2){let nh=Mn[Oo];wt.update(nh,Wi),wt.bind(nh,Wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wi})(w,F,$,pe,ae);A.setMaterial(pe,_);let V=$.index,te=1;if(pe.wireframe===!0){if(V=Ce.getWireframeAttribute($),V===void 0)return;te=2}let ye=$.drawRange,we=$.attributes.position,De=ye.start*te,ke=(ye.start+ye.count)*te;Ae!==null&&(De=Math.max(De,Ae.start*te),ke=Math.min(ke,(Ae.start+Ae.count)*te)),V!==null?(De=Math.max(De,0),ke=Math.min(ke,V.count)):we!=null&&(De=Math.max(De,0),ke=Math.min(ke,we.count));let qe=ke-De;if(qe<0||qe===1/0)return;let Oe;st.setup(ae,pe,N,$,V);let Fe=Dn;if(V!==null&&(Oe=ce.get(V),Fe=Yt,Fe.setIndex(Oe)),ae.isMesh)pe.wireframe===!0?(A.setLineWidth(pe.wireframeLinewidth*Z()),Fe.setMode(se.LINES)):Fe.setMode(se.TRIANGLES);else if(ae.isLine){let rt=pe.linewidth;rt===void 0&&(rt=1),A.setLineWidth(rt*Z()),ae.isLineSegments?Fe.setMode(se.LINES):ae.isLineLoop?Fe.setMode(se.LINE_LOOP):Fe.setMode(se.LINE_STRIP)}else ae.isPoints?Fe.setMode(se.POINTS):ae.isSprite&&Fe.setMode(se.TRIANGLES);if(ae.isBatchedMesh)Fe.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)Fe.renderInstances(De,qe,ae.count);else if($.isInstancedBufferGeometry){let rt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ct=Math.min($.instanceCount,rt);Fe.renderInstances(De,qe,Ct)}else Fe.render(De,qe)},this.compile=function(w,F,$=null){$===null&&($=w),m=ot.get($),m.init(),v.push(m),$.traverseVisible((function(ae){ae.isLight&&ae.layers.test(F.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))})),w!==$&&w.traverseVisible((function(ae){ae.isLight&&ae.layers.test(F.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))})),m.setupLights(y._useLegacyLights);let pe=new Set;return w.traverse((function(ae){let Ae=ae.material;if(Ae)if(Array.isArray(Ae))for(let _=0;_<Ae.length;_++){let N=Ae[_];_n(N,$,ae),pe.add(N)}else _n(Ae,$,ae),pe.add(Ae)})),v.pop(),m=null,pe},this.compileAsync=function(w,F,$=null){let pe=this.compile(w,F,$);return new Promise((ae=>{function Ae(){pe.forEach((function(_){J.get(_).currentProgram.isReady()&&pe.delete(_)})),pe.size!==0?setTimeout(Ae,10):ae(w)}xe.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)}))};let Gi=null;function kn(){On.stop()}function Si(){On.start()}let On=new Hd;function rn(w,F,$,pe){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||L.intersectsSprite(w)){pe&&X.setFromMatrixPosition(w.matrixWorld).applyMatrix4(O);let Ae=Re.update(w),_=w.material;_.visible&&g.push(w,Ae,_,$,X.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||L.intersectsObject(w))){let Ae=Re.update(w),_=w.material;if(pe&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),X.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),X.copy(Ae.boundingSphere.center)),X.applyMatrix4(w.matrixWorld).applyMatrix4(O)),Array.isArray(_)){let N=Ae.groups;for(let V=0,te=N.length;V<te;V++){let ye=N[V],we=_[ye.materialIndex];we&&we.visible&&g.push(w,Ae,we,$,X.z,ye)}}else _.visible&&g.push(w,Ae,_,$,X.z,null)}}let ae=w.children;for(let Ae=0,_=ae.length;Ae<_;Ae++)rn(ae[Ae],F,$,pe)}function zn(w,F,$,pe){let ae=w.opaque,Ae=w.transmissive,_=w.transparent;m.setupLightsView($),P===!0&&Ne.setGlobalState(y.clippingPlanes,$),Ae.length>0&&(function(N,V,te,ye){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;let De=me.isWebGL2;K===null&&(K=new gi(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")?Sr:ns,minFilter:Pa,samples:De?4:0})),y.getDrawingBufferSize(ie),De?K.setSize(ie.x,ie.y):K.setSize(Rl(ie.x),Rl(ie.y));let ke=y.getRenderTarget();y.setRenderTarget(K),y.getClearColor(B),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear();let qe=y.toneMapping;y.toneMapping=Di,ai(N,te,ye),Q.updateMultisampleRenderTarget(K),Q.updateRenderTargetMipmap(K);let Oe=!1;for(let Fe=0,rt=V.length;Fe<rt;Fe++){let Ct=V[Fe],mt=Ct.object,Xe=Ct.geometry,Qe=Ct.material,Ti=Ct.group;if(Qe.side===2&&mt.layers.test(ye.layers)){let Be=Qe.side;Qe.side=Gt,Qe.needsUpdate=!0,M(mt,te,ye,Xe,Qe,Ti),Qe.side=Be,Qe.needsUpdate=!0,Oe=!0}}Oe===!0&&(Q.updateMultisampleRenderTarget(K),Q.updateRenderTargetMipmap(K)),y.setRenderTarget(ke),y.setClearColor(B,U),y.toneMapping=qe})(ae,Ae,F,$),pe&&A.viewport(G.copy(pe)),ae.length>0&&ai(ae,F,$),Ae.length>0&&ai(Ae,F,$),_.length>0&&ai(_,F,$),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function ai(w,F,$){let pe=F.isScene===!0?F.overrideMaterial:null;for(let ae=0,Ae=w.length;ae<Ae;ae++){let _=w[ae],N=_.object,V=_.geometry,te=pe===null?_.material:pe,ye=_.group;N.layers.test($.layers)&&M(N,F,$,V,te,ye)}}function M(w,F,$,pe,ae,Ae){w.onBeforeRender(y,F,$,pe,ae,Ae),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ae.onBeforeRender(y,F,$,pe,w,Ae),ae.transparent===!0&&ae.side===2&&ae.forceSinglePass===!1?(ae.side=Gt,ae.needsUpdate=!0,y.renderBufferDirect($,F,pe,ae,w,Ae),ae.side=Ni,ae.needsUpdate=!0,y.renderBufferDirect($,F,pe,ae,w,Ae),ae.side=2):y.renderBufferDirect($,F,pe,ae,w,Ae),w.onAfterRender(y,F,$,pe,ae,Ae)}function z(w,F,$){F.isScene!==!0&&(F=W);let pe=J.get(w),ae=m.state.lights,Ae=m.state.shadowsArray,_=ae.state.version,N=fe.getParameters(w,ae.state,Ae,F,$),V=fe.getProgramCacheKey(N),te=pe.programs;pe.environment=w.isMeshStandardMaterial?F.environment:null,pe.fog=F.fog,pe.envMap=(w.isMeshStandardMaterial?Pe:_e).get(w.envMap||pe.environment),te===void 0&&(w.addEventListener("dispose",Nn),te=new Map,pe.programs=te);let ye=te.get(V);if(ye!==void 0){if(pe.currentProgram===ye&&pe.lightsStateVersion===_)return oe(w,N),ye}else N.uniforms=fe.getUniforms(w),w.onBuild($,N,y),w.onBeforeCompile(N,y),ye=fe.acquireProgram(N,V),te.set(V,ye),pe.uniforms=N.uniforms;let we=pe.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(we.clippingPlanes=Ne.uniform),oe(w,N),pe.needsLights=(function(De){return De.isMeshLambertMaterial||De.isMeshToonMaterial||De.isMeshPhongMaterial||De.isMeshStandardMaterial||De.isShadowMaterial||De.isShaderMaterial&&De.lights===!0})(w),pe.lightsStateVersion=_,pe.needsLights&&(we.ambientLightColor.value=ae.state.ambient,we.lightProbe.value=ae.state.probe,we.directionalLights.value=ae.state.directional,we.directionalLightShadows.value=ae.state.directionalShadow,we.spotLights.value=ae.state.spot,we.spotLightShadows.value=ae.state.spotShadow,we.rectAreaLights.value=ae.state.rectArea,we.ltc_1.value=ae.state.rectAreaLTC1,we.ltc_2.value=ae.state.rectAreaLTC2,we.pointLights.value=ae.state.point,we.pointLightShadows.value=ae.state.pointShadow,we.hemisphereLights.value=ae.state.hemi,we.directionalShadowMap.value=ae.state.directionalShadowMap,we.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,we.spotShadowMap.value=ae.state.spotShadowMap,we.spotLightMatrix.value=ae.state.spotLightMatrix,we.spotLightMap.value=ae.state.spotLightMap,we.pointShadowMap.value=ae.state.pointShadowMap,we.pointShadowMatrix.value=ae.state.pointShadowMatrix),pe.currentProgram=ye,pe.uniformsList=null,ye}function ee(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Bs.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function oe(w,F){let $=J.get(w);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}On.setAnimationLoop((function(w){Gi&&Gi(w)})),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(w){Gi=w,ut.setAnimationLoop(w),w===null?On.stop():On.start()},ut.addEventListener("sessionstart",kn),ut.addEventListener("sessionend",Si),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(F),F=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,F,E),m=ot.get(w,v.length),m.init(),v.push(m),O.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),L.setFromProjectionMatrix(O),j=this.localClippingEnabled,P=Ne.init(this.clippingPlanes,j),g=$e.get(w,x.length),g.init(),x.push(g),rn(w,F,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(de,ve),this.info.render.frame++,P===!0&&Ne.beginShadows();let $=m.state.shadowsArray;if(Ke.render($,w,F),P===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ge.render(g,w),m.setupLights(y._useLegacyLights),F.isArrayCamera){let pe=F.cameras;for(let ae=0,Ae=pe.length;ae<Ae;ae++){let _=pe[ae];zn(g,w,_,_.viewport)}}else zn(g,w,F);E!==null&&(Q.updateMultisampleRenderTarget(E),Q.updateRenderTargetMipmap(E)),w.isScene===!0&&w.onAfterRender(y,w,F),st.resetDefaultState(),D=-1,k=null,v.pop(),m=v.length>0?v[v.length-1]:null,x.pop(),g=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(w,F,$){J.get(w.texture).__webglTexture=F,J.get(w.depthTexture).__webglTexture=$;let pe=J.get(w);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=$===void 0,pe.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,F){let $=J.get(w);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,$=0){E=w,T=F,b=$;let pe=!0,ae=null,Ae=!1,_=!1;if(w){let N=J.get(w);N.__useDefaultFramebuffer!==void 0?(A.bindFramebuffer(se.FRAMEBUFFER,null),pe=!1):N.__webglFramebuffer===void 0?Q.setupRenderTarget(w):N.__hasExternalTextures&&Q.rebindTextures(w,J.get(w.texture).__webglTexture,J.get(w.depthTexture).__webglTexture);let V=w.texture;(V.isData3DTexture||V.isDataArrayTexture||V.isCompressedArrayTexture)&&(_=!0);let te=J.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(ae=Array.isArray(te[F])?te[F][$]:te[F],Ae=!0):ae=me.isWebGL2&&w.samples>0&&Q.useMultisampledRTT(w)===!1?J.get(w).__webglMultisampledFramebuffer:Array.isArray(te)?te[$]:te,G.copy(w.viewport),q.copy(w.scissor),R=w.scissorTest}else G.copy(Y).multiplyScalar(ge).floor(),q.copy(ne).multiplyScalar(ge).floor(),R=he;if(A.bindFramebuffer(se.FRAMEBUFFER,ae)&&me.drawBuffers&&pe&&A.drawBuffers(w,ae),A.viewport(G),A.scissor(q),A.setScissorTest(R),Ae){let N=J.get(w.texture);se.framebufferTexture2D(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_CUBE_MAP_POSITIVE_X+F,N.__webglTexture,$)}else if(_){let N=J.get(w.texture),V=F||0;se.framebufferTextureLayer(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,N.__webglTexture,$||0,V)}D=-1},this.readRenderTargetPixels=function(w,F,$,pe,ae,Ae,_){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let N=J.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_!==void 0&&(N=N[_]),N){A.bindFramebuffer(se.FRAMEBUFFER,N);try{let V=w.texture,te=V.format,ye=V.type;if(te!==ti&&Rt.convert(te)!==se.getParameter(se.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let we=ye===Sr&&(xe.has("EXT_color_buffer_half_float")||me.isWebGL2&&xe.has("EXT_color_buffer_float"));if(!(ye===ns||Rt.convert(ye)===se.getParameter(se.IMPLEMENTATION_COLOR_READ_TYPE)||ye===Ii&&(me.isWebGL2||xe.has("OES_texture_float")||xe.has("WEBGL_color_buffer_float"))||we))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");F>=0&&F<=w.width-pe&&$>=0&&$<=w.height-ae&&se.readPixels(F,$,pe,ae,Rt.convert(te),Rt.convert(ye),Ae)}finally{let V=E!==null?J.get(E).__webglFramebuffer:null;A.bindFramebuffer(se.FRAMEBUFFER,V)}}},this.copyFramebufferToTexture=function(w,F,$=0){let pe=Math.pow(2,-$),ae=Math.floor(F.image.width*pe),Ae=Math.floor(F.image.height*pe);Q.setTexture2D(F,0),se.copyTexSubImage2D(se.TEXTURE_2D,$,0,0,w.x,w.y,ae,Ae),A.unbindTexture()},this.copyTextureToTexture=function(w,F,$,pe=0){let ae=F.image.width,Ae=F.image.height,_=Rt.convert($.format),N=Rt.convert($.type);Q.setTexture2D($,0),se.pixelStorei(se.UNPACK_FLIP_Y_WEBGL,$.flipY),se.pixelStorei(se.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),se.pixelStorei(se.UNPACK_ALIGNMENT,$.unpackAlignment),F.isDataTexture?se.texSubImage2D(se.TEXTURE_2D,pe,w.x,w.y,ae,Ae,_,N,F.image.data):F.isCompressedTexture?se.compressedTexSubImage2D(se.TEXTURE_2D,pe,w.x,w.y,F.mipmaps[0].width,F.mipmaps[0].height,_,F.mipmaps[0].data):se.texSubImage2D(se.TEXTURE_2D,pe,w.x,w.y,_,N,F.image),pe===0&&$.generateMipmaps&&se.generateMipmap(se.TEXTURE_2D),A.unbindTexture()},this.copyTextureToTexture3D=function(w,F,$,pe,ae=0){if(y.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Ae=w.max.x-w.min.x+1,_=w.max.y-w.min.y+1,N=w.max.z-w.min.z+1,V=Rt.convert(pe.format),te=Rt.convert(pe.type),ye;if(pe.isData3DTexture)Q.setTexture3D(pe,0),ye=se.TEXTURE_3D;else{if(!pe.isDataArrayTexture&&!pe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Q.setTexture2DArray(pe,0),ye=se.TEXTURE_2D_ARRAY}se.pixelStorei(se.UNPACK_FLIP_Y_WEBGL,pe.flipY),se.pixelStorei(se.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),se.pixelStorei(se.UNPACK_ALIGNMENT,pe.unpackAlignment);let we=se.getParameter(se.UNPACK_ROW_LENGTH),De=se.getParameter(se.UNPACK_IMAGE_HEIGHT),ke=se.getParameter(se.UNPACK_SKIP_PIXELS),qe=se.getParameter(se.UNPACK_SKIP_ROWS),Oe=se.getParameter(se.UNPACK_SKIP_IMAGES),Fe=$.isCompressedTexture?$.mipmaps[ae]:$.image;se.pixelStorei(se.UNPACK_ROW_LENGTH,Fe.width),se.pixelStorei(se.UNPACK_IMAGE_HEIGHT,Fe.height),se.pixelStorei(se.UNPACK_SKIP_PIXELS,w.min.x),se.pixelStorei(se.UNPACK_SKIP_ROWS,w.min.y),se.pixelStorei(se.UNPACK_SKIP_IMAGES,w.min.z),$.isDataTexture||$.isData3DTexture?se.texSubImage3D(ye,ae,F.x,F.y,F.z,Ae,_,N,V,te,Fe.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),se.compressedTexSubImage3D(ye,ae,F.x,F.y,F.z,Ae,_,N,V,Fe.data)):se.texSubImage3D(ye,ae,F.x,F.y,F.z,Ae,_,N,V,te,Fe),se.pixelStorei(se.UNPACK_ROW_LENGTH,we),se.pixelStorei(se.UNPACK_IMAGE_HEIGHT,De),se.pixelStorei(se.UNPACK_SKIP_PIXELS,ke),se.pixelStorei(se.UNPACK_SKIP_ROWS,qe),se.pixelStorei(se.UNPACK_SKIP_IMAGES,Oe),ae===0&&pe.generateMipmaps&&se.generateMipmap(ye),A.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?Q.setTextureCube(w,0):w.isData3DTexture?Q.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Q.setTexture2DArray(w,0):Q.setTexture2D(w,0),A.unbindTexture()},this.resetState=function(){T=0,b=0,E=null,A.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Sc?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===ao?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===St?rs:zd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===rs?St:fi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Gl=class extends Ar{};Gl.prototype.isWebGL1Renderer=!0;var Rr=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var zf=new C;var Ff=new C,Bf=new C,$f=new C,Hf=new Me,Gf=new Me,Vf=new Ze,Wf=new C,Xf=new C,jf=new C,qf=new Me,Yf=new Me,Zf=new Me;var Jf=new C,Kf=new C;var Qf=new C,eg=new pt,tg=new pt,ng=new C,ig=new Ze,sg=new C,rg=new ii,ag=new Ze,og=new as;var lg=new Ze,cg=new Ze;var hg=new Ze,dg=new Ze;var ug=new ni,pg=new Ze,mg=new bt,fg=new ii;var Vl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let s=this.pool,i=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1});let r=s[this.index];i.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var gg=new Ze,vg=new Ze,yg=new Ze,xg=new Ze,bg=new js,_g=new ni,Mg=new ii,wg=new C,Sg=new Vl,Tg=new bt;var Eg=new C,Ag=new C,Rg=new Ze,Cg=new as,Lg=new ii;var Pg=new C,Ig=new C;var Dg=new Ze,Ug=new as,Ng=new ii,kg=new C;var ls=class extends Tn{constructor(e,t,s,i,r,a,o,l,c){super(e,t,s,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let s=this.getUtoTmapping(e);return this.getPoint(s,t)}getPoints(e=5){let t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return t}getSpacedPoints(e=5){let t=[];for(let s=0;s<=e;s++)t.push(this.getPointAt(s/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],s,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)s=this.getPoint(a/e),r+=s.distanceTo(i),t.push(r),i=s;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let s=this.getLengths(),i=0,r=s.length,a;a=t||e*s[r-1];let o,l=0,c=r-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=s[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,s[i]===a)return i/(r-1);let h=s[i];return(i+(a-h)/(s[i+1]-h))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Me:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let s=this.getUtoTmapping(e);return this.getTangent(s,t)}computeFrenetFrames(e,t){let s=new C,i=[],r=[],a=[],o=new C,l=new Ze;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,s.set(1,0,0)),u<=c&&(c=u,s.set(0,1,0)),d<=c&&s.set(0,0,1),o.crossVectors(i[0],s).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ot(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Ot(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends An{constructor(e=0,t=0,s=1,i=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=s,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let s=t||new Me,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=a?0:i),this.aClockwise!==!0||a||(r===i?r=-i:r-=i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return s.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wl=class extends Cr{constructor(e,t,s,i,r,a){super(e,t,s,s,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ec(){let n=0,e=0,t=0,s=0;function i(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,s=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(r){let a=r*r;return n+e*r+t*a+s*(a*r)}}}var wa=new C,ml=new Ec,fl=new Ec,gl=new Ec,Xl=class extends An{constructor(e=[],t=!1,s="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=s,this.tension=i}getPoint(e,t=new C){let s=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=i[(c-1)%r]:(wa.subVectors(i[0],i[1]).add(i[0]),o=wa);let u=i[c%r],d=i[(c+1)%r];if(this.closed||c+2<r?l=i[(c+2)%r]:(wa.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=wa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),ml.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),fl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),gl.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),fl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),gl.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return s.set(ml.calc(h),fl.calc(h),gl.calc(h)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yd(n,e,t,s,i){let r=.5*(s-e),a=.5*(i-t),o=n*n;return(2*t-2*s+r+a)*(n*o)+(-3*t+3*s-2*r-a)*o+r*n+t}function br(n,e,t,s){return(function(i,r){let a=1-i;return a*a*r})(n,e)+(function(i,r){return 2*(1-i)*i*r})(n,t)+(function(i,r){return i*i*r})(n,s)}function _r(n,e,t,s,i){return(function(r,a){let o=1-r;return o*o*o*a})(n,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(n,t)+(function(r,a){return 3*(1-r)*r*r*a})(n,s)+(function(r,a){return r*r*r*a})(n,i)}var ja=class extends An{constructor(e=new Me,t=new Me,s=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=s,this.v3=i}getPoint(e,t=new Me){let s=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return s.set(_r(e,i.x,r.x,a.x,o.x),_r(e,i.y,r.y,a.y,o.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends An{constructor(e=new C,t=new C,s=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=s,this.v3=i}getPoint(e,t=new C){let s=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return s.set(_r(e,i.x,r.x,a.x,o.x),_r(e,i.y,r.y,a.y,o.y),_r(e,i.z,r.z,a.z,o.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends An{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends An{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends An{constructor(e=new Me,t=new Me,s=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new Me){let s=t,i=this.v0,r=this.v1,a=this.v2;return s.set(br(e,i.x,r.x,a.x),br(e,i.y,r.y,a.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends An{constructor(e=new C,t=new C,s=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new C){let s=t,i=this.v0,r=this.v1,a=this.v2;return s.set(br(e,i.x,r.x,a.x),br(e,i.y,r.y,a.y),br(e,i.z,r.z,a.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let s=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return s.set(yd(o,l.x,c.x,h.x,u.x),yd(o,l.y,c.y,h.y,u.y)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:Xl,CubicBezierCurve:ja,CubicBezierCurve3:jl,EllipseCurve:Cr,LineCurve:qa,LineCurve3:ql,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Za,SplineCurve:Ja}),Yl=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[s](t,e))}return this}getPoint(e,t){let s=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=s){let a=i[r]-s,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let s=0,i=this.curves.length;s<i;s++)t+=this.curves[s].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],s;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];s&&s.equals(h)||(t.push(h),s=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,s=this.curves.length;t<s;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){let i=e.curves[t];this.curves.push(new Ka[i.type]().fromJSON(i))}return this}},cs=class extends Yl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,s=e.length;t<s;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let s=new qa(this.currentPoint.clone(),new Me(e,t));return this.curves.push(s),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,s,i){let r=new Ya(this.currentPoint.clone(),new Me(e,t),new Me(s,i));return this.curves.push(r),this.currentPoint.set(s,i),this}bezierCurveTo(e,t,s,i,r,a){let o=new ja(this.currentPoint.clone(),new Me(e,t),new Me(s,i),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),s=new Ja(t);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,s,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,s,i,r,a),this}absarc(e,t,s,i,r,a){return this.absellipse(e,t,s,s,i,r,a),this}ellipse(e,t,s,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,s,i,r,a,o,l),this}absellipse(e,t,s,i,r,a,o,l){let c=new Cr(e,t,s,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qa=class n extends ht{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,s=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:s,phiLength:i},t=Math.floor(t),i=Ot(i,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new Me,p=new C,f=new C,g=new C,m=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=1*x,p.y=-m,p.z=0*x,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=1*x,p.y=-m,p.z=0*x,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let v=0;v<=t;v++){let y=s+v*h*i,S=Math.sin(y),T=Math.cos(y);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*S,u.y=e[b].y,u.z=e[b].x*T,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);let E=l[3*b+0]*S,D=l[3*b+1],k=l[3*b+0]*T;c.push(E,D,k)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let S=y+v*e.length,T=S,b=S+e.length,E=S+e.length+1,D=S+1;r.push(T,b,D),r.push(E,D,b)}this.setIndex(r),this.setAttribute("position",new ze(a,3)),this.setAttribute("uv",new ze(o,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Zl=class n extends Qa{constructor(e=1,t=1,s=4,i=8){let r=new cs;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(s),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:s,radialSegments:i}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},zi=class n extends ht{constructor(e=1,t=32,s=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:s,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=s+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(o,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qn=class n extends ht{constructor(e=1,t=1,s=1,i=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,g=[],m=s/2,x=0;function v(y){let S=f,T=new Me,b=new C,E=0,D=y===!0?e:t,k=y===!0?1:-1;for(let q=1;q<=i;q++)u.push(0,m*k,0),d.push(0,k,0),p.push(.5,.5),f++;let G=f;for(let q=0;q<=i;q++){let R=q/i*l+o,B=Math.cos(R),U=Math.sin(R);b.x=D*U,b.y=m*k,b.z=D*B,u.push(b.x,b.y,b.z),d.push(0,k,0),T.x=.5*B+.5,T.y=.5*U*k+.5,p.push(T.x,T.y),f++}for(let q=0;q<i;q++){let R=S+q,B=G+q;y===!0?h.push(B,B+1,R):h.push(B+1,B,R),E+=3}c.addGroup(x,E,y===!0?1:2),x+=E}(function(){let y=new C,S=new C,T=0,b=(t-e)/s;for(let E=0;E<=r;E++){let D=[],k=E/r,G=k*(t-e)+e;for(let q=0;q<=i;q++){let R=q/i,B=R*l+o,U=Math.sin(B),le=Math.cos(B);S.x=G*U,S.y=-k*s+m,S.z=G*le,u.push(S.x,S.y,S.z),y.set(U,b,le).normalize(),d.push(y.x,y.y,y.z),p.push(R,1-k),D.push(f++)}g.push(D)}for(let E=0;E<i;E++)for(let D=0;D<r;D++){let k=g[D][E],G=g[D+1][E],q=g[D+1][E+1],R=g[D][E+1];h.push(k,G,R),h.push(G,q,R),T+=6}c.addGroup(x,T,0),x+=T})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lr=class n extends qn{constructor(e=1,t=1,s=32,i=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,s,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:s,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class n extends ht{constructor(e=[],t=[],s=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:s,detail:i};let r=[],a=[];function o(d,p,f,g){let m=g+1,x=[];for(let v=0;v<=m;v++){x[v]=[];let y=d.clone().lerp(f,v/m),S=p.clone().lerp(f,v/m),T=m-v;for(let b=0;b<=T;b++)x[v][b]=b===0&&v===m?y:y.clone().lerp(S,b/T)}for(let v=0;v<m;v++)for(let y=0;y<2*(m-v)-1;y++){let S=Math.floor(y/2);y%2==0?(l(x[v][S+1]),l(x[v+1][S]),l(x[v][S])):(l(x[v][S+1]),l(x[v+1][S+1]),l(x[v+1][S]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new C,f=new C,g=new C;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,d)})(i),(function(d){let p=new C;for(let f=0;f<r.length;f+=3)p.x=r[f+0],p.y=r[f+1],p.z=r[f+2],p.normalize().multiplyScalar(d),r[f+0]=p.x,r[f+1]=p.y,r[f+2]=p.z})(s),(function(){let d=new C;for(let f=0;f<r.length;f+=3){d.x=r[f+0],d.y=r[f+1],d.z=r[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new C,g=new C,m=new C,x=new C,v=new Me,y=new Me,S=new Me;for(let T=0,b=0;T<r.length;T+=9,b+=6){f.set(r[T+0],r[T+1],r[T+2]),g.set(r[T+3],r[T+4],r[T+5]),m.set(r[T+6],r[T+7],r[T+8]),v.set(a[b+0],a[b+1]),y.set(a[b+2],a[b+3]),S.set(a[b+4],a[b+5]),x.copy(f).add(g).add(m).divideScalar(3);let E=u(x);h(v,b+0,f,E),h(y,b+2,g,E),h(S,b+4,m,E)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],x=a[f+4],v=Math.max(g,m,x),y=Math.min(g,m,x);v>.9&&y<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),x<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Pr=class n extends hs{constructor(e=1,t=0){let s=(1+Math.sqrt(5))/2,i=1/s;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-s,0,-i,s,0,i,-s,0,i,s,-i,-s,0,-i,s,0,i,-s,0,i,s,0,-s,0,-i,s,0,-i,-s,0,i,s,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Sa=new C,Ta=new C,vl=new C,Ea=new ts,Jl=class extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(La*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:x}=Ea;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),Ea.getNormal(vl),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let y=(v+1)%3,S=u[v],T=u[y],b=Ea[h[v]],E=Ea[h[y]],D=`${S}_${T}`,k=`${T}_${S}`;k in d&&d[k]?(vl.dot(d[k].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(E.x,E.y,E.z)),d[k]=null):D in d||(d[D]={index0:c[v],index1:c[y],normal:vl.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];Sa.fromBufferAttribute(o,g),Ta.fromBufferAttribute(o,m),p.push(Sa.x,Sa.y,Sa.z),p.push(Ta.x,Ta.y,Ta.z)}this.setAttribute("position",new ze(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ds=class extends cs{constructor(e){super(e),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let s=0,i=this.holes.length;s<i;s++)t[s]=this.holes[s].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,s=this.holes.length;t<s;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){let i=e.holes[t];this.holes.push(new cs().fromJSON(i))}return this}},qm=function(n,e,t=2){let s=e&&e.length,i=s?e[0]*t:n.length,r=xd(n,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(s&&(r=(function(f,g,m,x){let v=[],y,S,T,b,E;for(y=0,S=g.length;y<S;y++)T=g[y]*x,b=y<S-1?g[y+1]*x:f.length,E=xd(f,T,b,x,!1),E===E.next&&(E.steiner=!0),v.push(nf(E));for(v.sort(Qm),y=0;y<v.length;y++)m=ef(v[y],m);return m})(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let f=t;f<i;f+=t)u=n[f],d=n[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ir(r,a,t,o,l,p,0),a};function xd(n,e,t,s,i){let r,a;if(i===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,s)>0)for(r=e;r<t;r+=s)a=bd(r,n[r],n[r+1],a);else for(r=t-s;r>=e;r-=s)a=bd(r,n[r],n[r+1],a);return a&&lo(a,a.next)&&(Ur(a),a=a.next),a}function us(n,e){if(!n)return n;e||(e=n);let t,s=n;do if(t=!1,s.steiner||!lo(s,s.next)&&xt(s.prev,s,s.next)!==0)s=s.next;else{if(Ur(s),s=e=s.prev,s===s.next)break;t=!0}while(t||s!==e);return e}function Ir(n,e,t,s,i,r,a){if(!n)return;!a&&r&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Kl(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,x,v,y,S,T,b,E,D=1;do{for(x=g,g=null,S=null,T=0;x;){for(T++,v=x,b=0,m=0;m<D&&(b++,v=v.nextZ,v);m++);for(E=D;b>0||E>0&&v;)b!==0&&(E===0||!v||x.z<=v.z)?(y=x,x=x.nextZ,b--):(y=v,v=v.nextZ,E--),S?S.nextZ=y:g=y,y.prevZ=S,S=y;x=v}S.nextZ=null,D*=2}while(T>1)})(f)})(n,s,i,r);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,r?Zm(n,s,i,r):Ym(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Ur(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?Ir(n=Jm(us(n),e,t),e,t,s,i,r,2):a===2&&Km(n,e,t,s,i,r):Ir(us(n),e,t,s,i,r,1);break}}function Ym(n){let e=n.prev,t=n,s=n.next;if(xt(e,t,s)>=0)return!1;let i=e.x,r=t.x,a=s.x,o=e.y,l=t.y,c=s.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,f=s.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&zs(i,o,r,l,a,c,f.x,f.y)&&xt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Zm(n,e,t,s){let i=n.prev,r=n,a=n.next;if(xt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,x=Kl(p,f,e,t,s),v=Kl(g,m,e,t,s),y=n.prevZ,S=n.nextZ;for(;y&&y.z>=x&&S&&S.z<=v;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&zs(o,h,l,u,c,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=g&&S.y>=f&&S.y<=m&&S!==i&&S!==a&&zs(o,h,l,u,c,d,S.x,S.y)&&xt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=x;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&zs(o,h,l,u,c,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=p&&S.x<=g&&S.y>=f&&S.y<=m&&S!==i&&S!==a&&zs(o,h,l,u,c,d,S.x,S.y)&&xt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Jm(n,e,t){let s=n;do{let i=s.prev,r=s.next.next;!lo(i,r)&&qd(i,s,s.next,r)&&Dr(i,r)&&Dr(r,i)&&(e.push(i.i/t|0),e.push(s.i/t|0),e.push(r.i/t|0),Ur(s),Ur(s.next),s=n=r),s=s.next}while(s!==n);return us(s)}function Km(n,e,t,s,i,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sf(a,o)){let l=Yd(a,o);return a=us(a,a.next),l=us(l,l.next),Ir(a,e,t,s,i,r,0),void Ir(l,e,t,s,i,r,0)}o=o.next}a=a.next}while(a!==n)}function Qm(n,e){return n.x-e.x}function ef(n,e){let t=(function(i,r){let a,o=r,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==r);if(!a)return null;let u=a,d=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&zs(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Dr(o,i)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&tf(a,o)))&&(a=o,g=f)),o=o.next;while(o!==u);return a})(n,e);if(!t)return e;let s=Yd(t,n);return us(s,s.next),us(t,t.next)}function tf(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function Kl(n,e,t,s,i){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*i|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-s)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function nf(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function zs(n,e,t,s,i,r,a,o){return(i-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(s-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(s-o)}function sf(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,s){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==s.i&&i.next.i!==s.i&&qd(i,i.next,t,s))return!0;i=i.next}while(i!==t);return!1})(n,e)&&(Dr(n,e)&&Dr(e,n)&&(function(t,s){let i=t,r=!1,a=(t.x+s.x)/2,o=(t.y+s.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||lo(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function lo(n,e){return n.x===e.x&&n.y===e.y}function qd(n,e,t,s){let i=Ra(xt(n,e,t)),r=Ra(xt(n,e,s)),a=Ra(xt(t,s,n)),o=Ra(xt(t,s,e));return i!==r&&a!==o||!(i!==0||!Aa(n,t,e))||!(r!==0||!Aa(n,s,e))||!(a!==0||!Aa(t,n,s))||!(o!==0||!Aa(t,e,s))}function Aa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ra(n){return n>0?1:n<0?-1:0}function Dr(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function Yd(n,e){let t=new Ql(n.i,n.x,n.y),s=new Ql(e.i,e.x,e.y),i=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=i,i.prev=t,s.next=t,t.prev=s,r.next=s,s.prev=r,s}function bd(n,e,t,s){let i=new Ql(n,e,t);return s?(i.next=s.next,i.prev=s,s.next.prev=i,s.next=i):(i.prev=i,i.next=i),i}function Ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ql(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ui=class n{static area(e){let t=e.length,s=0;for(let i=t-1,r=0;r<t;i=r++)s+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*s}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let s=[],i=[],r=[];_d(e),Md(s,e);let a=e.length;t.forEach(_d);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Md(s,t[l]);let o=qm(s,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _d(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Md(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ys=class n extends ht{constructor(e=new ds([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let s=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rf,y,S,T,b,E,D=!1;x&&(y=x.getSpacedPoints(h),D=!0,d=!1,S=x.computeFrenetFrames(h,!1),T=new C,b=new C,E=new C),d||(m=0,p=0,f=0,g=0);let k=o.extractPoints(c),G=k.shape,q=k.holes;if(!Ui.isClockWise(G)){G=G.reverse();for(let X=0,W=q.length;X<W;X++){let Z=q[X];Ui.isClockWise(Z)&&(q[X]=Z.reverse())}}let R=Ui.triangulateShape(G,q),B=G;for(let X=0,W=q.length;X<W;X++){let Z=q[X];G=G.concat(Z)}function U(X,W,Z){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(W,Z)}let le=G.length,Se=R.length;function ge(X,W,Z){let xe,me,A,be=X.x-W.x,J=X.y-W.y,Q=Z.x-X.x,_e=Z.y-X.y,Pe=be*be+J*J,ce=be*_e-J*Q;if(Math.abs(ce)>Number.EPSILON){let Ce=Math.sqrt(Pe),Re=Math.sqrt(Q*Q+_e*_e),fe=W.x-J/Ce,Ee=W.y+be/Ce,$e=((Z.x-_e/Re-fe)*_e-(Z.y+Q/Re-Ee)*Q)/(be*_e-J*Q);xe=fe+be*$e-X.x,me=Ee+J*$e-X.y;let ot=xe*xe+me*me;if(ot<=2)return new Me(xe,me);A=Math.sqrt(ot/2)}else{let Ce=!1;be>Number.EPSILON?Q>Number.EPSILON&&(Ce=!0):be<-Number.EPSILON?Q<-Number.EPSILON&&(Ce=!0):Math.sign(J)===Math.sign(_e)&&(Ce=!0),Ce?(xe=-J,me=be,A=Math.sqrt(Pe)):(xe=be,me=J,A=Math.sqrt(Pe/2))}return new Me(xe/A,me/A)}let de=[];for(let X=0,W=B.length,Z=W-1,xe=X+1;X<W;X++,Z++,xe++)Z===W&&(Z=0),xe===W&&(xe=0),de[X]=ge(B[X],B[Z],B[xe]);let ve=[],Y,ne=de.concat();for(let X=0,W=q.length;X<W;X++){let Z=q[X];Y=[];for(let xe=0,me=Z.length,A=me-1,be=xe+1;xe<me;xe++,A++,be++)A===me&&(A=0),be===me&&(be=0),Y[xe]=ge(Z[xe],Z[A],Z[be]);ve.push(Y),ne=ne.concat(Y)}for(let X=0;X<m;X++){let W=X/m,Z=p*Math.cos(W*Math.PI/2),xe=f*Math.sin(W*Math.PI/2)+g;for(let me=0,A=B.length;me<A;me++){let be=U(B[me],de[me],xe);P(be.x,be.y,-Z)}for(let me=0,A=q.length;me<A;me++){let be=q[me];Y=ve[me];for(let J=0,Q=be.length;J<Q;J++){let _e=U(be[J],Y[J],xe);P(_e.x,_e.y,-Z)}}}let he=f+g;for(let X=0;X<le;X++){let W=d?U(G[X],ne[X],he):G[X];D?(b.copy(S.normals[0]).multiplyScalar(W.x),T.copy(S.binormals[0]).multiplyScalar(W.y),E.copy(y[0]).add(b).add(T),P(E.x,E.y,E.z)):P(W.x,W.y,0)}for(let X=1;X<=h;X++)for(let W=0;W<le;W++){let Z=d?U(G[W],ne[W],he):G[W];D?(b.copy(S.normals[X]).multiplyScalar(Z.x),T.copy(S.binormals[X]).multiplyScalar(Z.y),E.copy(y[X]).add(b).add(T),P(E.x,E.y,E.z)):P(Z.x,Z.y,u/h*X)}for(let X=m-1;X>=0;X--){let W=X/m,Z=p*Math.cos(W*Math.PI/2),xe=f*Math.sin(W*Math.PI/2)+g;for(let me=0,A=B.length;me<A;me++){let be=U(B[me],de[me],xe);P(be.x,be.y,u+Z)}for(let me=0,A=q.length;me<A;me++){let be=q[me];Y=ve[me];for(let J=0,Q=be.length;J<Q;J++){let _e=U(be[J],Y[J],xe);D?P(_e.x,_e.y+y[h-1].y,y[h-1].x+Z):P(_e.x,_e.y,u+Z)}}}function L(X,W){let Z=X.length;for(;--Z>=0;){let xe=Z,me=Z-1;me<0&&(me=X.length-1);for(let A=0,be=h+2*m;A<be;A++){let J=le*A,Q=le*(A+1);K(W+xe+J,W+me+J,W+me+Q,W+xe+Q)}}}function P(X,W,Z){l.push(X),l.push(W),l.push(Z)}function j(X,W,Z){O(X),O(W),O(Z);let xe=i.length/3,me=v.generateTopUV(s,i,xe-3,xe-2,xe-1);ie(me[0]),ie(me[1]),ie(me[2])}function K(X,W,Z,xe){O(X),O(W),O(xe),O(W),O(Z),O(xe);let me=i.length/3,A=v.generateSideWallUV(s,i,me-6,me-3,me-2,me-1);ie(A[0]),ie(A[1]),ie(A[3]),ie(A[1]),ie(A[2]),ie(A[3])}function O(X){i.push(l[3*X+0]),i.push(l[3*X+1]),i.push(l[3*X+2])}function ie(X){r.push(X.x),r.push(X.y)}(function(){let X=i.length/3;if(d){let W=0,Z=le*W;for(let xe=0;xe<Se;xe++){let me=R[xe];j(me[2]+Z,me[1]+Z,me[0]+Z)}W=h+2*m,Z=le*W;for(let xe=0;xe<Se;xe++){let me=R[xe];j(me[0]+Z,me[1]+Z,me[2]+Z)}}else{for(let W=0;W<Se;W++){let Z=R[W];j(Z[2],Z[1],Z[0])}for(let W=0;W<Se;W++){let Z=R[W];j(Z[0]+le*h,Z[1]+le*h,Z[2]+le*h)}}s.addGroup(X,i.length/3-X,0)})(),(function(){let X=i.length/3,W=0;L(B,W),W+=B.length;for(let Z=0,xe=q.length;Z<xe;Z++){let me=q[Z];L(me,W),W+=me.length}s.addGroup(X,i.length/3-X,1)})()}this.setAttribute("position",new ze(i,3)),this.setAttribute("uv",new ze(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,s,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},s),s.extrudePath!==void 0&&(i.options.extrudePath=s.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let s=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];s.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ka[i.type]().fromJSON(i)),new n(s,e.options)}},rf={generateTopUV:function(n,e,t,s,i){let r=e[3*t],a=e[3*t+1],o=e[3*s],l=e[3*s+1],c=e[3*i],h=e[3*i+1];return[new Me(r,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(n,e,t,s,i,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*s],h=e[3*s+1],u=e[3*s+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],g=e[3*r],m=e[3*r+1],x=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-u),new Me(d,1-f),new Me(g,1-x)]:[new Me(o,1-l),new Me(h,1-u),new Me(p,1-f),new Me(m,1-x)]}},Nr=class n extends hs{constructor(e=1,t=0){let s=(1+Math.sqrt(5))/2;super([-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ec=class n extends hs{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},tc=class n extends ht{constructor(e=.5,t=1,s=32,i=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:i,thetaStart:r,thetaLength:a},s=Math.max(3,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new C,f=new Me;for(let g=0;g<=i;g++){for(let m=0;m<=s;m++){let x=r+m/s*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<i;g++){let m=g*(s+1);for(let x=0;x<s;x++){let v=x+m,y=v,S=v+s+1,T=v+s+2,b=v+1;o.push(y,S,b),o.push(S,T,b)}}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},nc=class n extends ht{constructor(e=new ds([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let s=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Ui.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,x=f.length;m<x;m++){let v=f[m];Ui.isClockWise(v)===!0&&(f[m]=v.reverse())}let g=Ui.triangulateShape(p,f);for(let m=0,x=f.length;m<x;m++){let v=f[m];p=p.concat(v)}for(let m=0,x=p.length;m<x;m++){let v=p[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,x=g.length;m<x;m++){let v=g[m],y=v[0]+u,S=v[1]+u,T=v[2]+u;s.push(y,S,T),l+=3}}this.setIndex(s),this.setAttribute("position",new ze(i,3)),this.setAttribute("normal",new ze(r,3)),this.setAttribute("uv",new ze(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,s){if(s.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];s.shapes.push(a.uuid)}else s.shapes.push(t.uuid);return s})(this.parameters.shapes,e)}static fromJSON(e,t){let s=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];s.push(a)}return new n(s,e.curveSegments)}},ps=class n extends ht{constructor(e=1,t=32,s=16,i=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],f=[],g=[],m=[];for(let x=0;x<=s;x++){let v=[],y=x/s,S=0;x===0&&a===0?S=.5/t:x===s&&l===Math.PI&&(S=-.5/t);for(let T=0;T<=t;T++){let b=T/t;u.x=-e*Math.cos(i+b*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(i+b*r)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(b+S,1-y),v.push(c++)}h.push(v)}for(let x=0;x<s;x++)for(let v=0;v<t;v++){let y=h[x][v+1],S=h[x][v],T=h[x+1][v],b=h[x+1][v+1];(x!==0||a>0)&&p.push(y,S,b),(x!==s-1||l<Math.PI)&&p.push(S,T,b)}this.setIndex(p),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(g,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ic=class n extends hs{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},sc=class n extends ht{constructor(e=1,t=.4,s=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:s,tubularSegments:i,arc:r},s=Math.floor(s),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=s;p++)for(let f=0;f<=i;f++){let g=f/i*r,m=p/s*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/s)}for(let p=1;p<=s;p++)for(let f=1;f<=i;f++){let g=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,x=(i+1)*(p-1)+f,v=(i+1)*p+f;a.push(g,m,v),a.push(m,x,v)}this.setIndex(a),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},rc=class n extends ht{constructor(e=1,t=.4,s=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:s,radialSegments:i,p:r,q:a},s=Math.floor(s),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new C,d=new C,p=new C,f=new C,g=new C,m=new C,x=new C;for(let y=0;y<=s;++y){let S=y/s*r*Math.PI*2;v(S,r,a,e,p),v(S+.01,r,a,e,f),m.subVectors(f,p),x.addVectors(f,p),g.crossVectors(m,x),x.crossVectors(g,m),g.normalize(),x.normalize();for(let T=0;T<=i;++T){let b=T/i*Math.PI*2,E=-t*Math.cos(b),D=t*Math.sin(b);u.x=p.x+(E*x.x+D*g.x),u.y=p.y+(E*x.y+D*g.y),u.z=p.z+(E*x.z+D*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/s),h.push(T/i)}}for(let y=1;y<=s;y++)for(let S=1;S<=i;S++){let T=(i+1)*(y-1)+(S-1),b=(i+1)*y+(S-1),E=(i+1)*y+S,D=(i+1)*(y-1)+S;o.push(T,b,D),o.push(b,E,D)}function v(y,S,T,b,E){let D=Math.cos(y),k=Math.sin(y),G=T/S*y,q=Math.cos(G);E.x=b*(2+q)*.5*D,E.y=b*(2+q)*k*.5,E.z=b*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ac=class n extends ht{constructor(e=new Za(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,s=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:s,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new Me,h=new C,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let x=a.normals[m],v=a.binormals[m];for(let y=0;y<=i;y++){let S=y/i*Math.PI*2,T=Math.sin(S),b=-Math.cos(S);l.x=b*x.x+T*v.x,l.y=b*x.y+T*v.y,l.z=b*x.z+T*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+s*l.x,o.y=h.y+s*l.y,o.z=h.z+s*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let x=0;x<=i;x++)c.x=m/t,c.y=x/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let x=1;x<=i;x++){let v=(i+1)*(m-1)+(x-1),y=(i+1)*m+(x-1),S=(i+1)*m+x,T=(i+1)*(m-1)+x;f.push(v,y,T),f.push(y,S,T)}})()})(),this.setIndex(f),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},oc=class extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],s=new Set,i=new C,r=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),x=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,x),wd(i,r,s)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),wd(i,r,s)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new ze(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function wd(n,e,t){let s=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(s)!==!0&&t.has(i)!==!0&&(t.add(s),t.add(i),!0)}var Og=Object.freeze({__proto__:null,BoxGeometry:fn,CapsuleGeometry:Zl,CircleGeometry:zi,ConeGeometry:Lr,CylinderGeometry:qn,DodecahedronGeometry:Pr,EdgesGeometry:Jl,ExtrudeGeometry:Ys,IcosahedronGeometry:Nr,LatheGeometry:Qa,OctahedronGeometry:ec,PlaneGeometry:Oi,PolyhedronGeometry:hs,RingGeometry:tc,ShapeGeometry:nc,SphereGeometry:ps,TetrahedronGeometry:ic,TorusGeometry:sc,TorusKnotGeometry:rc,TubeGeometry:ac,WireframeGeometry:oc});var ms=class extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ca(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function af(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zs=class{constructor(e,t,s,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(s),this.sampleValues=t,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,s=this._cachedIndex,i=t[s],r=t[s-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=s+2;;){if(i===void 0){if(e<r)break i;return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===o)break;if(r=i,i=t[++s],e<i)break e}a=t.length;break n}if(e>=r)break t;{let o=t[1];e<o&&(s=2,r=o);for(let l=s-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===l)break;if(i=r,r=t[--s-1],e>=r)break e}a=s,s=0}}for(;s<a;){let o=s+a>>>1;e<t[o]?a=o:s=o+1}if(i=t[s],r=t[s-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,r,i)}return this.interpolate_(s,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,s=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=s[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends Zs{constructor(e,t,s,i){super(e,t,s,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,s){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=e,o=2*t-s;break;case Ph:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=s}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=e,l=2*s-t;break;case Ph:a=1,l=s+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(s-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-s),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,s,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(s-t)/(i-t),g=f*f,m=g*f,x=-d*m+2*d*g-d*f,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*g+.5*f,S=p*m-p*g;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+v*a[c+T]+y*a[l+T]+S*a[u+T];return r}},cc=class extends Zs{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(s-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},hc=class extends Zs{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,s,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(s,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,s;if(t.toJSON!==this.toJSON)s=t.toJSON(e);else{s={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(s.interpolation=i)}return s.type=e.ValueTypeName,s}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(s);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]*=e}return this}trim(e,t){let s=this.times,i=s.length,r=0,a=i-1;for(;r!==i&&s[r]<e;)++r;for(;a!==-1&&s[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=s.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let s=this.times,i=this.values,r=s.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=s[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&af(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),s=this.getValueSize(),i=this.getInterpolation()===Vo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*s,u=h-s,d=h+s;for(let p=0;p!==s;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*s,u=a*s;for(let d=0;d!==s;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*s,l=a*s,c=0;c!==s;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*s)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),s=new this.constructor(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array,Xn.prototype.ValueBufferType=Float32Array,Xn.prototype.DefaultInterpolation=Da;var Qi=class extends Xn{};Qi.prototype.ValueTypeName="bool",Qi.prototype.ValueBufferType=Array,Qi.prototype.DefaultInterpolation=Ia,Qi.prototype.InterpolantFactoryMethodLinear=void 0,Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Xn{};dc.prototype.ValueTypeName="color";var uc=class extends Xn{};uc.prototype.ValueTypeName="number";var pc=class extends Zs{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(s-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mr=class extends Xn{InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion",Mr.prototype.DefaultInterpolation=Da,Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Xn{};es.prototype.ValueTypeName="string",es.prototype.ValueBufferType=Array,es.prototype.DefaultInterpolation=Ia,es.prototype.InterpolantFactoryMethodLinear=void 0,es.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Xn{};mc.prototype.ValueTypeName="vector";var fc=class{constructor(e,t,s){let i=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},of=new fc,gc=class{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let s=this;return new Promise((function(i,r){s.load(e,i,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},eo=class extends kr{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yl=new Ze,Sd=new C,Td=new C,to=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,s=this.matrix;Sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sd),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ed=new Ze,vr=new C,xl=new C,vc=class extends to{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let s=this.camera,i=this.matrix,r=e.distance||s.far;r!==s.far&&(s.far=r,s.updateProjectionMatrix()),vr.setFromMatrixPosition(e.matrixWorld),s.position.copy(vr),xl.copy(s.position),xl.add(this._cubeDirections[t]),s.up.copy(this._cubeUps[t]),s.lookAt(xl),s.updateMatrixWorld(),i.makeTranslation(-vr.x,-vr.y,-vr.z),Ed.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ed)}},no=class extends kr{constructor(e,t,s=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=i,this.shadow=new vc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yc=class extends to{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new yc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zg=new Ze,Fg=new Ze,Bg=new Ze;var $g=new C,Hg=new mn,Gg=new C,Vg=new C;var Wg=new C,Xg=new mn,jg=new C,qg=new C;var Ac="\\[\\]\\.:\\/",lf=new RegExp("["+Ac+"]","g"),bl="[^"+Ac+"]",cf="[^"+Ac.replace("\\.","")+"]",hf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",bl)+/(WCOD+)?/.source.replace("WCOD",cf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bl)+"$"),df=["material","materials","bones","map"],vt=class n{constructor(e,t,s){this.path=t,this.parsedPath=s||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,s){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,s):new n(e,t,s)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(e){let t=hf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let s={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=s.nodeName&&s.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=s.nodeName.substring(i+1);df.indexOf(r)!==-1&&(s.nodeName=s.nodeName.substring(0,i),s.objectName=r)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let s=e.skeleton.getBoneByName(t);if(s!==void 0)return s}if(e.children){let s=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=s(o.children);if(l)return l}return null},i=s(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let s=this.resolvedProperty;for(let i=0,r=s.length;i!==r;++i)e[t++]=s[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let s=this.resolvedProperty;for(let i=0,r=s.length;i!==r;++i)s[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,r=s.length;i!==r;++i)s[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,r=s.length;i!==r;++i)s[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,s=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(s){let c=t.objectIndex;switch(s){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[s]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[s]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=class{constructor(n,e,t){let s=t||vt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,s)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,s=this._bindings[t];s!==void 0&&s.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let s=this._targetGroup.nCachedObjects_,i=t.length;s!==i;++s)t[s].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray],vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yg=new Float32Array(1);var so=class{constructor(e,t,s=0,i=1/0){this.ray=new as(e,t),this.near=s,this.far=i,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,s=[]){return xc(e,this,s,t),s.sort(Ad),s}intersectObjects(e,t=!0,s=[]){for(let i=0,r=e.length;i<r;i++)xc(e[i],this,s,t);return s.sort(Ad),s}};function Ad(n,e){return n.distance-e.distance}function xc(n,e,t,s){if(n.layers.test(e.layers)&&n.raycast(e,t),s===!0){let i=n.children;for(let r=0,a=i.length;r<a;r++)xc(i[r],e,t,!0)}}var Zg=new Me;var Jg=new C,Kg=new C;var Qg=new C;var e0=new C,t0=new Ze,n0=new Ze;var i0=new C,s0=new Ve,r0=new Ve;var a0=new C,o0=new C,l0=new C;var c0=new C,h0=new Er;var d0=new ni;var u0=new C;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Or=new C;function Rn(n,e,t,s,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Or.copy(e),Or[s]=0,Or.normalize();let c=.5*a/(a+o),h=1-Or.angleTo(n)/l;return Math.sign(Or[t])===1?h*c:o/(a+o)+c+c*(1-h)}var zr=class extends fn{constructor(e=1,t=1,s=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,s/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new C,l=new C,c=new C(e,t,s).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,f=new C,g=.5/i;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:f.set(1,0,0),d[x+0]=Rn(f,l,"z","y",r,s),d[x+1]=1-Rn(f,l,"y","z",r,t);break;case 1:f.set(-1,0,0),d[x+0]=1-Rn(f,l,"z","y",r,s),d[x+1]=1-Rn(f,l,"y","z",r,t);break;case 2:f.set(0,1,0),d[x+0]=1-Rn(f,l,"x","z",r,e),d[x+1]=Rn(f,l,"z","x",r,s);break;case 3:f.set(0,-1,0),d[x+0]=1-Rn(f,l,"x","z",r,e),d[x+1]=1-Rn(f,l,"z","x",r,s);break;case 4:f.set(0,0,1),d[x+0]=1-Rn(f,l,"x","y",r,e),d[x+1]=1-Rn(f,l,"y","x",r,t);break;case 5:f.set(0,0,-1),d[x+0]=Rn(f,l,"x","y",r,e),d[x+1]=1-Rn(f,l,"y","x",r,t);break}}};function Jd(n,e=!1){let t=n[0].index!==null,s=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ht,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Zd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][d]);let f=Zd(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function Zd(n){let e,t,s,i=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=h.normalized),s!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<n.length;++c)a.set(n[c].array,o),o+=n[c].array.length;let l=new Vt(a,t,s);return i!==void 0&&(l.gpuType=i),l}var po=7,_t=()=>(po=po*16807%2147483647,po/2147483647),Br=n=>{po=n},Ie=(n,e)=>n+(e-n)*_t();function on(n,e){let t=document.createElement("canvas");t.width=t.height=n;let s=t.getContext("2d");e(s,n);let i=new ls(t);return i.wrapS=i.wrapT=wr,i.anisotropy=8,i.colorSpace=St,i}var Qs=(n,e,t,s,i,r)=>{for(let a=0;a<t;a++){let o=Ie(i,r)|0;n.fillStyle=`rgba(${o},${o},${o},${s})`,n.fillRect(Ie(0,e),Ie(0,e),Ie(1,3),Ie(1,3))}};function co(n,e,t,s,i,r,a,o){for(let l=0;l<o;l++){if(n.strokeStyle=`rgba(40,22,8,${Ie(a*.3,a)})`,n.lineWidth=Ie(.5,1.6),n.beginPath(),r){let c=e+Ie(0,s);n.moveTo(c,t),n.bezierCurveTo(c+Ie(-3,3),t+i*.3,c+Ie(-3,3),t+i*.6,c,t+i)}else{let c=t+Ie(0,i);n.moveTo(e,c),n.bezierCurveTo(e+s*.3,c+Ie(-3,3),e+s*.6,c+Ie(-3,3),e+s,c)}n.stroke()}}var er=null,Kd={oak:2.4,wood:1.2,clad:1.6,brick:1.8,grass:5,concrete:3,plaster:3,tile:1.2,fabric:.5,deck:2.4,roof:2,gravel:2,paving:2.4};function vi(){if(er)return er;Br(7);let n={oak:on(1024,(i,r)=>{let o=r/12;for(let l=0;l<12;l++){let c=-Ie(0,r*.5),h=c;for(;c<r;){let u=Ie(r*.45,r*.8),d=Ie(56,68),p=Ie(28,34);for(let f of[0,r,-r])i.fillStyle=`hsl(${p} 38% ${d}%)`,i.fillRect(c+f,l*o,u,o);co(i,Math.max(0,c),l*o,Math.min(u,r),o,!1,.13,16),i.fillStyle="rgba(50,28,10,.55)",i.fillRect(c,l*o,1.6,o),c+=u}i.fillStyle="rgba(50,28,10,.5)",i.fillRect(0,l*o,r,1.6)}}),deck:on(1024,(i,r)=>{let o=r/17;for(let l=0;l<17;l++){let c=Ie(.2,.8)*r;for(let[h,u]of[[0,c],[c,r]])i.fillStyle=`hsl(${Ie(26,32)} ${Ie(16,24)}% ${Ie(56,68)}%)`,i.fillRect(h,l*o,u-h,o),co(i,h,l*o,u-h,o,!1,.16,12),i.fillStyle="rgba(20,12,6,.8)",i.fillRect(h,l*o,3,o);i.fillStyle="rgba(20,12,6,.85)",i.fillRect(0,l*o,r,5)}}),wood:on(512,(i,r)=>{i.fillStyle="#efe9e2",i.fillRect(0,0,r,r),co(i,0,0,r,r,!0,.22,190)}),clad:on(1024,(i,r)=>{let o=r/14;for(let l=0;l<14;l++){let c=Ie(78,97);i.fillStyle=`hsl(30 14% ${c}%)`,i.fillRect(l*o,0,o,r),co(i,l*o,0,o,r,!0,.28,22),i.fillStyle="rgba(18,10,5,.9)",i.fillRect(l*o,0,5,r),i.fillStyle="rgba(255,255,255,.18)",i.fillRect(l*o+5,0,2,r)}}),brick:on(1024,(i,r)=>{i.fillStyle="#b9aea2",i.fillRect(0,0,r,r);let a=24,o=8,l=r/a,c=r/o;for(let h=0;h<a;h++)for(let u=-1;u<=o;u++){let d=u*c+(h%2?c/2:0);i.fillStyle=`hsl(${Ie(10,20)} ${Ie(30,46)}% ${Ie(38,54)}%)`,u===-1&&(i.fillStyle="hsl(14 38% 46%)"),!(u===o&&h%2===0)&&(h%2&&u===o-1&&(i.fillStyle="hsl(14 38% 46%)"),i.fillRect(d+3,h*l+3,c-6,l-6))}Qs(i,r,9e3,.09,0,255)}),grass:on(1024,(i,r)=>{i.fillStyle="#7c8656",i.fillRect(0,0,r,r);for(let a=0;a<90;a++){let o=Ie(0,r),l=Ie(0,r),c=Ie(60,190),h=i.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,`hsla(${Ie(62,88)} 24% ${Ie(36,50)}% / .3)`),h.addColorStop(1,"transparent"),i.fillStyle=h,i.fillRect(0,0,r,r)}for(let a=0;a<3e4;a++){i.strokeStyle=`hsla(${Ie(60,90)} ${Ie(18,34)}% ${Ie(30,58)}% / .55)`,i.lineWidth=Ie(.8,1.8);let o=Ie(0,r),l=Ie(0,r);i.beginPath(),i.moveTo(o,l),i.lineTo(o+Ie(-5,5),l-Ie(4,12)),i.stroke()}}),concrete:on(512,(i,r)=>{i.fillStyle="#e6e5e2",i.fillRect(0,0,r,r),Qs(i,r,9e3,.06,60,255)}),plaster:on(512,(i,r)=>{i.fillStyle="#f7f6f3",i.fillRect(0,0,r,r),Qs(i,r,7e3,.03,120,255)}),tile:on(512,(i,r)=>{i.fillStyle="#b8bab8",i.fillRect(0,0,r,r);for(let a=0;a<2;a++)for(let o=0;o<2;o++){let l=Ie(88,94);i.fillStyle=`hsl(60 5% ${l}%)`,i.fillRect(a*r/2+2,o*r/2+2,r/2-4,r/2-4)}Qs(i,r,3500,.05,90,255)}),fabric:on(512,(i,r)=>{i.fillStyle="#eeeeee",i.fillRect(0,0,r,r);for(let a=0;a<r;a+=4)for(let o=0;o<r;o+=4){let l=Ie(224,250)|0;i.fillStyle=`rgb(${l},${l},${l})`,i.fillRect(o,a,(o+a)%8?3:4,(o+a)%8?4:3)}}),roof:on(512,(i,r)=>{i.fillStyle="#dcdfe1",i.fillRect(0,0,r,r),Qs(i,r,3e3,.05,60,255);for(let a=0;a<4;a++)i.fillStyle="rgba(20,24,28,.55)",i.fillRect(a*r/4,0,5,r),i.fillStyle="rgba(255,255,255,.5)",i.fillRect(a*r/4+5,0,5,r)}),gravel:on(512,(i,r)=>{i.fillStyle="#b4b0a8",i.fillRect(0,0,r,r);for(let a=0;a<7e3;a++){let o=Ie(48,82);i.fillStyle=`hsl(35 7% ${o}%)`,i.beginPath(),i.ellipse(Ie(0,r),Ie(0,r),Ie(2,5),Ie(2,4),Ie(0,3),0,7),i.fill()}}),paving:on(512,(i,r)=>{i.fillStyle="#8f8d88",i.fillRect(0,0,r,r);for(let a=0;a<4;a++)for(let o=-1;o<3;o++){let l=Ie(72,82);i.fillStyle=`hsl(40 6% ${l}%)`,i.fillRect(o*r/2+(a%2?r/4:0)+3,a*r/4+3,r/2-6,r/4-6)}Qs(i,r,6e3,.08,40,255)})},e=(i,r)=>{let a=[];for(let h=0;h<(r?230:84);h++)a.push([Ie(.08,.92),Ie(.08,.92),r?Ie(-.6,.6):Ie(0,6.3),i+Ie(-9,9),Ie(22,38),Ie(27,50),Ie(14,26)]);let o=h=>on(256,(u,d)=>{u.fillStyle=h?`hsl(${i} 28% 34%)`:"#000",u.fillRect(0,0,d,d);for(let[p,f,g,m,x,v,y]of a){let S=p*d,T=f*d;Math.hypot(S-d/2,T-d/2)>d*.42||(u.save(),u.translate(S,T),u.rotate(r?g+(S<d/2?.9:-.9):g),u.fillStyle=h?`hsl(${m} ${x}% ${v}%)`:"#fff",u.beginPath(),r?u.ellipse(0,0,2.4,y,0,0,7):(u.moveTo(0,-19),u.quadraticCurveTo(15,-3,0,21),u.quadraticCurveTo(-15,-3,0,-19)),u.fill(),u.restore())}}),l=o(!1);l.colorSpace=Sn;let c=new ms({map:o(!0),alphaMap:l,alphaTest:.45,side:_c,roughness:1,vertexColors:!0});return c.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",Ye.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},c},t=i=>{let r=i.env??1;delete i.env;let a=new ms({vertexColors:!0,roughness:.85,metalness:0,...i});return a.userData.env=r,a},s=(i,r={})=>t({map:n[i],bumpMap:n[i],bumpScale:.6,...r});er={paint:t({roughness:.7}),gloss:t({roughness:.22,env:1.5}),metal:t({roughness:.35,metalness:.85,env:1.6}),fabric:s("fabric",{roughness:1,bumpScale:.9}),oak:s("oak",{roughness:.5,bumpScale:.4}),wood:s("wood",{roughness:.6,bumpScale:.4}),clad:s("clad",{bumpScale:1.6}),brick:s("brick",{bumpScale:1.6,roughness:.95}),grass:s("grass",{roughness:1,bumpScale:1.8,env:.7}),concrete:s("concrete"),plaster:s("plaster",{roughness:.95,bumpScale:.2}),tile:s("tile",{roughness:.32,bumpScale:.4}),deck:s("deck",{roughness:.8}),roof:s("roof",{roughness:.5,metalness:.25,bumpScale:1.4}),gravel:s("gravel",{roughness:1,bumpScale:1.6}),paving:s("paving",{roughness:.95,bumpScale:1.2}),soil:t({roughness:1,env:.5}),glass:new ms({color:13624296,roughness:.04,metalness:.2,transparent:!0,opacity:.2,depthWrite:!1,vertexColors:!1}),water:t({roughness:.06,metalness:.15,env:2.2}),lamp:new ms({color:16773592,emissive:16761466,emissiveIntensity:0,roughness:.6}),leaf:e(84),pine:e(118,!0),cap:new En({color:2764852,vertexColors:!1}),ao:new En({color:1709072,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),caster:new En({colorWrite:!1,depthWrite:!1})},er.glass.userData.env=3;for(let i of["lamp","leaf","pine"])er[i].userData.env=.6;return er}var ho=new Ve,fs=new C,uo=new C,E0=new Ze,Qd=new mn,uf=new C(0,1,0),Wt=class{constructor(){this.m={},this.foot=[],this.lights=[]}geo(e,t,s=16777215){e.index&&(e=e.toNonIndexed());let i=e.attributes.position.count,r=new Float32Array(i*3);ho.set(s);for(let a=0;a<i;a++)r[a*3]=ho.r,r[a*3+1]=ho.g,r[a*3+2]=ho.b;if(e.setAttribute("color",new Vt(r,3)),Kd[t]){let a=e.attributes.position,o=e.attributes.normal,l=e.attributes.uv,c=1/Kd[t];for(let h=0;h<i;h++){uo.fromBufferAttribute(o,h),fs.fromBufferAttribute(a,h);let u=Math.abs(uo.x),d=Math.abs(uo.y),p=Math.abs(uo.z);d>=u&&d>=p?l.setXY(h,fs.x*c,fs.z*c):u>p?l.setXY(h,fs.z*c,fs.y*c):l.setXY(h,fs.x*c,fs.y*c)}}return(this.m[t]??=[]).push(e),this}box(e,t,s,i,r,a,o,l,c=0){let h=t-e,u=i-s,d=a-r;if(h<.001||u<.001||d<.001)return;let p=c?new zr(h,u,d,2,Math.min(c,h/2.01,u/2.01,d/2.01)):new fn(h,u,d);p.translate((e+t)/2,(s+i)/2,(r+a)/2),this.geo(p,o,l)}build(e={}){let t=new kt,s=vi();for(let i in this.m){let r=Jd(this.m[i]),a=new bt(r,s[i]);a.castShadow=!!e.cast&&i!=="glass"&&i!=="lamp"&&i!=="water",a.receiveShadow=e.receive!==!1&&i!=="glass",i==="glass"&&(a.renderOrder=3),t.add(a)}return t}at(e,t,s=0,i=0){let r=this;Qd.setFromAxisAngle(uf,s);let a=new Ze().compose(new C(e,i,t),Qd.clone(),new C(1,1,1)),o={b(l,c,h,u,d,p,f="paint",g=16777215,m=.02){let x=m?new zr(l,c,h,2,Math.min(m,l/2.01,c/2.01,h/2.01)):new fn(l,c,h);return x.translate(u,d+c/2,p),x.applyMatrix4(a),r.geo(x,f,g),o},c(l,c,h,u,d,p,f="paint",g=16777215,m=20){let x=new qn(l,c,h,m);return x.translate(u,d+h/2,p),x.applyMatrix4(a),r.geo(x,f,g),o},s(l,c,h,u,d="paint",p=16777215,f=1){let g=new ps(l,18,12);return g.scale(1,f,1),g.translate(c,h,u),g.applyMatrix4(a),r.geo(g,d,p),o},foot(l,c,h=0,u=0){let d=Math.abs(Math.sin(s))>.7,p=new C(h,0,u).applyMatrix4(a);return r.foot.push([p.x-(d?c:l)/2,p.x+(d?c:l)/2,p.z-(d?l:c)/2,p.z+(d?l:c)/2]),o},light(l,c,h){let u=new C(l,c,h).applyMatrix4(a);return r.lights.push(u),o}};return o}},ue={sofa(n,e,t,s,i=9280146,r=2.2,a=.95){let o=n.at(e,t,s).foot(r,a);o.b(r,.2,a-.06,0,.12,0,"fabric",i,.05);let l=r>1.9?3:r>1.3?2:1,c=(r-.4)/l;for(let h=0;h<l;h++)o.b(c-.02,.17,a-.3,-r/2+.2+c*(h+.5),.31,.09,"fabric",i,.06),o.b(c-.03,.42,.2,-r/2+.2+c*(h+.5),.44,-a/2+.29,"fabric",i,.08);o.b(r,.62,.18,0,.14,-a/2+.12,"fabric",i,.07);for(let h of[-1,1]){o.b(.2,.46,a-.04,h*(r/2-.1),.12,.01,"fabric",i,.07);for(let u of[-1,1])o.c(.02,.015,.12,h*(r/2-.15),0,u*(a/2-.13),"metal",2829099,8)}r>1.9&&(o.b(.44,.4,.14,-r/2+.42,.47,.02,"fabric",13198655,.07),o.b(.4,.38,.13,r/2-.42,.47,.02,"fabric",15328472,.07))},arm(n,e,t,s,i=11888447){let r=n.at(e,t,s).foot(.8,.8);r.b(.74,.18,.7,0,.24,.02,"fabric",i,.08).b(.74,.5,.17,0,.36,-.28,"fabric",i,.08).b(.12,.3,.68,-.33,.28,0,"fabric",i,.05).b(.12,.3,.68,.33,.28,0,"fabric",i,.05);for(let a of[-1,1])for(let o of[-1,1])r.c(.018,.012,.25,a*.3,0,o*.28,"wood",9067060,8)},coffee(n,e,t,s=0){n.at(e,t,s).foot(1.1,.6).c(.4,.4,.045,-.16,.33,0,"wood",12158293,32).c(.05,.16,.33,-.16,0,0,"wood",10120001).c(.26,.26,.04,.36,.24,.12,"gloss",2502700,28).c(.03,.1,.24,.36,0,.12,"gloss",2502700).b(.26,.03,.19,-.22,.375,.05,"paint",14275266,.005).b(.22,.03,.16,-.21,.405,.05,"paint",4151915,.005).c(.045,.035,.09,-.02,.375,-.15,"gloss",15196888,16)},rug(n,e,t,s,i,r=14209476,a=10130564){let o=n.at(e,t);o.b(s,.036,i,0,0,0,"fabric",r,.004),o.b(s-.3,.004,.05,0,.035,i/2-.17,"fabric",a,0).b(s-.3,.004,.05,0,.035,-i/2+.17,"fabric",a,0)},tv(n,e,t,s){n.at(e,t,s).foot(1.9,.42).b(1.9,.4,.4,0,.12,0,"wood",11106381,.012).b(1.86,.012,.01,0,.31,.205,"paint",3811351,0).b(.1,.12,.3,-.8,0,0,"metal",2236962,0).b(.1,.12,.3,.8,0,0,"metal",2236962,0).b(1.35,.78,.04,0,.62,-.06,"gloss",856082,.01).b(.3,.1,.16,0,.52,-.05,"metal",2236962,0)},table(n,e,t,s=0,i=6,r=2,a=3354667){let o=n.at(e,t,s).foot(r,1);o.b(r,.045,.95,0,.71,0,"wood",12026703,.015);for(let c of[-1,1])for(let h of[-1,1])o.b(.06,.71,.06,c*(r/2-.12),0,h*.38,"wood",11039555,.01);o.c(.13,.08,.09,0,.755,0,"gloss",14605266,24).s(.05,.03,.86,0,"paint",13062191).s(.05,-.05,.86,.03,"paint",14263361);let l=i>4?3:2;for(let c=0;c<l;c++)for(let h of[-1,1])ue.chair(n,e+Math.cos(s)*(-r/2+(c+.5)*r/l)+Math.sin(s)*h*.62,t-Math.sin(s)*(-r/2+(c+.5)*r/l)+Math.cos(s)*h*.62,s+(h>0?Math.PI:0),a)},chair(n,e,t,s,i=3354667){let r=n.at(e,t,s);r.b(.44,.04,.42,0,.44,0,"wood",i,.02).b(.42,.26,.03,0,.6,-.2,"wood",i,.014);for(let a of[-1,1])r.b(.032,.44,.032,a*.19,0,.17,"wood",i,0).b(.032,.86,.032,a*.19,0,-.2,"wood",i,0)},counter(n,e,t,s,i,r={}){let a=n.at(e,t,s).foot(i,.62),o=r.c??3753535;a.b(i,.08,.54,0,0,-.03,"paint",1842974,0).b(i,.78,.6,0,.08,0,"paint",o,.006).b(i+.02,.04,.64,0,.86,.01,"gloss",15855593,.006);let l=Math.max(1,Math.round(i/.6));for(let c=1;c<l;c++)a.b(.008,.76,.01,-i/2+c*i/l,.09,.3,"paint",1777950,0);if(a.b(i-.06,.014,.012,0,.79,.305,"metal",12162650,0),r.sink!=null&&a.b(.55,.012,.4,r.sink,.893,.02,"metal",9410715,.004).b(.48,.01,.33,r.sink,.898,.02,"paint",3883846,0).c(.014,.014,.28,r.sink,.9,-.2,"metal",12162650,10).b(.022,.022,.2,r.sink,1.17,-.11,"metal",12162650,.008),r.hob!=null){a.b(.6,.012,.5,r.hob,.9,0,"gloss",1053204,.004);for(let c of[-1,1])for(let h of[-1,1])a.c(.08,.08,.004,r.hob+c*.14,.912,h*.11,"paint",3817282,20);a.b(.56,.5,.01,r.hob,.22,.3,"gloss",1184790,.004)}},fridge(n,e,t,s,i=13225422){n.at(e,t,s).foot(.75,.7).b(.75,1.95,.68,0,.02,0,"metal",i,.015).b(.006,1.9,.01,0,.04,.342,"paint",2369578,0).b(.02,.5,.03,-.05,.9,.36,"metal",5593435,.006).b(.02,.5,.03,.05,.9,.36,"metal",5593435,.006)},stool(n,e,t){let s=n.at(e,t);s.c(.17,.17,.04,0,.62,0,"wood",12026703,24);for(let i=0;i<4;i++){let r=i*1.571+.78;s.c(.013,.013,.62,Math.cos(r)*.13,0,Math.sin(r)*.13,"metal",2369578,8)}},bed(n,e,t,s,i=1.8,r=8359836,a=10252103){let o=n.at(e,t,s).foot(i+.1,2.15);o.b(i+.1,.24,2.1,0,.08,0,"wood",a,.02).b(i+.12,.95,.09,0,.05,-1.05,"fabric",r,.04).b(i,.2,2,0,.28,.02,"fabric",16184559,.07).b(i+.05,.13,1.42,0,.4,.33,"fabric",15789283,.06).b(i+.08,.07,.62,0,.5,.68,"fabric",r,.035);for(let l of i>1.3?[-1,1]:[0])o.b(Math.min(.68,i*.7),.15,.4,l*i*.24,.47,-.72,"fabric",16777215,.075).b(Math.min(.5,i*.5),.13,.3,l*i*.22,.52,-.5,"fabric",r,.065)},side(n,e,t,s=0,i=!0){let r=n.at(e,t,s).foot(.45,.4);r.b(.45,.42,.38,0,.08,0,"wood",11106381,.012).b(.4,.01,.01,0,.3,.194,"paint",3811351,0),i&&r.c(.05,.07,.18,0,.5,0,"gloss",14867922,16).c(.1,.14,.17,0,.7,0,"lamp").light(0,1,0)},floor(n,e,t){n.at(e,t).foot(.4,.4).c(.14,.14,.02,0,0,0,"metal",2369578,24).c(.012,.012,1.4,0,.02,0,"metal",2369578,8).c(.14,.2,.24,0,1.38,0,"lamp").light(0,1.45,0)},pend(n,e,t,s=1.75){n.at(e,t).c(.004,.004,2.7-s,0,s,0,"paint",2236962,6).s(.17,0,s,0,"lamp",16777215,.8).light(0,s-.2,0)},ward(n,e,t,s,i=1.8,r=14934232){let a=n.at(e,t,s).foot(i,.6);a.b(i,2.25,.58,0,0,0,"paint",r,.006);let o=Math.round(i/.6);for(let l=0;l<o;l++)l&&a.b(.008,2.2,.01,-i/2+l*i/o,.03,.287,"paint",7828330,0),a.b(.014,.3,.02,-i/2+(l+.85)*i/o,1,.3,"metal",12162650,.004)},desk(n,e,t,s){let i=n.at(e,t,s).foot(1.4,.65);i.b(1.4,.035,.65,0,.71,0,"wood",12751711,.01);for(let r of[-1,1])for(let a of[-1,1])i.b(.035,.71,.035,r*.64,0,a*.27,"metal",2369578,0);i.b(.6,.36,.02,0,.85,-.16,"gloss",1316890,.008).b(.05,.12,.05,0,.745,-.17,"metal",10133666,0).b(.2,.01,.14,0,.745,-.17,"metal",10133666,0).b(.4,.012,.13,0,.747,.09,"paint",15263456,.004).c(.04,.035,.09,.5,.745,.05,"gloss",13198655,16),ue.chair(n,e+Math.sin(s)*.55,t+Math.cos(s)*.55,s+Math.PI,4016708)},books(n,e,t,s,i=1.2){let r=n.at(e,t,s).foot(i,.32),a=[13198655,4151915,15130576,3753535,14263361,8077114,10465446];r.b(i,2,.02,0,0,-.14,"wood",11895636,0);for(let o of[-1,1])r.b(.03,2,.3,o*i/2,0,0,"wood",11895636,0);for(let o=0;o<6;o++)if(r.b(i,.025,.3,0,.06+o*.385,0,"wood",11895636,0),o<5){let l=-i/2+.05;for(;l<i/2-.12;){let c=Ie(.022,.05);_t()>.14?r.b(c,Ie(.2,.3),.2,l+c/2,.085+o*.385,Ie(-.02,.03),"paint",a[_t()*7|0],0):l+=Ie(.05,.16),l+=c+.003}}},bath(n,e,t,s){n.at(e,t,s).foot(1.7,.75).b(1.7,.55,.75,0,0,0,"gloss",16514041,.09).b(1.46,.02,.53,0,.535,0,"water",12572376,.01).c(.014,.014,.24,.72,.54,0,"metal",12162650,10)},shower(n,e,t,s){n.at(e,t,s).foot(1,1).b(1,.05,1,0,0,0,"gloss",15921903,.01).b(.012,1.95,.98,.5,.05,0,"glass",16777215,0).b(.98,1.95,.012,0,.05,.5,"glass",16777215,0).c(.012,.012,1.1,-.42,1,-.42,"metal",12162650,10).c(.12,.12,.015,-.3,2.08,-.3,"metal",12162650,24)},wc(n,e,t,s){n.at(e,t,s).foot(.4,.65).b(.38,.36,.16,0,.42,-.24,"gloss",16514041,.02).b(.36,.38,.5,0,0,.05,"gloss",16514041,.1).b(.37,.035,.46,0,.38,.07,"gloss",16777215,.016)},basin(n,e,t,s,i=.9){n.at(e,t,s).foot(i,.5).b(i,.4,.46,0,.4,0,"wood",11106381,.01).b(i+.02,.05,.5,0,.8,0,"gloss",16184817,.01).b(i*.5,.012,.3,0,.846,.02,"paint",13949400,.004).c(.012,.012,.16,0,.85,-.17,"metal",12162650,10).b(i*.8,.85,.02,0,1.15,-.24,"gloss",13227736,.006)},plant(n,e,t,s=1.2,i=1){n.at(e,t).foot(.4,.4).c(.17,.13,.32,0,0,0,"gloss",14999250,24).c(.155,.155,.01,0,.31,0,"soil",3811868,20),Fr(n,e,.32+s*.55,t,.32*i,s*.45,46,.3,"leaf",10207110)},piano(n,e,t,s){n.at(e,t,s).foot(1.5,.62).b(1.5,1.2,.34,0,0,-.14,"gloss",1382170,.01).b(1.5,.1,.32,0,.6,.15,"gloss",1382170,.01).b(1.36,.02,.14,0,.7,.2,"paint",16184558,0).b(.08,.6,.08,-.68,0,.26,"gloss",1382170,.01).b(.08,.6,.08,.68,0,.26,"gloss",1382170,.01)},cot(n,e,t,s){let i=n.at(e,t,s).foot(1.3,.7);i.b(1.26,.12,.66,0,.32,0,"fabric",16777215,.05);for(let r of[-1,1]){i.b(1.3,.03,.03,0,.9,r*.34,"wood",13805688,.01).b(1.3,.03,.03,0,.24,r*.34,"wood",13805688,.01);for(let a=0;a<=11;a++)i.b(.016,.66,.016,-.62+a*.113,.25,r*.34,"wood",13805688,0);i.b(.03,.95,.7,r*.64,0,0,"wood",13805688,.012)}},art(n,e,t,s,i=.9,r=.7,a=13198655){n.at(e,t,s).b(i,r,.03,0,1.25,0,"wood",5916212,.004).b(i-.07,r-.07,.01,0,1.285,.015,"paint",15986662,0).c(r*.24,r*.24,.004,-i*.1,1.6,.02,"paint",a,28)}};ue.art=(n,e,t,s,i=.9,r=.7,a=13198655)=>{n.at(e,t,s).b(i,r,.03,0,1.25,0,"wood",5916212,.004).b(i-.07,r-.07,.01,0,1.285,.016,"paint",15986662,0).b(i*.36,r*.5,.006,-i*.12,1.25+r*.2,.022,"paint",a,0).b(i*.3,r*.22,.006,i*.16,1.25+r*.32,.024,"paint",3099222,0)};function Fr(n,e,t,s,i,r,a,o,l="leaf",c=16777215,h){let u=[],d=[],p=[],f=[],g=new Ve(c);for(let x=0;x<a;x++){let v=Ie(0,6.283),y=Math.acos(Ie(-1,1)),S=Math.pow(_t(),.32),T=Math.sin(y)*Math.cos(v)*S,b=Math.cos(y)*S,E=Math.sin(y)*Math.sin(v)*S;if(h==="pine"){b=_t();let U=(1-b)*Math.sqrt(Ie(.15,1));T=Math.cos(v)*U,E=Math.sin(v)*U,b=b*2-1}h==="box"&&(T=Ie(-1,1),b=Ie(-1,1),E=Ie(-1,1));let D=new C(T,b+.35,E).normalize(),k=o*Ie(.7,1.25),G=new mn().setFromEuler(new Ws(h==="pine"?Ie(-.9,-.3):Ie(0,6),Ie(0,6.28),h==="pine"?Ie(-.3,.3):Ie(0,6))),q=new C(e+T*i,t+b*r,s+E*(h==="box"&&typeof n.rz=="number"?n.rz:i)),R=[[-1,-1],[1,-1],[1,1],[-1,1]].map(U=>new C(U[0]*k/2,U[1]*k/2,0).applyQuaternion(G).add(q)),B=.78+.5*Math.max(0,(b+1)/2)*S+Ie(-.08,.08);for(let U of[0,1,2,0,2,3]){let le=R[U];u.push(le.x,le.y,le.z),d.push(D.x,D.y,D.z),p.push(U===1||U===2?1:0,U>1?1:0),f.push(g.r*B,g.g*B,g.b*B)}}let m=new ht;m.setAttribute("position",new ze(u,3)),m.setAttribute("normal",new ze(d,3)),m.setAttribute("uv",new ze(p,2)),m.setAttribute("color",new ze(f,3)),(n.m[l]??=[]).push(m)}var nt={tree(n,e,t,s=5,i=1.7,r=16777215){n.at(e,t).c(.06,.13,s*.55,0,0,0,"wood",7034432,9),n.at(e,t).b(.05,s*.3,.05,.12,s*.42,.05,"wood",7034432,0);for(let l=0;l<6;l++){let c=l*1.257+Ie(0,1);Fr(n,e+Math.cos(c)*i*.42,s*Ie(.6,.82),t+Math.sin(c)*i*.42,i*.66,i*.56,92,.74,"leaf",r)}},pine(n,e,t,s=7,i=1.5){n.at(e,t).c(.04,.16,s*.95,0,0,0,"wood",6047542,8),Fr(n,e,s*.57,t,i,s*.45,330,.95,"pine",16777215,"pine")},hedge(n,e,t,s,i,r=.8){n.box(e+.08,t-.08,0,r-.1,s+.08,i-.08,"soil",4872756);let a=n.rz;n.rz=(i-s)/2,Fr(n,(e+t)/2,r/2,(s+i)/2,(t-e)/2,r/2,Math.ceil((t-e)*(i-s)*190+20),.36,"leaf",10466430,"box"),n.rz=a},shrub(n,e,t,s=.5,i=16777215){Fr(n,e,s*.6,t,s,s*.7,60,.4,"leaf",i)},rock(n,e,t,s){let i=new Pr(s,1),r=i.attributes.position;for(let a=0;a<r.count;a++){let o=1+.13*Math.sin(r.getX(a)*9+r.getZ(a)*7+r.getY(a)*5);r.setXYZ(a,r.getX(a)*o,r.getY(a)*o*.62,r.getZ(a)*o)}i.computeVertexNormals(),i.rotateY(e*3),i.translate(e,s*.25,t),n.geo(i,"concrete",11184548)}};function mo(n){let e=[],t=[],s=(a,o,l,c,h,u,d,p)=>{for(let[f,g]of[[a,h],[o,u],[l,d],[a,h],[l,d],[c,p]])e.push(f[0],f[2]??0,f[1]),t.push(1,1,1,g)};for(let[a,o,l,c,h,u,d,p]of n){let f=p==="in"?-1:1,g=a-f*u,m=o+f*u,x=l-f*u,v=c+f*u,y=[a,l,h],S=[o,l,h],T=[o,c,h],b=[a,c,h],E=[g,x,h],D=[m,x,h],k=[m,v,h],G=[g,v,h];s(y,S,D,E,d,d,0,0),s(S,T,k,D,d,d,0,0),s(T,b,G,k,d,d,0,0),s(b,y,E,G,d,d,0,0),p||s(y,S,T,b,d,d,d,d)}let i=new ht;i.setAttribute("position",new ze(e,3)),i.setAttribute("color",new ze(t,4));let r=new bt(i,vi().ao);return r.material.side=_c,r.renderOrder=1,r}var Xt=1.12,We=Math.PI,He=[{id:"alder",name:"Alder Court",street:"2214 SE Alder Court",price:845e3,study:1,beds:2,baths:2,sqft:1615,year:1962,W:15,D:10,rad:15,exp:0,agent:0,tax:9300,ins:1880,energy:172,commute:22,map:[-3.4,2.2],truth:"All the light is at the back. The front bedroom hears the road.",notes:["The living room is the best room, and it knows it.","Bedroom two faces the road. You will hear it with the window open.","The deck boards are near the end of their life."],bones:[["Roof","Flat membrane",17,20,14200,[4,3.5,3]],["Boiler","Gas combi",4,15,5200,[14,1.6,1.5]],["Wiring","Renewed 2009",17,40,9e3,[6.4,1.6,4.2]],["Windows","Double glazed",9,25,18500,[8,1.6,9.9]],["Deck","Cedar boards",13,15,6400,[5,.4,11.6]]],door:{w:.95,h:2.1,at:[-.6,4.6]},levels:[{h:2.75,rooms:[{id:"living",n:"Living room",r:[0,4,6,6],f:"oak",v:[1,4.9,4.6,9.6],z:1},{id:"kitchen",n:"Kitchen",r:[6,4,4,6],f:"oak",v:[6.2,9.2,9.4,4.3],z:1},{id:"main",n:"Main bedroom",r:[10,4,5,6],f:"oak",v:[10.6,4.7,13.8,9.6]},{id:"bed2",n:"Bedroom two",r:[0,0,3.6,4],f:"oak",v:[3.1,3.5,1,.4]},{id:"bath",n:"Bathroom",r:[3.6,0,2.2,4],f:"tile",v:[5.3,3.6,4.2,.3]},{id:"office",n:"Study",r:[5.8,0,4.2,4],f:"oak",v:[9.5,3.5,7,.4]},{id:"ensuite",n:"Ensuite",r:[10,0,2.6,4],f:"tile",v:[12.1,3.5,11,.3]},{id:"dress",n:"Dressing room",r:[12.6,0,2.4,4],f:"oak",v:[13.2,3.6,14.2,.4]}],ext:[[0,0,15,0,"n",[["w",1.8,1.5],["h",4.7,.9],["w",7.9,2],["h",11.3,1]]],[0,10,15,10,"s",[["g",3,5],["g",8,3],["g",12.5,3.6]]],[0,0,0,10,"w",[["w",2,1.1],["D",4.6,.95],["w",7.6,1.5]]],[15,0,15,10,"e",[["h",2,1],["g",7,2.2]]]],int:[[0,4,10,4,[["d",2.9,.86],["d",4.7,.8],["d",6.6,.86]]],[3.6,0,3.6,4,[]],[5.8,0,5.8,4,[]],[10,0,10,10,[["d",4.75,.86]]],[10,4,15,4,[["d",11.3,.8],["d",13.5,.86]]],[12.6,0,12.6,4,[]]]}],fin:{wall:"clad",wc:12159582,trim:2304042,frame:2764593,door:14256683},furn(n){ue.rug(n,2.9,7.6,3.4,2.4),ue.sofa(n,2.7,6.15,0,9280146,2.4),ue.arm(n,4.75,7.4,-We/2),ue.arm(n,4.75,8.5,-We/2),ue.coffee(n,2.8,7.6),ue.tv(n,.35,7.7,We/2),ue.floor(n,1,5.8),ue.plant(n,.5,9.4,1.5,1.2),ue.plant(n,5.6,9.5,1.1),ue.table(n,8,8.3,0,6,2),ue.pend(n,7.6,8.3),ue.pend(n,8.4,8.3),ue.counter(n,7.75,6,We,2.3,{hob:.4}),ue.stool(n,7.2,6.75),ue.stool(n,7.8,6.75),ue.stool(n,8.4,6.75),ue.counter(n,9.6,5.95,-We/2,1.5,{sink:0}),ue.fridge(n,9.55,6.95,-We/2),ue.bed(n,12.4,5.25,0,1.8),ue.side(n,11.15,4.35),ue.side(n,13.65,4.35),ue.rug(n,12.4,6.3,2.9,1.8,13620434),ue.arm(n,14.2,8.9,-2.4,9280146),ue.plant(n,10.5,9.4,1.3),ue.art(n,10.13,7.4,We/2,1.2,.8),ue.bed(n,1,1.15,0,1.4,12099708),ue.side(n,2.05,.35),ue.ward(n,1.1,3.62,We,1.6),ue.bath(n,4.7,.55,0),ue.wc(n,5.4,2.4,-We/2),ue.basin(n,3.95,2.5,We/2),ue.desk(n,8,.65,0),ue.books(n,6.05,2.1,We/2,1.6),ue.sofa(n,9.45,1.9,-We/2,12757112,1.8,.85),ue.floor(n,9.6,.5),ue.shower(n,10.65,.65,0),ue.basin(n,12.3,1.6,-We/2,1.1),ue.wc(n,10.45,2.6,We/2),ue.ward(n,14.6,1.9,-We/2,2.4),ue.art(n,1.25,4.1,0,1.1,.8,3753535)},roof(n){n.box(-.7,15.7,2.98,3.2,-.6,11.5,"paint",2369835),n.box(-.55,15.55,3.2,3.23,-.45,11.35,"gravel",16777215),n.box(-.7,15.7,2.93,2.98,-.6,11.5,"clad",13081197),n.box(1,9,3.2,3.95,3.3,8.4,"clad",12159582),n.box(1.2,8.8,3.38,3.8,8.38,8.44,"gloss",3360334),n.box(.8,9.2,3.95,4.08,3.1,8.9,"paint",2369835),n.box(11.4,13.6,3.23,3.36,1.4,2.8,"metal",5923944),n.box(11.5,13.5,3.36,3.4,1.5,2.7,"gloss",1911866)},site(n){fo(n,-6,20,-5.5,18.6),n.box(-6,-2.6,0,.03,-5.5,18.6,"concrete",6120036),n.box(-2.6,-2.3,0,.1,-5.5,18.6,"concrete",13223872);for(let e=0;e<6;e++)n.box(-4.4,-4.28,.03,.035,-4.5+e*4,-2.6+e*4,"paint",15262934);n.box(-2.3,-.1,0,.07,3.9,5.3,"paving"),n.box(-.35,15.35,-.02,.12,10.1,13.2,"deck"),n.box(8.2,16.2,-.02,.1,13.6,17.4,"paving"),n.box(8.8,15.6,.1,.115,14.1,16.9,"gloss",15330538),n.box(9,15.4,.105,.13,14.3,16.7,"water",5219245);for(let e of[9.6,11.2])n.at(e,12.4,We).b(.62,.08,1.5,0,.32,0,"fabric",15789283,.03).b(.62,.06,.5,0,.4,-.62,"fabric",15789283,.03).b(.58,.05,1.5,0,.26,0,"wood",11106381,0);ue.table(n,3.4,11.7,0,6,2.2,5916212),nt.tree(n,18,3,6.4,2.1),nt.tree(n,3.2,16.3,5.4,1.9,15990744),nt.tree(n,17.8,12.6,4.6,1.5),nt.tree(n,8,-3.6,5,1.7),nt.hedge(n,-1.9,-1.1,5.9,17.8,1),nt.hedge(n,-1.9,-1.1,-5,3.2,1),nt.hedge(n,-1,19.4,-5.2,-4.6,1.2);for(let e=0;e<14;e++)nt.shrub(n,16.4+Math.sin(e*2)*.5,-3+e*1.05,.42,e%3?16777215:15255968);for(let e=0;e<6;e++)nt.shrub(n,-.6+e*1.1,14+Math.sin(e),.36);n.box(5.6,5.75,0,.5,13.6,17.6,"concrete")}},{id:"kiln",name:"Kiln Row",street:"38 Kiln Row",price:612e3,beds:2,baths:1.5,sqft:1420,year:1911,W:7,D:10,rad:14,exp:5,block:[[-5,-.14,0,5.85,.6,9.7],[7.14,12,0,5.85,.6,9.7]],agent:1,tax:6900,ins:1540,energy:238,commute:11,map:[2.2,-1.4],truth:"Morning light upstairs, a warm brick front, and a busy street.",notes:["The street is loud from eight to nine. The back is calm.","The stairs are steep. Try them with a laundry basket.","Lovely old brick, and the boiler is old too."],bones:[["Roof","Slate",28,60,21e3,[3.5,8,4]],["Boiler","Gas, original pump",16,15,6100,[6.4,1.6,1]],["Wiring","Part renewed 1998",28,40,11200,[5,1.6,5.4]],["Windows","Single glazed",35,30,16800,[2.3,1.6,9.9]],["Damp course","Injected 2015",11,25,4800,[.2,.6,7]]],door:{w:.86,h:2.05,at:[5.75,10.6]},levels:[{h:2.7,rooms:[{id:"living",n:"Living room",r:[0,5,4.6,5],f:"oak",v:[.6,5.6,3.4,9.7]},{id:"kitchen",n:"Kitchen",r:[0,0,7,5],f:"tile",v:[6.4,4.4,2,.4]},{id:"hall",n:"Hall",r:[4.6,5,2.4,5],f:"oak",v:[5.6,5.4,5.7,9.6]}],ext:[[0,0,7,0,"n",[["g",2.4,3.2],["w",5.6,1.2]]],[0,10,7,10,"s",[["t",1.3,1.05],["t",3.1,1.05],["D",5.75,.86]]],[0,0,0,10,"w",[["w",2.4,1.1]]],[7,0,7,10,"e",[["w",2.6,1.1]]]],int:[[0,5,7,5,[["o",2.2,1.7],["d",5.2,.86]]],[4.6,5,4.6,10,[["d",9,.86]]]]},{h:2.6,rooms:[{id:"main",n:"Main bedroom",r:[0,5,4.6,5],f:"oak",v:[4,5.6,1,9.6]},{id:"bed2",n:"Back bedroom",r:[0,0,3.9,5],f:"oak",v:[3.4,4.4,1.2,.4]},{id:"bath",n:"Bathroom",r:[3.9,0,3.1,3],f:"tile",v:[4.4,2.5,6,.4]},{id:"landing",n:"Landing",r:[4.6,5,2.4,5],f:"oak",v:[5,9.4,6,5.4]}],ext:[[0,0,7,0,"n",[["w",1.9,1.5],["h",5.4,1]]],[0,10,7,10,"s",[["t",1.3,1.05],["t",3.1,1.05],["t",5.75,.9]]],[0,0,0,10,"w",[]],[7,0,7,10,"e",[["w",4,1]]]],int:[[0,5,4.6,5,[]],[4.6,5,4.6,10,[["d",7,.86]]],[3.9,0,3.9,5,[["d",4.1,.86]]],[3.9,3,7,3,[["d",4.9,.8]]]]}],fin:{wall:"brick",wc:16777215,trim:15789800,frame:15855593,door:2051395},furn(n,e){if(e===0){ue.rug(n,2.3,7.7,2.8,2.1,12150602,15326404),ue.sofa(n,.6,7.6,We/2,5204836,2),ue.arm(n,2.6,5.75,.2,13804378),ue.coffee(n,1.95,7.7,We/2),ue.books(n,4.35,6.6,-We/2,1.8),ue.floor(n,.4,5.6),ue.plant(n,4.1,9.4,1.1),ue.counter(n,.42,2.6,We/2,3.4,{sink:.4,c:3099222}),ue.counter(n,5.1,4.55,We,2,{hob:0,c:3099222}),ue.fridge(n,6.5,4.5,We,15262936),ue.table(n,3.6,1.8,0,4,1.7),ue.pend(n,3.6,1.8),ue.plant(n,6.5,.5,1);for(let t=0;t<13;t++)n.box(5.95,6.85,0,.2*(t+1),9-t*.24-.24,9-t*.24,"wood",t%1?0:13080415)}else ue.bed(n,2.2,6.15,0,1.6,11888447),ue.side(n,1,5.4),ue.side(n,3.4,5.4),ue.ward(n,.4,8.4,We/2,1.8),ue.rug(n,2.3,7.4,2.6,1.6,14735044),ue.bed(n,1.1,1.2,0,1.2,7311260),ue.side(n,2.1,.4),ue.desk(n,.5,3.6,We/2),ue.books(n,3.7,2,-We/2,1.2),ue.bath(n,4.8,.55,0),ue.wc(n,6.55,2.1,-We/2),ue.basin(n,6.7,1.1,-We/2,.7),ue.pend(n,5.6,7.4),n.box(5.95,6.85,.005,.012,5.9,9,"paint",4995625),n.box(5.88,5.93,0,.9,5.9,9,"wood",15328474)},roof(n){eu(n,-.25,7.25,-.35,10.35,2.83,2.4,"x","roof",6121068,"brick",16777215),n.box(.4,1.2,3.4,6.1,3.2,3.9,"brick");for(let e of[.6,1])n.at(e,3.55,0,6.1).c(.1,.12,.35,0,0,0,"paint",11888447,14)},site(n){fo(n,-5,12,-8.4,15.4),n.box(-5,12,0,.03,12.4,15.4,"concrete",6120036),n.box(-5,12,0,.1,10.9,12.4,"paving");for(let e=0;e<5;e++)n.box(-4+e*3.6,-2.2+e*3.6,.03,.035,13.85,13.97,"paint",15262934);n.box(-5,-.14,0,5.7,.6,9.7,"plaster",14342096),n.box(7.14,12,0,5.7,.6,9.7,"plaster",14342096),n.box(-5,-.14,5.7,5.85,.3,10,"concrete",12171185),n.box(7.14,12,5.7,5.85,.3,10,"concrete",12171185);for(let e of[-4,-2.2,8.2,10])for(let t of[.9,3.7])n.box(e,e+1,t,t+1.4,9.69,9.72,"gloss",5003872);n.box(5.2,6.3,0,.18,10.1,10.9,"concrete"),nt.hedge(n,-.1,4.6,10.35,10.8,.7),n.box(0,7,0,.08,-3.4,-.1,"paving"),ue.table(n,2.6,-2,0,4,1.6,5916212),nt.tree(n,5.6,-5.6,5.2,1.8),nt.tree(n,-3,-4.6,4.6,1.7),nt.tree(n,10.2,-4.4,5.4,1.9),nt.hedge(n,-4.8,11.8,-8.2,-7.6,1.3),nt.tree(n,-3,11.7,4.6,1.2),nt.tree(n,10,11.7,4.6,1.2);for(let e=0;e<8;e++)nt.shrub(n,.2+e*.9,-6.9,.45,e%2?16777215:15251880);Cc(n,-1.2,13.1,0,3495275)}},{id:"fern",name:"Fernhill Cabin",street:"907 Fernhill Road",price:468e3,beds:2,baths:1,sqft:730,year:2016,W:9,D:7.5,rad:13.5,exp:-17,agent:0,tax:4100,ins:1310,energy:96,commute:48,map:[-6.6,-5.4],truth:"So quiet you hear the kettle. Winter sun is short.",notes:["Trees take the sun by three in winter.","The last half mile of road is gravel.","Small rooms, and one very big window."],bones:[["Roof","Standing seam",10,45,16500,[4.5,5,3]],["Heat pump","Air source",10,18,8900,[8.8,1,1]],["Wiring","New 2016",10,40,7e3,[3.8,1.6,3.3]],["Septic tank","Pumped 2024",10,25,7800,[1,.2,-1.8]],["Cladding","Charred cedar",10,40,12e3,[9.1,1.6,5]]],door:{w:.95,h:2.1,at:[9.6,6.6]},levels:[{h:2.6,rooms:[{id:"living",n:"Living room",r:[0,3.2,5.4,4.3],f:"oak",v:[.7,3.9,4,7.2],z:1},{id:"kitchen",n:"Kitchen",r:[5.4,3.2,3.6,4.3],f:"oak",v:[5.6,6.9,8.6,3.6],z:1},{id:"main",n:"Bedroom",r:[0,0,3.8,3.2],f:"oak",v:[3.3,2.7,1,.4]},{id:"bath",n:"Bathroom",r:[3.8,0,2,3.2],f:"tile",v:[5.3,2.8,4.4,.3]},{id:"bed2",n:"Small bedroom",r:[5.8,0,3.2,3.2],f:"oak",v:[8.5,2.7,6.8,.4]}],ext:[[0,0,9,0,"n",[["w",1.9,1.4],["h",4.8,.8],["w",7.4,1.2]]],[0,7.5,9,7.5,"s",[["g",4.5,7]]],[0,0,0,7.5,"w",[["w",5.4,1.4]]],[9,0,9,7.5,"e",[["D",6.6,.95],["w",4.6,1.2]]]],int:[[0,3.2,9,3.2,[["d",3.2,.82],["d",4.9,.78],["d",6.4,.82]]],[3.8,0,3.8,3.2,[]],[5.8,0,5.8,3.2,[]]]}],fin:{wall:"clad",wc:4868164,trim:1777183,frame:1382426,door:13080415},furn(n){ue.rug(n,2.6,5.6,2.8,2,15065042),ue.sofa(n,2.5,4,0,13218956,2),ue.arm(n,4.4,5.5,-We/2,3753535),ue.coffee(n,2.6,5.4),n.at(.55,5.3,We/2).foot(.6,.6).b(.55,.7,.45,0,.12,0,"metal",1908769,.03).b(.36,.3,.01,0,.35,.23,"lamp").c(.07,.07,1.6,0,.82,0,"metal",1908769,14).light(0,.6,.4),ue.plant(n,.5,7,1.1),ue.floor(n,4.4,3.8),ue.counter(n,7.3,3.55,0,2.4,{sink:-.5,hob:.6,c:14933456}),ue.fridge(n,6,3.62,0,2764593),ue.table(n,6.5,5.9,We/2,4,1.5,11895636),ue.pend(n,6.5,5.9),ue.bed(n,1.5,1.15,0,1.6,3753535),ue.side(n,.35,.35),ue.side(n,2.65,.35),ue.shower(n,4.35,.65,0),ue.wc(n,5.45,1.2,-We/2),ue.basin(n,4.05,2.1,We/2,.7),ue.bed(n,8.35,1.15,0,1,11888447),ue.desk(n,6.6,.5,0)},roof(n){eu(n,-.6,9.6,-.7,8.9,2.72,2.9,"z","roof",3356988,"clad",4868164,[2.6,6.4])},site(n){fo(n,-6,15,-6.5,15),n.box(.2,8.8,-.02,.12,7.6,10,"deck",15129807),n.box(9.2,15,0,.04,5.8,7.6,"gravel"),n.box(12,15,0,.045,-6.5,15,"gravel"),nt.pine(n,-3.4,-3.6,9,1.9),nt.pine(n,-4,2,7.4,1.7),nt.pine(n,3,-4.6,8.4,1.8),nt.pine(n,9.6,-4.4,9.6,2),nt.pine(n,-4.4,8.6,6.4,1.5),nt.pine(n,13.4,9.4,5,1.3),nt.pine(n,6.4,-5.4,6.4,1.4);for(let[s,i,r]of[[-2,12.4,.7],[-1.2,13.1,.45],[9.9,10.4,.5],[-3.4,5.8,.55],[1,12.6,.35]])nt.rock(n,s,i,r);let e=new zi(2.5,40);e.scale(1.5,.8,1),e.rotateX(-We/2),e.translate(4.2,.02,12.6),n.geo(e,"water",5075832);for(let s=0;s<26;s++){let i=s*.2417;nt.shrub(n,4.2+Math.cos(i)*4.1,12.6+Math.sin(i)*2.2,.3,s%4?16777215:14207372)}for(let s of[2,4])ue.chair(n,s,8.9,0,10252103);n.at(3,9.4).c(.3,.22,.3,0,.12,0,"metal",2369578,20)}},{id:"harbor",name:"Harbor Nine",street:"Unit 9, 410 NW Quay Street",price:539e3,beds:2,baths:2,sqft:1010,year:2021,W:11,D:8.6,rad:16,exp:3,agent:1,tax:5800,ins:620,energy:88,commute:6,map:[5.6,3.6],hoa:410,truth:"Sun from breakfast to dinner, and you pay $410 a month for the lobby.",notes:["Sun all day because nothing stands in front of it. A tower is planned for 2029.","The monthly building fee went up 9% last year.","The lift fits a sofa up to 7 ft 6 in."],bones:[["Roof","Shared, green roof",5,30,0,[5,3.4,4]],["Heating","Building heat loop",5,20,3100,[7.6,1.6,.6]],["Wiring","New 2021",5,40,6200,[4.6,1.6,3.6]],["Balcony seal","Sheet membrane",5,12,3900,[5,.3,9.6]],["Lift","Serviced yearly",5,25,2600,[10.5,1.6,3.6]]],door:{w:.91,h:2.1,at:[5.4,-.6]},levels:[{h:2.7,rooms:[{id:"living",n:"Living room",r:[0,3.8,6.4,4.8],f:"oak",v:[.7,4.5,4.6,8.2],z:1},{id:"kitchen",n:"Kitchen",r:[4.2,0,3,3.8],f:"oak",v:[4.65,3.6,6.7,.7],z:1},{id:"main",n:"Main bedroom",r:[6.4,3.8,4.6,4.8],f:"oak",v:[7,4.4,9.8,8.2]},{id:"bed2",n:"Second bedroom",r:[0,0,4.2,3.8],f:"oak",v:[3.7,3.3,.6,.8]},{id:"bath",n:"Bathroom",r:[7.2,0,3.8,3.8],f:"tile",v:[7.7,3.3,10,.6]}],ext:[[0,0,11,0,"n",[["w",1.9,1.6],["D",5.4,.91],["h",9.4,1]]],[0,8.6,11,8.6,"s",[["g",3.2,5.6],["g",8.7,3.6]]],[0,0,0,8.6,"w",[["g",6.2,3]]],[11,0,11,8.6,"e",[["w",6.2,2]]]],int:[[0,3.8,4.2,3.8,[["d",3.3,.84]]],[4.2,0,4.2,3.8,[]],[7.2,0,7.2,3.8,[["d",2.9,.8]]],[6.4,3.8,11,3.8,[]],[6.4,3.8,6.4,8.6,[["d",4.6,.86]]]]}],fin:{wall:"concrete",wc:15328991,trim:2764593,frame:2304042,door:8077114},furn(n){ue.rug(n,2.7,6.5,3,2.2,6124672,14673382),ue.sofa(n,2.7,5,0,14867922,2.4),ue.arm(n,1,6.9,1.9,3495275),ue.coffee(n,2.7,6.4),ue.tv(n,6.05,6.6,-We/2),ue.floor(n,.6,4.4),ue.plant(n,5.9,8.1,1.4),ue.table(n,4.95,4.35,0,4,1.3),ue.pend(n,4.9,4.35),ue.counter(n,6.85,1.6,-We/2,2.4,{sink:-.4,hob:.6,c:13218956}),ue.fridge(n,6.8,3.2,-We/2,2764593),ue.bed(n,8.8,5,0,1.8,3495275),ue.side(n,7.55,4.1),ue.side(n,10.05,4.1),ue.rug(n,8.8,6.2,2.9,1.7,14999508),ue.plant(n,10.5,8.1,1.2),ue.bed(n,1.1,1.25,0,1.4,13804378),ue.side(n,2.15,.4),ue.desk(n,3.75,1.6,-We/2),ue.ward(n,.9,3.45,We,1.5),ue.bath(n,10.05,.6,0),ue.shower(n,7.85,.7,0),ue.basin(n,9.4,3.45,We,1.2),ue.wc(n,10.6,2.2,-We/2)},roof(n){n.box(-.3,11.3,2.95,3.25,-.3,10.9,"concrete",15328991),n.box(0,11,3.25,3.32,.1,10.6,"grass"),n.box(-.3,11.3,3.25,3.5,-.3,-.15,"concrete"),n.box(-.3,11.3,3.25,3.5,10.75,10.9,"concrete"),n.box(-.3,-.15,3.25,3.5,-.3,10.9,"concrete"),n.box(11.15,11.3,3.25,3.5,-.3,10.9,"concrete"),n.box(7.4,9.8,3.3,4.3,1,3.2,"metal",9082008);for(let e=0;e<16;e++)nt.shrub(n,.6+e*2.7%10,4,0)},site(n){let t=new Wt;fo(t,-5,16,-5.5,16.5),t.box(-5,16,0,.03,13.2,16.5,"concrete",6120036),t.box(-5,16,0,.1,11.2,13.2,"paving"),nt.tree(t,-3,11.9,5,1.3),nt.tree(t,2.4,12.2,5,1.3),nt.tree(t,13.6,11.9,5,1.3),nt.hedge(t,-4.6,-1,-5,-4,1.2),nt.tree(t,-3,-2.6,6,1.8),nt.tree(t,13.8,-2,6,1.8),Cc(t,9,14.2,0,15000284),Cc(t,-1.6,14.2,0,8077114);for(let s in t.m)for(let i of t.m[s])i.translate(0,-9.6,0),(n.m[s]??=[]).push(i);for(let s=0;s<3;s++){let i=-9.6+s*3.2;n.box(-.12,11.12,i,i+.3,-.12,10.7,"concrete",15328991),n.box(.1,10.9,i+.3,i+3.2,.1,8.5,"gloss",s?2898496:3754062);for(let r=0;r<=5;r++)n.box(-.1+r*2.2-(r===5?.1:0),.25+r*2.2-(r===5?.1:0),i+.3,i+3.2,8.3,8.72,"concrete",15328991);for(let r=0;r<=4;r++)n.box(-.12,.2,i+.3,i+3.2,r*2.1,.4+r*2.1,"concrete",15328991),n.box(10.8,11.12,i+.3,i+3.2,r*2.1,.4+r*2.1,"concrete",15328991);for(let r=0;r<10;r++)(r+s)%3===0&&n.box(.4+r*1.05,1.2+r*1.05,i+.3,i+2.9,8.49,8.51,"fabric",15327956);s&&n.box(0,11,i+.3,i+1.3,10.55,10.58,"glass",16777215)}n.box(-.12,11.12,-.32,-.26,-.12,10.7,"concrete",15328991),n.box(0,11,-.26,.02,8.7,10.7,"deck"),n.box(0,11,.02,1.05,10.55,10.58,"glass",16777215),n.box(0,11,1.05,1.09,10.53,10.6,"metal",2764593);for(let s of[.03,10.97])n.box(s-.02,s+.02,.02,1.05,8.8,10.55,"glass",16777215);n.box(.3,2.8,.02,.5,10,10.4,"wood",7230011),nt.hedge(n,.35,2.75,10.02,10.38,1.1),ue.arm(n,4.6,9.6,We,13218956),ue.arm(n,6.2,9.6,We,13218956),ue.plant(n,10.4,9.9,1.2)}}];function fo(n,e,t,s,i){n.box(e,t,-.04,0,s,i,"grass"),n.box(e,t,-.75,-.04,s,i,"soil",4997176),n.box(e+.02,t-.02,-.2,-.05,s-.004,i+.004,"soil",4010796),n.box(e-.004,t+.004,-.2,-.05,s+.02,i-.02,"soil",4010796),n.box(e-.18,t+.18,-1,-.75,s-.18,i+.18,"wood",14203023)}function Cc(n,e,t,s,i){let r=n.at(e,t,s);r.b(4,.55,1.75,0,.28,0,"gloss",i,.18).b(2.2,.5,1.5,-.15,.78,0,"gloss",1778471,.2).b(1.8,.06,1.4,-.15,1.24,0,"gloss",i,.03);for(let a of[-1.25,1.25])for(let o of[-.8,.8]){let l=new qn(.32,.32,.2,20);l.rotateX(We/2),l.translate(e+a,.32,t+o),n.geo(l,"paint",1448219)}r.b(.06,.12,1.4,2,.62,0,"lamp").b(.05,.1,1.4,-2,.62,0,"paint",11021854,0)}function eu(n,e,t,s,i,r,a,o,l,c,h,u,d){let p=o==="x",f=p?s:e,g=p?i:t,m=p?e:s,x=p?t:i,v=(f+g)/2,y=(g-f)/2,S=Math.hypot(y,a),T=Math.atan2(a,y),b=.16;for(let D of[-1,1]){let k=new fn(S+.05,b,x-m);if(k.rotateZ(-D*T),k.translate(v+D*y/2,r+a/2,(m+x)/2),p){k.rotateY(-We/2);let G=k.attributes.position;for(let B=0;B<G.count;B++)G.setX(B,-G.getX(B));let q=k.attributes.normal;for(let B=0;B<q.count;B++)q.setX(B,-q.getX(B));let R=k.index.array;for(let B=0;B<R.length;B+=3){let U=R[B];R[B]=R[B+1],R[B+1]=U}}n.geo(k,l,c)}let E=(g-f)*.055;for(let D of[0,1]){let k=new ds;if(k.moveTo(-y+E,0),k.lineTo(y-E,0),k.lineTo(0,a-E*a/y),d&&D){let R=new cs,B=.72;R.moveTo(-y*B,.12),R.lineTo(0,a*B+.02),R.lineTo(y*B,.12),R.lineTo(-y*B,.12),k.holes.push(R)}let G=new Ys(k,{depth:.2,bevelEnabled:!1}),q=D?x-(d?1.55:.5):m+(d?.55:.3);if(G.translate(v,r,q),p){let R=G.attributes.position,B=G.attributes.normal;for(let U=0;U<R.count;U++){let le=R.getX(U);R.setX(U,R.getZ(U)),R.setZ(U,le);let Se=B.getX(U);B.setX(U,B.getZ(U)),B.setZ(U,Se)}for(let U=0;U<R.count;U+=3)for(let le of[R,B]){let Se=[le.getX(U),le.getY(U),le.getZ(U)];le.setXYZ(U,le.getX(U+1),le.getY(U+1),le.getZ(U+1)),le.setXYZ(U+1,...Se)}}if(n.geo(G,h,u),d&&D){let R=new ds,B=.73;R.moveTo(-y*B,.1),R.lineTo(y*B,.1),R.lineTo(0,a*B);let U=new Ys(R,{depth:.03,bevelEnabled:!1});U.translate(v,r,q+.08),n.geo(U,"gloss",4018264),n.box(v-.04,v+.04,r+.1,r+a*.74,q,q+.2,"paint",1382426)}}}var pf={w:[.85,2.25],t:[.6,2.3],g:[.02,2.4],h:[1.62,2.25],d:[0,2.08],o:[0,2.35],D:[0,2.12]};function tu(n,e,t,s,i,r,a,o,l){let c=t===i,h=c?s-e:i-t,u=c?e:t,d=c?t:e,p=!!r,f=r==="s"||r==="e"?1:-1,g=(S,T,b,E,D,k,G,q,R)=>{let B=(U,le,Se)=>c?U.box(u+S,u+T,le,Se,d+D,d+k,G,q):U.box(d+D,d+k,le,Se,u+S,u+T,G,q);b<Xt&&B(n.low,b,Math.min(E,Xt)),E>Xt&&B(n.up,Math.max(b,Xt),E)},m=(S,T,b,E)=>{if(!(T-S<.005||E-b<.005))if(p){let D=S===0?-.125:S,k=T===h?h+.125:T;g(D,k,b,E,f>0?0:-.125,f>0?.125:0,o.wall,o.wc),g(Math.max(S,0),Math.min(T,h),b,E,f>0?-.075:0,f>0?0:.075,"plaster",16052973),x(D,k,b,E,-.1,.125*1),b<Xt&&E>Xt&&v(D,k,f>0?-.075:-.125,f>0?.125:.075)}else g(S,T,b,E,-.055,.055,"plaster",16052973),x(S,T,b,E,-.055,.055),b<Xt&&E>Xt&&v(S,T,-.055,.055)},x=(S,T,b,E,D,k)=>n.occ.push(c?[u+S,u+T,b,E,d+D,d+k]:[d+D,d+k,b,E,u+S,u+T]),v=(S,T,b,E)=>c?n.cap.box(u+S,u+T,Xt,Xt+.012,d+b,d+E,"cap"):n.cap.box(d+b,d+E,Xt,Xt+.012,u+S,u+T,"cap"),y=0;for(let[S,T,b]of[...a].sort((E,D)=>E[1]-D[1])){let E=c?T-e:T-t,D=E-b/2,k=E+b/2,[G,q]=pf[S];if(m(y,D,0,l),m(D,k,0,G),m(D,k,q,l),y=k,"wtgh".includes(S)){let R=(U,le,Se,ge)=>g(U,le,Se,ge,-.05,.05,"paint",o.frame);R(D,D+.05,G,q),R(k-.05,k,G,q),R(D+.05,k-.05,G,G+.05),R(D+.05,k-.05,q-.05,q);let B=Math.max(1,Math.round(b/(S==="g"?1.25:.95)));for(let U=1;U<B;U++)R(D+b*U/B-.022,D+b*U/B+.022,G,q);S==="t"&&R(D,k,(G+q)/2-.022,(G+q)/2+.022),g(D+.04,k-.04,G+.04,q-.04,-.012,.012,"glass"),S!=="g"&&p&&g(D-.05,k+.05,G-.05,G,f>0?.05:-.18,f>0?.18:-.05,"paint",o.trim),n.win.push({hz:c,ln:d,a:u+D,b:u+k,s:G,q,n:r})}if(S==="D"){g(D,k,0,q,-.03,.03,"wood",o.door);let R=D+.12;g(R,R+.03,.85,1.25,f>0?.03:-.07,f>0?.07:-.03,"metal",12162650),g(D-.05,D,0,q+.05,-.06,.06,"paint",o.trim),g(k,k+.05,0,q+.05,-.06,.06,"paint",o.trim)}}m(y,h,0,l)}function nu(n){Br(n.name.length*977+3),vi();let e=new kt,t=new kt;t.position.set(-n.W/2,0,-n.D/2),e.add(t);let s=vi(),i={root:e,inner:t,levels:[],lights:[],H:n},r=new Wt,a=mo([[-.1,n.W+.1,-.1,n.D+.1,n.id==="harbor"?-9.56:.03,1.1,.5,"ring"]]);t.add(a),n.site(r),i.site=r.build({cast:!0}),t.add(i.site);let o=0;n.levels.forEach((p,f)=>{let g={low:new Wt,up:new Wt,cap:new Wt,occ:[],win:[]};for(let U of p.ext)tu(g,...U.slice(0,5),U[5],n.fin,p.h);for(let U of p.int)tu(g,U[0],U[1],U[2],U[3],null,U[4],n.fin,p.h);let m=new Wt;f&&m.box(-.125,n.W+.125,-.24,-.015,-.125,n.D+.125,n.fin.wall,n.fin.wc);for(let U of p.rooms)m.box(U.r[0],U.r[0]+U.r[2],-.015,.02,U.r[1],U.r[1]+U.r[3],U.f);let x=new Wt;n.furn(x,f);let v=new kt;v.position.y=o,t.add(v);let y=g.low.build({}),S=g.up.build({}),T=g.cap.build({receive:!1}),b=m.build({}),E=x.build({cast:!0}),D=new kt;D.position.y=Xt,S.position.y=-Xt,D.add(S),v.add(y,D,T,b,E);let k=new Wt;k.box(0,n.W,p.h-.015,p.h+.1,0,n.D,"plaster",16777215);let G=k.build({});v.add(G);let q=mo([...p.rooms.filter(U=>!U.z).map(U=>[U.r[0]+.05,U.r[0]+U.r[2]-.05,U.r[1]+.05,U.r[1]+U.r[3]-.05,.028,.55,.34,"in"])]);v.add(q),x.foot.length&&E.add(mo(x.foot.map(U=>[U[0]+.04,U[1]-.04,U[2]+.04,U[3]-.04,.045,.2,.42])));let R=new kt;R.position.y=o;let B=U=>U.children.forEach(le=>{if(le.material===s.glass||le.material===s.lamp)return;let Se=new bt(le.geometry,s.caster);Se.castShadow=!0,R.add(Se)});B(y),B(S),B(G),t.add(R),i.levels.push({g:v,low:y,up:D,cap:T,floor:b,furn:E,ceil:G,cast:R,y:o,h:p.h,occ:g.occ,win:g.win,foot:x.foot,rooms:p.rooms,lights:x.lights.map(U=>U.clone().add(new C(0,o,0)))}),o+=p.h+.24});let l=i.levels.at(-1),c=new Wt;n.roof(c);let h=c.build({cast:!1});h.position.y=l.y,i.roofY=l.y,h.children.forEach(p=>{p.material=p.material.clone(),p.material.userData.env=s.paint.userData.env,p.material.transparent=!1}),i.roof=h,t.add(h);let u=new kt;u.position.y=l.y,h.children.forEach(p=>{let f=new bt(p.geometry,s.caster);f.castShadow=!0,u.add(f)}),t.add(u),i.roofCast=u;let d=n.id==="alder"?[-.7,15.7,2.9,3.2,-.6,11.5]:n.id==="harbor"?[-.3,11.3,2.9,3.2,-.3,10.9]:[-.5,n.W+.5,l.h,l.h+.3,-.5,n.D+(n.id==="fern"?1.3:.4)];return l.occ.push(d),i.levels.length>1&&i.levels[0].occ.push([0,n.W,i.levels[0].h,i.levels[0].h+.3,0,n.D]),i}var Hr=Math.PI/180,Qt=(n,e,t)=>n<e?e:n>t?t:n,Lc=(n,e,t)=>n+(e-n)*t,gn=(n,e,t)=>(t=Qt((t-n)/(e-n),0,1),t*t*(3-2*t)),mf=45.5;function Zn(n,e){let t=23.44*Hr*Math.sin(2*Math.PI*(284+e)/365),s=mf*Hr,i=(n-12.2-(e>67&&e<305?1:0))*15*Hr,r=Math.sin(s)*Math.sin(t)+Math.cos(s)*Math.cos(t)*Math.cos(i),a=-Math.cos(t)*Math.sin(i),o=Math.cos(s)*Math.sin(t)-Math.sin(s)*Math.cos(t)*Math.cos(i);return{alt:Math.asin(r)/Hr,x:a,y:r,z:-o}}function Uc(n){let e=0,t=0;for(let s=0;s<24;s+=1/60){let i=Zn(s,n).alt,r=Zn(s+1/60,n).alt;i<-.8&&r>=-.8&&(e=s),i>=-.8&&r<-.8&&(t=s)}return[e,t]}var cu=(n,e)=>{let t=e*Hr,s=Math.cos(t),i=Math.sin(t);return{alt:n.alt,x:n.x*s-n.z*i,y:n.y,z:n.x*i+n.z*s}},H={homes:{},order:[0,1,2,3],hour:14,doy:80,mode:"none",scene:"home",cur:0,level:0,labels:[],items:[],showFurn:!0},re=H,vn,en,si,tn,Gr,Dc=[],iu,yi,Cn,Vr,Yn=1,Fi=1,gt=!0,yn=!0,su=0,hu=[],je={az:-.6,pol:1.02,dist:40,ty:1,tx:0,tz:0,shift:0,fov:30,slide:0,open:0,build:1,pair:0},Je={...je},Ln={};for(let n in je)Ln[n]=0;var ff={slide:11,open:6,build:3.2,pair:7,fov:8},Ue={p:new C,q:new C,yaw:0,pitch:0,ty:0,tp:0,on:!1};H.P=je;H.Q=Je;var ru=new so,tr=new C,au=new Wn(new C(0,1,0),0);H.init=n=>{try{vn=new Ar({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{H.flat=!0;let r=n.style;r.background="center 12%/118% no-repeat",vn={domElement:n,shadowMap:{},setPixelRatio(){},setSize(){},render(){let a=H.scene==="city"?"none":`url(img/${He[H.cur].id}.webp)`;a!==this.u&&(r.backgroundImage=this.u=a)}}}vn.toneMapping=Mc,vn.shadowMap.enabled=!0,vn.shadowMap.type=bc,vn.shadowMap.autoUpdate=!1,si=new Rr,en=new Ht(30,1,.08,400),tn=new io(16777215,3),tn.castShadow=!0;let e=matchMedia("(pointer:coarse)").matches;tn.shadow.mapSize.set(e?1536:2048,e?1536:2048),tn.shadow.bias=-4e-4,tn.shadow.normalBias=.035,tn.shadow.radius=2.2,si.add(tn,tn.target),Gr=new eo(14674677,10129278,1),si.add(Gr);for(let r=0;r<5;r++){let a=new no(16756840,0,7.5,1.7);Dc.push(a),si.add(a)}if(!H.flat){let r=new qs(vn),a=new Rr;a.add(new bt(new ps(50,24,16),new jn({side:Gt,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){float h=p.y;vec3 c=mix(vec3(.95,.96,.97),vec3(.42,.6,.85),smoothstep(.0,.7,h));c=mix(vec3(.3,.29,.26),c,smoothstep(-.06,.04,h));float s=smoothstep(.93,1.,dot(p,normalize(vec3(.5,.6,.6))));gl_FragColor=vec4(c+s*5.,1.);}"}))),iu=r.fromScene(a,.03).texture,si.environment=iu}let t=document.createElement("canvas");t.width=t.height=256;let s=t.getContext("2d"),i=s.createRadialGradient(128,128,30,128,128,128);i.addColorStop(0,"rgba(10,16,22,.5)"),i.addColorStop(.55,"rgba(10,16,22,.24)"),i.addColorStop(1,"rgba(10,16,22,0)"),s.fillStyle=i,s.fillRect(0,0,256,256),Vr=new bt(new Oi(1,1),new En({map:new ls(t),transparent:!0,depthWrite:!1,toneMapped:!1})),Vr.rotation.x=-Math.PI/2,Vr.renderOrder=-1,Cn=new bt(new Oi(1,1),new En({transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),Cn.rotation.x=-Math.PI/2,Cn.visible=!1,Cn.renderOrder=2,xf(n),H.resize(),vi(),requestAnimationFrame(mu)};H.resize=()=>{let n=vn.domElement;Yn=n.clientWidth||393,Fi=n.clientHeight||852,vn.setPixelRatio(Math.min(devicePixelRatio||1,H.dpr||2)),vn.setSize(Yn,Fi,!1),gt=!0};H.dirty=()=>{gt=!0};H.pr=n=>{H.dpr=n,H.resize()};var Nc=()=>{let n=new Set(Object.values(vi()));si.traverse(e=>{e.material&&e.material.userData.env!=null&&n.add(e.material)}),hu=[...n].filter(e=>e.isMeshStandardMaterial)};H.home=n=>{let e=He[n];if(H.homes[e.id])return H.homes[e.id];let t=nu(e);H.homes[e.id]=t,si.add(t.root),t.i=n,t.S={cut:t.levels.map(()=>0),lift:t.levels.map(()=>0),roof:0},t.fade=t.levels.map((r,a)=>{if(!a)return[];let o=new Map;return r.g.traverse(l=>{if(l.material){if(!o.has(l.material)){let c=l.material.clone();c.userData.op=l.material.opacity,c.userData.tr=l.material.transparent,o.set(l.material,c)}l.material=o.get(l.material)}}),[...o.values()]});let s=Vr.clone(),i=e.id==="harbor"?-10.7:-1.05;return s.scale.set(e.rad*3.1,e.rad*3.1,1),s.position.set(2,i,2),t.root.add(s),Nc(),gs(),gt=yn=!0,t};H.warm=()=>{let n=0,e=()=>{for(;n<4&&H.homes[He[n].id];)n++;n<4?(H.home(n),setTimeout(e,120)):yi||setTimeout(H.city,120)};setTimeout(e,500)};var go=[[-90,"#0a1220","#1b2536"],[-13,"#0d1728","#24324a"],[-7,"#253358","#8a6f86"],[-2,"#51639a","#e79c78"],[4,"#86a6d2","#f5cd9f"],[12,"#93bbe2","#efe3d0"],[25,"#8fc0ea","#e4eff3"],[90,"#83bbec","#e6f1f6"]],gf=new Ve,yo=new Ve;function ou(n,e){let t=1;for(;e>go[t][0]&&t<go.length-1;)t++;let s=go[t-1],i=go[t],r=Qt((e-s[0])/(i[0]-s[0]),0,1);return gf.set(s[n]).lerp(yo.set(i[n]),r).getStyle()}function gs(){let n=He[H.cur],e=cu(Zn(H.hour,H.doy),H.scene==="city"?0:n.exp),t=e.alt,s=vi();H.alt=t;let i=gn(-6,10,t),r=1-gn(-7,3,t);t>-1.5?(tn.position.set(e.x,Math.max(e.y,.035),e.z).multiplyScalar(60),tn.color.set(16751189).lerp(yo.set(16774114),gn(1,26,t)),tn.intensity=4.4*gn(-1.5,9,t)):(tn.position.set(-22,42,26),tn.color.set(9416936),tn.intensity=.85*gn(-1.5,-7,t)),Gr.intensity=Lc(.55,Ue.on?2.5:.95,i),Gr.color.set(6191277).lerp(yo.set(14478331),i),Gr.groundColor.set(2765125).lerp(yo.set(Ue.on?16775920:14208701),i);let a=Lc(.1,.42,i);for(let o of hu)o.envMapIntensity=a*o.userData.env;H.lampOn=gn(5,-4,t),s.lamp.emissiveIntensity=H.lampOn*2.6,vn.toneMappingExposure=Lc(1.12,.98,i),H.onSky?.(ou(1,t),ou(2,t),t),gt=yn=!0}H.time=(n,e=H.doy)=>{H.hour=(n%24+24)%24,H.doy=e,gs()};function vf(){let n=H.homes[He[H.cur].id];if(!n||H.scene==="city"){Dc.forEach(s=>s.intensity=0);return}let e=n.levels[H.level]?.lights??[];Je.open<.5&&!Ue.on&&(e=n.levels.flatMap(s=>s.lights)),Ue.on&&(e=[...e].sort((s,i)=>s.distanceTo(Ue.q)-i.distanceTo(Ue.q)));let t=Math.max(1,e.length/5);Dc.forEach((s,i)=>{let r=e[Ue.on?i:Math.floor(i*t)];s.intensity=r?H.lampOn*(Ue.on?7:9):0,r&&s.position.set(r.x-n.H.W/2+n.root.position.x,r.y,r.z-n.H.D/2)})}var Pc={};H.sunMap=(n,e,t)=>{let s=n+"-"+e+"-"+t;if(Pc[s])return Pc[s];let i=He[n],r=H.home(n),a=r.levels[e],o=.3,l=Math.ceil(i.W/o),c=Math.ceil(i.D/o),h=new Float32Array(l*c),u={},d=[...a.occ,...(i.block||[]).map(g=>[g[0],g[1],g[2]-a.y,g[3]-a.y,g[4],g[5]])],p=new Array(l*c);for(let g=0;g<c;g++)for(let m=0;m<l;m++){let x=a.rooms.find(v=>(m+.5)*o>=v.r[0]&&(m+.5)*o<v.r[0]+v.r[2]&&(g+.5)*o>=v.r[1]&&(g+.5)*o<v.r[1]+v.r[3]);p[g*l+m]=x?.id}a.rooms.forEach(g=>u[g.id]={n:g.n,t:{},cells:p.filter(m=>m===g.id).length,first:null,last:null,hours:0,best:0,bestAt:12});let f=.25;for(let g=4;g<22;g+=f){let m=cu(Zn(g,t),i.exp);if(m.alt<1.5)continue;let x={};for(let v=0;v<c;v++)for(let y=0;y<l;y++){let S=p[v*l+y];if(!S)continue;let T=(y+.5)*o,b=(v+.5)*o,E=!0;for(let D of d){let k=1/(m.x||1e-9),G=1/m.y,q=1/(m.z||1e-9),R=(D[0]-T)*k,B=(D[1]-T)*k;if(R>B){let Y=R;R=B,B=Y}let U=(D[2]-.05)*G,le=(D[3]-.05)*G,Se=(D[4]-b)*q,ge=(D[5]-b)*q;if(Se>ge){let Y=Se;Se=ge,ge=Y}let de=Math.max(R,U,Se,0);if(Math.min(B,le,ge)>de){E=!1;break}}E&&(h[v*l+y]+=f,x[S]=(x[S]||0)+1)}for(let v in x){let y=u[v],S=x[v]/y.cells;y.t[g]=S,S>.035&&(y.first??=g,y.last=g+f,y.hours+=f,S>y.best&&(y.best=S,y.bestAt=g))}}return Pc[s]={grid:h,nx:l,nz:c,rooms:u}};H.sunAll=(n,e)=>Object.assign({},...He[n].levels.map((t,s)=>H.sunMap(n,s,e).rooms));H.paint=n=>{if(!n){Cn.visible=!1,gt=!0;return}let e=He[H.cur],t=H.home(H.cur),s=t.levels[H.level],i=document.createElement("canvas"),r=i.getContext("2d");if(n==="sun"){let o=H.sunMap(H.cur,H.level,H.doy);i.width=o.nx,i.height=o.nz;for(let l=0;l<o.nz;l++)for(let c=0;c<o.nx;c++){let h=o.grid[l*o.nx+c];r.fillStyle=h>0?`rgba(255,${Math.round(214-h*9)},${Math.round(70-h*8)},${Math.min(.92,.24+h*.13)})`:"rgba(30,52,74,.5)",r.fillRect(c,l,1,1)}}else{i.width=e.W*40,i.height=e.D*40;for(let l of s.rooms)n[l.id]&&(r.fillStyle=n[l.id],r.fillRect(l.r[0]*40,l.r[1]*40,l.r[2]*40,l.r[3]*40))}let a=new ls(i);a.colorSpace=St,Cn.material.map?.dispose(),Cn.material.map=a,Cn.material.needsUpdate=!0,Cn.scale.set(e.W,e.D,1),Cn.position.set(e.W/2,s.y+.055,e.D/2),t.inner.add(Cn),Cn.visible=!0,gt=!0};H.view=(n={})=>{if(n.scene&&n.scene!==H.scene&&(H.scene=n.scene,n.scene==="city"&&H.city(),gs()),n.home!=null&&n.home!==H.cur&&(H.cur=n.home,H.home(n.home),n.level==null&&(H.level=0),gs()),n.home!=null){let e=H.order.indexOf(n.home);e<0?(H.order=[0,1,2,3],Je.slide=n.home):Je.slide=e}n.jump&&(je.slide=Je.slide,Ln.slide=0),n.level!=null&&(H.level=n.level),n.open!=null&&(Je.open=n.open),n.mode&&(H.mode=n.mode),n.shift!=null&&(Je.shift=n.shift),Je.pair=n.pair?1:0,H.pair=n.pair||null;for(let e in n.cam||{})Je[e]=n.cam[e];if(n.cam?.az!=null){for(;je.az-Je.az>Math.PI;)je.az-=2*Math.PI;for(;je.az-Je.az<-Math.PI;)je.az+=2*Math.PI}if(n.snap)for(let e in je)je[e]=Je[e],Ln[e]=0;if(n.furn!=null&&(H.showFurn=n.furn),Ue.on&&!n.walk){Ue.on=!1,gs();let e=H.homes[He[H.cur].id];je.dist=Je.dist*.8}gt=yn=!0};H.walkTo=(n,e)=>{let t=H.home(H.cur),s=t.levels.findIndex(h=>h.rooms.some(u=>u.id===n));s<0&&(s=0);let i=t.levels[s],r=i.rooms.find(h=>h.id===n)||i.rooms[0],[a,o,l,c]=r.v;for(H.level=s,Ue.q.set(a,i.y+1.5,o),Ue.ty=Math.atan2(-(l-a),-(c-o)),Ue.tp=-.24;Ue.ty-Ue.yaw>Math.PI;)Ue.yaw+=2*Math.PI;for(;Ue.ty-Ue.yaw<-Math.PI;)Ue.yaw-=2*Math.PI;(!Ue.on||e)&&(Ue.on=!0,Ue.p.copy(Ue.q),Ue.yaw=Ue.ty+.5,Ue.pitch=Ue.tp),Ue.room=r,Je.open=je.open=0,t.S.roof=0,t.S.cut.fill(0),t.S.lift.fill(0),H.mode="walk",gs(),gt=yn=!0};H.isWalk=()=>Ue.on;var Ut={sofa:{n:"Your sofa",w:2.2,d:.95,h:.85,make:n=>ue.sofa(n,0,0,0,13198655,2.2,.95)},bed:{n:"Your bed",w:1.93,d:2.15,h:1,parts:.3,make:n=>ue.bed(n,0,0,0,1.8,12099708)},table:{n:"Dining table",w:2,d:1,h:.76,make:n=>{let e=ue.chair;ue.chair=()=>{},ue.table(n,0,0,0,6,2),ue.chair=e}},piano:{n:"Grandma's piano",w:1.5,d:.62,h:1.2,make:n=>ue.piano(n,0,0,0)},desk:{n:"Your desk",w:1.4,d:.65,h:.75,make:n=>ue.desk(n,0,0,0)},cot:{n:"Theo's cot",w:1.3,d:.7,h:.95,make:n=>ue.cot(n,0,0,0)}};for(let n in Ut)Ut[n].w0=Ut[n].w,Ut[n].d0=Ut[n].d;H.addItem=(n,e)=>{let t=Ut[n],s=new Wt;t.make(s);let i=new kt,r=s.build({cast:!0});r.scale.set(t.w/t.w0,1,t.d/t.d0),i.add(r);let a=H.home(H.cur),o=a.levels[H.level],l=o.rooms.find(u=>u.id===e)||o.rooms[0],c=new bt(new Oi(t.w+.16,t.d+.16),new En({color:1998684,transparent:!0,opacity:.55,toneMapped:!1,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.05,i.add(c);let h={k:n,g:i,pad:c,w:t.w,d:t.d,x:l.r[0]+l.r[2]/2,z:l.r[1]+l.r[3]/2,rot:0,level:H.level};for(let[u,d]of[[.5,.5],[.3,.6],[.7,.6],[.5,.3],[.3,.3],[.7,.8],[.25,.8]])if(h.x=l.r[0]+l.r[2]*u,h.z=l.r[1]+l.r[3]*d,!du(h))break;return i.scale.y=.01,h.pop=0,a.inner.add(i),H.items.push(h),H.sel=h,nr(),h};H.clearItems=()=>{H.items.forEach(n=>n.g.removeFromParent()),H.items=[],H.sel=null,H.gaps=null,gt=yn=!0};H.turnItem=()=>{let n=H.sel;n&&(n.rot=(n.rot+1)%4,nr())};H.dropItem=()=>{let n=H.sel;n&&(n.g.removeFromParent(),H.items=H.items.filter(e=>e!==n),H.sel=H.items.at(-1)||null,nr())};var Wr=n=>n.rot%2?[n.d/2,n.w/2]:[n.w/2,n.d/2];function kc(n){let e=H.home(H.cur).levels[n.level],t=e.occ.filter(i=>i[2]<.3&&i[3]>.3||i[2]<.1&&i[3]>.5).map(i=>[i[0],i[1],i[4],i[5]]);for(let i of e.win)i.s<.4&&t.push(i.hz?[i.a,i.b,i.ln-.05,i.ln+.05]:[i.ln-.05,i.ln+.05,i.a,i.b]);H.showFurn&&t.push(...e.foot);for(let i of H.items)if(i!==n&&i.level===n.level){let[r,a]=Wr(i);t.push([i.x-r,i.x+r,i.z-a,i.z+a])}let s=He[H.cur];return t.push([-9,0,-9,99],[s.W,s.W+9,-9,99],[-9,99,-9,0],[-9,99,s.D,s.D+9]),t}function du(n){let[e,t]=Wr(n);return kc(n).some(s=>n.x-e<s[1]-.005&&n.x+e>s[0]+.005&&n.z-t<s[3]-.005&&n.z+t>s[2]+.005)}function nr(){for(let e of H.items)e.g.position.set(e.x,H.home(H.cur).levels[e.level].y+.004,e.z),e.g.rotation.y=e.rot*Math.PI/2,e.bad=du(e),e.pad.material.color.set(e.bad?14239772:1998684),e.pad.visible=e===H.sel||e.bad;let n=H.sel;if(H.gaps=null,n&&!n.bad){let[e,t]=Wr(n),s=kc(n),i={w:9,e:9,n:9,s:9};for(let a of s)a[2]<n.z+t&&a[3]>n.z-t&&(a[1]<=n.x-e+.01&&(i.w=Math.min(i.w,n.x-e-a[1])),a[0]>=n.x+e-.01&&(i.e=Math.min(i.e,a[0]-n.x-e))),a[0]<n.x+e&&a[1]>n.x-e&&(a[3]<=n.z-t+.01&&(i.n=Math.min(i.n,n.z-t-a[3])),a[2]>=n.z+t-.01&&(i.s=Math.min(i.s,a[2]-n.z-t)));let r=H.home(H.cur).levels[n.level].y+.1;H.gaps=[["w",i.w,[n.x-e-i.w/2,r,n.z]],["e",i.e,[n.x+e+i.e/2,r,n.z]],["n",i.n,[n.x,r,n.z-t-i.n/2]],["s",i.s,[n.x,r,n.z+t+i.s/2]]]}H.onFit?.(),gt=yn=!0}H.syncItems=nr;var vo=null;H.still=(n,e)=>{if(vo?.removeFromParent(),vo=null,H.hide=!!n,!n)return;let t=new Wt;Ut[n].make(t),vo=t.build({cast:!0}),si.add(vo),Nc(),H.view({cam:{az:.55,pol:1.12,dist:e,tx:0,ty:Ut[n].h*.42,tz:0},shift:0,snap:1}),H.time(13,80),pu(),gt=yn=!0,H.frame()};H.city=()=>{if(yi)return;Br(4242);let n=new Wt,e=a=>8.6+Math.sin(a*.28)*1.5;n.box(-14,14,-.05,0,-14,14,"concrete",15197921),n.box(-14.1,14.1,-.7,-.05,-14.1,14.1,"wood",14203023);{let a=[],o=[];for(let c=-14;c<13.99;c+=.35){let h=e(c),u=e(c+.35),d=Math.min(14,h+2.9),p=Math.min(14,u+2.9);a.push(h,.012,c,u,.012,c+.35,p,.012,c+.35,h,.012,c,p,.012,c+.35,d,.012,c)}let l=new ht;l.setAttribute("position",new ze(a,3)),l.setAttribute("uv",new ze(new Array(a.length/3*2).fill(0),2)),l.computeVertexNormals(),n.geo(l,"water",7317428)}let t=He.map(a=>a.map);for(let a=-11;a<12;a++)for(let o=-11;o<11;o++){let l=a*1.22+.2,c=o*1.26+.3;if(l<-13.2||l>13.2||Math.abs(c)>13.2)continue;let h=e(c);if(l>h-.75&&l<h+3.5||t.some(g=>Math.hypot(g[0]-l,g[1]-c)<.72))continue;let u=Math.hypot(l+7,c+7);if(Math.hypot((l+1.6)*.8,c-7.4)<2.1||u<4.4){for(let g=0;g<(u<4.4?5:3);g++){let m=l+(_t()-.5)*1.1,x=c+(_t()-.5)*1.1;u<4.4?yf(n,m,x,.3+_t()*.5):lu(n,m,x,.13+_t()*.12)}continue}let p=Math.max(0,1-Math.hypot(l-4,c-1)/7),f=p>.35?1:2;for(let g=0;g<f;g++)for(let m=0;m<f;m++){if(_t()<.08)continue;let x=(p>.35?.78:.4)*(.8+_t()*.25),v=(p>.35?.8:.42)*(.8+_t()*.25),y=.16+_t()*.14+p*p*(1+_t()*3.6),S=l+(f>1?(g-.5)*.5:0),T=c+(f>1?(m-.5)*.52:0),b=.9+_t()*.1,E=new Ve(b,b*.985,b*.95).getHex();if(n.box(S-x/2,S+x/2,0,y,T-v/2,T+v/2,"paint",E,.015),y>.8)n.box(S-x*.25,S+x*.25,y,y+.1,T-v*.25,T+v*.25,"paint",E);else if(_t()<.55){let D=new qn(.001,.5,1,4,1);D.rotateY(Math.PI/4),D.scale(x*1.42,.13,v*1.42),D.translate(S,y+.065,T),n.geo(D,"paint",new Ve(b*.86,b*.8,b*.74).getHex())}}_t()<.5&&lu(n,l+.58,c+(_t()-.5),.1)}let s=new zi(2.2,40);s.scale(1.2,1,1),s.rotateX(-Math.PI/2),s.translate(-1.6,.008,7.4),n.geo(s,"paint",10335871);let i=new zi(4.6,40);i.rotateX(-Math.PI/2),i.translate(-7,.007,-7),n.geo(i,"paint",9677688);for(let a of[-6.2,3]){let o=e(a);n.box(o-.5,o+3.5,.1,.15,a-.09,a+.09,"paint",15921386);for(let l=0;l<4;l++)n.box(o+.4+l*.7,o+.46+l*.7,0,.12,a-.06,a+.06,"paint",14210508)}He.forEach(a=>{let[o,l]=a.map;if(n.box(o-.55,o+.55,.002,.02,l-.55,l+.55,"paint",10335871),a.id==="harbor")n.box(o-.3,o+.3,0,1.5,l-.26,l+.26,"paint",2107436,.02);else if(n.box(o-.28,o+.28,0,.24,l-.2,l+.2,"paint",2107436,.01),a.id!=="alder"){let c=new qn(.001,.5,1,4,1);c.rotateY(Math.PI/4),c.scale(.84,.2,.62),c.translate(o,.34,l),n.geo(c,"paint",2107436)}}),yi=new kt,yi.add(n.build({cast:!0}));let r=Vr.clone();r.scale.set(42,42,1),r.position.set(1.5,-.75,1.5),yi.add(r),si.add(yi),yi.visible=H.scene==="city",Nc(),gs()};function lu(n,e,t,s){let i=new Nr(s,2);i.scale(1,.95,1),i.translate(e,s*1.15,t),n.geo(i,"paint",new Ve(.42+_t()*.12,.54+_t()*.08,.33).getHex())}function yf(n,e,t,s){let i=new Lr(s*.27,s,8);i.translate(e,s*.55,t),n.geo(i,"paint",new Ve(.27+_t()*.07,.4+_t()*.07,.31).getHex())}function xf(n){let e=new Map,t=0,s=0,i=0,r=0,a=null,o=0,l=0,c=0,h=0,u=g=>{let m=n.getBoundingClientRect();return[(g.clientX-m.left)*Yn/m.width,(g.clientY-m.top)*Fi/m.height]},d=(g,m,x)=>(ru.setFromCamera({x:g/Yn*2-1,y:1-m/Fi*2},en),au.constant=-x,ru.ray.intersectPlane(au,new C)),p=(g,m)=>{let x=H.homes[He[H.cur].id];if(!x)return null;let v=x.levels[H.level],y=d(g,m,v.y+.05);return y&&{x:y.x+x.H.W/2-x.root.position.x,z:y.z+x.H.D/2,L:v}};n.addEventListener("pointerdown",g=>{try{n.setPointerCapture(g.pointerId)}catch{}let m=u(g);if(e.set(g.pointerId,m),[s,i]=m,h=m[0],t=0,c=0,l=performance.now(),o=Je.slide,H.onTouch?.(),H.mode==="fit"&&e.size===1){let x=p(...m);if(x){let v=[...H.items].reverse().find(y=>{let[S,T]=Wr(y);return Math.abs(x.x-y.x)<S+.25&&Math.abs(x.z-y.z)<T+.25});v&&(a={i:v,dx:v.x-x.x,dz:v.z-x.z},H.sel=v,nr())}}}),n.addEventListener("pointermove",g=>{if(!e.has(g.pointerId))return;let m=e.get(g.pointerId),x=u(g),v=x[0]-m[0],y=x[1]-m[1];if(e.set(g.pointerId,x),t+=Math.abs(v)+Math.abs(y),e.size===2){let[S,T]=[...e.values()],b=Math.hypot(S[0]-T[0],S[1]-T[1]);r&&H.mode!=="walk"&&H.mode!=="slide"&&(Je.dist=Qt(Je.dist*r/b,H.zmin||26,H.zmax||170),je.dist=Je.dist),r=b,gt=!0;return}if(a){let S=p(...x);if(S){let T=a.i;T.x=Qt(S.x+a.dx,0,He[H.cur].W),T.z=Qt(S.z+a.dz,0,He[H.cur].D);let[b,E]=Wr(T);for(let D of kc(T))T.z+E>D[2]&&T.z-E<D[3]&&(Math.abs(T.x-b-D[1])<.12?T.x=D[1]+b+.01:Math.abs(T.x+b-D[0])<.12&&(T.x=D[0]-b-.01)),T.x+b>D[0]&&T.x-b<D[1]&&(Math.abs(T.z-E-D[3])<.12?T.z=D[3]+E+.01:Math.abs(T.z+E-D[2])<.12&&(T.z=D[2]-E-.01));nr()}return}if(H.mode==="slide")c=c*.6+v*.4,Je.slide=Qt(o-(x[0]-s)/Yn*1.05,-.25,H.order.length-.75),je.slide=Je.slide,Ln.slide=0,gt=yn=!0;else if(H.mode==="orbit"||H.mode==="fit")Je.az-=v*.0075,je.az-=v*.0075,Je.pol=Qt(Je.pol-y*.005,.12,1.42),je.pol=Qt(je.pol-y*.005,.12,1.42),Ln.az=-v*.0075*30,gt=!0,H.spin=-v*.0075;else if(H.mode==="pan"){let S=Je.dist*.0011,T=Math.cos(Je.az),b=Math.sin(Je.az);Je.tx=Qt(Je.tx-(v*T+y*b*1.3)*S,-9,9),Je.tz=Qt(Je.tz-(-v*b+y*T*1.3)*S,-9,9),je.tx=Je.tx,je.tz=Je.tz,gt=!0}else H.mode==="walk"&&(Ue.ty+=v*.005,Ue.yaw+=v*.005,Ue.tp=Qt(Ue.tp+y*.0038,-.9,.7),Ue.pitch=Ue.tp,gt=!0)});let f=g=>{if(!e.has(g.pointerId))return;let m=e.get(g.pointerId);if(e.delete(g.pointerId),e.size<2&&(r=0),a){a=null;return}if(H.mode==="slide"){let x=o-Je.slide,v=Math.round(o);(Math.abs(x)>.16||Math.abs(c)>5)&&(v-=Math.sign(x||c)),v=Qt(v,0,H.order.length-1),t<8?H.onTap?.():H.onSlide?.(v),Je.slide=v,gt=!0;return}if((H.mode==="orbit"||H.mode==="fit")&&H.spin&&performance.now()-l<600&&(Je.az+=H.spin*7),H.spin=0,t<8&&e.size===0){let x=p(...m);if(!x)return;let v=x.L.rooms.find(y=>x.x>=y.r[0]&&x.x<=y.r[0]+y.r[2]&&x.z>=y.r[1]&&x.z<=y.r[1]+y.r[3]);H.mode==="walk"&&v&&Ue.room&&(v===Ue.room||v.z&&v.z===Ue.room.z)?(Ue.q.x=Qt(x.x,v.r[0]+.5,v.r[0]+v.r[2]-.5),Ue.q.z=Qt(x.z,v.r[1]+.5,v.r[1]+v.r[3]-.5),Ue.room=v,H.onRoom?.(v),gt=!0):H.onTap?.(v)}};n.addEventListener("pointerup",f),n.addEventListener("pointercancel",f),n.addEventListener("wheel",g=>{g.preventDefault(),!(H.mode==="walk"||H.mode==="slide"||H.mode==="none")&&(Je.dist=Qt(Je.dist*(1+g.deltaY*.001),H.zmin||26,H.zmax||170),gt=!0)},{passive:!1})}H.project=(n,e=H.cur)=>{let t=H.homes[He[e].id];return tr.set(n[0],n[1],n[2]),H.scene!=="city"&&t&&tr.set(n[0]-t.H.W/2+t.root.position.x,n[1],n[2]-t.H.D/2),tr.project(en),[(tr.x+1)/2*Yn,(1-tr.y)/2*Fi,tr.z<1]};function bf(n,e,t,s,i,r){let a=n-e;i[r]=i[r]||0;let o=-t*t*a-2*t*i[r];return i[r]+=o*s,n+i[r]*s}var Ic=n=>n*n*(3-2*n);H.idle=()=>!gt;function uu(n){let e=!1,t=Math.ceil(n/.009),s=n/t;for(let i=0;i<t;i++)for(let r in je)je[r]===Je[r]&&!Ln[r]||(je[r]=bf(je[r],Je[r],ff[r]||6.5,s,Ln,r),Math.abs(je[r]-Je[r])<1e-4&&Math.abs(Ln[r])<.001&&(je[r]=Je[r],Ln[r]=0),e=!0);(Ln.build||Ln.slide||Ln.pair)&&(yn=!0);for(let i in H.homes){let r=H.homes[i],a=r.S,l=r.i===H.cur||H.pair?Je.open:0,c=H.pair?0:H.level,h=(u,d,p)=>{if(u[d]===p)return;let f=u[d]<p?1:-1;u[d]+=f*n*1.55,(u[d]-p)*f>=0&&(u[d]=p),e=!0};r.levels.forEach((u,d)=>{h(a.cut,d,l>.5&&d===c?1:0),h(a.lift,d,l>.5&&d>c?1:0)}),h(a,"roof",l>.5?1:0)}if(Ue.on){let i=1-Math.exp(-n*5),r=Ue.p.distanceTo(Ue.q),a=Math.abs(Ue.yaw-Ue.ty);(r>.002||a>.001||Math.abs(Ue.pitch-Ue.tp)>.001)&&(Ue.p.lerp(Ue.q,i),Ue.yaw+=(Ue.ty-Ue.yaw)*i,Ue.pitch+=(Ue.tp-Ue.pitch)*i,e=!0)}for(let i of H.items)if(i.pop<1){i.pop=Math.min(1,i.pop+n*2.6);let r=i.pop;i.g.scale.setScalar(1-Math.pow(1-r,3)*Math.cos(r*7)),r===1&&i.g.scale.setScalar(1),e=yn=!0}return e}function pu(){let n=H.scene==="city";yi&&(yi.visible=n);for(let s in H.homes){let i=H.homes[s],r=H.order.indexOf(i.i),a=r<0?999:(r-je.slide)*36;if(H.pair){let g=H.pair.indexOf(i.i);a=g<0?999:(g?1:-1)*15*Math.cos(.6)}if(i.root.position.x=a,i.root.position.z=H.pair?-a*Math.tan(.6):0,i.root.visible=!n&&Math.abs(a)<34&&!H.hide,!i.root.visible)continue;let o=i.S,l=H.pair?1:i.i===H.cur?je.build:1,c=gn(0,.35,l),h=gn(.25,.6,l),u=gn(.55,.9,l),d=gn(.75,1,l);i.levels.forEach((g,m)=>{let x=Ic(o.cut[m]),v=Ic(o.lift[m]),y=gn(m*.18,.4+m*.18,l);g.g.position.y=g.y+v*5,g.g.visible=v<.985,g.up.scale.y=Math.max(.001,(1-x)*(l<1?gn(.3+m*.15,.65+m*.15,l):1)),g.up.visible=x<.995,g.cap.visible=x>.02||l<.7,g.low.scale.y=Math.max(.001,y),l<1?g.cap.position.y=(y-1)*Xt:g.cap.position.y=0;let S=i.levels[m+1]?o.lift[m+1]:o.roof;g.ceil.visible=x<.02&&S<.02&&l===1,g.furn.visible=!(g.hideF||!H.showFurn&&m===H.level)&&l>.5,g.furn.scale.y=Math.max(.001,l<1?gn(.5,.8,l):1),g.floor.visible=!0;for(let T of i.fade[m]){let b=1-v;T.transparent=T.userData.tr||b<1,T.opacity=(T.userData.op??1)*b,T.depthWrite=!T.userData.tr}});let p=Ic(o.roof),f=(1-p)*d;i.roof.position.y=i.roofY+p*3.2+(1-d)*5,i.roof.visible=f>.01,i.roof.children.forEach(g=>{g.material.transparent=f<1,g.material.opacity=f}),i.roofCast.visible=l>.9,i.levels.forEach(g=>g.cast.visible=l>.7)}if(Ue.on){let s=H.homes[He[H.cur].id];en.fov=68,en.position.set(Ue.p.x-s.H.W/2+s.root.position.x,Ue.p.y,Ue.p.z-s.H.D/2),en.rotation.set(Ue.pitch,Ue.yaw,0,"YXZ")}else{en.fov=je.fov;let s=Math.sin(je.pol);en.position.set(je.tx+Math.sin(je.az)*s*je.dist,je.ty+Math.cos(je.pol)*je.dist,je.tz+Math.cos(je.az)*s*je.dist),en.lookAt(je.tx,je.ty,je.tz)}en.near=Ue.on?.08:je.dist*.3,en.aspect=Yn/Fi,en.setViewOffset(Yn,Fi,0,Ue.on?0:je.shift,Yn,Fi),en.updateProjectionMatrix(),en.updateMatrixWorld();let e=H.pair?30:n?17:He[H.cur].id==="harbor"?21:18,t=tn.shadow.camera;t.right!==e&&(t.left=t.bottom=-e,t.right=t.top=e,t.near=5,t.far=130,t.updateProjectionMatrix(),yn=!0),vf()}H.frame=()=>{pu(),yn&&(vn.shadowMap.needsUpdate=!0),yn=!1,gt=!1,vn.render(si,en);for(let n of H.labels){let[e,t,s]=H.project(n.pos,n.home??H.cur),i=n.half??=(n.el.firstElementChild?.offsetWidth||60)/2+6;e>-40&&e<Yn+40&&(e=Math.min(Yn-i,Math.max(i,e))),n.el.style.transform=`translate(${e.toFixed(1)}px,${t.toFixed(1)}px)`,n.el.style.visibility=s?"":"hidden"}};H.settle=()=>{for(let n=0;n<400;n++)uu(.016);H.frame()};var $r=0;function mu(n){requestAnimationFrame(mu);let e=Math.min(.05,(n-su)/1e3||.016);if(su=n,H.onTick?.(e),H.stop)return;gt?($r=$r*.95+e*.05,$r>.027&&!H.lite&&n>9e3&&(H.lite=1,H.pr(1.35),$r=0,H.onSlow?.())):$r=0;let t=uu(e);H.homes&&Object.values(H.homes).some(s=>{let i=s.S;return i.roof>0&&i.roof<1})&&(gt=!0),(t||gt)&&(H.frame(),t&&(gt=!0))}function fu(n){let{SC:e,S:t,E:s,H:i,HOMES:r,THINGS:a,AG:o,$:l,$$:c,ui:h,ic:u,btn:d,top:p,seg:f,heart:g,thumb:m,arc:x,range:v,sw:y,cam:S,inside:T,mid:b,h0:E,labels:D,mids:k,LY:G,go:q,again:R,toast:B,usd:U,kk:le,clock:Se,five:ge,hrs:de,inch:ve,ft:Y,esc:ne,clamp:he,roll:L,fill:P,setHour:j,db:K,like:O,rooms:ie,total:X,mort:W,month:Z,fits:xe,NEEDS:me,DAYS:A,NOW:be,dates:J,VIEWS:Q,the:_e,sun:Pe,ACT:ce,face:Ce}=n,Re=(_,N,V={})=>`<div class="full">${_?`<h1 class="ti" style="margin:0 0 ${V.sub?6:16}px">${_}</h1>`:""}${V.sub?`<p class="mu" style="margin-bottom:18px">${V.sub}</p>`:""}${N}</div>${p(V.t||"",V.r||"")}${V.foot?`<div class="foot still">${V.foot}</div>`:""}`,fe=(_,N,V,te,ye)=>`<${te?"button":"div"} class="row"${te?` data-a="${te}"`:""}>${_?`<span class="ico">${u(_)}</span>`:""}<span class="g"><b>${N}</b>${V?`<div class="lb">${V}</div>`:""}</span>${ye??(te?u("next"):"")}</${te?"button":"div"}>`,Ee=(..._)=>`<div class="grp">${_.join("")}</div>`,$e=(_,N,V="")=>`<div class="fadeb still"></div>${V}<div style="position:absolute;left:24px;right:24px;bottom:calc(20px + var(--bot))"><h1 class="hero" style="margin:0 0 12px">${_}</h1>${N}</div>`,ot=_=>`<p style="font-size:17px;margin-bottom:22px;max-width:34ch">${_}</p>`,Ne=_=>_.split(" ")[0],Ke=(_=t.h)=>o[r[_].agent],Ge=()=>n.cur(),Kn=_=>_.replace(/^./,N=>N.toUpperCase()),Dn=[["Live a day before you visit.","Take the roof off and watch the sun cross every room, from breakfast to bedtime."],["Hear the road before you own it.","Each room has its own noise level, hour by hour, with the windows open or shut."],["Bring your own sofa.","Place your furniture at its real size. We even check that it gets through the door."]];e.intro=()=>{t.is??=0;let[_,N]=Dn[t.is];return{html:`${$e(_,`${ot(N)}<div style="display:flex;justify-content:center;margin-bottom:18px"><span class="dots">${Dn.map((V,te)=>`<i class="${te===t.is?"on":""}"></i>`).join("")}</span></div>${d(t.is<2?"Next":"Create my account","introgo","","next")}`,p("",'<button class="pill" style="padding:0 16px" data-a="go:signin">Skip</button>'))}`,in(){t.h=0,s.Q.build=1;let V=t.is;if(s.view({scene:"home",home:0,level:0,open:1,mode:"orbit",furn:V!==2,shift:b(.33),cam:T(V===2?{pol:.42,az:.1}:{pol:.74})}),s.clearItems(),V===0&&(s.paint(null),j(9)),V===1){j(8.25);let te={},ye=r[0].levels[0].rooms;ye.forEach(we=>{let De=he((K(0,we.id,8.25,!0)-30)/26,0,1);te[we.id]=`rgba(${30+187*De|0},${96-24*De|0},${116-88*De|0},${.3+.45*De})`}),s.paint(te),D(ye.filter(we=>we.r[2]*we.r[3]>10.5).map(we=>({pos:k(we),html:`<span class="tag">${K(0,we.id,8.25,!0)} dB</span>`})))}V===2&&(D([]),s.paint(null),j(12.5),s.addItem("sofa","living"),s.addItem("piano","kitchen"))},frame(V){t.is===0&&j(t.hour>17.5?8:t.hour+V*1.1),s.Q.az+=V*.03,s.dirty()},leave(){s.showFurn=!0}}},ce.introgo=()=>{t.is<2?(t.is++,R(),c(".scr>*",h).forEach(_=>_.style.animation="up .5s var(--sp) both")):(t.is=0,q("signin"))};let Yt={apple:'<svg class="lg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>',google:'<svg class="lg" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.69-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>'},Rt=_=>`<button class="btn two ssob" data-a="joinx:${_}" aria-haspopup="dialog">${Yt[_]}<span>Continue with ${Kn(_)}</span></button>`,st=()=>{t.known?(t.join=0,t.joined=1,t.out=0,q("homes"),B("Welcome back")):(t.join=1,q("setup"))},wt=[["Sam Carter","sam@example.com"],["Sam Carter, work","sam.work@example.com"]],se="k7x2dq@private.example.com",Un='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1.500M15 9v1.500M12 9v4h-1M9 15.500c1.700 1.400 4.300 1.400 6 0"/></svg>',hn=_=>{let N=`<button class="rd" data-a="ssox" aria-label="Close">${u("x")}</button>`;return _==="apple"?`<div class="ssoh">${Yt.apple}<b class="g">Sign in with Apple</b>${N}</div><p style="margin:0 4px 14px">${t.known?"Sign in to":"Create"} your Daylong account with the Apple Account on this phone.</p><div class="grp"><div class="row"><span class="g"><span class="lb">Name</span><br><b>${wt[0][0]}</b></span></div>${[["Share my email",wt[0][1]],["Hide my email","Forwards to your inbox"]].map(([V,te],ye)=>`<button class="row" data-a="ssomail:${ye}" aria-pressed="${!ye}"><span class="g"><b>${V}</b><div class="lb">${te}</div></span><span class="ck ${ye?"":"on"}">${u("check")}</span></button>`).join("")}</div>${d("Continue with Face ID","ssoface")}`:`<div class="ssoh">${Yt.google}<b class="g">Sign in with Google</b>${N}</div><div class="ti" style="margin:4px 4px 4px">Choose an account</div><p class="mu" style="margin:0 4px 14px">to continue to Daylong</p><div class="grp">${wt.filter(Boolean).map(([V,te],ye)=>`<button class="row" data-a="ssopick:${ye}"><span class="av">${ne(V.split(" ").map(we=>we[0]).join("").slice(0,2))}</span><span class="g"><b>${V}</b><div class="lb">${te}</div></span>${u("next")}</button>`).join("")}<button class="row" data-a="ssoother"><span class="ico" style="width:48px;height:48px">${u("plus")}</span><span class="g"><b>Use another email</b></span></button></div>`},ut="",dn=0,bn=_=>{let N=l("#sso");!N||N.classList.contains("off")||(N.classList.add("off"),N.inert=!0,c(".scr>*",h).forEach(V=>{V!==N&&(V.inert=!1)}),l(_||N.dataset.from||`[data-a="joinx:${ut}"]`)?.focus({preventScroll:!0}),setTimeout(()=>N.remove(),280))},wi=(_,N,V)=>{let te=l("#sso"),ye=l(".sheet",te);!ye||ye.dataset.run||(ye.dataset.run=1,ye.innerHTML=`<div class="ssow" role="status"><div class="ssof">${ut==="apple"?Un:Yt.google}</div><div class="mid">${N}</div></div>`,setTimeout(()=>{!te.isConnected||te.inert||(l(".ssow",ye).classList.add("ok1"),l(".ssof",ye).innerHTML=u("check"),l(".mid",ye).textContent=V,setTimeout(()=>{!te.isConnected||te.inert||n.name!=="signin"||(t.known||(t.me.e=_,t.me.n||="Sam Carter"),st())},750))},1500))};ce.ssox=()=>bn(),ce.ssoother=()=>bn("#em"),ce.ssomail=_=>{dn=+_,c('#sso [data-a^="ssomail"]').forEach((N,V)=>{N.setAttribute("aria-pressed",V===dn),l(".ck",N).classList.toggle("on",V===dn)})},ce.ssoface=()=>wi(dn?se:wt[0][1],"Face ID","Signed in"),ce.ssopick=_=>wi(wt[+_][1],"Signing you in","Signed in"),document.addEventListener("keydown",_=>{_.key==="Escape"&&bn()}),e.signin=()=>({html:Re("Sign in or join",`<form id="sf"><input class="in" id="em" type="email" autocomplete="off" placeholder="you@example.com" aria-label="Email" value="${ne(t.me.typed||"")}"><p class="no" id="ee" style="min-height:26px;padding:8px 22px 0;font-size:14px"></p></form><div style="margin-top:6px">${Rt("apple")}</div><div style="margin-top:10px">${Rt("google")}</div><p class="lb" style="margin-top:20px">By continuing you accept the <button data-a="go:legal" style="text-decoration:underline;font-weight:600">terms and privacy notes</button>.</p>`,{sub:"No password to remember. We send a code instead.",foot:d("Send me a code","sendcode","","send")}),in(){l("#sf").onsubmit=_=>{_.preventDefault(),ce.sendcode()}}}),ce.sendcode=()=>{let _=l("#em").value.trim();if(!/^\S+@\S+\.\S+$/.test(_)){l("#ee").textContent=_?"Enter a valid email address.":"Enter your email address.",l("#em").focus();return}t.me.typed=t.me.e=_,t.cd="",_n=0,q("code")},ce.joinx=_=>{if(l("#sso"))return;wt[0]=t.known?[t.me.n,t.me.e]:["Sam Carter","sam@example.com"],wt[1]=t.known?null:["Sam Carter, work","sam.work@example.com"],ut=_,dn=0;let N=document.createElement("div");N.id="sso",N.className="still",N.innerHTML=`<button class="scrim" data-a="ssox" tabindex="-1" aria-label="Close"></button><div class="sheet" role="dialog" aria-modal="true" aria-label="Sign in with ${Kn(_)}" tabindex="-1">${hn(_)}</div>`,c(".scr>*",h).forEach(V=>{V.inert=!0}),l(".scr",h).append(N),l(".sheet",N).focus({preventScroll:!0})},e.code=()=>(t.cd??="",{html:Re("Enter the code",`<div class="dg" id="dg"></div><p class="lb" id="cx" style="margin:14px 2px 18px"></p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${[1,2,3,4,5,6,7,8,9,"",0,"x"].map(_=>_===""?"<span></span>":`<button class="btn two" style="font-size:24px;height:62px" data-a="key:${_}" aria-label="${_==="x"?"Delete":_}">${_==="x"?u("back"):_}</button>`).join("")}</div><div style="margin-top:12px">${d("Send it again","resend","tx")}</div>`,{sub:`We sent six digits to ${ne(t.me.typed||t.me.e)}.`}),in(){(!_n||Date.now()-_n>6e5)&&(_n=Date.now()+3e4),this.d(),Gi()},d(){l("#dg").innerHTML=[0,1,2,3,4,5].map(_=>`<span class="${_===t.cd.length?"cur":""}">${t.cd[_]||""}</span>`).join("")}}),ce.key=_=>{_==="x"?t.cd=t.cd.slice(0,-1):t.cd.length<6&&(t.cd+=_),l("#dg").innerHTML=[0,1,2,3,4,5].map(N=>`<span class="${N===t.cd.length?"cur":""}">${t.cd[N]||""}</span>`).join(""),t.cd.length===6&&setTimeout(()=>{n.name==="code"&&(t.cd="",_n=0,t.known?st():q("hello",{replace:1}))},350)};let Nn=0,_n=0,Gi=()=>{clearInterval(Nn);let _=()=>{let N=l("#cx"),V=l("[data-a=resend]");if(!N||n.name!=="code")return clearInterval(Nn);let te=Math.max(0,Math.ceil((_n-Date.now())/1e3));N.textContent=te?`You can ask for a new code in ${te} s.`:"Didn't get it? Check your spam folder.",V.disabled=te>0,te||clearInterval(Nn)};_(),Nn=setInterval(_,500)};ce.resend=()=>{t.cd="",_n=Date.now()+3e4,R(),B("New code sent")},e.hello=()=>({html:Re("What is your name?",`<form id="hf"><input class="in" id="hn" autocomplete="off" maxlength="40" placeholder="Full name" aria-label="Full name" value="${t.me.typed?"":ne(t.me.n)}"><p class="no" id="he" style="min-height:26px;padding:8px 22px 0;font-size:14px"></p></form>`,{sub:"Agents see it when you book a visit.",foot:d("Continue","helloq","","next")}),in(){l("#hf").onsubmit=_=>{_.preventDefault(),ce.helloq()}}}),ce.helloq=()=>{let _=l("#hn").value.trim();if(_.length<2)return l("#he").textContent="Enter your name.";t.me.n=_,t.join=1,q("setup")};let kn=_=>{let N=2e5,V=12e5;for(let te=0;te<24;te++){let ye=(N+V)/2;W(ye,t.deposit)+ye*.0175/12+260>_?V=ye:N=ye}return N};e.budget=()=>({html:Re("What can you pay a month?",`<div id="bm" style="font-size:60px;font-weight:600;letter-spacing:-.03em;line-height:1.1"></div>${v("mo",2e3,6500,50,t.budget)}<div class="grp" style="margin-top:22px;padding:18px 16px"><p class="lb">With ${t.deposit}% down, that buys up to</p><div class="ti" id="bp" style="margin-top:4px"></div><p class="lb" id="bn" style="margin-top:6px"></p></div>`,{sub:"Everything included: tax, insurance, power and repairs.",foot:d("Next",t.join?"go:allow":"usebudget","","next")}),in(){let _=()=>{let N=kn(t.budget);L(l("#bm"),t.budget),L(l("#bp"),N);let V=r.filter(te=>X(te)<=t.budget).length;l("#bn").textContent=V?`${V} of 4 homes here cost less than this in real life.`:"No home here fits yet. Raise it a little, or wait for the next one.",t.f.price=he(Math.round(N/1e4)*10,400,900)};l("#mo").oninput=N=>{t.budget=+N.target.value,P(N.target),_()},_()}}),ce.usebudget=()=>{n.applyFilter(),q("homes")};let Si=[["fit","bell","A home fits your day","Two or three a month"],["price","tag","A price drops","Only for homes you kept"],["visit","cal","A visit is coming up","With the time to leave"],["maya","people","Maya keeps a home","Or disagrees with you"],["offer","doc","Answers and papers","The moment they land"]];e.allow=()=>({html:Re("What should we tell you about?",Ee(...Si.map(([_,N,V,te])=>fe(N,V,te,"",y("nt:"+_,t.notif[_],V)))),{sub:"No alerts between 9 pm and 8 am.",foot:d("Show me homes","joined","","home")})}),ce.nt=_=>{t.notif[_]=!t.notif[_];let N=l(`[data-a="nt:${_}"]`);N.classList.toggle("on",t.notif[_]),N.setAttribute("aria-checked",t.notif[_])},ce.joined=()=>{t.join=0,t.joined=1,t.out=0,t.known=1,n.applyFilter();let _=s.order.length;q("homes"),B(_?`${_} home${_>1?"s":""} in your budget`:"Nothing in budget yet")};let On=[[/quiet|silent|calm|sleep/i,"Quiet bedroom at night",_=>K(_,"main",23,!0)<=30],[/sun|light|bright|morning/i,"Morning sun in the kitchen",_=>me.sun[1](_)],[/work|commute|close|near|desk/i,"Under 25 min to work",_=>r[_].commute<25],[/piano|sofa|big room|space/i,"Room for the piano",_=>me.piano[1](_)],[/repair|new|modern/i,"No big repairs soon",_=>me.low[1](_)],[/tree|garden|outside|nature/i,"Trees outside",_=>_===0||_===2],[/city|downtown|flat|apartment/i,"In the middle of town",_=>_===3||_===1],[/pool/i,"A pool",_=>_===0]];e.search=()=>({html:`<div class="full tab"><h1 class="ti" style="margin:0 0 14px">Search</h1><input class="in" id="q" autocomplete="off" placeholder="Quiet, sunny, under $600k" aria-label="Search homes" value="${ne(t.q||"")}"><div class="sc" style="margin-top:12px">${["Quiet at night","Sunny kitchen","Under $600k","Close to work","No big repairs","Trees outside"].map(_=>`<button class="ch" data-a="qq:${_}">${_}</button>`).join("")}</div><div id="qr" style="margin-top:18px"></div></div>`,in(){let _=l("#q");_.oninput=()=>{t.q=_.value,this.u()},_.onkeydown=N=>{N.key==="Enter"&&_.blur()},this.u()},u(){let _=(t.q||"").trim(),N=On.filter(ke=>ke[0].test(_)),V=_.match(/\$?\s?(\d{3})\s?k/i)||_.match(/\$?\s?(\d{3}),?000/),te=V?+V[1]*1e3:0,ye=r.map((ke,qe)=>qe).filter(ke=>_.length>2&&(r[ke].name+" "+r[ke].street).toLowerCase().includes(_.toLowerCase())),we=r.map((ke,qe)=>qe).filter(ke=>(!te||r[ke].price<=te)&&N.every(qe=>qe[2](ke)));ye.length?we=ye:_&&!N.length&&!te&&(we=[]);let De=[...N.map(ke=>ke[1]),...te?["Under "+le(te)]:[]];l("#qr").innerHTML=_?we.length?`<p class="mu" style="margin-bottom:4px">${we.length} home${we.length>1?"s":""}${De.length?` with ${De.join(", ").toLowerCase()}`:""}</p>${we.map(ke=>rn(ke,r[ke].truth)).join("")}`:`<div class="mid" style="margin-top:16px">Nothing in Portland matches that.</div><p class="mu" style="margin:6px 0 16px">${N.length+(te?1:0)>1?"Try removing one of your filters.":"Try words like quiet, sunny, close to work or under $600k."}</p>${d("Clear it","qq:","two")}`:`<h3 style="margin-top:4px">Looked at lately</h3>${(t.recent||[0,3]).map(ke=>rn(ke,`${r[ke].beds} bed, ${r[ke].commute} min to work`)).join("")}`}});let rn=(_,N)=>`<button class="row" data-a="open:${_}">${m(_)}<span class="g"><span class="mid">${r[_].name}</span><br><b>${U(r[_].price)}</b><div class="lb" style="margin-top:2px">${N}</div></span></button>`;ce.qq=_=>{t.q=_,l("#q").value=_,e.search.r?.(),R()},e.partner=()=>{if(t.maya===!1)return{html:Re("Share your search",'<p class="mu">Two people, one list. You both save homes, leave notes and see where you disagree.</p>',{foot:d("Invite Maya again","maya","","people")})};let _=[...t.saved],N=[0,1,3],V=_.filter(te=>N.includes(te));return{html:Re("You and Maya",`<div style="display:flex;align-items:center;margin-bottom:20px"><span class="av mepic" style="width:64px;height:64px;font-size:20px;z-index:1">${Ce()}</span><span class="av" style="width:64px;height:64px;font-size:20px;margin-left:-12px;background:var(--sf2);color:var(--ink);outline:3px solid var(--sf)">M</span><p style="margin-left:14px;flex:1">You agree on ${V.length} home${V.length===1?"":"s"}.</p></div><h3>You both kept</h3>${V.length?V.map(te=>rn(te,t.partner[te]||"No notes yet")).join(""):'<p class="mu">Nothing yet. Keep a home Maya likes and it shows up here.</p>'}<h3>Worth talking about</h3>${Ee(fe("ear","The road at Alder Court","You: fine with it. Maya: not in bedroom two.","open:0:listen"),fe("tag","The fee at Harbor Nine","You: fine. Maya: too much for a lobby.","open:3:cost"))}<h3>Only Maya kept</h3>${N.filter(te=>!_.includes(te)).map(te=>rn(te,"Tap to see what she sees")).join("")||`<p class="mu">Nothing you haven't kept too.</p>`}<div style="margin-top:18px">${d("Stop sharing with Maya","nomaya","tx")}</div>`)}},ce.nomaya=()=>n.ask("Stop sharing with Maya?","She keeps her own list, but no longer sees yours.","Stop sharing","nomayaok"),ce.nomayaok=()=>{t.maya=!1,R(),B("Sharing is off")},ce.maya=()=>{t.maya=!0,R(),n.feed("people","Maya joined again","You both see the same saved homes.","go:partner",1),B("Maya is back in")},e.photos=()=>({html:Re(`${i().name}, hour by hour`,Q[t.h].map(([_,N,V],te)=>`<button class="big" style="margin-bottom:12px" data-a="shot:${te}"><img src="img/v${t.h}-${_}.jpg" alt="${V} at ${Se(N)}"><span class="cap"><span>${V}</span><span>Dec 26, ${Se(N)}</span></span></button>`).join(""),{sub:"Views from the model. No wide lens, no added light.",r:g(),foot:d("Walk in yourself","go:walk","","walk")})}),e.plan=()=>{let _=i(),N=he(t.pl??0,0,_.levels.length-1);t.pl=N;let V=s.home(t.h).levels[N],te=353,ye=te/(_.W+.6),we=t.pr&&V.rooms.some(Oe=>Oe.id===t.pr)?t.pr:V.rooms[0].id,De=V.rooms.find(Oe=>Oe.id===we),ke=s.sunMap(t.h,N,t.doy).rooms[we],qe=Oe=>((Oe+.3)*ye).toFixed(1);return{html:Re("Floor plan",`${_.levels.length>1?`<div style="margin-bottom:16px">${f("pl",[["Downstairs","pl:0"],["Upstairs","pl:1"]],N)}</div>`:""}<svg viewBox="0 0 ${te} ${((_.D+.6)*ye).toFixed(0)}" style="width:100%;display:block;overflow:visible">${V.rooms.map(Oe=>`<rect data-a="pr:${Oe.id}" class="hit" style="cursor:pointer;transition:fill .3s" x="${qe(Oe.r[0])}" y="${qe(Oe.r[1])}" width="${(Oe.r[2]*ye).toFixed(1)}" height="${(Oe.r[3]*ye).toFixed(1)}" fill="${Oe.id===we?"var(--sf2)":"transparent"}"/>`).join("")}
 <g fill="none" stroke="var(--mut)" stroke-width="1" opacity=".6">${V.foot.map(Oe=>`<rect x="${qe(Oe[0])}" y="${qe(Oe[2])}" width="${((Oe[1]-Oe[0])*ye).toFixed(1)}" height="${((Oe[3]-Oe[2])*ye).toFixed(1)}" rx="3"/>`).join("")}</g><g fill="var(--ink)">${V.occ.filter(Oe=>Oe[2]<.1&&Oe[3]>.5&&Oe[0]>=-.3&&Oe[1]<=_.W+.3).map(Oe=>`<rect x="${qe(Oe[0])}" y="${qe(Oe[4])}" width="${Math.max(3,(Oe[1]-Oe[0])*ye).toFixed(1)}" height="${Math.max(3,(Oe[5]-Oe[4])*ye).toFixed(1)}"/>`).join("")}</g>
 <g fill="var(--sf)" stroke="var(--ink)" stroke-width="1.2">${V.win.map(Oe=>Oe.hz?`<rect x="${qe(Oe.a)}" y="${qe(Oe.ln-.07)}" width="${((Oe.b-Oe.a)*ye).toFixed(1)}" height="${(.14*ye).toFixed(1)}"/>`:`<rect x="${qe(Oe.ln-.07)}" y="${qe(Oe.a)}" width="${(.14*ye).toFixed(1)}" height="${((Oe.b-Oe.a)*ye).toFixed(1)}"/>`).join("")}</g></svg>
 <div class="grp" style="margin-top:20px;padding:16px"><div class="mid">${De.n}</div><div class="ti" style="margin:4px 0 12px">${Y(De.r[2])} by ${Y(De.r[3])}</div><div style="display:flex;gap:22px"><span><b>${de(ke?.hours||0)}</b><div class="lb">sun today</div></span><span><b>${K(t.h,De.id,8.25,!1)} dB</b><div class="lb">at its loudest</div></span><span><b>${Y(_.levels[N].h)}</b><div class="lb">ceiling</div></span></div></div><p class="lb">Tap a room to measure it.</p>`,{r:`<button class="rd" data-a="go:units" aria-label="Units">${u("ruler")}</button>`,foot:d(`Stand in ${_e(De.n)}`,`stand:${we}`,"","walk")})}},ce.pl=_=>{t.pl=+_,R()},ce.pr=_=>{t.pr=_,R()},ce.stand=_=>{t.wr=_,q("walk")};let zn=[[["Bakery",-2.4,3.4,6],["Primary school",-4.9,1.1,9],["Park",-1.6,6.2,12],["Tram",-1.5,1.4,11]],[["Grocery",3.3,-.6,4],["Coffee",1.2,-.7,3],["Tram",3.1,-2.4,6],["Library",.5,-2.7,10]],[["Trailhead",-7.9,-4.4,5],["Farm shop",-5.1,-3.6,18],["Bus",-4.5,-5.7,14]],[["River path",7.6,4.6,2],["Grocery",3.4,3.2,3],["Tram",5,5,4],["Gym",6.6,2.6,5]]];e.area=()=>{let _=i(),N=zn[t.h];return{html:`${p("",g())}<div class="sheet"><div class="mid" style="margin:4px 4px 0">Around ${_.name}</div><p style="margin:4px 4px 8px">${["Family streets, and one road that never fully stops.","Everything on foot, and the noise that comes with it.","Trees, gravel, and a shop you drive to.","River on one side, trams on the other."][t.h]}</p>${N.map(V=>`<div class="row" style="padding:10px 4px"><span class="g"><b>${V[0]}</b></span><span class="lb" style="font-size:15px">${V[3]} min on foot</span></div>`).join("")}<div style="margin-top:12px">${d("Walk it at another hour","areahour","two","sun")}</div></div>`,in(V){s.view({scene:"city",mode:"pan",shift:b(.27),cam:{az:.55,pol:.86,dist:30,tx:_.map[0],ty:0,tz:_.map[1]+.4}}),s.zmin=16,s.zmax=90,!V&&Pe(t.hour,t.doy).alt<4&&j(14),D([{c:"pin",pos:[_.map[0],_.id==="harbor"?1.5:.4,_.map[1]],html:`<span class="tag on">${_.name}</span>`},...N.map(te=>({pos:[te[1],.35,te[2]],html:`<span class="tag">${te[0]}</span>`}))])}}},ce.areahour=()=>{let _=[9,13,16,20],N=_.find(V=>V>t.hour+.2)??9;j(N),B(`The area at ${Se(N)}`)};let ai=[[[2009,412],[2016,538],[2021,744],[2026,859],[2026.9,845]],[[2004,268],[2013,371],[2020,545],[2026.6,625],[2026.95,612]],[[2016,295],[2022,431],[2026.8,468]],[[2021,488],[2024,512],[2026.7,539]]],M=[["Listed 34 days ago at $859,000. Dropped once.","The last owner stayed five years.","Two visits last week, no offers."],["Listed 58 days ago at $625,000. Dropped once.","Bought in 2020 and never rewired.","One offer fell through in November."],["Listed 19 days ago. No drop yet.","Built and lived in by the seller.","Homes on this road sell about twice a year."],["Listed 41 days ago. No drop yet.","Third home for sale in this building this year.","The building fee rose 9% last year."]];e.history=()=>{let _=ai[t.h],N=353,V=190,te=_[0][0],ye=2027,we=_.reduce((Fe,rt)=>Math.max(Fe,rt[1]),0)*1.12,De=Fe=>12+(Fe-te)/(ye-te)*(N-56),ke=Fe=>V-26-Fe/we*(V-60),qe="M"+De(_[0][0])+" "+ke(_[0][1]);for(let Fe=1;Fe<_.length;Fe++)qe+=`H${De(_[Fe][0]).toFixed(1)}V${ke(_[Fe][1]).toFixed(1)}`;qe+=`H${De(2027)}`;let Oe=_.at(-1);return{html:Re("Price history",`<svg viewBox="0 0 ${N} ${V}" style="width:100%;display:block;overflow:visible"><path d="M12 ${V-26}H${N}" stroke="var(--line)"/><path d="${qe}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${De(2027)}" cy="${ke(Oe[1])}" r="6.5" fill="var(--ink)"/><g font-size="13" font-weight="600" fill="var(--ink)">${_.slice(0,-2).map(Fe=>`<text x="${De(Fe[0])}" y="${ke(Fe[1])-10}">$${Fe[1]}k</text><text x="${De(Fe[0])}" y="${V-6}" fill="var(--mut)" font-weight="500">${Fe[0]}</text>`).join("")}<text x="${De(2027)+2}" y="${ke(Oe[1])-14}" text-anchor="end">$${Oe[1]}k now</text></g></svg><h3>What it tells you</h3>${M[t.h].map(Fe=>`<p style="padding:11px 0;border-bottom:1px solid var(--line)">${Fe}</p>`).join("")}<h3>Similar homes, sold this year</h3>${Ee(...[[.945,"Four streets away",61],[.972,"Same age, smaller garden",33],[.99,"Same street",22]].map(([Fe,rt,Ct])=>fe("",le(r[t.h].price*Fe),`${rt}, sold in ${Ct} days`)))}`,{r:g(),foot:d("Use this in an offer","go:offer","","tag")})}},e.lender=()=>{let _=i(),N=kn(t.budget),V=N>=_.price;return{html:Re("What you can borrow",`<div style="font-size:54px;font-weight:600;letter-spacing:-.03em;line-height:1.1" id="lb"></div><p class="mu" style="margin:4px 0 18px">for a home, at ${U(t.budget)} a month with ${t.deposit}% down.</p><div class="bar"><i style="width:${Math.min(100,_.price/Math.max(N,_.price)*100)}%"></i></div><p style="margin:12px 0 20px">${V?`${_.name} fits, with ${U(N-_.price)} to spare.`:`${_.name} is ${U(_.price-N)} above that. Raise the deposit, or offer less.`}</p>${Ee(fe("doc","Loan letter","Shows sellers you can pay. Good for 90 days.","lend",""),fe("ruler","Monthly limit",U(t.budget),"go:budget"),fe("chat","Talk to a lender","Usually answers the same day","lendc"))}<p class="lb">Estimates only. This is not financial advice.</p>`,{foot:d("Add the letter to my papers","lend","","doc")}),in(){L(l("#lb"),N)}}},e.bone=()=>{t.bn=he(t.bn||0,0,i().bones.length-1);let _=i(),N=_.bones[t.bn],V=N[2]/N[3],te=Math.max(0,N[3]-N[2]),ye=`Ask when the ${N[0].toLowerCase()} was last looked at. It's ${N[2]} years old.`,we=t.asks[t.h]?.has(ye);return{html:`<div class="fadet still"></div>${p("",g())}<div class="ttx" style="position:absolute;left:22px;right:22px;top:calc(var(--top) + 60px)"><div class="hero">${N[0]}</div><p style="font-size:17px;margin-top:8px;font-weight:500">${N[1]}, ${N[2]} years old</p></div><div class="sheet"><div style="display:flex;justify-content:space-between;margin:4px 4px 8px"><b>${te?`About ${te} years left`:"Past its usual life"}</b><span class="mu">lasts ${N[3]}</span></div><div class="bar ${V>.85?"w":""}" style="margin:0 4px"><i style="width:${Math.min(100,V*100)}%"></i></div><div style="display:flex;gap:24px;margin:18px 4px"><span><b class="mid">${N[4]?U(N[4]):"Shared"}</b><div class="lb">to replace</div></span><span><b class="mid">${N[4]?U(N[4]/Math.max(2,te)/12):"In the fee"}</b><div class="lb">to save a month</div></span><span><b class="mid">${2026+te}</b><div class="lb">likely year</div></span></div><p style="margin:0 4px 16px">${V>.85?"Good reason to offer less. Get one quote before you talk price.":"Nothing to do yet. Just know it is coming."}</p>${d(we?"On your visit list":"Ask about it at the visit","askb",we?"two":"",we?"check":"plus")}</div>`,q:ye,in(De){let ke=_.levels.length>1,qe=N[5];De||s.view({scene:"home",home:t.h,open:ke||t.bn===0?0:1,mode:"orbit",shift:b(.4),cam:S({z:.42,c:{pol:.92,az:.5,tx:(qe[0]-_.W/2)*.8,ty:Math.min(qe[1],3),tz:(qe[2]-_.D/2)*.8}})}),D([{pos:qe,html:`<span class="tag ${V>.85?"w":"i"}">${N[0]}</span>`}])}}},ce.askb=()=>{let _=i().bones[t.bn],N=`Ask when the ${_[0].toLowerCase()} was last looked at. It's ${_[2]} years old.`,V=t.asks[t.h]??=new Set;V.has(N)?V.delete(N):V.add(N),B(V.has(N)?"Added to your visit list":"Taken off the list"),R()},e.share=()=>{t.sh??=t.hour;let _="daylong.example/"+i().id;return{html:Re("Send it to Maya",`<div class="big" style="margin-bottom:16px"><img src="img/v${t.h}-living.jpg" alt=""><span class="cap"><span>${i().name}</span><span>${le(i().price)}</span></span></div><textarea class="in" id="sn" rows="3" aria-label="Note">Look at the light in the living room. Then listen to the road.</textarea><h3>It opens at</h3>${f("sh",[["Breakfast","sh:8.5"],["Midday","sh:12.5"],["Evening","sh:17"]],t.sh<10?0:t.sh<15?1:2)}<h3>Or send a link</h3>${Ee(fe("share","Copy link",`Anyone with it can open ${i().name}`,"copylink"))}`,{foot:d("Send to Maya","sent2","","send")})}},ce.sh=_=>{t.sh=+_,R()},ce.sent2=()=>{let _=i().name;t.partner[t.h]="Sent to Maya just now",n.feed("people",`${_} sent to Maya`,"She can walk in right away.","go:partner",1),q("detail",{back:1}),B("Sent. She can walk in right away.");let N=t.h;setTimeout(()=>{t.partner[N]=["Maya loves the kitchen","Maya likes the brick","Maya wants the pond","Maya isn't sure about the fee"][N],n.feed("people",`Maya looked at ${_}`,t.partner[N]+".","go:partner")},7e3)},ce.copylink=()=>{let _="https://daylong.example/"+i().id;Promise.resolve().then(()=>navigator.clipboard.writeText(_)).then(()=>B("Link copied"),()=>B("Copying is not available here"))},e.agentp=()=>{let _=Ke();return{html:Re("",`<div style="display:flex;flex-direction:column;align-items:center;text-align:center;margin-bottom:22px"><span class="av" style="width:104px;height:104px;font-size:34px;margin-bottom:14px">${_.i}</span><h1 class="ti">${_.n}</h1><p class="mu" style="margin-top:4px">Looks after ${i().name}</p></div><div class="rowb" style="margin-bottom:18px">${d("Message","go:chat","two","chat")}${d("Ask for a call","callme","two","phone")}</div>${Ee(fe("cal","Free for visits","Mon to Sat, 8 am to 6 pm"),fe("chat","Usually answers","Within two hours"),fe("people","Works for the seller","They represent the owner of this home"))}<h3>Also with ${Ne(_.n)}</h3>${r.map((N,V)=>V).filter(N=>r[N].agent===r[t.h].agent&&N!==t.h).map(N=>rn(N,r[N].truth)).join("")}`)}},e.measure=()=>{t.nw??={n:"",pic:"sofa",w:1.8,d:.8,h:.8};let _=t.nw;return{html:Re("Add a piece",`<div class="sc">${[["sofa","Sofa"],["bed","Bed"],["table","Table"],["desk","Desk"],["piano","Piano"],["cot","Cot"]].map(([V,te])=>`<button class="tile ${_.pic===V?"on":""}" style="width:104px" data-a="np:${V}"><span class="im"><img src="img/t-${V}.webp" alt=""></span><i class="tk">${u("check")}</i><b>${te}</b></button>`).join("")}</div><h3>What do you call it?</h3><input class="in" id="nn" autocomplete="off" maxlength="22" placeholder="The green armchair" aria-label="Name" value="${ne(_.n)}"><h3>How big is it?</h3>${Ee(...[["w","Wide"],["d","Deep"],["h","Tall"]].map(([V,te])=>fe("",te,"","",`<span class="st"><button data-a="nz:${V}:-1" aria-label="Less">\u2212</button><b>${ve(_[V])} in</b><button data-a="nz:${V}:1" aria-label="More">+</button></span>`)))}`,{sub:"Pick the closest shape, then fix the size.",foot:d("Save and try it","nsave","","check")}),in(){l("#nn").oninput=V=>_.n=V.target.value}}},ce.np=_=>{t.nw.pic=_;let N=a[_];Object.assign(t.nw,{w:N.w0,d:N.d0,h:N.h}),R()},ce.nz=(_,N)=>{t.nw[_]=he(t.nw[_]+N*.0508,.3,3.2),R()},ce.nsave=()=>{let _=t.nw,N=a[_.pic],V="own"+Date.now().toString(36);a[V]={n:_.n.trim()||"My "+_.pic,pic:_.pic,w:_.w,d:_.d,h:_.h,w0:N.w0,d0:N.d0,parts:N.parts,make:N.make,own:1},t.nw=null,q("fit"),setTimeout(()=>{n.name==="fit"&&s.addItem(V,"living")},700)},e.things=()=>({html:Re("Your things",Object.entries(a).map(([_,N])=>`<div class="grp" style="padding:8px 14px 10px;margin-bottom:10px"><div style="display:flex;align-items:center;gap:10px"><img src="img/t-${N.pic||_}.webp" alt="" style="width:84px;height:62px;object-fit:contain"><b style="flex:1">${ne(N.n)}</b>${N.own?`<button class="rd" data-a="tdel:${_}" aria-label="Remove">${u("bin")}</button>`:""}</div><div style="display:flex;justify-content:space-between;gap:8px;margin-top:4px">${[["w","Wide"],["d","Deep"]].map(([V,te])=>`<span><span class="lb" style="display:block;margin:0 0 4px 12px">${te}</span><span class="st"><button data-a="sz:${_}:${V}:-1" aria-label="Less">\u2212</button><b>${ve(N[V])} in</b><button data-a="sz:${_}:${V}:1" aria-label="More">+</button></span></span>`).join("")}</div></div>`).join("")+d("Add a piece","go:measure","two","plus"),{sub:"Measure once. We check every doorway and every wall.",foot:d("Try them in "+i().name,"go:fit","","sofa")})}),ce.tdel=_=>n.ask("Remove this piece?",`${ne(a[_].n)} and its measurements will be removed.`,"Remove",`tdelok:${_}`),ce.tdelok=_=>{delete a[_],R()},e.onsite=()=>{let _=Ge(),N=r[_.h],V=_.h===0?"bed2":"living",te=K(_.h,V,_.t,!0);return{html:Re(`You're at ${N.name}`,`<div class="big" style="margin-bottom:16px"><img src="img/v${_.h}-living.jpg" alt=""><span class="cap"><span>${N.street}</span></span></div><div class="grp" style="padding:16px"><div class="mid">Open the ${_.h===0?"front bedroom":"living room"} window.</div><p style="margin:6px 0 14px">We said ${te} dB, about as loud as ${O(te)}. What do you hear?</p>${f("hear",[["Quieter","hr:0"],["Like that","hr:1"],["Louder","hr:2"]],_.hr??1)}</div><h3>Check while you're here</h3>${_.L.map((ye,we)=>`<button class="row" data-a="chk:${we}"><span class="ck ${_.c.has(we)?"on":""}">${u("check")}</span><span class="g">${ye}</span></button>`).join("")}<h3>Notes to yourself</h3><textarea class="in" id="vn" rows="3" placeholder="Smells, stairs, neighbours" aria-label="Notes">${ne(_.note||"")}</textarea>`,{sub:"Check the home against what we told you.",foot:d("I'm leaving now","leave","","next")}),in(){t.h=_.h,l("#vn").oninput=ye=>_.note=ye.target.value}}},ce.hr=_=>{Ge().hr=+_,R()};let z=[["Yes","I could live here"],["Maybe","Something is bothering me"],["No","It isn't home"]];e.verdict=()=>{let _=Ge(),N=r[_.h];return{html:Re("Could you live here?",`${z.map(([V,te],ye)=>`<button class="grp" data-a="vd2:${ye}" style="display:flex;width:100%;align-items:center;gap:14px;padding:16px;text-align:left;margin-bottom:10px;${_.v===ye?"box-shadow:inset 0 0 0 2px var(--ink)":""}"><span class="ck ${_.v===ye?"on":""}">${u("check")}</span><span><b class="mid">${V}</b><div class="lb" style="font-size:15px">${te}</div></span></button>`).join("")}<h3>Which rooms felt right?</h3><div style="display:flex;flex-wrap:wrap;gap:8px">${ie(_.h).filter(V=>!/ensuite|dress|landing|hall/.test(V.id)).map(V=>`<button class="ch ${_.rm?.has(V.id)?"on":""}" data-a="rm:${V.id}">${V.n}</button>`).join("")}</div>`,{sub:`${N.name}. Your answer stays private.`,foot:_.v===0?d("Make an offer","go:offer","","tag"):_.v===2?d("Let it go","letgo","","next"):d("See it at another hour","go:visit","","cal")})}},ce.vd2=_=>{Ge().v=+_,R()},ce.rm=_=>{let N=Ge().rm??=new Set;N.has(_)?N.delete(_):N.add(_),R()},ce.letgo=()=>n.ask("Remove this home?",`${r[Ge().h].name} leaves your saved homes. You can find it again in Search.`,"Remove","letgook"),ce.letgook=()=>{t.saved.delete(Ge().h),B("Removed from saved homes"),q("homes")},e.offerrev=()=>{let _=i(),N=t.amtH===t.h&&t.amt?t.amt:Math.round(_.price*.965/1e3)*1e3;return t.amt=N,t.amtH=t.h,t.cond??={insp:!0,fin:!0},{html:Re("Check your offer",`<div class="grp" style="padding:16px"><p class="lb">You offer</p><div class="hero" style="margin:2px 0 4px">${U(N)}</div><p class="mu">for ${_.name}, ${le(Math.abs(_.price-N))} ${N<=_.price?"under":"over"} asking</p></div>${Ee(fe("tag","Down payment",`${U(_.price*t.deposit/100)}, ${t.deposit}% down`),fe("cal","You move in","April 6, 2027"),fe("lock","You can walk away if",[t.cond.insp&&"the inspection finds trouble",t.cond.fin&&"the mortgage falls through"].filter(Boolean).join(", or ")||"nothing. This offer has no way out."),fe("doc","Loan letter",t.letter?"Attached":"Not attached yet","go:lender"))}<h3>A line to the sellers</h3><textarea class="in" id="ol" rows="3" aria-label="Note to the sellers">${ne(t.oline??"We spent a whole day in your kitchen before we ever visited. We'd look after it.")}</textarea>`,{sub:"It counts the moment you send it.",foot:`<button class="btn hold has" id="ho"><i></i><span>Hold to send to ${Ne(Ke().n)}</span><em>${u("send")}</em></button>`}),in(){l("#ol").oninput=ke=>t.oline=ke.target.value;let V=l("#ho"),te=l("i",V),ye=null,we=ke=>{ke.preventDefault(),ye?.cancel(),ye=te.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:900,fill:"forwards",easing:"ease-out"}),ye.onfinish=()=>{let qe=t.offer?.h===t.h?t.offer:{};t.offer={h:t.h,a:t.amt,r:(qe.r||0)+1,c:qe.c||0,st:"sent"},t.step=1,q("sent",{replace:1})}},De=()=>{ye&&ye.playState==="running"&&(ye.cancel(),B("Keep holding to send"))};V.onpointerdown=we,V.onpointerup=V.onpointerleave=V.onpointercancel=De,V.onkeydown=ke=>{ke.key==="Enter"&&!ke.repeat&&we(ke)}}}},e.movein=()=>{t.mv??=new Set;let _=r[t.offer?.h??t.h],N=[..._.bones].sort((te,ye)=>te[3]-te[2]-(ye[3]-ye[2]))[0],V=[["Before you move","Read the meters and take a photo"],["","Move the power and water to your name"],["","Change the locks"],["First week","Find the water shut-off. Show Maya too."],["","Meet the neighbours"],["First year",`Have the ${N[0].toLowerCase()} checked. It's the oldest part of the house.`],["","Watch the sun in June. Then choose where the sofa goes."]];return{html:Re("The first weeks",V.map(([te,ye],we)=>`${te?`<h3${we?"":' style="margin-top:0"'}>${te}</h3>`:""}<button class="row" data-a="mv:${we}"><span class="ck ${t.mv.has(we)?"on":""}">${u("check")}</span><span class="g">${ye}</span></button>`).join(""),{sub:`${_.name}. ${t.mv.size} of ${V.length} done.`,foot:d("Back to homes","go:homes","two")})}},ce.mv=_=>{t.mv.has(+_)?t.mv.delete(+_):t.mv.add(+_),R()};let ee=(_,N)=>`<button class="pfb" data-a="pic" aria-label="Change profile photo" aria-haspopup="dialog"><span class="av mepic" style="width:${_}px;height:${_}px;font-size:${N}px">${Ce()}</span></button>`,oe=_=>{t.me.pic=_,c(".mepic",h).forEach(N=>{N.innerHTML=Ce()}),bn(),B(_?"Photo updated":"Photo removed")},w=_=>{if(!_)return;let N=()=>B("That file did not open. Try a JPG or PNG."),V=new FileReader;V.onerror=N,V.onload=()=>{let te=new Image;te.onerror=N,te.onload=()=>{let ye=Math.min(te.naturalWidth,te.naturalHeight);if(!ye)return N();let we=document.createElement("canvas");we.width=we.height=320;let De=we.getContext("2d");De.fillStyle="#fff",De.fillRect(0,0,320,320),De.drawImage(te,(te.naturalWidth-ye)/2,(te.naturalHeight-ye)*.35,ye,ye,0,0,320,320),oe(we.toDataURL("image/jpeg",.88))},te.src=V.result},V.readAsDataURL(_)};ce.pic=()=>{if(l("#sso"))return;let _=document.createElement("div");_.id="sso",_.className="still",_.dataset.from='[data-a="pic"]',_.innerHTML=`<button class="scrim" data-a="ssox" tabindex="-1" aria-label="Close"></button><div class="sheet" role="dialog" aria-modal="true" aria-label="Profile photo" tabindex="-1"><div class="ssoh"><b class="g mid">Profile photo</b><button class="rd" data-a="ssox" aria-label="Close">${u("x")}</button></div>${Ee(fe("img","Choose a photo","From this device","picopen:pf"),matchMedia("(pointer:coarse)").matches?fe("cam","Take a photo","With the front camera","picopen:pc"):"",t.me.pic?fe("bin","Remove photo","Go back to your initials","picdel",""):"")}<input type="file" id="pf" accept="image/*" hidden><input type="file" id="pc" accept="image/*" capture="user" hidden></div>`,c(".scr>*",h).forEach(N=>{N.inert=!0}),l(".scr",h).append(_),c("input",_).forEach(N=>{N.onchange=()=>{w(N.files[0]),N.value=""}}),l(".sheet",_).focus({preventScroll:!0})},ce.picopen=_=>l("#"+_)?.click(),ce.picdel=()=>{bn(),setTimeout(()=>n.ask("Remove your photo?","Your initials are shown instead.","Remove photo","picdelok"),300)},ce.picdelok=()=>oe(""),e.you=()=>t.out?{html:Re("",`<div style="text-align:center;margin:10px 0 24px"><span class="av" style="width:84px;height:84px;margin:0 auto 14px">${u("you")}</span><h1 class="ti">You are not signed in</h1><p class="mu" style="margin-top:6px">Sign in to save homes, book visits and make offers.</p></div>${Ee(fe("ruler","Units",t.unit==="m"?"Metres":"Feet and inches","go:units"),fe("help","Help","","go:help"),fe("doc","About Daylong","","go:legal"))}`,{foot:d("Sign in","go:signin","","next")})}:{html:Re("",`<div style="display:flex;align-items:center;gap:16px;margin-bottom:20px"><span class="av mepic" style="width:76px;height:76px;font-size:25px">${Ce()}</span><div style="flex:1"><h1 class="ti">${ne(t.me.n)}</h1><p class="mu" style="overflow:hidden;text-overflow:ellipsis">${ne(t.me.e)}</p></div><button class="rd" data-a="go:me" aria-label="Edit">${u("next")}</button></div>
 ${t.offer?Ee(fe("key",t.offer.ok?"Road to the keys":"Your offer",`${r[t.offer.h].name}, ${U(t.offer.a)}`,t.offer.ok?"go:closing":"go:sent")):""}${Ee(fe("sun","Your day",`Up at ${Se(t.wake)}, ${t.needs.size} needs`,"go:setup"),fe("sofa","Your things",`${Object.keys(a).length} pieces, measured`,"go:things"),fe("tag","Budget",`${U(t.budget)} a month`,"go:budget"),fe("people","You and Maya","Sharing homes","go:partner"))}${Ee(fe("chat","Messages","","go:inbox"),fe("bank","Payments","","go:money"),fe("doc","Papers","","go:docs"))}${Ee(fe("bell","Alerts","","go:notif"),fe("lock","Privacy","","go:privacy"),fe("ruler","Units",t.unit==="m"?"Metres":"Feet and inches","go:units"))}${Ee(fe("help","Help","","go:help"),fe("doc","About Daylong","","go:legal"),fe("out","Sign out","","signout",""))}`)},ce.signout=()=>n.ask("Sign out?","Your homes, visits and offers stay in your account. Sign in again to see them.","Sign out","signoutok"),ce.signoutok=()=>{t.join=0,t.joined=0,t.is=0,t.out=1,t.known=1,q("welcome"),B("You are signed out")},e.gate=()=>{let _=["saved","visits"].includes(n.name);return{html:`<div class="fadeb still"></div>${_?"":p()}<div style="position:absolute;left:24px;right:24px;bottom:calc(${_?112:20}px + var(--bot))"><h1 class="ti" style="margin:0 0 8px">Sign in to continue</h1><p style="margin-bottom:18px">Your account keeps your saved homes, visits, messages and offers in one place.</p>${d("Sign in","go:signin","","next")}${_?"":d("Keep looking","go:homes","tx")}</div>`,in(){s.view({scene:"home",home:t.h,open:0,mode:"orbit",shift:b(.34),cam:S({z:.98})}),j(17)}}},e.me=()=>({html:Re("Your details",`<div style="display:flex;justify-content:center">${ee(104,34)}</div><h3>Name</h3><input class="in" id="mn" autocomplete="off" aria-label="Name" value="${ne(t.me.n)}"><h3>Email</h3><input class="in" id="me2" type="email" autocomplete="off" aria-label="Email" value="${ne(t.me.e)}"><p class="no" id="mr" style="min-height:26px;padding:8px 22px 0;font-size:14px"></p><div style="margin-top:20px">${d("Delete account","go:bye","two bad","bin")}</div>`,{foot:d("Save","mesave","","check")})}),ce.mesave=()=>{let _=l("#mn").value.trim(),N=l("#me2").value.trim();if(!_)return l("#mr").textContent="Enter your name.";if(!/^\S+@\S+\.\S+$/.test(N))return l("#mr").textContent="Enter a valid email address.";t.me.n=_,t.me.e=N,B("Saved"),q("you")},e.notif=()=>({html:Re("Alerts",Ee(...Si.map(([_,N,V,te])=>fe(N,V,te,"",y("nt:"+_,t.notif[_],V)))),{sub:"No alerts between 9 pm and 8 am."})}),e.privacy=()=>({html:Re("Privacy",`${Ee(fe("people","Share what I look at","Agents see which rooms you spent time in","",y("share",t.share,"Share what I look at")))}${Ee(fe("ear","Microphone","Only while you measure noise at a visit"),fe("pin","Location","Only to tell you when to leave"),fe("tag","Your budget","Never shown to an agent or a seller"))}${d("Download my data","mydata","two","doc")}`,{sub:"Agents work for the seller. So we ask before we tell them anything."})}),ce.mydata=()=>n.ask("Download your data?",`We send a file with your account data to ${ne(t.me.e)} within one day.`,"Send my data","mydataok","Cancel",0),ce.mydataok=()=>{bn(),n.feed("doc","Data request received",`We email it to ${t.me.e} within one day.`,"go:privacy",1),B("Request received")};let F=()=>{let _=i(),N=s.home(t.h).levels[0],V=N.rooms[0],[te,ye,we,De]=V.r,ke=.15,qe=Math.min(250/(we+ke*2),190/(De+ke*2)),Oe=321,Fe=we*qe,rt=De*qe,Ct=ke*qe,mt=(Oe-Fe-28)/2+28,Xe=34,Qe=(Be,Vi,oi,cr,Uo="")=>`<rect x="${Be.toFixed(2)}" y="${oi.toFixed(2)}" width="${(Vi-Be).toFixed(2)}" height="${(cr-oi).toFixed(2)}" ${Uo}/>`,Ti=(Be,Vi,oi,cr)=>Vi>te-ke&&Be<te+we+ke&&cr>ye-ke&&oi<ye+De+ke;return`<div class="grp" style="margin-top:20px;padding:20px 16px 18px"><svg viewBox="0 0 ${Oe} ${(Xe+rt+Ct+2).toFixed(0)}" role="img" aria-label="${V.n}, ${Y(we)} by ${Y(De)}" style="width:100%;display:block"><svg x="${(mt-Ct).toFixed(1)}" y="${(Xe-Ct).toFixed(1)}" width="${(Fe+Ct*2).toFixed(1)}" height="${(rt+Ct*2).toFixed(1)}" viewBox="${te-ke} ${ye-ke} ${we+ke*2} ${De+ke*2}">${Qe(te,te+we,ye,ye+De,'fill="var(--sf2)"')}
 <g fill="var(--cell)" stroke="var(--mut)" stroke-width=".03">${N.foot.filter(Be=>(Be[0]+Be[1])/2>te&&(Be[0]+Be[1])/2<te+we&&(Be[2]+Be[3])/2>ye&&(Be[2]+Be[3])/2<ye+De).map(Be=>Qe(Be[0],Be[1],Be[2],Be[3],'rx=".1"')).join("")}</g><g fill="var(--ink)">${N.occ.filter(Be=>Be[2]<.1&&Be[3]>.5&&Ti(Be[0],Be[1],Be[4],Be[5])).map(Be=>Qe(Be[0],Be[1],Be[4],Be[5])).join("")}</g>
 <g fill="var(--cell)" stroke="var(--ink)" stroke-width=".035">${N.win.map(Be=>Be.hz?[Be.a,Be.b,Be.ln-.07,Be.ln+.07]:[Be.ln-.07,Be.ln+.07,Be.a,Be.b]).filter(Be=>Ti(...Be)).map(Be=>Qe(...Be)).join("")}</g></svg>
 <g fill="none" stroke="var(--mut)" stroke-width="1" stroke-linecap="round"><path d="M${mt} 22H${mt+Fe}M${mt} 18v8M${mt+Fe} 18v8"/><path d="M${mt-14} ${Xe}V${Xe+rt}M${mt-18} ${Xe}h8M${mt-18} ${Xe+rt}h8"/></g><g fill="var(--ink)" font-size="15" font-weight="600" text-anchor="middle"><text x="${mt+Fe/2}" y="13">${Y(we)}</text><text transform="translate(${mt-23} ${Xe+rt/2}) rotate(-90)">${Y(De)}</text></g></svg>
 <div class="mid" style="margin:20px 0 12px">The living room at ${_.name}</div><div style="display:flex;justify-content:space-between;gap:12px">${[[t.unit==="m"?(we*De).toFixed(1)+" m\xB2":Math.round(we*De*10.764)+" sq ft","floor"],[Y(N.h),"ceiling"],[Y(a.sofa.w),"your sofa"]].map(([Be,Vi])=>`<span><b style="font-weight:600;white-space:nowrap">${Be}</b><div class="lb">${Vi}</div></span>`).join("")}</div></div>`};e.units=()=>({html:Re("Units",`${f("un",[["Feet and inches","un:ft"],["Metres","un:m"]],t.unit==="m"?1:0)}${F()}`)}),ce.un=_=>{t.unit=_,R()};let $=[["How is the sunlight calculated?","From the date, the direction the home faces and the size of each window. Trees and new buildings nearby are not included."],["Where do the noise levels come from?","They are estimates from road and building data. Always listen for yourself at a visit."],["How do you check that furniture fits?","We compare your measurements with the walls and the front door, and leave 2 in for handling."],["Who can see my offer?","Only the listing agent and the seller."],["Can I move or cancel a visit?","Yes, from Visits. The agent is told right away."],["Is my deposit safe?","It is held by the title company, not by the seller or by Daylong. It is returned if one of your conditions is not met."]];e.help=()=>({html:Re("Help",`<div class="grp">${$.map(_=>`<details><summary>${_[0]}${u("next")}</summary><p>${_[1]}</p></details>`).join("")}</div>${Ee(fe("chat","Message support","Every day, 8 am to 8 pm","talk:h"),fe("help","Report a problem","Tell us what went wrong","go:problem"))}`)}),ce.askp=()=>ce.talk("h"),e.problem=()=>({html:Re("Report a problem",`<h3 style="margin-top:0">What is it about?</h3><div style="display:flex;flex-wrap:wrap;gap:8px">${["A home","A visit","A payment","My account","Something else"].map(_=>`<button class="ch ${t.pb===_?"on":""}" data-a="pb:${_}">${_}</button>`).join("")}</div><h3>What happened?</h3><textarea class="in" id="pt" rows="5" maxlength="600" placeholder="Describe the problem" aria-label="Describe the problem">${ne(t.pbt||"")}</textarea><p class="no" id="pe" style="min-height:26px;padding:8px 22px 0;font-size:14px"></p>`,{foot:d("Send report","pbsend","","send")}),in(){l("#pt").oninput=_=>t.pbt=_.target.value}}),ce.pb=_=>{t.pb=_,R()},ce.pbsend=()=>{let _=(t.pbt||"").trim();if(!t.pb||_.length<5)return l("#pe").textContent=t.pb?"Describe the problem in a few words.":"Choose what it is about.";t.chat.h.push(["m",`${t.pb}: ${_}`],["a","Thank you for the report. We will look into it and reply here."]),t.pb=t.pbt="",t.ct="h",q("chat",{replace:1}),B("Report sent")};let pe='<svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true" style="display:block;border-radius:22px"><rect width="96" height="96" fill="#12171a"/><path d="M14 62C26 26 70 26 82 62" fill="none" stroke="#ffc72e" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="35" r="9" fill="#ffc72e"/><path d="M30 74V60l18-12 18 12v14z" fill="#f5f7f7"/><path d="M44 74V63h8v11z" fill="#12171a"/></svg>';e.legal=()=>({html:Re("",`<div style="display:flex;flex-direction:column;align-items:center;text-align:center;margin:6px 0 26px">${pe}<h1 class="ti" style="margin-top:16px">Daylong</h1><p class="mu" style="margin-top:4px">Version 1.0.0</p></div>${Ee(fe("doc","Terms of use","","go:terms"),fe("lock","Privacy policy","","go:policy"),fe("doc","Open source licences","","go:licences"))}${Ee(fe("help","Help","","go:help"),fe("share","Share Daylong","","shareapp"))}<p class="lb" style="text-align:center;margin-top:18px">\xA9 2026 Daylong. All rights reserved.</p>`)}),ce.shareapp=()=>Promise.resolve().then(()=>navigator.clipboard.writeText("Daylong: live a day in a home before you buy it.")).then(()=>B("Copied, ready to paste"),()=>B("Copying is not available here"));let ae=(_,N,V)=>({html:Re(_,V.map(([te,ye])=>`<h3>${te}</h3><p style="color:var(--mut)">${ye}</p>`).join(""),{sub:N})});e.terms=()=>ae("Terms of use","Last updated December 26, 2026",[["Using Daylong","You need to be 18 or older and give correct details. Keep your account to yourself."],["Homes and estimates","Sun, noise, repair, travel and monthly cost figures are estimates. Check a home yourself, and use a licensed inspector before you buy."],["Visits","You can move or cancel a visit in the app. Please do it as early as you can."],["Offers","An offer goes to the listing agent when you send it. You can withdraw it until the seller accepts. A purchase becomes binding when both sides sign."],["Payments","Deposits and closing payments are held by the title company. Daylong does not hold your money. Refunds follow the conditions in your agreement."],["Your content","Photos, notes and measurements stay yours. We use them only to run the app for you."],["Closing your account","You can delete your account at any time from Your details."]]),e.policy=()=>ae("Privacy policy","Last updated December 26, 2026",[["What we collect","Your name, email, photo, saved homes, visits, messages, offers and the furniture sizes you enter."],["Why we use it","To show homes that fit your day, arrange visits and handle offers. We do not sell your data."],["Who can see it","Agents see your name, visits, messages and offers. They see the rooms you viewed only if you allow it in Privacy. Your budget is never shown to them."],["Location and microphone","Used only while you ask for travel time or measure noise. You can turn them off in your phone settings."],["Payments","Your bank handles the sign-in. We keep the receipt, never your password or full account number."],["How long we keep it","Until you delete your account. Records of a completed purchase are kept for as long as the law requires."],["Your choices","You can download your data, correct it or delete it in the app."]]),e.licences=()=>({html:Re("Open source licences",`<div class="grp">${[["three.js","MIT License. \xA9 2010 three.js authors"],["Host Grotesk","SIL Open Font License 1.1. \xA9 The Host Grotesk Project Authors"]].map(_=>fe("",..._)).join("")}</div>`,{sub:"Daylong is built with the help of these projects."})});let Ae=["I found a home","I stopped looking","Too many alerts","It was hard to use","Another reason"];e.bye=()=>{let _=t.offer;return{html:Re("Delete account",`${_?`<div class="grp" style="padding:16px"><b class="no">You have an open ${t.offer.st==="deal"?"purchase":"offer"}</b><p style="margin:4px 0 0">Finish or stop it for ${r[t.offer.h].name} first. Then you can delete your account.</p></div>`:""}<h3${_?"":' style="margin-top:0"'}>What is deleted</h3>${Ee(fe("heart","Saved homes",`${t.saved.size}`),fe("key","Visits and messages","Upcoming visits are cancelled"),fe("sofa","Furniture and measurements",`${Object.keys(a).length} pieces`),fe("you","Profile and photo",ne(t.me.e)))}<h3>Why are you leaving?</h3><div class="grp">${Ae.map((N,V)=>`<button class="row" data-a="why2:${V}" aria-pressed="${t.wy===V}"><span class="g">${N}</span><span class="ck ${t.wy===V?"on":""}">${u("check")}</span></button>`).join("")}</div>${d("Download my data first","mydata","two","doc")}<p class="lb" style="padding:14px 4px 0">Receipts of a completed purchase are kept as long as the law requires.</p>`,{sub:"This permanently removes your account and data.",foot:_?d(t.offer.st==="deal"?"Go to my purchase":"Go to my offer",t.offer.st==="deal"?"go:closing":"go:sent","","next"):d("Delete account","byeask","two bad","bin")})}},ce.why2=_=>{t.wy=t.wy===+_?null:+_,R()},ce.byeask=()=>n.ask("Delete your account?","Everything on this list is removed for good. You cannot undo this.","Delete account","byerun","Keep my account"),ce.byeok=()=>{clearTimeout(0);try{localStorage.removeItem("daylong1")}catch{}Object.assign(t,{out:1,known:0,maya:!1,partner:{},joined:0,join:0,is:0,offer:null,step:1,sig:null,loan:null,ins:null,rep:null,wy:null,letter:0,me:{n:"",e:"",pic:""}}),t.f={price:900,beds:1,sun:0,quiet:!1,min:60},t.needs=new Set(["sun","quiet","commute"]),n.applyFilter(),t.saved.clear(),t.visits=[],t.pays=[],t.feed=[],t.asks={},t.recent=[],t.q="";for(let _ in a)a[_].own&&delete a[_];q("welcome")},ce.byerun=()=>n.run("Deleting your account","Account deleted",()=>ce.byeok()),e.offline=()=>({html:$e("No connection.",`${ot("Check your internet connection. Your saved homes are still available.")}${d("Try again","retry","","turn")}${d("Open my homes","go:saved","tx")}`),in(){s.view({scene:"home",home:t.h,open:0,mode:"orbit",shift:b(.34),cam:S({z:.95})}),j(18.2)}}),ce.retry=()=>{if(navigator.onLine===!1)return B("Still offline");q(t.off||"homes",{replace:1}),t.off="",B("Back online")},addEventListener("offline",()=>{n.name!=="offline"&&(t.off=n.name,q("offline",{replace:1}))}),addEventListener("online",()=>{n.name==="offline"&&t.off&&ce.retry()}),n.priceFor=kn,n.K={page:Re,row:fe,grp:Ee,over:$e,p17:ot,first:Ne,agent:Ke,cap:Kn,res:rn,ssoClose:bn,FACE:Un}}function gu(n){let{SC:e,S:t,E:s,H:i,HOMES:r,THINGS:a,AG:o,$:l,$$:c,ui:h,ic:u,btn:d,top:p,seg:f,heart:g,thumb:m,cam:x,mid:v,go:y,again:S,toast:T,usd:b,kk:E,clock:D,five:k,inch:G,ft:q,esc:R,clamp:B,roll:U,setHour:le,db:Se,like:ge,total:de,mort:ve,dates:Y,the:ne,ACT:he,sw:L,K:P}=n,{page:j,row:K,grp:O,over:ie,p17:X,first:W,agent:Z,cap:xe,res:me,ssoClose:A,FACE:be}=P,J=(M,z,ee)=>{l("#sso")&&l("#sso").remove();let oe=document.createElement("div");return oe.id="sso",oe.className="still",ee&&(oe.dataset.from=ee),oe.innerHTML=`<button class="scrim" data-a="ssox" tabindex="-1" aria-label="Close"></button><div class="sheet" role="dialog" aria-modal="true" aria-label="${M}" tabindex="-1"><div class="ssoh"><b class="g mid">${M}</b><button class="rd" data-a="ssox" aria-label="Close">${u("x")}</button></div>${z}</div>`,c(".scr>*",h).forEach(w=>{w.inert=!0}),l(".scr",h).append(oe),l(".sheet",oe).focus({preventScroll:!0}),oe},Q=(M,z,ee,oe)=>{let w=l("#sso")||J(M,""),F=l(".sheet",w);if(F.dataset.run)return;F.dataset.run=1;let $=n.name;F.innerHTML=`<div class="ssow" role="status"><div class="ssof">${oe?be:u("turn")}</div><div class="mid">${M}</div></div>`,setTimeout(()=>{w.isConnected&&(l(".ssow",F).classList.add("ok1"),l(".ssof",F).innerHTML=u("check"),l(".mid",F).textContent=z,setTimeout(()=>{w.isConnected&&n.name===$&&ee()},700))},1300)},_e=(M,z,ee,oe,w="Cancel",F=1)=>J(M,`<p style="margin:0 4px 20px">${z}</p>${d(ee,oe,"two"+(F?" bad":""))}<div style="height:8px"></div>${d(w,"ssox","two")}`);n.ask=_e,n.run=Q,n.up=J;let Pe=M=>{if(typeof M=="string")return M;let z=(Date.now()-M)/6e4;return z<1?"Just now":z<60?`${z|0} min ago`:z<1440?`${z/60|0} h ago`:"Earlier"},ce={tag:"price",cal:"visit",key:"visit",people:"maya",doc:"offer",home:"fit",sun:"fit"},Ce=(M,z,ee,oe,w)=>{if(t.feed.unshift({i:M,t:z,s:ee,a:oe,at:Date.now(),un:w?0:1}),t.feed.length=Math.min(t.feed.length,30),n.save(),w||c('.top [data-a="go:alerts"]').forEach($=>{l(".bdg",$)||$.insertAdjacentHTML("beforeend",'<i class="bdg"></i>')}),w||t.notif[ce[M]]===!1||n.name==="alerts")return;let F=l("#ban");F.innerHTML=`<span class="ico">${u(M)}</span><span class="g"><b>${R(z)}</b><span class="lb">${R(ee)}</span></span><span class="lb">now</span>`,F.dataset.go=oe,F.classList.add("on"),clearTimeout(Ce.t),Ce.t=setTimeout(()=>F.classList.remove("on"),4600)};l("#ban").onclick=M=>{let z=M.currentTarget;z.classList.remove("on");let ee=t.feed.find(oe=>oe.a===z.dataset.go);ee&&(ee.un=0),n.act(z.dataset.go)},n.feed=Ce,n.unread=()=>t.feed.some(M=>M.un),e.alerts=()=>{let M=t.feed.filter(ee=>ee.un).length,z=(ee,oe)=>oe.length?`<h3${ee==="New"?' style="margin-top:0"':""}>${ee}</h3>${O(...oe.map(w=>`<button class="row" data-a="al:${t.feed.indexOf(w)}"><span class="ico">${u(w.i)}</span><span class="g"><b>${R(w.t)}</b><div class="lb">${R(w.s)}</div><div class="lb" style="opacity:.8">${Pe(w.at)}</div></span>${w.un?'<i class="un"></i>':u("next")}</button>`))}`:"";return{html:j("Alerts",t.feed.length?z("New",t.feed.filter(ee=>ee.un))+z(M?"Earlier":"All",t.feed.filter(ee=>!ee.un)):'<div class="mid" style="margin-top:20px">No alerts yet</div><p class="mu" style="margin-top:6px">Price drops, visits and answers to your offers land here.</p>',{r:`<button class="rd" data-a="go:notif" aria-label="Alert settings">${u("tune")}</button>`,foot:M?d("Mark all as read","alread","two","check"):""})}},he.al=M=>{let z=t.feed[+M];z.un=0,n.act(z.a)},he.alread=()=>{t.feed.forEach(M=>M.un=0),S()};let Re=M=>`${Y[M][0]}, ${Y[M][2]} ${Y[M][1]}`,fe=M=>`${Re(M.d)} at ${D(M.t)}`,Ee=()=>t.visits.filter(M=>!M.done).sort((M,z)=>M.d-z.d||M.t-z.t),$e=()=>{let M=t.visits.find(oe=>oe.id===t.vi)||Ee()[0]||t.visits.at(-1);M||(M={id:Date.now(),h:t.h,d:0,t:8.25},t.visits.push(M)),M.id??=Date.now()+Math.random(),t.vi=M.id,M.c??=new Set;let z=r[M.h],ee=z.bones.filter(oe=>oe[2]/oe[3]>.85);return M.L=[...t.asks[M.h]||[],`Stand in the ${M.h===0?"front bedroom":"living room"} with the window open for a full minute.`,...ee.slice(0,2).map(oe=>`Ask when the ${oe[0].toLowerCase()} was last looked at. It's ${oe[2]} years old.`).filter(oe=>!t.asks[M.h]?.has(oe)),"Run the shower and the kitchen tap together.","Check your phone signal in every room."],M};n.cur=$e,e.booked=()=>{let M=$e();return{html:ie(M.t<10?"You're booked for the loudest hour.":"You're booked for the best light.",`${X(`${fe(M)} with ${Z(M.h).n}. This is the light you'll walk into.`)}${d("See what to check there","go:visits","","key")}${d("Back to homes","go:homes","tx")}`),in(){t.h=M.h,s.view({scene:"home",home:M.h,open:0,mode:"orbit",shift:v(.34),cam:x({z:.9,c:{az:1.2}})}),le(M.t)},frame(z){s.Q.az-=z*.05,s.dirty()}}},he.book=()=>{let M=t.visits.find(w=>!w.done&&w.d===t.vd&&w.t===t.vt&&w.id!==t.mvid);if(M)return T(`You already see ${r[M.h].name} then`);let z=t.visits.find(w=>w.id===t.mvid),ee=!!z;z?(z.d=t.vd,z.t=t.vt):(z={id:Date.now(),h:t.h,d:t.vd,t:t.vt,c:new Set},t.visits.push(z)),t.mvid=null,t.vi=z.id;let oe=r[z.h].agent;t.chat[oe].push(["a",`${ee?"Moved":"Booked"}. See you at ${r[z.h].name}, ${fe(z)}. I'll wait at the front door.`]),Ce("key",ee?"Visit moved":"Visit booked",`${r[z.h].name}, ${fe(z)}`,"go:visits",1),y("booked",{replace:1})},e.visits=()=>{let M=Ee(),z=t.visits.filter(w=>w.done);if(!t.visits.length)return{html:`<div class="fadeb still"></div><div style="position:absolute;left:24px;right:24px;bottom:calc(112px + var(--bot))"><h1 class="ti" style="margin:0 0 8px">No visits yet.</h1><p style="margin-bottom:18px">Live a day in a home first. Then go and check that it's true.</p>${d("Find a home to visit","go:homes","","home")}</div>`,in(){s.view({scene:"home",home:t.h,open:0,mode:"orbit",shift:v(.34),cam:x()}),le(19)}};let ee=(w,F)=>{let $=r[w.h];return`<div class="grp" style="padding:14px"><button data-a="open:${w.h}" style="display:flex;gap:14px;align-items:center;width:100%;text-align:left">${m(w.h)}<span class="g"><span class="mid">${$.name}</span><br><b>${fe(w)}</b><div class="lb">${w.t<9.5?"Leave home":"Leave work"} by ${D(k(w.t-$.commute/60-.1))}</div></span></button><div class="rowb" style="margin-top:14px">${d("I'm here",`here:${w.id}`,"","pin")}${d("Change",`vch:${w.id}`,"two").replace('class="btn','style="flex:.6" class="btn')}</div></div>`},oe="";if(M.length){t.vi=M[0].id;let w=$e();oe=`<h3>For ${r[w.h].name}</h3>${w.L.map((F,$)=>`<button class="row" data-a="chk:${$}"><span class="ck ${w.c.has($)?"on":""}">${u("check")}</span><span class="g">${R(F)}</span></button>`).join("")}<p class="lb" style="margin-top:12px">Written from the age of the house and its noise.</p>`}return{html:`<div class="full tab"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><h1 class="ti">Visits</h1><button class="rd" data-a="go:inbox" aria-label="Messages">${u("chat")}</button></div>${M.map(ee).join("")||`<p class="mu" style="margin-bottom:14px">Nothing coming up.</p>${d("Book the next one","go:homes","","cal")}`}${oe}${z.length?`<h3>Been there</h3>${z.map(w=>me(w.h,`${Re(w.d)}. ${["You could live here.","You weren't sure.","Not for you."][w.v]??"No verdict yet."}`)).join("")}`:""}</div>`}};let ot=M=>t.visits.find(z=>String(z.id)===M);he.here=M=>{t.vi=ot(M).id,y("onsite")},he.chk=M=>{let z=$e().c;z.has(+M)?z.delete(+M):z.add(+M),S()},he.vch=M=>{let z=ot(M);J(r[z.h].name,O(K("cal","Pick another time","The agent is told right away",`vmove:${M}`),K("chat","Message "+W(Z(z.h).n),"",`talk:${r[z.h].agent}`),K("x","Cancel this visit",fe(z),`vcan:${M}`,"")))},he.vmove=M=>{let z=ot(M);t.h=z.h,t.mvid=z.id,t.vd=z.d,t.vt=z.t,y("visit")},he.vcan=M=>{let z=ot(M);_e("Cancel this visit?",`${r[z.h].name}, ${fe(z)}. ${W(Z(z.h).n)} is told right away.`,"Cancel visit",`vcanok:${M}`,"Keep visit")},he.vcanok=M=>{let z=ot(M);t.visits=t.visits.filter(ee=>ee!==z),t.chat[r[z.h].agent].push(["m",`I need to cancel ${Re(z.d)}. Sorry for the change.`],["a","No problem. Thank you for telling me early."]),T("Visit cancelled"),S()},he.leave=()=>{$e().done=1,y("verdict")};let Ne={0:{...o[0],r:"Listing agent"},1:{...o[1],r:"Listing agent"},l:{n:"Priya Nair",i:"PN",r:"Lender, Westbank Home Loans"},h:{n:"Daylong support",i:"D",r:"Every day, 8 am to 8 pm"}};t.chat.l??=[["a","Hi, I'm Priya. Tell me what you want to buy and I'll tell you what it takes."]],t.chat.h??=[["a","Hello, this is Daylong support. How can we help?"]];let Ke=[[/price|less|lower|offer|negotia|discount|cheap/i,M=>`They have turned down nothing in writing yet. Homes like this went for ${E(M.price*.945)} to ${E(M.price*.99)} this year. Put a number in the app and I'll take it to them today.`],[/sell(ing)?|why.*(leave|move)|seller/i,M=>["They found a bigger place in Salem. They would like to be out by April.","She moved in with her daughter. No rush, but the house is empty.","He built it himself and now travels for work.","They had a second child and ran out of rooms."][r.indexOf(M)]],[/how long|listed|market|days/i,M=>`${[34,58,19,41][r.indexOf(M)]} days. Two visits last week, no offers yet.`],[/nois|loud|quiet|road|traffic/i,M=>"Honestly, it's loudest around 8:15 in the morning. Come then. If it's fine at that hour, it's always fine."],[/roof|boiler|repair|old|condition|deck|wiring|septic/i,(M,z)=>{let ee=M.bones.find(w=>z.toLowerCase().includes(w[0].toLowerCase())),oe=ee||[...M.bones].sort((w,F)=>F[2]/F[3]-w[2]/w[3])[0];return`${ee?`The ${oe[0].toLowerCase()} is ${oe[2]} years old. They usually last ${oe[3]}.`:`The oldest thing is the ${oe[0].toLowerCase()}, ${oe[2]} years.`} ${oe[4]?`Replacing it is about ${b(oe[4])}. The sellers know that.`:"The building pays for that one."}`}],[/park|car|garage/i,()=>"Street parking, and it's easy after six. No garage."],[/pet|dog|cat/i,M=>M.hoa?"The building allows two pets. Dogs ride the service lift.":"Of course. The garden is fenced on three sides."],[/school|kid|child/i,()=>"The primary school is a nine minute walk. I can send you its open day."],[/visit|see it|come|when|time/i,()=>"I'm free Monday to Saturday, 8 to 6. Pick a time in the app and I'll be at the door."],[/fee|hoa|monthly/i,M=>M.hoa?`${b(M.hoa)} a month. It covers the lift, the roof and the heat loop.`:"There is no fee here. The house is all yours, and so are the repairs."],[/thank|great|ok\b|perfect/i,()=>"Any time."]],Ge=[[/rate|interest|percent/i,()=>"6.4% for 30 years today, 5.8% for 15. I can hold a rate for 60 days."],[/borrow|much|afford|limit/i,()=>`At ${b(t.budget)} a month with ${t.deposit}% down, I'd say up to ${E(n.priceFor(t.budget))}.`],[/document|paper|need|send/i,()=>"Four things: your ID, two pay slips, two bank statements and last year's tax return."],[/long|when|days/i,()=>"About three weeks from a full file. Faster if nothing is missing."]],Kn=(M,z)=>{let ee=i();return M==="l"?(Ge.find(oe=>oe[0].test(z))?.[1]||(()=>"Send me the address and I'll run the numbers tonight."))():M==="h"?/pay|money|refund|deposit/i.test(z)?"I can see your payments. Nothing leaves your account without Face ID, and every receipt is under Payments.":/visit|cancel|book/i.test(z)?"You can move or cancel a visit from Visits, any time.":"Thanks. I'm looking into it now and will write back here.":(Ke.find(oe=>oe[0].test(z))?.[1]||(()=>"Good question. I'll ask the sellers and come back to you today."))(ee,z)};e.chat=()=>{let M=t.ct??i().agent,z=Ne[M],ee=M==="l"?["What is the rate today?","What papers do you need?","How long does it take?"]:M==="h"?["Where is my payment?","Can I move a visit?"]:["Why are they selling?","How loud is the road?","What needs repair?","Will they take less?"];return{html:`<div class="full" id="cb" style="padding-bottom:190px"><p class="lb" style="text-align:center;margin-bottom:16px">${M==="l"||M==="h"?z.r:"About "+i().name}</p>${t.chat[M].map(oe=>`<div class="msg ${oe[0]==="m"?"me":""}" style="animation:none">${R(oe[1])}</div>`).join("")}</div>${p(`<span>${z.n}</span>`,M==="l"||M==="h"?"":`<button class="rd" data-a="go:agentp" aria-label="About ${z.n}">${u("you")}</button>`)}<div class="foot still"><div class="sc" style="margin-bottom:10px">${ee.map((oe,w)=>`<button class="ch" data-a="ask:${w}">${oe}</button>`).join("")}</div><form id="cf" style="display:flex;gap:8px;margin:0"><input id="ci" autocomplete="off" placeholder="Message ${W(z.n)}" aria-label="Message" class="in" style="flex:1;height:52px"><button class="av" style="width:52px;height:52px" aria-label="Send">${u("send")}</button></form></div>`,in(){let oe=l("#cb");oe.scrollTop=1e6;let w=(F,$)=>{let pe=document.createElement("div");pe.className="msg"+(F==="m"?" me":""),pe.textContent=$,oe.append(pe),oe.scrollTo({top:1e6,behavior:"smooth"})};this.say=F=>{t.chat[M].push(["m",F]),w("m",F);let $=Kn(M,F);t.chat[M].push(["a",$]),n.save(),setTimeout(()=>{if(!oe.isConnected||n.name!=="chat")return;let pe=document.createElement("div");pe.className="msg typ",pe.innerHTML="<i></i><i></i><i></i>",oe.append(pe),oe.scrollTo({top:1e6,behavior:"smooth"}),setTimeout(()=>{pe.remove(),oe.isConnected&&n.name==="chat"&&w("a",$)},1100+$.length*7)},500)},this.ask=F=>this.say(ee[F]),l("#cf").onsubmit=F=>{F.preventDefault();let $=l("#ci").value.trim();$&&(l("#ci").value="",this.say($))}}}},he.talk=M=>{t.ct=M==="l"||M==="h"?M:+M,(M==="0"||M==="1")&&r[t.h].agent!==+M&&(t.h=+M==0?0:1),y("chat")},e.inbox=()=>({html:j("Messages",O(...["0","1","l","h"].map(M=>{let z=t.chat[M].at(-1);return`<button class="row" data-a="talk:${M}"><span class="av">${Ne[M].i}</span><span class="g"><b>${Ne[M].n}</b><div class="lb" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${R((z[0]==="m"?"You: ":"")+z[1])}</div></span>${u("next")}</button>`})))}),he.callme=()=>J("When should "+W(Z().n)+" ring?",O(...["In ten minutes","At lunch, 12:30 pm","After work, 6:00 pm"].map(M=>K("phone",M,"",`ring:${M}`)))),he.ring=(M,z)=>{let ee=z?M+":"+z:M;A(),Ce("cal","Call booked",`${Z().n}, ${ee.toLowerCase()}`,"go:agentp",1),T("Call booked. It's in your alerts.")},he.askp=()=>he.talk("h"),he.lendc=()=>he.talk("l");let Dn=[.982,.955,.985,.968],Yt=M=>Math.round(M/1e3)*1e3,Rt=0,st=()=>t.offer??={h:t.h,a:Yt(i().price*.965),r:1,st:"answered",c:Yt(i().price*.985)},wt=()=>{clearTimeout(Rt);let M=t.offer,z=(oe,w)=>{Rt=setTimeout(()=>{w(),n.save(),["sent","counter","closing","inspect","loan"].includes(n.name)&&S(),wt()},oe)};if(!M)return;let ee=r[M.h];M.st==="sent"?z(3200,()=>{M.st="read"}):M.st==="read"?z(5200,()=>{let oe=Yt(ee.price*Dn[M.h]);M.a>=oe?(M.st="yes",M.c=M.a):M.a<ee.price*.915&&M.r<2?(M.st="no",M.c=0):(M.st="counter",M.c=Math.max(oe,Yt((M.a+(M.c||ee.price))/2))),Ce("doc",M.st==="yes"?"They said yes":M.st==="no"?"They said no":`They want ${b(M.c)}`,ee.name+". Tap to answer.","go:counter")}):M.st==="deal"&&t.ins?.st==="booked"?z(6e3,()=>{t.ins.st="ready",Ce("doc","Your inspection report is in",`${ee.name}, from ${t.ins.n}`,"go:report")}):M.st==="deal"&&t.loan?.st==="review"&&z(6e3,()=>{t.loan.st="ok",t.step=Math.max(t.step,5),Ce("doc","Your mortgage is approved",`${b(M.a*(1-t.deposit/100))} for ${ee.name}`,"go:closing")})};n.plan=wt;let se={sent:1,read:2,yes:3,no:3,counter:3};e.sent=()=>{let M=st(),z=r[M.h],ee=se[M.st]||3,oe=W(Z(M.h).n);return{html:`${p("","","home!")}<div class="sheet"><h1 class="ti" style="margin:8px 4px 4px">${ee<3?`It's with ${oe} now.`:"They answered."}</h1><p class="mu" style="margin:0 4px 6px">You offered ${b(M.a)} for ${z.name}.</p>${[["Offer sent",oe+" has it"],["Sellers read it",ee>1?"Just now":"Usually the same evening"],["They answer",ee>2?"Just now":"Within two days"]].map(([w,F],$)=>`<div class="row" style="padding:11px 4px"><span class="ck ${$<ee?"on":""} ${$===ee?"go":""}">${u("check")}</span><span class="g"><b>${w}</b><div class="lb">${F}</div></span></div>`).join("")}<div class="rowb" style="margin-top:14px">${d("Withdraw","unsend","two").replace('class="btn','style="flex:.8" class="btn')}${ee<3?d(`Message ${oe}`,`talk:${z.agent}`,"","chat"):d("See the answer","go:counter","","next")}</div></div>`,in(w){t.h=M.h,w||(s.view({scene:"home",home:M.h,open:0,mode:"orbit",shift:v(.29),cam:x({z:.9,c:{az:-.5}})}),le(16.2)),wt()},frame(w){s.Q.az+=w*.05,s.dirty()}}},e.counter=()=>{let M=st(),z=r[M.h];if(M.st==="sent"||M.st==="read")return e.sent();if(M.st==="deal")return e.closing();let ee=M.c||z.price,oe=M.st==="yes",w=M.st==="no",F=ve(ee,t.deposit)-ve(M.a,t.deposit);return{html:`${p("")}<div class="sheet"><p class="lb" style="margin:6px 4px 0">${z.name}, round ${M.r}</p><h1 class="ti" style="margin:2px 4px 14px">${oe?`They said yes to ${b(M.a)}.`:w?"They said no, for now.":`They want ${b(ee)}.`}</h1>${oe||w?"":`<div style="display:flex;justify-content:space-between;gap:12px;margin:0 4px 16px">${[[b(ee-M.a),"more than yours"],[b(F),"more a month"],[E(z.price-ee),"under asking"]].map(([$,pe])=>`<span><b class="mid">${$}</b><div class="lb" style="white-space:nowrap">${pe}</div></span>`).join("")}</div>`}<p style="margin:0 4px 16px">${oe?"Your dates and conditions stand. Next, you both sign.":w?`${b(M.a)} was too far below ${b(z.price)}. ${W(Z(M.h).n)} says a number closer to ${E(z.price*.96)} would get a real answer.`:"They kept your dates and both of your conditions. You can meet them, or try once more."}</p>${w?d("Make a better offer","go:offer","","tag"):d(oe?"Go and sign":`Take it at ${b(ee)}`,"deal","","check")}${oe?"":`<div class="rowb" style="margin-top:10px">${w?"":d("Offer again","again2","two")}${d("Walk away","unsend","two")}</div>`}</div>`,in($){t.h=M.h,$||(s.view({scene:"home",home:M.h,open:0,mode:"orbit",shift:v(.29),cam:x({z:.92,c:{az:.9}})}),le(10.5))},frame($){s.Q.az-=$*.05,s.dirty()}}},he.again2=()=>{let M=st();t.amt=Yt((M.a+M.c)/2),t.amtH=M.h,y("offer")},he.deal=()=>{let M=st();M.a=M.c||M.a,M.st="deal",M.ok=1,t.step=1,t.ins=t.loan=t.rep=t.sig=null,t.lw=new Set,t.chat[r[M.h].agent].push(["a",`Congratulations. ${b(M.a)} it is. The agreement is in your papers, ready to sign.`]),y("closing",{replace:1}),T("Agreed. The price is locked.")},he.unsend=()=>_e("Withdraw your offer?","The sellers are told right away. You can make a new offer later.","Withdraw offer","unsendok"),he.unsendok=()=>{clearTimeout(Rt),t.offer=null,y("homes"),T("Offer withdrawn")},t.pm??=[{id:"b1",n:"Cascade Credit Union",s:"Checking, ending 4417",i:"bank"},{id:"w1",n:"Card in your phone",s:"Visa ending 6021",i:"card"}],t.pmi??="b1",t.pays??=[];let Un=M=>Math.round(M.a*.02/100)*100,hn=(M,z)=>{let ee=r[z.h];if(M==="deposit")return{t:"Deposit",to:"Evergreen Title, held for you",rows:[["2% of the price",Un(z)]],why:"It counts toward the price. If the inspection or the mortgage fails, it comes back.",st:"Held"};if(M==="inspect")return{t:"Inspection",to:t.ins?.n||"Inspector",rows:[["Two hour visit and a written report",t.ins?.p||480]],why:"Free to cancel until the day before.",st:"Paid"};let oe=Math.round(z.a*t.deposit/100),w=z.credit||0;return{t:"Balance at closing",to:"Evergreen Title",rows:[[`${t.deposit}% down`,oe],["Deposit you already paid",-Un(z)],["Closing costs",Math.round(z.a*.021)],["Tax and insurance, six months",Math.round((ee.tax+ee.ins)/2)],...w?[["Repairs the sellers agreed to cover",-w]]:[]],why:`The bank sends the other ${b(z.a-oe)} on the same day.`,st:"Paid"}},ut=M=>M.reduce((z,ee)=>z+ee[1],0),dn=()=>t.pm.find(M=>M.id===t.pmi)||t.pm[0];e.pay=()=>{let M=st(),z=t.pk||"deposit",ee=hn(z,M),oe=ut(ee.rows),w=oe>5e3,F=w&&dn().i==="card"?t.pm.find($=>$.i==="bank"):dn();return w&&(t.pmi=F.id),{html:j("",`<p class="mu">${ee.t} for ${r[M.h].name}</p><div id="pa" style="font-size:54px;font-weight:600;letter-spacing:-.03em;line-height:1.15;margin-bottom:20px"></div>${O(...ee.rows.map($=>`<div class="row"><span class="g">${$[0]}</span><b>${$[1]<0?"\u2212":""}${b(Math.abs($[1]))}</b></div>`),ee.rows.length>1?`<div class="row"><b class="g">Total</b><b>${b(oe)}</b></div>`:"")}<h3>From</h3>${O(K(F.i,F.n,F.s,"pmethod"))}<h3>To</h3>${O(K("lock",ee.to,ee.why))}<p class="lb" style="padding:0 4px">We never send new bank details by email or phone. If someone does, it isn't us.</p>`,{foot:d(`Pay ${b(oe)}`,"paynow","","faceid")}),in(){U(l("#pa"),oe)}}},he.pay=M=>{t.pk=M,y("pay")};let bn=()=>{let M=ut(hn(t.pk||"deposit",st()).rows)>5e3;return O(...t.pm.map(z=>{let ee=M&&z.i==="card";return`<button class="row" ${ee?'disabled style="opacity:.5"':""} data-a="pmset:${z.id}"><span class="ico">${u(z.i)}</span><span class="g"><b>${z.n}</b><div class="lb">${ee?"Cards stop at $5,000":z.s}</div></span><span class="ck ${z.id===t.pmi?"on":""}">${u("check")}</span></button>`}),K("plus","Link another bank","","pmadd"))};he.pmethod=()=>J("Pay from",bn()),he.pmset=M=>{t.pmi=M,S()},he.pmadd=()=>J("Choose your bank",O(...["Harbor & Main Bank","Westbank","Northline Savings"].filter(M=>!t.pm.some(z=>z.n===M)).map((M,z)=>K("bank",M,"Checking and savings",`pmlink:${M}`)),t.pm.length>4?K("check","All linked","","ssox",""):"")+'<p class="lb" style="text-align:center">You sign in with your bank. We never see your password.</p>'),he.pmlink=M=>Q(`Linking ${R(M)}`,"Linked",()=>{let z="b"+Date.now();t.pm.push({id:z,n:M,s:"Checking, ending "+(1e3+t.pm.length*731),i:"bank"}),t.pmi=z,n.save(),S()}),he.paynow=()=>{let M=st(),z=t.pk||"deposit",ee=hn(z,M),oe=ut(ee.rows);J("Pay "+b(oe),`<div style="text-align:center;padding:6px 4px 18px"><div class="hero">${b(oe)}</div><p class="mu" style="margin-top:6px">to ${ee.to.split(",")[0]}</p><p class="lb" style="margin-top:2px">from ${dn().n}</p></div>${d("Confirm with Face ID","payface","","faceid")}`)},he.payface=()=>Q("Face ID","Payment sent",()=>{let M=st(),z=t.pk||"deposit",ee=hn(z,M),oe=ut(ee.rows),w="DL-"+Math.random().toString(36).slice(2,8).toUpperCase();t.pays.unshift({id:w,k:z,t:ee.t,to:ee.to.split(",")[0],a:oe,m:dn().n,st:ee.st,at:Date.now(),h:M.h}),t.rc=w,z==="deposit"&&(t.step=Math.max(t.step,3)),z==="inspect"&&(t.ins.st="booked"),z==="close"&&(t.step=7,t.pays.forEach(F=>{F.st==="Held"&&(F.st="Used")})),Ce("doc",`${ee.t} paid`,`${b(oe)} to ${ee.to.split(",")[0]}`,"rcp:"+w,1),wt(),y("receipt",{replace:1})},1),he.rcp=M=>{t.rc=M,y("receipt")};let wi=M=>new Date(M).toLocaleString("en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});e.receipt=()=>{let M=t.pays.find(ee=>ee.id===t.rc)||t.pays[0];if(!M)return e.money();let z=M.st==="Refunded";return{html:j("",`<div style="text-align:center;margin:6px 0 24px"><span class="done">${u(z?"turn":"check")}</span><div class="hero" style="margin-top:18px">${b(M.a)}</div><p class="mu" style="margin-top:6px">${z?"Sent back to you":M.st==="Held"?"Paid, and held for you":"Paid"}</p></div>${O(...[["For",`${M.t}, ${r[M.h].name}`],["To",M.to],["From",M.m],["When",wi(M.at)],["Status",M.st],["Reference",M.id]].map(([ee,oe])=>`<div class="row"><span class="mu g">${ee}</span><b style="text-align:right">${R(oe)}</b></div>`))}${d("Copy the reference","copyref","two","doc")}`,{foot:M.k==="close"&&!z?d("Get your keys","go:keys","","key"):d("Done","donepay","","check")})}},he.copyref=()=>{let M=(t.pays.find(z=>z.id===t.rc)||t.pays[0]).id;Promise.resolve().then(()=>navigator.clipboard.writeText(M)).then(()=>T("Copied "+M),()=>T(M))},he.donepay=()=>y(t.offer?.st==="deal"?"closing":"money",{back:1}),e.money=()=>{let M=t.pays,z=M.filter($=>$.st!=="Refunded"),ee=z.reduce(($,pe)=>$+pe.a,0),oe=z.filter($=>$.st==="Held").reduce(($,pe)=>$+pe.a,0),w=t.offer?.st==="deal"?t.offer:null,F=w&&!M.some($=>$.k==="close"&&$.h===w.h)?ut(hn("close",w).rows)+(M.some($=>$.k==="deposit"&&$.h===w.h&&$.st==="Held")?0:Un(w)):0;return{html:j("Payments",`<div class="grp" style="padding:18px 16px"><p class="lb">Paid so far</p><div class="hero" id="ms" style="margin:4px 0 14px">${b(ee)}</div><div style="display:flex;gap:28px"><span><b>${b(oe)}</b><div class="lb">held for you</div></span>${w?`<span><b>${b(F)}</b><div class="lb">still to pay by April 6</div></span>`:""}</div></div><h3>Every payment</h3>${M.length?O(...M.map($=>`<button class="row" data-a="rcp:${$.id}"><span class="ico">${u($.st==="Refunded"?"turn":$.k==="inspect"?"look":$.k==="close"?"key":"lock")}</span><span class="g"><b>${$.t}</b><div class="lb">${$.st}, ${wi($.at)}</div></span><b>${$.st==="Refunded"?"+":""}${b($.a)}</b></button>`)):'<p class="mu">Nothing yet. You only pay after the sellers say yes.</p>'}<h3>Pay from</h3>${O(...t.pm.map($=>K($.i,$.n,$.s,$.id===t.pmi?"":`pmset:${$.id}`,$.id===t.pmi?'<span class="lb">Default</span>':"")),K("plus","Link another bank","","pmadd"))}`)}};let Nn=[["Price agreed","Both sides said yes"],["Sign the agreement","Two minutes, with a plain version beside it"],["Pay the deposit","Held by the title company, not the seller"],["Inspection","Find out before you own it"],["Mortgage","The bank checks the home, then you"],["Last walk through","Same rooms, one day before"],["Pay the balance","Then the keys are yours"]],_n=[null,["Sign the agreement","go:sign","doc"],["Pay the deposit","pay:deposit","lock"],["Book the inspection","go:inspect","look"],["Finish the mortgage","go:loan","bank"],["Do the last walk","go:lastwalk","walk"],["Pay the balance","pay:close","key"]],Gi=["go:doc0","go:doc0","see:deposit","go:report","go:loan","go:lastwalk","see:close"];e.closing=()=>{let M=t.offer;if(!M||M.st!=="deal")return{html:j("Nothing to buy yet",'<p class="mu">When the sellers say yes, every step to the keys shows up here.</p>',{foot:M?d("See your offer","go:sent","","next"):d("Find a home","go:homes","","home")})};let z=r[M.h],ee=t.step,oe=ee===3&&t.ins?.st==="booked"?`Booked for ${Re(t.ins.d)}. The report comes here.`:ee===3&&t.ins?.st==="ready"?"The report is in.":ee===4&&t.loan?.st==="review"?"The bank is reading your file.":Nn[ee]?.[1],w=ee===3&&t.ins?.st==="ready"?["Read the report","go:report","doc"]:_n[ee],F=ee===3&&t.ins?.st==="booked"||ee===4&&t.loan?.st==="review";return{html:j("Road to the keys",`<div style="display:flex;gap:14px;align-items:center;margin-bottom:18px">${m(M.h)}<div class="g"><div class="mid">${z.name}</div><b>${b(M.a)}</b>${M.credit?`<div class="lb">${b(M.credit)} off for repairs</div>`:'<div class="lb">Keys on April 6, 2027</div>'}</div></div><div class="bar" style="margin-bottom:18px"><i style="width:${ee/7*100}%"></i></div>${ee<7?`<div class="grp" style="padding:18px 16px"><p class="lb">${F?"Waiting":"Your turn"}, step ${ee} of 6</p><div class="ti" style="margin:4px 0 6px">${Nn[ee][0]}</div><p class="mu">${oe}</p></div>`:""}${Nn.map(([$,pe],ae)=>ae===ee?"":`<${ae<ee?"button":"div"} class="row" ${ae<ee?`data-a="${Gi[ae]}"`:'style="opacity:.55"'}><span class="ck ${ae<ee?"on":""}">${u("check")}</span><span class="g"><b>${$}</b></span>${ae<ee?u("next"):""}</${ae<ee?"button":"div"}>`).join("")}<div style="margin-top:18px">${O(K("doc","Papers","","go:docs"),K("bank","Payments","","go:money"),K("chat","Message "+W(Z(M.h).n),"",`talk:${z.agent}`),K("x","Stop the purchase","","quit"))}</div>`,{foot:ee>=7?d("See the keys","go:keys","","key"):F?d("Message "+W(Z(M.h).n),`talk:${z.agent}`,"two","chat"):d(w[0],w[1],"",w[2])}),in(){t.h=M.h,wt()}}},he.see=M=>{let z=t.pays.find(ee=>ee.k===M&&ee.h===t.offer?.h);z&&he.rcp(z.id)},he.quit=()=>{let M=t.pays.find(z=>z.k==="deposit"&&z.st==="Held");_e("Stop the purchase?",M?t.step<=4?`Your conditions still protect you, so the ${b(M.a)} deposit comes back in full.`:`The mortgage is approved, so the sellers can keep the ${b(M.a)} deposit.`:"You have paid nothing yet, so there is nothing to lose.","Stop the purchase","quitok","Keep going")},he.quitok=()=>{let M=t.pays.find(z=>z.k==="deposit"&&z.st==="Held");M&&(M.st=t.step<=4?"Refunded":"Used",t.step<=4&&Ce("doc","Deposit sent back",b(M.a)+" to "+M.m,"rcp:"+M.id,1)),clearTimeout(Rt),t.offer=null,t.step=1,t.ins=t.loan=t.rep=t.sig=null,y("homes"),T(M&&M.st==="Refunded"?"Stopped. Your deposit is on its way back.":"Stopped.")},e.sign=()=>({html:j("Sign the agreement",`${O(K("tag","Price",b(st().a)),K("cal","Keys","April 6, 2027"),K("doc","Read it in plain words","","go:doc0"))}<h3>Sign with your finger</h3><div class="grp" style="padding:0;position:relative;height:190px;overflow:hidden"><canvas id="sg" class="hit" style="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair"></canvas><div style="position:absolute;left:20px;right:20px;bottom:44px;border-bottom:1px solid var(--line)"></div><span class="lb" id="sgn" style="position:absolute;left:20px;bottom:16px">${R(t.me.n)}</span><button data-a="sgx" class="lb" style="position:absolute;right:8px;bottom:2px;height:44px;padding:0 12px;color:var(--ink);font-weight:600">Clear</button></div>`,{sub:"It binds you only after both conditions are met.",foot:d("Sign and send","sgok","","check").replace('class="btn','id="sgb" disabled class="btn')}),in(){let M=l("#sg"),z=M.getBoundingClientRect(),ee=2;M.width=M.clientWidth*ee,M.height=M.clientHeight*ee;let oe=M.getContext("2d");oe.scale(ee,ee),oe.lineWidth=2.6,oe.lineCap=oe.lineJoin="round",oe.strokeStyle=getComputedStyle(document.body).color;let w=0,F=null,$=0,pe=ae=>{let Ae=M.getBoundingClientRect();return[(ae.clientX-Ae.left)*M.clientWidth/Ae.width,(ae.clientY-Ae.top)*M.clientHeight/Ae.height]};M.onpointerdown=ae=>{ae.stopPropagation();try{M.setPointerCapture(ae.pointerId)}catch{}w=1,F=pe(ae)},M.onpointermove=ae=>{if(!w)return;let Ae=pe(ae),_=[(F[0]+Ae[0])/2,(F[1]+Ae[1])/2];oe.beginPath(),oe.moveTo(...M._m||F),oe.quadraticCurveTo(...F,..._),oe.stroke(),$+=Math.hypot(Ae[0]-F[0],Ae[1]-F[1]),M._m=_,F=Ae,$>60&&(l("#sgb").disabled=!1)},M.onpointerup=M.onpointercancel=()=>{w=0,M._m=null},this.clear=()=>{oe.clearRect(0,0,999,999),$=0,l("#sgb").disabled=!0}}}),he.sgx=()=>n.scr.clear(),he.sgok=()=>{let M=l("#sg").toDataURL("image/png");Q("Sending to both sides","Signed by everyone",()=>{t.sig=M,t.step=Math.max(t.step,2),Ce("doc","Agreement signed",r[st().h].name+". The deposit is next.","go:closing",1),y("closing",{back:1})})};let kn=[["Rosa Delgado","Old houses, 19 years of them",480],["Ben Acker","Written report the same day",420],["Northside Home Check","Two people, and they climb the roof",610]];e.inspect=()=>{let M=t.ins??={k:0,d:2};return M.st?e.closing():{html:j("Pick your inspector",`${kn.map(([z,ee,oe],w)=>`<button class="grp pick ${M.k===w?"on":""}" data-a="ink:${w}"><span class="ck ${M.k===w?"on":""}">${u("check")}</span><span class="g"><b class="mid">${z}</b><div class="lb">${ee}</div></span><b>${b(oe)}</b></button>`).join("")}<h3>Which day?</h3><div class="sc">${Y.map((z,ee)=>`<button class="dy ${M.d===ee?"on":""}" data-a="ind:${ee}">${z[0]}<b>${z[1]}</b></button>`).join("")}</div>`,{sub:"They work for you, not for the seller.",foot:d(`Book ${Y[M.d][0]} for ${b(kn[M.k][2])}`,"inbook","","next")})}},he.ink=M=>{t.ins.k=+M,S()},he.ind=M=>{t.ins.d=+M,S()},he.inbook=()=>{Object.assign(t.ins,{n:kn[t.ins.k][0],p:kn[t.ins.k][2]}),he.pay("inspect")};let Si=()=>[...r[st().h].bones.filter(M=>M[2]/M[3]>.6&&M[4]).map(M=>[`${M[0]}: ${M[2]} of ${M[3]} years used`,M[2]/M[3]>.85?"Replace it soon":"Fine for now, plan for it",M[4],M[2]/M[3]>.85]),["Loose gutter at the back","Half a day of work",180,!1],["Slow drain in the bathroom","Clean the trap",240,!1]];e.report=()=>{let M=Si();t.rep??={a:new Set(M.map((w,F)=>w[3]?F:-1).filter(w=>w>=0))};let z=t.rep.a,ee=[...z].reduce((w,F)=>w+(M[F]?.[2]||0),0),oe=t.step>3;return{html:j("Inspection report",`${O(K("look",t.ins?.n||"Rosa Delgado",`${M.length} things found, ${M.filter(w=>w[3]).length||"none"} urgent`))}<h3>${oe?"What they found":"Ask the sellers to cover"}</h3>${M.map((w,F)=>`<button class="row" ${oe?"disabled":""} data-a="rpt:${F}"><span class="ck ${z.has(F)?"on":""}">${u("check")}</span><span class="g"><b>${w[0]}</b><div class="lb">${w[1]}</div></span><b class="${w[3]?"no":""}">${b(w[2])}</b></button>`).join("")}${oe&&t.offer?.credit?`<div class="grp" style="padding:16px;margin-top:18px"><b>${b(t.offer.credit)} off</b><p class="mu">Taken from the balance you pay at closing.</p></div>`:""}`,{sub:oe?"":"You have five days to ask. After that it counts as a yes.",foot:oe?d("Back to the steps","go:closing","two"):z.size?d(`Ask for ${b(ee)} off`,"rpask","","tag"):d("Accept it as it is","rpok","","check")})}},he.rpt=M=>{let z=t.rep.a;z.has(+M)?z.delete(+M):z.add(+M),S()},he.rpok=()=>{t.step=Math.max(t.step,4),y("closing",{back:1}),T("Accepted. The mortgage is next.")},he.rpask=()=>{let M=Si(),z=[...t.rep.a].reduce((oe,w)=>oe+M[w][2],0),ee=Math.round(z*.6/100)*100;Q("Asking the sellers",`They cover ${b(ee)}`,()=>{t.offer.credit=ee,t.step=Math.max(t.step,4),t.chat[r[t.offer.h].agent].push(["a",`The sellers agreed to ${b(ee)} for repairs. It comes off at closing.`]),Ce("tag",`${b(ee)} off for repairs`,"It comes off the balance at closing.","go:closing",1),y("closing",{back:1})})};let On=[["Photo ID","Passport or licence"],["Two pay slips","The latest ones"],["Two bank statements","To show the deposit is yours"],["Last tax return","All pages"]];e.loan=()=>{let M=st(),z=t.loan??={d:new Set,y:30},ee=Math.round(M.a*(1-t.deposit/100)),oe=z.y===15?.058:.064,w=ee*(oe/12)/(1-Math.pow(1+oe/12,-z.y*12)),F=z.st;return{html:j(F==="ok"?"Your mortgage is approved":F==="review"?"The bank is reading it":"Finish your mortgage",`<div class="grp" style="padding:18px 16px"><p class="lb">You borrow ${b(ee)}</p><div class="hero" id="lm" style="margin:4px 0 2px">${b(w)}</div><p class="mu">a month for ${z.y} years at ${(oe*100).toFixed(1)}%</p></div>${F?"":f("ly",[["30 years","ly:30"],["15 years","ly:15"]],z.y===15?1:0)}<h3>What the bank needs</h3>${O(...On.map(($,pe)=>`<button class="row" ${F?"disabled":""} data-a="ld:${pe}"><span class="ico">${u(z.d.has(pe)?"check":"plus")}</span><span class="g"><b>${$[0]}</b><div class="lb">${z.d.has(pe)?"Added":$[1]}</div></span>${z.d.has(pe)?"":'<span class="lb" style="color:var(--ink);font-weight:600">Add</span>'}</button>`))}<p class="lb" style="padding:0 4px">Encrypted, and seen only by your lender.</p>`,{sub:F==="review"?"This usually takes up to three weeks.":"",foot:F==="ok"?d("Back to the steps","go:closing","two"):F==="review"?d("Message Priya","talk:l","two","chat"):d(z.d.size<4?`${4-z.d.size} paper${z.d.size===3?"":"s"} to go`:"Send it to the bank","loansend","","send").replace('class="btn',`${z.d.size<4?"disabled ":""}class="btn`)}),in(){wt()}}},he.ly=M=>{t.loan.y=+M,S()},he.ld=M=>{let z=t.loan.d;z.has(+M)?z.delete(+M):z.add(+M),S()},he.loansend=()=>{t.loan.st="review",t.letter=1,y("closing",{back:1}),T("Sent. We tell you when they answer."),wt()};let rn=["Every light and tap works","The repairs you agreed on are done","The fridge and the lamps are still here","No new marks on walls or floors","The meters are read and photographed"];e.lastwalk=()=>{t.lw??=new Set;let M=t.lw.size,z=t.step>5;return{html:j("The last walk",`<button class="big" style="margin-bottom:16px" data-a="go:walk"><img src="img/v${st().h}-living.jpg" alt=""><span class="cap"><span>Compare with the model</span></span></button>${rn.map((ee,oe)=>`<button class="row" data-a="lw:${oe}"><span class="ck ${t.lw.has(oe)?"on":""}">${u("check")}</span><span class="g">${ee}</span></button>`).join("")}`,{sub:"Tell your agent today if anything is wrong.",foot:z?d("Back to the steps","go:closing","two"):d(M<rn.length?`${rn.length-M} left to check`:"Everything is right","lwok","","check").replace('class="btn',`${M<rn.length?"disabled ":""}class="btn`)}),in(){t.h=st().h}}},he.lw=M=>{t.lw.has(+M)?t.lw.delete(+M):t.lw.add(+M),S()},he.lwok=()=>{t.step=Math.max(t.step,6),y("closing",{back:1}),T("One step left.")};let zn=()=>t.offer?.st==="deal",ai=[["Purchase agreement",()=>zn()?t.sig?"Signed by both sides":"Ready for you to sign":"After the sellers say yes","The price, the dates, and what stays in the house.",()=>[`You pay ${zn()?b(t.offer.a):"the agreed price"} on April 6.`,"The fridge, the lamps and the garden table stay.","If the inspection finds trouble, you get your deposit back."],"If you change your mind for no reason, you lose the deposit."],["Loan letter",()=>t.letter?"Good for 90 days":"Not added yet","A bank saying it would lend you the money.",()=>["It is a promise to look, not a promise to pay.","A new car loan could change it."],"Do not borrow anything new before the keys."],["Inspection report",()=>t.ins?.st==="ready"||t.step>3?"Ready":t.ins?.st==="booked"?`Booked for ${Re(t.ins.d)}`:"After you book one","What is wrong with the house, in order of cost.",()=>["Every house has a list. Look for water, wiring and roof.","You have five days to ask for money off."],"Silence after five days counts as a yes."],["Title search",()=>zn()?"Clear":"After the sellers say yes","Proof that the seller really owns it.",()=>["Nobody else has a claim on the house.","The fence is 4 in on the neighbour's side."],"Ask the neighbour about the fence now, not later."]];e.docs=()=>({html:j("Papers",O(...ai.map((M,z)=>K("doc",M[0],M[1](),"dc:"+z)),K("bank","Receipts",`${t.pays.length||"No"} payment${t.pays.length===1?"":"s"}`,"go:money")),{sub:"Every paper comes with a plain version."})}),he.dc=M=>{t.dc=+M,y("doc")},e.doc0=()=>(t.dc=0,e.doc()),e.doc=()=>{let M=t.dc||0,z=ai[M],ee=M===0&&zn()&&!t.sig?d("Sign it","go:sign","","check"):M===1&&!t.letter?d("Get a loan letter","go:lender","","bank"):M===2&&(t.ins?.st==="ready"||t.step>3)&&zn()?d("Read the full report","go:report","","next"):d("Ask about this paper",M===1?"talk:l":`talk:${i().agent}`,"two","chat");return{html:j(z[0],`<h3 style="margin-top:0">What it says</h3>${z[3]().map(oe=>`<p style="padding:11px 0;border-bottom:1px solid var(--line)">${oe}</p>`).join("")}<div class="grp" style="padding:16px;margin-top:20px"><b class="no">Watch out</b><p style="margin-top:4px">${z[4]}</p></div>${M===0&&t.sig&&zn()?`<div class="grp" style="padding:14px 16px"><p class="lb">Your signature</p><img src="${t.sig}" alt="Your signature" style="height:84px;max-width:100%;display:block" class="sig"></div>`:""}<p class="lb">A summary to help you read it. The signed paper is what counts.</p>`,{sub:z[2],foot:ee})}},he.lend=()=>{t.letter=1,Ce("doc","Loan letter added",`Good for ${E(n.priceFor(t.budget))}, 90 days`,"go:docs",1),t.dc=1,y("doc"),T("Saved to your papers")},e.keys=()=>{let M=t.pays.find(oe=>oe.k==="close"),z=t.offer||{h:M?.h??t.h},ee=r[z.h];return{html:ie("It's yours. Go home.",`${X(`${ee.name}, as of 5:00 this evening. The lamps are on.`)}${d("Plan the first weeks","go:movein","","home")}${d("Done","go:homes","tx")}`),in(){t.h=z.h,s.view({scene:"home",home:z.h,open:0,mode:"orbit",shift:v(.34),cam:x({z:.8,c:{az:.1,pol:1.2}})}),le(16.85)},frame(oe){s.Q.az+=oe*.05,s.dirty()}}}}var Te=(n,e=document)=>e.querySelector(n),Pt=(n,e=document)=>[...e.querySelectorAll(n)],ct=Te("#ui"),vu=Te("#lab"),nn=(n,e,t)=>Math.min(t,Math.max(e,n)),Xr=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt()+";"),jt=n=>"$"+Math.round(n).toLocaleString("en-US"),wo=n=>n>=1e6?"$"+(n/1e6).toFixed(2)+"m":"$"+Math.round(n/1e3)+"k",ln=n=>{let e=Math.round((n%24+24)%24*60)%1440,t=e/60|0;return e%=60,`${t%12||12}:${String(e).padStart(2,"0")} ${t<12?"am":"pm"}`},Jr=n=>Math.round(n*12)/12,Co=n=>n?`${+(Math.round(n*2)/2)} h`:"None",Bi=n=>Math.round(n*39.37),bo=n=>{if(I.unit==="m")return n.toFixed(1)+" m";let e=Bi(n);return e<24?`${e} in`:`${e/12|0} ft${e%12?` ${e%12} in`:""}`},_f={bank:"M4 9.5L12 5l8 4.5zM6 9.5V17M10 9.5V17M14 9.5V17M18 9.5V17M4 19.5h16",card:"M3.5 6.5h17v11h-17zM3.5 10.5h17M7 14.5h3",faceid:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1.5M15 9v1.5M12 9v4h-1M9 15.5c1.7 1.4 4.3 1.4 6 0",cam:"M4 8h3.5L9 5.5h6L16.5 8H20v11H4zM12 16.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z",back:"M15 5l-7 7 7 7",heart:"M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z",home:"M4 11l8-6.5 8 6.5M6 9.5V19h12V9.5M10 19v-5h4v5",map:"M9 5L4 7v12l5-2 6 2 5-2V5l-5 2-6-2zM9 5v12M15 7v12",key:"M14.5 9.5a4 4 0 1 0-4 4 4 4 0 0 0 1.4-.3L14 15.5h2V17h1.5v2H20v-2.5l-5.7-5.6a4 4 0 0 0 .2-1.4zM9.5 8.5h.010",you:"M12 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5 19.5c.6-3.3 3.5-5 7-5s6.4 1.7 7 5",sun:"M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1",ear:"M5 10v4M9 7v10M13 4.5v15M17 8v8M21 10.5v3",sofa:"M5 12V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V12M3 12.5a1.8 1.8 0 0 1 3.6 0V14h10.8v-1.5a1.8 1.8 0 0 1 3.6 0V18H3zM6 18v2M18 18v2",bone:"M12 4v16M12 7H7M12 7h5M12 11H6M12 11h6M12 15H8M12 15h4",walk:"M13 6.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM12.5 9l-3.5 2-1 3M12.5 9l1 5-3 6M13.5 14l3 2.5.5 3.5M12.5 9l2.5 3 3 .5",play:"M8 5.5v13l10.5-6.5z",pause:"M8.5 6v12M15.5 6v12",tune:"M4 8h9M17 8h3M4 16h3M11 16h9M15 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",check:"M5 12.5l4.5 4.5L19 7.5",x:"M6 6l12 12M18 6L6 18",turn:"M19 12a7 7 0 1 1-2-4.9L19 9M19 4.5V9h-4.5",bin:"M5 7h14M9.5 7V4.5h5V7M7 7l.8 12.5h8.4L17 7",next:"M9 5l7 7-7 7",chat:"M5 18.5l-.8 2.5 3.3-1.2A8.5 8.5 0 1 0 4 14.5",send:"M5 12h13M12 6l6 6-6 6",vs:"M8 5v14M16 5v14M4 9h8M12 15h8",bell:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5zM10 20.5h4",look:"M11 17.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM16 16l4 4",plus:"M12 5v14M5 12h14",plan:"M4 5h16v14H4zM4 12h7M11 5v4M11 12v7M14 12h6",img:"M4 6h16v12H4zM4 15.5l4.5-4 4 3.5 3-2.5 4.5 4M15.5 10h.010",pin:"M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",tag:"M12 4h7.5v7.5L11 20l-7.5-7.5zM15.7 8.3h.010",share:"M12 14V4M8 7.5L12 3.5l4 4M6 11.5V20h12v-8.5",doc:"M7 3.5h7l4 4v13H7zM14 3.5V8h4M10 12.5h5M10 16h5",lock:"M6.5 11h11v9h-11zM9 11V8a3 3 0 0 1 6 0v3",help:"M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM9.8 9.7a2.3 2.3 0 1 1 3.3 2.2c-.7.4-1.1.8-1.1 1.6M12 16.5h.010",ruler:"M4 15.5L15.5 4 20 8.5 8.5 20zM8 11.5l2 2M11 8.5l2 2M14 5.5l2 2",out:"M14 4.5H6v15h8M11 12h9M17 9l3 3-3 3",phone:"M6 4.5h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 4.5 6.1 1.5 1.5 0 0 1 6 4.5z",scan:"M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16",people:"M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 18.5c.4-2.8 2.7-4.3 5.5-4.3s5.1 1.5 5.5 4.3M15.5 11a2.7 2.7 0 1 0-.6-5.3M17 14.4c2 .4 3.3 1.8 3.6 4.1",cal:"M5 6.5h14V19H5zM5 10.5h14M9 4v4M15 4v4",floor:"M12 5l8 4-8 4-8-4zM4 13.5l8 4 8-4"},tt=(n,e)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${e?' style="fill:currentColor"':""}><path d="${_f[n]}"/></svg>`,Lo=360,Fc=[[Lo,"Dec 26"],[79,"Mar 20"],[172,"Jun 21"]],wu=[{n:"Mara Ruiz",i:"MR"},{n:"Owen Pike",i:"OP"}],I={h:0,hour:13.5,doy:Lo,saved:new Set([0,3]),partner:{0:"Maya loves the kitchen",3:"Maya isn't sure about the fee"},visits:[],offer:null,win:!1,room:null,deposit:20,wake:7,needs:new Set(["sun","quiet","piano","commute"]),f:{price:900,beds:1,sun:0,quiet:!1,min:60},reach:60,unit:"ft",me:{n:"Sam Carter",e:"sam@example.com"},budget:4500,asks:{},seg:{},notif:{fit:!0,price:!0,visit:!0,maya:!0,offer:!0},step:1,share:!0,alerts:!0,chat:{0:[["a","Hi, I look after Alder Court. Ask me anything, including the awkward questions."]],1:[["a","Hello! Happy to show you Kiln Row or Harbor Nine whenever suits."]]}},sn=()=>He[I.h],Oc=[[0,40],[5,42],[6.5,54],[7.5,64],[8.3,69],[9.2,63],[12,59],[15,61],[17,67],[18.5,63],[21,52],[24,40]],Mf=(n,e)=>{n=(n+24)%24;let t=1;for(;Oc[t][0]<n;)t++;let s=Oc[t-1],i=Oc[t];return s[1]+(i[1]-s[1])*(n-s[0])/(i[0]-s[0])+[0,4,-22,-3][e]},wf={alder:{bed2:0,living:-5,bath:-8,office:-9,kitchen:-14,main:-17,ensuite:-14,dress:-15},kiln:{living:0,main:-1,hall:-3,landing:-6,kitchen:-17,bed2:-16,bath:-15},fern:{living:-4,kitchen:-2,main:-7,bath:-8,bed2:-5},harbor:{living:-3,main:-4,kitchen:-9,bed2:-12,bath:-13}},qt=(n,e,t,s)=>Math.max(22,Math.round(Mf(t,n)+wf[He[n].id][e]-(s?12:27))),Su=n=>n<30?"a whisper":n<36?"a library":n<42?"a fridge humming":n<49?"soft rain":n<56?"a quiet chat":"a busy cafe",vs=n=>/two$/i.test(n)?n.toLowerCase():"the "+n.toLowerCase(),or=(n=I.h)=>He[n].levels.flatMap((e,t)=>e.rooms.map(s=>({...s,l:t}))),So=n=>(He[n].id==="alder","main"),yu=.064/12,Vc=(n,e)=>n*(1-e/100)*yu/(1-Math.pow(1+yu,-360)),Sf=n=>n.bones.reduce((e,t)=>e+t[4]/Math.max(2,t[3]-t[2]>0?Math.min(t[3]-t[2]+2,18):2)/12*.5,0),Wc=(n,e=I.deposit)=>[["Mortgage",Vc(n.price,e),`${e}% down, 30 years at 6.4%`],["Property tax",n.tax/12,"Last year's bill"],...n.hoa?[["Building fee",n.hoa,"Went up 9% last year"]]:[],["Insurance",n.ins/12,"Typical quote"],["Heat and power",n.energy,"Average month"],["Repairs to save for",Sf(n),"From the age of the house"],["Getting to work",n.commute*4.6,`${n.commute} min each way`]],jr=(n,e)=>Wc(n,e).reduce((t,s)=>t+s[1],0),To={sun:["Morning sun in the kitchen",n=>{let e=re.sunAll(n,79).kitchen;return e?.first!=null&&e.first<9.5}],quiet:["A quiet bedroom",n=>qt(n,"main",7,!1)<34],piano:["Room for the piano",n=>[!0,!1,!1,!0][n]],commute:["Under 25 min to work",n=>He[n].commute<25],garden:["Somewhere to sit outside",()=>!0],low:["No big repairs soon",n=>!He[n].bones.some(e=>e[2]>=e[3]*.85)]},Xc=n=>[...I.needs].map(e=>[To[e][0],To[e][1](n)]),Tu=()=>I.out?tt("you"):I.me.pic?`<img src="${I.me.pic}" alt="">`:I.me.n?Xr(I.me.n.split(" ").map(n=>n[0]).join("").slice(0,2)):tt("you"),Et=(n,e,t="",s="",i)=>{let r=/two|tx/.test(t);return!r&&!s&&(s="next"),`<button class="btn ${t} ${r?"":"has"}" data-a="${e}">${r&&s?tt(s):""}<span>${n}</span>${r?"":`<em class="${i?"s":""}">${tt(s)}</em>`}</button>`},cn=(n="",e="",t="back")=>`<div class="top"><button class="rd" data-a="${t}" aria-label="Back">${tt("back")}</button><div class="g mid" style="text-align:center">${n}</div>${e||'<div style="width:46px"></div>'}</div>`,bs=(n=I.h)=>`<button class="rd" data-a="save:${n}" aria-label="Keep this home">${tt("heart",I.saved.has(n))}</button>`,Po=(n,e,t,s="")=>{let i=I.seg[n]??t;return I.seg[n]=t,`<div class="seg ${s}" style="--n:${e.length};--k:${t}" data-from="${i}" data-to="${t}"><i></i>${e.map(([r,a,o],l)=>`<button class="${l===t?"on":""}" data-a="${a}"${o?` aria-label="${o}"`:""}>${r}</button>`).join("")}</div>`},Eu=()=>Pt(".seg[data-from]").forEach(n=>{let e=+n.dataset.from,t=+n.dataset.to;if(e===t)return;let s=n.classList.contains("v")?"Y":"X";Te("i",n).animate([{transform:`translate${s}(${e*100}%)`},{transform:`translate${s}(${t*100}%)`}],{duration:520,easing:getComputedStyle(document.documentElement).getPropertyValue("--sp")||"ease-out"})}),jc=n=>`<div class="th"><img src="img/${He[n].id}.webp" alt=""></div>`,_s=()=>'<svg class="arc hit" role="slider" tabindex="0" aria-label="Time of day" aria-valuemin="0" aria-valuemax="24"></svg>',qc=()=>sn().levels.length>1?`<div class="still" style="position:absolute;right:16px;top:calc(var(--top) + 58px);pointer-events:auto">${Po("lvl",[["2","level:1","Upstairs"],["1","level:0","Downstairs"]],re.level?0:1,"gl v")}</div>`:"",Hi=(n,e,t,s,i,r="")=>`<input type="range" id="${n}" min="${e}" max="${t}" step="${s}" value="${i}" ${r?`style="--tc:${r}"`:""} aria-label="${n}">`,qr=(n,e,t)=>`<button class="sw ${e?"on":""}" data-a="${n}" role="switch" aria-checked="${e}" aria-label="${t}"></button>`,Au=()=>Te("#phone").clientWidth||393,Yr=()=>Te("#phone").clientHeight||852,ri=(n={})=>{let e=He[n.home??I.h],t=Au()/Yr();return{az:.62,pol:1.08,dist:(n.z??1)*e.rad*2.95/t*.98,tx:0,ty:e.id==="harbor"?-3.6:.6,tz:e.id==="alder"?1.6:.6,...n.c}},xn=n=>Yr()*(.5-n),Zr=(n={})=>ri({z:Yc().k,c:{pol:.72,az:.42,ty:sn().id==="harbor"?.6:.4,tz:0,...n}}),Yc=()=>({alder:{k:.68},kiln:{k:.62},fern:{k:.58},harbor:{k:.56}})[sn().id];re.onSky=(n,e,t)=>{let s=document.documentElement.style;s.setProperty("--s1",n),s.setProperty("--s2",e);let i=t<-6?"night":t<1?"day dusk":"day";document.body.className!==i&&(document.body.className=i)};var ys=null,Tf=45.5;function _i(){Pt(".arc").forEach(n=>{let e=n.clientWidth||353,t=92,s=66,i=Math.min(2.4,54/Math.max(12,90-Tf+23.44*Math.sin(2*Math.PI*(284+I.doy)/365))),r=u=>s-u*(u>0?i:.42),a=n.dataset.k==="noise";n.setAttribute("viewBox",`0 0 ${e} ${t}`);let o=u=>10+(e-20)*u/24;if(!n.firstChild||n._d!==I.doy+a+I.h+I.win+e){n._d=I.doy+a+I.h+I.win+e;let u="",d="",[p,f]=Uc(I.doy);if(a){let m=I.room||So(I.h),x=`M${o(0)} 70`;for(let v=0;v<=24;v+=.25)x+=`L${o(v).toFixed(1)} ${(70-(qt(I.h,m,v,I.win)-20)*1.35).toFixed(1)}`;n.innerHTML=`<path d="${x}L${o(24)} 70Z" fill="var(--ink)" opacity=".16"/>`}else{for(let m=0;m<=24;m+=.25)u+=(u?"L":"M")+o(m).toFixed(1)+" "+r(Zn(m,I.doy).alt).toFixed(1);for(let m=p;m<=f+.01;m+=(f-p)/60)d+=(d?"L":"M")+o(m).toFixed(1)+" "+r(Math.max(0,Zn(m,I.doy).alt)).toFixed(1);n.innerHTML=`<path d="${u}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" opacity=".5"/><path d="${d}" fill="none" stroke="var(--sun)" stroke-width="5" stroke-linecap="round"/><path d="M${o(0)} ${s}H${o(24)}" stroke="var(--ink)" opacity=".22"/>`}let g=a?[6,12,18]:[p,f];n.innerHTML+=g.map(m=>`<text x="${o(m)}" y="87" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="500" opacity=".75">${ln(Jr(m))}</text>`).join("")+'<g class="hd"><circle r="17" fill="var(--sf)" style="filter:drop-shadow(0 3px 8px rgba(0,0,0,.28))"/><circle class="k" r="11"/></g>'}let l=Zn(I.hour,I.doy).alt,c=a?70-(qt(I.h,I.room||So(I.h),I.hour,I.win)-20)*1.35:r(l);Te(".hd",n).setAttribute("transform",`translate(${o(I.hour)} ${nn(c,-2,74)})`),Te(".k",n).setAttribute("fill",a?"var(--ink)":l>-1?"var(--sun)":"var(--mut)"),n.setAttribute("aria-valuenow",I.hour.toFixed(1)),n.setAttribute("aria-valuetext",ln(I.hour))})}function At(n){I.hour=(n%24+24)%24,re.time(I.hour,I.doy),_i(),dt?.tick?.()}document.addEventListener("pointerdown",n=>{let e=n.target.closest?.(".arc");e&&(n.preventDefault(),Kr(),ys=e,e.setPointerCapture(n.pointerId),Ru(n))});document.addEventListener("pointermove",n=>{ys&&Ru(n)});document.addEventListener("pointerup",()=>{ys=null});document.addEventListener("pointercancel",()=>{ys=null});function Ru(n){let e=ys.getBoundingClientRect(),t=e.width/ys.clientWidth;At(nn(((n.clientX-e.left)/t-10)/(ys.clientWidth-20)*24,0,23.98))}document.addEventListener("keydown",n=>{document.activeElement?.classList?.contains("arc")&&/Arrow(Left|Right)/.test(n.key)&&(n.preventDefault(),Kr(),At(I.hour+(n.key==="ArrowRight"?.25:-.25)))});var zt=null,Kr=()=>{zt&&(zt=null,Pt("[data-a=play]").forEach(n=>n.innerHTML=tt("play",1)))};re.onTick=n=>{if(zt){zt.t+=n;let e=I.hour+n*zt.v;if(zt.left!=null&&(zt.left-=n*zt.v)<=0){At(e);let t=zt.done;Kr(),t?.();return}At(e)}dt?.frame?.(n)};re.onTouch=()=>{};function Io(n,e,t=jt){if(!n)return;let s=n._v??e*.92;n._v=e;let i=performance.now();cancelAnimationFrame(n._r);let r=a=>{let o=nn((a-i)/620,0,1),l=1-Math.pow(1-o,4);n.textContent=t(s+(e-s)*l),o<1&&(n._r=requestAnimationFrame(r))};n.textContent=t(s),n._r=requestAnimationFrame(r)}function xs(n){vu.innerHTML="",re.labels=n.map(e=>{let t=document.createElement("div");return t.className="lbl "+(e.c||""),t.innerHTML=e.html,e.on&&t.firstElementChild.addEventListener("click",e.on),vu.append(t),{el:t,pos:e.pos,home:e.home,id:e.id}}),re.dirty()}var Cu=(n,e=0)=>[n.r[0]+n.r[2]/2,e+.5,n.r[1]+n.r[3]/2],Lu=n=>re.home(I.h).levels[n].y,In=null,bi=null;function Bc(n){if(!n){if(bi){bi.g.gain.linearRampToValueAtTime(0,In.currentTime+.3);let l=bi;setTimeout(()=>l.src.stop(),400),bi=null}return}In??=new(window.AudioContext||window.webkitAudioContext),In.resume();let e=In.sampleRate*4,t=In.createBuffer(1,e,In.sampleRate),s=t.getChannelData(0),i=0;for(let l=0;l<e;l++){i=i*.985+(Math.random()*2-1)*.05;let c=l/e,h=.45+.55*Math.pow(Math.sin(c*Math.PI*2)*.5+.5,3)+.25*Math.pow(Math.sin(c*Math.PI*6+1)*.5+.5,6);s[l]=(i*2.2+(Math.random()*2-1)*.03)*h}for(let l=0;l<4e3;l++){let c=l/4e3;s[l]=s[l]*c+s[e-4e3+l]*(1-c)}let r=In.createBufferSource();r.buffer=t,r.loop=!0,r.loopEnd=4-4e3/In.sampleRate;let a=In.createBiquadFilter();a.type="lowpass";let o=In.createGain();o.gain.value=0,r.connect(a).connect(o).connect(In.destination),r.start(),bi={src:r,f:a,g:o},Pu()}function Pu(){if(!bi)return;let n=qt(I.h,I.room||So(I.h),I.hour,I.win),e=In.currentTime;bi.f.frequency.linearRampToValueAtTime(I.win?2600:420,e+.25),bi.g.gain.linearRampToValueAtTime(nn(Math.pow(10,(n-56)/26),.015,.9),e+.25)}function Ef(){let n=re.sunAll(I.h,I.doy),e=or().filter(c=>!/bath|ensuite|dress|hall|landing/.test(c.id)),t=[],s=So(I.h),[i,r]=Uc(I.doy);t.push([0,"Everyone is asleep. "+qt(I.h,s,2,!1)+" dB in the bedroom."]),t.push([I.wake,"You wake up. "+(I.wake<i?"It is still dark outside.":"It is already light.")]);for(let c of e){let h=n[c.id];h?.first!=null&&(t.push([h.first+.05,`Sun reaches ${vs(c.n)}.`]),h.hours>1&&h.last<r-.3&&t.push([h.last,`The sun leaves ${vs(c.n)}.`]),h.hours>2.5&&t.push([h.bestAt,`${vs(c.n).replace(/^./,u=>u.toUpperCase())} is at its brightest.`]))}let a=e.filter(c=>n[c.id]?.first==null);a.length&&t.push([12.02,`No sun at all in ${a.map(c=>vs(c.n)).slice(0,2).join(" or ")} today.`]);let o=e.map(c=>[qt(I.h,c.id,8.3,!0),c]).sort((c,h)=>h[0]-c[0])[0];t.push([8.3,`The road is at its loudest. ${o[0]} dB in ${vs(o[1].n)} with the window open.`]),t.push([r+.05,"The sun sets. The lamps come on."]),t.push([22,qt(I.h,s,22.5,!0)<=36?"Quiet enough to sleep with the window open.":"Shut the window tonight. The road is still going."]),t.sort((c,h)=>c[0]-h[0]);let l=[];for(let c of t)(!l.length||c[0]-l.at(-1)[0]>.42)&&l.push(c);return l}var Qr=window.parent!==window,Iu="daylong1",Af=new Set(["off","wy","pb","pbt","h","hour","seg","cd","typed","ct","auto","hit","sh","nw"]),xu=0,Rf=(n,e)=>e instanceof Set?{$s:[...e]}:e,Cf=(n,e)=>e&&e.$s?new Set(e.$s):e;function ea(){Qr||(clearTimeout(xu),xu=setTimeout(()=>{try{let n={};for(let e in I)Af.has(e)||(n[e]=I[e]);n.$t=Object.fromEntries(Object.entries(Ut).map(([e,t])=>[e,{n:t.n,pic:t.pic,w:t.w,d:t.d,h:t.h,own:t.own}])),localStorage.setItem(Iu,JSON.stringify(n,Rf))}catch{}},250))}if(!Qr)try{let n=JSON.parse(localStorage.getItem(Iu)||"null",Cf);if(n){let e=n.$t||{};delete n.$t,Object.assign(I,n);for(let t in e){let s=Ut[t]||Ut[e[t].pic];s&&(Ut[t]?Object.assign(Ut[t],{w:e[t].w,d:e[t].d}):Ut[t]={...s,...e[t]})}}}catch{}I.feed??=[{i:"tag",t:"Kiln Row dropped $13,000",s:"Now $612,000. The boiler came up at a visit.",a:"open:1:history",at:"2 h ago",un:1},{i:"people",t:"Maya isn't sure about Harbor Nine",s:"She wrote: the fee keeps going up.",a:"go:partner",at:"This morning",un:1},{i:"sun",t:"The shortest days are over",s:"See how each home does in March.",a:"open:0:day",at:"Tuesday"},{i:"home",t:"Fernhill Cabin fits two of your needs",s:"Quiet, but 48 min from work.",a:"open:2",at:"Monday"}];var Du={},Zc=[[["living",13,"Living room"],["kitchen",10,"Kitchen"],["main",14.5,"Main bedroom"],["office",11,"Study"],["front",16.75,"From outside"]],[["living",11,"Living room"],["kitchen",12,"Kitchen"],["main",10.5,"Main bedroom"],["bed2",12,"Back bedroom"],["front",16.75,"From outside"]],[["living",13,"Living room"],["kitchen",12.5,"Kitchen"],["main",11,"Bedroom"],["bed2",11,"Small bedroom"],["front",16.75,"From outside"]],[["living",15,"Living room"],["kitchen",12,"Kitchen"],["main",11,"Main bedroom"],["bed2",12,"Second bedroom"],["front",16.75,"From outside"]]],Mt={},ir=[],Jc=[["homes","home","Homes"],["map","map","Map"],["saved","heart","Saved"],["visits","key","Visits"]],_o=new Set(["homes","map","saved","visits","search","welcome"]),ar=Te("#bar");ar.innerHTML=`<div class="tb gl"><i id="drop"></i>${Jc.map(([n,e,t])=>`<button data-k="${n}">${tt(e)}${t}</button>`).join("")}</div><button class="sr gl" data-k="search" aria-label="Search">${tt("look")}</button>`;var Tt={x:0,v:0,to:0,drag:!1};function Eo(n){let e=Jc.findIndex(s=>s[0]===n),t=e>=0||n==="search";ar.classList.toggle("off",!t),ar.inert=!t,t&&(Pt("#bar .tb button").forEach((s,i)=>{s.classList.toggle("on",i===e),s.toggleAttribute("aria-current",i===e)}),Te("#bar .sr").classList.toggle("on",n==="search"),Te("#drop").style.opacity=e<0?0:1,e>=0&&Uu(e))}var sr=()=>(Te("#bar .tb").clientWidth-8)/4,$i=0;function Uu(n){Tt.to=n*sr(),$i||($i=requestAnimationFrame(Ao))}function Ao(){$i=0;let n=Te("#drop");Tt.v+=(Tt.to-Tt.x)*.16,Tt.v*=.7,Tt.x+=Tt.v;let e=Math.min(.22,Math.abs(Tt.v)/70);n.style.transform=`translateX(${Tt.x.toFixed(2)}px) scale(${1+e},${1-e*.55})`,Math.abs(Tt.v)>.05||Math.abs(Tt.to-Tt.x)>.05?$i=requestAnimationFrame(Ao):(Tt.x=Tt.to,n.style.transform=`translateX(${Tt.x}px)`)}{let n=Te("#bar .tb"),e=s=>{let i=n.getBoundingClientRect();return(s.clientX-i.left)*n.clientWidth/i.width-4};n.addEventListener("pointerdown",s=>{n.setPointerCapture(s.pointerId),ar.classList.add("press"),Tt.drag=!0,Te("#drop").style.opacity=1,Tt.to=nn(e(s)-sr()/2,0,sr()*3),$i||($i=requestAnimationFrame(Ao))}),n.addEventListener("pointermove",s=>{Tt.drag&&(Tt.to=nn(e(s)-sr()/2,0,sr()*3),$i||($i=requestAnimationFrame(Ao)))});let t=s=>{if(!Tt.drag)return;Tt.drag=!1,ar.classList.remove("press");let i=nn(Math.floor(e(s)/sr()),0,3);Uu(i),s.type==="pointerup"?yt(Jc[i][0]):Eo(at)};n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t),ar.addEventListener("click",s=>{let i=s.target.closest("button");i&&(i.classList.contains("sr")||s.detail===0)&&yt(i.dataset.k)})}function bu(){let n=Te("#bar .tb"),e=n.clientWidth,t=n.clientHeight;if(!e||!/Chrome\//.test(navigator.userAgent)||re.lite)return;let s=document.createElement("canvas");s.width=e,s.height=t;let i=s.getContext("2d"),r=i.createImageData(e,t),a=t/2,o=20;for(let c=0;c<t;c++)for(let h=0;h<e;h++){let u=nn(h,a,e-a),d=h-u,p=c-a,f=Math.hypot(d,p)||1,g=nn((f-(a-o))/o,0,1),m=g*g*g,x=(c*e+h)*4;r.data[x]=128-d/f*m*127,r.data[x+1]=128-p/f*m*127,r.data[x+2]=128,r.data[x+3]=255}i.putImageData(r,0,0);let l=Te("#lgm");l.setAttribute("width",e),l.setAttribute("height",t),l.setAttribute("href",s.toDataURL()),document.documentElement.classList.add("lens")}re.onSlow=()=>{document.documentElement.classList.remove("lens"),document.documentElement.classList.add("lite")};var dt=null,at="",Pn=Te("#out"),Nu="cubic-bezier(.32,.72,0,1)",Lf=matchMedia("(prefers-reduced-motion:reduce)").matches,_u=0,xi=0;function Pf(n,e,t){let s=Te(".scr",ct);if(clearTimeout(_u),Pn.innerHTML="",Pn.getAnimations().forEach(h=>h.cancel()),ct.getAnimations().forEach(h=>h.cancel()),!s||Lf)return()=>{};Te("#sso",s)?.remove();let i=Te(".full",s),r=!!i,a=i?.scrollTop||0;s.querySelectorAll("[id]").forEach(h=>h.removeAttribute("id")),s.inert=!0,Pn.append(s),i&&(i.scrollTop=a),s.querySelectorAll(".scr>*").forEach(h=>h.style.animation="none"),[...s.children].forEach(h=>h.style.animation="none");let o=xi;xi=0,ct.style.transform="",Pn.style.zIndex=n&&r?3:1;let l=100,c={duration:460,easing:Nu,fill:"both"};return()=>{let h=Te(".scr",ct),u=470;t||!r&&!e?(Pn.style.zIndex=1,Pn.animate([{opacity:1},{opacity:0}],{duration:t?180:240,fill:"both",easing:"ease-out"}),t&&e&&ct.animate([{opacity:0},{opacity:1}],{duration:220,easing:"ease-out"}),u=250):n?(r?Pn.animate([{transform:`translateX(${o}px)`,boxShadow:"-30px 0 60px rgba(8,14,20,.22)"},{transform:`translateX(${l}%)`,boxShadow:"-30px 0 60px rgba(8,14,20,0)"}],{...c,duration:o?300:440}):Pn.animate([{opacity:1},{opacity:0}],{duration:200,fill:"both"}),e&&r?ct.animate([{transform:"translateX(-28%)",filter:"brightness(.9)"},{transform:"none",filter:"none"}],{...c,fill:"none"}):e&&ct.animate([{opacity:0},{opacity:1}],{duration:240})):e?(ct.animate([{transform:`translateX(${l}%)`},{transform:"none"}],{...c,fill:"none"}),Pn.animate(r?[{transform:"none",filter:"none"},{transform:"translateX(-28%)",filter:"brightness(.9)"}]:[{opacity:1},{opacity:.4}],c)):Pn.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateX(-12%)"}],{duration:260,fill:"both",easing:"ease-out"}),e&&[...h.children].forEach(d=>d.style.animation="none"),_u=setTimeout(()=>{Pn.getAnimations().forEach(d=>d.cancel()),Pn.innerHTML=""},u)}}var If=new Set(["saved","visits","partner","alerts","visit","onsite","verdict","inbox","chat","offer","offerrev","sent","counter","closing","sign","pay","receipt","money","inspect","report","loan","lastwalk","docs","doc","keys","movein","me","notif","share","budget","bye"]),ku=n=>Mt[I.out&&!I.join&&If.has(n)?"gate":n]();function yt(n,e={}){if(n==="doc0"&&(Mt.doc0(),n="doc"),!Mt[n]||n===at&&!e.force)return;Kr(),Bc(!1),dt?.leave?.();let t=Te(".full",ct)?.scrollTop||0,s=_o.has(n)&&(_o.has(at)||!at);e.back&&ir.length&&ir.at(-1)[0]===n?ir.pop():!e.back&&at&&at!==n&&!e.replace&&ir.push([at,I.h,t]),_o.has(n)&&(ir.length=0),at==="chat"&&(I.ct=null),at=n,Te("#toast").classList.remove("on"),xs([]),re.paint(null),re.onSlide=re.onTap=re.onFit=re.onRoom=null,re.hide=!1,/^(fit|measure|things)$/.test(n)||(re.clearItems(),re.showFurn=!0),re.zmin=26,dt=ku(n),Te("#phone").classList.toggle("pg",/class="full/.test(dt.html));let i=Pf(!!e.back,/class="full/.test(dt.html),s);if(ct.innerHTML=`<div class="scr" data-s="${n}">${dt.html}</div>`,Pt(".scr>*",ct).forEach((r,a)=>r.style.animationDelay=Math.min(a*45,180)+"ms"),dt.in?.(),e.y&&Te(".full",ct)&&(Te(".full",ct).scrollTop=e.y),Pt("input[type=range]",ct).forEach(Mi),Eu(),_i(),Eo(n),i(),re.dirty(),ea(),Pt("#idx button").forEach(r=>r.classList.toggle("on",r.dataset.s===n)),Qr)Mo();else try{history.replaceState(null,"","#"+n)}catch{}}var Jn=()=>{let n=Te(".full",ct)?.scrollTop;dt=ku(at),ct.innerHTML=`<div class="scr" data-s="${at}">${dt.html}</div>`,Pt(".scr>*",ct).forEach(e=>e.style.animation="none"),dt.in?.(!0),Pt("input[type=range]",ct).forEach(Mi),Eu(),_i(),n&&Te(".full",ct)&&(Te(".full",ct).scrollTop=n),ea()},Ou=()=>{let n=ir.pop();if(!n)return yt("homes",{back:1});I.h=n[1],yt(n[0],{back:1,y:n[2]})};{let n=Te("#phone"),e=0,t=0,s=1,i=1;n.addEventListener("pointerdown",a=>{let o=n.getBoundingClientRect();i=o.width/n.clientWidth,s=n.clientWidth,(a.clientX-o.left)/i<22&&!_o.has(at)&&Te('.top [data-a="back"]',ct)&&!Te("#sso")&&(t=1,e=a.clientX,xi=0,a.stopPropagation())},!0),addEventListener("pointermove",a=>{t&&(xi=Math.max(0,(a.clientX-e)/i),Te(".full",ct)&&(ct.style.transform=`translateX(${xi}px)`))});let r=a=>{if(t){if(t=0,a.type==="pointerup"&&xi>s*.28)return Ou();Te(".full",ct)&&xi&&ct.animate([{transform:`translateX(${xi}px)`},{transform:"none"}],{duration:320,easing:Nu}),ct.style.transform="",xi=0}};addEventListener("pointerup",r),addEventListener("pointercancel",r)}var Mi=n=>n.style.setProperty("--v",(n.value-n.min)/(n.max-n.min)*100+"%");document.addEventListener("input",n=>{n.target.type==="range"&&Mi(n.target)});var Ro,rr=(n,e)=>{let t=Te("#toast");if(t.textContent=n,e){let s=document.createElement("button");s.textContent="Undo",s.onclick=()=>{t.classList.remove("on"),e()},t.append(s)}t.classList.add("on"),clearTimeout(Ro),Ro=setTimeout(()=>t.classList.remove("on"),e?4200:2200)};Mt.welcome=()=>({html:`<div class="fadeb still"></div><div style="position:absolute;left:24px;right:24px;top:calc(var(--top) + 14px)" class="mid">Daylong</div>
 <div style="position:absolute;left:24px;right:24px;bottom:34px"><h1 class="hero" style="margin:0 0 12px">Spend the day before you spend the money.</h1><p style="margin-bottom:22px;font-size:17px;max-width:32ch">Every home here is a full 3D model with its own sun. Live a day inside, then decide.</p>${Et("Set up my day","join","","next")}<div class="rowb" style="margin-top:10px">${Et("Look around first","go:homes","two gl")}${Et("Sign in","go:signin","two gl")}</div></div>`,in(){I.h=0,re.view({scene:"home",home:0,jump:1,open:0,mode:"orbit",shift:xn(.36),cam:ri({z:.98,c:{az:.62}})}),re.P.build=0,re.Q.build=0,re.V0?.(),re.P.az=re.Q.az-1.3,setTimeout(()=>{re.Q.build=1,re.dirty()},350),At(15)},frame(n){re.Q.az+=n*.045,re.dirty()}});Mt.setup=()=>({html:`<div class="full"><h1 class="ti" style="margin:0 0 6px">What does your day look like?</h1><p class="mu">We check every home against it.</p>
 <h3>I wake up at</h3><div class="mid" id="wk" style="font-size:44px">${ln(I.wake)}</div>${Hi("wake",4,11,.25,I.wake)}
 <h3>I need</h3>${Object.entries(To).map(([n,e])=>`<div class="row"><span class="g">${e[0]}</span>${qr("need:"+n,I.needs.has(n),e[0])}</div>`).join("")}</div>${cn()}
 <div class="foot still">${Et(I.join?"Next":"Find homes for this day",I.join?"go:budget":"go:homes","",I.join?"next":"")}</div>`,in(){Te("#wake").oninput=n=>{I.wake=+n.target.value,Te("#wk").textContent=ln(I.wake)}}});Mt.homes=()=>{re.order.includes(I.h)||(I.h=re.order[0]??0);let n=!re.order.length;return{html:`<div class="fadeb still"></div><div class="top"><button class="pill" data-a="go:filter">${tt("tune")}${re.order.length} home${re.order.length===1?"":"s"}, ${I.f.price>=900?"any price":"under $"+I.f.price+"k"}</button><div class="g"></div><button class="rd" data-a="go:alerts" aria-label="Alerts">${tt("bell")}${!I.out&&Do.unread()?'<i class="bdg"></i>':""}</button><button class="rd mepic" data-a="go:you" aria-label="You" style="font-weight:650;font-size:15px">${Tu()}</button></div>
 <div id="hi" style="position:absolute;left:20px;right:20px;bottom:calc(98px + var(--bot))"></div>`,in(){if(n){re.hide=!0,Te("#hi").innerHTML=`<div class="ti">No homes match your filters</div><p style="margin:8px 0 18px">Change your filters to see more homes.</p>${Et("Change filters","go:filter")}`;return}re.view({scene:"home",home:I.h,open:0,level:0,mode:"slide",shift:xn(.29),cam:ri({z:1.12})}),re.Q.build=1,At(I.hour),this.info(),re.onSlide=e=>{let t=re.order[e];if(t===I.h)return;I.h=t;let[s,i]=[re.P.slide,re.Q.slide];re.cur=t,re.level=0,Object.assign(re.Q,ri({z:1.1})),re.time(I.hour,I.doy),this.info()},re.onTap=()=>yt("detail")},info(){let e=sn(),t=Xc(I.h),s=t.filter(i=>i[1]).length;Te("#hi").innerHTML=`<div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:6px"><span class="mid">${e.name}</span><span class="dots">${re.order.map(i=>`<i class="${i===I.h?"on":""}"></i>`).join("")}</span></div>
  <div style="display:flex;justify-content:space-between;align-items:center"><div class="hero" id="pr">${jt(e.price)}</div>${bs()}</div><p style="margin:10px 0 8px;font-size:17px;line-height:1.35">${e.truth}</p><button class="facts" data-a="go:why" style="align-items:center;min-height:32px"><span>${e.beds} bed${e.study?" + study":""}</span><span>${e.sqft.toLocaleString()} sq ft</span><span style="text-decoration:underline;text-underline-offset:4px">${t.length?`${s} of ${t.length} needs`:"Set your needs"}</span></button>
  <div style="margin:8px 0 12px">${_s()}</div><div class="rowb">${Et("Live a day here","day!","","sun",1)}<button class="btn two gl" style="flex:.5" data-a="go:detail">Details</button></div>`,Io(Te("#pr"),e.price),Pt("#hi>*").forEach((i,r)=>{i.style.animation=`up .55s ${r*30}ms var(--sp) both`}),_i()}}};Mt.why=()=>{let n=Xc(I.h);return{html:`${cn("")}<div class="sheet"><div class="ti" style="margin:10px 0 4px">${sn().name}, for your day</div>${n.map(([e,t])=>`<div class="row"><span class="${t?"ok":"no"}">${tt(t?"check":"x")}</span><span class="g">${e}</span><span class="lb">${t?"Yes":"No"}</span></div>`).join("")}<div style="margin-top:14px" class="rowb">${Et("My needs","go:setup","two")}${Et("See the home","go:detail")}</div></div>`,in(){re.view({mode:"orbit",shift:xn(.27),cam:ri({z:.95})})}}};var zu=n=>He.map((e,t)=>t).filter(e=>{let t=He[e],s=re.sunAll(e,79);return t.price<=n.price*1e3&&t.beds>=n.beds&&(s.living?.hours||0)>=n.sun&&(!n.quiet||qt(e,"main",23,!0)<=36)&&t.commute<=n.min});function Kc(){re.order=zu(I.f),re.P.slide=re.Q.slide=0,re.order.includes(I.h)||(I.h=re.order[0]??I.h)}Mt.filter=()=>{let n=I.f,e=()=>zu(n);return{html:`<div class="full"><h1 class="ti" style="margin:0 0 20px">Filters</h1>
 <div class="row" style="border:0;padding:0"><b class="g">Up to</b><b id="fp">$${n.price}k</b></div>${Hi("fprice",400,900,10,n.price)}
 <div class="row" style="border:0;padding:8px 0 0"><b class="g">Sun in the living room, in spring</b><b id="fs">${n.sun?n.sun+" h or more":"Any"}</b></div>${Hi("fsun",0,11,1,n.sun,"var(--sun)")}
 <div class="row" style="border:0;padding:8px 0 0"><b class="g">Door to desk</b><b id="fm">Under ${n.min} min</b></div>${Hi("fmin",10,60,5,n.min)}
 <div class="row"><b class="g">Bedrooms</b><span class="st"><button data-a="beds:-1" aria-label="Fewer">\u2212</button><b>${n.beds}+</b><button data-a="beds:1" aria-label="More">+</button></span></div>
 <div class="row"><span class="g"><b>Sleep with the window open</b><div class="lb">36 dB or less at 11 pm</div></span>${qr("fq",n.quiet,"Quiet nights")}</div></div>${cn()}<div class="foot still">${Et("","apply")}</div>`,in(){let t=()=>{let s=e().length;Te("[data-a=apply] span").textContent=s?`Show ${s} home${s>1?"s":""}`:"No homes match yet",I.hit=e()};for(let[s,i,r,a]of[["fprice","price","fp",o=>`$${o}k`],["fsun","sun","fs",o=>o?o+" h or more":"Any"],["fmin","min","fm",o=>`Under ${o} min`]])Te("#"+s).oninput=o=>{n[i]=+o.target.value,Te("#"+r).textContent=a(n[i]),Mi(o.target),t()};t()}}};Mt.map=()=>({html:`<div class="top"><div class="pill">${tt("map")}Portland, ${ln(I.hour)}</div></div><div class="sheet" style="bottom:calc(92px + var(--bot));padding-bottom:14px" id="mp"></div>`,sel:null,in(){re.view({scene:"city",mode:"pan",shift:xn(.35),cam:{az:.5,pol:.82,dist:70,tx:1.2,ty:0,tz:-.6}}),re.zmin=20,re.zmax=110,At(I.hour),xs(He.map((n,e)=>({c:"pin",id:e,pos:[n.map[0],n.id==="harbor"?1.5:.4,n.map[1]],html:`<button class="tag" data-i="${e}">${wo(n.price)}</button>`,on:()=>{I.h=e,this.show(e)}}))),this.show(null)},show(n){let e=Te("#mp");if(Pt(".pin .tag").forEach(t=>t.classList.toggle("on",+t.dataset.i===n)),n==null){e.innerHTML=`<div class="row" style="border:0;padding:2px 0 0"><span class="g"><b>Door to desk</b><div class="lb">Homes further away fade out</div></span><b id="rc">Under ${I.reach} min</b></div>${Hi("reach",5,60,1,I.reach)}<div style="height:4px"></div>${_s()}`;let t=()=>{Pt(".pin").forEach((s,i)=>s.style.opacity=He[i].commute<=I.reach?1:.22)};Te("#reach").oninput=s=>{I.reach=+s.target.value,Te("#rc").textContent=`Under ${I.reach} min`,Mi(s.target),t()},Mi(Te("#reach")),t(),_i()}else{let t=He[n];re.Q.tx=t.map[0],re.Q.tz=t.map[1],re.Q.dist=38,e.innerHTML=`<div style="display:flex;gap:14px;align-items:center;animation:up .5s var(--sp) both">${jc(n)}<div style="flex:1"><div class="mid">${t.name}</div><div style="font-weight:600">${jt(t.price)}</div><div class="lb">${t.commute} min to your desk, ${qt(n,"main",23,!0)} dB at night</div></div></div><div class="rowb" style="margin-top:12px">${Et("Back to the map","mapall","two")}${Et("Open","go:detail")}</div>`}},tick(){let n=Te(".top .pill");n&&(n.innerHTML=tt("map")+"Portland, "+ln(I.hour))}});var Df=[["day","sun","Day"],["listen","ear","Listen"],["fit","sofa","Fit"],["bones","bone","Condition"],["walk","walk","Walk"]];Mt.detail=()=>{I.recent=[I.h,...(I.recent||[]).filter(i=>i!==I.h)].slice(0,3);let n=sn(),e=re.sunAll(I.h,I.doy),t=or().filter(i=>!/bath|ensuite|dress|hall|landing/.test(i.id)),s=wu[n.agent];return{html:`${cn("",`<button class="rd" data-a="go:compare" aria-label="Compare">${tt("vs")}</button>`+bs())}
 <div class="still" style="position:absolute;left:16px;right:16px;bottom:390px;transition:opacity .3s" id="rail"><div class="rail gl">${Df.map(([i,r,a])=>`<button data-a="${i==="day"?"day!":"go:"+i}">${tt(r)}${a}</button>`).join("")}</div></div>
 <div class="sheet" id="sh" style="height:370px;padding-bottom:0;overflow:hidden;display:flex;flex-direction:column"><button class="grab" data-a="grow" aria-label="Show more"></button><div id="shb" style="flex:1;overflow:hidden;margin:0 -16px;padding:0 20px 110px;scrollbar-width:none">
  <div style="display:flex;justify-content:space-between;align-items:baseline"><span class="mid">${n.name}</span><span class="lb">Built ${n.year}</span></div><div class="hero" style="margin:4px 0 10px">${jt(n.price)}</div>
  <p style="font-size:17px;line-height:1.35">${n.truth}</p><div class="facts" style="margin:12px 0 4px"><span>${n.beds} bed${n.study?" + study":""}</span><span>${n.baths} bath</span><span>${n.sqft.toLocaleString()} sq ft</span></div><p class="lb">${n.street}, Portland</p>
  <button class="row" data-a="go:cost" style="margin-top:8px;border-top:1px solid var(--line)"><span class="g"><b>${jt(jr(n))} a month, really</b><div class="lb">The mortgage alone is ${jt(Vc(n.price,I.deposit))}</div></span>${tt("next")}</button>
  <h3>Seen at a real hour</h3><div class="sc">${Zc[I.h].slice(0,4).map(([i,r,a],o)=>`<button class="big" style="width:200px;flex:none" data-a="shot:${o}"><img src="img/v${I.h}-${i}.jpg" alt="${a}" loading="lazy"><span class="cap"><span>${a}, ${ln(r)}</span></span></button>`).join("")}</div>
  <div style="margin-top:14px">${[["plan","plan","Floor plan","Every wall, measured"],["area","pin","The area","What you can walk to"],["history","tag","Price history","And what it says about the seller"]].map(([i,r,a,o])=>`<button class="row" data-a="go:${i}"><span class="ico">${tt(r)}</span><span class="g"><b>${a}</b><div class="lb">${o}</div></span>${tt("next")}</button>`).join("")}</div>
  <h3>What the photos won't tell you</h3>${n.notes.map(i=>`<p style="padding:10px 0;border-bottom:1px solid var(--line)">${i}</p>`).join("")}
  <h3>Sun in each room today</h3>${t.map(i=>`<div style="padding:9px 0"><div style="display:flex;justify-content:space-between;font-size:15px;margin-bottom:6px"><span>${i.n}</span><b>${Co(e[i.id].hours)}</b></div><div class="bar sun"><i style="width:${e[i.id].hours/8.5*100}%"></i></div></div>`).join("")}
  <h3>Who to ask</h3><button class="row" data-a="go:agentp"><span class="av">${s.i}</span><span class="g"><b>${s.n}</b><div class="lb">Listing agent</div></span>${tt("chat")}</button>
  <div style="margin-top:14px"><div class="rowb">${Et("Send to Maya","go:share","two","share")}${Et("Make an offer","go:offer","two","tag")}</div></div></div><div style="position:absolute;left:0;right:0;bottom:0;padding:26px 14px calc(14px + var(--bot));background:linear-gradient(transparent,var(--sf) 46%)">${Et("Book a visit","go:visit","","key")}</div></div>`,in(){re.view({scene:"home",home:I.h,open:0,level:0,mode:"orbit",shift:xn(.285),cam:ri({z:.95,c:{az:.7}})}),re.zmax=170,At(I.hour);let i=!1,r=Te("#sh"),a=Te("#shb"),o=g=>{i=g,r.style.transition="height .55s var(--sp)",r.style.height=(g?Yr()-110:370)+"px",a.style.overflowY=g?"auto":"hidden",Te("#rail").style.opacity=g?0:1,Te("#rail").style.pointerEvents=g?"none":"",g||a.scrollTo({top:0,behavior:"smooth"})};this.grow=()=>o(!i);let l=0,c=0,h=!1,u=0,d=g=>{i&&a.scrollTop>2&&!g.target.closest(".grab")||g.target.closest(".sc")||(h=!0,u=0,l=g.clientY,c=r.clientHeight)},p=g=>{if(!h)return;let m=l-g.clientY;if(u=m,i&&m>0&&!g.target.closest?.(".grab")){h=!1;return}Math.abs(m)<6||(r.style.transition="none",r.style.height=nn(c+m,330,Yr()-90)+"px")},f=()=>{h&&(h=!1,Math.abs(u)>6&&(o(i?u>-60:u>50),this.drag=performance.now()))};r.addEventListener("pointerdown",d),r.addEventListener("pointermove",p),r.addEventListener("pointerup",f),r.addEventListener("pointercancel",f),r.addEventListener("wheel",g=>{!i&&g.deltaY>10?o(!0):i&&a.scrollTop<=0&&g.deltaY<-10&&o(!1)},{passive:!0})}}};Mt.day=()=>({html:`<div class="fadet still"></div>${cn(`<div style="pointer-events:auto;margin:0 4px">${Po("doy",Fc.map(([n,e])=>[n===Lo?"Today":e,"doy:"+n]),Fc.findIndex(n=>n[0]===I.doy),"gl")}</div>`,bs())}${qc()}
 <div class="ttx" style="position:absolute;left:22px;right:74px;top:calc(var(--top) + 66px)"><div class="hero" id="dh"></div><p id="dc" style="font-size:17px;line-height:1.3;margin-top:8px;font-weight:500;min-height:46px"></p></div>
 <div class="sheet">${_s()}<div id="dr" class="sc" style="margin-top:6px"></div><div class="ctl"><button data-a="heat" id="hb"><span class="rd">${tt("sun")}</span>Sun map</button><button class="pl" data-a="play" aria-label="Play or pause the day">${tt("play",1)}</button><button data-a="go:walk"><span class="rd">${tt("walk")}</span>Walk in</button></div></div>`,in(n){this.st=Ef(),n||re.view({scene:"home",home:I.h,open:1,mode:"orbit",shift:xn(.46),cam:Zr()}),this.chips(),At(I.hour),I.auto&&(I.auto=!1,At(5.5),setTimeout(()=>{at==="day"&&lr("play")},900))},chips(){let n=re.sunMap(I.h,re.level,I.doy).rooms;Te("#dr").innerHTML=He[I.h].levels[re.level].rooms.filter(e=>!/bath|ensuite|dress|hall|landing/.test(e.id)).map(e=>`<span class="ch" data-r="${e.id}" ><i style="width:10px;height:10px;border-radius:50%;background:var(--sun);opacity:.2;transition:.3s"></i>${e.n} <span class="mu">${Co(n[e.id].hours)}</span></span>`).join("")},tick(){Te("#dh").textContent=ln(Jr(I.hour));let n=this.st.filter(i=>i[0]<=I.hour).at(-1),e=Te("#dc");n&&e.textContent!==n[1]&&(e.textContent=n[1],e.style.animation="none",e.offsetWidth,e.style.animation="up .5s var(--sp) both");let t=re.sunMap(I.h,re.level,I.doy).rooms,s=Math.round(I.hour*4)/4;Pt("#dr .ch").forEach(i=>{i.firstChild.style.opacity=(t[i.dataset.r]?.t[s]||0)>.03?1:.2})},frame(n){zt&&(re.Q.az+=n*.03)},heat:!1});Mt.listen=()=>({html:`<div class="fadet still"></div>${cn("",bs())}${qc()}<div class="ttx" style="position:absolute;left:22px;right:74px;top:calc(var(--top) + 60px)"><div class="hero"><span id="ld"></span> <span style="font-size:22px">dB</span></div><p id="lc" style="font-size:17px;line-height:1.3;margin-top:8px;font-weight:500"></p></div>
 <div class="sheet">${Po("win",[["Windows shut","win:0"],["Windows open","win:1"]],I.win?1:0)}<div style="height:6px"></div>${_s().replace('class="arc hit"','class="arc hit" data-k="noise"')}<div style="margin-top:10px">${Et("Listen to this room","hear","","ear")}</div><p class="lb" style="text-align:center;margin-top:8px">Estimated from road and building data.</p></div>`,in(n){I.room=or().find(e=>e.id===I.room&&e.l===re.level)?I.room:He[I.h].levels[re.level].rooms.find(e=>/main|living/.test(e.id)).id,n||re.view({scene:"home",home:I.h,open:1,mode:"orbit",shift:xn(.42),cam:Zr({pol:.6})}),n||At(8.25),this.lab(),this.tick(),re.onTap=e=>{e&&(I.room=e.id,this.lab(),this.tick(),_i())}},lab(){xs(He[I.h].levels[re.level].rooms.filter(n=>n.r[2]*n.r[3]>8.1).map(n=>({id:n.id,pos:Cu(n,Lu(re.level)),html:`<button class="tag" data-r="${n.id}"></button>`,on:()=>{I.room=n.id,this.tick(),_i()}})))},tick(){let n=qt(I.h,I.room,I.hour,I.win),e=or().find(i=>i.id===I.room);Te("#ld").textContent=n,Te("#lc").textContent=`${e.n} at ${ln(Jr(I.hour))}. About as loud as ${Su(n)}.`;let t={};He[I.h].levels[re.level].rooms.forEach(i=>{let r=qt(I.h,i.id,I.hour,I.win),a=nn((r-30)/26,0,1);t[i.id]=`rgba(${Math.round(30+187*a)},${Math.round(96-24*a)},${Math.round(116-88*a)},${.3+.45*a})`});let s=JSON.stringify(t);s!==this.k&&(this.k=s,re.paint(t)),Pt(".lbl .tag").forEach(i=>{i.textContent=qt(I.h,i.dataset.r,I.hour,I.win)+" dB",i.classList.toggle("i",i.dataset.r===I.room)}),Pu()}});Mt.fit=()=>{let n=sn().door,e=sn().levels.length>1;return{html:`<div class="fadet still"></div>${cn("Place furniture",`<button class="rd" data-a="go:things" aria-label="Edit sizes">${tt("ruler")}</button>`)}${qc()}
 <div id="fm" style="position:absolute;left:22px;right:76px;top:calc(var(--top) + 62px)"></div>
 <div class="tool" style="top:calc(var(--top) + ${e?170:58}px)"><button data-a="turn" aria-label="Turn it">${tt("turn")}</button><button data-a="drop" aria-label="Take it out">${tt("bin")}</button><button data-a="furn" id="fb" aria-label="Show or hide their furniture">${tt("sofa")}</button></div>
 <div class="sheet"><div id="fd" style="min-height:66px;margin:2px 4px 12px"></div><div class="sc" id="tl">${Object.entries(Ut).map(([t,s])=>`<button class="tile" data-k="${t}" data-a="add:${t}"><span class="im"><img src="img/t-${s.pic||t}.webp" alt=""></span><i class="tk">${tt("check")}</i><b>${Xr(s.n)}</b><small>${Bi(s.w)} by ${Bi(s.d)} in</small></button>`).join("")}<button class="tile" data-a="go:measure"><span class="im">${tt("plus")}</span><b>Add a piece</b><small>Measure once</small></button></div></div>`,in(t){t||(re.showFurn=!1,re.view({scene:"home",home:I.h,open:1,mode:"fit",shift:xn(.44),cam:Zr({pol:.36,az:.02,dist:Zr().dist*1.02}),furn:!1}),Zn(I.hour,I.doy).alt<6&&At(12.5),setTimeout(()=>{at==="fit"&&!re.items.length&&re.addItem("sofa","living")},650)),re.onFit=()=>this.upd(),this.upd()},upd(){Te("#fb")?.classList.toggle("on",re.showFurn),Pt("#tl .tile").forEach(c=>c.classList.toggle("on",re.items.some(h=>h.k===c.dataset.k)));let t=re.sel,s=Te("#fd"),i=Te("#fm");if(!t){s.innerHTML='<p class="mu" style="padding-top:6px">Tap a piece you own. It lands at its real size, and you can drag it anywhere.</p>',i.innerHTML="",xs([]);return}let r=Ut[t.k],a=Math.min(r.parts||r.d,r.parts||r.h),o=Bi(n.w)-Bi(a)-2,l=o>=0;s.innerHTML=`<div style="display:flex;gap:12px"><span class="${l?"ok":"no"}">${tt(l?"check":"x")}</span><div><b>${l?"It gets through the front door":"It won't get through the front door"}</b><div class="lb" style="font-size:14px">${r.parts?"The frame comes apart, so only the headboard matters. ":""}The door is ${Bi(n.w)} in wide. ${Xr(r.n)} is ${Bi(a)} in at its slimmest, plus 2 in for your hands. ${l?o?`That leaves ${o} in spare.`:"It just fits.":`That's ${-o} in too much.`}</div></div></div>`,i.innerHTML=t.bad?`<span class="tag w" style="position:static;font-size:15px;padding:9px 15px">Doesn't fit there. Move it or turn it.</span>`:`<span class="tag" style="position:static;font-size:15px;padding:9px 15px">${Xr(r.n)}, ${bo(r.w)} by ${bo(r.d)}</span>`,xs(t.bad||!re.gaps?[]:re.gaps.filter(c=>c[1]>.15&&c[1]<8).map(c=>({pos:c[2],html:`<span class="gap" style="animation:none">${bo(c[1])}</span>`})))}}};Mt.bones=()=>{let n=sn(),e=n.bones,t=e.filter(i=>i[3]-i[2]<=5),s=t.reduce((i,r)=>i+r[4],0);return{html:`<div class="fadet still"></div>${cn("",bs())}<div class="ttx" style="position:absolute;left:22px;right:22px;top:calc(var(--top) + 58px)"><div class="hero">${s?jt(s):"Nothing big"}</div><p style="font-size:17px;line-height:1.3;margin-top:8px;font-weight:500">${s?"of repairs likely before 2032. Use it when you talk price.":"needs replacing before 2032."}</p></div>
 <div class="sheet" style="height:356px;padding-bottom:0;overflow:hidden"><div class="mid" style="margin:4px 4px 2px">How old everything is</div><div style="height:300px;overflow-y:auto;margin:0 -16px;padding:0 20px 40px;scrollbar-width:none">${e.map((i,r)=>{let a=i[2]/i[3];return`<button class="row" data-a="bonego:${r}" style="display:block"><div style="display:flex;justify-content:space-between;margin-bottom:7px"><span><b>${i[0]}</b> <span class="mu">${i[1]}</span></span><b class="${a>.85?"no":""}">${i[2]} yr</b></div><div class="bar ${a>.85?"w":""}"><i style="width:${Math.min(100,a*100)}%"></i></div><div class="lb" style="margin-top:6px">${a>=1?"Past its usual life of":"Usually lasts"} ${i[3]} years. ${i[4]?jt(i[4])+" to replace.":"Paid by the building."}</div></button>`}).join("")}</div></div>`,in(){re.view({scene:"home",home:I.h,open:n.levels.length>1?0:1,mode:"orbit",shift:xn(.42),cam:ri({z:n.levels.length>1?.72:Yc().k*1.08,c:{pol:.86,az:.55,ty:n.id==="harbor"?.5:1.4,tz:0}})}),xs(e.map((i,r)=>({id:r,pos:i[5],html:`<button class="tag ${i[2]/i[3]>.85?"w":""}">${i[0]} ${i[2]} yr</button>`,on:()=>lr("bone:"+r)})))}}};function Uf(n,e,t){let s=He[n],i=s.levels.find(a=>a.rooms.some(o=>o.id===e))||s.levels[0],r=t/s.W;return`<svg width="${t}" height="${(s.D*r).toFixed(0)}" viewBox="0 0 ${s.W} ${s.D}" style="display:block">${i.rooms.map(a=>`<rect data-a="room:${a.id}" class="hit" x="${a.r[0]+.08}" y="${a.r[1]+.08}" width="${a.r[2]-.16}" height="${a.r[3]-.16}" rx=".3" fill="var(--ink)" opacity="${a.id===e?.95:.16}" style="cursor:pointer;transition:opacity .3s"/>`).join("")}</svg>`}Mt.walk=()=>{let n=or();return I.wr=I.wr&&n.some(e=>e.id===I.wr)?I.wr:"living",{html:`${cn('<span id="wn" class="pill" style="pointer-events:none"></span>',bs())}<div class="gl still" id="mini" style="position:absolute;right:16px;top:calc(var(--top) + 60px);border-radius:24px;padding:10px;pointer-events:auto"></div><div class="sheet">${_s()}<div class="sc" id="wr" style="margin-top:8px">${n.map(e=>`<button class="ch" data-a="room:${e.id}">${e.n}</button>`).join("")}</div></div>`,in(e){let t=Te("#c");e?this.set():(t.style.opacity=0,setTimeout(()=>{at==="walk"&&(re.view({scene:"home",home:I.h,open:0,walk:1,shift:0}),re.walkTo(I.wr,!0),this.set(),setTimeout(()=>t.style.opacity=1,60))},230)),Zn(I.hour,I.doy).alt<5&&At(13),re.onRoom=s=>{I.wr=s.id,this.set()}},set(){Pt("#wr .ch").forEach(e=>e.classList.toggle("on",e.dataset.a==="room:"+I.wr)),Te("#wr .on")?.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),Te("#mini").innerHTML=Uf(I.h,I.wr,108),this.tick()},tick(){let e=n.find(s=>s.id===I.wr),t=Te("#wn");t&&(t.textContent=`${e.n}, ${ln(Jr(I.hour))}`)},leave(){Te("#c").style.opacity=1}}};Mt.cost=()=>{let n=sn();return{html:`<div class="full"><p class="mid">${n.name} really costs</p><div style="font-size:60px;font-weight:600;letter-spacing:-.03em;line-height:1.1" id="ct"></div><p class="mu">a month, with everything in it.</p>
 <div class="row" style="border:0;padding:20px 0 0"><b class="g">Money down</b><b id="cd"></b></div>${Hi("dep",5,60,1,I.deposit)}<div id="cl"></div><p class="lb" style="margin-top:14px">Estimates. Your lender confirms the final rate.</p></div>${cn()}<div class="foot still">${Et("What can I borrow?","go:lender","","next")}</div>`,in(){let e=()=>{let t=Wc(n),s=jr(n);Io(Te("#ct"),s),Te("#cd").textContent=`${jt(n.price*I.deposit/100)}, ${I.deposit}%`,Te("#cl").innerHTML=t.map(i=>`<div style="padding:10px 0"><div style="display:flex;justify-content:space-between"><b>${i[0]}</b><b>${jt(i[1])}</b></div><div class="lb" style="margin:2px 0 7px">${i[2]}</div><div class="bar"><i style="width:${i[1]/t[0][1]*100}%"></i></div></div>`).join("")};Te("#dep").oninput=t=>{I.deposit=+t.target.value,Mi(t.target),e()},e()}}};Mt.compare=()=>{I.vs=I.vs!=null&&I.vs!==I.h?I.vs:[3,0,0,0][I.h];let n=I.h,e=I.vs,t=He[n],s=He[e],i=a=>re.sunAll(a,I.doy).living.hours,r=[["A month, really",jr(t),jr(s),jt,-1],["Living room sun today",i(n),i(e),Co,1],["Bedroom at 11 pm, window open",qt(n,"main",23,!0),qt(e,"main",23,!0),a=>a+" dB",-1],["Door to desk",t.commute,s.commute,a=>a+" min",-1],["Repairs before 2032",...[t,s].map(a=>a.bones.filter(o=>o[3]-o[2]<=5).reduce((o,l)=>o+l[4],0)),a=>a?jt(a):"None",-1],["Size",t.sqft,s.sqft,a=>a.toLocaleString()+" sq ft",1]];return{html:`${cn("Same hour, same sun")}<div class="sheet" style="height:490px;padding:16px 0 0;overflow:hidden"><div style="display:flex;padding:0 20px 8px"><div style="flex:1"><div class="mid">${t.name}</div><div class="lb">${jt(t.price)}</div></div><button style="flex:1;text-align:right" data-a="swap"><div class="mid" style="display:flex;justify-content:flex-end;gap:6px;align-items:center">${s.name}${tt("turn")}</div><div class="lb">${jt(s.price)}. Tap to change.</div></button></div>
 <div style="height:404px;overflow-y:auto;padding:0 20px 20px;scrollbar-width:none">${r.map(([a,o,l,c,h])=>{let u=o===l?0:(o-l)*h>0?1:2;return`<div style="padding:12px 0;border-top:1px solid var(--line)"><div class="lb" style="text-align:center;margin-bottom:3px">${a}</div><div style="display:flex;justify-content:space-between;font-size:19px"><span style="font-weight:${u===1?700:400}">${c(o)}</span><span style="font-weight:${u===2?700:400}">${c(l)}</span></div></div>`}).join("")}<div style="margin-top:4px">${_s()}</div></div></div>`,in(){re.home(e),re.view({scene:"home",home:n,pair:[n,e],open:0,mode:"orbit",shift:xn(.27),cam:{az:.6,pol:1,dist:106/(Au()/Yr()),tx:0,ty:-1,tz:0}}),At(I.hour)},leave(){re.pair=null}}};var Nf=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],$c=[...Array(6)].map((n,e)=>{let t=new Date(2026,11,28+e);return[Nf[t.getDay()],t.getDate(),t.toLocaleString("en-US",{month:"short"})]});Mt.visit=()=>{let n=re.sunAll(I.h,I.doy).living,e=n.first==null?12:nn(n.bestAt,9,16),t=He[I.h].levels.flatMap(i=>i.rooms).map(i=>[qt(I.h,i.id,8.25,!0),i]).sort((i,r)=>r[0]-i[0])[0];I.vd??=0,I.vt??=8.25;let s=[8.25,9.5,11,12.5,14,15.5,17];return s.includes(e)||s.push(e),s.sort((i,r)=>i-r),{html:`${cn("Book a visit")}<div class="sheet"><div class="rowb" style="margin:4px 0 14px">${[[8.25,"At its loudest",`${t[0]} dB in ${vs(t[1].n)}`],[e,"At its prettiest",n.first==null?"No sun today, but bright":"Sun fills the living room"]].map(([i,r,a])=>`<button data-a="vt:${i}" style="flex:1;text-align:left;border-radius:26px;padding:15px 16px;display:block;align-self:stretch;box-shadow:inset 1px 1.5px .5px -.5px ${I.vt===i?"var(--prim)":"var(--rim)"},inset 0 0 0 .5px var(--line);background:${I.vt===i?"radial-gradient(120% 90% at 50% -20%,var(--p1),var(--p2) 78%)":"var(--fill)"};color:${I.vt===i?"var(--on)":"var(--ink)"}"><b>${r}</b><div style="font-size:24px;font-weight:600;line-height:1.3">${ln(i)}</div><div style="font-size:13px;line-height:1.3;opacity:.8">${a}</div></button>`).join("")}</div>
 <div class="sc">${$c.map((i,r)=>`<button class="dy ${I.vd===r?"on":""}" data-a="vd:${r}">${i[0]}<b>${i[1]}</b></button>`).join("")}</div><div class="sc" style="margin:10px -16px 14px">${s.map(i=>`<button class="ch ${I.vt===i?"on":""}" data-a="vt:${i}">${ln(i)}</button>`).join("")}</div>${Et(`Book ${$c[I.vd][0]}, ${ln(I.vt)}`,"book","","key")}</div>`,in(i){if(i||re.view({scene:"home",home:I.h,open:0,mode:"orbit",shift:xn(.29),cam:ri({z:.9})}),zt={v:(I.vt-I.hour)/.9,left:Math.abs(I.vt-I.hour)||.001,t:0},zt.v<0){let r=zt.v;zt=null,At(I.vt)}else zt.done=()=>At(I.vt)}}};Mt.saved=()=>{let n=[...I.saved];return n.length?{html:`<div class="full tab"><div style="display:flex;justify-content:space-between;align-items:center"><h1 class="ti">Saved homes</h1><button class="rd" data-a="go:partner" aria-label="Maya">${tt("people")}</button></div><p class="mu" style="margin-bottom:8px">${I.maya===!1?"Only you see these.":"You and Maya both see these."}</p>${n.map(e=>`<div class="row"><button data-a="open:${e}" style="display:flex;gap:14px;align-items:center;flex:1;text-align:left">${jc(e)}<span><span class="mid">${He[e].name}</span><br><b>${jt(He[e].price)}</b><br><span class="lb">${I.maya===!1?`${He[e].beds} bed, ${He[e].commute} min to work`:I.partner[e]||"Maya hasn't seen it yet"}</span></span></button><button class="rd" data-a="save:${e}" aria-label="Remove">${tt("heart",1)}</button></div>`).join("")}${n.length>1?`<div style="margin-top:18px">${Et("Compare the first two","cmp2","","vs")}</div>`:""}</div>`}:{html:`<div class="fadeb still"></div><div style="position:absolute;left:24px;right:24px;bottom:calc(112px + var(--bot))"><h1 class="ti" style="margin:0 0 8px">No saved homes yet</h1><p style="margin-bottom:18px">Tap the heart on a home to save it here.</p>${Et("Look at homes","go:homes")}</div>`,in(){re.view({scene:"home",home:I.h,open:0,mode:"orbit",shift:xn(.34),cam:ri()})}}};Mt.offer=()=>{let n=sn(),e=n.price*.9,t=n.price*1.06,s=[n.price*.945,n.price*.99];return I.amt=I.amt&&I.amtH===I.h?I.amt:Math.round(n.price*.965/1e3)*1e3,I.amtH=I.h,I.cond??={insp:!0,fin:!0},{html:`<div class="full"><p class="mid">Your offer for ${n.name}</p><div id="oa" style="font-size:54px;font-weight:600;letter-spacing:-.03em;line-height:1.15"></div><p id="om" class="mu" style="min-height:46px"></p>
 <div style="position:relative;margin-top:14px">${Hi("amt",e,t,1e3,I.amt)}<div style="position:relative;height:10px;margin:-6px 15px 0"><i style="position:absolute;left:${(s[0]-e)/(t-e)*100}%;width:${(s[1]-s[0])/(t-e)*100}%;height:6px;border-radius:3px;background:var(--ok)"></i></div><div class="lb" style="margin-top:2px">Green is what three similar homes nearby sold for: ${wo(s[0])} to ${wo(s[1])}.</div></div>
 <h3>Only if</h3><div class="row"><span class="g"><b>The inspection is clean</b><div class="lb">You can walk away if it isn't</div></span>${qr("cond:insp",I.cond.insp,"Inspection")}</div><div class="row"><span class="g"><b>The mortgage comes through</b><div class="lb">Protects your deposit</div></span>${qr("cond:fin",I.cond.fin,"Mortgage")}</div></div>${cn()}<div class="foot still">${Et("Check it once more","go:offerrev","","next")}</div>`,in(){let i=n.bones.filter(a=>a[2]/a[3]>.85)[0],r=()=>{Io(Te("#oa"),I.amt);let a=I.amt/n.price;Te("#om").textContent=a>=1.005?"Above asking. Make sure you need to.":a>.985?"Close to asking. Likely to get a quick yes.":a>.94?`Fair. ${i?`The ${i[0].toLowerCase()} is ${i[2]} years old, so say so.`:"In line with recent sales."}`:"Low. Expect them to come back with a number."};Te("#amt").oninput=a=>{I.amt=+a.target.value,Mi(a.target),r()},r()}}};var Do={SC:Mt,S:I,E:re,H:sn,HOMES:He,THINGS:Ut,AG:wu,$:Te,$$:Pt,ui:ct,ic:tt,btn:Et,top:cn,seg:Po,heart:bs,thumb:jc,arc:_s,range:Hi,sw:qr,cam:ri,inside:Zr,mid:xn,h0:Yc,labels:xs,mids:Cu,LY:Lu,go:yt,again:Jn,toast:rr,act:(...n)=>lr(...n),usd:jt,kk:wo,clock:ln,five:Jr,hrs:Co,inch:Bi,ft:bo,esc:Xr,clamp:nn,roll:Io,fill:Mi,setHour:At,db:qt,like:Su,rooms:or,total:jr,mort:Vc,month:Wc,fits:Xc,NEEDS:To,DAYS:Fc,NOW:Lo,dates:$c,VIEWS:Zc,the:vs,sun:Zn,ACT:Du,face:Tu,get name(){return at},get scr(){return dt},save:()=>ea(),applyFilter:()=>Kc()};fu(Do);gu(Do);function lr(n){let[e,t,s,i]=n.split(":");({go:()=>yt(t),back:Ou,"home!":()=>yt("homes"),"day!":()=>{I.auto=!0,yt("day")},save(){let a=+t;if(I.out)return yt("saved");I.saved.has(a)?I.saved.delete(a):I.saved.add(a),rr(I.saved.has(a)?I.maya===!1?"Saved":`Saved. Maya can see ${He[a].name} too.`:`${He[a].name} removed`,I.saved.has(a)?null:()=>lr("save:"+a)),at==="saved"?Jn():Pt(`[data-a="save:${a}"]`).forEach(o=>{o.innerHTML=tt("heart",I.saved.has(a)),o.animate([{scale:.7},{scale:1.25},{scale:1}],{duration:420,easing:"ease-out"})})},play(){if(zt)return Kr();I.hour>23.5&&At(5),zt={v:1.05,t:0,left:24},Pt("[data-a=play]").forEach(a=>a.innerHTML=tt("pause"))},doy(){I.doy=+t;let a=dt.heat;Jn(),a&&(dt.heat=!0,re.paint("sun"),zc(!0))},level(){re.view({level:+t});let a=dt.heat;Jn(),a&&(dt.heat=!0,re.paint("sun"),zc(!0)),at==="fit"&&re.items.forEach(o=>o.g.visible=o.level===re.level)},heat(){dt.heat=!dt.heat,re.paint(dt.heat?"sun":null),zc(dt.heat),dt.heat&&rr("Brighter floor means more hours of sun")},win(){I.win=t==="1",Jn()},hear(){bi?(Bc(!1),Te("[data-a=hear] span").textContent="Listen to this room"):(Bc(!0),Te("[data-a=hear] span").textContent="Stop")},add(){let a=re.items.find(c=>c.k===t);if(a){re.sel=a,re.syncItems();return}if(re.items.length>6)return rr("That is plenty for one room");let o=He[I.h].levels[re.level].rooms,l=t==="bed"?o.find(c=>c.id==="main"):t==="desk"?o.find(c=>c.id==="office"||c.id==="bed2"):t==="cot"?o.find(c=>c.id==="bed2"):null;re.addItem(t,(l||o[0]).id)},turn:()=>re.turnItem(),drop:()=>re.dropItem(),furn(){re.showFurn=!re.showFurn,rr(re.showFurn?"Their furniture is back":"Their furniture is out of the way"),re.syncItems(),dt.upd(),re.dirty()},bone(){Pt(".lbl .tag").forEach((o,l)=>{o.classList.toggle("i",l===+t),o.parentElement.style.zIndex=l===+t?5:""});let a=sn().bones[t][5];re.Q.tx=(a[0]-sn().W/2)*.5,re.Q.tz=(a[2]-sn().D/2)*.5},room(){I.wr=t;let a=Te("#c");a.style.opacity=0,setTimeout(()=>{at==="walk"&&(re.walkTo(t,!0),dt.set(),setTimeout(()=>a.style.opacity=1,50))},200)},need(){I.needs.has(t)?I.needs.delete(t):I.needs.add(t),xo(`need:${t}`,I.needs.has(t))},beds(){I.f.beds=nn(I.f.beds+ +t,1,4),Jn()},fq(){I.f.quiet=!I.f.quiet,Jn()},apply(){Kc(),yt("homes")},mapall(){Object.assign(re.Q,{tx:1.2,tz:-.6,dist:70}),dt.show(null)},grow(){performance.now()-(dt.drag||0)>300&&dt.grow()},swap(){let a=I.vs;do a=(a+1)%4;while(a===I.h);I.vs=a,yt("compare",{force:1,replace:1})},cmp2(){let a=[...I.saved];a.length<2||(I.h=a[0],I.vs=a[1],yt("compare"))},open(){I.h=+t,yt(s||"detail")},vt(){I.vt=+t,Jn()},vd(){I.vd=+t,Jn()},ask:()=>dt.ask(+t),cond(){I.cond[t]=!I.cond[t],xo("cond:"+t,I.cond[t])},share(){I.share=!I.share,xo("share",I.share)},alerts(){I.alerts=!I.alerts,xo("alerts",I.alerts)},sz(){let a=Ut[t];a[s]=nn(a[s]+ +i*.0254,.4,3.2),Jn()},shot(){let a=Zc[I.h][+t];if(a[0]==="front"){at==="photos"?(At(a[1]),yt("detail")):yt("photos");return}I.wr=a[0],At(a[1]),yt("walk")},bonego(){I.bn=+t,yt("bone")},join(){I.join=1,yt("intro")}}[e]||Du[e])?.(t,s,i),ea()}var xo=(n,e)=>{let t=Te(`[data-a="${n}"]`);t.classList.toggle("on",e),t.setAttribute("aria-checked",e)},zc=n=>Te("#hb").classList.toggle("hot",n);ct.addEventListener("click",n=>{let e=n.target.closest("[data-a]");e&&!e.disabled&&lr(e.dataset.a)});window.addEventListener("hashchange",()=>{let n=location.hash.slice(1);Mt[n]&&n!==at&&yt(n)});var Fu=[["Join",[["welcome","Welcome"],["intro","How it works"],["signin","Sign in"],["code","Code"],["hello","Your name"],["setup","Your day"],["budget","Budget"],["allow","Alerts to get"]]],["Find",[["homes","Homes"],["search","Search"],["filter","Filters"],["why","Why it fits"],["map","3D map"],["saved","Saved"],["partner","You and Maya"],["alerts","Alerts"]]],["Inside a home",[["detail","Home details"],["photos","Views by the hour"],["plan","Floor plan"],["day","Live a day"],["listen","Listen"],["fit","Place furniture"],["things","Your things"],["measure","Add a piece"],["bones","Condition"],["bone","One repair"],["walk","Walk inside"],["area","The area"],["history","Price history"],["cost","True cost"],["lender","What you can borrow"],["compare","Compare"],["share","Send to Maya"],["agentp","The agent"]]],["Visit",[["visit","Book a visit"],["booked","Booked"],["visits","Your visits"],["onsite","At the house"],["verdict","After the visit"],["inbox","Messages"],["chat","Chat"]]],["Buy",[["offer","Make an offer"],["offerrev","Check your offer"],["sent","Offer sent"],["counter","Their answer"],["closing","Road to the keys"],["sign","Sign"],["pay","Pay"],["receipt","Receipt"],["money","Payments"],["inspect","Pick an inspector"],["report","Inspection report"],["loan","Mortgage"],["lastwalk","Last walk"],["docs","Papers"],["doc","One paper, explained"],["keys","The keys"],["movein","First weeks"]]],["You",[["you","You"],["me","Your details"],["notif","Alerts"],["privacy","Privacy"],["units","Units"],["help","Help"],["legal","About"],["terms","Terms of use"],["policy","Privacy policy"],["licences","Licences"],["problem","Report a problem"],["bye","Delete account"],["offline","No connection"]]]];Te("#idx").innerHTML=Fu.map(([n,e])=>`<h2>${n}</h2>${e.map(([t,s])=>`<button data-s="${t}">${s}</button>`).join("")}`).join("");Te("#idx").onclick=n=>{let e=n.target.dataset.s;e&&yt(e)};var Hc=n=>window.parent.postMessage({pmApp:1,...n},"*"),Gc="";function Mo(){let n=getComputedStyle(Te("#sb")).color.match(/[\d.]+/g).map(Number),e=/^color/.test(getComputedStyle(Te("#sb")).color)?1:255,t=(n[0]+n[1]+n[2])/3/e>.5,s=at+t;s!==Gc&&(Gc=s,Hc({at,dark:t}))}function kf(){document.documentElement.classList.add("framed");let n=()=>{Gc="",Hc({ready:1,flows:Fu}),at&&Mo()};addEventListener("message",t=>{let s=t.data;t.source!==window.parent||!s||s.pmApp!==1||(s.go&&yt(s.go),s.hello&&n(),s.restart&&location.reload())}),new MutationObserver(Mo).observe(Te("#phone"),{attributes:!0,attributeFilter:["class"]}),new MutationObserver(Mo).observe(document.body,{attributes:!0,attributeFilter:["class"]});let e=!1;addEventListener("keydown",()=>{e=!!Te("#sso")},!0),addEventListener("keydown",t=>{if(t.defaultPrevented||t.metaKey||t.ctrlKey||t.altKey)return;let s=/^(INPUT|TEXTAREA)$/.test(t.target.tagName);(t.key==="Escape"?!e:!s&&["ArrowLeft","ArrowRight","r","R"].includes(t.key))&&(t.preventDefault(),Hc({key:t.key}))}),n()}function Bu(){let n=Te("#phone");if(Qr){let i=innerWidth/393;n.style.height=innerHeight/i+"px",n.style.transform=`scale(${i})`,re.resize(),_i(),bu(),at&&Eo(at);return}let e=matchMedia("(min-width:760px) and (min-height:480px)").matches,t=e?Math.min(1,(innerHeight-44)/876):1;n.style.zoom="",n.style.transform=e?`scale(${t})`:"",n.style.transformOrigin="0 0";let s=Te("#fit");s.style.width=e?393*t+"px":"",s.style.height=e?852*t+"px":"",re.resize(),_i(),bu(),at&&Eo(at)}/[?&]still/.test(location.search)&&(re.stop=!0);re.init(Te("#c"));re.home(0);re.time(I.hour,I.doy);Bu();addEventListener("resize",()=>{Bu(),at&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)&&Jn()});Qr&&kf();var Mu=location.hash.slice(1);(I.joined||I.f.price<900)&&Kc();yt(Mt[Mu]?Mu:I.joined?"homes":"welcome");Do.plan();re.warm();re.flat&&setTimeout(()=>{rr("3D graphics are off in this browser, so homes show as pictures"),clearTimeout(Ro),Ro=setTimeout(()=>Te("#toast").classList.remove("on"),6e3)},900);document.addEventListener("input",()=>ea());Object.assign(window,{E:re,S:I,go:yt,act:lr,setHour:At,ready:1});
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
