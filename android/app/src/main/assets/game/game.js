(()=>{var wh="170";var vp=0,Tu=1,yp=2;var Vd=1,Eh=2,gi=3,Vi=0,Be=1,se=2,Oi=0,nr=1,Kn=2,Au=3,Ru=4,_p=5,us=100,Mp=101,bp=102,wp=103,Ep=104,Sp=200,Tp=201,Ap=202,Rp=203,el=204,nl=205,Cp=206,Pp=207,Ip=208,Lp=209,Dp=210,Up=211,Np=212,Fp=213,Hp=214,il=0,sl=1,rl=2,or=3,ol=4,al=5,cl=6,ll=7,Sh=0,Bp=1,kp=2,zi=0,Op=1,zp=2,Vp=3,ka=4,Gp=5,Wp=6,Xp=7;var Gd=300,ar=301,cr=302,hl=303,ul=304,Oa=306,On=1e3,xi=1001,dl=1002,dn=1003,qp=1004;var Ao=1005;var wn=1006,vc=1007;var fs=1008;var Pn=1009,Wd=1010,Xd=1011,Jr=1012,Th=1013,ps=1014,Jn=1015,ti=1016,Ah=1017,Rh=1018,lr=1020,qd=35902,Yd=1021,$d=1022,En=1023,Zd=1024,Jd=1025,ir=1026,hr=1027,Ch=1028,Ph=1029,Kd=1030,Ih=1031;var Lh=1033,oa=33776,aa=33777,ca=33778,la=33779,fl=35840,pl=35841,ml=35842,gl=35843,xl=36196,vl=37492,yl=37496,_l=37808,Ml=37809,bl=37810,wl=37811,El=37812,Sl=37813,Tl=37814,Al=37815,Rl=37816,Cl=37817,Pl=37818,Il=37819,Ll=37820,Dl=37821,ha=36492,Ul=36494,Nl=36495,Qd=36283,Fl=36284,Hl=36285,Bl=36286;var ua=2300,kl=2301,yc=2302,Cu=2400,Pu=2401,Iu=2402;var Yp=3200,$p=3201;var Dh=0,Zp=1,Bi="",Le="srgb",_r="srgb-linear",za="linear",_e="srgb";var Ns=7680;var Lu=519,Jp=512,Kp=513,Qp=514,jd=515,jp=516,t0=517,e0=518,n0=519,Ol=35044;var Du="300 es",vi=2e3,da=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,zl=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function i0(i,t){return(i%t+t)%t}function Mc(i,t,e){return(1-e)*i+e*t}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],_=s[1],y=s[4],v=s[7],R=s[2],E=s[5],A=s[8];return r[0]=o*x+a*_+c*R,r[3]=o*p+a*y+c*E,r[6]=o*m+a*v+c*A,r[1]=l*x+h*_+u*R,r[4]=l*p+h*y+u*E,r[7]=l*m+h*v+u*A,r[2]=d*x+f*_+g*R,r[5]=d*p+f*y+g*E,r[8]=d*m+f*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bc.makeScale(t,e)),this}rotate(t){return this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bc=new $t;function tf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function s0(){let i=fa("canvas");return i.style.display="block",i}var Uu={};function Wr(i){i in Uu||(Uu[i]=!0,console.warn(i))}function r0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function o0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function a0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bi?za:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nu=[.64,.33,.3,.6,.15,.06],Fu=[.2126,.7152,.0722],Hu=[.3127,.329],Bu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[_r]:{primaries:Nu,whitePoint:Hu,transfer:za,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:Fu,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:Nu,whitePoint:Hu,transfer:_e,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:Fu,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});var Fs,Vl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=fa("canvas")),Fs.width=t.width,Fs.height=t.height;let n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},c0=0,pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wc(s[o].image)):r.push(wc(s[o]))}else r=wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var l0=0,fn=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=wn,o=fs,a=En,c=Pn,l=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=yi(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case On:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case On:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Gd;fn.DEFAULT_ANISOTROPY=1;var jt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(f+1)/2,R=(m+1)/2,E=(h+d)/4,A=(u+x)/4,C=(g+p)/4;return y>v&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=A/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=C/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=C/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let p=1-a,m=c*d+l*f+h*g+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let R=Math.sqrt(y),E=Math.atan2(R,m*_);p=Math.sin(p*E)/R,a=Math.sin(a*E)/R}let v=a*_;if(c=c*p+d*v,l=l*p+f*v,h=h*p+g*v,u=u*p+x*v,p===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ec=new T,Ou=new ge,zn=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Co.subVectors(this.max,Dr),Hs.subVectors(t.a,Dr),Bs.subVectors(t.b,Dr),ks.subVectors(t.c,Dr),Li.subVectors(Bs,Hs),Di.subVectors(ks,Bs),ss.subVectors(Hs,ks);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ss.z,ss.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ss.z,0,-ss.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ss.y,ss.x,0];return!Sc(e,Hs,Bs,ks,Co)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Hs,Bs,ks,Co))?!1:(Po.crossVectors(Li,Di),e=[Po.x,Po.y,Po.z],Sc(e,Hs,Bs,ks,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new T,new T,new T,new T,new T,new T,new T,new T],Hn=new T,Ro=new zn,Hs=new T,Bs=new T,ks=new T,Li=new T,Di=new T,ss=new T,Dr=new T,Co=new T,Po=new T,rs=new T;function Sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=t.dot(rs),l=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var h0=new zn,Ur=new T,Tc=new T,Mi=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):h0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Tc)),this.expandByPoint(Ur.copy(t.center).sub(Tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new T,Ac=new T,Io=new T,Ui=new T,Rc=new T,Lo=new T,Cc=new T,ur=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ac.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Ui.dot(this.direction),c=-Ui.dot(Io),l=Ui.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ac).addScaledVector(Io,d),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){Rc.subVectors(e,t),Lo.subVectors(n,t),Cc.crossVectors(Rc,Lo);let o=this.direction.dot(Cc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let c=a*this.direction.dot(Lo.crossVectors(Ui,Lo));if(c<0)return null;let l=a*this.direction.dot(Rc.cross(Ui));if(l<0||c+l>o)return null;let h=-a*Ui.dot(Cc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,p)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(u0,t,d0)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ni.crossVectors(n,_n),Ni.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ni.crossVectors(n,_n)),Ni.normalize(),Do.crossVectors(_n,Ni),s[0]=Ni.x,s[4]=Do.x,s[8]=_n.x,s[1]=Ni.y,s[5]=Do.y,s[9]=_n.y,s[2]=Ni.z,s[6]=Do.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],y=n[7],v=n[11],R=n[15],E=s[0],A=s[4],C=s[8],b=s[12],M=s[1],I=s[5],H=s[9],B=s[13],O=s[2],J=s[6],q=s[10],nt=s[14],z=s[3],K=s[7],Q=s[11],lt=s[15];return r[0]=o*E+a*M+c*O+l*z,r[4]=o*A+a*I+c*J+l*K,r[8]=o*C+a*H+c*q+l*Q,r[12]=o*b+a*B+c*nt+l*lt,r[1]=h*E+u*M+d*O+f*z,r[5]=h*A+u*I+d*J+f*K,r[9]=h*C+u*H+d*q+f*Q,r[13]=h*b+u*B+d*nt+f*lt,r[2]=g*E+x*M+p*O+m*z,r[6]=g*A+x*I+p*J+m*K,r[10]=g*C+x*H+p*q+m*Q,r[14]=g*b+x*B+p*nt+m*lt,r[3]=_*E+y*M+v*O+R*z,r[7]=_*A+y*I+v*J+R*K,r[11]=_*C+y*H+v*q+R*Q,r[15]=_*b+y*B+v*nt+R*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+p*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=u*p*l-x*d*l+x*c*f-a*p*f-u*c*m+a*d*m,y=g*d*l-h*p*l-g*c*f+o*p*f+h*c*m-o*d*m,v=h*x*l-g*u*l+g*a*f-o*x*f-h*a*m+o*u*m,R=g*u*c-h*x*c-g*a*d+o*x*d+h*a*p-o*u*p,E=e*_+n*y+s*v+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=_*A,t[1]=(x*d*r-u*p*r-x*s*f+n*p*f+u*s*m-n*d*m)*A,t[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*m+n*c*m)*A,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*A,t[4]=y*A,t[5]=(h*p*r-g*d*r+g*s*f-e*p*f-h*s*m+e*d*m)*A,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*A,t[8]=v*A,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*m-e*u*m)*A,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*A,t[12]=R*A,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*p+e*u*p)*A,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*p-e*a*p)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,p=o*u,m=a*u,_=c*l,y=c*h,v=c*u,R=n.x,E=n.y,A=n.z;return s[0]=(1-(x+m))*R,s[1]=(f+v)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+m))*E,s[6]=(p+_)*E,s[7]=0,s[8]=(g+y)*A,s[9]=(p-_)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let l=1/r,h=1/o,u=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===vi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===da)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,g,x;if(a===vi)g=(o+r)*u,x=-2*u;else if(a===da)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new T,Bn=new Nt,u0=new T(0,0,0),d0=new T(1,1,1),Ni=new T,Do=new T,_n=new T,zu=new Nt,Vu=new ge,Fe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fe.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},f0=0,Gu=new T,zs=new ge,fi=new Nt,Uo=new T,Nr=new T,p0=new T,m0=new ge,Wu=new T(1,0,0),Xu=new T(0,1,0),qu=new T(0,0,1),Yu={type:"added"},g0={type:"removed"},Vs={type:"childadded",child:null},Pc={type:"childremoved",child:null},je=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new T,e=new Fe,n=new ge,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new $t}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Nr,Uo,this.up):fi.lookAt(Uo,Nr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(fi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(g0),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,p0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,m0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};je.DEFAULT_UP=new T(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new T,pi=new T,Ic=new T,mi=new T,Gs=new T,Ws=new T,$u=new T,Lc=new T,Dc=new T,Uc=new T,Nc=new jt,Fc=new jt,Hc=new jt,ki=class i{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),pi.subVectors(n,e),Ic.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(pi),c=kn.dot(Ic),l=pi.dot(pi),h=pi.dot(Ic),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nc.setScalar(0),Fc.setScalar(0),Hc.setScalar(0),Nc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,n),Hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nc,r.x),o.addScaledVector(Fc,r.y),o.addScaledVector(Hc,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),pi.subVectors(t,e),kn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),kn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Ws.subVectors(r,n),Lc.subVectors(t,n);let c=Gs.dot(Lc),l=Ws.dot(Lc);if(c<=0&&l<=0)return e.copy(n);Dc.subVectors(t,s);let h=Gs.dot(Dc),u=Ws.dot(Dc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Gs,o);Uc.subVectors(t,r);let f=Gs.dot(Uc),g=Ws.dot(Uc);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ws,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return $u.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector($u,a);let m=1/(p+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},No={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=i0(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bc(o,r,t+1/3),this.g=Bc(o,r,t),this.b=Bc(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return oe.fromWorkingColorSpace(rn.copy(this),t),Math.round(Qe(rn.r*255,0,255))*65536+Math.round(Qe(rn.g*255,0,255))*256+Math.round(Qe(rn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Le){oe.fromWorkingColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(No);let n=Mc(Fi.h,No.h,e),s=Mc(Fi.s,No.s,e),r=Mc(Fi.l,No.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new tt;tt.NAMES=ef;var x0=0,Vn=class extends Gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=yi(),this.name="",this.blending=nr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=nl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==el&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends Vn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new T,Fo=new rt,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ol&&(t.usage=this.usage),t}};var ga=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xa=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pt=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},v0=0,Cn=new Nt,kc=new je,Xs=new T,Mn=new zn,Fr=new zn,Ke=new T,Wt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tf(t)?xa:ga)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Mn.min,Fr.min),Mn.expandByPoint(Ke),Ke.addVectors(Mn.max,Fr.max),Mn.expandByPoint(Ke)):(Mn.expandByPoint(Fr.min),Mn.expandByPoint(Fr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ke.fromBufferAttribute(a,l),c&&(Xs.fromBufferAttribute(t,l),Ke.add(Xs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new T,c[C]=new T;let l=new T,h=new T,u=new T,d=new rt,f=new rt,g=new rt,x=new T,p=new T;function m(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(x),a[b].add(x),a[M].add(x),c[C].add(p),c[b].add(p),c[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,b=_.length;C<b;++C){let M=_[C],I=M.start,H=M.count;for(let B=I,O=I+H;B<O;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new T,v=new T,R=new T,E=new T;function A(C){R.fromBufferAttribute(s,C),E.copy(R);let b=a[C];y.copy(b),y.sub(R.multiplyScalar(R.dot(b))).normalize(),v.crossVectors(E,b);let I=v.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,b=_.length;C<b;++C){let M=_[C],I=M.start,H=M.count;for(let B=I,O=I+H;B<O;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,u=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zu=new Nt,os=new ur,Ho=new Mi,Ju=new T,Bo=new T,ko=new T,Oo=new T,Oc=new T,zo=new T,Ku=new T,Vo=new T,Y=class extends je{constructor(t=new Wt,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Oc.fromBufferAttribute(u,t),o?zo.addScaledVector(Oc,h):zo.addScaledVector(Oc.sub(e),h))}e.add(zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Ho.containsPoint(os.origin)===!1&&(os.intersectSphere(Ho,Ju)===null||os.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),os.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=_,R=y;v<R;v+=3){let E=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);s=Go(this,m,t,n,l,h,u,E,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=Go(this,o,t,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=_,R=y;v<R;v+=3){let E=v,A=v+1,C=v+2;s=Go(this,m,t,n,l,h,u,E,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let _=p,y=p+1,v=p+2;s=Go(this,o,t,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function y0(i,t,e,n,s,r,o,a){let c;if(t.side===Be?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Vi,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vo);return l<e.near||l>e.far?null:{distance:l,point:Vo.clone(),object:i}}function Go(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Bo),i.getVertexPosition(c,ko),i.getVertexPosition(l,Oo);let h=y0(i,t,e,n,Bo,ko,Oo,Ku);if(h){let u=new T;ki.getBarycoord(Ku,Bo,ko,Oo,u),s&&(h.uv=ki.getInterpolatedAttribute(s,a,c,l,u,new rt)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,c,l,u,new rt)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new T,materialIndex:0};ki.getNormal(Bo,ko,Oo,d.normal),h.face=d,h.barycoord=u}return h}var ue=class i extends Wt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2));function g(x,p,m,_,y,v,R,E,A,C,b){let M=v/A,I=R/C,H=v/2,B=R/2,O=E/2,J=A+1,q=C+1,nt=0,z=0,K=new T;for(let Q=0;Q<q;Q++){let lt=Q*I-B;for(let wt=0;wt<J;wt++){let Ct=wt*M-H;K[x]=Ct*_,K[p]=lt*y,K[m]=O,l.push(K.x,K.y,K.z),K[x]=0,K[p]=0,K[m]=E>0?1:-1,h.push(K.x,K.y,K.z),u.push(wt/A),u.push(1-Q/C),nt+=1}}for(let Q=0;Q<C;Q++)for(let lt=0;lt<A;lt++){let wt=d+lt+J*Q,Ct=d+lt+J*(Q+1),G=d+(lt+1)+J*(Q+1),et=d+(lt+1)+J*Q;c.push(wt,Ct,et),c.push(Ct,G,et),z+=6}a.addGroup(f,z,b),f+=z,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function _0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Ms={clone:dr,merge:un},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Vn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=_0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},va=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new T,Qu=new rt,ju=new rt,Ue=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Qu,ju),e.subVectors(ju,Qu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_c*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Ys=1,Qr=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new Ue(qs,Ys,t,e);r.layers=this.layers,this.add(r);let o=new Ue(qs,Ys,t,e);o.layers=this.layers,this.add(o);let a=new Ue(qs,Ys,t,e);a.layers=this.layers,this.add(a);let c=new Ue(qs,Ys,t,e);c.layers=this.layers,this.add(c);let l=new Ue(qs,Ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ya=class extends fn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ar,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jr=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ue(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Oi});r.uniforms.tEquirect.value=e;let o=new Y(s,r),a=e.minFilter;return e.minFilter===fs&&(e.minFilter=wn),new Qr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zc=new T,w0=new T,E0=new $t,bn=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zc.subVectors(n,e).cross(w0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||E0.getNormalMatrix(t),s=this.coplanarPoint(zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new Mi,Wo=new T,to=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],_=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,p-f,v-m).normalize(),n[1].setComponents(c+r,d+l,p+f,v+m).normalize(),n[2].setComponents(c+o,d+h,p+g,v+_).normalize(),n[3].setComponents(c-o,d-h,p-g,v-_).normalize(),n[4].setComponents(c-a,d-u,p-x,v-y).normalize(),e===vi)n[5].setComponents(c+a,d+u,p+x,v+y).normalize();else if(e===da)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ve=class i extends Wt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*d-o;for(let y=0;y<l;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let y=_+l*m,v=_+l*(m+1),R=_+1+l*(m+1),E=_+1+l*m;f.push(y,v,E),f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,J0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,vm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Em=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Sm=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_g=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dg=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,Ug=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kg=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Og=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,zg=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,Vg=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Gg=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,Wg=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Xg=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,qg=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yg=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,$g=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Zg=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,Jg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Kg=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,Qg=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,jg=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,tx=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,ex=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,sx=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Zt={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:I0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:U0,batching_vertex:N0,begin_vertex:F0,beginnormal_vertex:H0,bsdfs:B0,iridescence_fragment:k0,bumpmap_pars_fragment:O0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:Y0,color_vertex:$0,common:Z0,cube_uv_reflection_fragment:J0,defaultnormal_vertex:K0,displacementmap_pars_vertex:Q0,displacementmap_vertex:j0,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:vm,envmap_vertex:cm,fog_vertex:lm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:dm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:ym,lights_toon_pars_fragment:_m,lights_phong_fragment:Mm,lights_phong_pars_fragment:bm,lights_physical_fragment:wm,lights_physical_pars_fragment:Em,lights_fragment_begin:Sm,lights_fragment_maps:Tm,lights_fragment_end:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Im,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Um,map_particle_pars_fragment:Nm,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Bm,morphcolor_vertex:km,morphnormal_vertex:Om,morphtarget_pars_vertex:zm,morphtarget_vertex:Vm,normal_fragment_begin:Gm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:cg,shadowmap_vertex:lg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:vg,transmission_fragment:yg,transmission_pars_fragment:_g,uv_pars_fragment:Mg,uv_pars_vertex:bg,uv_vertex:wg,worldpos_vertex:Eg,background_vert:Sg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distanceRGBA_vert:Dg,distanceRGBA_frag:Ug,equirect_vert:Ng,equirect_frag:Fg,linedashed_vert:Hg,linedashed_frag:Bg,meshbasic_vert:kg,meshbasic_frag:Og,meshlambert_vert:zg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:$g,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:Qg,points_vert:jg,points_frag:tx,shadow_vert:ex,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},mt={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},$n={basic:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new tt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:un([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:un([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new tt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:un([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:un([mt.points,mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:un([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:un([mt.common,mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:un([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:un([mt.sprite,mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:un([mt.common,mt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:un([mt.lights,mt.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};$n.physical={uniforms:un([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Xo={r:0,b:0,g:0},cs=new Fe,rx=new Nt;function ox(i,t,e,n,s,r,o){let a=new tt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,v=g(_);v===null?m(a,c):v&&v.isColor&&(m(v,1),y=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===Oa)?(h===void 0&&(h=new Y(new ue(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:dr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cs.copy(y.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(cs)),h.material.toneMapped=oe.getTransfer(v.colorSpace)!==_e,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Y(new Ve(2,2),new De({name:"BackgroundMaterial",uniforms:dr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=oe.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Xo,nf(i)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:p}}function ax(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,I,H,B,O){let J=!1,q=u(B,H,I);r!==q&&(r=q,l(r.object)),J=f(M,B,H,O),J&&g(M,B,H,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(M,I,H,B),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,H){let B=H.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let J=O[I.id];J===void 0&&(J={},O[I.id]=J);let q=J[B];return q===void 0&&(q=d(c()),J[B]=q),q}function d(M){let I=[],H=[],B=[];for(let O=0;O<e;O++)I[O]=0,H[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,I,H,B){let O=r.attributes,J=I.attributes,q=0,nt=H.getAttributes();for(let z in nt)if(nt[z].location>=0){let Q=O[z],lt=J[z];if(lt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),Q===void 0||Q.attribute!==lt||lt&&Q.data!==lt.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(M,I,H,B){let O={},J=I.attributes,q=0,nt=H.getAttributes();for(let z in nt)if(nt[z].location>=0){let Q=J[z];Q===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));let lt={};lt.attribute=Q,Q&&Q.data&&(lt.data=Q.data),O[z]=lt,q++}r.attributes=O,r.attributesNum=q,r.index=B}function x(){let M=r.newAttributes;for(let I=0,H=M.length;I<H;I++)M[I]=0}function p(M){m(M,0)}function m(M,I){let H=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;H[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),O[M]!==I&&(i.vertexAttribDivisor(M,I),O[M]=I)}function _(){let M=r.newAttributes,I=r.enabledAttributes;for(let H=0,B=I.length;H<B;H++)I[H]!==M[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function y(M,I,H,B,O,J,q){q===!0?i.vertexAttribIPointer(M,I,H,O,J):i.vertexAttribPointer(M,I,H,B,O,J)}function v(M,I,H,B){x();let O=B.attributes,J=H.getAttributes(),q=I.defaultAttributeValues;for(let nt in J){let z=J[nt];if(z.location>=0){let K=O[nt];if(K===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let Q=K.normalized,lt=K.itemSize,wt=t.get(K);if(wt===void 0)continue;let Ct=wt.buffer,G=wt.type,et=wt.bytesPerElement,gt=G===i.INT||G===i.UNSIGNED_INT||K.gpuType===Th;if(K.isInterleavedBufferAttribute){let dt=K.data,Et=dt.stride,Ft=K.offset;if(dt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<z.locationSize;Ot++)m(z.location+Ot,dt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ot=0;Ot<z.locationSize;Ot++)p(z.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let Ot=0;Ot<z.locationSize;Ot++)y(z.location+Ot,lt/z.locationSize,G,Q,Et*et,(Ft+lt/z.locationSize*Ot)*et,gt)}else{if(K.isInstancedBufferAttribute){for(let dt=0;dt<z.locationSize;dt++)m(z.location+dt,K.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let dt=0;dt<z.locationSize;dt++)p(z.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let dt=0;dt<z.locationSize;dt++)y(z.location+dt,lt/z.locationSize,G,Q,lt*et,lt/z.locationSize*dt*et,gt)}}else if(q!==void 0){let Q=q[nt];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}_()}function R(){C();for(let M in n){let I=n[M];for(let H in I){let B=I[H];for(let O in B)h(B[O].object),delete B[O];delete I[H]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let H in I){let B=I[H];for(let O in B)h(B[O].object),delete B[O];delete I[H]}delete n[M.id]}function A(M){for(let I in n){let H=n[I];if(H[M.id]===void 0)continue;let B=H[M.id];for(let O in B)h(B[O].object),delete B[O];delete H[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function cx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==En&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:E}}function hx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,y=_*4,v=m.clippingState||null;c.value=v,v=h(g,d,y,f);for(let R=0;R!==y;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function ux(i){let t=new WeakMap;function e(o,a){return a===hl?o.mapping=ar:a===ul&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hl||a===ul)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new jr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _a=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tr=4,td=[.125,.215,.35,.446,.526,.582],ds=20,Vc=new _a,ed=new tt,Gc=null,Wc=0,Xc=0,qc=!1,hs=(1+Math.sqrt(5))/2,$s=1/hs,nd=[new T(-hs,$s,0),new T(hs,$s,0),new T(-$s,0,hs),new T($s,0,hs),new T(0,hs,-$s),new T(0,hs,$s),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Wi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gc,Wc,Xc),this._renderer.xr.enabled=qc,t.scissorTest=!1,qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:ti,format:En,colorSpace:_r,depthBuffer:!1},s=id(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dx(r)),this._blurMaterial=fx(r,t,e)}return s}_compileMaterial(t){let e=new Y(this._lodPlanes[0],t);this._renderer.compile(e,Vc)}_sceneToCubeUV(t,e,n,s){let a=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ed),h.toneMapping=zi,h.autoClear=!1;let f=new on({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new Y(new ue,f),x=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(ed),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let y=this._cubeSize;qo(s,_*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ar||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Y(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;qo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Vc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nd[(s-r-1)%nd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Y(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ds-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):ds;p>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ds}`);let m=[],_=0;for(let A=0;A<ds;++A){let C=A/x,b=Math.exp(-C*C/2);m.push(b),A===0?_+=b:A<p&&(_+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[s],R=3*v*(s>y-tr?s-y+tr:0),E=4*(this._cubeSize-v);qo(e,R,E,3*v,2*v),c.setRenderTarget(e),c.render(u,Vc)}};function dx(i){let t=[],e=[],n=[],s=i,r=i-tr+1+td.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-tr?c=td[o-i+tr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*f),y=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,C=E>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(b,x*g*E),y.set(d,p*g*E);let M=[E,E,E,E,E,E];v.set(M,m*g*E)}let R=new Wt;R.setAttribute("position",new re(_,x)),R.setAttribute("uv",new re(y,p)),R.setAttribute("faceIndex",new re(v,m)),t.push(R),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function id(i,t,e){let n=new Sn(i,t,e);return n.texture.mapping=Oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fx(i,t,e){let n=new Float32Array(ds),s=new T(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function sd(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function rd(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function px(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===hl||c===ul,h=c===ar||c===cr;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Wi(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Wi(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function mx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gx(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let R=_[y+0],E=_[y+1],A=_[y+2];d.push(R,E,E,A,A,R)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let R=y+0,E=y+1,A=y+2;d.push(R,E,E,A,A,R)}}else return;let p=new(tf(d)?xa:ga)(d,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function xx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=f[_]*x[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,t,e){let n=new WeakMap,s=new jt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*R*4*u),A=new ma(E,v,R,u);A.type=Jn,A.needsUpdate=!0;let C=y*4;for(let M=0;M<u;M++){let I=p[M],H=m[M],B=_[M],O=v*R*4*M;for(let J=0;J<I.count;J++){let q=J*C;f===!0&&(s.fromBufferAttribute(I,J),E[O+q+0]=s.x,E[O+q+1]=s.y,E[O+q+2]=s.z,E[O+q+3]=0),g===!0&&(s.fromBufferAttribute(H,J),E[O+q+4]=s.x,E[O+q+5]=s.y,E[O+q+6]=s.z,E[O+q+7]=0),x===!0&&(s.fromBufferAttribute(B,J),E[O+q+8]=s.x,E[O+q+9]=s.y,E[O+q+10]=s.z,E[O+q+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new rt(v,R)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _x(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ma=class extends fn{constructor(t,e,n,s,r,o,a,c,l,h=ir){if(h!==ir&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ir&&(n=ps),n===void 0&&h===hr&&(n=lr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rf=new fn,od=new Ma(1,1),of=new ma,af=new Wl,cf=new ya,ad=[],cd=[],ld=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Va(i,t){let e=cd[t];e===void 0&&(e=new Int32Array(t),cd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),$e(e,n)}}function Tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),$e(e,n)}}function Ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),$e(e,n)}}function Rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(od.compareFunction=jd,r=od):r=rf,e.setTexture2D(t||r,s)}function Hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||af,s)}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cf,s)}function kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||of,s)}function Ox(i){switch(i){case 5126:return Mx;case 35664:return bx;case 35665:return wx;case 35666:return Ex;case 35674:return Sx;case 35675:return Tx;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Ux;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return kx}}function zx(i,t){i.uniform1fv(this.addr,t)}function Vx(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function Gx(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function Wx(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function Xx(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qx(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yx(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $x(i,t){i.uniform1iv(this.addr,t)}function Zx(i,t){i.uniform2iv(this.addr,t)}function Jx(i,t){i.uniform3iv(this.addr,t)}function Kx(i,t){i.uniform4iv(this.addr,t)}function Qx(i,t){i.uniform1uiv(this.addr,t)}function jx(i,t){i.uniform2uiv(this.addr,t)}function tv(i,t){i.uniform3uiv(this.addr,t)}function ev(i,t){i.uniform4uiv(this.addr,t)}function nv(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rf,r[o])}function iv(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||af,r[o])}function sv(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cf,r[o])}function rv(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||of,r[o])}function ov(i){switch(i){case 5126:return zx;case 35664:return Vx;case 35665:return Gx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return $x;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return Qx;case 36294:return jx;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ox(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ov(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function dd(i,t){i.seq.push(t),i.map[t.id]=t}function av(i,t,e){let n=i.name,s=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),o=Yc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){dd(e,l===void 0?new Xl(a,i,t):new ql(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Yl(a),dd(e,u)),e=u}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);av(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function fd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cv=37297,lv=0;function hv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pd=new $t;function uv(i){oe._getMatrix(pd,oe.workingColorSpace,i);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case za:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function md(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hv(i.getShaderSource(t),o)}else return s}function dv(i,t){let e=uv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fv(i,t){let e;switch(t){case Op:e="Linear";break;case zp:e="Reinhard";break;case Vp:e="Cineon";break;case ka:e="ACESFilmic";break;case Wp:e="AgX";break;case Xp:e="Neutral";break;case Gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new T;function pv(){oe.getLuminanceCoefficients(Yo);let i=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function gv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xr(i){return i!==""}function gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(vv,_v)}var yv=new Map;function _v(i,t){let e=Zt[t];if(e===void 0){let n=yv.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $l(e)}var Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(Mv,bv)}function bv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ev(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case cr:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:t="ENVMAP_MODE_REFRACTION";break}return t}function Tv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sh:t="ENVMAP_BLENDING_MULTIPLY";break;case Bp:t="ENVMAP_BLENDING_MIX";break;case kp:t="ENVMAP_BLENDING_ADD";break}return t}function Av(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Rv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=wv(e),l=Ev(e),h=Sv(e),u=Tv(e),d=Av(e),f=mv(e),g=gv(r),x=s.createProgram(),p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`)):(p=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),m=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==zi?fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,dv("linearToOutputTexel",e.outputColorSpace),pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=$l(o),o=gd(o,e),o=xd(o,e),a=$l(a),a=gd(a,e),a=xd(a,e),o=vd(o),a=vd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+p+o,v=_+m+a,R=fd(s,s.VERTEX_SHADER,y),E=fd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(R).trim(),O=s.getShaderInfoLog(E).trim(),J=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,E);else{let nt=md(s,R,"vertex"),z=md(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+nt+`
`+z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||O==="")&&(q=!1);q&&(I.diagnostics={runnable:J,programLog:H,vertexShader:{log:B,prefix:p},fragmentShader:{log:O,prefix:m}})}s.deleteShader(R),s.deleteShader(E),C=new rr(s,x),b=xv(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,cv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var Cv=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jl(t),e.set(t,n)),n}},Jl=class{constructor(t){this.id=Cv++,this.code=t,this.usedTimes=0}};function Pv(i,t,e,n,s,r,o){let a=new Kr,c=new Zl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,I,H,B){let O=H.fog,J=B.geometry,q=b.isMeshStandardMaterial?H.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),z=nt&&nt.mapping===Oa?nt.image.height:null,K=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let Q=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,lt=Q!==void 0?Q.length:0,wt=0;J.morphAttributes.position!==void 0&&(wt=1),J.morphAttributes.normal!==void 0&&(wt=2),J.morphAttributes.color!==void 0&&(wt=3);let Ct,G,et,gt;if(K){let ie=$n[K];Ct=ie.vertexShader,G=ie.fragmentShader}else Ct=b.vertexShader,G=b.fragmentShader,c.update(b),et=c.getVertexShaderID(b),gt=c.getFragmentShaderID(b);let dt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Ft=B.isInstancedMesh===!0,Ot=B.isBatchedMesh===!0,ee=!!b.map,kt=!!b.matcap,Te=!!nt,U=!!b.aoMap,qe=!!b.lightMap,qt=!!b.bumpMap,Xt=!!b.normalMap,Dt=!!b.displacementMap,fe=!!b.emissiveMap,Ut=!!b.metalnessMap,P=!!b.roughnessMap,w=b.anisotropy>0,k=b.clearcoat>0,j=b.dispersion>0,it=b.iridescence>0,$=b.sheen>0,St=b.transmission>0,ft=w&&!!b.anisotropyMap,vt=k&&!!b.clearcoatMap,Jt=k&&!!b.clearcoatNormalMap,at=k&&!!b.clearcoatRoughnessMap,Mt=it&&!!b.iridescenceMap,Ht=it&&!!b.iridescenceThicknessMap,zt=$&&!!b.sheenColorMap,bt=$&&!!b.sheenRoughnessMap,Qt=!!b.specularMap,ot=!!b.specularColorMap,Lt=!!b.specularIntensityMap,D=St&&!!b.transmissionMap,ut=St&&!!b.thicknessMap,X=!!b.gradientMap,Z=!!b.alphaMap,xt=b.alphaTest>0,pt=!!b.alphaHash,Vt=!!b.extensions,Ae=zi;b.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let He={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:Ct,fragmentShader:G,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:gt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&B._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&B.instanceColor!==null,instancingMorph:Ft&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:_r,alphaToCoverage:!!b.alphaToCoverage,map:ee,matcap:kt,envMap:Te,envMapMode:Te&&nt.mapping,envMapCubeUVHeight:z,aoMap:U,lightMap:qe,bumpMap:qt,normalMap:Xt,displacementMap:d&&Dt,emissiveMap:fe,normalMapObjectSpace:Xt&&b.normalMapType===Zp,normalMapTangentSpace:Xt&&b.normalMapType===Dh,metalnessMap:Ut,roughnessMap:P,anisotropy:w,anisotropyMap:ft,clearcoat:k,clearcoatMap:vt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:at,dispersion:j,iridescence:it,iridescenceMap:Mt,iridescenceThicknessMap:Ht,sheen:$,sheenColorMap:zt,sheenRoughnessMap:bt,specularMap:Qt,specularColorMap:ot,specularIntensityMap:Lt,transmission:St,transmissionMap:D,thicknessMap:ut,gradientMap:X,opaque:b.transparent===!1&&b.blending===nr&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:xt,alphaHash:pt,combine:b.combine,mapUv:ee&&x(b.map.channel),aoMapUv:U&&x(b.aoMap.channel),lightMapUv:qe&&x(b.lightMap.channel),bumpMapUv:qt&&x(b.bumpMap.channel),normalMapUv:Xt&&x(b.normalMap.channel),displacementMapUv:Dt&&x(b.displacementMap.channel),emissiveMapUv:fe&&x(b.emissiveMap.channel),metalnessMapUv:Ut&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:ft&&x(b.anisotropyMap.channel),clearcoatMapUv:vt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(b.sheenRoughnessMap.channel),specularMapUv:Qt&&x(b.specularMap.channel),specularColorMapUv:ot&&x(b.specularColorMap.channel),specularIntensityMapUv:Lt&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:ut&&x(b.thicknessMap.channel),alphaMapUv:Z&&x(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Xt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!J.attributes.uv&&(ee||Z),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:B.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ee&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:fe&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===se,flipSided:b.side===Be,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Vt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&b.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=g[b.type],I;if(M){let H=$n[M];I=Ms.clone(H.uniforms)}else I=b.uniforms;return I}function R(b,M){let I;for(let H=0,B=h.length;H<B;H++){let O=h[H];if(O.cacheKey===M){I=O,++I.usedTimes;break}}return I===void 0&&(I=new Rv(i,M,b,r),h.push(I)),I}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function Iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,d,f,g,x,p){let m=o(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,g,x,p){let m=o(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||Lv),n.length>1&&n.sort(d||_d),s.length>1&&s.sort(d||_d)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Dv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Md,i.set(n,[o])):s>=r.length?(o=new Md,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new tt};break;case"SpotLight":e={position:new T,direction:new T,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":e={color:new tt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function Nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fv=0;function Hv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bv(i){let t=new Uv,e=Nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);let s=new T,r=new Nt,o=new Nt;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,_=0,y=0,v=0,R=0,E=0,A=0;l.sort(Hv);for(let b=0,M=l.length;b<M;b++){let I=l[b],H=I.color,B=I.intensity,O=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*B,u+=H.g*B,d+=H.b*B;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],B);A++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,z=e.get(I);z.shadowIntensity=nt.intensity,z.shadowBias=nt.bias,z.shadowNormalBias=nt.normalBias,z.shadowRadius=nt.radius,z.shadowMapSize=nt.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=q,f++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(H).multiplyScalar(B),q.distance=O,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[x]=q;let nt=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,nt.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=nt.matrix,I.castShadow){let z=e.get(I);z.shadowIntensity=nt.intensity,z.shadowBias=nt.bias,z.shadowNormalBias=nt.normalBias,z.shadowRadius=nt.radius,z.shadowMapSize=nt.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=J,v++}x++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(H).multiplyScalar(B),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=q,p++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let nt=I.shadow,z=e.get(I);z.shadowIntensity=nt.intensity,z.shadowBias=nt.bias,z.shadowNormalBias=nt.normalBias,z.shadowRadius=nt.radius,z.shadowMapSize=nt.mapSize,z.shadowCameraNear=nt.camera.near,z.shadowCameraFar=nt.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=q,g++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(B),q.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[m]=q,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==R||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=R,C.numLightProbes=A,n.version=Fv++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let y=l[m];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function bd(i){let t=new Bv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function kv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bd(i),t.set(s,[a])):r>=o.length?(a=new bd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kl=class extends Vn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ql=class extends Vn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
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
}`;function Vv(i,t,e){let n=new to,s=new rt,r=new rt,o=new jt,a=new Kl({depthPacking:$p}),c=new Ql,l={},h=e.maxTextureSize,u={[Vi]:Be,[Be]:Vi,[se]:se},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Ov,fragmentShader:zv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Y(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vd;let m=this.type;this.render=function(E,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Oi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=m!==gi&&this.type===gi,O=m===gi&&this.type!==gi;for(let J=0,q=E.length;J<q;J++){let nt=E[J],z=nt.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();if(s.multiply(K),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,z.mapSize.y=r.y)),z.map===null||B===!0||O===!0){let lt=this.type!==gi?{minFilter:dn,magFilter:dn}:{};z.map!==null&&z.map.dispose(),z.map=new Sn(s.x,s.y,lt),z.map.texture.name=nt.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let Q=z.getViewportCount();for(let lt=0;lt<Q;lt++){let wt=z.getViewport(lt);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),H.viewport(o),z.updateMatrices(nt,lt),n=z.getFrustum(),v(A,C,z.camera,nt,this.type)}z.isPointLightShadow!==!0&&this.type===gi&&_(z,C),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,I)};function _(E,A){let C=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Sn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,C,f,x,null)}function y(E,A,C,b){let M=null,I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=M.uuid,B=A.uuid,O=l[H];O===void 0&&(O={},l[H]=O);let J=O[B];J===void 0&&(J=M.clone(),O[B]=J,A.addEventListener("dispose",R)),M=J}if(M.visible=A.visible,M.wireframe=A.wireframe,b===gi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=i.properties.get(M);H.light=C}return M}function v(E,A,C,b,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===gi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let B=t.update(E),O=E.material;if(Array.isArray(O)){let J=B.groups;for(let q=0,nt=J.length;q<nt;q++){let z=J[q],K=O[z.materialIndex];if(K&&K.visible){let Q=y(E,K,b,M);E.onBeforeShadow(i,E,A,C,B,Q,z),i.renderBufferDirect(C,null,B,Q,E,z),E.onAfterShadow(i,E,A,C,B,Q,z)}}}else if(O.visible){let J=y(E,O,b,M);E.onBeforeShadow(i,E,A,C,B,J,null),i.renderBufferDirect(C,null,B,J,E,null),E.onAfterShadow(i,E,A,C,B,J,null)}}let H=E.children;for(let B=0,O=H.length;B<O;B++)v(H[B],A,C,b,M)}function R(E){E.target.removeEventListener("dispose",R);for(let C in l){let b=l[C],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Gv={[il]:sl,[rl]:cl,[ol]:ll,[or]:al,[sl]:il,[cl]:rl,[ll]:ol,[al]:or};function Wv(i,t){function e(){let D=!1,ut=new jt,X=null,Z=new jt(0,0,0,0);return{setMask:function(xt){X!==xt&&!D&&(i.colorMask(xt,xt,xt,xt),X=xt)},setLocked:function(xt){D=xt},setClear:function(xt,pt,Vt,Ae,He){He===!0&&(xt*=Ae,pt*=Ae,Vt*=Ae),ut.set(xt,pt,Vt,Ae),Z.equals(ut)===!1&&(i.clearColor(xt,pt,Vt,Ae),Z.copy(ut))},reset:function(){D=!1,X=null,Z.set(-1,0,0,0)}}}function n(){let D=!1,ut=!1,X=null,Z=null,xt=null;return{setReversed:function(pt){if(ut!==pt){let Vt=t.get("EXT_clip_control");ut?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Ae=xt;xt=null,this.setClear(Ae)}ut=pt},getReversed:function(){return ut},setTest:function(pt){pt?dt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(pt){X!==pt&&!D&&(i.depthMask(pt),X=pt)},setFunc:function(pt){if(ut&&(pt=Gv[pt]),Z!==pt){switch(pt){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=pt}},setLocked:function(pt){D=pt},setClear:function(pt){xt!==pt&&(ut&&(pt=1-pt),i.clearDepth(pt),xt=pt)},reset:function(){D=!1,X=null,Z=null,xt=null,ut=!1}}}function s(){let D=!1,ut=null,X=null,Z=null,xt=null,pt=null,Vt=null,Ae=null,He=null;return{setTest:function(ie){D||(ie?dt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(ie){ut!==ie&&!D&&(i.stencilMask(ie),ut=ie)},setFunc:function(ie,ln,vn){(X!==ie||Z!==ln||xt!==vn)&&(i.stencilFunc(ie,ln,vn),X=ie,Z=ln,xt=vn)},setOp:function(ie,ln,vn){(pt!==ie||Vt!==ln||Ae!==vn)&&(i.stencilOp(ie,ln,vn),pt=ie,Vt=ln,Ae=vn)},setLocked:function(ie){D=ie},setClear:function(ie){He!==ie&&(i.clearStencil(ie),He=ie)},reset:function(){D=!1,ut=null,X=null,Z=null,xt=null,pt=null,Vt=null,Ae=null,He=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,_=null,y=null,v=null,R=null,E=null,A=new tt(0,0,0),C=0,b=!1,M=null,I=null,H=null,B=null,O=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(z)[1]),q=nt>=1):z.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),q=nt>=2);let K=null,Q={},lt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Ct=new jt().fromArray(lt),G=new jt().fromArray(wt);function et(D,ut,X,Z){let xt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(D,pt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<X;Vt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(ut+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return pt}let gt={};gt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(or),qt(!1),Xt(Tu),dt(i.CULL_FACE),U(Oi);function dt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Et(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ft(D,ut){return u[D]!==ut?(i.bindFramebuffer(D,ut),u[D]=ut,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ot(D,ut){let X=f,Z=!1;if(D){X=d.get(ut),X===void 0&&(X=[],d.set(ut,X));let xt=D.textures;if(X.length!==xt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Vt=xt.length;pt<Vt;pt++)X[pt]=i.COLOR_ATTACHMENT0+pt;X.length=xt.length,Z=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Z=!0);Z&&i.drawBuffers(X)}function ee(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let kt={[us]:i.FUNC_ADD,[Mp]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};kt[wp]=i.MIN,kt[Ep]=i.MAX;let Te={[Sp]:i.ZERO,[Tp]:i.ONE,[Ap]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Cp]:i.DST_ALPHA,[Rp]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[Lp]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[Fp]:i.CONSTANT_ALPHA,[Hp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(D,ut,X,Z,xt,pt,Vt,Ae,He,ie){if(D===Oi){x===!0&&(Et(i.BLEND),x=!1);return}if(x===!1&&(dt(i.BLEND),x=!0),D!==_p){if(D!==p||ie!==b){if((m!==us||v!==us)&&(i.blendEquation(i.FUNC_ADD),m=us,v=us),ie)switch(D){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kn:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,R=null,E=null,A.set(0,0,0),C=0,p=D,b=ie}return}xt=xt||ut,pt=pt||X,Vt=Vt||Z,(ut!==m||xt!==v)&&(i.blendEquationSeparate(kt[ut],kt[xt]),m=ut,v=xt),(X!==_||Z!==y||pt!==R||Vt!==E)&&(i.blendFuncSeparate(Te[X],Te[Z],Te[pt],Te[Vt]),_=X,y=Z,R=pt,E=Vt),(Ae.equals(A)===!1||He!==C)&&(i.blendColor(Ae.r,Ae.g,Ae.b,He),A.copy(Ae),C=He),p=D,b=!1}function qe(D,ut){D.side===se?Et(i.CULL_FACE):dt(i.CULL_FACE);let X=D.side===Be;ut&&(X=!X),qt(X),D.blending===nr&&D.transparent===!1?U(Oi):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Z=D.stencilWrite;a.setTest(Z),Z&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Xt(D){D!==vp?(dt(i.CULL_FACE),D!==I&&(D===Tu?i.cullFace(i.BACK):D===yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),I=D}function Dt(D){D!==H&&(q&&i.lineWidth(D),H=D)}function fe(D,ut,X){D?(dt(i.POLYGON_OFFSET_FILL),(B!==ut||O!==X)&&(i.polygonOffset(ut,X),B=ut,O=X)):Et(i.POLYGON_OFFSET_FILL)}function Ut(D){D?dt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function P(D){D===void 0&&(D=i.TEXTURE0+J-1),K!==D&&(i.activeTexture(D),K=D)}function w(D,ut,X){X===void 0&&(K===null?X=i.TEXTURE0+J-1:X=K);let Z=Q[X];Z===void 0&&(Z={type:void 0,texture:void 0},Q[X]=Z),(Z.type!==D||Z.texture!==ut)&&(K!==X&&(i.activeTexture(X),K=X),i.bindTexture(D,ut||gt[D]),Z.type=D,Z.texture=ut)}function k(){let D=Q[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ht(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(D){Ct.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ct.copy(D))}function bt(D){G.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),G.copy(D))}function Qt(D,ut){let X=l.get(ut);X===void 0&&(X=new WeakMap,l.set(ut,X));let Z=X.get(D);Z===void 0&&(Z=i.getUniformBlockIndex(ut,D.name),X.set(D,Z))}function ot(D,ut){let Z=l.get(ut).get(D);c.get(ut)!==Z&&(i.uniformBlockBinding(ut,Z,D.__bindingPointIndex),c.set(ut,Z))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,Q={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,_=null,y=null,v=null,R=null,E=null,A=new tt(0,0,0),C=0,b=!1,M=null,I=null,H=null,B=null,O=null,Ct.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Et,bindFramebuffer:Ft,drawBuffers:Ot,useProgram:ee,setBlending:U,setMaterial:qe,setFlipSided:qt,setCullFace:Xt,setLineWidth:Dt,setPolygonOffset:fe,setScissorTest:Ut,activeTexture:P,bindTexture:w,unbindTexture:k,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:Mt,texImage3D:Ht,updateUBOMapping:Qt,uniformBlockBinding:ot,texStorage2D:Jt,texStorage3D:at,texSubImage2D:$,texSubImage3D:St,compressedTexSubImage2D:ft,compressedTexSubImage3D:vt,scissor:zt,viewport:bt,reset:Lt}}function wd(i,t,e,n){let s=Xv(n);switch(e){case Yd:return i*t;case Zd:return i*t;case Jd:return i*t*2;case Ch:return i*t/s.components*s.byteLength;case Ph:return i*t/s.components*s.byteLength;case Kd:return i*t*2/s.components*s.byteLength;case Ih:return i*t*2/s.components*s.byteLength;case $d:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Lh:return i*t*4/s.components*s.byteLength;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case xl:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ha:case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qd:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hl:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xv(i){switch(i){case Pn:case Wd:return{byteLength:1,components:1};case Jr:case Xd:case ti:return{byteLength:2,components:1};case Ah:case Rh:return{byteLength:2,components:4};case ps:case Th:case Jn:return{byteLength:4,components:1};case qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function qv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):fa("canvas")}function x(P,w,k){let j=1,it=Ut(P);if((it.width>k||it.height>k)&&(j=k/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let $=Math.floor(j*it.width),St=Math.floor(j*it.height);u===void 0&&(u=g($,St));let ft=w?g($,St):u;return ft.width=$,ft.height=St,ft.getContext("2d").drawImage(P,0,0,$,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+$+"x"+St+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,w,k,j,it=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=w;if(w===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),w===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),w===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),w===i.RGBA){let St=it?za:oe.getTransfer(j);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=St===_e?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(P,w){let k;return P?w===null||w===ps||w===lr?k=i.DEPTH24_STENCIL8:w===Jn?k=i.DEPTH32F_STENCIL8:w===Jr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ps||w===lr?k=i.DEPTH_COMPONENT24:w===Jn?k=i.DEPTH_COMPONENT32F:w===Jr&&(k=i.DEPTH_COMPONENT16),k}function R(P,w){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==wn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){let w=P.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&h.delete(w)}function A(P){let w=P.target;w.removeEventListener("dispose",A),M(w)}function C(P){let w=n.get(P);if(w.__webglInit===void 0)return;let k=P.source,j=d.get(k);if(j){let it=j[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(P),Object.keys(j).length===0&&d.delete(k)}n.remove(P)}function b(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let k=P.source,j=d.get(k);delete j[w.__cacheKey],o.memory.textures--}function M(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let it=0;it<w.__webglFramebuffer[j].length;it++)i.deleteFramebuffer(w.__webglFramebuffer[j][it]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=P.textures;for(let j=0,it=k.length;j<it;j++){let $=n.get(k[j]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(k[j])}n.remove(P)}let I=0;function H(){I=0}function B(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function O(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function J(P,w){let k=n.get(P);if(P.isVideoTexture&&Dt(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,P,w);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function q(P,w){let k=n.get(P);if(P.version>0&&k.__version!==P.version){G(k,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function nt(P,w){let k=n.get(P);if(P.version>0&&k.__version!==P.version){G(k,P,w);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function z(P,w){let k=n.get(P);if(P.version>0&&k.__version!==P.version){et(k,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let K={[On]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},Q={[dn]:i.NEAREST,[qp]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[vc]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},lt={[Jp]:i.NEVER,[n0]:i.ALWAYS,[Kp]:i.LESS,[jd]:i.LEQUAL,[Qp]:i.EQUAL,[e0]:i.GEQUAL,[jp]:i.GREATER,[t0]:i.NOTEQUAL};function wt(P,w){if(w.type===Jn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===wn||w.magFilter===vc||w.magFilter===Ao||w.magFilter===fs||w.minFilter===wn||w.minFilter===vc||w.minFilter===Ao||w.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Q[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Q[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===dn||w.minFilter!==Ao&&w.minFilter!==fs||w.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ct(P,w){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));let j=w.source,it=d.get(j);it===void 0&&(it={},d.set(j,it));let $=O(w);if($!==P.__cacheKey){it[$]===void 0&&(it[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),it[$].usedTimes++;let St=it[P.__cacheKey];St!==void 0&&(it[P.__cacheKey].usedTimes--,St.usedTimes===0&&b(w)),P.__cacheKey=$,P.__webglTexture=it[$].texture}return k}function G(P,w,k){let j=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=i.TEXTURE_3D);let it=Ct(P,w),$=w.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+k);let St=n.get($);if($.version!==St.__version||it===!0){e.activeTexture(i.TEXTURE0+k);let ft=oe.getPrimaries(oe.workingColorSpace),vt=w.colorSpace===Bi?null:oe.getPrimaries(w.colorSpace),Jt=w.colorSpace===Bi||ft===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let at=x(w.image,!1,s.maxTextureSize);at=fe(w,at);let Mt=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type),zt=y(w.internalFormat,Mt,Ht,w.colorSpace,w.isVideoTexture);wt(j,w);let bt,Qt=w.mipmaps,ot=w.isVideoTexture!==!0,Lt=St.__version===void 0||it===!0,D=$.dataReady,ut=R(w,at);if(w.isDepthTexture)zt=v(w.format===hr,w.type),Lt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,zt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,zt,at.width,at.height,0,Mt,Ht,null));else if(w.isDataTexture)if(Qt.length>0){ot&&Lt&&e.texStorage2D(i.TEXTURE_2D,ut,zt,Qt[0].width,Qt[0].height);for(let X=0,Z=Qt.length;X<Z;X++)bt=Qt[X],ot?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,bt.width,bt.height,Mt,Ht,bt.data):e.texImage2D(i.TEXTURE_2D,X,zt,bt.width,bt.height,0,Mt,Ht,bt.data);w.generateMipmaps=!1}else ot?(Lt&&e.texStorage2D(i.TEXTURE_2D,ut,zt,at.width,at.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Mt,Ht,at.data)):e.texImage2D(i.TEXTURE_2D,0,zt,at.width,at.height,0,Mt,Ht,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,zt,Qt[0].width,Qt[0].height,at.depth);for(let X=0,Z=Qt.length;X<Z;X++)if(bt=Qt[X],w.format!==En)if(Mt!==null)if(ot){if(D)if(w.layerUpdates.size>0){let xt=wd(bt.width,bt.height,w.format,w.type);for(let pt of w.layerUpdates){let Vt=bt.data.subarray(pt*xt/bt.data.BYTES_PER_ELEMENT,(pt+1)*xt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,pt,bt.width,bt.height,1,Mt,Vt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,bt.width,bt.height,at.depth,Mt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,zt,bt.width,bt.height,at.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,bt.width,bt.height,at.depth,Mt,Ht,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,zt,bt.width,bt.height,at.depth,0,Mt,Ht,bt.data)}else{ot&&Lt&&e.texStorage2D(i.TEXTURE_2D,ut,zt,Qt[0].width,Qt[0].height);for(let X=0,Z=Qt.length;X<Z;X++)bt=Qt[X],w.format!==En?Mt!==null?ot?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,zt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,bt.width,bt.height,Mt,Ht,bt.data):e.texImage2D(i.TEXTURE_2D,X,zt,bt.width,bt.height,0,Mt,Ht,bt.data)}else if(w.isDataArrayTexture)if(ot){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,zt,at.width,at.height,at.depth),D)if(w.layerUpdates.size>0){let X=wd(at.width,at.height,w.format,w.type);for(let Z of w.layerUpdates){let xt=at.data.subarray(Z*X/at.data.BYTES_PER_ELEMENT,(Z+1)*X/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,at.width,at.height,1,Mt,Ht,xt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,Ht,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,at.width,at.height,at.depth,0,Mt,Ht,at.data);else if(w.isData3DTexture)ot?(Lt&&e.texStorage3D(i.TEXTURE_3D,ut,zt,at.width,at.height,at.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,Ht,at.data)):e.texImage3D(i.TEXTURE_3D,0,zt,at.width,at.height,at.depth,0,Mt,Ht,at.data);else if(w.isFramebufferTexture){if(Lt)if(ot)e.texStorage2D(i.TEXTURE_2D,ut,zt,at.width,at.height);else{let X=at.width,Z=at.height;for(let xt=0;xt<ut;xt++)e.texImage2D(i.TEXTURE_2D,xt,zt,X,Z,0,Mt,Ht,null),X>>=1,Z>>=1}}else if(Qt.length>0){if(ot&&Lt){let X=Ut(Qt[0]);e.texStorage2D(i.TEXTURE_2D,ut,zt,X.width,X.height)}for(let X=0,Z=Qt.length;X<Z;X++)bt=Qt[X],ot?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Mt,Ht,bt):e.texImage2D(i.TEXTURE_2D,X,zt,Mt,Ht,bt);w.generateMipmaps=!1}else if(ot){if(Lt){let X=Ut(at);e.texStorage2D(i.TEXTURE_2D,ut,zt,X.width,X.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ht,at)}else e.texImage2D(i.TEXTURE_2D,0,zt,Mt,Ht,at);p(w)&&m(j),St.__version=$.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function et(P,w,k){if(w.image.length!==6)return;let j=Ct(P,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);let $=n.get(it);if(it.version!==$.__version||j===!0){e.activeTexture(i.TEXTURE0+k);let St=oe.getPrimaries(oe.workingColorSpace),ft=w.colorSpace===Bi?null:oe.getPrimaries(w.colorSpace),vt=w.colorSpace===Bi||St===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Jt=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,Mt=[];for(let Z=0;Z<6;Z++)!Jt&&!at?Mt[Z]=x(w.image[Z],!0,s.maxCubemapSize):Mt[Z]=at?w.image[Z].image:w.image[Z],Mt[Z]=fe(w,Mt[Z]);let Ht=Mt[0],zt=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),Qt=y(w.internalFormat,zt,bt,w.colorSpace),ot=w.isVideoTexture!==!0,Lt=$.__version===void 0||j===!0,D=it.dataReady,ut=R(w,Ht);wt(i.TEXTURE_CUBE_MAP,w);let X;if(Jt){ot&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Qt,Ht.width,Ht.height);for(let Z=0;Z<6;Z++){X=Mt[Z].mipmaps;for(let xt=0;xt<X.length;xt++){let pt=X[xt];w.format!==En?zt!==null?ot?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt,0,0,pt.width,pt.height,zt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt,Qt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt,0,0,pt.width,pt.height,zt,bt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt,Qt,pt.width,pt.height,0,zt,bt,pt.data)}}}else{if(X=w.mipmaps,ot&&Lt){X.length>0&&ut++;let Z=Ut(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Qt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(at){ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Mt[Z].width,Mt[Z].height,zt,bt,Mt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Qt,Mt[Z].width,Mt[Z].height,0,zt,bt,Mt[Z].data);for(let xt=0;xt<X.length;xt++){let Vt=X[xt].image[Z].image;ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt+1,0,0,Vt.width,Vt.height,zt,bt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt+1,Qt,Vt.width,Vt.height,0,zt,bt,Vt.data)}}else{ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,zt,bt,Mt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Qt,zt,bt,Mt[Z]);for(let xt=0;xt<X.length;xt++){let pt=X[xt];ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt+1,0,0,zt,bt,pt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt+1,Qt,zt,bt,pt.image[Z])}}}p(w)&&m(i.TEXTURE_CUBE_MAP),$.__version=it.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function gt(P,w,k,j,it,$){let St=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),vt=y(k.internalFormat,St,ft,k.colorSpace),Jt=n.get(w),at=n.get(k);if(at.__renderTarget=w,!Jt.__hasExternalTextures){let Mt=Math.max(1,w.width>>$),Ht=Math.max(1,w.height>>$);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,$,vt,Mt,Ht,w.depth,0,St,ft,null):e.texImage2D(it,$,vt,Mt,Ht,0,St,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Xt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,it,at.__webglTexture,0,qt(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,it,at.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(P,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let j=w.depthTexture,it=j&&j.isDepthTexture?j.type:null,$=v(w.stencilBuffer,it),St=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=qt(w);Xt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,$,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{let j=w.textures;for(let it=0;it<j.length;it++){let $=j[it],St=r.convert($.format,$.colorSpace),ft=r.convert($.type),vt=y($.internalFormat,St,ft,$.colorSpace),Jt=qt(w);k&&Xt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,vt,w.width,w.height):Xt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,vt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,vt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),J(w.depthTexture,0);let it=j.__webglTexture,$=qt(w);if(w.depthTexture.format===ir)Xt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(w.depthTexture.format===hr)Xt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ft(P){let w=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=j}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Et(w.__webglFramebuffer,P)}else if(k){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=i.createRenderbuffer(),dt(w.__webglDepthbuffer[j],P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),dt(w.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(P,w,k){let j=n.get(P);w!==void 0&&gt(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ft(P)}function ee(P){let w=P.texture,k=n.get(P),j=n.get(w);P.addEventListener("dispose",A);let it=P.textures,$=P.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=w.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let vt=0;vt<w.mipmaps.length;vt++)k.__webglFramebuffer[ft][vt]=i.createFramebuffer()}else k.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)k.__webglFramebuffer[ft]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(St)for(let ft=0,vt=it.length;ft<vt;ft++){let Jt=n.get(it[ft]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Xt(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){let vt=it[ft];k.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);let Jt=r.convert(vt.format,vt.colorSpace),at=r.convert(vt.type),Mt=y(vt.internalFormat,Jt,at,vt.colorSpace,P.isXRRenderTarget===!0),Ht=qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),wt(i.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)gt(k.__webglFramebuffer[ft][vt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt);else gt(k.__webglFramebuffer[ft],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ft=0,vt=it.length;ft<vt;ft++){let Jt=it[ft],at=n.get(Jt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),wt(i.TEXTURE_2D,Jt),gt(k.__webglFramebuffer,P,Jt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),p(Jt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,j.__webglTexture),wt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)gt(k.__webglFramebuffer[vt],P,w,i.COLOR_ATTACHMENT0,ft,vt);else gt(k.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ft,0);p(w)&&m(ft),e.unbindTexture()}P.depthBuffer&&Ft(P)}function kt(P){let w=P.textures;for(let k=0,j=w.length;k<j;k++){let it=w[k];if(p(it)){let $=_(P),St=n.get(it).__webglTexture;e.bindTexture($,St),m($),e.unbindTexture()}}}let Te=[],U=[];function qe(P){if(P.samples>0){if(Xt(P)===!1){let w=P.textures,k=P.width,j=P.height,it=i.COLOR_BUFFER_BIT,$=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),ft=w.length>1;if(ft)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let Jt=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,k,j,0,0,k,j,it,i.NEAREST),c===!0&&(Te.length=0,U.length=0,Te.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Te.push($),U.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let Jt=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function qt(P){return Math.min(s.maxSamples,P.samples)}function Xt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Dt(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function fe(P,w){let k=P.colorSpace,j=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==_r&&k!==Bi&&(oe.getTransfer(k)===_e?(j!==En||it!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Ut(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=J,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=z,this.rebindTextures=Ot,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Xt}function Yv(i,t){function e(n,s=Bi){let r,o=oe.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return i.BYTE;if(n===Xd)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Th)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Yd)return i.ALPHA;if(n===$d)return i.RGB;if(n===En)return i.RGBA;if(n===Zd)return i.LUMINANCE;if(n===Jd)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Ch)return i.RED;if(n===Ph)return i.RED_INTEGER;if(n===Kd)return i.RG;if(n===Ih)return i.RG_INTEGER;if(n===Lh)return i.RGBA_INTEGER;if(n===oa||n===aa||n===ca||n===la)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===vl)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_l||n===Ml||n===bl||n===wl||n===El||n===Sl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===Ul||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qd||n===Fl||n===Hl||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jl=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ee=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},$v={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($v)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:Zv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=new th,p=e.getContextAttributes(),m=null,_=null,y=[],v=[],R=new rt,E=null,A=new Ue;A.viewport=new jt;let C=new Ue;C.viewport=new jt;let b=[A,C],M=new jl,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let et=y[G];return et===void 0&&(et=new qr,y[G]=et),et.getTargetRaySpace()},this.getControllerGrip=function(G){let et=y[G];return et===void 0&&(et=new qr,y[G]=et),et.getGripSpace()},this.getHand=function(G){let et=y[G];return et===void 0&&(et=new qr,y[G]=et),et.getHandSpace()};function B(G){let et=v.indexOf(G.inputSource);if(et===-1)return;let gt=y[et];gt!==void 0&&(gt.update(G.inputSource,G.frame,l||o),gt.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let G=0;G<y.length;G++){let et=v[G];et!==null&&(v[G]=null,y[G].disconnect(et))}I=null,H=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,_=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Sn(f.framebufferWidth,f.framebufferHeight,{format:En,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let et=null,gt=null,dt=null;p.depth&&(dt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?hr:ir,gt=p.stencil?lr:ps);let Et={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Sn(d.textureWidth,d.textureHeight,{format:En,type:Pn,depthTexture:new Ma(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(G){for(let et=0;et<G.removed.length;et++){let gt=G.removed[et],dt=v.indexOf(gt);dt>=0&&(v[dt]=null,y[dt].disconnect(gt))}for(let et=0;et<G.added.length;et++){let gt=G.added[et],dt=v.indexOf(gt);if(dt===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=v.length){v.push(gt),dt=Ft;break}else if(v[Ft]===null){v[Ft]=gt,dt=Ft;break}if(dt===-1)break}let Et=y[dt];Et&&Et.connect(gt)}}let q=new T,nt=new T;function z(G,et,gt){q.setFromMatrixPosition(et.matrixWorld),nt.setFromMatrixPosition(gt.matrixWorld);let dt=q.distanceTo(nt),Et=et.projectionMatrix.elements,Ft=gt.projectionMatrix.elements,Ot=Et[14]/(Et[10]-1),ee=Et[14]/(Et[10]+1),kt=(Et[9]+1)/Et[5],Te=(Et[9]-1)/Et[5],U=(Et[8]-1)/Et[0],qe=(Ft[8]+1)/Ft[0],qt=Ot*U,Xt=Ot*qe,Dt=dt/(-U+qe),fe=Dt*-U;if(et.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(fe),G.translateZ(Dt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Et[10]===-1)G.projectionMatrix.copy(et.projectionMatrix),G.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Ut=Ot+Dt,P=ee+Dt,w=qt-fe,k=Xt+(dt-fe),j=kt*ee/P*Ut,it=Te*ee/P*Ut;G.projectionMatrix.makePerspective(w,k,j,it,Ut,P),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function K(G,et){et===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(et.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let et=G.near,gt=G.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),M.near=C.near=A.near=et,M.far=C.far=A.far=gt,(I!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,H=M.far),A.layers.mask=G.layers.mask|2,C.layers.mask=G.layers.mask|4,M.layers.mask=A.layers.mask|C.layers.mask;let dt=G.parent,Et=M.cameras;K(M,dt);for(let Ft=0;Ft<Et.length;Ft++)K(Et[Ft],dt);Et.length===2?z(M,A,C):M.projectionMatrix.copy(A.projectionMatrix),Q(G,M,dt)};function Q(G,et,gt){gt===null?G.matrix.copy(et.matrixWorld):(G.matrix.copy(gt.matrixWorld),G.matrix.invert(),G.matrix.multiply(et.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(et.projectionMatrix),G.projectionMatrixInverse.copy(et.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=zl*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let lt=null;function wt(G,et){if(h=et.getViewerPose(l||o),g=et,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let dt=!1;gt.length!==M.cameras.length&&(M.cameras.length=0,dt=!0);for(let Ft=0;Ft<gt.length;Ft++){let Ot=gt[Ft],ee=null;if(f!==null)ee=f.getViewport(Ot);else{let Te=u.getViewSubImage(d,Ot);ee=Te.viewport,Ft===0&&(t.setRenderTargetTextures(_,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(_))}let kt=b[Ft];kt===void 0&&(kt=new Ue,kt.layers.enable(Ft),kt.viewport=new jt,b[Ft]=kt),kt.matrix.fromArray(Ot.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Ot.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ee.x,ee.y,ee.width,ee.height),Ft===0&&(M.matrix.copy(kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),dt===!0&&M.cameras.push(kt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Ft=u.getDepthInformation(gt[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,s.renderState)}}for(let gt=0;gt<y.length;gt++){let dt=v[gt],Et=y[gt];dt!==null&&Et!==void 0&&Et.update(dt,et,l||o)}lt&&lt(G,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Ct=new sf;Ct.setAnimationLoop(wt),this.setAnimationLoop=function(G){lt=G},this.dispose=function(){}}},ls=new Fe,Kv=new Nt;function Qv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,nf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Be&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Be&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(p.envMap.value=y,ls.copy(v),ls.x*=-1,ls.y*=-1,ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),p.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(ls)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Be&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",p));let R=y.program;n.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(d(_),r[_.id]=E)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),R=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,M=C.length;b<M;b++){let I=C[b];if(f(I,E,b,R)===!0){let H=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],O=0;for(let J=0;J<B.length;J++){let q=B[J],nt=x(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,H+O,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,O),O+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,v,R){let E=_.value,A=y+"_"+v;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{let C=R[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return R[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(_){let y=_.uniforms,v=0,R=16;for(let A=0,C=y.length;A<C;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,I=b.length;M<I;M++){let H=b[M],B=Array.isArray(H.value)?H.value:[H.value];for(let O=0,J=B.length;O<J;O++){let q=B[O],nt=x(q),z=v%R,K=z%nt.boundary,Q=z+K;v+=K,Q!==0&&R-Q<nt.storage&&(v+=R-Q),H.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=nt.storage}}}let E=v%R;return E>0&&(v+=R-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var eo=class{constructor(t={}){let{canvas:e=s0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=zi,this.toneMappingExposure=1;let v=this,R=!1,E=0,A=0,C=null,b=-1,M=null,I=new jt,H=new jt,B=null,O=new tt(0),J=0,q=e.width,nt=e.height,z=1,K=null,Q=null,lt=new jt(0,0,q,nt),wt=new jt(0,0,q,nt),Ct=!1,G=new to,et=!1,gt=!1,dt=new Nt,Et=new Nt,Ft=new T,Ot=new jt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Te(){return C===null?z:1}let U=n;function qe(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wh}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){let N="webgl2";if(U=qe(N,S),U===null)throw qe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let qt,Xt,Dt,fe,Ut,P,w,k,j,it,$,St,ft,vt,Jt,at,Mt,Ht,zt,bt,Qt,ot,Lt,D;function ut(){qt=new mx(U),qt.init(),ot=new Yv(U,qt),Xt=new lx(U,qt,t,ot),Dt=new Wv(U,qt),Xt.reverseDepthBuffer&&d&&Dt.buffers.depth.setReversed(!0),fe=new vx(U),Ut=new Iv,P=new qv(U,qt,Dt,Ut,Xt,ot,fe),w=new ux(v),k=new px(v),j=new S0(U),Lt=new ax(U,j),it=new gx(U,j,fe,Lt),$=new _x(U,it,j,fe),zt=new yx(U,Xt,P),at=new hx(Ut),St=new Pv(v,w,k,qt,Xt,Lt,at),ft=new Qv(v,Ut),vt=new Dv,Jt=new kv(qt),Ht=new ox(v,w,k,Dt,$,f,c),Mt=new Vv(v,$,Xt),D=new jv(U,fe,Xt,Dt),bt=new cx(U,qt,fe),Qt=new xx(U,qt,fe),fe.programs=St.programs,v.capabilities=Xt,v.extensions=qt,v.properties=Ut,v.renderLists=vt,v.shadowMap=Mt,v.state=Dt,v.info=fe}ut();let X=new eh(v,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=qt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=qt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(S){S!==void 0&&(z=S,this.setSize(q,nt,!1))},this.getSize=function(S){return S.set(q,nt)},this.setSize=function(S,N,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,nt=N,e.width=Math.floor(S*z),e.height=Math.floor(N*z),V===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(q*z,nt*z).floor()},this.setDrawingBufferSize=function(S,N,V){q=S,nt=N,z=V,e.width=Math.floor(S*V),e.height=Math.floor(N*V),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(lt)},this.setViewport=function(S,N,V,W){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,N,V,W),Dt.viewport(I.copy(lt).multiplyScalar(z).round())},this.getScissor=function(S){return S.copy(wt)},this.setScissor=function(S,N,V,W){S.isVector4?wt.set(S.x,S.y,S.z,S.w):wt.set(S,N,V,W),Dt.scissor(H.copy(wt).multiplyScalar(z).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(S){Dt.setScissorTest(Ct=S)},this.setOpaqueSort=function(S){K=S},this.setTransparentSort=function(S){Q=S},this.getClearColor=function(S){return S.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(S=!0,N=!0,V=!0){let W=0;if(S){let F=!1;if(C!==null){let ht=C.texture.format;F=ht===Lh||ht===Ih||ht===Ph}if(F){let ht=C.texture.type,yt=ht===Pn||ht===ps||ht===Jr||ht===lr||ht===Ah||ht===Rh,Tt=Ht.getClearColor(),At=Ht.getClearAlpha(),Gt=Tt.r,Yt=Tt.g,Rt=Tt.b;yt?(g[0]=Gt,g[1]=Yt,g[2]=Rt,g[3]=At,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Gt,x[1]=Yt,x[2]=Rt,x[3]=At,U.clearBufferiv(U.COLOR,0,x))}else W|=U.COLOR_BUFFER_BIT}N&&(W|=U.DEPTH_BUFFER_BIT),V&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),vt.dispose(),Jt.dispose(),Ut.dispose(),w.dispose(),k.dispose(),$.dispose(),Lt.dispose(),D.dispose(),St.dispose(),X.dispose(),X.removeEventListener("sessionstart",li),X.removeEventListener("sessionend",yu),is.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=fe.autoReset,N=Mt.enabled,V=Mt.autoUpdate,W=Mt.needsUpdate,F=Mt.type;ut(),fe.autoReset=S,Mt.enabled=N,Mt.autoUpdate=V,Mt.needsUpdate=W,Mt.type=F}function pt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Vt(S){let N=S.target;N.removeEventListener("dispose",Vt),Ae(N)}function Ae(S){He(S),Ut.remove(S)}function He(S){let N=Ut.get(S).programs;N!==void 0&&(N.forEach(function(V){St.releaseProgram(V)}),S.isShaderMaterial&&St.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,W,F,ht){N===null&&(N=ee);let yt=F.isMesh&&F.matrixWorld.determinant()<0,Tt=mp(S,N,V,W,F);Dt.setMaterial(W,yt);let At=V.index,Gt=1;if(W.wireframe===!0){if(At=it.getWireframeAttribute(V),At===void 0)return;Gt=2}let Yt=V.drawRange,Rt=V.attributes.position,ce=Yt.start*Gt,Se=(Yt.start+Yt.count)*Gt;ht!==null&&(ce=Math.max(ce,ht.start*Gt),Se=Math.min(Se,(ht.start+ht.count)*Gt)),At!==null?(ce=Math.max(ce,0),Se=Math.min(Se,At.count)):Rt!=null&&(ce=Math.max(ce,0),Se=Math.min(Se,Rt.count));let Re=Se-ce;if(Re<0||Re===1/0)return;Lt.setup(F,W,Tt,V,At);let mn,pe=bt;if(At!==null&&(mn=j.get(At),pe=Qt,pe.setIndex(mn)),F.isMesh)W.wireframe===!0?(Dt.setLineWidth(W.wireframeLinewidth*Te()),pe.setMode(U.LINES)):pe.setMode(U.TRIANGLES);else if(F.isLine){let It=W.linewidth;It===void 0&&(It=1),Dt.setLineWidth(It*Te()),F.isLineSegments?pe.setMode(U.LINES):F.isLineLoop?pe.setMode(U.LINE_LOOP):pe.setMode(U.LINE_STRIP)}else F.isPoints?pe.setMode(U.POINTS):F.isSprite&&pe.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)pe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))pe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let It=F._multiDrawStarts,hi=F._multiDrawCounts,me=F._multiDrawCount,Fn=At?j.get(At).bytesPerElement:1,Us=Ut.get(W).currentProgram.getUniforms();for(let yn=0;yn<me;yn++)Us.setValue(U,"_gl_DrawID",yn),pe.render(It[yn]/Fn,hi[yn])}else if(F.isInstancedMesh)pe.renderInstances(ce,Re,F.count);else if(V.isInstancedBufferGeometry){let It=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,hi=Math.min(V.instanceCount,It);pe.renderInstances(ce,Re,hi)}else pe.render(ce,Re)};function ie(S,N,V){S.transparent===!0&&S.side===se&&S.forceSinglePass===!1?(S.side=Be,S.needsUpdate=!0,To(S,N,V),S.side=Vi,S.needsUpdate=!0,To(S,N,V),S.side=se):To(S,N,V)}this.compile=function(S,N,V=null){V===null&&(V=S),m=Jt.get(V),m.init(N),y.push(m),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),S!==V&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let W=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ht=F.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){let Tt=ht[yt];ie(Tt,V,F),W.add(Tt)}else ie(ht,V,F),W.add(ht)}),y.pop(),m=null,W},this.compileAsync=function(S,N,V=null){let W=this.compile(S,N,V);return new Promise(F=>{function ht(){if(W.forEach(function(yt){Ut.get(yt).currentProgram.isReady()&&W.delete(yt)}),W.size===0){F(S);return}setTimeout(ht,10)}qt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ln=null;function vn(S){ln&&ln(S)}function li(){is.stop()}function yu(){is.start()}let is=new sf;is.setAnimationLoop(vn),typeof self!="undefined"&&is.setContext(self),this.setAnimationLoop=function(S){ln=S,X.setAnimationLoop(S),S===null?is.stop():is.start()},X.addEventListener("sessionstart",li),X.addEventListener("sessionend",yu),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,C),m=Jt.get(S,y.length),m.init(N),y.push(m),Et.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G.setFromProjectionMatrix(Et),gt=this.localClippingEnabled,et=at.init(this.clippingPlanes,gt),p=vt.get(S,_.length),p.init(),_.push(p),X.enabled===!0&&X.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&xc(ht,N,-1/0,v.sortObjects)}xc(S,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(K,Q),kt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,kt&&Ht.addToRenderList(p,S),this.info.render.frame++,et===!0&&at.beginShadows();let V=m.state.shadowsArray;Mt.render(V,S,N),et===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=p.opaque,F=p.transmissive;if(m.setupLights(),N.isArrayCamera){let ht=N.cameras;if(F.length>0)for(let yt=0,Tt=ht.length;yt<Tt;yt++){let At=ht[yt];Mu(W,F,S,At)}kt&&Ht.render(S);for(let yt=0,Tt=ht.length;yt<Tt;yt++){let At=ht[yt];_u(p,S,At,At.viewport)}}else F.length>0&&Mu(W,F,S,N),kt&&Ht.render(S),_u(p,S,N);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(v,S,N),Lt.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],et===!0&&at.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function xc(S,N,V,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){W&&Ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Et);let yt=$.update(S),Tt=S.material;Tt.visible&&p.push(S,yt,Tt,V,Ot.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){let yt=$.update(S),Tt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ot.copy(S.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ot.copy(yt.boundingSphere.center)),Ot.applyMatrix4(S.matrixWorld).applyMatrix4(Et)),Array.isArray(Tt)){let At=yt.groups;for(let Gt=0,Yt=At.length;Gt<Yt;Gt++){let Rt=At[Gt],ce=Tt[Rt.materialIndex];ce&&ce.visible&&p.push(S,yt,ce,V,Ot.z,Rt)}}else Tt.visible&&p.push(S,yt,Tt,V,Ot.z,null)}}let ht=S.children;for(let yt=0,Tt=ht.length;yt<Tt;yt++)xc(ht[yt],N,V,W)}function _u(S,N,V,W){let F=S.opaque,ht=S.transmissive,yt=S.transparent;m.setupLightsView(V),et===!0&&at.setGlobalState(v.clippingPlanes,V),W&&Dt.viewport(I.copy(W)),F.length>0&&So(F,N,V),ht.length>0&&So(ht,N,V),yt.length>0&&So(yt,N,V),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Mu(S,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new Sn(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?ti:Pn,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let ht=m.state.transmissionRenderTarget[W.id],yt=W.viewport||I;ht.setSize(yt.z,yt.w);let Tt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(O),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),kt&&Ht.render(V);let At=v.toneMapping;v.toneMapping=zi;let Gt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),et===!0&&at.setGlobalState(v.clippingPlanes,W),So(S,V,W),P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Rt=0,ce=N.length;Rt<ce;Rt++){let Se=N[Rt],Re=Se.object,mn=Se.geometry,pe=Se.material,It=Se.group;if(pe.side===se&&Re.layers.test(W.layers)){let hi=pe.side;pe.side=Be,pe.needsUpdate=!0,bu(Re,V,W,mn,pe,It),pe.side=hi,pe.needsUpdate=!0,Yt=!0}}Yt===!0&&(P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht))}v.setRenderTarget(Tt),v.setClearColor(O,J),Gt!==void 0&&(W.viewport=Gt),v.toneMapping=At}function So(S,N,V){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ht=S.length;F<ht;F++){let yt=S[F],Tt=yt.object,At=yt.geometry,Gt=W===null?yt.material:W,Yt=yt.group;Tt.layers.test(V.layers)&&bu(Tt,N,V,At,Gt,Yt)}}function bu(S,N,V,W,F,ht){S.onBeforeRender(v,N,V,W,F,ht),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(v,N,V,W,S,ht),F.transparent===!0&&F.side===se&&F.forceSinglePass===!1?(F.side=Be,F.needsUpdate=!0,v.renderBufferDirect(V,N,W,F,S,ht),F.side=Vi,F.needsUpdate=!0,v.renderBufferDirect(V,N,W,F,S,ht),F.side=se):v.renderBufferDirect(V,N,W,F,S,ht),S.onAfterRender(v,N,V,W,F,ht)}function To(S,N,V){N.isScene!==!0&&(N=ee);let W=Ut.get(S),F=m.state.lights,ht=m.state.shadowsArray,yt=F.state.version,Tt=St.getParameters(S,F.state,ht,N,V),At=St.getProgramCacheKey(Tt),Gt=W.programs;W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?k:w).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Gt===void 0&&(S.addEventListener("dispose",Vt),Gt=new Map,W.programs=Gt);let Yt=Gt.get(At);if(Yt!==void 0){if(W.currentProgram===Yt&&W.lightsStateVersion===yt)return Eu(S,Tt),Yt}else Tt.uniforms=St.getUniforms(S),S.onBeforeCompile(Tt,v),Yt=St.acquireProgram(Tt,At),Gt.set(At,Yt),W.uniforms=Tt.uniforms;let Rt=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=at.uniform),Eu(S,Tt),W.needsLights=xp(S),W.lightsStateVersion=yt,W.needsLights&&(Rt.ambientLightColor.value=F.state.ambient,Rt.lightProbe.value=F.state.probe,Rt.directionalLights.value=F.state.directional,Rt.directionalLightShadows.value=F.state.directionalShadow,Rt.spotLights.value=F.state.spot,Rt.spotLightShadows.value=F.state.spotShadow,Rt.rectAreaLights.value=F.state.rectArea,Rt.ltc_1.value=F.state.rectAreaLTC1,Rt.ltc_2.value=F.state.rectAreaLTC2,Rt.pointLights.value=F.state.point,Rt.pointLightShadows.value=F.state.pointShadow,Rt.hemisphereLights.value=F.state.hemi,Rt.directionalShadowMap.value=F.state.directionalShadowMap,Rt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Rt.spotShadowMap.value=F.state.spotShadowMap,Rt.spotLightMatrix.value=F.state.spotLightMatrix,Rt.spotLightMap.value=F.state.spotLightMap,Rt.pointShadowMap.value=F.state.pointShadowMap,Rt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Yt,W.uniformsList=null,Yt}function wu(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=rr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Eu(S,N){let V=Ut.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function mp(S,N,V,W,F){N.isScene!==!0&&(N=ee),P.resetTextureUnits();let ht=N.fog,yt=W.isMeshStandardMaterial?N.environment:null,Tt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:_r,At=(W.isMeshStandardMaterial?k:w).get(W.envMap||yt),Gt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Yt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!V.morphAttributes.position,ce=!!V.morphAttributes.normal,Se=!!V.morphAttributes.color,Re=zi;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Re=v.toneMapping);let mn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pe=mn!==void 0?mn.length:0,It=Ut.get(W),hi=m.state.lights;if(et===!0&&(gt===!0||S!==M)){let Rn=S===M&&W.id===b;at.setState(W,S,Rn)}let me=!1;W.version===It.__version?(It.needsLights&&It.lightsStateVersion!==hi.state.version||It.outputColorSpace!==Tt||F.isBatchedMesh&&It.batching===!1||!F.isBatchedMesh&&It.batching===!0||F.isBatchedMesh&&It.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&It.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&It.instancing===!1||!F.isInstancedMesh&&It.instancing===!0||F.isSkinnedMesh&&It.skinning===!1||!F.isSkinnedMesh&&It.skinning===!0||F.isInstancedMesh&&It.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&It.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&It.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&It.instancingMorph===!1&&F.morphTexture!==null||It.envMap!==At||W.fog===!0&&It.fog!==ht||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==at.numPlanes||It.numIntersection!==at.numIntersection)||It.vertexAlphas!==Gt||It.vertexTangents!==Yt||It.morphTargets!==Rt||It.morphNormals!==ce||It.morphColors!==Se||It.toneMapping!==Re||It.morphTargetsCount!==pe)&&(me=!0):(me=!0,It.__version=W.version);let Fn=It.currentProgram;me===!0&&(Fn=To(W,N,F));let Us=!1,yn=!1,Ir=!1,Ce=Fn.getUniforms(),Yn=It.uniforms;if(Dt.useProgram(Fn.program)&&(Us=!0,yn=!0,Ir=!0),W.id!==b&&(b=W.id,yn=!0),Us||M!==S){Dt.buffers.depth.getReversed()?(dt.copy(S.projectionMatrix),o0(dt),a0(dt),Ce.setValue(U,"projectionMatrix",dt)):Ce.setValue(U,"projectionMatrix",S.projectionMatrix),Ce.setValue(U,"viewMatrix",S.matrixWorldInverse);let Pi=Ce.map.cameraPosition;Pi!==void 0&&Pi.setValue(U,Ft.setFromMatrixPosition(S.matrixWorld)),Xt.logarithmicDepthBuffer&&Ce.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ce.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,yn=!0,Ir=!0)}if(F.isSkinnedMesh){Ce.setOptional(U,F,"bindMatrix"),Ce.setOptional(U,F,"bindMatrixInverse");let Rn=F.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ce.setValue(U,"boneTexture",Rn.boneTexture,P))}F.isBatchedMesh&&(Ce.setOptional(U,F,"batchingTexture"),Ce.setValue(U,"batchingTexture",F._matricesTexture,P),Ce.setOptional(U,F,"batchingIdTexture"),Ce.setValue(U,"batchingIdTexture",F._indirectTexture,P),Ce.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&Ce.setValue(U,"batchingColorTexture",F._colorsTexture,P));let Lr=V.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&zt.update(F,V,Fn),(yn||It.receiveShadow!==F.receiveShadow)&&(It.receiveShadow=F.receiveShadow,Ce.setValue(U,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Yn.envMap.value=At,Yn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Yn.envMapIntensity.value=N.environmentIntensity),yn&&(Ce.setValue(U,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&gp(Yn,Ir),ht&&W.fog===!0&&ft.refreshFogUniforms(Yn,ht),ft.refreshMaterialUniforms(Yn,W,z,nt,m.state.transmissionRenderTarget[S.id]),rr.upload(U,wu(It),Yn,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(rr.upload(U,wu(It),Yn,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ce.setValue(U,"center",F.center),Ce.setValue(U,"modelViewMatrix",F.modelViewMatrix),Ce.setValue(U,"normalMatrix",F.normalMatrix),Ce.setValue(U,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Rn=W.uniformsGroups;for(let Pi=0,Ii=Rn.length;Pi<Ii;Pi++){let Su=Rn[Pi];D.update(Su,Fn),D.bind(Su,Fn)}}return Fn}function gp(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function xp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,N,V){Ut.get(S.texture).__webglTexture=N,Ut.get(S.depthTexture).__webglTexture=V;let W=Ut.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let V=Ut.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){C=S,E=N,A=V;let W=!0,F=null,ht=!1,yt=!1;if(S){let At=Ut.get(S);if(At.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(U.FRAMEBUFFER,null),W=!1;else if(At.__webglFramebuffer===void 0)P.setupRenderTarget(S);else if(At.__hasExternalTextures)P.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Rt=S.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&Ut.has(Rt)&&(S.width!==Rt.image.width||S.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(S)}}let Gt=S.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(yt=!0);let Yt=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Yt[N])?F=Yt[N][V]:F=Yt[N],ht=!0):S.samples>0&&P.useMultisampledRTT(S)===!1?F=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Yt)?F=Yt[V]:F=Yt,I.copy(S.viewport),H.copy(S.scissor),B=S.scissorTest}else I.copy(lt).multiplyScalar(z).floor(),H.copy(wt).multiplyScalar(z).floor(),B=Ct;if(Dt.bindFramebuffer(U.FRAMEBUFFER,F)&&W&&Dt.drawBuffers(S,F),Dt.viewport(I),Dt.scissor(H),Dt.setScissorTest(B),ht){let At=Ut.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,At.__webglTexture,V)}else if(yt){let At=Ut.get(S.texture),Gt=N||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.__webglTexture,V||0,Gt)}b=-1},this.readRenderTargetPixels=function(S,N,V,W,F,ht,yt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){Dt.bindFramebuffer(U.FRAMEBUFFER,Tt);try{let At=S.texture,Gt=At.format,Yt=At.type;if(!Xt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&V>=0&&V<=S.height-F&&U.readPixels(N,V,W,F,ot.convert(Gt),ot.convert(Yt),ht)}finally{let At=C!==null?Ut.get(C).__webglFramebuffer:null;Dt.bindFramebuffer(U.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,W,F,ht,yt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){let At=S.texture,Gt=At.format,Yt=At.type;if(!Xt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-W&&V>=0&&V<=S.height-F){Dt.bindFramebuffer(U.FRAMEBUFFER,Tt);let Rt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(N,V,W,F,ot.convert(Gt),ot.convert(Yt),0);let ce=C!==null?Ut.get(C).__webglFramebuffer:null;Dt.bindFramebuffer(U.FRAMEBUFFER,ce);let Se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await r0(U,Se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.deleteBuffer(Rt),U.deleteSync(Se),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,V=0){S.isTexture!==!0&&(Wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let W=Math.pow(2,-V),F=Math.floor(S.image.width*W),ht=Math.floor(S.image.height*W),yt=N!==null?N.x:0,Tt=N!==null?N.y:0;P.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,yt,Tt,F,ht),Dt.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,W=null,F=0){S.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],N=arguments[2],F=arguments[3]||0,V=null);let ht,yt,Tt,At,Gt,Yt,Rt,ce,Se,Re=S.isCompressedTexture?S.mipmaps[F]:S.image;V!==null?(ht=V.max.x-V.min.x,yt=V.max.y-V.min.y,Tt=V.isBox3?V.max.z-V.min.z:1,At=V.min.x,Gt=V.min.y,Yt=V.isBox3?V.min.z:0):(ht=Re.width,yt=Re.height,Tt=Re.depth||1,At=0,Gt=0,Yt=0),W!==null?(Rt=W.x,ce=W.y,Se=W.z):(Rt=0,ce=0,Se=0);let mn=ot.convert(N.format),pe=ot.convert(N.type),It;N.isData3DTexture?(P.setTexture3D(N,0),It=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),It=U.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),It=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let hi=U.getParameter(U.UNPACK_ROW_LENGTH),me=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Fn=U.getParameter(U.UNPACK_SKIP_PIXELS),Us=U.getParameter(U.UNPACK_SKIP_ROWS),yn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,At),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Yt);let Ir=S.isDataArrayTexture||S.isData3DTexture,Ce=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Yn=Ut.get(S),Lr=Ut.get(N),Rn=Ut.get(Yn.__renderTarget),Pi=Ut.get(Lr.__renderTarget);Dt.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Ii=0;Ii<Tt;Ii++)Ir&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(S).__webglTexture,F,Yt+Ii),S.isDepthTexture?(Ce&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,F,Se+Ii),U.blitFramebuffer(At,Gt,ht,yt,Rt,ce,ht,yt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ce?U.copyTexSubImage3D(It,F,Rt,ce,Se+Ii,At,Gt,ht,yt):U.copyTexSubImage2D(It,F,Rt,ce,Se+Ii,At,Gt,ht,yt);Dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ce?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(It,F,Rt,ce,Se,ht,yt,Tt,mn,pe,Re.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(It,F,Rt,ce,Se,ht,yt,Tt,mn,Re.data):U.texSubImage3D(It,F,Rt,ce,Se,ht,yt,Tt,mn,pe,Re):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,Rt,ce,ht,yt,mn,pe,Re.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,Rt,ce,Re.width,Re.height,mn,Re.data):U.texSubImage2D(U.TEXTURE_2D,F,Rt,ce,ht,yt,mn,pe,Re);U.pixelStorei(U.UNPACK_ROW_LENGTH,hi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Us),U.pixelStorei(U.UNPACK_SKIP_IMAGES,yn),F===0&&N.generateMipmaps&&U.generateMipmap(It),Dt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,V=null,W=null,F=0){return S.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,S=arguments[2],N=arguments[3],F=arguments[4]||0),Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,V,W,F)},this.initRenderTarget=function(S){Ut.get(S).__webglFramebuffer===void 0&&P.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?P.setTextureCube(S,0):S.isData3DTexture?P.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?P.setTexture2DArray(S,0):P.setTexture2D(S,0),Dt.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,Dt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var fr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new tt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gn=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fe,this.environmentIntensity=1,this.environmentRotation=new Fe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},pr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new T,Xi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},no=class extends Vn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,Hr=new T,Js=new T,Ks=new T,Qs=new rt,Br=new rt,lf=new Nt,$o=new T,kr=new T,Zo=new T,Ed=new rt,$c=new rt,Sd=new rt,ba=class extends je{constructor(t=new no){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Wt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pr(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Xi(n,3,0,!1)),Zs.setAttribute("uv",new Xi(n,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),lf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Jo($o.set(-.5,-.5,0),Ks,o,Js,s,r),Jo(kr.set(.5,-.5,0),Ks,o,Js,s,r),Jo(Zo.set(.5,.5,0),Ks,o,Js,s,r),Ed.set(0,0),$c.set(1,0),Sd.set(1,1);let a=t.ray.intersectTriangle($o,kr,Zo,!1,Hr);if(a===null&&(Jo(kr.set(-.5,.5,0),Ks,o,Js,s,r),$c.set(0,1),a=t.ray.intersectTriangle($o,Zo,kr,!1,Hr),a===null))return;let c=t.ray.origin.distanceTo(Hr);c<t.near||c>t.far||e.push({distance:c,point:Hr.clone(),uv:ki.getInterpolation(Hr,$o,kr,Zo,Ed,$c,Sd,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Jo(i,t,e,n,s,r){Qs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*Qs.x-s*Qs.y,Br.y=s*Qs.x+r*Qs.y):Br.copy(Qs),i.copy(t),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(lf)}var io=class extends fn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=dn,h=dn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var so=class extends re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new Nt,Td=new Nt,Ko=[],Ad=new zn,ty=new Nt,Or=new Y,zr=new Mi,en=class extends Y{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new so(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ty)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Ad.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),zr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Td.multiplyMatrices(n,js),Or.matrixWorld=Td,Or.raycast(t,Ko);for(let o=0,a=Ko.length;o<a;o++){let c=Ko[o];c.instanceId=r,c.object=this,e.push(c)}Ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new so(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(s*this.count),s,this.count,Ch,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ro=class extends Vn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wa=new T,Ea=new T,Rd=new Nt,Vr=new ur,Qo=new Mi,Zc=new T,Cd=new T,Sa=class extends je{constructor(t=new Wt,e=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wa.fromBufferAttribute(e,s-1),Ea.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Ea);t.setAttribute("lineDistance",new Pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Rd.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=l){let m=h.getX(x),_=h.getX(x+1),y=jo(this,t,Vr,c,m,_);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(f),m=jo(this,t,Vr,c,x,p);m&&e.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=l){let m=jo(this,t,Vr,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=jo(this,t,Vr,c,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(wa.fromBufferAttribute(o,s),Ea.fromBufferAttribute(o,r),e.distanceSqToSegment(wa,Ea,Zc,Cd)>n)return;Zc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zc);if(!(c<t.near||c>t.far))return{distance:c,point:Cd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Qn=class extends Vn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pd=new Nt,nh=new ur,ta=new Mi,ea=new T,jn=class extends je{constructor(t=new Wt,e=new Qn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Pd.copy(s).invert(),nh.copy(t.ray).applyMatrix4(Pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let p=l.getX(g);ea.fromBufferAttribute(u,p),Id(ea,p,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)ea.fromBufferAttribute(u,g),Id(ea,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Id(i,t,e,n,s,r,o){let a=nh.distanceSqToPoint(i);if(a<e){let c=new T;nh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var oo=class extends fn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=dn,this.minFilter=dn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ge=class extends fn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new rt:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new T,s=[],r=[],o=[],a=new T,c=new Nt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ao=class extends In{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ih=class extends ao{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var na=new T,Jc=new Nh,Kc=new Nh,Qc=new Nh,ms=class extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),l=na);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Jc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,p),Kc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,p),Qc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Kc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Qc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Jc.calc(c),Kc.calc(c),Qc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ld(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ey(i,t){let e=1-i;return e*e*t}function ny(i,t){return 2*(1-i)*i*t}function iy(i,t){return i*i*t}function Yr(i,t,e,n){return ey(i,t)+ny(i,e)+iy(i,n)}function sy(i,t){let e=1-i;return e*e*e*t}function ry(i,t){let e=1-i;return 3*e*e*i*t}function oy(i,t){return 3*(1-i)*i*i*t}function ay(i,t){return i*i*i*t}function $r(i,t,e,n,s){return sy(i,t)+ry(i,e)+oy(i,n)+ay(i,s)}var Ta=class extends In{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends In{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y),$r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends In{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sh=class extends In{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends In{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends In{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ld(a,c.x,l.x,h.x,u.x),Ld(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},rh=Object.freeze({__proto__:null,ArcCurve:ih,CatmullRomCurve3:ms,CubicBezierCurve:Ta,CubicBezierCurve3:co,EllipseCurve:ao,LineCurve:Aa,LineCurve3:sh,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Pa}),oh=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rh[s.type]().fromJSON(s))}return this}},lo=class extends oh{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Aa(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ra(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ta(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ao(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ah=class i extends Wt{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new T,d=new rt,f=new T,g=new T,x=new T,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*s,v=Math.sin(y),R=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*R,o.push(u.x,u.y,u.z),d.x=_/e,d.y=E/(t.length-1),a.push(d.x,d.y);let A=c[3*E+0]*v,C=c[3*E+1],b=c[3*E+0]*R;l.push(A,C,b)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,R=v,E=v+t.length,A=v+t.length+1,C=v+1;r.push(R,E,C),r.push(A,C,E)}this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("uv",new Pt(a,2)),this.setAttribute("normal",new Pt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},mr=class i extends ah{constructor(t=1,e=1,n=4,s=8){let r=new lo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},gr=class i extends Wt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new T,h=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xe=class i extends Wt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],p=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(f,2));function _(){let v=new T,R=new T,E=0,A=(e-t)/n;for(let C=0;C<=r;C++){let b=[],M=C/r,I=M*(e-t)+t;for(let H=0;H<=s;H++){let B=H/s,O=B*c+a,J=Math.sin(O),q=Math.cos(O);R.x=I*J,R.y=-M*n+p,R.z=I*q,u.push(R.x,R.y,R.z),v.set(J,A,q).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-M),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=x[b][C],I=x[b+1][C],H=x[b+1][C+1],B=x[b][C+1];(t>0||b!==0)&&(h.push(M,I,B),E+=3),(e>0||b!==r-1)&&(h.push(I,H,B),E+=3)}l.addGroup(m,E,0),m+=E}function y(v){let R=g,E=new rt,A=new T,C=0,b=v===!0?t:e,M=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;let I=g;for(let H=0;H<=s;H++){let O=H/s*c+a,J=Math.cos(O),q=Math.sin(O);A.x=b*q,A.y=p*M,A.z=b*J,u.push(A.x,A.y,A.z),d.push(0,M,0),E.x=J*.5+.5,E.y=q*.5*M+.5,f.push(E.x,E.y),g++}for(let H=0;H<s;H++){let B=R+H,O=I+H;v===!0?h.push(O,O+1,B):h.push(O+1,O,B),C+=3}l.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class i extends xe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ia=class i extends Wt{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new T,v=new T,R=new T;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],v),f(e[E+2],R),c(y,v,R,_)}function c(_,y,v,R){let E=R+1,A=[];for(let C=0;C<=E;C++){A[C]=[];let b=_.clone().lerp(v,C/E),M=y.clone().lerp(v,C/E),I=E-C;for(let H=0;H<=I;H++)H===0&&C===E?A[C][H]=b:A[C][H]=b.clone().lerp(M,H/I)}for(let C=0;C<E;C++)for(let b=0;b<2*(E-C)-1;b++){let M=Math.floor(b/2);b%2===0?(d(A[C][M+1]),d(A[C+1][M]),d(A[C][M])):(d(A[C][M+1]),d(A[C+1][M+1]),d(A[C+1][M]))}}function l(_){let y=new T;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new T;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=p(_)/2/Math.PI+.5,R=m(_)/Math.PI+.5;o.push(v,1-R)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],R=o[_+4],E=Math.max(y,v,R),A=Math.min(y,v,R);E>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new T,y=new T,v=new T,R=new T,E=new rt,A=new rt,C=new rt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),R.copy(_).add(y).add(v).divideScalar(3);let I=p(R);x(E,M+0,_,I),x(A,M+2,y,I),x(C,M+4,v,I)}}function x(_,y,v,R){R<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=R/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},La=class i extends Ia{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gs=class extends lo{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new lo().fromJSON(s))}return this}},cy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=fy(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return ho(r,o,e,a,c,f,0),o}};function hf(i,t,e,n,s){let r,o;if(s===Ey(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Dd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Dd(r,i[r],i[r+1],o);return o&&Ga(o,o.next)&&(fo(o),o=o.next),o}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ga(e,e.next)||Ne(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ho(i,t,e,n,s,r,o){if(!i)return;!o&&r&&vy(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?hy(i,n,s,r):ly(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),fo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=uy(xs(i),t,e),ho(i,t,e,n,s,r,2)):o===2&&dy(i,t,e,n,s,r):ho(xs(i),t,e,n,s,r,1);break}}}function ly(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&er(s,a,r,c,o,l,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,m=ch(f,g,t,e,n),_=ch(x,p,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&er(a,h,c,u,l,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&er(a,h,c,u,l,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&er(a,h,c,u,l,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&er(a,h,c,u,l,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function uy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ga(s,r)&&uf(s,n,n.next,r)&&uo(s,r)&&uo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),fo(n),fo(n.next),n=i=r),n=n.next}while(n!==i);return xs(n)}function dy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&My(o,a)){let c=df(o,a);o=xs(o,o.next),c=xs(c,c.next),ho(o,t,e,n,s,r,0),ho(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function fy(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=hf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(_y(l));for(s.sort(py),r=0;r<s.length;r++)e=my(s[r],e);return e}function py(i,t){return i.x-t.x}function my(i,t){let e=gy(i,t);if(!e)return t;let n=df(e,i);return xs(n,n.next),xs(e,e.next)}function gy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&er(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),uo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&xy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function xy(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function vy(i,t,e,n){let s=i;do s.z===0&&(s.z=ch(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yy(s)}function yy(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function ch(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _y(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function er(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function My(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!by(i,t)&&(uo(i,t)&&uo(t,i)&&wy(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Ga(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ga(i,t){return i.x===t.x&&i.y===t.y}function uf(i,t,e,n){let s=sa(Ne(i,t,e)),r=sa(Ne(i,t,n)),o=sa(Ne(e,n,i)),a=sa(Ne(e,n,t));return!!(s!==r&&o!==a||s===0&&ia(i,e,t)||r===0&&ia(i,n,t)||o===0&&ia(e,i,n)||a===0&&ia(e,t,n))}function ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sa(i){return i>0?1:i<0?-1:0}function by(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function uo(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function wy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function df(i,t){let e=new lh(i.i,i.x,i.y),n=new lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Dd(i,t,e,n){let s=new lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ey(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Zr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ud(t),Nd(n,t);let o=t.length;e.forEach(Ud);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Nd(n,e[c]);let a=cy.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ud(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vs=class i extends Ia{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Da=class i extends Wt{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new T,g=new rt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let _=m+p,y=_,v=_+n+1,R=_+n+2,E=_+1;a.push(y,v,E),a.push(v,R,E)}}this.setIndex(a),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xr=class i extends Wt{constructor(t=new gs([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Zr.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Zr.isClockWise(_)===!0&&(g[p]=_.reverse())}let x=Zr.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];f=f.concat(_)}for(let p=0,m=f.length;p<m;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){let _=x[p],y=_[0]+u,v=_[1]+u,R=_[2]+u;n.push(y,v,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Sy(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Sy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var gn=class i extends Wt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new T,d=new T,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let E=R/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(E+v,1-y),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],v=h[m][_],R=h[m+1][_],E=h[m+1][_+1];(m!==0||o>0)&&f.push(y,v,E),(m!==n-1||c<Math.PI)&&f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ua=class i extends Wt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new T,u=new T,d=new T;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(x,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Yi=class i extends Wt{constructor(t=new Ca(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,c=new T,l=new rt,h=new T,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(f,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),_(),m()}function p(y){h=t.getPointAt(y/e,h);let v=o.normals[y],R=o.binormals[y];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,C=Math.sin(A),b=-Math.cos(A);c.x=b*v.x+C*R.x,c.y=b*v.y+C*R.y,c.z=b*v.z+C*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let R=(s+1)*(y-1)+(v-1),E=(s+1)*y+(v-1),A=(s+1)*y+v,C=(s+1)*(y-1)+v;g.push(R,E,C),g.push(E,A,C)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)l.x=y/e,l.y=v/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vr=class extends De{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},_t=class extends Vn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ln=class extends _t{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $i=class extends Vn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ra(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ty(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hh=class extends yr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:r=t,a=2*e-n;break;case Iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pu:o=t,c=2*n-e;break;case Iu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*x+.5*g,v=f*p-f*x;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+_*o[l+R]+y*o[c+R]+v*o[u+R];return r}},uh=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},dh=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case kl:e=this.InterpolantFactoryMethodLinear;break;case yc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ty(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=kl;var ys=class extends Wn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ua;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends Wn{};fh.prototype.ValueTypeName="color";var ph=class extends Wn{};ph.prototype.ValueTypeName="number";var mh=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ge.slerpFlat(r,0,o,l-a,o,l,c);return r}},Na=class extends Wn{InterpolantFactoryMethodLinear(t){return new mh(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Wn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ua;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends Wn{};gh.prototype.ValueTypeName="vector";var xh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Ay=new xh,vh=class{constructor(t){this.manager=t!==void 0?t:Ay,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zi=class extends po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jc=new Nt,Fd=new T,Hd=new T,Fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fd),Hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hd),e.updateMatrixWorld(),jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bd=new Nt,Gr=new T,tl=new T,yh=class extends Fa{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),tl.copy(n.position),tl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(tl),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bd)}},bi=class extends po{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_h=class extends Fa{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fh="\\[\\]\\.:\\/",Ry=new RegExp("["+Fh+"]","g"),Hh="[^"+Fh+"]",Cy="[^"+Fh.replace("\\.","")+"]",Py=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Iy=/(WCOD+)?/.source.replace("WCOD",Cy),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Uy=new RegExp("^"+Py+Iy+Ly+Dy+"$"),Ny=["material","materials","bones","map"],Mh=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ry,"")}static parseTrackName(t){let e=Uy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ny.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Mh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var kd=new Nt,Ha=class{constructor(t,e,n=0,s=1/0){this.ray=new ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(t,e=!0,n=[]){return bh(t,this,n,e),n.sort(Od),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bh(t[s],this,n,e);return n.sort(Od),n}};function Od(i,t){return i.distance-t.distance}function bh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bh(r[o],t,e,!0)}}var zd=new rt,Ba=class{constructor(t=new rt(1/0,1/0),e=new rt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zd.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zd).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wh}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wh);function an(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Wt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ff(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=ff(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ff(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new re(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var mo=class i extends Y{constructor(){let t=i.SkyShader,e=new De({name:t.name,uniforms:Ms.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Be,depthWrite:!1});super(new ue(1,1,1),e),this.isSky=!0}};mo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new T},up:{value:new T(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var go=class i extends Y{constructor(){super(i.Geometry,new on({opacity:0,transparent:!0})),this.isLensflare=!0,this.type="Lensflare",this.frustumCulled=!1,this.renderOrder=1/0;let t=new T,e=new T,n=new oo(16,16),s=new oo(16,16),r=Pn,o=i.Geometry,a=new vr({uniforms:{scale:{value:null},screenPosition:{value:null}},vertexShader:`

				precision highp float;

				uniform vec3 screenPosition;
				uniform vec2 scale;

				attribute vec3 position;

				void main() {

					gl_Position = vec4( position.xy * scale + screenPosition.xy, screenPosition.z, 1.0 );

				}`,fragmentShader:`

				precision highp float;

				void main() {

					gl_FragColor = vec4( 1.0, 0.0, 1.0, 1.0 );

				}`,depthTest:!0,depthWrite:!1,transparent:!1}),c=new vr({uniforms:{map:{value:n},scale:{value:null},screenPosition:{value:null}},vertexShader:`

				precision highp float;

				uniform vec3 screenPosition;
				uniform vec2 scale;

				attribute vec3 position;
				attribute vec2 uv;

				varying vec2 vUV;

				void main() {

					vUV = uv;

					gl_Position = vec4( position.xy * scale + screenPosition.xy, screenPosition.z, 1.0 );

				}`,fragmentShader:`

				precision highp float;

				uniform sampler2D map;

				varying vec2 vUV;

				void main() {

					gl_FragColor = texture2D( map, vUV );

				}`,depthTest:!1,depthWrite:!1,transparent:!1}),l=new Y(o,a),h=[],u=ei.Shader,d=new vr({name:u.name,uniforms:{map:{value:null},occlusionMap:{value:s},color:{value:new tt(16777215)},scale:{value:new rt},screenPosition:{value:new T}},vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Kn,transparent:!0,depthWrite:!1}),f=new Y(o,d);this.addElement=function(_){h.push(_)};let g=new rt,x=new rt,p=new Ba,m=new jt;this.onBeforeRender=function(_,y,v){_.getCurrentViewport(m);let R=_.getRenderTarget(),E=R!==null?R.texture.type:Pn;r!==E&&(n.dispose(),s.dispose(),n.type=s.type=E,r=E);let A=m.w/m.z,C=m.z/2,b=m.w/2,M=16/m.w;if(g.set(M*A,M),p.min.set(m.x,m.y),p.max.set(m.x+(m.z-16),m.y+(m.w-16)),e.setFromMatrixPosition(this.matrixWorld),e.applyMatrix4(v.matrixWorldInverse),!(e.z>0)&&(t.copy(e).applyMatrix4(v.projectionMatrix),x.x=m.x+t.x*C+C-8,x.y=m.y+t.y*b+b-8,p.containsPoint(x))){_.copyFramebufferToTexture(n,x);let I=a.uniforms;I.scale.value=g,I.screenPosition.value=t,_.renderBufferDirect(v,null,o,a,l,null),_.copyFramebufferToTexture(s,x),I=c.uniforms,I.scale.value=g,I.screenPosition.value=t,_.renderBufferDirect(v,null,o,c,l,null);let H=-t.x*2,B=-t.y*2;for(let O=0,J=h.length;O<J;O++){let q=h[O],nt=d.uniforms;nt.color.value.copy(q.color),nt.map.value=q.texture,nt.screenPosition.value.x=t.x+H*q.distance,nt.screenPosition.value.y=t.y+B*q.distance,M=q.size/m.w;let z=m.w/m.z;nt.scale.value.set(M*z,M),d.uniformsNeedUpdate=!0,_.renderBufferDirect(v,null,o,d,f,null)}}},this.dispose=function(){a.dispose(),c.dispose(),d.dispose(),n.dispose(),s.dispose();for(let _=0,y=h.length;_<y;_++)h[_].texture.dispose()}}},ei=class{constructor(t,e=1,n=0,s=new tt(16777215)){this.texture=t,this.size=e,this.distance=n,this.color=s}};ei.Shader={name:"LensflareElementShader",uniforms:{map:{value:null},occlusionMap:{value:null},color:{value:null},scale:{value:null},screenPosition:{value:null}},vertexShader:`

		precision highp float;

		uniform vec3 screenPosition;
		uniform vec2 scale;

		uniform sampler2D occlusionMap;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUV;
		varying float vVisibility;

		void main() {

			vUV = uv;

			vec2 pos = position.xy;

			vec4 visibility = texture2D( occlusionMap, vec2( 0.1, 0.1 ) );
			visibility += texture2D( occlusionMap, vec2( 0.5, 0.1 ) );
			visibility += texture2D( occlusionMap, vec2( 0.9, 0.1 ) );
			visibility += texture2D( occlusionMap, vec2( 0.9, 0.5 ) );
			visibility += texture2D( occlusionMap, vec2( 0.9, 0.9 ) );
			visibility += texture2D( occlusionMap, vec2( 0.5, 0.9 ) );
			visibility += texture2D( occlusionMap, vec2( 0.1, 0.9 ) );
			visibility += texture2D( occlusionMap, vec2( 0.1, 0.5 ) );
			visibility += texture2D( occlusionMap, vec2( 0.5, 0.5 ) );

			vVisibility =        visibility.r / 9.0;
			vVisibility *= 1.0 - visibility.g / 9.0;
			vVisibility *=       visibility.b / 9.0;

			gl_Position = vec4( ( pos * scale + screenPosition.xy ).xy, screenPosition.z, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D map;
		uniform vec3 color;

		varying vec2 vUV;
		varying float vVisibility;

		void main() {

			vec4 texture = texture2D( map, vUV );
			texture.a *= vVisibility;
			gl_FragColor = texture;
			gl_FragColor.rgb *= color;

		}`};go.Geometry=function(){let i=new Wt,t=new Float32Array([-1,-1,0,0,0,1,-1,0,1,0,1,1,0,1,1,-1,1,0,0,1]),e=new pr(t,5);return i.setIndex([0,1,2,0,2,3]),i.setAttribute("position",new Xi(e,3,0,!1)),i.setAttribute("uv",new Xi(e,2,3,!1)),i}();function Wa(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bs(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Si(i=256,t=1,e=5,n=4){let s=Wa(t),r=bs(i,i),o=r.getContext("2d"),a=o.createImageData(i,i),c=new Float32Array(i*i),l=1,h=0;for(let u=0;u<e;u++){let d=n<<u,f=new Float32Array(d*d);for(let g=0;g<f.length;g++)f[g]=s();for(let g=0;g<i;g++){let x=g/i*d,p=Math.floor(x),m=x-p,_=m*m*(3-2*m);for(let y=0;y<i;y++){let v=y/i*d,R=Math.floor(v),E=v-R,A=E*E*(3-2*E),C=f[p%d*d+R%d],b=f[p%d*d+(R+1)%d],M=f[(p+1)%d*d+R%d],I=f[(p+1)%d*d+(R+1)%d];c[g*i+y]+=l*(C+(b-C)*A+(M-C)*_+(C-b-M+I)*A*_)}}h+=l,l*=.5}for(let u=0;u<c.length;u++){let d=Math.round(c[u]/h*255);a.data[u*4]=a.data[u*4+1]=a.data[u*4+2]=d,a.data[u*4+3]=255}return o.putImageData(a,0,0),r}function ws(i,t=2,e=!0){let n=i.width,s=i.height,r=i.getContext("2d").getImageData(0,0,n,s).data,o=bs(n,s),a=o.getContext("2d"),c=a.createImageData(n,s),l=(u,d)=>(e?(u=(u+n)%n,d=(d+s)%s):(u=Math.min(n-1,Math.max(0,u)),d=Math.min(s-1,Math.max(0,d))),r[(d*n+u)*4]/255);for(let u=0;u<s;u++)for(let d=0;d<n;d++){let f=(l(d+1,u)-l(d-1,u))*t,g=(l(d,u+1)-l(d,u-1))*t,x=Math.hypot(f,g,1),p=(u*n+d)*4;c.data[p]=(-f/x*.5+.5)*255,c.data[p+1]=(g/x*.5+.5)*255,c.data[p+2]=(1/x*.5+.5)*255,c.data[p+3]=255}a.putImageData(c,0,0);let h=new Ge(o);return h.wrapS=h.wrapT=e?On:xi,h}function mf(i=7){let e=Si(512,i,6,8),n=e.getContext("2d"),s=Wa(i+3);for(let l=0;l<5e3;l++){let h=s()*512,u=s()*512,d=2+s()*6,f=Math.round(90+s()*165);n.strokeStyle=`rgba(${f},${f},${f},0.35)`,n.lineWidth=1,n.beginPath(),n.moveTo(h,u),n.lineTo(h+(s()-.5)*2,u-d),n.stroke()}for(let l=0;l<260;l++){let h=s()*512,u=s()*512,d=1+s()*3,f=Math.round(60+s()*150);n.fillStyle=`rgba(${f},${f},${f},0.6)`,n.beginPath(),n.ellipse(h,u,d,d*.7,s()*3,0,Math.PI*2),n.fill()}let r=bs(512,512);r.getContext("2d").drawImage(e,0,0);let o=n.getImageData(0,0,512,512);for(let l=0;l<o.data.length;l+=4){let h=150+o.data[l]*.42;o.data[l]=o.data[l+1]=o.data[l+2]=h}n.putImageData(o,0,0);let a=new Ge(e);a.colorSpace=Le,a.wrapS=a.wrapT=On,a.anisotropy=8;let c=ws(r,3.5);return{map:a,normal:c}}function pf(i,t,e,n,s,r,o,a){let l=e,h=n;for(let u=0;u<10;u++){let d=(u+1)/10,f=e+r*s*d,g=n+o*s*d*d;i.strokeStyle="rgba(60,45,30,0.9)",i.lineWidth=Math.max(.6,2.4*(1-d)),i.beginPath(),i.moveTo(l,h),i.lineTo(f,g),i.stroke();let x=7;for(let p=0;p<x;p++){let m=a[Math.floor(t()*a.length)];i.strokeStyle=m,i.lineWidth=1.1;let _=(t()-.5)*2.6+(o>0?.6:0),y=4+t()*9*(1-d*.4),v=l+(f-l)*t(),R=h+(g-h)*t();i.beginPath(),i.moveTo(v,R),i.lineTo(v+Math.cos(_)*y*r,R+Math.sin(_)*y),i.stroke()}l=f,h=g}}function gf(i=3,t=!1){let s=bs(256,512),r=s.getContext("2d"),o=Wa(i);r.fillStyle="#4a3624",r.fillRect(256/2-5,512*.1,10,512*.9);let a=t?["#16261c","#1f3324","#2a4030","#dfe8ee","#f2f6f8"]:["#0f2214","#152b19","#1b3420","#243f27","#2f4b2e","#121f12"],c=30;for(let h=0;h<c;h++){let u=h/c,d=512*(.92-u*.86),f=256*.48*Math.pow(1-u,.9)*(.75+o()*.35)+6;for(let g of[-1,1])pf(r,o,256/2,d+(o()-.5)*6,f,g,.25+o()*.2,a);o()<.6&&pf(r,o,256/2+(o()-.5)*10,d,f*.4,o()<.5?-1:1,.6,a)}r.strokeStyle=a[2],r.lineWidth=2,r.beginPath(),r.moveTo(256/2,512*.06),r.lineTo(256/2,512*.14),r.stroke();let l=new Ge(s);return l.colorSpace=Le,l.anisotropy=4,l}function xf(i=5){let n=bs(512,512),s=n.getContext("2d"),r=Wa(i);s.strokeStyle="#4a3828",s.lineCap="round";let o=(l,h,u,d,f,g)=>{let x=l+Math.cos(u)*d,p=h+Math.sin(u)*d;s.lineWidth=f,s.beginPath(),s.moveTo(l,h),s.lineTo(x,p),s.stroke(),g>0&&(o(x,p,u-.35-r()*.3,d*.72,f*.65,g-1),o(x,p,u+.35+r()*.3,d*.72,f*.65,g-1))};o(512/2,512,-Math.PI/2,512*.3,18,4);let a=[];for(let l=0;l<9;l++){let h=r()*Math.PI*2,u=Math.sqrt(r())*.6;a.push([512/2+Math.cos(h)*u*512*.32,512*.38+Math.sin(h)*u*512*.26,512*(.12+r()*.1)])}a.sort((l,h)=>h[1]-l[1]);for(let[l,h,u]of a)for(let d=0;d<1500;d++){let f=r()*Math.PI*2,g=Math.pow(r(),.6),x=l+Math.cos(f)*g*u*1.15,p=h+Math.sin(f)*g*u*.9,m=-Math.cos(f)*.4-Math.sin(f)*.6,_=.35+.65*Math.max(0,m)*g+(r()-.5)*.25,y=Math.max(.07,Math.min(.48,.1+_*.36));s.fillStyle=`hsl(${78+r()*30}, ${28+r()*22}%, ${y*100}%)`,s.beginPath(),s.ellipse(x,p,1.4+r()*2.4,.9+r()*1.4,r()*3,0,Math.PI*2),s.fill()}let c=new Ge(n);return c.colorSpace=Le,c.anisotropy=4,c}function Bh(i,t,e=3,n=1){let s=[],r=[],o=[],a=[];for(let l=0;l<e;l++){let h=l/e*Math.PI,u=Math.cos(h),d=Math.sin(h),f=s.length/3,g=4;for(let x=0;x<=g;x++){let p=x/g,m=1+(n-1)*Math.pow(p,1.15);for(let _=0;_<=1;_++){let y=(_*2-1)*m,v=y*i/2*u,R=y*i/2*d,E=p*t;s.push(v,E,R),r.push(.5+y*.5,p);let A=new T(v,(p-.35)*i*.6,R).normalize();o.push(A.x,A.y,A.z)}}for(let x=0;x<g;x++){let p=f+x*2;a.push(p,p+1,p+2,p+1,p+3,p+2)}}let c=new Wt;return c.setAttribute("position",new Pt(s,3)),c.setAttribute("uv",new Pt(r,2)),c.setAttribute("normal",new Pt(o,3)),c.setIndex(a),c}function Xa(i){let e=bs(128,128),n=e.getContext("2d"),s=n.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i==="core"?(s.addColorStop(0,"rgba(255,255,245,1)"),s.addColorStop(.15,"rgba(255,240,200,0.8)"),s.addColorStop(.5,"rgba(255,200,140,0.12)"),s.addColorStop(1,"rgba(255,180,120,0)")):i==="ring"?(s.addColorStop(0,"rgba(120,200,255,0)"),s.addColorStop(.7,"rgba(140,210,255,0.0)"),s.addColorStop(.85,"rgba(160,220,255,0.35)"),s.addColorStop(1,"rgba(160,220,255,0)")):(s.addColorStop(0,"rgba(255,230,190,0.35)"),s.addColorStop(.6,"rgba(255,200,160,0.15)"),s.addColorStop(1,"rgba(255,200,160,0)")),n.fillStyle=s,n.fillRect(0,0,128,128),new Ge(e)}function vf(i=1){let n=bs(512,256),s=n.getContext("2d");if(s.fillStyle="#808080",s.fillRect(0,0,512,256),i<=0){let o=Si(128,9,3,8);return s.globalAlpha=.25,s.drawImage(o,0,0,512,256),s.globalAlpha=1,n}let r=6+i*6;for(let o=-r;o<256+r;o+=r*.62){let a=Math.round(o/(r*.62))%2*r*.5;for(let c=512+r;c>512*.12;c-=r){let l=s.createRadialGradient(c-r*.15,o,0,c,o,r*.62);l.addColorStop(0,"#b8b8b8"),l.addColorStop(.75,"#8a8a8a"),l.addColorStop(1,"#505050"),s.fillStyle=l,s.beginPath(),s.arc(c+a,o,r*.62,Math.PI*.5,Math.PI*1.5,!0),s.fill()}}return n}var Es={uAquaTime:{value:0},uAquaStart:{value:4},uAquaColor:{value:new tt("#1f5f66")},uAquaSurf:{value:1}},kh=`
uniform float uAquaTime; uniform float uAquaStart; uniform vec3 uAquaColor; uniform float uAquaSurf;
float aquaCaus(vec3 wp) {
  vec2 q = (wp.xz + wp.y * vec2(0.12, 0.28)) * 3.4;
  float t = uAquaTime;
  float c = 0.0;
  for (int i = 0; i < 3; i++) {
    q = vec2(q.x + sin(q.y * 1.3 + t * 0.9 + float(i)), q.y + cos(q.x * 1.1 - t * 0.8 + float(i) * 1.7));
    c += abs(sin(q.x) * sin(q.y));
  }
  return pow(1.0 - c / 3.0, 6.0);
}`,Oh=`
{
  vec3 wn = inverseTransformDirection(normal, viewMatrix);
  float up = clamp(wn.y * 0.6 + 0.5, 0.0, 1.0);
  float dd = max(uAquaSurf - vAquaW.y, 0.0);
  totalEmissiveRadiance += diffuseColor.rgb * aquaCaus(vAquaW) * 1.6 * up * exp(-dd * 0.3);
}`,zh=`
{
  float d = max(length(vAquaW - cameraPosition) - uAquaStart, 0.0);
  float dd = clamp((uAquaSurf - vAquaW.y) / 2.4, 0.0, 1.0);
  gl_FragColor.rgb *= mix(1.0, 0.72, dd);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uAquaColor * mix(1.0, 0.55, dd), (1.0 - exp(-d * 0.42)) * 0.6);
}`;function Vh(i){for(let t in Es)i.uniforms[t]=Es[t]}function pn(i,t={}){return i.onBeforeCompile=e=>{Vh(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;
uniform float uAquaTime;`+(t.sway?`
attribute vec2 aSway;`:"")).replace("#include <begin_vertex>",t.sway?`vec3 transformed = vec3(position);
         float hh = max(position.y - aSway.x, 0.0);
         float ph = aSway.x * 37.0 + position.x * 0.8 + position.z * 0.6;
         float amp = aSway.y * hh * hh;
         transformed.x += sin(uAquaTime * 1.05 + ph + hh * 2.2) * amp;
         transformed.z += cos(uAquaTime * 0.8 + ph * 1.3 + hh * 1.6) * amp * 0.7;`:"#include <begin_vertex>").replace("#include <project_vertex>",`#include <project_vertex>
        {
          vec4 aw = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            aw = instanceMatrix * aw;
          #endif
          vAquaW = (modelMatrix * aw).xyz;
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;`+kh.replace("uniform float uAquaTime;","uniform float uAquaTime;")).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>"+Oh+(t.glow?`
totalEmissiveRadiance += diffuseColor.rgb * ${t.glow.toFixed(2)} * (0.3 + 0.7 * clamp((vAquaW.y - uAquaSurf + 2.2) / 2.2, 0.0, 1.0));`:"")).replace("#include <dithering_fragment>","#include <dithering_fragment>"+zh)},i.customProgramCacheKey=()=>"aqua"+(t.sway?"s":"")+(t.glow||0),i}function Fy(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Hy(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var By=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function ky(i){let t=i.shape,e=t.tf,n=t.h,s=t.w,r=u=>{let d=Math.min(Math.max(u,0),1);return Math.pow(Math.max(Math.sin(Math.PI*Math.pow(d,t.a)),0),t.b)*(1-t.ped)+t.ped*By(0,.14,d)};return{prof:r,xOf:u=>.5-u*(1-e),tOf:u=>(.5-u)/(1-e),top:u=>n/2*r(u)*(1+Math.max(t.asym,0)),bot:u=>n/2*r(u)*(1-Math.abs(t.asym)),wid:u=>{let d=s/2*r(u);return t.flatHead&&(d*=1+.55*Math.pow(Math.max(0,1-u*2.2),1.5)),d},tf:e,H:n,W:s}}function Oy(i,t){let s=[],r=[],o=[];for(let h=0;h<=40;h++){let u=Math.pow(h/40,1.25),d=t.xOf(u),f=t.top(u),g=t.bot(u),x=t.wid(u);for(let p=0;p<=20;p++){let m=p/20*Math.PI*2,_=Math.sin(m),y=Math.cos(m),v=_*(_>0?f:g),R=Math.sign(y)*Math.pow(Math.abs(y),.85)*x;s.push(d,v,R),r.push(u,i.shape.flat?.5+.5*y:.5+.5*_)}}let a=21;for(let h=0;h<40;h++)for(let u=0;u<20;u++){let d=h*a+u,f=d+a,g=f+1,x=d+1;o.push(d,f,x,f,g,x)}let c=new Wt;c.setAttribute("position",new Pt(s,3)),c.setAttribute("uv",new Pt(r,2)),c.setIndex(o),c.computeVertexNormals();let l=c.attributes.normal;for(let h=0;h<=40;h++){let u=h*a,d=h*a+20,f=l.getX(u)+l.getX(d),g=l.getY(u)+l.getY(d),x=l.getZ(u)+l.getZ(d),p=Math.hypot(f,g,x)||1;l.setXYZ(u,f/p,g/p,x/p),l.setXYZ(d,f/p,g/p,x/p)}return c}function zy(i){let t=new gs;t.moveTo(i[0][0],i[0][1]);for(let e=1;e<i.length;e++)t.lineTo(i[e][0],i[e][1]);return t.closePath(),new xr(t,6)}function Gh(i,t,e){let[n,s,r,o,a]=t,c=i.H,l=r*Math.max(c,.12)*2.2*(e?1:.9),h=p=>e?i.top(p)*.88:-i.bot(p)*.88,u=e?1:-1,d=[],f=i.xOf(n),g=i.xOf(Math.min(s,.999));d.push([f,h(n)]),d.push([f-o-l*.25,h(n)+u*l]);let x=8;for(let p=1;p<=x;p++){let m=p/x,_=n+(s-n)*m,y=l*(1-m*(1-a))*(.92+.08*Math.sin(m*Math.PI));d.push([i.xOf(Math.min(_,.999))-o-l*.25*(1-m),h(Math.min(_,.999))+u*y])}d.push([g,h(Math.min(s,.999))]);for(let p=x-1;p>=1;p--){let m=n+(s-n)*(p/x);d.push([i.xOf(m),h(m)-u*.004])}return e||d.reverse(),zy(d)}function Vy(i,t){let e=i.shape.tail;if(e==="none")return null;let n=t.xOf(1)+.012,s=Math.max(t.tf,.1),r=t.top(1)*.95+.004,o=t.bot(1)*.95+.004,a=Math.max(t.H,.14)*.46,c=new gs;return e==="fork"?(c.moveTo(n,r),c.quadraticCurveTo(n-s*.5,a*.55,-.5-.01,a),c.quadraticCurveTo(n-s*.65,a*.25,n-s*.5,0),c.quadraticCurveTo(n-s*.65,-a*.25,-.5-.01,-a),c.quadraticCurveTo(n-s*.5,-a*.55,n,-o)):e==="round"?(c.moveTo(n,r),c.quadraticCurveTo(n-s*.4,a*.8,n-s*.85,a*.8),c.quadraticCurveTo(-.5-s*.2,0,n-s*.85,-a*.8),c.quadraticCurveTo(n-s*.4,-a*.8,n,-o)):e==="hetero"&&(c.moveTo(n+.02,r),c.lineTo(-.5-.02,a*.85),c.quadraticCurveTo(n-s*.55,a*.1,n-s*.55,-a*.25),c.quadraticCurveTo(n-s*.45,-a*.75,n-s*.25,-a*.65),c.lineTo(n,-o)),c.closePath(),new xr(c,8)}function Wh(i,t,e,n,s,r,o){let a=new gs,c=e;a.moveTo(0,0),a.quadraticCurveTo(-c*.45,c*.32,-c,c*.12),a.quadraticCurveTo(-c*.7,-c*.2,0,-c*.12),a.closePath();let l=new xr(a,5),h=i.xOf(t),u=n>0?i.top(t)*n:i.bot(t)*n,d=i.wid(t)*.9*s,f=new Nt,g=new ge().setFromEuler(new Fe(Math.PI/2-o*s,r*s,0,"XYZ")),x=new Nt().makeRotationFromQuaternion(g);return f.makeTranslation(h,u,d).multiply(x),l.applyMatrix4(f),l}function Gy(i,t){let e=Fy(t),n=512,s=256,r=document.createElement("canvas");r.width=n,r.height=s;let o=r.getContext("2d"),a=i.colors,c=i.pattern,l=o.createLinearGradient(0,0,0,s);l.addColorStop(0,a.back),l.addColorStop(.28,a.back),l.addColorStop(.46,a.side),l.addColorStop(.62,a.side),l.addColorStop(.78,a.belly),l.addColorStop(1,a.belly),o.fillStyle=l,o.fillRect(0,0,n,s);let h=o.createLinearGradient(0,0,n,0);h.addColorStop(0,"rgba(0,0,0,0.18)"),h.addColorStop(.25,"rgba(0,0,0,0)"),h.addColorStop(.85,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,0.15)"),o.fillStyle=h,o.fillRect(0,0,n,s);let u=(p,m,_,y,v,R,E=0)=>{o.save(),o.globalAlpha=R,o.fillStyle=v,o.translate(p,m),o.rotate(E),o.beginPath();let A=9;for(let C=0;C<=A;C++){let b=C/A*Math.PI*2,M=.75+e()*.45,I=Math.cos(b)*_*M,H=Math.sin(b)*y*M;C===0?o.moveTo(I,H):o.quadraticCurveTo(Math.cos(b-.35)*_*1.1,Math.sin(b-.35)*y*1.1,I,H)}o.closePath(),o.fill(),o.restore()};if(c.tint){let p=o.createLinearGradient(0,s*.45,0,s*.8);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.5,c.tint),p.addColorStop(1,"rgba(0,0,0,0)"),o.globalAlpha=.45,o.fillStyle=p,o.fillRect(n*.15,s*.45,n*.8,s*.35),o.globalAlpha=1}switch(c.type){case"bars":{let p=c.count||7;for(let m=0;m<p;m++){let _=n*(.22+.7*(m+.5)/p);o.save(),o.globalAlpha=c.alpha,o.fillStyle=c.color,o.beginPath();let y=n*.55/p*(.6+e()*.3);c.wavy?(o.moveTo(_-y/2,s*.05),o.bezierCurveTo(_+y,s*.25,_-y,s*.45,_,s*.66),o.lineTo(_+y*.6,s*.66),o.bezierCurveTo(_,s*.45,_+y*1.6,s*.25,_+y/2,s*.05)):o.ellipse(_,s*.32,y/2,s*.34,0,0,Math.PI*2),o.fill(),o.restore()}break}case"stripe":{for(let p=n*.12;p<n*.98;p+=9)u(p,s*(.47+(e()-.5)*.04),10+e()*8,s*(.05+e()*.05),c.color,c.alpha*(.6+e()*.4));for(let p=0;p<25;p++)u(n*(.15+e()*.8),s*(.2+e()*.22),6,5,c.color,.25);break}case"spots":{if(c.band){let m=o.createLinearGradient(0,s*.36,0,s*.62);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(.5,c.band),m.addColorStop(1,"rgba(0,0,0,0)"),o.globalAlpha=.8,o.fillStyle=m,o.fillRect(n*.06,s*.36,n*.94,s*.26),o.globalAlpha=1}let p=220*(c.density||1);for(let m=0;m<p;m++){let _=s*Math.pow(e(),1.4)*.62,y=1.6+e()*2.6;o.globalAlpha=.85,o.fillStyle=c.color,o.beginPath(),o.arc(n*(.08+e()*.92),_,y,0,Math.PI*2),o.fill()}o.globalAlpha=1;break}case"parr":{for(let p=0;p<9;p++){let m=n*(.2+p*.085);u(m,s*.5,n*.022,s*.1,c.color,c.alpha)}for(let p=0;p<70;p++)o.globalAlpha=.7,o.fillStyle=c.spots,o.beginPath(),o.arc(n*(.15+e()*.8),s*(.08+e()*.3),1.5+e()*1.5,0,Math.PI*2),o.fill();o.globalAlpha=1;break}case"leopard":{for(let p=0;p<70;p++){let m=n*(.12+e()*.86),_=s*(.06+e()*.66),y=6+e()*12;u(m,_,y,y*(.7+e()*.5),c.color,c.alpha*(.5+e()*.5),e()*3)}o.globalAlpha=.7,o.strokeStyle=c.color,o.lineWidth=7,o.beginPath(),o.moveTo(0,s*.55),o.lineTo(n*.16,s*.32),o.stroke(),o.globalAlpha=1;break}case"mottle":{for(let p=0;p<90;p++)u(n*e(),s*(e()*.65),8+e()*20,6+e()*12,c.color,c.alpha*e());break}case"blotch":{for(let p=0;p<2;p++)for(let m=0;m<10;m++){let _=n*(.18+m*.08+e()*.02),y=s*(p?.62:.4);u(_,y,n*.028,s*(p?.07:.1),c.color,c.alpha,(e()-.5)*.8)}o.globalAlpha=.6,o.strokeStyle=c.color,o.lineWidth=5,o.beginPath(),o.moveTo(n*.02,s*.5),o.lineTo(n*.15,s*.48),o.stroke(),o.globalAlpha=1;break}case"mackerel":{o.save(),o.globalAlpha=c.alpha,o.strokeStyle=c.color,o.lineWidth=3;for(let p=0;p<26;p++){let m=n*(.15+p*.032);o.beginPath(),o.moveTo(m,0);for(let _=0;_<s*.4;_+=8)o.lineTo(m+Math.sin(_*.12+p)*7+_*.12,_);o.stroke()}o.restore();break}case"koi":{for(let p=0;p<6;p++)u(n*(.12+e()*.75),s*(.1+e()*.35),n*(.05+e()*.07),s*(.12+e()*.15),c.color,c.alpha,e()*2);u(n*.05,s*.2,n*.05,s*.2,c.color,.9);break}default:break}c.gillSpot&&u(n*.2,s*.42,n*.022,s*.08,c.gillSpot,.95);let d=c.scales!==void 0?c.scales:.8;if(d>0){let p=9*d+3;o.lineWidth=1;for(let m=0;m<s*.85;m+=p*.7){let _=Math.round(m/(p*.7))%2*p*.5;for(let y=n*.18+_;y<n;y+=p)o.strokeStyle="rgba(0,0,0,0.16)",o.beginPath(),o.arc(y,m,p*.55,Math.PI*.6,Math.PI*1.4),o.stroke(),o.strokeStyle="rgba(255,255,255,0.10)",o.beginPath(),o.arc(y-1.2,m,p*.55,Math.PI*.65,Math.PI*1.05),o.stroke()}}if(i.shape.tail!=="none"&&(o.strokeStyle="rgba(30,30,30,0.35)",o.lineWidth=1.5,o.beginPath(),o.moveTo(n*.2,s*.4),o.quadraticCurveTo(n*.5,s*.44,n,s*.5),o.stroke()),i.shape.tail!=="none"&&(o.strokeStyle="rgba(0,0,0,0.38)",o.lineWidth=3,o.beginPath(),o.ellipse(n*.04,s*.5,n*.13,s*.42,0,-Math.PI*.42,Math.PI*.42),o.stroke()),o.strokeStyle="rgba(20,10,10,0.75)",o.lineWidth=2.5,o.beginPath(),o.moveTo(0,s*.53),o.lineTo(n*(i.bigMouth?.11:.04),s*(i.bigMouth?.6:.56)),o.stroke(),i.scutes)for(let p=n*.12;p<n;p+=16)for(let m of[s*.06,s*.42,s*.86])o.fillStyle="rgba(230,230,215,0.55)",o.beginPath(),o.moveTo(p,m-5),o.lineTo(p+6,m),o.lineTo(p,m+5),o.lineTo(p-6,m),o.fill();let f=o.getImageData(0,0,n,s),g=f.data;for(let p=0;p<g.length;p+=4){let m=(e()-.5)*14;g[p]+=m,g[p+1]+=m,g[p+2]+=m}o.putImageData(f,0,0);let x=new Ge(r);return x.colorSpace=Le,x.anisotropy=4,x}var qa={value:new tt("#2e5a5c")};function Xh(i,t){i.onBeforeCompile=e=>{e.uniforms.uWaterTint=qa,e.uniforms.uTintOn=t.uTintOn,Vh(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;`).replace("#include <project_vertex>",`#include <project_vertex>
vAquaW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;
uniform vec3 uWaterTint;
uniform float uTintOn;`+kh).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (uTintOn > 1.5)`+Oh).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if (uTintOn > 0.5 && uTintOn < 1.5 && vAquaW.y < -0.02) {
          float k = 1.0 - exp(-(-vAquaW.y) * 1.1);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uWaterTint * 0.7, k * 0.85);
        }
        if (uTintOn > 1.5)`+zh),e.uniforms.uTime=t.uTime,e.uniforms.uAmp=t.uAmp,e.uniforms.uFreq=t.uFreq,e.uniforms.uEel=t.uEel,e.uniforms.uBend=t.uBend,e.vertexShader=`uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uEel;
uniform float uBend;
`+e.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
        float sw = clamp(0.5 - position.x, 0.0, 1.15);
        float ww = mix(sw * sw * 0.9 + 0.06 * sw, 0.12 + sw * 0.75, uEel);
        float kk = mix(5.2, 11.0, uEel);
        transformed.z += sin(uTime * uFreq - sw * kk) * uAmp * ww + uBend * sw * sw;
        transformed.x -= abs(uBend) * sw * sw * 0.15;`)},i.customProgramCacheKey=()=>"swim3"}var qh=new Map;function Wy(i){if(qh.has(i.id))return qh.get(i.id);let t=ky(i),e=Oy(i,t),n=[],s=Vy(i,t);s&&n.push(s);for(let E of i.fins.dorsal||[])n.push(Gh(t,E,!0));for(let E of i.fins.anal||[])n.push(Gh(t,E,!1));if(i.fins.adipose&&n.push(Gh(t,[.8,.86,.05,.01,.4],!0)),!i.shape.flat)if(i.shape.tail!=="none"){let E=Math.max(t.H,.12)*.55;for(let A of[1,-1])n.push(Wh(t,i.shape.flatHead?.2:.24,E,-.45,A,.55,.35)),n.push(Wh(t,.5,E*.75,-.85,A,.35,.6))}else for(let E of[1,-1])n.push(Wh(t,.12,.035,0,E,.6,.2));let r=an(n.map(E=>E.toNonIndexed?E.toNonIndexed():E),!1);r.computeVertexNormals();let o=i.shape.tail==="none"?.035:i.shape.snout?.16:.085,a=Math.min(Math.max(t.H*.12,.012),.032)*(i.shape.flatHead?.6:1),c=t.xOf(o),l=t.top(o)*(i.shape.flatHead?.55:.28),h=t.wid(o)*.82,u=[],d=[],f=i.shape.flat?[[c,t.top(o)*.35,1],[c-.035,-t.bot(o)*.05,1]]:[[c,l,1],[c,l,-1]];for(let[E,A,C]of f){let b=i.shape.flat?t.wid(o)*.6+a*.3:h,M=new gn(a,14,10);M.scale(1,1,.55),M.translate(E,A,b*C),u.push(M);let I=new gn(a*.58,12,8);I.scale(1,1,.5),I.translate(E,A,(b+a*.35)*C),d.push(I)}let g=an(u),x=an(d),p=null;if(i.barbels){let E=[],A=i.barbels.n,C=i.barbels.len;for(let b=0;b<A;b++){let M=b%2?1:-1,I=Math.floor(b/2),H,B,O,J;if(i.barbels.under){let nt=.44-I*.02;H=new T(nt,-t.bot(.05)*.8,M*.01),B=new T(nt-.005,H.y-C*.4,M*.012),O=new T(nt-.01,H.y-C*.8,M*.014),J=new T(nt-.012,H.y-C,M*.015)}else{let z=-t.bot(.02)*.3+I*.01;H=new T(.49,z,M*t.wid(.03)*.8),B=new T(.49+C*.15,z-C*.05,M*(t.wid(.03)+C*.3)),O=new T(.49-C*.25,z-C*.25,M*(t.wid(.03)+C*.6)),J=new T(.49-C*.7,z-C*.35-I*C*.1,M*(t.wid(.03)+C*.55))}let q=new co(H,B,O,J);E.push(new Yi(q,12,Math.max(.0025,C*.025),5,!1))}p=an(E)}let m=null;if(i.scutes){let E=[];for(let A=.12;A<.95;A+=.045){let C=t.xOf(A),b=[[0,t.top(A)*.98,0,0],[t.wid(A)*.92,t.top(A)*.05,1,1],[-t.wid(A)*.92,t.top(A)*.05,-1,1]];for(let[M,I,H,B]of b){let O=new qi(.008,.016,4);B&&O.rotateX(H*Math.PI/2),O.translate(C,I,M),E.push(O)}}m=an(E)}let _=Gy(i,Hy(i.id)),y=i.pattern.scales!==void 0?i.pattern.scales:.8,v=ws(vf(y),2.2,!1),R={P:t,body:e,fins:r,eyes:g,pupils:x,barbels:p,scutes:m,skin:_,scaleNormal:v};return qh.set(i.id,R),R}function Ss(i,t){let e=Wy(i),n={uTime:{value:Math.random()*10},uAmp:{value:.05},uFreq:{value:7},uEel:{value:i.swimEel||0},uBend:{value:0},uTintOn:{value:1}},s=new Ln({map:e.skin,normalMap:e.scaleNormal,normalScale:new rt(.55,.55),roughness:i.metallic?.32:.5,metalness:i.metallic?.5:.08,clearcoat:.85,clearcoatRoughness:.12,iridescence:i.metallic?.55:.12,iridescenceIOR:1.6,iridescenceThicknessRange:[180,520],sheen:.2,sheenColor:new tt(i.colors.belly),side:se}),r=new Ln({color:i.colors.fin,clearcoat:.5,clearcoatRoughness:.2,roughness:.45,metalness:0,transparent:!0,opacity:.82,side:se,depthWrite:!0}),o=new Ln({color:i.id==="koi"?"#f8e0a0":"#d8b84a",roughness:.15,metalness:.35,clearcoat:1,clearcoatRoughness:.02}),a=new Ln({color:"#030303",roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:0});for(let g of[s,r,o,a])Xh(g,n);let c=new Ee,l=new Ee;c.add(l);let h=new Y(e.body,s);if(h.castShadow=!0,l.add(h),l.add(new Y(e.fins,r)),l.add(new Y(e.eyes,o)),l.add(new Y(e.pupils,a)),e.barbels){let g=new _t({color:i.colors.fin,roughness:.7});Xh(g,n),l.add(new Y(e.barbels,g))}if(e.scutes){let g=new _t({color:"#cfcab6",roughness:.5});Xh(g,n),l.add(new Y(e.scutes,g))}let u=t/100;c.scale.setScalar(u),c.userData={sp:i,lengthCm:t,uniforms:n};let d=i.shape.flat?-Math.PI/2:0,f=i.shape.flat?Math.PI:0;return l.rotation.x=d,{group:c,inner:l,uniforms:n,sp:i,lengthCm:t,lenM:u,restRotX:d,showRotX:f}}function ni(i){i.group.traverse(t=>{t.material&&t.material.dispose()})}var Ti=new T(0,2.25,-6.6);function yf(i){return(i.spots||[{id:"pier",kind:"pier",name:"\uC794\uAD50",icon:"\u{1FAB5}"}]).map(t=>{if(t.kind==="pier")return{def:t,pos:Ti.clone(),yaw:0,ground:Ti.y-1.65};let e=t.ang,n=h=>new T(le.cx+Math.cos(e)*le.rx*h,0,le.cz+Math.sin(e)*le.rz*h),s,r=0;if(t.kind==="boat"||t.kind==="ice")s=n(t.e),r=t.kind==="ice"?.16:.25;else{let h=.55;for(;h<1.6&&Ze(n(h).x,n(h).z)<.2;)h+=.004;s=n(h);let u=new T(Math.cos(e)*le.rx,0,Math.sin(e)*le.rz).normalize();s.addScaledVector(u,t.kind==="rock"?.4:1.1),r=Math.max(Ze(s.x,s.z),.25)+(t.kind==="rock"?.75:0)}let o=le.cx-s.x,a=le.cz-s.z,c=Math.atan2(-o,-a)+(t.turn||0),l=t.kind==="boat"?1.05:1.65;return{def:t,pos:new T(s.x,r+l,s.z),yaw:c,ground:r,base:s}})}function Xy(i){let t=new xe(1.5,2.1,1.6,11,3),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),o=e.getZ(n),a=Math.sin(s*2.3+o*1.7)*.18+Math.sin(o*3.1-s)*.12+Math.sin(r*4+s*2)*.08;e.setXYZ(n,s*(1+a),r>.7?.8+a*.12:r,o*(1+a*.8))}return t.computeVertexNormals(),new Y(t,new _t({color:i,roughness:.95,flatShading:!0}))}function qy(i){let s=y=>.68*Math.pow(Math.sin(Math.PI*Math.min(.98,Math.max(.02,y))),.55),r=y=>.42+.12*Math.cos(Math.PI*(y-.5)*2)*-.5,o=[],a=[],c=[];for(let y=0;y<=22;y++){let v=y/22,R=(v-.5)*3.4,E=.12*Math.pow(Math.abs(v-.5)*2,2);for(let A=0;A<=12;A++){let C=A/12,b=Math.PI*C,M=Math.cos(b)*s(v),I=-Math.sin(b)*r(v)*(.35+.65*Math.pow(Math.sin(b),.5))+E;o.push(M,I,R),a.push(C*2,v*4)}}for(let y=0;y<22;y++)for(let v=0;v<12;v++){let R=y*13+v,E=R+12+1;c.push(R,E,R+1,E,E+1,R+1)}let l=new Wt;l.setAttribute("position",new Pt(o,3)),l.setAttribute("uv",new Pt(a,2)),l.setIndex(c),l.computeVertexNormals();let h=new _t({map:i,color:"#c49a72",roughness:.8,side:se}),u=new _t({color:"#2f5a6a",roughness:.6,side:se}),d=new Ee,f=new Y(l,u),g=new Y(l,h);g.scale.set(.96,.96,.985),g.position.y=.01,d.add(f,g);let x=new Yi(new ms(Array.from({length:13},(y,v)=>{let R=.03+v/12*.94;return new T(s(R),.12*Math.pow(Math.abs(R-.5)*2,2)+.01,(R-.5)*3.4)})),40,.035,6),p=new _t({map:i,color:"#8a6040",roughness:.7}),m=new Y(x,p),_=new Y(x,p);_.scale.x=-1,d.add(m,_);for(let[y,v]of[[.85,1.1],[-.35,1.25],[-1.15,.85]]){let R=new Y(new ue(v,.05,.26),p);R.position.set(0,-.12,y),d.add(R)}for(let y of[-1,1]){let v=new Ee,R=new Y(new xe(.025,.025,2.3,8),p);R.rotation.x=Math.PI/2;let E=new Y(new ue(.16,.02,.55),p);E.position.z=-1.35,v.add(R,E),v.position.set(y*.5,.06,.15),v.rotation.y=y*.08,d.add(v)}return d.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),d}function Yy(){let i=new xe(2.4,2.6,.5,9,1),t=i.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getZ(n),o=1+Math.sin(Math.atan2(r,s)*3+1)*.15;t.setX(n,s*o),t.setZ(n,r*o*.85)}i.computeVertexNormals();let e=new Y(i,new _t({color:"#e4f2fa",roughness:.3,metalness:.02,flatShading:!0}));return e.receiveShadow=!0,e}function _f(i,t,e){let n=i.loc.palette.rock;for(let s of t){let r=s.def.kind;if(r==="rock"){let o=Xy(n);o.position.set(s.base.x,s.ground-.8,s.base.z),o.rotation.y=s.yaw,o.castShadow=!0,o.receiveShadow=!0,i.scene.add(o)}else if(r==="boat"){let o=qy(e);o.position.copy(s.base),o.rotation.order="YXZ",o.rotation.y=s.yaw,i.scene.add(o),s.prop=o;let a=new T(-Math.sin(s.yaw),0,-Math.cos(s.yaw));s.boatCenter=s.base.clone().addScaledVector(a,1.05),o.position.copy(s.boatCenter),s.pos.x=s.base.x,s.pos.z=s.base.z}else if(r==="ice"){let o=Yy();o.position.set(s.base.x,-.09,s.base.z),o.rotation.y=s.yaw,i.scene.add(o),s.prop=o}}i.animated.push((s,r)=>{for(let o of t){if(!o.prop)continue;let a=o.def.kind==="boat"?o.boatCenter:o.base,c=Yh(i,o,r);o.prop.position.y=(o.def.kind==="boat"?.02:-.09)+c.y,o.def.kind==="boat"&&(o.prop.rotation.x=c.pitch,o.prop.rotation.z=c.roll),o.prop.position.x=a.x,o.prop.position.z=a.z}})}function Yh(i,t,e){if(t.def.kind!=="boat"&&t.def.kind!=="ice")return{y:0,roll:0,pitch:0};let n=t.def.kind==="boat"?t.boatCenter:t.base,s=i.calm,r=Ts(n.x,n.z,e,s),o=t.def.kind==="boat"?1:.25;return{y:r*o,roll:(Ts(n.x+.6,n.z,e,s)-Ts(n.x-.6,n.z,e,s))*.9*o+Math.sin(e*.9)*.012*o,pitch:(Ts(n.x,n.z-1.2,e,s)-Ts(n.x,n.z+1.2,e,s))*.4*o}}var xo={high:{shadows:!0,shadowSize:2048,refl:.5,trees:1,flare:!0,pixelRatio:1.6},medium:{shadows:!0,shadowSize:1024,refl:.33,trees:.7,flare:!0,pixelRatio:1.25},low:{shadows:!1,shadowSize:512,refl:0,trees:.45,flare:!1,pixelRatio:1}},Mf={};function Ya(i,t){return Mf[i]||(Mf[i]=t())}function $a(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function $y(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=$a(e,n),l=$a(e+1,n),h=$a(e,n+1),u=$a(e+1,n+1);return c+(l-c)*o+(h-c)*a+(c-l-h+u)*o*a}function br(i,t,e=4){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*$y(i*r,t*r),r*=2.03,s*=.5;return n}var le={cx:0,cz:-52,rx:72,rz:52,depth:6.8,shoreRise:16,mtn:70,mtnStart:.45,noise:.16,cliff:!1};function Zy(i){Object.assign(le,{cliff:!1},i)}var Bt=new T(0,2.25,-6.6);function Zh(i,t){let e=(i-le.cx)/le.rx,n=(t-le.cz)/le.rz;return Math.sqrt(e*e+n*n)+(br(i*.025+3,t*.025+7,3)-.5)*le.noise}function Ze(i,t){let e=Zh(i,t);if(e<1){let c=1-e*e;return-.35-le.depth*Math.pow(c,.65)+(br(i*.08,t*.08,2)-.5)*.6}let n=e-1,s=-.35+Math.min(n*le.shoreRise,2.6)+br(i*.02,t*.02,4)*5*Math.min(n*3,1),r=Math.max(n-le.mtnStart,0),o=1-Math.exp(-Math.pow(r,1.6)*.9);if(s+=o*le.mtn*1.35*(.3+br(i*.008+11,t*.008+5,5))*(.85+.3*br(i*.03+3,t*.03-7,3)),le.cliff){let c=le.cz-le.rz;s+=20*Ki(c+1,c-6,t)*(1-Ki(6,22,Math.abs(i)))}let a=Math.max(0,1-Math.abs(i)/4)*Ki(-2,6,t)*(1-Ki(14,26,t));return s=s*(1-a)+.5*a,s}function Ki(i,t,e){let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}var Tf=[{d:[.96,.28],a:.055,k:.42,w:1.05},{d:[-.37,.93],a:.04,k:.73,w:1.45},{d:[.71,-.71],a:.022,k:1.37,w:2.1},{d:[.2,.98],a:.012,k:2.6,w:3.1}];function Ts(i,t,e,n=1){let s=0;for(let r of Tf)s+=r.a*Math.sin(r.k*(r.d[0]*i+r.d[1]*t)+r.w*e);return s*n}var bf=(()=>{let i=`float waveH(vec2 p, float t){ float h = 0.0;
`,t=`vec2 waveG(vec2 p, float t){ vec2 g = vec2(0.0);
`;for(let e of Tf){let n=`vec2(${e.d[0].toFixed(3)}, ${e.d[1].toFixed(3)})`;i+=`  h += ${e.a.toFixed(4)} * sin(${e.k.toFixed(3)} * dot(${n}, p) + ${e.w.toFixed(3)} * t);
`,t+=`  g += ${(e.a*e.k).toFixed(5)} * ${n} * cos(${e.k.toFixed(3)} * dot(${n}, p) + ${e.w.toFixed(3)} * t);
`}return i+`  return h * uCalm; }
`+t+`  return g * uCalm; }
`})(),$h=[{h:0,top:"#060b1e",hor:"#18223e",sun:"#7d8cc0",si:.32,amb:.32,fog:"#141a30",deep:"#03080f",shal:"#0a1a24"},{h:4.3,top:"#0e1636",hor:"#2c3456",sun:"#8a90b8",si:.3,amb:.34,fog:"#262c44",deep:"#050c16",shal:"#0e2028"},{h:5.5,top:"#2d3f72",hor:"#f0a070",sun:"#ff9858",si:.75,amb:.5,fog:"#a89098",deep:"#0b2232",shal:"#1d4048"},{h:7,top:"#4d8ad6",hor:"#f3d2a8",sun:"#ffd9a8",si:1.9,amb:.85,fog:"#c4d0dc",deep:"#0c3346",shal:"#2c6468"},{h:12,top:"#2f74d8",hor:"#b9d9f2",sun:"#fff7ea",si:2.8,amb:1.05,fog:"#b6cee4",deep:"#0b3a52",shal:"#2f7a7e"},{h:16.5,top:"#3f74c6",hor:"#f2cf98",sun:"#ffc678",si:2.1,amb:.85,fog:"#d4c6ac",deep:"#0c3448",shal:"#2e6868"},{h:18.6,top:"#383c80",hor:"#f47a48",sun:"#ff6a2c",si:1,amb:.55,fog:"#a8766e",deep:"#122634",shal:"#3a4a4c"},{h:20,top:"#151c44",hor:"#4a3a5a",sun:"#8a86b8",si:.4,amb:.36,fog:"#2c2c46",deep:"#060e18",shal:"#121e28"},{h:24,top:"#060b1e",hor:"#18223e",sun:"#7d8cc0",si:.32,amb:.32,fog:"#141a30",deep:"#03080f",shal:"#0a1a24"}],wf=new tt,Ef=new tt;function Ji(i,t,e){for(let n=0;n<$h.length-1;n++){let s=$h[n],r=$h[n+1];if(i>=s.h&&i<=r.h){let o=(i-s.h)/(r.h-s.h);return typeof s[t]=="number"?s[t]+(r[t]-s[t])*o:(wf.set(s[t]),Ef.set(r[t]),e.copy(wf).lerp(Ef,o))}}return e}function Za(i=64){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,i,i),new Ge(t)}function Sf(){let i=document.createElement("canvas");i.width=128,i.height=512;let t=i.getContext("2d");t.fillStyle="#8a6a48",t.fillRect(0,0,128,512);for(let n=0;n<70;n++){let s=Math.random()*128;t.strokeStyle=`rgba(${60+Math.random()*40},${40+Math.random()*25},${20+Math.random()*20},${.2+Math.random()*.35})`,t.lineWidth=1+Math.random()*2.5,t.beginPath(),t.moveTo(s,0),t.bezierCurveTo(s+(Math.random()-.5)*12,170,s+(Math.random()-.5)*12,340,s+(Math.random()-.5)*8,512),t.stroke()}for(let n=0;n<4;n++){let s=Math.random()*128,r=Math.random()*512;t.fillStyle="rgba(50,30,15,0.5)",t.beginPath(),t.ellipse(s,r,5,9,0,0,Math.PI*2),t.fill()}let e=new Ge(i);return e.colorSpace=Le,e.wrapS=e.wrapT=On,e}var vo=class{constructor(t,e,n,s="high"){this.loc=e,this.renderer=n,this.Q=xo[s]||xo.high;let r=this.Q.trees;if(Zy(e.basin),this.spots=yf(e),this.colGrid=new Map,this.root=new Ee,t.add(this.root),this.scene=this.root,this.realScene=t,this.animated=[],this.quality=r,this.time=0,this.hour=6.5,this.calm=e.calm,this.night=0,this.sunDir=new T(0,1,0),this.tmpColor=new tt,this.fogColor=new tt,this.skyTop=new tt,this.skyHor=new tt,this.sunColor=new tt,t.fog=new fr(11980516,e.fog[0],e.fog[1]),this.hemi=new Zi(12572927,4866096,1),this.root.add(this.hemi),this.sun=new wi(16777215,2.5),this.root.add(this.sun),this.root.add(this.sun.target),this.sun.target.position.set(0,0,-24),this.Q.shadows){let a=this.sun.shadow;this.sun.castShadow=!0,a.mapSize.set(this.Q.shadowSize,this.Q.shadowSize),a.camera.left=-42,a.camera.right=42,a.camera.top=42,a.camera.bottom=-42,a.camera.near=1,a.camera.far=320,a.bias=-8e-4,a.normalBias=.09,a.radius=3}this.buildSky(),this.buildTerrain(),this.buildWater(),this.buildTrees(),e.reeds?this.buildReeds():this.reedUniforms={uTime:{value:0}},e.lilies&&this.buildLilies(),this.buildPier(),_f(this,this.spots,Sf()),this.buildClouds(),this.Q.flare&&this.buildFlare();let o=e.extras;if(o.includes("rocks")&&this.buildRocks(),o.includes("waterfall")&&this.buildWaterfall(),o.includes("tetrapods")&&this.buildTetrapods(),o.includes("lighthouse")&&this.buildLighthouse(),o.includes("birds")&&this.buildBirds(),o.includes("ice")&&this.buildIce(),o.includes("snow")&&this.buildSnow(),this.Q.shadows){let a=new Set([this.water,this.terrain,this.sky,this.physSky]);this.root.traverse(c=>{if(!c.isMesh||a.has(c)||c.isInstancedMesh)return;let l=Array.isArray(c.material)?c.material[0]:c.material;!l||l.transparent||l.isShaderMaterial||l.isMeshBasicMaterial||(c.castShadow=!0,c.receiveShadow=!0)})}this.setHour(this.hour)}nearSpot(t,e,n){for(let s of this.spots){if(s.def.kind==="pier")continue;let r=s.base;if((t-r.x)**2+(e-r.z)**2<n*n)return!0}return!1}addCollider(t,e,n){let s=Math.floor(t/8)*4096+Math.floor(e/8),r=this.colGrid.get(s);r||this.colGrid.set(s,r=[]),r.push({x:t,z:e,r:n})}resolveCollision(t,e,n=.3){let s=!1;for(let r=0;r<3;r++){let o=!1,a=Math.floor(t/8),c=Math.floor(e/8);for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){let u=this.colGrid.get((a+l)*4096+c+h);if(u)for(let d of u){let f=t-d.x,g=e-d.z,x=d.r+n,p=f*f+g*g;if(p>=x*x)continue;let m=Math.sqrt(p)||1e-4;t=d.x+f/m*x,e=d.z+g/m*x,s=o=!0}}if(!o)break}return[t,e,s]}spotById(t){return this.spots.find(e=>e.def.id===t)||this.spots[0]}spotBob(t){return Yh(this,t,this.time)}dispose(){this.realScene.remove(this.root),this.realScene.environment=null,this.realScene.background=null,this.cubeRT&&this.cubeRT.dispose(),this.envRT&&this.envRT.dispose(),this.pmrem&&this.pmrem.dispose(),this.reflRT&&this.reflRT.dispose(),this.depthTex&&this.depthTex.dispose(),this.root.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=Array.isArray(t.material)?t.material:[t.material];for(let n of e)n.dispose()}})}buildSky(){let t=mo.SkyShader;this.skyGain={value:1},this.physSkyMat=new De({name:"PhysSky",uniforms:{...Ms.clone(t.uniforms),uGain:this.skyGain},vertexShader:t.vertexShader,fragmentShader:t.fragmentShader.replace("uniform vec3 up;",`uniform vec3 up;
uniform float uGain;`).replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * uGain, 1.0 );"),side:Be,depthWrite:!1});let e={lake:2.1,valley:4,sea:2,glacier:1.6}[this.loc.id]||2.5,n=this.physSkyMat.uniforms;n.turbidity.value=e,n.rayleigh.value=this.loc.id==="glacier"?1.4:1.1,n.mieCoefficient.value=.004,n.mieDirectionalG.value=.82;let s=new ue(1,1,1);this.physSky=new Y(s,this.physSkyMat),this.physSky.scale.setScalar(1e3),this.physSky.renderOrder=-11,this.physSky.frustumCulled=!1;let r=new gn(450,32,16);this.skyUniforms={uTop:{value:new tt},uHor:{value:new tt},uSunDir:{value:new T(0,1,0)},uSunColor:{value:new tt},uMoonDir:{value:new T(0,1,0)},uNight:{value:0}},this.nightMat=new De({uniforms:this.skyUniforms,side:Be,depthWrite:!1,transparent:!0,fog:!1,vertexShader:`varying vec3 vDir;
        void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.9999; }`,fragmentShader:`uniform vec3 uTop; uniform vec3 uHor; uniform vec3 uMoonDir; uniform float uNight;
        varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          vec3 col = mix(uHor, uTop, pow(clamp(d.y, 0.0, 1.0), 0.45));
          col = mix(col, uHor * 0.5, smoothstep(0.0, -0.25, d.y));
          float md = max(dot(d, uMoonDir), 0.0);
          col += vec3(0.9, 0.92, 1.0) * smoothstep(0.99935, 0.9996, md) * 1.8;
          col += vec3(0.35, 0.4, 0.55) * (pow(md, 220.0) * 0.6 + pow(md, 12.0) * 0.06);
          gl_FragColor = vec4(col, uNight);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.sky=new Y(r,this.nightMat),this.sky.renderOrder=-10;let o=1500,a=new Float32Array(o*3);for(let u=0;u<o;u++){let d=Math.random(),f=Math.random()*.95+.05,g=d*Math.PI*2,x=Math.acos(f);a[u*3]=Math.sin(x)*Math.cos(g)*420,a[u*3+1]=Math.cos(x)*420,a[u*3+2]=Math.sin(x)*Math.sin(g)*420}let c=new Wt;c.setAttribute("position",new re(a,3)),this.starMat=new Qn({color:16777215,size:1.5,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.stars=new jn(c,this.starMat),this.stars.renderOrder=-9,this.root.add(this.stars),this.envScene=new Gn;let l=new Y(s,this.physSkyMat);l.scale.setScalar(1e3),this.envScene.add(l);let h=new Y(r,this.nightMat);this.envScene.add(h),this.pmrem=new Wi(this.renderer),this.envHour=-99}updateEnv(){if(Math.abs(this.hour-this.envHour)<.2&&this.envRT)return;this.envHour=this.hour,this.cubeRT||(this.cubeRT=new jr(this.Q.refl>0?256:128,{type:ti}),this.cubeCam=new Qr(1,2e3,this.cubeRT)),this.cubeCam.update(this.renderer,this.envScene),this.realScene.background=this.cubeRT.texture;let t=this.envRT;this.envRT=this.pmrem.fromCubemap(this.cubeRT.texture),this.realScene.environment=this.envRT.texture,t&&t.dispose()}buildFlare(){let t=Xa("core"),e=Xa("ring"),n=Xa("ghost");this.flare=new go,this.flare.addElement(new ei(t,420,0,new tt(1,.95,.85))),this.flare.addElement(new ei(n,70,.45,new tt(.7,.85,1))),this.flare.addElement(new ei(e,120,.65,new tt(.8,.9,1))),this.flare.addElement(new ei(n,50,.85,new tt(1,.8,.6))),this.flare.addElement(new ei(e,200,1.05,new tt(.6,.8,1))),this.root.add(this.flare)}prerender(t,e){if(this.updateEnv(),this.flare&&(this.flare.position.copy(e.position).addScaledVector(this.sunDir,900),this.flare.visible=this.sunDir.y>.03&&this.night<.5),!this.reflRT)return;let n=t.getDrawingBufferSize(this._sz||(this._sz=new rt)),s=Math.max(64,Math.floor(n.x*this.Q.refl)),r=Math.max(64,Math.floor(n.y*this.Q.refl));(this.reflRT.width!==s||this.reflRT.height!==r)&&this.reflRT.setSize(s,r);let o=this.mirrorCam,a=new T(0,1,0),c=new T().setFromMatrixPosition(e.matrixWorld);if(c.y<=.05)return;let l=new Nt().extractRotation(e.matrixWorld),h=new T(0,0,-1).applyMatrix4(l).add(c);o.position.set(c.x,-c.y,c.z),o.up.set(0,1,0).applyMatrix4(l).reflect(a),o.lookAt(h.x,-h.y,h.z),o.far=e.far,o.updateMatrixWorld(),o.projectionMatrix.copy(e.projectionMatrix);let u=this.waterUniforms.uTexMat.value;u.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),u.multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let d=new bn().setFromNormalAndCoplanarPoint(a,new T(0,.02,0));d.applyMatrix4(o.matrixWorldInverse);let f=new jt(d.normal.x,d.normal.y,d.normal.z,d.constant),g=o.projectionMatrix.elements,x=new jt((Math.sign(f.x)+g[8])/g[0],(Math.sign(f.y)+g[9])/g[5],-1,(1+g[10])/g[14]);f.multiplyScalar(2/f.dot(x)),g[2]=f.x,g[6]=f.y,g[10]=f.z+1,g[14]=f.w;let p=[this.water,this.flare,this.stars].filter(Boolean),m=p.map(y=>y.visible);p.forEach(y=>{y.visible=!1});let _=t.getRenderTarget();t.setRenderTarget(this.reflRT),t.clear(),t.render(this.realScene,o),t.setRenderTarget(_),p.forEach((y,v)=>{y.visible=m[v]})}buildTerrain(){let t=this.quality>.7?230:170,e=new Ve(760,760,t,t);e.rotateX(-Math.PI/2),e.translate(0,0,-60);let n=e.attributes.position,s=new Float32Array(n.count*3),r=new tt,o=this.loc.palette,a=new tt(o.mud),c=new tt(o.sand),l=new tt(o.grass),h=new tt(o.grass2),u=new tt(o.rock),d=new tt(o.snow),f=new tt(o.deep),g=o.snowLine;for(let _=0;_<n.count;_++){let y=n.getX(_),v=n.getZ(_),R=Ze(y,v);n.setY(_,R);let E=br(y*.05,v*.05,3);R<-2.5?r.copy(f):R<-.15?r.copy(f).lerp(a,(R+2.5)/2.35):R<.55?r.copy(c).lerp(a,.25*E):R<Math.min(16,g)?r.copy(l).lerp(h,E*.9):R<g?r.copy(l).lerp(u,Math.min(1,(R-16)/12)):r.copy(g<16?l:u).lerp(d,Math.min(1,(R-g)/10));let A=.85+E*.3;s[_*3]=r.r*A,s[_*3+1]=r.g*A,s[_*3+2]=r.b*A}e.setAttribute("color",new re(s,3));let x=e.attributes.uv;for(let _=0;_<n.count;_++)x.setXY(_,n.getX(_)/6,n.getZ(_)/6);e.computeVertexNormals();let p=Ya("ground",()=>mf(11)),m=this.Q.refl<.5?new $i({vertexColors:!0,map:p.map,normalMap:this.Q.refl>0?p.normal:null,normalScale:new rt(.9,.9)}):new _t({vertexColors:!0,map:p.map,normalMap:p.normal,normalScale:new rt(.9,.9),roughness:.93,metalness:0});this.causticU={uTime:{value:0},uSunI:{value:1}},this.Q.refl>0&&(m.onBeforeCompile=_=>{_.uniforms.uTime=this.causticU.uTime,_.uniforms.uSunI=this.causticU.uSunI,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vWPos; uniform float uTime; uniform float uSunI;
          float caus(vec2 p, float t) {
            vec2 q = p * 0.85; float c = 0.0;
            for (int i = 0; i < 3; i++) {
              q = vec2(q.x + sin(q.y * 1.3 + t * 0.8 + float(i)), q.y + cos(q.x * 1.1 - t * 0.7 + float(i) * 1.7));
              c += abs(sin(q.x) * sin(q.y));
            }
            return pow(1.0 - c / 3.0, 7.0);
          }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          if (vWPos.y < -0.02) {
            float dd = -vWPos.y;
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.42, 0.6, 0.62), clamp(dd / 4.0, 0.0, 1.0));
            totalEmissiveRadiance += diffuseColor.rgb * caus(vWPos.xz, uTime) * 2.6 * uSunI * exp(-dd * 0.5);
          }`)}),this.terrain=new Y(e,m),this.terrain.receiveShadow=!0,this.scene.add(this.terrain)}buildWater(){let t=this.loc.waterSize||520,e=new Ve(t,t,160,160);e.rotateX(-Math.PI/2),e.translate(0,0,-t/2+200);let n=256,s=300,r=0,o=-130,a=new Uint8Array(n*n*4);for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=r+(h/(n-1)-.5)*s,d=o+(l/(n-1)-.5)*s,f=Math.min(12,Math.max(0,-Ze(u,d)))/12,g=(l*n+h)*4;a[g]=Math.round(f*255),a[g+3]=255}this.depthTex=new io(a,n,n,En),this.depthTex.magFilter=wn,this.depthTex.minFilter=wn,this.depthTex.needsUpdate=!0,this.Q.refl>0&&(this.reflRT=new Sn(256,256,{type:ti}),this.mirrorCam=new Ue),this.waterUniforms={uTime:{value:0},uCalm:{value:1},uSunDir:{value:new T(0,1,0)},uSunColor:{value:new tt},uTop:{value:new tt},uHor:{value:new tt},uDeep:{value:new tt},uShallow:{value:new tt},uFogColor:{value:new tt},uFogNear:{value:this.loc.fog[0]},uFogFar:{value:this.loc.fog[1]},uSpec:{value:1},uDay:{value:1},uDepthTex:{value:this.depthTex},uDepthRect:{value:new jt(r-s/2,o-s/2,s,s)},tReflect:{value:this.reflRT?this.reflRT.texture:null},uUseRefl:{value:this.reflRT?1:0},uTexMat:{value:new Nt}};let c=new De({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime; uniform float uCalm; uniform mat4 uTexMat;
        varying vec3 vWorld; varying vec4 vMirror;
        ${bf}
        void main(){
          vec4 wp = modelMatrix * vec4(position, 1.0);
          wp.y += waveH(wp.xz, uTime);
          vWorld = wp.xyz;
          vMirror = uTexMat * vec4(wp.x, 0.0, wp.z, 1.0);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:`uniform float uTime; uniform float uCalm; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uTop; uniform vec3 uHor;
        uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar; uniform float uSpec; uniform float uDay;
        uniform sampler2D uDepthTex; uniform vec4 uDepthRect; uniform sampler2D tReflect; uniform float uUseRefl;
        varying vec3 vWorld; varying vec4 vMirror;
        ${bf}
        float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
        float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
        void main(){
          vec2 p = vWorld.xz;
          vec2 g = waveG(p, uTime);
          // small-scale ripples (two scrolling noise layers) for a natural surface
          float e = 0.08;
          vec2 q1 = p * 1.7 + vec2(uTime * 0.35, uTime * 0.2);
          vec2 q2 = p * 3.9 - vec2(uTime * 0.25, -uTime * 0.4);
          float n0 = vnoise(q1) * 0.6 + vnoise(q2) * 0.4;
          float nx = vnoise(q1 + vec2(e, 0.0)) * 0.6 + vnoise(q2 + vec2(e, 0.0)) * 0.4;
          float nz = vnoise(q1 + vec2(0.0, e)) * 0.6 + vnoise(q2 + vec2(0.0, e)) * 0.4;
          g += vec2(nx - n0, nz - n0) / e * 0.035 * (0.6 + 0.4 * uCalm);
          vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float ndv = max(dot(N, V), 0.0);
          float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
          vec3 R = reflect(-V, N);
          float dist = length(cameraPosition.xz - vWorld.xz);

          vec3 refl;
          if (uUseRefl > 0.5) {
            vec2 ruv = vMirror.xy / vMirror.w + N.xz * (0.06 / (1.0 + dist * 0.02));
            refl = texture2D(tReflect, ruv).rgb;
          } else {
            refl = mix(uHor, uTop, pow(clamp(R.y, 0.0, 1.0), 0.5));
          }

          vec2 duv = (vWorld.xz - uDepthRect.xy) / uDepthRect.zw;
          float depth = (duv.x < 0.0 || duv.x > 1.0 || duv.y < 0.0 || duv.y > 1.0) ? 12.0 : texture2D(uDepthTex, duv).r * 12.0;
          float shallow = exp(-depth * 0.5);
          vec3 water = mix(uDeep, uShallow, shallow * 0.8 + 0.2 * exp(-dist / 40.0));
          // light scattering inside the water when looking through wave crests
          float sss = pow(max(dot(V, -uSunDir), 0.0), 4.0) * max(g.x + g.y, 0.0) * 3.0;
          water += uShallow * sss * uDay;
          vec3 col = mix(water, refl, clamp(fres, 0.0, 1.0));
          float sd = max(dot(R, uSunDir), 0.0);
          col += uSunColor * pow(sd, 400.0) * 6.0 * uSpec;

          // shoreline foam
          float fn = vnoise(p * 2.5 + uTime * 0.3);
          float foamBand = smoothstep(0.45, 0.0, depth) * smoothstep(0.35, 0.75, fn + 0.25 * sin(depth * 25.0 - uTime * 2.2));
          col = mix(col, vec3(0.92, 0.95, 0.96) * (0.25 + 0.75 * uDay), foamBand * 0.75);

          float a = clamp(0.5 + (1.0 - shallow) * 0.38 + fres * 0.6 + foamBand, 0.0, 0.98);
          float f = smoothstep(uFogNear, uFogFar, dist);
          col = mix(col, uFogColor, f);
          a = mix(a, 1.0, f);
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.water=new Y(e,c),this.water.renderOrder=5,this.scene.add(this.water)}buildTrees(){let t=this.loc.trees,e=Math.round(t.count*this.quality),n=Ya(t.snowy?"pineSnow":"pine",()=>gf(3,t.snowy)),s=Ya("leaf",()=>xf(5)),r=this.Q.refl===0,o=v=>this.Q.refl<.5?new $i({map:v,alphaTest:.45,side:se}):new _t({map:v,alphaTest:.45,side:se,roughness:.85,metalness:0}),a=o(n),c=o(s);for(let v of[a,c])v.onBeforeCompile=R=>{R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_begin>",`float faceDirection = gl_FrontFacing ? 1.0 : -1.0;
vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},v.customProgramCacheKey=()=>"treeNoFlip";a.shadowSide=c.shadowSide=se;let l=r?2:3,h=new en(Bh(6,11,l,.12),a,e),u=new en(Bh(9,9,l,.72),c,e),d=0,f=0,g=new Nt,x=new ge,p=new T,m=new T,_=new tt,y=0;for(;d+f<e&&y<e*20;){y++;let v=Math.random()*Math.PI*2,R=14+Math.pow(Math.random(),.8)*280,E=Ti.x+Math.cos(v)*R*1.2,A=Ti.z-50+Math.sin(v)*R,C=Ze(E,A);if(C<.9||C>34||Math.abs(E)<7&&A>-8&&A<30||Math.hypot(E-Ti.x,A-Ti.z)<14||this.nearSpot(E,A,7))continue;let b=.7+Math.random()*.9;if(x.setFromAxisAngle(m.set(0,1,0),Math.random()*6.28),p.set(b,b*(.85+Math.random()*.4),b),g.compose(m.set(E,C-.3,A),x,p),this.addCollider(E,A,.28+b*.22),Math.random()<t.pine){h.setMatrixAt(d,g);let M=.75+Math.random()*.3;_.setRGB(M*(.9+Math.random()*.1),M,M*(.88+Math.random()*.12)),h.setColorAt(d++,_)}else{u.setMatrixAt(f,g);let M=.8+Math.random()*.25;_.setRGB(M*(.85+Math.random()*.2),M,M*.85),Math.random()<t.autumn&&_.setRGB(2.1,1+Math.random()*.35,.3),u.setColorAt(f++,_)}}h.count=d,u.count=f;for(let v of[h,u])v.frustumCulled=!1,v.castShadow=!0,v.receiveShadow=!0,this.scene.add(v)}buildReeds(){let t=new Wt,e=[],n=4;for(let m=0;m<n;m++){let _=m/n,y=(m+1)/n,v=.035*(1-_),R=.035*(1-y),E=_*_*.25,A=y*y*.25;e.push(-v,_,E,v,_,E,-R,y,A,v,_,E,R,y,A,-R,y,A)}t.setAttribute("position",new Pt(e,3)),t.computeVertexNormals();let s=Math.round(2600*this.quality);this.reedUniforms={uTime:{value:0}};let r=new $i({color:"#ffffff",side:se});r.onBeforeCompile=m=>{m.uniforms.uTime=this.reedUniforms.uTime,m.vertexShader=`uniform float uTime;
`+m.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         vec4 wpos = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
         float sway = sin(uTime * 1.6 + wpos.x * 0.4 + wpos.z * 0.3) * 0.12 * position.y * position.y;
         transformed.x += sway; transformed.z += sway * 0.5;`)};let o=new en(t,r,s),a=new Nt,c=new ge,l=new T,h=new T,u=new tt,d=0,f=0,g=0,x=0,p=0;for(;d<s&&f<s*40;){if(f++,p<=0){let R=Math.random()*Math.PI*2;g=le.cx+Math.cos(R)*le.rx*(.93+Math.random()*.1),x=le.cz+Math.sin(R)*le.rz*(.93+Math.random()*.1),p=30+Math.random()*60}let m=g+(Math.random()-.5)*7,_=x+(Math.random()-.5)*7;p--;let y=Ze(m,_);if(y<-.9||y>.5||Math.abs(m)<6&&_>-12&&_<8||this.nearSpot(m,_,3.2))continue;let v=1.2+Math.random()*1.3;c.setFromAxisAngle(h.set(0,1,0),Math.random()*6.28),l.set(1,v,1),a.compose(h.set(m,y,_),c,l),o.setMatrixAt(d,a),u.setHSL(.17+Math.random()*.08,.45,.28+Math.random()*.15),o.setColorAt(d,u),d++}o.count=d,o.frustumCulled=!1,this.scene.add(o)}buildLilies(){let t=new gr(.45,14,.35,Math.PI*2-.35);t.rotateX(-Math.PI/2);let e=140,n=new en(t,new $i({color:"#ffffff",side:se}),e),s=an([new qi(.12,.14,8,1,!0).rotateX(Math.PI).translate(0,.08,0),new gn(.04,6,4).translate(0,.06,0)]),r=new en(s,new $i({color:"#ffffff",side:se}),40),o=new Nt,a=new ge,c=new T,l=new T,h=new tt,u=0,d=0,f=0;for(;u<e&&f<5e3;){f++;let g=Math.random()*Math.PI*2,x=.72+Math.random()*.24,p=le.cx+Math.cos(g)*le.rx*x,m=le.cz+Math.sin(g)*le.rz*x,_=Ze(p,m);if(!(_>-.5||_<-2.5)&&!(Math.abs(p)<5&&m>-16)&&!this.nearSpot(p,m,4))for(let y=0;y<4&&u<e;y++){let v=p+(Math.random()-.5)*3,R=m+(Math.random()-.5)*3,E=.6+Math.random()*.8;a.setFromAxisAngle(l.set(0,1,0),Math.random()*6.28),o.compose(l.set(v,.03,R),a,c.set(E,1,E)),n.setMatrixAt(u,o),h.setHSL(.28+Math.random()*.05,.55,.22+Math.random()*.1),n.setColorAt(u++,h),d<40&&Math.random()<.25&&(o.compose(l.set(v+.1,.03,R),a,c.set(1,1,1)),r.setMatrixAt(d,o),h.set(Math.random()<.5?"#f7c6d6":"#fbfbf4"),r.setColorAt(d++,h))}}n.count=u,r.count=d,this.lilies=n,this.scene.add(n,r)}buildPier(){let t=Sf(),e=new Ee,n=.62,s=[];for(let x=6;x>-8.2;x-=.32){let p=new ue(2.6+(Math.random()-.5)*.06,.07,.28);p.translate((Math.random()-.5)*.04,n+(Math.random()-.5)*.015,x),p.rotateY((Math.random()-.5)*.008),s.push(p)}let r=an(s),o=this.loc.pier;if(o==="concrete"){this.buildBreakwater();return}let a=new _t({map:t,color:o==="snowwood"?"#e4e8ec":"#b89270",roughness:.9});e.add(new Y(r,a));let c=[];for(let x=6;x>=-8.2;x-=3.5)for(let p of[-1.25,1.25]){let m=new xe(.11,.12,4.2,8);m.translate(p,n-2.15,x),c.push(m)}let l=[];for(let x of[-1.15,1.15]){let p=new ue(.12,.16,14.4);p.translate(x,n-.1,-1.1),l.push(p)}let h=new _t({map:t,color:"#6e563e",roughness:.95});e.add(new Y(an(c),h)),e.add(new Y(an(l),h));let u=new Y(new ue(.5,.26,.3),new _t({color:"#2f6e3a",roughness:.5}));u.position.set(-.8,n+.16,-6.2),u.rotation.y=.3,e.add(u);let d=new Y(new xe(.18,.15,.32,16,1,!0),new _t({color:"#c0c4c8",roughness:.35,metalness:.6,side:se}));d.position.set(.85,n+.19,-5.6),e.add(d);let f=new Y(new xe(.04,.05,1.6,6),h);f.position.set(-1.25,n+.8+.45,-4.5),e.add(f),this.lanternMat=new _t({color:"#ffd28a",emissive:"#ffb050",emissiveIntensity:0});let g=new Y(new gn(.1,12,8),this.lanternMat);g.position.set(-1.25,n+2.1,-4.5),e.add(g),this.lantern=new bi("#ffb862",0,14,1.6),this.lantern.position.copy(g.position),e.add(this.lantern),this.scene.add(e)}buildRocks(){let t=new La(1,0),e=260,n=new en(t,new _t({color:"#ffffff",roughness:.95,flatShading:!0}),e),s=new Nt,r=new ge,o=new T,a=new T,c=new tt,l=0,h=0,u=new tt(this.loc.palette.rock);for(;l<e&&h<2e4;){h++;let d=Ti.x+(Math.random()-.5)*260,f=Ti.z-Math.random()*230+20,g=Ze(d,f);if(g<-1.6||g>9||this.nearSpot(d,f,9)||Math.abs(d)<6&&f>-14&&f<12)continue;let x=.5+Math.pow(Math.random(),2)*3.2;r.setFromEuler(new Fe(Math.random()*3,Math.random()*3,Math.random()*3));let p=x*(.6+Math.random()*.5);s.compose(a.set(d,g+x*.2,f),r,o.set(x,p,x)),n.setMatrixAt(l,s),x*.2+p*.8>.45&&this.addCollider(d,f,x*1.02),c.copy(u).multiplyScalar(.75+Math.random()*.5),this.loc.trees.snowy&&Math.random()<.5&&c.set("#e8eef4"),n.setColorAt(l++,c)}n.count=l,n.frustumCulled=!1,this.scene.add(n)}buildWaterfall(){let t=le.cz-le.rz,e=19,n=new Ve(9,e+1,1,1),s={uTime:{value:0}},r=new De({uniforms:s,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){
          vec2 p = vec2(vUv.x * 14.0, vUv.y * 4.0 + uTime * 2.6);
          float s = n(p) * 0.6 + n(p * 2.3) * 0.4;
          vec3 col = mix(vec3(0.55,0.75,0.8), vec3(1.0), smoothstep(0.35, 0.8, s));
          float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          gl_FragColor = vec4(col, (0.55 + s * 0.4) * edge);
          #include <colorspace_fragment>
        }`}),o=new Y(n,r);o.position.set(0,e/2-.3,t-1.5),o.renderOrder=6,this.scene.add(o);let a=Za(),c=[];for(let l=0;l<10;l++){let h=new ba(new no({map:a,color:"#ffffff",transparent:!0,depthWrite:!1,opacity:.5}));h.position.set((Math.random()-.5)*8,.6,t+.5+Math.random()*2),h.userData.phase=Math.random()*6.28,c.push(h),this.scene.add(h)}this.animated.push((l,h)=>{s.uTime.value=h;for(let u of c){let d=(h*.8+u.userData.phase)%1,f=2+d*4;u.scale.set(f,f*.6,1),u.position.y=.4+d*1.5,u.material.opacity=(1-d)*.55}})}buildBreakwater(){let e=new _t({color:"#a8a8a2",roughness:.95}),n=new Y(new ue(3.4,5,24),e);n.position.set(0,.62-2.5,2),this.scene.add(n);let s=new Y(new ue(.3,.5,24),new _t({color:"#c4c4be",roughness:.9}));s.position.set(-1.55,.62+.25,2),this.scene.add(s);let r=new _t({color:"#2a2a2a",roughness:.6,metalness:.3});for(let c of[-8.6,-3]){let l=new Y(new xe(.14,.18,.4,12),r);l.position.set(1.3,.62+.2,c),this.scene.add(l)}let o=new Y(new ue(.55,.36,.34),new _t({color:"#2a6ab0",roughness:.4}));o.position.set(-.8,.62+.18,-6),o.rotation.y=.3,this.scene.add(o);let a=new Y(new ue(.57,.06,.36),new _t({color:"#f0f0f0",roughness:.4}));a.position.set(-.8,.62+.39,-6),a.rotation.y=.3,this.scene.add(a)}buildTetrapods(){let e=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].map(d=>{let f=new T(...d).normalize(),g=new xe(.22,.42,1.3,8);return g.translate(0,.65,0),g.applyQuaternion(new ge().setFromUnitVectors(new T(0,1,0),f)),g}),n=an(e),s=90,r=new en(n,new _t({color:"#ffffff",roughness:.95}),s),o=new Nt,a=new ge,c=new T,l=new T,h=new tt,u=0;for(let d of[-1,1])for(let f=0;f<s/2;f++){let g=12-Math.random()*22,x=d*(2.1+Math.random()*3.2),p=-1.6+Math.random()*1.6-Math.abs(x)*.15;a.setFromEuler(new Fe(Math.random()*6,Math.random()*6,Math.random()*6));let m=.9+Math.random()*.4;o.compose(l.set(x,p,g),a,c.set(m,m,m)),r.setMatrixAt(u,o),h.setHSL(.1,.05,.55+Math.random()*.15),r.setColorAt(u++,h)}r.count=u,this.scene.add(r)}buildLighthouse(){let t=new Ee,e=new _t({color:"#f2f2ee",roughness:.6}),n=new _t({color:"#c8281e",roughness:.6}),s=new Y(new xe(4,5,4,10),new _t({color:"#7a7670",roughness:1,flatShading:!0}));s.position.y=0,t.add(s);for(let l=0;l<4;l++){let h=new Y(new xe(1.35-(l+1)*.1,1.35-l*.1,3,16),l%2?n:e);h.position.y=3.5+l*3,t.add(h)}this.beaconMat=new _t({color:"#fff2b0",emissive:"#ffd36a",emissiveIntensity:1});let r=new Y(new xe(.8,.8,1.2,12),this.beaconMat);r.position.y=15.6,t.add(r);let o=new Y(new qi(1.1,1.2,12),n);o.position.y=16.8,t.add(o),this.beamMat=new on({color:"#fff4c0",transparent:!0,opacity:0,blending:Kn,depthWrite:!1,side:se,fog:!1});let a=new qi(6,70,16,1,!0);a.translate(0,-35,0),a.rotateZ(Math.PI/2);let c=new Y(a,this.beamMat);c.position.y=15.6,t.add(c),t.position.set(-42,0,-70),this.scene.add(t),this.animated.push(l=>{c.rotation.y+=l*.8})}buildBirds(){let t=new Wt;t.setAttribute("position",new Pt([0,0,-.12,0,0,.12,.9,0,.05],3)),t.computeVertexNormals();let e=new on({color:"#f4f4f4",side:se}),n=[];for(let s=0;s<7;s++){let r=new Ee,o=new Y(t,e),a=new Y(t,e);a.scale.x=-1;let c=new Y(new mr(.08,.35,3,6),e);c.rotation.z=Math.PI/2,c.rotation.y=Math.PI/2,r.add(o,a,c),r.userData={l:o,r:a,a:Math.random()*6.28,rad:15+Math.random()*25,cx:(Math.random()-.5)*50,cz:-30-Math.random()*40,y:9+Math.random()*10,sp:.2+Math.random()*.2,ph:Math.random()*6},r.scale.setScalar(1.4),n.push(r),this.scene.add(r)}this.animated.push((s,r)=>{for(let o of n){let a=o.userData;a.a+=a.sp*s,o.position.set(a.cx+Math.cos(a.a)*a.rad,a.y+Math.sin(r+a.ph)*.8,a.cz+Math.sin(a.a)*a.rad),o.rotation.y=-a.a;let c=Math.sin(r*7+a.ph)*.55;a.l.rotation.z=c,a.r.rotation.z=-c}})}buildIce(){let t=new xe(1,1,.25,7),e=70,n=new en(t,new _t({color:"#ffffff",roughness:.35,metalness:.05}),e),s=new Nt,r=new ge,o=new T,a=new T,c=new tt,l=0,h=0;for(;l<e&&h<5e3;){h++;let u=(Math.random()-.5)*120,d=-10-Math.random()*100;Ze(u,d)>-.6||Math.abs(u)<10&&d>-45||this.nearSpot(u,d,6)||(r.setFromAxisAngle(a.set(0,1,0),Math.random()*6.28),s.compose(a.set(u,.04,d),r,o.set(1+Math.random()*3.5,1,.8+Math.random()*2.5)),n.setMatrixAt(l,s),c.setHSL(.54,.35,.85+Math.random()*.12),n.setColorAt(l++,c))}n.count=l,this.scene.add(n)}buildSnow(){let e=new Float32Array(4200),n={x:60,y:30,z:70};for(let a=0;a<1400;a++)e[a*3]=(Math.random()-.5)*n.x,e[a*3+1]=Math.random()*n.y,e[a*3+2]=-Math.random()*n.z+5;let s=new Wt;s.setAttribute("position",new re(e,3));let r=new Qn({color:"#ffffff",size:.12,map:Za(),transparent:!0,depthWrite:!1,opacity:.9}),o=new jn(s,r);o.frustumCulled=!1,this.scene.add(o),this.animated.push((a,c)=>{for(let l=0;l<1400;l++)e[l*3+1]-=a*(.8+l%7*.12),e[l*3]+=Math.sin(c*.7+l)*a*.3,e[l*3+1]<-.2&&(e[l*3+1]=n.y);s.attributes.position.needsUpdate=!0})}buildClouds(){var s;let t=Ya("cloudNoise",()=>{let r=new Ge(Si(256,71,6,4));return r.wrapS=r.wrapT=On,r}),e=(s={lake:.47,valley:.44,sea:.5,glacier:.46}[this.loc.id])!=null?s:.47;this.cloudU={uNoise:{value:t},uTime:{value:0},uCov:{value:e},uCov0:e,uOff:{value:new rt(Math.random()*10,Math.random()*10)},uSunDir:{value:new T(0,1,0)},uSunCol:{value:new tt},uHor:{value:new tt},uTop:{value:new tt},uNight:{value:0}};let n=new De({uniforms:this.cloudU,side:Be,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform sampler2D uNoise; uniform float uTime; uniform float uCov; uniform vec2 uOff;
        uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uHor; uniform vec3 uTop; uniform float uNight;
        varying vec3 vW;
        float dens(vec2 p) {
          vec2 w = vec2(texture2D(uNoise, p * 0.31 + vec2(uTime * 0.0007, 0.13)).r,
                        texture2D(uNoise, p * 0.29 + vec2(0.57, uTime * 0.0006)).r) - 0.5;
          float n = texture2D(uNoise, p + w * 0.45).r * 0.62
                  + texture2D(uNoise, p * 2.9 + w * 0.3 + uTime * 0.0018).r * 0.26
                  + texture2D(uNoise, p * 7.7 - uTime * 0.0026).r * 0.12;
          return smoothstep(uCov, uCov + 0.2, n);
        }
        void main(){
          vec3 V = normalize(vW - cameraPosition);
          if (V.y < 0.015) discard;
          float t = (320.0 - cameraPosition.y) / V.y;
          vec2 xz = cameraPosition.xz + V.xz * t;
          float dist = t * length(V.xz);
          vec2 p = xz * 0.00042 + uOff + vec2(uTime * 0.0012, uTime * 0.0004);
          float d = dens(p);
          if (d < 0.01) discard;
          // self-shadowing: more cloud toward the sun means a darker underside
          float d2 = dens(p + normalize(uSunDir.xz + 1e-4) * 0.014);
          float lit = clamp(0.78 - (d2 - d) * 1.8 - d * 0.32, 0.0, 1.0);
          vec3 shade = mix(uTop, uHor, 0.6) * 0.55 + vec3(0.1);
          vec3 sunC = uSunCol / max(max(uSunCol.r, max(uSunCol.g, uSunCol.b)), 0.001);
          vec3 col = mix(shade, sunC * 1.12, lit);
          float sv = max(dot(V, uSunDir), 0.0);
          col += sunC * (pow(sv, 10.0) * 1.4 + pow(sv, 3.0) * 0.25) * (1.0 - d * 0.7); // silver lining
          col = mix(col, vec3(0.05, 0.06, 0.09) + uHor * 0.25, uNight * 0.9);
          float far = smoothstep(700.0, 2600.0, dist);
          col = mix(col, uHor, far * 0.75);
          gl_FragColor = vec4(col, d * (1.0 - far * 0.85) * 0.96);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.cloudDome=new Y(new gn(800,48,24,0,Math.PI*2,0,Math.PI*.5),n),this.cloudDome.renderOrder=-8,this.cloudDome.frustumCulled=!1,this.scene.add(this.cloudDome)}setHour(t){this.hour=(t%24+24)%24;let e=this.hour;if(this.night=Math.min(1,Math.max(0,1-Ki(4.8,6.2,e)+Ki(19.2,20.8,e))),Ji(e,"top",this.skyTop),Ji(e,"hor",this.skyHor),Ji(e,"sun",this.sunColor),Ji(e,"fog",this.fogColor),this.loc.skyTint){let d=new tt(this.loc.skyTint).multiplyScalar(Math.max(.15,1-this.night*.85));this.skyHor.lerp(d,.35),this.fogColor.lerp(d,.35)}let n=Ji(e,"si"),s=Ji(e,"amb"),r=(e-6)/12*Math.PI;this.sunDir.set(Math.cos(r)*.75,Math.sin(r),-.62).normalize();let o=(e-18)/12*Math.PI,a=new T(Math.cos(o)*.6,Math.max(Math.sin(o),.15),-.75).normalize(),c=1-Ki(4.8,6.2,e)+Ki(19.2,20.8,e);this.night=Math.min(1,Math.max(0,c));let l=this.sunDir.y>.02?this.sunDir:a;this.sun.position.copy(this.sun.target.position).addScaledVector(l,160),this.physSkyMat.uniforms.sunPosition.value.copy(this.sunDir),this.skyGain.value=.42*(1-this.night*.6),this.realScene.environmentIntensity=.3+(1-this.night)*1.1,this.causticU.uSunI.value=Math.max(0,this.sunDir.y)*(1-this.night),qa.value.copy(this.waterUniforms?this.waterUniforms.uShallow.value:this.fogColor),this.sun.color.copy(this.sunColor),this.sun.intensity=n,this.hemi.intensity=s*(this.Q.refl>=.5?.5:.95),this.hemi.color.copy(this.skyTop).lerp(new tt("#ffffff"),.45),this.hemi.groundColor.set(this.night>.5?"#141822":"#5a4c38"),this.realScene.fog.color.copy(this.fogColor),this.skyUniforms.uTop.value.copy(this.skyTop),this.skyUniforms.uHor.value.copy(this.skyHor),this.skyUniforms.uSunDir.value.copy(this.sunDir),this.skyUniforms.uSunColor.value.copy(this.sunColor),this.skyUniforms.uMoonDir.value.copy(a),this.skyUniforms.uNight.value=this.night,this.starMat.opacity=this.night*.9;let h=this.waterUniforms;if(h.uSunDir.value.copy(l),h.uSunColor.value.copy(this.sunColor).multiplyScalar(this.sunDir.y>.02?1:.35),h.uTop.value.copy(this.skyTop),h.uHor.value.copy(this.skyHor),Ji(e,"deep",h.uDeep.value),Ji(e,"shal",h.uShallow.value),this.loc.waterTint){let d=Math.min(1,Math.max(.12,n/2.8));h.uDeep.value.lerp(this.tmpColor.set(this.loc.waterTint.deep).multiplyScalar(d),.6),h.uShallow.value.lerp(this.tmpColor.set(this.loc.waterTint.shal).multiplyScalar(d),.6)}h.uFogColor.value.copy(this.fogColor),h.uDay.value=Math.min(1,n/2.2),qa.value.copy(h.uDeep.value).lerp(h.uShallow.value,.5);let u=this.cloudU;u.uSunDir.value.copy(this.sunDir.y>-.05?this.sunDir:a),u.uSunCol.value.copy(this.sunColor),u.uHor.value.copy(this.skyHor),u.uTop.value.copy(this.skyTop),u.uNight.value=this.night,this.lantern&&(this.lantern.intensity=this.night*3.2,this.lanternMat.emissiveIntensity=this.night*2.5),this.beaconMat&&(this.beaconMat.emissiveIntensity=.3+this.night*3,this.beamMat.opacity=this.night*.22)}update(t,e){this.time+=t,this.waterUniforms.uTime.value=this.time,this.waterUniforms.uCalm.value=this.calm,this.reedUniforms.uTime.value=this.time,this.causticU.uTime.value=this.time,e&&this.setHour(this.hour+e);for(let n of this.animated)n(t,this.time);this.cloudU.uTime.value=this.time,this.cloudU.uCov.value=this.cloudU.uCov0+Math.sin(this.time*.004+this.cloudU.uOff.value.x)*.07}waterHeight(t,e){return Ts(t,e,this.time,this.calm)}};var wr=[{id:"lake",name:"\uACE0\uC694\uD55C \uD638\uC218",icon:"\u{1F3DE}\uFE0F",price:0,water:"fresh",desc:"\uC5F0\uC78E\uACFC \uAC08\uB300\uAC00 \uC6B0\uAC70\uC9C4 \uD3C9\uD654\uB85C\uC6B4 \uD638\uC218. \uBD95\uC5B4\xB7\uC789\uC5B4\uBD80\uD130 \uC804\uC124\uC758 \uD669\uAE08 \uBE44\uB2E8\uC789\uC5B4\uAE4C\uC9C0.",card:"linear-gradient(160deg,#2f6f4a,#1c4a6a 60%,#0e2a3a)",basin:{cx:0,cz:-52,rx:72,rz:52,depth:6.8,shoreRise:16,mtn:70,mtnStart:.45,noise:.16},palette:{deep:"#22301e",mud:"#3d3a26",sand:"#b9a57a",grass:"#4f7a32",grass2:"#7a8c3a",rock:"#77726a",snow:"#eef2f6",snowLine:38},trees:{count:900,pine:.62,autumn:.12,snowy:!1},reeds:!0,lilies:!0,pier:"wood",waterTint:null,calm:1,fog:[60,760],spots:[{id:"pier",kind:"pier",name:"\uB098\uBB34 \uC794\uAD50",icon:"\u{1FAB5}",desc:"\uD638\uC218 \uB0A8\uCABD\uC758 \uB09A\uC2DC \uC794\uAD50. \uC774\uAC83\uC800\uAC83 \uACE0\uB974\uAC8C \uB09A\uC778\uB2E4."},{id:"reeds",kind:"shore",name:"\uAC08\uB300 \uBB3C\uAC00",icon:"\u{1F33E}",ang:Math.PI/2+1.05,desc:"\uAC08\uB300\uC640 \uC5F0\uC78E \uC0AC\uC774\uC758 \uC595\uC740 \uBB3C\uAC00. \uD53C\uB77C\uBBF8\xB7\uBD95\uC5B4 \uAC19\uC740 \uC595\uC740 \uBB3C \uC5B4\uC885\uC774 \uC798 \uBB38\uB2E4.",bonus:{zoneShift:-1}},{id:"rock",kind:"rock",name:"\uB3D9\uCABD \uBC14\uC704 \uACF6",icon:"\u{1FAA8}",ang:.3,desc:"\uD638\uC218\uB85C \uD280\uC5B4\uB098\uC628 \uBC14\uC704 \uB05D. \uBC1C\uBC11\uBD80\uD130 \uAE4A\uC5B4\uC11C \uBC30\uC2A4\xB7\uBA54\uAE30\uAC00 \uC228\uC5B4 \uC788\uB2E4.",bonus:{zoneShift:1,rare:1.15}},{id:"boat",kind:"boat",name:"\uD638\uC218 \uD55C\uAC00\uC6B4\uB370 \uBCF4\uD2B8",icon:"\u{1F6A3}",ang:Math.PI/2,e:.32,price:150,desc:"\uB178\uB97C \uC800\uC5B4 \uD638\uC218 \uC911\uC2EC\uC73C\uB85C. \uAE4A\uC740 \uACF3\uC758 \uD070 \uBB3C\uACE0\uAE30\uB97C \uB178\uB9B0\uB2E4.",bonus:{zoneShift:1,size:1.35,rare:1.25}}],extras:[]},{id:"valley",name:"\uC548\uAC1C \uACC4\uACE1",icon:"\u{1F3D4}\uFE0F",price:200,water:"fresh",desc:"\uD3ED\uD3EC\uAC00 \uC3DF\uC544\uC9C0\uB294 \uAE4A\uC740 \uD611\uACE1\uC758 \uC5D0\uBA54\uB784\uB4DC\uBE5B \uC18C(\u6CBC). \uC0B0\uCC9C\uC5B4\uC640 \uADC0\uD55C \uC5F4\uBAA9\uC5B4\uAC00 \uC0B0\uB2E4.",card:"linear-gradient(160deg,#4a6a5a,#1f6a62 55%,#0c2a2a)",basin:{cx:0,cz:-72,rx:30,rz:70,depth:5.5,shoreRise:30,mtn:120,mtnStart:.22,noise:.1,cliff:!0},palette:{deep:"#18281e",mud:"#3a3a30",sand:"#8a8478",grass:"#3f6a2c",grass2:"#56702e",rock:"#6a6862",snow:"#eef2f6",snowLine:60},trees:{count:1100,pine:.85,autumn:.05,snowy:!1},reeds:!1,lilies:!1,pier:"wood",waterTint:{deep:"#0b3a36",shal:"#2f8a76"},calm:.55,fog:[40,560],spots:[{id:"pier",kind:"pier",name:"\uACC4\uACE1 \uC785\uAD6C \uC794\uAD50",icon:"\u{1FAB5}",desc:"\uACC4\uACE1 \uB0A8\uCABD \uB05D\uC758 \uC791\uC740 \uC794\uAD50."},{id:"rock",kind:"rock",name:"\uC808\uBCBD \uC544\uB798 \uB108\uB7ED\uBC14\uC704",icon:"\u{1FAA8}",ang:.15,desc:"\uD611\uACE1 \uBCBD \uC544\uB798 \uD3C9\uD3C9\uD55C \uBC14\uC704. \uB9DE\uC740\uD3B8 \uBB3C\uC0B4 \uC18D\uC5D0 \uC0B0\uCC9C\uC5B4\uAC00 \uB178\uB2CC\uB2E4.",bonus:{zoneShift:1,rare:1.1}},{id:"falls",kind:"rock",name:"\uD3ED\uD3EC \uC18C(\u6CBC)",icon:"\u{1F4A6}",ang:Math.PI+.75,turn:-.35,desc:"\uD3ED\uD3EC\uAC00 \uB5A8\uC5B4\uC9C0\uB294 \uAE4A\uC740 \uC18C. \uADC0\uD55C \uC5F4\uBAA9\uC5B4\uAC00 \uC228\uC5B4 \uC788\uB2E4.",bonus:{zoneShift:1,rare:1.35,size:1.15}}],extras:["rocks","waterfall"]},{id:"sea",name:"\uD478\uB978 \uBC14\uB2E4 \uBC29\uD30C\uC81C",icon:"\u{1F30A}",price:600,water:"sea",desc:"\uC218\uD3C9\uC120\uC774 \uD3BC\uCCD0\uC9C4 \uBC29\uD30C\uC81C. \uACE0\uB4F1\uC5B4\xB7\uC6B0\uB7ED\uBD80\uD130 \uBC14\uB2E4\uC758 \uD0C4\uD658 \uCC38\uB2E4\uB791\uC5B4\uAE4C\uC9C0 \uB178\uB9B4 \uC218 \uC788\uB2E4.",card:"linear-gradient(160deg,#4aa0d0,#1a5a9a 55%,#0a2448)",basin:{cx:0,cz:-520,rx:520,rz:520,depth:14,shoreRise:90,mtn:400,mtnStart:.12,noise:.006},palette:{deep:"#1e2a2a",mud:"#5a5440",sand:"#d2c29a",grass:"#5a7a38",grass2:"#7a8a40",rock:"#7a7670",snow:"#eef2f6",snowLine:60},trees:{count:260,pine:.75,autumn:0,snowy:!1},reeds:!1,lilies:!1,pier:"concrete",waterTint:{deep:"#0a3a6e",shal:"#1d7aa0"},calm:1.7,fog:[140,950],waterSize:1500,spots:[{id:"pier",kind:"pier",name:"\uBC29\uD30C\uC81C \uB05D",icon:"\u{1F9F1}",desc:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC\uAC00 \uC313\uC778 \uBC29\uD30C\uC81C \uB05D."},{id:"rock",kind:"rock",name:"\uAC2F\uBC14\uC704",icon:"\u{1FAA8}",ang:Math.PI/2+.14,desc:"\uD30C\uB3C4\uAC00 \uBD80\uC11C\uC9C0\uB294 \uAC2F\uBC14\uC704. \uC6B0\uB7ED\xB7\uAC10\uC131\uB3D4 \uAC19\uC740 \uBC14\uC704 \uC5B4\uC885\uC774 \uC798 \uB09A\uC778\uB2E4.",bonus:{rare:1.2}},{id:"boat",kind:"boat",name:"\uBA3C\uBC14\uB2E4 \uB09A\uC2EF\uBC30",icon:"\u{1F6A4}",ang:Math.PI/2,e:.88,price:400,desc:"\uBC30\uB97C \uD0C0\uACE0 \uBA3C\uBC14\uB2E4\uB85C. \uCC38\uB3D4\xB7\uB2E4\uB791\uC5B4 \uAC19\uC740 \uB300\uBB3C\uC744 \uB178\uB9B0\uB2E4.",bonus:{zoneShift:1,size:1.4,rare:1.35}}],extras:["tetrapods","lighthouse","birds"]},{id:"glacier",name:"\uC124\uC0B0 \uBE59\uD558\uD638",icon:"\u2744\uFE0F",price:1500,water:"fresh",desc:"\uB208 \uB36E\uC778 \uBD09\uC6B0\uB9AC\uC5D0 \uB458\uB7EC\uC2F8\uC778 \uC5BC\uC74C \uD638\uC218. \uBE59\uC5B4\uC640 \uACE4\uB4E4\uB9E4\uAE30, \uADF8\uB9AC\uACE0 \uACE0\uB300\uC758 \uCCA0\uAC11\uC0C1\uC5B4\uAC00 \uC7A0\uB4E4\uC5B4 \uC788\uB2E4.",card:"linear-gradient(160deg,#c8dcec,#4a8aa8 55%,#12304a)",basin:{cx:0,cz:-50,rx:62,rz:48,depth:7.5,shoreRise:20,mtn:110,mtnStart:.3,noise:.14},palette:{deep:"#1a2a30",mud:"#3a4a50",sand:"#a4aeb4",grass:"#e6edf3",grass2:"#c9d6e0",rock:"#6d7880",snow:"#f4f8fb",snowLine:6},trees:{count:650,pine:1,autumn:0,snowy:!0},reeds:!1,lilies:!1,pier:"snowwood",waterTint:{deep:"#0a3550",shal:"#3a90a8"},calm:.45,fog:[60,700],skyTint:"#d0e0f0",spots:[{id:"pier",kind:"pier",name:"\uB208 \uB36E\uC778 \uC794\uAD50",icon:"\u{1FAB5}",desc:"\uD638\uC22B\uAC00\uC758 \uB208 \uB36E\uC778 \uC794\uAD50."},{id:"ice",kind:"ice",name:"\uC5BC\uC74C \uC704",icon:"\u{1F9CA}",ang:Math.PI/2-.9,e:.74,price:200,desc:"\uD638\uC218\uC5D0 \uB72C \uB450\uAEBC\uC6B4 \uC5BC\uC74C\uD310 \uC704. \uBE59\uC5B4 \uB5BC\uAC00 \uBAB0\uB824\uB4E0\uB2E4.",bonus:{rare:1.15,zoneShift:1}},{id:"rock",kind:"rock",name:"\uC11C\uCABD \uBE59\uD1F4\uC11D",icon:"\u{1FAA8}",ang:Math.PI+.2,desc:"\uBE59\uD558\uAC00 \uB0A8\uAE34 \uBC14\uC704 \uB354\uBBF8. \uCC28\uAC00\uC6B4 \uAE4A\uC740 \uBB3C\uC758 \uACE4\uB4E4\uB9E4\uAE30\uB97C \uB178\uB9B0\uB2E4.",bonus:{zoneShift:1,size:1.2}}],extras:["ice","snow","rocks"]}];function ii(i){return wr.find(t=>t.id===i)||wr[0]}var Ai=[null,{name:"\uC77C\uBC18",color:"#d4d4d4",stars:1,weight:100},{name:"\uB9C8\uBC95",color:"#7f8fff",stars:2,weight:42},{name:"\uD76C\uADC0",color:"#ffd94a",stars:3,weight:16},{name:"\uC804\uC124",color:"#ff8a1e",stars:4,weight:5},{name:"\uACE0\uC720",color:"#c9ad78",stars:5,weight:1.4}],xn=[{id:"pale_chub",locs:["lake","valley"],name:"\uD53C\uB77C\uBBF8",en:"Pale chub",rarity:1,len:[8,16],k:.01,power:.18,speed:1.4,stamina:.5,wary:.6,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"\uB9D1\uC740 \uD558\uCC9C\uACFC \uD638\uC218 \uAC00\uC7A5\uC790\uB9AC\uC5D0 \uBB34\uB9AC\uC9C0\uC5B4 \uC0AC\uB294 \uC791\uC740 \uBB3C\uACE0\uAE30. \uBC88\uC2DD\uAE30 \uC218\uCEF7\uC740 \uD654\uB824\uD55C \uD63C\uC778\uC0C9\uC744 \uB764\uB2E4.",shape:{h:.22,w:.11,a:.75,b:.65,ped:.22,tf:.2,asym:.05,tail:"fork"},colors:{back:"#6f8a8c",side:"#c9d6d8",belly:"#f4f1ee",fin:"#d98a7a"},pattern:{type:"bars",color:"#4f7fa8",count:9,alpha:.5,tint:"#e58c8c"},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.6,.8,.1,.04,.3]]}},{id:"bluegill",locs:["lake"],name:"\uBE14\uB8E8\uAE38",en:"Bluegill",rarity:1,len:[10,24],k:.026,power:.3,speed:1,stamina:.7,wary:.3,hours:[[6,21]],zone:"near",minRod:0,price:5,desc:"\uB465\uAE00\uB113\uC801\uD55C \uBAB8\uC5D0 \uC544\uAC00\uBBF8 \uB69C\uAED1 \uB05D\uC758 \uAC80\uD478\uB978 \uBC18\uC810\uC774 \uD2B9\uC9D5. \uBA39\uC131\uC774 \uC88B\uC544 \uC27D\uAC8C \uB09A\uC778\uB2E4.",shape:{h:.5,w:.13,a:.85,b:.55,ped:.2,tf:.17,asym:0,tail:"round"},colors:{back:"#3c5a4a",side:"#7d8f6a",belly:"#e9b65a",fin:"#5d6b52"},pattern:{type:"bars",color:"#2c3b33",count:7,alpha:.45,gillSpot:"#122040"},fins:{dorsal:[[.3,.82,.16,.02,.9]],anal:[[.55,.85,.13,.02,.8]]}},{id:"crucian",locs:["lake"],name:"\uBD95\uC5B4",en:"Crucian carp",rarity:1,len:[15,42],k:.021,power:.45,speed:.9,stamina:.9,wary:.45,hours:[[4,9],[16,23]],zone:"mid",minRod:0,price:6,desc:"\uD55C\uAD6D \uBBFC\uBB3C\uB09A\uC2DC\uC758 \uB300\uD45C \uC5B4\uC885. \uD669\uAE08\uBE5B \uBE44\uB298\uC774 \uCD18\uCD18\uD558\uACE0, \uC774\uB978 \uC544\uCE68\uACFC \uD574\uC9C8\uB158\uC5D0 \uC785\uC9C8\uC774 \uC7A6\uB2E4.",shape:{h:.4,w:.15,a:.8,b:.55,ped:.24,tf:.18,asym:.08,tail:"fork"},colors:{back:"#5a5a30",side:"#b59a4a",belly:"#efe0a8",fin:"#7a6a3a"},pattern:{type:"none",scales:1},fins:{dorsal:[[.3,.7,.13,.02,.45]],anal:[[.62,.78,.1,.03,.4]]}},{id:"carp",locs:["lake"],name:"\uC789\uC5B4",en:"Common carp",rarity:2,len:[40,95],k:.016,power:1.05,speed:.9,stamina:1.4,wary:.5,hours:[[0,24]],zone:"mid",minRod:1,price:4,desc:"\uB450 \uC30D\uC758 \uC218\uC5FC\uACFC \uD07C\uC9C1\uD55C \uBE44\uB298\uC744 \uAC00\uC9C4 \uD638\uC218\uC758 \uD130\uC90F\uB300\uAC10. \uD798\uC774 \uC138\uC11C \uC624\uB798 \uBC84\uD2F4\uB2E4.",shape:{h:.3,w:.15,a:.85,b:.6,ped:.22,tf:.18,asym:.1,tail:"fork"},colors:{back:"#4a4228",side:"#a8863e",belly:"#e8d39a",fin:"#8a5a2e"},pattern:{type:"none",scales:1.4},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.06}},{id:"bass",locs:["lake"],name:"\uBC30\uC2A4",en:"Largemouth bass",rarity:2,len:[25,62],k:.015,power:.85,speed:1.3,stamina:1,wary:.25,hours:[[5,11],[15,21]],zone:"near",minRod:0,price:6,jump:.5,desc:"\uD070 \uC785\uC73C\uB85C \uBB34\uC5C7\uC774\uB4E0 \uC0BC\uD0A4\uB294 \uD3EC\uC2DD\uC790. \uAC78\uB9AC\uBA74 \uC218\uBA74 \uC704\uB85C \uD280\uC5B4\uC624\uB974\uBA70 \uBC14\uB298\uC744 \uD138\uC5B4\uB0B4\uB824 \uD55C\uB2E4.",shape:{h:.27,w:.14,a:.8,b:.6,ped:.24,tf:.17,asym:.05,tail:"round"},colors:{back:"#344a24",side:"#7d9150",belly:"#eef0d8",fin:"#5f6e3a"},pattern:{type:"stripe",color:"#22301a",alpha:.75},fins:{dorsal:[[.3,.5,.13,.02,.4],[.52,.75,.12,.01,.6]],anal:[[.62,.8,.1,.02,.6]]},bigMouth:!0},{id:"masu",locs:["valley","glacier"],name:"\uC0B0\uCC9C\uC5B4",en:"Cherry salmon",rarity:2,len:[20,38],k:.011,power:.55,speed:1.6,stamina:.8,wary:.7,hours:[[4,10],[16,20]],zone:"far",minRod:0,price:14,desc:"\uCC28\uAC00\uC6B4 \uACC4\uACE1\uBB3C\uC5D0 \uC0AC\uB294 \uC1A1\uC5B4\uB958. \uC606\uAD6C\uB9AC\uC758 \uD0C0\uC6D0\uD615 \uD30C \uB9C8\uD06C(parr mark)\uAC00 \uC544\uB984\uB2F5\uB2E4.",shape:{h:.22,w:.12,a:.8,b:.6,ped:.2,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a5a52",side:"#b9c3b4",belly:"#f3f0ea",fin:"#8c9488"},pattern:{type:"parr",color:"#3a4a5a",alpha:.6,spots:"#2b2b2b"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"trout",locs:["valley","glacier"],name:"\uBB34\uC9C0\uAC1C\uC1A1\uC5B4",en:"Rainbow trout",rarity:2,len:[30,72],k:.012,power:.9,speed:1.7,stamina:1,wary:.5,hours:[[4,12],[15,20]],zone:"far",minRod:1,price:9,jump:.35,desc:"\uC606\uAD6C\uB9AC\uC5D0 \uBD84\uD64D\uBE5B \uBB34\uC9C0\uAC1C \uB760\uC640 \uAC80\uC740 \uC810\uC774 \uD769\uBFCC\uB824\uC838 \uC788\uB2E4. \uBE60\uB974\uACE0 \uB0A0\uB835\uD55C \uD30C\uC774\uD130.",shape:{h:.23,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#3e5640",side:"#c0c6b0",belly:"#f2efe8",fin:"#8a8f78"},pattern:{type:"spots",color:"#1e1e1e",band:"#e0708a",density:1},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"mandarin",locs:["lake","valley"],name:"\uC3D8\uAC00\uB9AC",en:"Mandarin fish",rarity:3,len:[20,52],k:.016,power:.95,speed:1.2,stamina:1.1,wary:.85,hours:[[18,24],[0,6]],zone:"mid",minRod:1,price:30,desc:"\uD45C\uBC94\uCC98\uB7FC \uC5BC\uB8E9\uC9C4 \uBB34\uB2AC\uB97C \uAC00\uC9C4 '\uBBFC\uBB3C\uC758 \uC81C\uC655'. \uACBD\uACC4\uC2EC\uC774 \uAC15\uD574 \uCC54\uC9C8 \uD0C0\uC774\uBC0D\uC774 \uB9E4\uC6B0 \uC9E7\uB2E4.",shape:{h:.3,w:.14,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#6a5a28",side:"#cdb062",belly:"#f2e6bc",fin:"#a08a40"},pattern:{type:"leopard",color:"#2a2212",alpha:.85},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0},{id:"catfish",locs:["lake"],name:"\uBA54\uAE30",en:"Far Eastern catfish",rarity:3,len:[40,105],k:.008,power:1.25,speed:.8,stamina:1.6,wary:.2,hours:[[19,24],[0,5]],zone:"mid",minRod:1,price:10,desc:"\uB113\uC801\uD55C \uBA38\uB9AC\uC640 \uAE34 \uC218\uC5FC\uC744 \uAC00\uC9C4 \uC57C\uD589\uC131 \uD3EC\uC2DD\uC790. \uBB35\uC9C1\uD558\uAC8C \uBC14\uB2E5\uC73C\uB85C \uD30C\uACE0\uB4E0\uB2E4.",shape:{h:.17,w:.17,a:.55,b:.5,ped:.15,tf:.12,asym:-.25,tail:"round",flatHead:!0},colors:{back:"#2e3028",side:"#5b5c4c",belly:"#d8d4c4",fin:"#3a3a32"},pattern:{type:"mottle",color:"#1f2018",alpha:.5,scales:0},fins:{dorsal:[[.25,.3,.06,.01,.5]],anal:[[.4,.98,.06,0,1]]},barbels:{n:4,len:.28},swimEel:.35},{id:"snakehead",locs:["lake"],name:"\uAC00\uBB3C\uCE58",en:"Snakehead",rarity:3,len:[50,95],k:.01,power:1.35,speed:1.2,stamina:1.4,wary:.4,hours:[[0,24]],zone:"near",minRod:2,price:12,jump:.2,desc:"\uBC40\uCC98\uB7FC \uAE34 \uBAB8\uACFC \uC5BC\uB8E9\uBB34\uB2AC\uB97C \uAC00\uC9C4 \uACF5\uACA9\uC801\uC778 \uD3EC\uC2DD\uC790. \uC5C4\uCCAD\uB09C \uC21C\uAC04 \uD798\uC744 \uB0B8\uB2E4.",shape:{h:.17,w:.13,a:.6,b:.45,ped:.3,tf:.12,asym:0,tail:"round"},colors:{back:"#2c3326",side:"#7c7e60",belly:"#dcd8c0",fin:"#45483a"},pattern:{type:"blotch",color:"#181a12",alpha:.8},fins:{dorsal:[[.28,.98,.07,0,1]],anal:[[.5,.98,.06,0,1]]},swimEel:.4},{id:"eel",locs:["lake","valley"],name:"\uBC40\uC7A5\uC5B4",en:"Japanese eel",rarity:3,len:[50,105],k:.0035,power:.9,speed:1.1,stamina:1.3,wary:.5,hours:[[20,24],[0,4]],zone:"far",minRod:1,price:40,desc:"\uAE4A\uC740 \uBC14\uB2E4\uC5D0\uC11C \uD0DC\uC5B4\uB098 \uAC15\uC744 \uAC70\uC2AC\uB7EC \uC624\uB974\uB294 \uC2E0\uBE44\uD55C \uBB3C\uACE0\uAE30. \uAFC8\uD2C0\uB300\uBA70 \uC904\uC744 \uAC10\uB294\uB2E4.",shape:{h:.075,w:.07,a:.45,b:.25,ped:.35,tf:0,asym:0,tail:"none"},colors:{back:"#232a20",side:"#4b5534",belly:"#e8e2c0",fin:"#3e4a30"},pattern:{type:"none",scales:0},fins:{dorsal:[[.35,1,.035,0,1]],anal:[[.48,1,.03,0,1]]},swimEel:1},{id:"salmon",locs:["sea"],aspect:"\uADC0\uD5A5\uC758 \uBCF8\uB2A5: \uD0DC\uC5B4\uB09C \uAC15\uC758 \uB0C4\uC0C8\uB97C \uAE30\uC5B5\uD574 \uC218\uCC9C km\uB97C \uD5E4\uC5C4\uCCD0 \uB3CC\uC544\uC628\uB2E4.",name:"\uC5F0\uC5B4",en:"Chum salmon",rarity:4,len:[60,100],k:.011,power:1.6,speed:1.8,stamina:1.5,wary:.5,hours:[[4,10],[16,19]],zone:"far",minRod:2,price:16,jump:.3,desc:"\uACE0\uD5A5\uC758 \uAC15\uC73C\uB85C \uB3CC\uC544\uC628 \uC740\uBE5B \uC5EC\uD589\uC790. \uD3ED\uBC1C\uC801\uC778 \uC9C8\uC8FC\uB85C \uC904\uC744 \uD480\uC5B4\uB0B8\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"fork"},colors:{back:"#334a5a",side:"#b7c2c8",belly:"#f6f6f4",fin:"#5c6c74"},pattern:{type:"bars",color:"#7a4a5a",count:6,alpha:.3,wavy:!0},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"sturgeon",locs:["glacier"],aspect:"\uACE0\uB300\uC758 \uAC11\uC8FC: 1\uC5B5 \uB144 \uB3D9\uC548 \uBCC0\uD558\uC9C0 \uC54A\uC740 \uBF08\uD310\uC774 \uBAA8\uB4E0 \uBC14\uB298\uC744 \uD295\uACA8\uB0B8\uB2E4.",name:"\uCCA0\uAC11\uC0C1\uC5B4",en:"Sturgeon",rarity:5,len:[100,240],k:.0065,power:2.6,speed:.9,stamina:2.4,wary:.35,hours:[[0,24]],zone:"far",minRod:3,price:20,desc:"\uACF5\uB8E1 \uC2DC\uB300\uBD80\uD130 \uC0B4\uC544\uC628 \uAC11\uC637 \uBB3C\uACE0\uAE30. \uB4F1\uACFC \uC606\uAD6C\uB9AC\uC5D0 \uBF08\uD310\uC774 \uC904\uC9C0\uC5B4 \uC788\uB2E4. \uCD5C\uACE0\uAE09 \uB09A\uC2EF\uB300\uAC00 \uD544\uC694\uD558\uB2E4.",shape:{h:.13,w:.13,a:1.15,b:.7,ped:.18,tf:.16,asym:-.15,tail:"hetero",snout:!0},colors:{back:"#3e4850",side:"#7a8890",belly:"#e4e6e2",fin:"#4e5a62"},pattern:{type:"none",scales:0},fins:{dorsal:[[.72,.84,.09,.03,.5]],anal:[[.74,.84,.07,.03,.5]]},barbels:{n:4,len:.05,under:!0},scutes:!0},{id:"koi",locs:["lake"],aspect:"\uD669\uAE08\uC758 \uCD95\uBCF5: \uC774 \uBB3C\uACE0\uAE30\uB97C \uBCF8 \uB09A\uC2DC\uAFBC\uC5D0\uAC8C\uB294 \uC77C \uB144 \uB0B4\uB0B4 \uD589\uC6B4\uC774 \uB530\uB978\uB2E4\uACE0 \uC804\uD574\uC9C4\uB2E4.",name:"\uD669\uAE08 \uBE44\uB2E8\uC789\uC5B4",en:"Golden koi",rarity:5,len:[50,92],k:.016,power:1.4,speed:.9,stamina:1.6,wary:.6,hours:[[5,8],[17,20]],zone:"mid",minRod:2,price:120,desc:"\uD574\uB730\uB158\uACFC \uD574\uC9C8\uB158\uC5D0\uB9CC \uBAA8\uC2B5\uC744 \uB4DC\uB7EC\uB0B8\uB2E4\uB294 \uD638\uC218\uC758 \uC804\uC124. \uAE08\uBE5B \uBE44\uB298\uC774 \uD587\uBE5B\uC5D0 \uBC18\uC9DD\uC778\uB2E4.",shape:{h:.29,w:.15,a:.85,b:.6,ped:.22,tf:.2,asym:.1,tail:"fork"},colors:{back:"#f0a020",side:"#ffd24a",belly:"#fff4cc",fin:"#ffcf6a"},pattern:{type:"koi",color:"#e0401c",alpha:.95,scales:1.2},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.05},metallic:!0},{id:"minnow",name:"\uBC84\uB4E4\uCE58",en:"Chinese minnow",rarity:1,locs:["valley"],len:[6,14],k:.01,power:.15,speed:1.3,stamina:.5,wary:.5,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"1\uAE09\uC218 \uACC4\uACE1\uC758 \uD130\uC90F\uB300\uAC10. \uBC14\uC704 \uD2C8\uC744 \uC7AC\uBE60\uB974\uAC8C \uC624\uAC00\uBA70 \uBB34\uC5C7\uC774\uB4E0 \uCABC\uC544 \uBA39\uB294\uB2E4.",shape:{h:.2,w:.12,a:.75,b:.65,ped:.25,tf:.18,asym:.03,tail:"fork"},colors:{back:"#5a5a40",side:"#a39a72",belly:"#e8e2cc",fin:"#8a8460"},pattern:{type:"mottle",color:"#2e2a1c",alpha:.45,scales:.5},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]}},{id:"aucha",name:"\uAEBD\uC9C0",en:"Korean aucha perch",rarity:1,locs:["valley"],len:[10,22],k:.02,power:.35,speed:1.1,stamina:.8,wary:.4,hours:[[5,10],[16,22]],zone:"near",minRod:0,price:7,desc:"\uD55C\uAD6D\uC5D0\uB9CC \uC0AC\uB294 \uACE0\uC720\uC885. \uC544\uAC00\uBBF8 \uB69C\uAED1\uC758 \uD478\uB978 \uD14C\uB450\uB9AC \uBC18\uC810\uC774 \uB208\uCC98\uB7FC \uBCF4\uC778\uB2E4.",shape:{h:.32,w:.13,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#4a4030",side:"#8a7a58",belly:"#d8ccaa",fin:"#6a5a3e"},pattern:{type:"bars",color:"#2a2418",count:8,alpha:.5,gillSpot:"#1e3a5a"},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0},{id:"lenok",name:"\uC5F4\uBAA9\uC5B4",en:"Manchurian trout",rarity:4,locs:["valley"],len:[30,72],k:.011,power:1.15,speed:1.6,stamina:1.3,wary:.65,hours:[[4,10],[16,20]],zone:"far",minRod:1,price:26,desc:"\uB208\uC5D0 \uC5F4\uC774 \uB9CE\uC544 \uCC28\uAC00\uC6B4 \uBB3C\uC744 \uCC3E\uC544 \uB2E4\uB2CC\uB2E4\uB294 \uACC4\uACE1\uC758 \uC740\uC790. \uAE4A\uC740 \uC18C(\u6CBC)\uC5D0\uB9CC \uBAA8\uC2B5\uC744 \uB4DC\uB7EC\uB0B8\uB2E4.",aspect:"\uB0C9\uB958\uC758 \uC218\uD638\uC790: \uC218\uC628\uC774 20\uB3C4\uB97C \uB118\uB294 \uBB3C\uC5D0\uB294 \uACB0\uCF54 \uBA38\uBB34\uB974\uC9C0 \uC54A\uB294\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a3a2e",side:"#b08a6a",belly:"#efe4d4",fin:"#9a6a4e"},pattern:{type:"spots",color:"#1a1410",density:.6,band:"#c06a5a"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"mackerel",name:"\uACE0\uB4F1\uC5B4",en:"Chub mackerel",rarity:1,locs:["sea"],len:[20,45],k:.009,power:.45,speed:1.9,stamina:.7,wary:.3,hours:[[4,11],[15,21]],zone:"mid",minRod:0,price:6,desc:"\uB4F1\uC758 \uD478\uB978 \uBB3C\uACB0\uBB34\uB2AC\uAC00 \uD2B9\uC9D5\uC778 \uAD6D\uBBFC \uC0DD\uC120. \uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uBE60\uB974\uAC8C \uD68C\uC720\uD55C\uB2E4.",shape:{h:.2,w:.13,a:.8,b:.6,ped:.14,tf:.2,asym:.03,tail:"fork"},colors:{back:"#1f5a6a",side:"#9ab8c0",belly:"#f4f6f6",fin:"#4a6a70"},pattern:{type:"mackerel",color:"#0e2a30",alpha:.85,scales:0},fins:{dorsal:[[.3,.45,.1,.02,.4],[.58,.68,.08,.02,.5]],anal:[[.6,.7,.07,.02,.5]]},metallic:!0},{id:"rockfish",name:"\uC6B0\uB7ED",en:"Korean rockfish",rarity:1,locs:["sea"],len:[18,45],k:.022,power:.55,speed:.8,stamina:.9,wary:.2,hours:[[0,24]],zone:"near",minRod:0,price:8,desc:"\uBC29\uD30C\uC81C \uD14C\uD2B8\uB77C\uD3EC\uB4DC \uC0AC\uC774\uC5D0 \uC228\uC5B4 \uC0AC\uB294 \uC870\uD53C\uBCFC\uB77D. \uD070 \uC785\uC73C\uB85C \uBBF8\uB07C\uB97C \uB365\uC11D \uBB38\uB2E4.",shape:{h:.32,w:.16,a:.8,b:.55,ped:.25,tf:.16,asym:.05,tail:"round"},colors:{back:"#3a3530",side:"#6a625a",belly:"#cfc6ba",fin:"#4a4440"},pattern:{type:"mottle",color:"#1e1a16",alpha:.6},fins:{dorsal:[[.2,.55,.14,.01,.6],[.56,.78,.12,.01,.6]],anal:[[.62,.8,.11,.02,.6]]},bigMouth:!0},{id:"blackbream",name:"\uAC10\uC131\uB3D4",en:"Black seabream",rarity:2,locs:["sea"],len:[25,55],k:.02,power:.85,speed:1.1,stamina:1.2,wary:.75,hours:[[4,9],[16,21]],zone:"mid",minRod:1,price:14,desc:"\uAC2F\uBC14\uC704 \uB09A\uC2DC\uAFBC\uB4E4\uC758 \uB85C\uB9DD. \uC608\uBBFC\uD574\uC11C \uCC0C\uB97C \uC0B4\uC9DD \uAC74\uB4DC\uB9AC\uACE0 \uC0AC\uB77C\uC9C0\uAE30 \uC77C\uC464\uB2E4.",shape:{h:.38,w:.14,a:.8,b:.55,ped:.2,tf:.17,asym:.05,tail:"fork"},colors:{back:"#3a4048",side:"#8a929a",belly:"#d8dce0",fin:"#2e3238"},pattern:{type:"bars",color:"#2a3038",count:6,alpha:.25,scales:1.1},fins:{dorsal:[[.25,.75,.13,.01,.6]],anal:[[.62,.8,.1,.02,.5]]}},{id:"seabass",name:"\uB18D\uC5B4",en:"Japanese seabass",rarity:2,locs:["sea"],len:[40,100],k:.01,power:1,speed:1.5,stamina:1.1,wary:.45,hours:[[17,24],[0,6]],zone:"near",minRod:1,price:10,jump:.45,desc:"\uBC24\uC758 \uBC29\uD30C\uC81C\uB97C \uC9C0\uBC30\uD558\uB294 \uC740\uBE5B \uD3EC\uC2DD\uC790. \uAC78\uB9AC\uBA74 \uC218\uBA74\uC744 \uBC15\uCC28\uACE0 \uBC14\uB298\uD138\uC774\uB97C \uD55C\uB2E4.",shape:{h:.22,w:.12,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"fork"},colors:{back:"#4a5a60",side:"#c4ccd0",belly:"#f4f4f2",fin:"#6a7478"},pattern:{type:"spots",color:"#2a3034",density:.2},fins:{dorsal:[[.3,.5,.12,.02,.4],[.52,.72,.1,.01,.6]],anal:[[.62,.78,.09,.02,.6]]},bigMouth:!0,metallic:!0},{id:"redbream",name:"\uCC38\uB3D4",en:"Red seabream",rarity:3,locs:["sea"],len:[30,90],k:.02,power:1.3,speed:1.3,stamina:1.4,wary:.5,hours:[[5,11],[15,19]],zone:"far",minRod:2,price:22,desc:"\uBC14\uB2E4\uC758 \uC5EC\uC655. \uBD89\uC740 \uBE44\uB2E8 \uAC19\uC740 \uBAB8\uC5D0 \uC0AC\uD30C\uC774\uC5B4\uBE5B \uC810\uC774 \uD769\uBFCC\uB824\uC838 \uC788\uB2E4.",shape:{h:.4,w:.14,a:.85,b:.55,ped:.2,tf:.17,asym:.08,tail:"fork"},colors:{back:"#c8505a",side:"#f09090",belly:"#f8e0e0",fin:"#e07a80"},pattern:{type:"spots",color:"#5ab0e8",density:.35},fins:{dorsal:[[.25,.75,.13,.01,.6]],anal:[[.62,.8,.1,.02,.5]]},metallic:!0},{id:"flounder",name:"\uAD11\uC5B4",en:"Olive flounder",rarity:3,locs:["sea"],len:[35,90],k:.013,power:1.1,speed:.9,stamina:1.3,wary:.55,hours:[[0,24]],zone:"mid",minRod:1,price:24,desc:"\uBAA8\uB798 \uBC14\uB2E5\uC5D0 \uB0A9\uC791 \uC5CE\uB4DC\uB824 \uBA39\uC774\uB97C \uAE30\uB2E4\uB9AC\uB294 \uB119\uCE58. \uB450 \uB208\uC774 \uBAB8 \uD55C\uCABD\uC5D0 \uBAB0\uB824 \uC788\uB2E4.",shape:{h:.5,w:.06,a:.9,b:.5,ped:.15,tf:.12,asym:0,tail:"round",flat:!0},colors:{back:"#6a5a42",side:"#7a6a50",belly:"#f2f0ea",fin:"#6a5a42"},pattern:{type:"mottle",color:"#3a2e20",alpha:.6,scales:0},fins:{dorsal:[[.08,.97,.06,0,1]],anal:[[.3,.97,.06,0,1]]}},{id:"tuna",name:"\uCC38\uB2E4\uB791\uC5B4",en:"Pacific bluefin tuna",rarity:5,locs:["sea"],len:[120,280],k:.015,power:3.2,speed:2.2,stamina:2.6,wary:.4,hours:[[5,10],[16,19]],zone:"far",minRod:3,price:40,desc:"\uC2DC\uC18D 70km\uB85C \uBC14\uB2E4\uB97C \uAC00\uB974\uB294 \uC0B4\uC544\uC788\uB294 \uD0C4\uD658. \uBAA8\uB4E0 \uBC14\uB2E4 \uB09A\uC2DC\uAFBC\uC758 \uCD5C\uC885 \uBAA9\uD45C.",aspect:"\uC2EC\uD574\uC758 \uD3ED\uAD70: \uAC78\uB9B0 \uC21C\uAC04\uBD80\uD130 \uC904\uC774 \uBE44\uBA85\uC744 \uC9C0\uB974\uBA70 \uD480\uB824 \uB098\uAC04\uB2E4.",shape:{h:.27,w:.2,a:.9,b:.55,ped:.1,tf:.2,asym:.05,tail:"fork"},colors:{back:"#16224a",side:"#7c8aa0",belly:"#eef0f4",fin:"#2a3a5a"},pattern:{type:"none",scales:0},fins:{dorsal:[[.32,.45,.12,.03,.3],[.55,.62,.12,.04,.2]],anal:[[.58,.64,.11,.04,.2]]},metallic:!0},{id:"smelt",name:"\uBE59\uC5B4",en:"Pond smelt",rarity:1,locs:["glacier"],len:[6,15],k:.006,power:.12,speed:1.4,stamina:.4,wary:.3,hours:[[0,24]],zone:"near",minRod:0,price:5,desc:"\uC5BC\uC74C \uBC11 \uCC28\uAC00\uC6B4 \uBB3C\uC744 \uBB34\uB9AC\uC9C0\uC5B4 \uB2E4\uB2C8\uB294 \uD22C\uBA85\uD55C \uC740\uBE5B \uBB3C\uACE0\uAE30.",shape:{h:.17,w:.1,a:.75,b:.65,ped:.2,tf:.18,asym:.02,tail:"fork"},colors:{back:"#9ab0b0",side:"#dfe8e8",belly:"#f8fafa",fin:"#c8d4d4"},pattern:{type:"spots",color:"#556066",density:.05,band:"#b8d8e8",scales:.4},fins:{dorsal:[[.42,.54,.1,.03,.35]],anal:[[.62,.78,.08,.03,.35]],adipose:!0},metallic:!0},{id:"char",name:"\uACE4\uB4E4\uB9E4\uAE30",en:"Arctic char",rarity:3,locs:["glacier"],len:[25,62],k:.011,power:.95,speed:1.4,stamina:1.2,wary:.6,hours:[[18,24],[0,8]],zone:"far",minRod:1,price:28,desc:"\uBE59\uD558\uAE30\uBD80\uD130 \uC0B4\uC544\uB0A8\uC740 \uB0C9\uC218\uC131 \uC5F0\uC5B4\uACFC. \uB178\uC744\uCC98\uB7FC \uBD89\uC740 \uBC30\uAC00 \uC5BC\uC74C\uBB3C \uC18D\uC5D0\uC11C \uBE5B\uB09C\uB2E4.",shape:{h:.23,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#3a4a44",side:"#8a9a8e",belly:"#f0a070",fin:"#e07a4a"},pattern:{type:"spots",color:"#f0d0a0",density:.6},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}}],Qi=[{id:0,name:"\uB300\uB098\uBB34 \uB09A\uC2EF\uB300",power:1,reel:2.4,tolerance:.55,price:0,color:"#c8a45a",desc:"\uAC00\uBCCD\uACE0 \uC190\uB9DB\uC774 \uC88B\uC740 \uC785\uBB38\uC6A9."},{id:1,name:"\uCE74\uBCF8 \uB09A\uC2EF\uB300",power:1.6,reel:3,tolerance:.7,price:250,color:"#2b2f36",desc:"\uC789\uC5B4\xB7\uC1A1\uC5B4\uB3C4 \uC0C1\uB300\uD560 \uC218 \uC788\uB294 \uD2BC\uD2BC\uD55C \uB09A\uC2EF\uB300."},{id:2,name:"\uD504\uB85C \uB8E8\uC5B4\uB300",power:2.4,reel:3.6,tolerance:.85,price:900,color:"#1f4fa0",desc:"\uB300\uBB3C \uC804\uC6A9. \uAC15\uD55C \uB4DC\uB799\uACFC \uBE60\uB978 \uB9B4."},{id:3,name:"\uC804\uC124\uC758 \uB09A\uC2EF\uB300",power:3.6,reel:4.2,tolerance:1,price:3e3,color:"#d4a017",desc:"\uCCA0\uAC11\uC0C1\uC5B4\uB3C4 \uB04C\uC5B4\uB0BC \uC218 \uC788\uB294 \uAFC8\uC758 \uC7A5\uBE44."}];function Jh(i,t){return i.hours.some(([e,n])=>t>=e&&t<n)}var Af=[{id:"value",w:10,range:[10,30],text:i=>`\uD310\uB9E4 \uAC00\uCE58 <em>+${i}%</em>`,mult:i=>1+i/100},{id:"shine",w:8,range:[5,25],text:i=>`\uBE44\uB298 \uAD11\uD0DD <em>+${i}%</em>`,mult:i=>1+i/100},{id:"fresh",w:8,range:[5,20],text:i=>`\uC120\uB3C4 <em>+${i}%</em>`,mult:i=>1+i/100},{id:"fat",w:6,range:[5,30],text:i=>`\uC9C0\uBC29 \uD568\uB7C9 <em>+${i}%</em>`,mult:i=>1+i/200},{id:"fight",w:8,range:[40,100],text:i=>`\uD22C\uC9C0 <em>${i}</em>`,mult:i=>1+(i-40)/400},{id:"age",w:7,range:[2,25],text:i=>`\uCD94\uC815 \uB098\uC774 <em>${i}\uB144</em>`,mult:i=>1+i/200},{id:"speed",w:6,range:[8,24],text:i=>`\uD5E4\uC5C4 \uC18D\uB3C4 <em>+${i}%</em>`,mult:()=>1.05},{id:"roe",w:3,range:null,text:()=>"\uC54C\uC744 \uBC34 \uAC1C\uCCB4 <em>(\uAC00\uCE58 +25%)</em>",mult:()=>1.25},{id:"scar",w:5,range:[5,15],bad:!0,text:i=>`\uC9C0\uB290\uB7EC\uBBF8 \uC190\uC0C1 <em>-${i}%</em>`,mult:i=>1-i/100}],Jy=[0,1,2,3,3,4],Ky=[0,1,1.6,2.5,4,7],Qy=(i,t)=>Math.round(i+Math.random()*(t-i));function Rf(i){let t=Math.random()<(i.rarity>=3?.05:.025),e=Jy[i.rarity],n=Af.slice(),s=[];for(let r=0;r<e&&n.length;r++){let o=n.reduce((d,f)=>d+f.w,0),a=Math.random()*o,c=0;for(;c<n.length-1&&(a-=n[c].w,!(a<=0));c++);let l=n.splice(c,1)[0],h=!l.bad&&l.range&&(t||Math.random()<.1),u=l.range?h?Math.round(l.range[1]*1.5):Qy(l.range[0],l.range[1]):0;s.push({id:l.id,v:u,g:!!h})}return{affixes:s,ancient:t}}function Cf(i){return Af.find(t=>t.id===i)}function Ja(i,t){let e=Math.min(1,Math.max(0,(i.len-t.len[0])/(t.len[1]-t.len[0]))),n=t.price*(.7+1.3*e)*Ky[t.rarity];for(let a of i.affixes){let c=Cf(a.id);c&&(n*=c.mult(a.v))}i.ancient&&(n*=2);let s=Math.pow(e,1/1.7),r=Math.max(1,Math.round((1-s)*100)),o=Math.min(999,Math.round(100+t.rarity*120+e*200+(i.ancient?100:0)));return{value:Math.max(1,Math.round(n)),top:r,power:o,sizeF:e}}function jy(i){return i>=1e3?(i/1e3).toFixed(2)+" kg":Math.round(i)+" g"}function t_(i){let t=Math.floor(i),e=Math.floor((i-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function Ka(i,t,e={}){let n=Ai[t.rarity],s=Ja(i,t),r=ii(i.loc),o=r.water==="sea"?"\uBC14\uB2E4 \uBB3C\uACE0\uAE30":"\uBBFC\uBB3C\uACE0\uAE30",a=t.k*i.len**3,c="\u25C6".repeat(Math.min(5,Math.max(1,Math.round(t.power*1.6)))).padEnd(5,"\u25C7"),l=i.affixes.map(d=>{let f=Cf(d.id);if(!f)return"";let g=f.range&&!d.g?` <span class="rng">[${f.range[0]} - ${f.range[1]}]</span>`:"";return`<li class="${f.bad?"bad":""} ${d.g?"greater":""}"><i>${d.g?"\u272A":"\u25C6"}</i>${f.text(d.v)}${g}</li>`}).join(""),h=t.aspect?`<div class="aspect ${t.rarity===5?"unique":""}"><i>\u2726</i> ${t.aspect.replace(/^([^:]+):/,"<b>$1</b>:")}</div>`:"",u=e.badge?`<div class="badge">${e.badge}</div>`:"";return`<div class="d4 ${i.ancient?"ancient":""}" style="--rc:${n.color}">
    <div class="hdr">
      ${u}
      <div class="nm">${i.ancient?'<span class="anc">\uACE0\uB300\uC758</span> ':""}${t.name}</div>
      <div class="ty">${i.ancient?"\uACE0\uB300 ":""}${n.name} ${o}</div>
      <div class="ip"><b>${s.power}</b> \uBB3C\uACE0\uAE30 \uD30C\uC6CC</div>
    </div>
    <div class="bd">
      <div class="big">${i.len.toFixed(1)}<span> cm</span></div>
      <div class="bigsub">\uAE38\uC774 \xB7 \uC0C1\uC704 ${s.top}% \uD06C\uAE30</div>
      <ul class="base">
        <li><i>\u25C6</i>\uBB34\uAC8C <em>${jy(a)}</em></li>
        <li><i>\u25C6</i>\uD798 <em class="dots">${c}</em></li>
        <li><i>\u25C6</i>\uC11C\uC2DD\uC9C0 <em>${r.name}</em></li>
      </ul>
      ${l?`<div class="sep"></div><ul class="aff">${l}</ul>`:""}
      ${h}
      <div class="sep"></div>
      <div class="flavor">\u201C${t.desc}\u201D</div>
      <div class="ft">
        ${t.minRod>0?`<div class="req">\uD544\uC694 \uC7A5\uBE44: ${Qi[t.minRod].name}</div>`:""}
        <div class="row"><span>\uD310\uB9E4 \uAC00\uCE58</span><span class="gold">${s.value.toLocaleString()} <b class="coin"></b></span></div>
        <div class="row dim"><span>${t.en}</span><span>${i.hour!==void 0?t_(i.hour):""}</span></div>
      </div>
      ${e.footer||""}
    </div>
  </div>`}var Qa=class extends Gn{constructor(){super();let t=new ue;t.deleteAttribute("uv");let e=new _t({side:Be}),n=new _t,s=new bi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Y(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Y(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Y(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Y(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Y(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Y(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Y(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Y(t,Er(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Y(t,Er(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Y(t,Er(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Y(t,Er(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new Y(t,Er(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new Y(t,Er(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Er(i){let t=new on;return t.color.setScalar(i),t}function If(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ji(i){let t=i.W||256,e=i.H||512,n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d"),r=If(i.seed||1),o=120,a=(d=1)=>{s.beginPath();for(let f=0;f<=o;f++){let g=f/o,x=i.wave?1+i.wave*Math.sin(g*(i.waveF||30)):1,p=i.width(g)*x*(t/2-2)*d,m=e-2-g*(e-4);f===0?s.moveTo(t/2-p,m):s.lineTo(t/2-p,m)}for(let f=o;f>=0;f--){let g=f/o,x=i.wave?1+i.wave*Math.sin(g*(i.waveF||30)+1.3):1,p=i.width(g)*x*(t/2-2)*d;s.lineTo(t/2+p,e-2-g*(e-4))}s.closePath()};s.save(),a(),s.clip();let c=s.createLinearGradient(0,e,0,0);c.addColorStop(0,i.cols[0]),c.addColorStop(.45,i.cols[1]),c.addColorStop(1,i.cols[2]),s.fillStyle=c,s.fillRect(0,0,t,e);let l=s.createLinearGradient(0,0,t,0);l.addColorStop(0,"rgba(0,0,0,0.38)"),l.addColorStop(.3,"rgba(0,0,0,0.05)"),l.addColorStop(.5,"rgba(255,255,220,0.10)"),l.addColorStop(.7,"rgba(0,0,0,0.05)"),l.addColorStop(1,"rgba(0,0,0,0.38)"),s.fillStyle=l,s.fillRect(0,0,t,e);for(let d=0;d<t*e/60;d++){let f=r()*t,g=r()*e;s.fillStyle=r()<.5?`rgba(0,0,0,${.03+r()*.05})`:`rgba(255,255,200,${.02+r()*.04})`,s.fillRect(f,g,1+r()*2,1+r()*3)}let h=i.veinCol||"rgba(225,240,170,0.45)";if(s.strokeStyle=h,s.lineCap="round",i.veins==="parallel"){for(let d=-3;d<=3;d++){s.lineWidth=d===0?1.6:.8,s.globalAlpha=d===0?.9:.5,s.beginPath();for(let f=0;f<=o;f++){let g=f/o,x=i.width(g)*(t/2-2),p=t/2+d/4*x,m=e-2-g*(e-4);f===0?s.moveTo(p,m):s.lineTo(p,m)}s.stroke()}s.globalAlpha=.25,s.lineWidth=.6;for(let d=4;d<e;d+=7+r()*6){let f=1-d/e,g=i.width(f)*(t/2-2);s.beginPath(),s.moveTo(t/2-g,d),s.lineTo(t/2+g,d+(r()-.5)*2),s.stroke()}}else{if(s.globalAlpha=.95,s.lineWidth=i.midrib||4,s.beginPath(),s.moveTo(t/2,e),s.lineTo(t/2,e*.02),s.stroke(),s.globalAlpha=.6,s.lineWidth=Math.max(1,(i.midrib||4)*.35),i.veins==="arcuate")for(let f of[.38,.7])for(let g of[-1,1]){s.beginPath();for(let x=0;x<=o;x++){let p=i.bladeStart+x/o*(1-i.bladeStart),m=i.width(p)*(t/2-2)*f,_=t/2+g*m,y=e-2-p*(e-4);x===0?s.moveTo(_,y):s.lineTo(_,y)}s.stroke()}s.lineWidth=Math.max(.8,(i.midrib||4)*.28),s.globalAlpha=i.veins==="arcuate"?.3:.55;let d=i.veinStep||18;for(let f=e*(1-(i.bladeStart||0))-6;f>e*.04;f-=d*(.8+r()*.4)){let g=1-f/e,x=i.width(g)*(t/2-2);for(let p of[-1,1])s.beginPath(),s.moveTo(t/2,f),s.quadraticCurveTo(t/2+p*x*.5,f-d*.4,t/2+p*x*.95,f-d*1.5),s.stroke()}}s.globalAlpha=1,s.lineWidth=3,s.strokeStyle="rgba(20,30,10,0.35)",a(),s.stroke();for(let d=0;d<(i.spots||0);d++)s.fillStyle=`rgba(${90+r()*40},${70+r()*30},20,${.25+r()*.3})`,s.beginPath(),s.ellipse(r()*t,r()*e,1+r()*4,1+r()*3,0,0,Math.PI*2),s.fill();s.restore();let u=new Ge(n);return u.colorSpace=Le,u.anisotropy=8,u}var Pf={val:()=>ji({W:64,H:512,seed:3,width:i=>i<.97?1:Math.sqrt(Math.max(0,1-((i-.97)/.03)**2)),cols:["#3d6a24","#5d9a34","#86b347"],veins:"parallel",spots:6,veinCol:"rgba(200,235,150,0.5)"}),sword:()=>ji({W:256,H:512,seed:5,bladeStart:.34,width:i=>i<.34?.07:.07+.93*Math.pow(Math.sin(Math.PI*Math.min(1,(i-.34)/.66)*.98),.8)*(1-Math.pow((i-.34)/.66,3)*.2),cols:["#5b7a2a","#3f7a2a","#5a9a38"],veins:"arcuate",midrib:5,veinStep:22,spots:4}),crypt:()=>ji({W:256,H:512,seed:7,bladeStart:.3,wave:.08,waveF:45,width:i=>i<.3?.06:.06+.94*Math.pow(Math.sin(Math.PI*Math.min(1,(i-.3)/.7)),.7),cols:["#5a4a2a","#4d5a2a","#6a6a30"],veins:"pinnate",midrib:4,veinStep:26,veinCol:"rgba(170,120,90,0.55)"}),anubias:()=>ji({W:256,H:384,seed:9,bladeStart:.28,width:i=>i<.28?.06:.06+.94*Math.pow(Math.sin(Math.PI*Math.min(1,(i-.28)/.72)),.55)*(1-.15*((i-.28)/.72)),cols:["#1f3a18","#244a1c","#2c5822"],veins:"pinnate",midrib:5,veinStep:16,veinCol:"rgba(120,170,90,0.4)",spots:3}),fern:()=>ji({W:128,H:512,seed:11,bladeStart:.06,wave:.06,waveF:60,width:i=>.1+.9*Math.pow(Math.sin(Math.PI*Math.min(1,i*1.05)),.6),cols:["#2e4e1e","#3a6626","#4c7a2e"],veins:"pinnate",midrib:3,veinStep:11,veinCol:"rgba(170,210,120,0.45)",spots:5}),stem:()=>ji({W:64,H:192,seed:13,width:i=>.12+.88*Math.pow(Math.sin(Math.PI*Math.min(1,i*1.02)),.7),cols:["#d0d8c0","#e0e6cc","#ecefdc"],veins:"pinnate",midrib:2,veinStep:14,veinCol:"rgba(255,255,240,0.5)"}),carpet:()=>ji({W:64,H:64,seed:15,width:i=>Math.sqrt(Math.max(0,1-((i-.5)/.5)**2))*.98,cols:["#4a8a2a","#5fa834","#79c046"],veins:"pinnate",midrib:1.5,veinStep:12}),float:()=>ji({W:64,H:64,seed:17,width:i=>Math.sqrt(Math.max(0,1-((i-.5)/.5)**2))*.98,cols:["#4f8a2e","#6aa63c","#7ab448"],veins:"pinnate",midrib:1.5,veinStep:10})};function Sr({len:i,wid:t,segs:e=8,bend:n=.3,fold:s=.15,twist:r=0,taper:o=null}){let a=[],c=[],l=[];for(let u=0;u<=e;u++){let d=u/e,f=t*(o?o(d):1),g=r*d,x=n*d*1.6,p=i*d*(x>.001?Math.sin(x)/x:1),m=i*d*(x>.001?(1-Math.cos(x))/x:0);for(let _=0;_<3;_++){let v=(_-1)*f/2,R=_===1?-s*f:0;a.push(v*Math.cos(g)-R*Math.sin(g),p,m+v*Math.sin(g)+R*Math.cos(g)),c.push(_/2,d)}}for(let u=0;u<e;u++)for(let d=0;d<2;d++){let f=u*3+d;l.push(f,f+1,f+3,f+1,f+4,f+3)}let h=new Wt;return h.setAttribute("position",new Pt(a,3)),h.setAttribute("uv",new Pt(c,2)),h.setIndex(l),h.computeVertexNormals(),h}var Ri=class{constructor(){this.geos=[]}add(t,e,n,s){let r=t.attributes.position.count,o=new Float32Array(r*2),a=new Float32Array(r*3);for(let c=0;c<r;c++)o[c*2]=e,o[c*2+1]=n,a[c*3]=s.r,a[c*3+1]=s.g,a[c*3+2]=s.b;t.setAttribute("aSway",new re(o,2)),t.setAttribute("color",new re(a,3)),this.geos.push(t)}mesh(t,e={}){var r,o;if(!this.geos.length)return null;let n=pn(new _t({map:t,vertexColors:!0,side:se,alphaTest:.45,roughness:(r=e.roughness)!=null?r:.55,metalness:0}),{sway:!0,glow:(o=e.glow)!=null?o:.14});n.shadowSide=se;let s=new Y(an(this.geos),n);return s.castShadow=!0,s.receiveShadow=!0,s}},Kh=(i,t,e,n)=>Math.atan2(-i*.6,-t-.1)+(e()-.5)*n,ja=(i,t=0,e=0)=>new tt().setHSL(.25+t+(i()-.5)*.03,.15,.5).lerp(new tt(1,1,1),.75).multiplyScalar(.85+i()*.3+e);function Lf(i){let{sandY:t,SURF:e,lite:n}=i,s=If(2024),r=new Ee,o=n?.55:1,a=new Ri;for(let[K,Q,lt]of[[-1.72,-.68,26],[-.85,-.82,18],[.15,-.86,20],[1.05,-.84,16],[1.86,-.66,22]])for(let wt=0;wt<Math.round(lt*o);wt++){let Ct=K+(s()-.5)*.4,G=Q+(s()-.5)*.22,et=t(Ct,G)-.02,gt=e-et-.05,dt=Math.min(gt*1.08,.8+s()*1.4),Et=Sr({len:dt,wid:.03+s()*.018,segs:16,bend:.1+s()*.3+(dt>gt*.9?.45:0),fold:.12,twist:(s()-.5)*3});Et.rotateY(Kh(Ct,G,s,2.2)),Et.translate(Ct,et,G),a.add(Et,et,.03+s()*.02,ja(s,(s()-.5)*.04))}let c=new Ri,l=new Ri,h=(K,Q,lt,wt,Ct,G,et,gt,dt=0)=>{let Et=t(Q,lt)-.02;for(let Ft=0;Ft<wt;Ft++){let Ot=Ft/wt,ee=Ct[0]+s()*(Ct[1]-Ct[0])*(1-Ot*.4),kt=Sr({len:ee,wid:G*(.8+s()*.4),segs:10,bend:et[0]+s()*(et[1]-et[0])+(1-Ot)*.3,fold:.2,twist:(s()-.5)*.5});kt.rotateX(-dt*(1-Ot)),kt.rotateY(Ft*2.399+s()*.3),kt.translate(Q+(s()-.5)*.03,Et,lt+(s()-.5)*.03),K.add(kt,Et,gt,ja(s,(s()-.5)*.03,-.1*Ot))}};h(c,-.72,-.32,Math.round(20*o)+4,[.45,.85],.17,[.5,.9],.02),h(c,1.5,-.2,Math.round(14*o)+4,[.35,.65],.14,[.6,1],.02);for(let[K,Q]of[[.45,-.05],[-1.25,.15],[1.05,.2],[-.05,.15]])h(l,K,Q,Math.round(9*o)+3,[.16,.3],.085,[.6,1.1],.015);let u=new Ri,d=new Ri;for(let[K,Q,lt,wt]of i.anubiasSpots)for(let Ct=0;Ct<Math.round(wt*o)+2;Ct++){let G=Sr({len:.16+s()*.1,wid:.11+s()*.03,segs:6,bend:.5+s()*.6,fold:.12});G.rotateX(-.25),G.rotateY(s()*Math.PI*2),G.translate(K+(s()-.5)*.12,Q,lt+(s()-.5)*.08),u.add(G,Q,.008,ja(s,0,-.05))}for(let[K,Q,lt,wt]of i.fernSpots)for(let Ct=0;Ct<Math.round(wt*o)+2;Ct++){let G=Sr({len:.25+s()*.25,wid:.06+s()*.02,segs:9,bend:.5+s()*.7,fold:.18,twist:(s()-.5)*.6});G.rotateX(-.3+s()*.2),G.rotateY(Kh(K,lt,s,3.5)),G.translate(K+(s()-.5)*.08,Q,lt+(s()-.5)*.06),d.add(G,Q,.02,ja(s))}let f=new Ri,g=new Ri,x=[[-1.3,-.45,18],[1.9,-.25,10],[-.25,-.75,10]];for(let[K,Q,lt]of x)for(let wt=0;wt<Math.round(lt*o)+2;wt++){let Ct=K+(s()-.5)*.32,G=Q+(s()-.5)*.22,et=t(Ct,G)-.02,gt=Math.min(e-et-.08,.6+s()*.9),dt=s()*.2,Et=Sr({len:gt,wid:.008,segs:8,bend:dt,fold:0}),Ft=Kh(Ct,G,s,2.5);Et.rotateY(Ft),Et.translate(Ct,et,G),g.add(Et,et,.03,new tt(.6,.45,.35));for(let Ot=.06;Ot<gt;Ot+=.04+s()*.012){let ee=Ot/gt,kt=dt*ee*1.6,Te=gt*ee*(Math.abs(kt)>.001?Math.sin(kt)/kt:1),U=gt*ee*(Math.abs(kt)>.001?(1-Math.cos(kt))/kt:0),qe=new T(0,Te,U).applyAxisAngle(new T(0,1,0),Ft);for(let qt=0;qt<4;qt++){let Xt=Sr({len:.06+.03*Math.sin(Math.PI*Math.min(1,ee*1.3)),wid:.022,segs:3,bend:.4,fold:.1});Xt.rotateX(.75+(1-ee)*.35),Xt.rotateY(qt*Math.PI/2+Ot*7),Xt.translate(Ct+qe.x,et+qe.y,G+qe.z);let Dt=Math.min(1,Math.max(0,(ee-.55)/.35)),fe=new tt(.36,.62,.2).lerp(new tt(.95,.32,.26),Dt).multiplyScalar(.85+s()*.3);f.add(Xt,et,.03,fe)}}}let p={};for(let K in Pf)p[K]=Pf[K]();for(let[K,Q,lt]of[[a,p.val,{glow:.2,roughness:.6}],[c,p.sword,{glow:.12,roughness:.45}],[l,p.crypt,{glow:.08,roughness:.5}],[u,p.anubias,{glow:.03,roughness:.3}],[d,p.fern,{glow:.08,roughness:.5}],[f,p.stem,{glow:.16,roughness:.55}],[g,p.stem,{glow:.05}]]){let wt=K.mesh(Q,lt);wt&&r.add(wt)}let m=n?2200:6e3,_=new Ve(.042,.042);_.rotateX(-Math.PI/2);let y=pn(new _t({map:p.carpet,alphaTest:.45,side:se,roughness:.6}),{glow:.06}),v=new en(_,y,m),R=new Nt,E=new ge,A=new T,C=new T,b=new Fe,M=new tt,I=i.carpetPatches;for(let K=0;K<m;K++){let Q=I[K%I.length],lt=s()*Math.PI*2,wt=Math.pow(s(),.7)*Q[2],Ct=Q[0]+Math.cos(lt)*wt,G=Math.min(i.TD/2-.03,Q[1]+Math.sin(lt)*wt*.55),et=s()*s()*.035;b.set((s()-.5)*1.1,s()*6.28,(s()-.5)*1.1),E.setFromEuler(b);let gt=.7+s()*.7;R.compose(C.set(Ct,t(Ct,G)+.006+et,G),E,A.set(gt,gt,gt)),v.setMatrixAt(K,R),v.setColorAt(K,M.setRGB(1,1,1).multiplyScalar(.55+et*12+s()*.25))}v.receiveShadow=!0,r.add(v);let H=n?500:1400,B=new en(new vs(.03,1),pn(new _t({roughness:1})),H);for(let K=0;K<H;K++){let Q=I[K%I.length],lt=s()*Math.PI*2,wt=Math.pow(s(),.8)*Q[2]*.92,Ct=Q[0]+Math.cos(lt)*wt,G=Math.min(i.TD/2-.04,Q[1]+Math.sin(lt)*wt*.55);b.set(0,s()*6.28,0),E.setFromEuler(b);let et=.8+s()*.8;R.compose(C.set(Ct,t(Ct,G)+.004,G),E,A.set(et*1.4,et*.45,et*1.4)),B.setMatrixAt(K,R),B.setColorAt(K,M.setHSL(.26+s()*.05,.55,.07+s()*.05))}B.receiveShadow=!0,r.add(B);let O=n?50:120,J=new gr(.035,10);J.rotateX(-Math.PI/2);let q=pn(new _t({map:p.float,alphaTest:.45,side:se,roughness:.4}),{glow:.1}),nt=new en(J,q,O),z=[];for(let K=0;K<O;K++){let Q=K%3===0?[1.6,-.5]:[-1.55,-.55],lt=s()*6.28,wt=Math.sqrt(s())*.42;z.push({x:Q[0]+Math.cos(lt)*wt,z:Q[1]+Math.sin(lt)*wt*.7,r:s()*6.28,k:.6+s()*.8,ph:s()*6.28}),nt.setColorAt(K,M.setRGB(1,1,1).multiplyScalar(.8+s()*.3))}return nt.castShadow=!0,nt.userData.leaves=z,r.add(nt),{group:r,floaters:nt}}function Df(i,t,e,n,s){let r=new Nt,o=new ge,a=new T,c=new T,l=new Fe;i.userData.leaves.forEach((h,u)=>{let d=Math.max(-n/2+.05,Math.min(n/2-.05,h.x+Math.sin(t*.1+h.ph)*.04)),f=Math.max(-s/2+.05,Math.min(s/2-.05,h.z+Math.cos(t*.08+h.ph)*.03));l.set(Math.sin(t*.7+h.ph)*.06,h.r+t*.02,Math.cos(t*.6+h.ph)*.06),o.setFromEuler(l),r.compose(c.set(d,e+.004,f),o,a.set(h.k,h.k,h.k)),i.setMatrixAt(u,r)}),i.instanceMatrix.needsUpdate=!0}var yo=class i extends Y{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ue;let n=this,s=e.color!==void 0?new tt(e.color):new tt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new bn,u=new T,d=new T,f=new T,g=new Nt,x=new T(0,0,-1),p=new jt,m=new T,_=new T,y=new jt,v=new Nt,R=this.camera,E=new Sn(r,o,{samples:l,type:ti}),A=new De({name:c.name!==void 0?c.name:"unspecified",uniforms:Ms.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=E.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=v,this.material=A,this.onBeforeRender=function(C,b,M){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(d,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(d),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),_.subVectors(d,x),_.reflect(u).negate(),_.add(d),R.position.copy(m),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(u),R.lookAt(_),R.far=M.far,R.updateMatrixWorld(),R.projectionMatrix.copy(M.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(R.projectionMatrix),v.multiply(R.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(R.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=R.projectionMatrix;y.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],y.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],y.z=-1,y.w=(1+I.elements[10])/I.elements[14],p.multiplyScalar(2/p.dot(y)),I.elements[2]=p.x,I.elements[6]=p.y,I.elements[10]=p.z+1-a,I.elements[14]=p.w,n.visible=!1;let H=C.getRenderTarget(),B=C.xr.enabled,O=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(E),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(b,R),C.xr.enabled=B,C.shadowMap.autoUpdate=O,C.setRenderTarget(H);let J=M.viewport;J!==void 0&&C.state.viewport(J),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};yo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ve=4.2,Dn=2.3,be=2,we=-Dn/2,tn=Dn/2-.14,_o=we-1.3;function Tn(i,t){return we+.17+(.5-t/be)*.24+Math.sin(i*2.1)*.03+Math.cos(t*3+i*1.3)*.02+Math.exp(-((i+1.5)**2+(t+.5)**2)*4)*.12+Math.exp(-((i-1.3)**2+(t+.5)**2)*3)*.14}function es(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function ts(i,t=[1,1],e=!0){let n=new Ge(i);return e&&(n.colorSpace=Le),n.wrapS=n.wrapT=On,n.repeat.set(t[0],t[1]),n.anisotropy=8,n}function As(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function e_(){let t=As(21),e=es(512,512),n=e.getContext("2d"),s=es(512,512),r=s.getContext("2d");n.fillStyle="#b9a27c",n.fillRect(0,0,512,512),r.fillStyle="#606060",r.fillRect(0,0,512,512);let o=["#d8c6a2","#c9b089","#a88d66","#e9e0cc","#7d6a52","#5a5048","#cfa77a","#f2efe6","#8c7a66"];for(let a=0;a<26e3;a++){let c=t()*512,l=t()*512,h=.7+t()*t()*3.2;n.fillStyle=o[Math.floor(t()*o.length)],n.beginPath(),n.ellipse(c,l,h,h*(.6+t()*.4),t()*3,0,Math.PI*2),n.fill();let u=110+Math.round(h*30);r.fillStyle=`rgb(${u},${u},${u})`,r.beginPath(),r.ellipse(c,l,h,h*.8,0,0,Math.PI*2),r.fill()}for(let a=0;a<90;a++){let c=t()*512,l=t()*512,h=3+t()*5,u=30+t()*45;n.fillStyle=`hsl(${25+t()*20}, ${10+t()*20}%, ${u}%)`,n.beginPath(),n.ellipse(c,l,h,h*.7,t()*3,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.25)",n.beginPath(),n.ellipse(c-h*.3,l-h*.3,h*.35,h*.2,0,0,Math.PI*2),n.fill(),r.fillStyle="#e0e0e0",r.beginPath(),r.ellipse(c,l,h,h*.7,0,0,Math.PI*2),r.fill()}return{map:ts(e,[3,1.5]),normal:(()=>{let a=ws(s,2.5);return a.repeat.set(3,1.5),a})()}}function Qh(i,t,e){let r=As(e),o=es(1024,1024),a=o.getContext("2d"),c=t?8:1;for(let l=0;l<c;l++){let h=l*1024/c,u=1024/c,d=i?16+r()*8:24+r()*10;a.fillStyle=`hsl(${22+r()*8}, ${35+r()*15}%, ${d}%)`,a.fillRect(0,h,1024,u);for(let f=0;f<160;f++){let g=h+r()*u,x=2+r()*6,p=.004+r()*.01,m=r()*6;a.strokeStyle=`rgba(${r()<.5?"0,0,0":"255,220,170"},${.04+r()*.1})`,a.lineWidth=.6+r()*1.8,a.beginPath();for(let _=0;_<=1024;_+=16){let y=g+Math.sin(_*p+m)*x;_===0?a.moveTo(_,y):a.lineTo(_,y)}a.stroke()}for(let f=0;f<(t?1:3);f++){let g=r()*1024,x=h+u*(.2+r()*.6);for(let p=8;p>0;p--)a.strokeStyle=`rgba(30,15,5,${.08+p*.01})`,a.lineWidth=1.5,a.beginPath(),a.ellipse(g,x,p*5,p*1.8,0,0,Math.PI*2),a.stroke()}if(t){a.fillStyle="rgba(0,0,0,0.65)",a.fillRect(0,h,1024,2);let f=r()*1024;a.fillRect(f,h,2,u)}}return o}function n_(){let t=As(31),e=Si(512,33,6,6),n=e.getContext("2d");for(let a=0;a<9e3;a++){let c=Math.round(t()<.5?40+t()*60:170+t()*80);n.fillStyle=`rgba(${c},${c},${c},${.2+t()*.4})`,n.fillRect(t()*512,t()*512,1+t()*2,1+t()*2)}n.lineCap="round";for(let a=0;a<40;a++){let c=t()*512,l=t()*512;n.strokeStyle=`rgba(20,20,20,${.25+t()*.35})`,n.lineWidth=.6+t()*1.4,n.beginPath(),n.moveTo(c,l);for(let h=0;h<8;h++)c+=(t()-.5)*30,l+=(t()-.5)*30,n.lineTo(c,l);n.stroke()}let s=es(512,512);s.getContext("2d").drawImage(e,0,0);let r=n.getImageData(0,0,512,512);for(let a=0;a<r.data.length;a+=4){let c=140+r.data[a]*.45;r.data[a]=c,r.data[a+1]=c*.98,r.data[a+2]=c*.94}n.putImageData(r,0,0);let o=ws(s,4);return o.repeat.set(2,2),{map:ts(e,[2,2]),normal:o}}function i_(){let i=Si(256,41,6,4),t=i.getContext("2d"),e=t.getImageData(0,0,256,256);for(let n=0;n<e.data.length;n+=4){let s=e.data[n]/255;e.data[n]=52+s*22,e.data[n+1]=46+s*20,e.data[n+2]=42+s*18}return t.putImageData(e,0,0),ts(i,[6,3])}function s_(){let e=As(5),n=es(512,256),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,"#2b6f86"),r.addColorStop(.45,"#123f55"),r.addColorStop(1,"#061520"),s.fillStyle=r,s.fillRect(0,0,512,256),s.filter="blur(6px)";for(let a=0;a<60;a++){let c=e()*512,l=256*(.25+e()*.5);s.strokeStyle=`rgba(20,60,40,${.15+e()*.2})`,s.lineWidth=3+e()*6,s.beginPath(),s.moveTo(c,256),s.quadraticCurveTo(c+(e()-.5)*60,256-l*.6,c+(e()-.5)*40,256-l),s.stroke()}s.filter="none";let o=Si(128,8,4,8);return s.globalAlpha=.12,s.globalCompositeOperation="overlay",s.drawImage(o,0,0,512,256),ts(n)}function r_(){let e=As(13),n=es(512,256),s=n.getContext("2d");s.fillStyle="#4a3324",s.fillRect(0,0,512,256);for(let r=0;r<400;r++){let o=e()*256,a=40+e()*260,c=e()*512;s.strokeStyle=e()<.6?`rgba(20,10,4,${.25+e()*.4})`:`rgba(140,110,80,${.12+e()*.2})`,s.lineWidth=.8+e()*2.5,s.beginPath(),s.moveTo(c,o),s.bezierCurveTo(c+a*.3,o+(e()-.5)*8,c+a*.6,o+(e()-.5)*8,c+a,o+(e()-.5)*6),s.stroke()}return ts(n,[3,1])}function o_(){let t=es(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,0.05)"),n.addColorStop(.7,"rgba(220,245,255,0.18)"),n.addColorStop(.88,"rgba(255,255,255,0.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.fillStyle="rgba(255,255,255,0.95)",e.beginPath(),e.ellipse(64*.36,64*.33,64*.1,64*.06,-.6,0,Math.PI*2),e.fill(),new Ge(t)}function a_(){let t=es(32,32),e=t.getContext("2d"),n=e.createRadialGradient(32/2,32/2,0,32/2,32/2,32/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,32,32),new Ge(t)}function c_(i,t,e){let n=As(t),s=new vs(i,5),r=s.attributes.position,o=[n()*9,n()*9,n()*9,n()*9],a=new Float32Array(r.count*3),c=new tt,l=new tt("#3f5a2a"),h=new tt("#2a2622"),u=new T;for(let d=0;d<r.count;d++){u.fromBufferAttribute(r,d).normalize();let f=Math.sin(u.x*3.1+o[0])*Math.sin(u.y*2.7+o[1])*Math.sin(u.z*3.3+o[2])*.22+Math.sin(u.x*9+u.z*7+o[3])*.04+Math.sin(u.y*13+u.x*11)*.025;f+=Math.round(u.y*5+Math.sin(u.x*4)*.4)*.012;let g=i*(1+f),x=u.x*g*1.15,p=Math.max(u.y*g*.8,-i*.25),m=u.z*g;r.setXYZ(d,x,p,m);let _=.5+.5*Math.sin(u.y*22+Math.sin(u.x*5)*2);c.copy(e).multiplyScalar(.75+_*.35+f*.8),c.lerp(h,Math.max(0,-f*2.5)),u.y>.55&&c.lerp(l,Math.min(.75,(u.y-.55)*2.2*(.5+.5*Math.sin(u.x*6+o[0])))),a[d*3]=c.r,a[d*3+1]=c.g,a[d*3+2]=c.b}return s.setAttribute("color",new re(a,3)),s.computeVertexNormals(),s}function tc(i,t,e,n=8){let s=new ms(i),r=32,o=new Yi(s,r,1,n,!1),a=o.attributes.position,c=new T,l=new T;for(let h=0;h<=r;h++){let u=h/r;s.getPointAt(u,c);let d=t+(e-t)*u;for(let f=0;f<=n;f++){let g=h*(n+1)+f;l.fromBufferAttribute(a,g).sub(c).multiplyScalar(d*(.85+.3*Math.sin(f*2.3+h*.7))),a.setXYZ(g,c.x+l.x,c.y+l.y,c.z+l.z)}}return o.computeVertexNormals(),o}var l_={name:"TIRShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vW = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; varying vec4 vUv; varying vec3 vW;
    void main() {
      vec2 off = vec2(sin(vW.x * 9.0 + uTime * 1.3) + sin(vW.z * 13.0 - uTime * 1.1),
                      cos(vW.z * 8.0 + uTime * 1.2) + sin(vW.x * 11.0 + uTime)) * 0.0009 * vUv.w;
      vec3 refl = texture2DProj(tDiffuse, vec4(vUv.xy + off, vUv.zw)).rgb;
      vec3 V = normalize(cameraPosition - vW);
      float tir = smoothstep(0.28, 0.4, 1.0 - abs(V.y));
      // inside the critical angle you look out through the surface at the lamp
      vec3 col = mix(vec3(0.75, 0.9, 0.95) * 0.55, refl * 0.92, tir);
      gl_FragColor = vec4(col, mix(0.3, 0.93, tir));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`},ec=class{constructor(t="medium"){this.q=t,this.scene=new Gn,this.scene.background=new tt("#07090b"),this.scene.fog=new fr("#07090b",9,20),this.camera=new Ue(45,1,.1,100),this.yaw=0,this.pitch=.06,this.dist=5.6,this.fish=[],this.time=0,this.tankBox=new zn(new T(-ve/2,we,-be/2),new T(ve/2,tn,be/2)),Es.uAquaSurf.value=tn,this.build()}build(){let t=this.scene,e=this.q==="low";t.add(new Zi("#c8d8e0","#1a1410",.35));let n=new wi("#f2fbff",3.4);n.position.set(.35,6,.6),n.castShadow=!0,n.shadow.mapSize.set(e?512:1024,e?512:1024);let s=n.shadow.camera;s.left=-2.4,s.right=2.4,s.top=1.4,s.bottom=-1.4,s.near=3,s.far=9,n.shadow.bias=-6e-4,n.shadow.normalBias=.02,t.add(n),this.led=n;let r=new bi("#7fd6ff",5,9,1.6);r.position.set(0,tn-.3,.4),t.add(r);let o=new bi("#ffb070",14,14,1.8);o.position.set(-4.5,2.4,3.5),t.add(o);let a=new Y(new Ve(30,12),new _t({map:i_(),roughness:.95}));a.position.set(0,_o+6,-be/2-.45),a.receiveShadow=!0,t.add(a);let c=ts(Qh(!1,!0,3),[3,3]),l=new Y(new Ve(30,30),new _t({map:c,roughness:.42,metalness:0}));l.rotation.x=-Math.PI/2,l.position.y=_o,t.add(l);let h=ts(Qh(!0,!1,7),[1,1]),u=Qh(!0,!1,9),d=u.getContext("2d");d.fillStyle="rgba(0,0,0,0.85)",d.fillRect(u.width/2-3,0,6,u.height),d.strokeStyle="rgba(0,0,0,0.5)",d.lineWidth=6,d.strokeRect(14,14,u.width/2-28,u.height-28),d.strokeRect(u.width/2+14,14,u.width/2-28,u.height-28);let f=ts(u),g=new _t({map:h,roughness:.5}),x=new _t({map:f,roughness:.45}),p=we-.06-_o,m=new Y(new ue(ve+.5,p,be+.45),[g,g,g,g,x,g]);m.position.y=_o+p/2,m.receiveShadow=!0,t.add(m);let _=new _t({color:"#b8b2a6",roughness:.25,metalness:1});for(let ot of[-.18,.18]){let Lt=new Y(new mr(.018,.26,4,8),_);Lt.position.set(ot,_o+p*.62,(be+.45)/2+.035),t.add(Lt)}let y=new Y(new ue(ve+.08,.03,be+.08),new _t({color:"#0c0c0c",roughness:.9}));y.position.y=we-.045,t.add(y);let v=new Y(new Ve(ve,Dn),pn(new _t({map:s_(),roughness:.9})));v.position.z=-be/2+.005,v.receiveShadow=!0,t.add(v);let R=e_(),E=pn(new _t({map:R.map,normalMap:R.normal,roughness:.95})),A=new Ve(ve-.01,be-.01,90,44);A.rotateX(-Math.PI/2);let C=A.attributes.position;for(let ot=0;ot<C.count;ot++)C.setY(ot,Tn(C.getX(ot),C.getZ(ot)));A.computeVertexNormals();let b=new Y(A,E);b.receiveShadow=!0,t.add(b);let M=pn(new _t({map:R.map,roughness:1,color:"#a89880"})),I=(ot,Lt,D,ut)=>{let Z=[],xt=[],pt=[];for(let He=0;He<=60;He++){let ie=He/60,ln=ot+(D-ot)*ie,vn=Lt+(ut-Lt)*ie;if(Z.push(ln,we,vn,ln,Tn(ln,vn),vn),xt.push(ie*3,0,ie*3,.35),He<60){let li=He*2;pt.push(li,li+2,li+1,li+1,li+2,li+3)}}let Vt=new Wt;Vt.setAttribute("position",new Pt(Z,3)),Vt.setAttribute("uv",new Pt(xt,2)),Vt.setIndex(pt),Vt.computeVertexNormals();let Ae=new Y(Vt,M);Ae.material.side=se,t.add(Ae)},H=ve/2-.004,B=be/2-.004;I(-H,B,H,B),I(-H,-B,-H,B),I(H,B,H,-B);let O=n_(),J=pn(new _t({vertexColors:!0,map:O.map,normalMap:O.normal,normalScale:new rt(1.4,1.4),roughness:.9}));[[-1.45,-.5,.42,"#7b766c"],[-1,-.7,.26,"#6f6a62"],[-1.75,.05,.2,"#837c70"],[1.3,-.5,.5,"#76726a"],[.75,-.72,.24,"#6a665e"],[1.8,.2,.18,"#8a8378"],[.25,.35,.12,"#7e786e"]].forEach(([ot,Lt,D,ut],X)=>{let Z=new Y(c_(D,100+X,new tt(ut)),J);Z.position.set(ot,Tn(ot,Lt)-D*.08,Lt),Z.rotation.y=X*1.7,Z.castShadow=!0,Z.receiveShadow=!0,t.add(Z)});let nt=pn(new _t({map:r_(),roughness:.92,color:"#b59a84"})),z=[tc([new T(-.9,Tn(-.9,-.3),-.3),new T(-.3,0+we+.5,-.55),new T(.3,we+1.05,-.7),new T(.6,we+1.5,-.82)],.1,.03),tc([new T(-.3,we+.5,-.55),new T(-.55,we+.95,-.65),new T(-.5,we+1.35,-.8)],.05,.015),tc([new T(.1,we+.85,-.65),new T(.45,we+.95,-.45),new T(.7,we+1.15,-.4)],.04,.012),tc([new T(-.2,Tn(-.2,.1),.1),new T(.3,we+.36,-.1),new T(.7,we+.55,-.35)],.06,.02)],K=new Y(an(z),nt);K.castShadow=!0,K.receiveShadow=!0,t.add(K);let Q=As(77),lt=Lf({sandY:Tn,SURF:tn,BOT:we,TW:ve,TD:be,lite:e,anubiasSpots:[[-1.45,Tn(-1.45,-.5)+.3,-.32,7],[1.3,Tn(1.3,-.5)+.36,-.28,9],[.75,Tn(.75,-.72)+.16,-.6,4]],fernSpots:[[-.3,we+.52,-.52,8],[.12,we+.88,-.64,6],[.62,we+.56,-.36,5]],carpetPatches:[[-.35,.5,.65],[.85,.55,.5],[-1.5,.6,.4],[1.75,.62,.32],[.25,.68,.4]]});t.add(lt.group),this.floaters=lt.floaters;let wt=e?160:420,Ct=new en(new vs(.03,1),pn(new _t({roughness:.6})),wt),G=new Nt,et=new ge,gt=new T,dt=new T,Et=new tt,Ft=["#d8d0c0","#8a8278","#5d554c","#b49a78","#e8e4da","#6e5a48"];for(let ot=0;ot<wt;ot++){let Lt=(Q()-.5)*(ve-.1),D=be/2-.05-Q()*Q()*1.2,ut=.4+Q()*1.2;et.setFromEuler(new Fe(Q()*3,Q()*6,Q()*3)),G.compose(dt.set(Lt,Tn(Lt,D),D),et,gt.set(ut,ut*.6,ut*.85)),Ct.setMatrixAt(ot,G),Ct.setColorAt(ot,Et.set(Ft[Math.floor(Q()*Ft.length)]))}Ct.receiveShadow=!0,t.add(Ct);let Ot=new Ln({color:"#e8f6f8",roughness:.05,metalness:0,transparent:!0,opacity:.25,clearcoat:1}),ee=pn(new _t({color:"#141716",roughness:.5})),kt=new Ee,Te=new Y(new xe(.045,.045,1.25,16),Ot),U=new Y(new xe(.025,.025,1.05,12),pn(new _t({color:"#6a4a30",roughness:.6}))),qe=new Y(new xe(.05,.05,.14,16),ee);qe.position.y=.68;let qt=new Y(new xe(.01,.01,.5,6),ee);qt.position.y=.98,kt.add(Te,U,qe,qt),kt.position.set(1.88,tn-.6,-be/2+.09),kt.rotation.z=.06,t.add(kt);let Xt=new Ee,Dt=new Y(new xe(.03,.03,Dn,12),ee);Dt.position.y=.25;let fe=new Y(new xe(.055,.055,.32,16),pn(new _t({color:"#2b2f2c",roughness:.6})));fe.position.y=-Dn/2+.55,Xt.add(Dt,fe),Xt.position.set(-1.92,0,-be/2+.1),t.add(Xt);let Ut=ws(Si(256,17,4,4),3);Ut.repeat.set(3,1.5),this.ripple=Ut;let P=new Y(new Ve(ve-.01,be-.01),new Ln({color:"#a9dce4",roughness:.03,metalness:0,transparent:!0,opacity:.35,normalMap:Ut,normalScale:new rt(.35,.35),side:se,depthWrite:!1,ior:1.33,specularIntensity:1}));P.rotation.x=-Math.PI/2,P.position.y=tn,P.renderOrder=6,t.add(P),this.surfTop=P,e||(this.tir=new yo(new Ve(ve-.01,be-.01),{textureWidth:512,textureHeight:512,clipBias:.003,shader:l_}),this.tir.material.transparent=!0,this.tir.material.depthWrite=!1,this.tir.rotation.x=Math.PI/2,this.tir.position.y=tn,this.tir.renderOrder=6,t.add(this.tir));let w=new on({color:"#dff6ff",transparent:!0,opacity:.35,depthWrite:!1});for(let[ot,Lt,D,ut]of[[ve,0,be/2-.003,0],[ve,0,-be/2+.003,0],[be,-ve/2+.003,0,Math.PI/2],[be,ve/2-.003,0,Math.PI/2]]){let X=new Y(new Ve(ot,.018),w);X.position.set(Lt,tn-.005,D),X.rotation.y=ut,X.renderOrder=7,t.add(X)}this.rayMat=new De({uniforms:{uTime:Es.uAquaTime},transparent:!0,depthWrite:!1,blending:Kn,side:se,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec2 vUv;
        void main(){
          float edge = pow(sin(3.14159 * vUv.x), 2.0);
          float fall = pow(vUv.y, 1.6);
          float flick = 0.55 + 0.45 * sin(uTime * 0.6 + vUv.x * 7.0 + vUv.y * 2.0) * sin(uTime * 0.37 + vUv.x * 13.0);
          gl_FragColor = vec4(vec3(0.75, 0.95, 1.0) * edge * fall * flick * 0.075, 1.0);
        }`}),this.rays=new Ee;for(let ot=0;ot<9;ot++){let Lt=.18+Q()*.45,D=new Y(new Ve(Lt,tn-we-.15),this.rayMat);D.position.set(-ve/2+.4+ot/8*(ve-.8)+(Q()-.5)*.2,(tn+we)/2+.05,(Q()-.5)*(be-.6)),D.rotation.z=.12+(Q()-.5)*.08,D.renderOrder=8,this.rays.add(D)}t.add(this.rays);let k=new Y(new ue(ve+.04,Dn+.04,be+.04),new Ln({color:"#eaf8f6",roughness:0,metalness:0,transparent:!0,opacity:.08,clearcoat:1,clearcoatRoughness:0,depthWrite:!1}));k.renderOrder=10,t.add(k);let j=new Ln({color:"#7ec4ae",roughness:.05,transparent:!0,opacity:.55,depthWrite:!1}),it=new _t({color:"#0d0f0e",roughness:.6,transparent:!0,opacity:.85}),$=ve/2+.02,St=Dn/2+.02,ft=be/2+.02,vt=.035,Jt=(ot,Lt,D,ut,X,Z,xt)=>{let pt=new Y(new ue(ot,Lt,D),xt);pt.position.set(ut,X,Z),pt.renderOrder=11,t.add(pt)};for(let ot of[-$,$])for(let Lt of[-ft,ft])Jt(vt,Dn+.04,vt,ot,0,Lt,j),Jt(.02,Dn-.05,.02,ot-Math.sign(ot)*.03,0,Lt-Math.sign(Lt)*.03,it);for(let ot of[-St,St]){for(let Lt of[-ft,ft])Jt(ve+.07,vt,vt,0,ot,Lt,j);for(let Lt of[-$,$])Jt(vt,vt,be+.07,Lt,ot,0,j)}for(let ot of[-ft+.03,ft-.03])Jt(ve-.02,.02,.02,0,we+.01,ot,it);let at=new _t({color:"#1a1c1e",roughness:.35,metalness:.6}),Mt=new Y(new ue(ve-.3,.05,.32),at);Mt.position.set(0,Dn/2+.3,.1),t.add(Mt);for(let ot of[-(ve-.3)/2,(ve-.3)/2]){let Lt=new Y(new ue(.04,.28,.3),at);Lt.position.set(ot+Math.sign(ot)*.15,Dn/2+.16,.1),t.add(Lt)}let Ht=new Y(new Ve(ve-.4,.22),new on({color:"#ffffff"}));Ht.rotation.x=Math.PI/2,Ht.position.set(0,Dn/2+.272,.1),t.add(Ht),this.bubbleN=70,this.bubblePos=new Float32Array(this.bubbleN*3),this.bubbleSize=new Float32Array(this.bubbleN),this.bubbleSeed=new Float32Array(this.bubbleN);for(let ot=0;ot<this.bubbleN;ot++)this.bubbleSeed[ot]=Math.random()*100,this.resetBubble(ot,!0);let zt=new Wt;zt.setAttribute("position",new re(this.bubblePos,3)),zt.setAttribute("aSize",new re(this.bubbleSize,1)),this.bubbleU={map:{value:o_()},uScale:{value:400}},this.bubbles=new jn(zt,new De({uniforms:this.bubbleU,transparent:!0,depthWrite:!1,vertexShader:`attribute float aSize; uniform float uScale;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map;
        void main(){ vec4 c = texture2D(map, gl_PointCoord); gl_FragColor = c; }`})),this.bubbles.renderOrder=9,this.bubbles.frustumCulled=!1,t.add(this.bubbles);let bt=e?120:300;this.speckPos=new Float32Array(bt*3);for(let ot=0;ot<bt;ot++)this.speckPos[ot*3]=(Math.random()-.5)*(ve-.1),this.speckPos[ot*3+1]=we+.3+Math.random()*(tn-we-.35),this.speckPos[ot*3+2]=(Math.random()-.5)*(be-.1);let Qt=new Wt;Qt.setAttribute("position",new re(this.speckPos,3)),this.specks=new jn(Qt,new Qn({size:.012,map:a_(),transparent:!0,opacity:.45,depthWrite:!1,color:"#e6f2e8"})),this.specks.frustumCulled=!1,t.add(this.specks)}resetBubble(t,e){let n=t%4!==3,s=n?-1.62:1.6,r=n?-.72:-.8;this.bubblePos[t*3]=s+(Math.random()-.5)*.06,this.bubblePos[t*3+1]=e?we+Math.random()*(tn-we):n?Tn(s,r)+.05:tn-.35-Math.random()*.1,this.bubblePos[t*3+2]=r+(Math.random()-.5)*.06,this.bubbleSize[t]=.012+Math.random()*Math.random()*.035}setFish(t){for(let e of this.fish)this.scene.remove(e.group),ni(e);this.fish=t.map((e,n)=>{let s=Ss(e.sp,e.len);s.uniforms.uTintOn.value=2;let r=Math.min(1.35,Math.max(.3,.32+s.lenM*.45));return s.group.scale.setScalar(r),s.dispLen=r,s.index=n,s.flat=!!e.sp.shape.flat,s.group.position.copy(this.randomPoint(r,s.flat)),s.data={heading:Math.random()*6.28,target:this.randomPoint(r,s.flat),speed:.25+Math.random()*.2,pause:0},s.group.traverse(o=>{o.userData.fishIndex=n,o.isMesh&&(o.castShadow=!0)}),this.scene.add(s.group),s})}randomPoint(t,e=!1){let n=(Math.random()-.5)*(ve-t-.4),s=(Math.random()-.5)*(be-.7),r=Tn(n,s)+.12+t*.08;return new T(n,e?r+Math.random()*.15:r+.1+Math.random()*(tn-.35-r),s)}resize(t,e){this.camera.aspect=t/e,this.camera.fov=t/e<1.3?60:45,this.camera.updateProjectionMatrix()}rotate(t,e){this.yaw=Math.max(-.9,Math.min(.9,this.yaw-t*.005)),this.pitch=Math.max(-.15,Math.min(.5,this.pitch+e*.004))}zoom(t){this.dist=Math.max(3.4,Math.min(9,this.dist*(1+t)))}pick(t,e){let n=new Ha;n.setFromCamera(new rt(t,e),this.camera);let s=n.intersectObjects(this.fish.map(r=>r.group),!0);return s.length?s[0].object.userData.fishIndex:-1}update(t){this.time+=t,Es.uAquaTime.value=this.time,this.ripple.offset.set(this.time*.02,this.time*.013),Df(this.floaters,this.time,tn,ve,be);for(let n of this.fish){let s=n.data,r=n.group.position,o=s.target;s.pause>0&&(s.pause-=t);let a=o.x-r.x,c=o.y-r.y,l=o.z-r.z,h=Math.hypot(a,l),d=Math.atan2(-l,a)-s.heading;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;s.heading+=Math.max(-1.2*t,Math.min(1.2*t,d));let f=s.pause>0?.03:s.speed*(.4+Math.min(1,h));r.x+=Math.cos(s.heading)*f*t,r.z-=Math.sin(s.heading)*f*t,r.y+=Math.max(-.15,Math.min(.15,c))*t;let g=ve/2-n.dispLen*.5-.1,x=be/2-n.dispLen*.3-.1;r.x=Math.max(-g,Math.min(g,r.x)),r.z=Math.max(-x,Math.min(x,r.z)),r.y=Math.max(Tn(r.x,r.z)+.1+n.dispLen*.06,Math.min(tn-.25,r.y)),n.group.rotation.y=s.heading,n.uniforms.uBend.value+=(Math.max(-.12,Math.min(.12,-d*.25))-n.uniforms.uBend.value)*Math.min(1,t*3),n.uniforms.uFreq.value=1,n.uniforms.uTime.value+=t*(s.pause>0?3:7),n.uniforms.uAmp.value=s.pause>0?.025:.055,h<.25&&(s.target=this.randomPoint(n.dispLen,n.flat),Math.random()<.3&&(s.pause=1+Math.random()*2))}for(let n=0;n<this.bubbleN;n++){let s=this.bubbleSize[n];this.bubblePos[n*3+1]+=t*(.3+s*14),this.bubblePos[n*3]+=Math.sin(this.time*6+this.bubbleSeed[n])*t*.06,this.bubblePos[n*3+2]+=Math.cos(this.time*5+this.bubbleSeed[n])*t*.04,this.bubblePos[n*3+1]>tn-.01&&this.resetBubble(n,!1)}this.bubbles.geometry.attributes.position.needsUpdate=!0;for(let n=0;n<this.speckPos.length;n+=3)this.speckPos[n]+=Math.sin(this.time*.3+n)*t*.01,this.speckPos[n+1]+=Math.sin(this.time*.21+n*.7)*t*.008;this.specks.geometry.attributes.position.needsUpdate=!0;let e=this.camera;e.position.set(Math.sin(this.yaw)*this.dist*Math.cos(this.pitch),.15+Math.sin(this.pitch)*this.dist,Math.cos(this.yaw)*this.dist*Math.cos(this.pitch)),e.lookAt(0,-.1,0);for(let n of this.rays.children)n.rotation.y=this.yaw;if(Es.uAquaStart.value=this.tankBox.distanceToPoint(e.position),this.tir){let n=e.position.y<tn;this.tir.visible=n,this.surfTop.visible=!n,this.tir.material.uniforms.uTime.value=this.time}}render(t){if(!this.envRT){let n=new Wi(t);this.envRT=n.fromScene(new Qa,.04),n.dispose(),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.35}let e=t.getDrawingBufferSize(this._sz||(this._sz=new rt));if(this.tir){let n=Math.max(256,Math.floor(e.x*.5)),s=Math.max(128,Math.floor(e.y*.5)),r=this.tir.getRenderTarget();(r.width!==n||r.height!==s)&&r.setSize(n,s)}this.bubbleU.uScale.value=e.y/(2*Math.tan(this.camera.fov*Math.PI/360)),t.render(this.scene,this.camera)}};var An=()=>new T,nc=class{constructor(t){this.scene=t,this.segs=24,this.radial=8,this.length=2.5;let e=(this.segs+1)*(this.radial+1),n=new Float32Array(e*3),s=[],r=this.radial+1;for(let d=0;d<this.segs;d++)for(let f=0;f<this.radial;f++){let g=d*r+f,x=g+r;s.push(g,x,g+1,x,x+1,g+1)}this.geo=new Wt,this.geo.setAttribute("position",new re(n,3)),this.geo.setAttribute("normal",new re(new Float32Array(e*3),3)),this.geo.setIndex(s),this.blankMat=new _t({color:"#c8a45a",roughness:.35,metalness:.25}),this.blank=new Y(this.geo,this.blankMat),this.blank.frustumCulled=!1,t.add(this.blank),this.handle=new Y(new xe(.03,.026,.55,12),new _t({color:"#a8835a",roughness:.95})),t.add(this.handle),this.reel=new Ee;let o=new Y(new xe(.055,.055,.05,20),new _t({color:"#30343a",metalness:.8,roughness:.3}));o.rotation.z=Math.PI/2,this.reel.add(o);let a=new Y(new Ua(.056,.006,6,20),new _t({color:"#c0c4c8",metalness:.9,roughness:.2}));a.rotation.y=Math.PI/2,a.position.x=.027,this.reel.add(a),this.crank=new Ee;let c=new Y(new ue(.008,.075,.012),new _t({color:"#b8bcc0",metalness:.9,roughness:.25}));c.position.y=.035;let l=new Y(new xe(.012,.012,.03,10),new _t({color:"#202020",roughness:.6}));l.rotation.z=Math.PI/2,l.position.set(.018,.07,0),this.crank.add(c,l),this.crank.position.x=.04,this.reel.add(this.crank);let h=new Y(new ue(.012,.05,.02),new _t({color:"#30343a",metalness:.7,roughness:.3}));h.position.y=.05,this.reel.add(h),t.add(this.reel),this.linePts=40;let u=new Float32Array(this.linePts*3);this.lineGeo=new Wt,this.lineGeo.setAttribute("position",new re(u,3)),this.lineMat=new ro({color:"#f4f4f0",transparent:!0,opacity:.85}),this.line=new Sa(this.lineGeo,this.lineMat),this.line.frustumCulled=!1,t.add(this.line),this.tip=An(),this.base=An(),this.crankAngle=0}setColor(t){this.blankMat.color.set(t)}update(t,e,n,s,r){let o=this.length;this.base.copy(t);let a=An().subVectors(s,t),c=a.dot(e),l=a.sub(An().copy(e).multiplyScalar(c)).normalize(),h=[];for(let E=0;E<=this.segs;E++){let A=E/this.segs,C=An().copy(t).addScaledVector(e,o*A*(1-r*.18*A*A));C.addScaledVector(l,o*r*.55*A*A*A),h.push(C)}this.tip.copy(h[this.segs]);let u=this.geo.attributes.position.array,d=this.geo.attributes.normal.array,f=An(),g=An(),x=An(),p=An(),m=0;for(let E=0;E<=this.segs;E++){let A=E/this.segs,C=h[Math.max(0,E-1)],b=h[Math.min(this.segs,E+1)];f.subVectors(b,C).normalize(),g.crossVectors(f,n).normalize(),x.crossVectors(g,f).normalize();let M=.017*(1-A)+.0035*A;for(let I=0;I<=this.radial;I++){let H=I/this.radial*Math.PI*2;p.copy(g).multiplyScalar(Math.cos(H)).addScaledVector(x,Math.sin(H)),u[m]=h[E].x+p.x*M,d[m++]=p.x,u[m]=h[E].y+p.y*M,d[m++]=p.y,u[m]=h[E].z+p.z*M,d[m++]=p.z}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0;let _=new ge().setFromUnitVectors(new T(0,1,0),e);this.handle.quaternion.copy(_),this.handle.position.copy(t).addScaledVector(e,-.18);let y=An().crossVectors(e,n).normalize(),v=An().crossVectors(y,e).normalize().negate();this.reel.position.copy(t).addScaledVector(e,.05).addScaledVector(v,.085);let R=new Nt().makeBasis(y,An().copy(v).negate(),An().copy(e).negate());this.reel.quaternion.setFromRotationMatrix(R),this.crank.rotation.x=this.crankAngle}updateLine(t,e,n=!0){if(this.line.visible=n,!n)return;let s=this.tip,r=s.distanceTo(t),o=Math.max(0,1-e)*(.15+r*.045),a=this.lineGeo.attributes.position.array;for(let c=0;c<this.linePts;c++){let l=c/(this.linePts-1);a[c*3]=s.x+(t.x-s.x)*l,a[c*3+1]=s.y+(t.y-s.y)*l-o*4*l*(1-l),a[c*3+2]=s.z+(t.z-s.z)*l}this.lineGeo.attributes.position.needsUpdate=!0}},ic=class{constructor(t){this.group=new Ee;let e=new Y(new gn(.06,16,8,0,Math.PI*2,0,Math.PI/2),new _t({color:"#f4f4f4",roughness:.3})),n=new Y(new gn(.06,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new _t({color:"#e0281e",roughness:.3})),s=new Y(new xe(.008,.008,.16,6),new _t({color:"#f4f4f4"}));s.position.y=.1;let r=new _t({color:"#ff8a00",emissive:"#ff6a00",emissiveIntensity:.6}),o=new Y(new gn(.018,8,6),r);o.position.y=.18,this.tipMat=r,this.group.add(e,n,s,o),t.add(this.group),this.group.visible=!1}},sc=class{constructor(t){this.scene=t,this.max=400,this.pos=new Float32Array(this.max*3),this.col=new Float32Array(this.max*3),this.vel=new Float32Array(this.max*3),this.life=new Float32Array(this.max),this.maxLife=new Float32Array(this.max);let e=new Wt;e.setAttribute("position",new re(this.pos,3)),e.setAttribute("color",new re(this.col,3)),this.points=new jn(e,new Qn({size:.14,map:Za(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Kn,sizeAttenuation:!0})),this.points.frustumCulled=!1,this.points.renderOrder=8,t.add(this.points),this.next=0,this.rings=[];let n=new Da(.85,1,40);n.rotateX(-Math.PI/2);for(let s=0;s<16;s++){let r=new Y(n,new on({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}));r.visible=!1,r.renderOrder=7,r.userData={t:0,dur:1,size:1},t.add(r),this.rings.push(r)}this.ringIdx=0}splash(t,e=1,n=40){for(let s=0;s<n;s++){let r=this.next;this.next=(this.next+1)%this.max;let o=Math.random()*Math.PI*2,a=Math.random()*.15*e;this.pos[r*3]=t.x+Math.cos(o)*a,this.pos[r*3+1]=t.y+.02,this.pos[r*3+2]=t.z+Math.sin(o)*a;let c=(.5+Math.random()*1.6)*e;this.vel[r*3]=Math.cos(o)*c*.6,this.vel[r*3+1]=(1.5+Math.random()*2.5)*Math.sqrt(e),this.vel[r*3+2]=Math.sin(o)*c*.6,this.life[r]=this.maxLife[r]=.5+Math.random()*.6}this.ripple(t,e*1.4,1.4),this.ripple(t,e*.8,1)}ripple(t,e=1,n=1.6){let s=this.rings[this.ringIdx];this.ringIdx=(this.ringIdx+1)%this.rings.length,s.position.set(t.x,.04,t.z),s.userData.t=0,s.userData.dur=n,s.userData.size=e,s.visible=!0}update(t,e){for(let n=0;n<this.max;n++){if(this.life[n]<=0){this.col[n*3]=this.col[n*3+1]=this.col[n*3+2]=0;continue}this.life[n]-=t,this.vel[n*3+1]-=9.8*t,this.pos[n*3]+=this.vel[n*3]*t,this.pos[n*3+1]+=this.vel[n*3+1]*t,this.pos[n*3+2]+=this.vel[n*3+2]*t,this.pos[n*3+1]<-.05&&(this.life[n]=0);let s=Math.max(0,this.life[n]/this.maxLife[n])*.75;this.col[n*3]=s*.95,this.col[n*3+1]=s*.98,this.col[n*3+2]=s}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0;for(let n of this.rings){if(!n.visible)continue;let s=n.userData;s.t+=t;let r=s.t/s.dur;if(r>=1){n.visible=!1;continue}let o=.1+r*s.size;n.scale.set(o,1,o),n.position.y=e.waterHeight(n.position.x,n.position.z)+.02,n.material.opacity=(1-r)*.5}}};var Mo=Math.PI/180,rc=class{constructor(){this.native=typeof window.FishingNative!="undefined"?window.FishingNative:null,this.mode=this.native?"native":"none",this.grav=[0,9.81,0],this.gyro=[0,0,0],this.hasGyro=!1,this.sensorFresh=!1,this.lastMotion=0,this.sensitivity=1,this.useSensors=!0,this.pitch=0,this.roll=0,this.calibPitch=35,this.calibRoll=0,this.steer=0,this.raise=0,this.gyroMag=0,this.keySteer=0,this.keys={},this.pointerSteer=0,this.pointerSteerActive=!1,this.swingQueue=[],this.capturing=!1,this.peak=0,this.capT=0,this.cooldown=0,this.swingThreshold=3.6,this._onMotion=this._onMotion.bind(this),window.addEventListener("keydown",t=>{this.keys[t.code]=!0,t.code==="Space"&&this.swingQueue.push(9)}),window.addEventListener("keyup",t=>{this.keys[t.code]=!1})}async enableBrowserMotion(){if(this.native)return!0;try{return typeof DeviceMotionEvent!="undefined"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(window.addEventListener("devicemotion",this._onMotion),!0)}catch{return!1}}_screenAngle(){return screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:typeof window.orientation=="number"?(window.orientation+360)%360:0}_remap(t,e,n,s){switch(this._screenAngle()){case 90:s[0]=-e,s[1]=t;break;case 180:s[0]=-t,s[1]=-e;break;case 270:s[0]=e,s[1]=-t;break;default:s[0]=t,s[1]=e}s[2]=n}_onMotion(t){let e=t.accelerationIncludingGravity;if(!e||e.x===null)return;let n=[0,0,0];this._remap(e.x,e.y,e.z,n);for(let r=0;r<3;r++)this.grav[r]+=(n[r]-this.grav[r])*.25;let s=t.rotationRate;if(s&&s.alpha!==null){let r=[0,0,0];this._remap((s.beta||0)*Mo,(s.gamma||0)*Mo,(s.alpha||0)*Mo,r),this.gyro=r,this.hasGyro=!0}this.mode="motion",this.lastMotion=performance.now()}sensorsAvailable(){return this.useSensors?this.mode==="native"?this.sensorFresh:this.mode==="motion"?performance.now()-this.lastMotion<1500:!1:!1}calibrate(){this.calibPitch=this.pitch,this.calibRoll=this.roll}update(t){if(this.native)try{let l=this.native.getSensors().split(",").map(Number);this.grav[0]=l[0],this.grav[1]=l[1],this.grav[2]=l[2],this.gyro[0]=l[3],this.gyro[1]=l[4],this.gyro[2]=l[5],this.hasGyro=l[6]===1,this.sensorFresh=l[7]===1}catch{this.sensorFresh=!1}let[e,n,s]=this.grav;this.pitch=Math.atan2(s,Math.max(Math.abs(n),.001)*Math.sign(n||1))/Mo,this.roll=Math.atan2(-e,n)/Mo,this.keySteer=(this.keys.ArrowRight||this.keys.KeyD?1:0)-(this.keys.ArrowLeft||this.keys.KeyA?1:0);let r=(this.keys.ArrowUp||this.keys.KeyW?1:0)-(this.keys.ArrowDown||this.keys.KeyS?1:0);if(this.sensorsAvailable()){let l=this.roll-this.calibRoll;this.steer=Uf(l/28,-1,1),this.raise=Uf((this.calibPitch-this.pitch)/25,-1,1),this.keySteer&&(this.steer=this.keySteer)}else{let l=this.keySteer||(this.pointerSteerActive?this.pointerSteer:0);this.steer+=(l-this.steer)*Math.min(1,t*8),this.raise+=(r*.8-this.raise)*Math.min(1,t*5)}let[o,a,c]=this.gyro;this.gyroMag=Math.sqrt(o*o+a*a+c*c)*this.sensitivity,(!this.useSensors||!this.hasGyro)&&(this.gyroMag=0),this.cooldown>0&&(this.cooldown-=t),!this.capturing&&this.cooldown<=0&&this.gyroMag>this.swingThreshold&&(this.capturing=!0,this.peak=0,this.capT=0),this.capturing&&(this.peak=Math.max(this.peak,this.gyroMag),this.capT+=t,this.capT>.16&&(this.capturing=!1,this.cooldown=.45,this.swingQueue.push(this.peak)))}popSwing(){if(!this.swingQueue.length)return 0;let t=Math.max(...this.swingQueue);return this.swingQueue.length=0,t}clearSwings(){this.swingQueue.length=0}};function Uf(i,t,e){return i<t?t:i>e?e:i}var si=typeof window.FishingNative!="undefined"?window.FishingNative:null,ye={enabled:!0,strength:1,_lastRumble:0,available(){if(si)try{return si.hasVibrator()}catch{return!1}return typeof navigator.vibrate=="function"},buzz(i,t=255){if(this.enabled&&(t=Math.round(Math.min(255,t*this.strength)),!(t<=0))){if(si){try{si.vibrate(Math.round(i),t)}catch{}return}navigator.vibrate&&navigator.vibrate(Math.max(5,Math.round(i*Math.max(.3,t/255))))}},pattern(i){if(!this.enabled)return;if(si){try{si.pattern(i.map(n=>Math.round(n[0])).join(","),i.map(n=>Math.round(Math.min(255,n[1]*this.strength))).join(","))}catch{}return}if(!navigator.vibrate)return;let t=[],e=!0;for(let[n,s]of i){let r=s>0;t.length===0&&!r&&(t.push(0),e=!1),r===e?(t.push(n),e=!e):t[t.length-1]+=n}navigator.vibrate(t)},rumble(i,t){if(!this.enabled||i<=.02)return;let e=si?95:140;t-this._lastRumble<e||(this._lastRumble=t,si?this.buzz(e+15,25+i*230):navigator.vibrate&&navigator.vibrate(Math.round(10+i*90)))},stop(){if(si)try{si.cancelVibration()}catch{}else navigator.vibrate&&navigator.vibrate(0)},nibble(){this.buzz(28,90)},bite(){this.pattern([[140,255],[70,0],[220,255],[60,0],[90,200]])},cast(){this.pattern([[18,120],[40,0],[30,200]])},land(){this.buzz(25,70)},hookSet(){this.pattern([[60,255],[30,0],[40,180]])},jump(){this.pattern([[80,255],[40,0],[120,220]])},snap(){this.pattern([[350,255],[60,0],[80,120]])},catch(){this.pattern([[60,180],[60,0],[60,220],[60,0],[200,255]])},tick(){this.buzz(12,60)}};var oc=class{constructor(){this.ctx=null,this.enabled=!0,this.master=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*2;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;this._ambient()}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.enabled&&this.ctx.resume()}setEnabled(t){this.enabled=t,this.ctx&&(t?this.ctx.resume():this.ctx.suspend())}_noiseSrc(){let t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=!0,t}_ambient(){let t=this._noiseSrc(),e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=420;let n=this.ctx.createGain();n.gain.value=.05;let s=this.ctx.createOscillator();s.frequency.value=.18;let r=this.ctx.createGain();r.gain.value=.03,s.connect(r).connect(n.gain),t.connect(e).connect(n).connect(this.master),t.start(),s.start(),this.ambientGain=n}splash(t=1){if(!this.ctx)return;let e=this.ctx.currentTime,n=this._noiseSrc(),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1800/Math.sqrt(t),e),s.frequency.exponentialRampToValueAtTime(400,e+.4*t),s.Q.value=.8;let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.5*Math.min(1.5,t),e+.02),r.gain.exponentialRampToValueAtTime(1e-4,e+.5*t+.1),n.connect(s).connect(r).connect(this.master),n.start(e,Math.random()),n.stop(e+.7*t+.2),this.plop(.6)}step(t="earth"){if(!this.ctx)return;let e=this.ctx.currentTime,n=this._noiseSrc(),s=this.ctx.createBiquadFilter(),r={wood:[520,2.2,.16,.09],earth:[900,.7,.07,.07],snow:[2600,.6,.09,.12],stone:[1500,1.2,.08,.05],water:[700,.9,.1,.18]}[t]||[900,.7,.07,.07];s.type="bandpass",s.frequency.value=r[0]*(.85+Math.random()*.3),s.Q.value=r[1];let o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(r[2],e+.01),o.gain.exponentialRampToValueAtTime(1e-4,e+r[3]),n.connect(s).connect(o).connect(this.master),n.start(e,Math.random()),n.stop(e+r[3]+.05),t==="wood"&&this.tone(110+Math.random()*30,0,.07,"sine",.12)}plop(t=1){if(!this.ctx)return;let e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(520,e),n.frequency.exponentialRampToValueAtTime(140,e+.12);let s=this.ctx.createGain();s.gain.setValueAtTime(.25*t,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.15),n.connect(s).connect(this.master),n.start(e),n.stop(e+.16)}whoosh(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this._noiseSrc(),n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(400,t),n.frequency.exponentialRampToValueAtTime(2500,t+.25),n.Q.value=2;let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.35,t+.1),s.gain.exponentialRampToValueAtTime(1e-4,t+.35),e.connect(n).connect(s).connect(this.master),e.start(t),e.stop(t+.4);let r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(60,t),r.frequency.linearRampToValueAtTime(30,t+.8);let o=this.ctx.createGain();o.gain.setValueAtTime(.04,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.9),r.connect(o).connect(this.master),r.start(t),r.stop(t+.9)}click(t=.12,e=2400){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="square",s.frequency.value=e;let r=this.ctx.createGain();r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.02),s.connect(r).connect(this.master),s.start(n),s.stop(n+.03)}drag(t){this.click(.05+t*.08,900+Math.random()*300)}snap(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(1400,t),e.frequency.exponentialRampToValueAtTime(90,t+.35);let n=this.ctx.createGain();n.gain.setValueAtTime(.35,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.4),e.connect(n).connect(this.master),e.start(t),e.stop(t+.42)}tone(t,e,n,s="triangle",r=.18){let o=this.ctx.currentTime+e,a=this.ctx.createOscillator();a.type=s,a.frequency.value=t;let c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(r,o+.02),c.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(c).connect(this.master),a.start(o),a.stop(o+n+.05)}fanfare(t=1){if(!this.ctx)return;[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.tone(n,s*.09,.35)),t>=3&&[1174.66,1318.5,1567.98].forEach((n,s)=>this.tone(n,.4+s*.08,.5,"sine",.14)),t>=5&&[783.99,987.77,1174.66,1567.98].forEach(n=>this.tone(n,.75,1.2,"sine",.08))}fail(){this.ctx&&[392,329.63,261.63].forEach((t,e)=>this.tone(t,e*.14,.3,"triangle",.14))}coin(){this.ctx&&(this.tone(987.77,0,.08,"square",.06),this.tone(1318.5,.07,.25,"square",.06))}};var ct=i=>document.getElementById(i),Un=(i,t)=>i+Math.random()*(t-i),ke=(i,t,e)=>i<t?t:i>e?e:i,cc=(i,t,e)=>i+(t-i)*e,Je=()=>new T,h_=45,uu="nakssiwang-gogo-v1";function Nf(){return{coins:0,rod:0,owned:[0],log:{},hour:6.2,total:0,loc:"lake",unlocked:["lake"],tank:[],spot:{},spotsOwned:[],walkPos:{},settings:{vib:!0,vibStrength:1,sound:!0,sensors:!0,sens:1,quality:"medium"}}}function u_(){try{let i=JSON.parse(localStorage.getItem(uu));if(i){let t=Nf();return{...t,...i,settings:{...t.settings,...i.settings||{}}}}}catch{}return Nf()}var st=u_();function Oe(){st.hour=ne.hour;try{localStorage.setItem(uu,JSON.stringify(st))}catch{}}var Ar=ct("scene"),qn=new eo({canvas:Ar,antialias:!0,powerPreference:"high-performance"}),Is=xo[st.settings.quality]?st.settings.quality:"medium",Vf=xo[Is];qn.setPixelRatio(Math.min(window.devicePixelRatio||1,Vf.pixelRatio));qn.toneMapping=ka;qn.toneMappingExposure=.95;qn.shadowMap.enabled=Vf.shadows;qn.shadowMap.type=Eh;var cn=new Gn,We=new Ue(60,1,.05,1200);We.rotation.order="YXZ";function Gf(){let i=window.innerWidth,t=window.innerHeight;qn.setSize(i,t,!1),We.aspect=i/t,We.fov=i/t<1.2?75:60,We.updateProjectionMatrix()}window.addEventListener("resize",()=>{Gf(),typeof ci!="undefined"&&ci.resize(window.innerWidth,window.innerHeight)});Gf();var wo=12,ne=new vo(cn,ii(st.loc),qn,Is),Kt=null,Wf=i=>Math.atan2(Math.sin(i),Math.cos(i));function Rr(i){let t=i-Kt.yaw;return[Math.sin(t),-Math.cos(t)]}function du(i){let t=st.walkPos&&st.walkPos[st.loc];i==="free"&&t&&Ps(t.x,t.z)!==null?(Kt=Xf(t.x,t.z,t.yaw),Bt.set(t.x,Kt.ground+fu,t.z),st.spot[st.loc]="free"):(Kt=ne.spotById(i==="free"?"pier":i),Bt.copy(Kt.pos),st.spot[st.loc]=Kt.def.id),te.tYaw=te.yaw=0,te.tPitch=te.pitch=0,ae.yaw=ae.tYaw=0}var fu=1.65,d_={id:"free",kind:"walk",name:"\uC790\uC720 \uD3EC\uC778\uD2B8",icon:"\u{1F6B6}",bonus:{}};function Ps(i,t){if(ii(st.loc).pier==="concrete"){if(Math.abs(i)<1.2&&t>-10&&t<14)return .62}else if(Math.abs(i)<1.2&&t>-8.1&&t<6.1)return .62;for(let s of ne.spots)if(s.def.kind==="rock"&&(i-s.base.x)**2+(t-s.base.z)**2<1.35*1.35)return s.ground;let n=Ze(i,t);return n<-.3||Zh(i,t)>1.55?null:Math.max(n,-.12)}function f_(i,t){let e=ii(st.loc);if(Ps(i,t)===.62&&Math.abs(i)<1.3)return e.pier==="concrete"?"stone":"wood";if(Ze(i,t)<.02)return"water";for(let n of ne.spots)if(n.def.kind==="rock"&&(i-n.base.x)**2+(t-n.base.z)**2<2)return"stone";return st.loc==="glacier"?"snow":"earth"}function pu(i,t){for(let e of ne.spots){if(e.def.kind==="boat"||e.def.kind==="ice")continue;let n=e.def.kind==="pier"?e.pos:e.base,s=e.def.kind==="pier"?3.2:e.def.kind==="rock"?1.8:4.5;if((i-n.x)**2+(t-n.z)**2<s*s)return e.def}return d_}function Xf(i,t,e){var s;let n=(s=Ps(i,t))!=null?s:0;return{def:pu(i,t),pos:new T(i,n+fu,t),yaw:e,ground:n,base:new T(i,n,t),free:!0}}var de={keys:{f:0,b:0,l:0,r:0,tl:0,tr:0,run:0},speed:0,phase:0,holdT:0,defT:0};function p_(i){for(let t=7;t<48;t+=.8){let e=Bt.x+Math.sin(-i)*t,n=Bt.z-Math.cos(i)*t;if(Ze(e,n)<-.8)return!0}return!1}function mu(){if(L.state==="ready"){if(Kt.def.kind==="boat"||Kt.def.kind==="ice"){nn("\uC5EC\uAE30\uC11C\uB294 \uAC78\uC744 \uC218 \uC5C6\uC5B4\uC694 \xB7 \u{1F4CD}\uB85C \uBB3C\uAC00\uB85C \uB3CC\uC544\uAC00\uC138\uC694",2,"bad");return}Kt.free||(Kt=Xf(Bt.x,Bt.z,Kt.yaw)),de.speed=0,Xe("walk"),ye.tick()}}function gu(){if(L.state!=="walk")return;if(qf(),!p_(Kt.yaw)){nn("\uC55E\uCABD\uC5D0 \uBB3C\uC774 \uC5C6\uC5B4\uC694 \xB7 \uBB3C\uC744 \uBC14\uB77C\uBCF4\uACE0 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694",2,"bad");return}let i=pu(Bt.x,Bt.z);Kt.def=i,st.walkPos[st.loc]={x:Bt.x,z:Bt.z,yaw:Kt.yaw},st.spot[st.loc]="free",Oe();for(let t in de.keys)de.keys[t]=0;Xe("ready"),Nn(!0),nn(`${i.icon} ${i.name}\uC5D0\uC11C \uB09A\uC2DC \uC2DC\uC791`,1.6)}function qf(){let i=te.yaw;Kt.yaw=Wf(Kt.yaw+i),te.yaw-=i,te.tYaw-=i}var Ff=0;function m_(){performance.now()-Ff<600||(Ff=performance.now(),ye.tick(),he.step("earth"))}function g_(i){var h,u;let t=de.keys,e=t.tr-t.tl;e&&(te.tYaw-=e*1.3*i),qf();let n=t.f-t.b,s=t.r-t.l,r=n||s;de.holdT=r?de.holdT+i:0;let o=t.run||de.holdT>2.2,a=r?o?3.4:1.6:0;if(de.speed+=(a-de.speed)*Math.min(1,i*(r?4:8)),de.speed>.02&&(r||de.lastDir)){if(r){let M=Math.hypot(n,s);de.lastDir=[n/M,s/M]}let[d,f]=de.lastDir,g=Kt.yaw,x=-Math.sin(g),p=-Math.cos(g),m=Math.cos(g),_=-Math.sin(g),y=de.speed*i,v=(x*d+m*f)*y,R=(p*d+_*f)*y,E=(h=Ps(Bt.x,Bt.z))!=null?h:Kt.ground,A=(M,I)=>{let H=Ps(M,I);if(H===null)return!1;let B=H-E,O=Math.hypot(M-Bt.x,I-Bt.z)||1e-4;return B<.9||B/O<1.1||Math.abs(B)<.08},C=(M,I)=>{let[H,B,O]=ne.resolveCollision(M,I,.42);return!A(H,B)||(O&&m_(),O&&Math.hypot(H-Bt.x,B-Bt.z)<y*.15)?!1:(Bt.x=H,Bt.z=B,!0)};!C(Bt.x+v,Bt.z+R)&&!C(Bt.x+v,Bt.z)&&!C(Bt.x,Bt.z+R)&&(de.speed*=.5);let b=de.phase;de.phase+=y*1.9,Math.floor(b/Math.PI)!==Math.floor(de.phase/Math.PI)&&de.speed>.6&&he.step(f_(Bt.x,Bt.z))}else r||(de.lastDir=null);let c=(u=Ps(Bt.x,Bt.z))!=null?u:Kt.ground;Kt.ground+=(c-Kt.ground)*Math.min(1,i*10);let l=Math.min(1,de.speed/1.6)*(de.speed>2?.05:.032);if(Bt.y=Kt.ground+fu+Math.abs(Math.sin(de.phase))*l-l*.5,Kt.pos.copy(Bt),Kt.base.set(Bt.x,Kt.ground,Bt.z),de.defT-=i,de.defT<=0){de.defT=.3;let d=pu(Bt.x,Bt.z);d!==Kt.def&&(Kt.def=d,Nn(!0))}}var Tr=new wi(16777215,.5);cn.add(Tr,Tr.target);ne.setHour(st.hour);var ri=new nc(cn),bo=new ic(cn),ai=new sc(cn),Pe=new rc,he=new oc;function Ci(){let i=st.settings;ye.enabled=i.vib,ye.strength=i.vibStrength,he.setEnabled(i.sound),Pe.useSensors=i.sensors,Pe.sensitivity=i.sens,ri.setColor(Qi[st.rod].color)}Ci();var ae={yaw:0,pitch:-.1,tYaw:0,tPitch:-.1,shake:0},te={yaw:0,pitch:0,tYaw:0,tPitch:0,drag:null,lastTap:0},lc=new Set(["ready","walk","waiting","approach","retrieve"]),Yf=new ge,Hf=new Fe(0,0,0,"YXZ");function x_(i,t){ae.yaw+=(ae.tYaw-ae.yaw)*Math.min(1,i*2.2),ae.pitch+=(ae.tPitch-ae.pitch)*Math.min(1,i*2.2),ae.shake=Math.max(0,ae.shake-i*2);let e=Math.sin(t*.6)*.008+(Math.random()-.5)*ae.shake*.02,n=Math.sin(t*.83)*.01+(Math.random()-.5)*ae.shake*.02,s=ne.spotBob(Kt);We.position.set(Bt.x+e,Bt.y+n+s.y,Bt.z),!lc.has(L.state)&&!te.drag&&(te.tYaw=0,te.tPitch=0);let r=Math.min(1,i*(te.drag?14:lc.has(L.state)?6:3.5));te.yaw+=(te.tYaw-te.yaw)*r,te.pitch+=(te.tPitch-te.pitch)*r,Hf.set(ae.pitch+n*.2+s.pitch*.6,Kt.yaw+ae.yaw+e*.2,s.roll*.6),Yf.setFromEuler(Hf),We.rotation.set(ke(ae.pitch+te.pitch+n*.2+s.pitch*.6,-1.2,1.2),Kt.yaw+ae.yaw+te.yaw+e*.2,s.roll*.6),We.updateMatrixWorld(),ct("btnRecenter").classList.toggle("show",lc.has(L.state)&&L.state!=="walk"&&(Math.abs(te.tYaw)>.25||Math.abs(te.tPitch)>.2)),Tr.position.copy(We.position).add(Je().set(.6,1.2,.8).applyQuaternion(We.quaternion)),Tr.target.position.copy(We.position).add(Je().set(0,0,-3).applyQuaternion(We.quaternion));let o=L.state==="landing"||L.state==="showcase";Tr.intensity+=((o?2.2:.45+ne.night*.3)-Tr.intensity)*Math.min(1,i*3)}function su(i=-1.8){for(let n=0;n<60;n++){let[s,r]=Rr((Math.random()-.5)*1.8),o=8+Math.random()*75,a=Bt.x+s*o,c=Bt.z+r*o;if(Ze(a,c)<i)return new T(a,0,c)}let[t,e]=Rr(0);return new T(Bt.x+t*30,0,Bt.z+e*30)}function $f(i,t){let e=0,n=i.map(r=>{let o=t(r);return e+=o,o}),s=Math.random()*e;for(let r=0;r<i.length;r++)if(s-=n[r],s<=0)return i[r];return i[i.length-1]}function Zf(i,t=1.7){return i.len[0]+(i.len[1]-i.len[0])*Math.pow(Math.random(),t)}function Jf(){return xn.filter(i=>i.locs.includes(st.loc))}var Ls=[];function mc(){let i=$f(Jf(),n=>Math.pow(Ai[n.rarity].weight,.75)*(Jh(n,ne.hour)?1:.3)),t=Ss(i,Zf(i)),e=su(-2.2);t.group.position.set(e.x,i.shape.flat?-2:Un(-1.4,-.6),e.z),t.data={target:su(-2.2),speed:Un(.35,.9)*(.6+i.speed*.4),heading:Math.random()*6.28,depth:t.group.position.y},cn.add(t.group),Ls.push(t)}du(st.spot[st.loc]||"pier");for(let i=0;i<7;i++)mc();var jh=30;function Kf(i,t,e,n,s=1.4){let r=i.group.position,o=t.x-r.x,a=t.z-r.z,l=Math.atan2(-a,o)-i.data.heading;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;let h=ke(l,-s*n,s*n);return i.data.heading+=h,r.x+=Math.cos(i.data.heading)*e*n,r.z-=Math.sin(i.data.heading)*e*n,i.group.rotation.y=i.data.heading,i.uniforms.uBend.value+=(ke(-l*.25,-.12,.12)-i.uniforms.uBend.value)*Math.min(1,n*3),Math.hypot(o,a)}function ns(i,t,e,n=.06){let s=5+e*9/Math.max(.3,i.lenM);i.uniforms.uFreq.value=1,i.uniforms.uTime.value+=t*Math.min(s,18),i.uniforms.uAmp.value+=(n-i.uniforms.uAmp.value)*Math.min(1,t*4)}function v_(i){for(let t of Ls){Kf(t,t.data.target,t.data.speed,i,.9)<2&&(t.data.target=su(-2.2));let n=t.group.position,s=Ze(n.x,n.z)+.35;n.y+=(Math.min(-.45,Math.max(t.data.depth,s))-n.y)*Math.min(1,i),ns(t,i,t.data.speed,.05)}if(jh-=i,jh<0){jh=Un(25,45);let t=Ls.shift();cn.remove(t.group),ni(t),mc()}}var hc=[];function xu(i){i&&(i.data=i.data||{},i.data.fleeT=0,hc.push(i))}function y_(i){for(let t=hc.length-1;t>=0;t--){let e=hc[t];e.data.fleeT+=i;let n=e.group.rotation.y;e.group.position.x+=Math.cos(n)*3*i,e.group.position.z-=Math.sin(n)*3*i,e.group.position.y-=.8*i,e.inner.rotation.z=Math.max(e.inner.rotation.z-i*2,-.4),ns(e,i,3,.12),e.data.fleeT>2.5&&(cn.remove(e.group),ni(e),hc.splice(t,1))}}var L={state:"title",t:0,aim:0,power:0,target:Je(),castDist:0,zone:"near",bobberPos:Je(),bobberDip:0,bobberDipTarget:0,flightStart:Je(),flightDur:1,released:!1,waitT:0,fish:null,nibbles:0,nibbleT:0,biteWindow:1,rodElev:.75,rodElevT:.75,reelHeld:!1,fight:null,landing:null,catchInfo:null,retrieveStart:Je(),panel:null};window.__game=L;function Xe(i){i!=="fight"&&ct("dirHint").classList.remove("show"),L.state=i,L.t=0,document.body.dataset.state=i,I_()}function __(i){return i<18?"near":i<32?"mid":"far"}var ru={near:"\uAC00\uAE4C\uC6B4 \uBB3C\uAC00",mid:"\uD638\uC218 \uC911\uAC04",far:"\uBA3C \uAE4A\uC740 \uACF3"},uc=0;function nn(i,t=2.2,e=""){let n=ct("toast");n.textContent=i,n.className="show "+e,uc=t}function Xn(i){ct("prompt").innerHTML=i}function gc(){return Pe.sensorsAvailable()&&Pe.hasGyro}function M_(){Xe("charging"),L.power=0}function vu(i){i=ke(i,.08,1),L.aim=ke(Pe.steer*.45,-.5,.5);let t=7+i*41,e=Bt.x,n=Bt.z;for(;t>5;t-=.8){let[o,a]=Rr(L.aim),c=e+o*t,l=n+a*t;if(Ze(c,l)<-.8){L.target.set(c,0,l);break}}L.castDist=t,L.zone=__(t);let s=Kt.def.bonus&&Kt.def.bonus.zoneShift||0,r=["near","mid","far"];L.fishZone=r[ke(r.indexOf(L.zone)+s,0,2)],L.released=!1,L.flightDur=.55+t*.02,Xe("casting"),ye.cast(),he.whoosh(),Pe.clearSwings()}function b_(){let i=ne.hour;return $f(Jf(),t=>{let e=Ai[t.rarity].weight;e*=Jh(t,i)?1:.1,e*=t.zone===(L.fishZone||L.zone)?1.9:.65;let n=Kt.def.bonus||{};return n.rare&&t.rarity>=3&&(e*=n.rare),st.rod<t.minRod&&(e*=.45),e})}function w_(){let i=b_();dc&&(i=dc,dc=null);let t=Kt.def.bonus||{},e=Zf(i,1.7/(t.size||1)),n=Ss(i,e),s=null;for(let r=0;r<12;r++){let o=Math.random()*Math.PI*2,a=L.target.x+Math.cos(o)*7,c=L.target.z+Math.sin(o)*7;if(Ze(a,c)<-1.4){s=new T(a,-1.4,c);break}}if(!s){let[r,o]=Rr(L.aim);s=new T(L.target.x+r*5,-1.2,L.target.z+o*5)}n.group.position.copy(s),n.data={heading:Math.atan2(-(L.target.z-s.z),L.target.x-s.x),speed:.9},n.group.rotation.y=n.data.heading,cn.add(n.group),L.fish=n,Xe("approach")}function E_(i){let t=i.data.heading;return new T(L.target.x-Math.cos(t)*i.lenM*.5,-.35-i.lenM*.1,L.target.z+Math.sin(t)*i.lenM*.5)}function Qf(i){let t=L.fish,e=t.sp,n=(t.lengthCm-e.len[0])/(e.len[1]-e.len[0]),s=L.target.x-Bt.x,r=L.target.z-Bt.z;L.fight={dist:Math.hypot(s,r),ang:Wf(Math.atan2(s,-r)+Kt.yaw),stamina:1,tension:.45,lateral:0,lateralT:0,runAway:1,runT:1,burst:0,modeT:.4,snapT:0,slackT:0,jumpT:-1,jumpDur:1,jumpH:.8,pump:0,sizeF:n,depth:-.4,dragAcc:0,reelAcc:0,wake:0,maxDist:0},L.fight.maxDist=L.fight.dist+25,ye.hookSet(),he.splash(.8),ai.splash(L.bobberPos,.8,50),ae.shake=.6,Xe("fight");let o=Ai[e.rarity];nn(i>=7?"\uC644\uBCBD\uD55C \uCC54\uC9C8!":"\uAC78\uB838\uB2E4!",1.4,"good"),ct("fishHint").textContent=e.rarity>=4?"\uC5C4\uCCAD\uB09C \uD798\uC774\uB2E4\u2026! \uB300\uBB3C\uC774\uB2E4!":e.rarity>=3?"\uBB35\uC9C1\uD55C \uC190\uB9DB! \uBC94\uC0C1\uCE58 \uC54A\uB2E4":"\uBB34\uC5B8\uAC00 \uAC78\uB838\uB2E4!",ct("fishHint").style.color=e.rarity>=4?o.color:""}function Cs(i,t=!0){nn(i,2.6,"bad"),he.fail(),L.fish&&(xu(L.fish),L.fish=null),L.fight=null,t?jf():Xe("ready")}function jf(){L.retrieveStart.copy(L.bobberPos),Xe("retrieve")}function S_(i,t){return i.k*t*t*t}function tp(){let i=L.fish,t=i.sp,e=i.lengthCm,n=S_(t,e),{affixes:s,ancient:r}=Rf(t),o={id:t.id,len:e,affixes:s,ancient:r,loc:st.loc,hour:ne.hour,t:Date.now()},a=Ja(o,t),c=st.log[t.id],l=!c,h=!!c&&e>c.maxLen;st.log[t.id]={n:(c?c.n:0)+1,maxLen:Math.max(c?c.maxLen:0,e),maxW:Math.max(c?c.maxW:0,n),best:!c||h||!c.best?o:c.best},st.total++,Oe(),L.catchInfo={sp:t,rec:o,value:a.value,isNew:l,isRecord:h};let u=i.group.position.clone(),d=i.group.quaternion.clone();L.landing={start:u,startQ:d,startScale:i.group.scale.x},ai.splash(u,1.2,70),he.splash(1.4),ye.catch(),Xe("landing")}function Bf(i){let t=Je().set(1,0,0).applyQuaternion(We.quaternion),e=Je().set(0,1,0).applyQuaternion(We.quaternion),n=Je().set(0,0,-1).applyQuaternion(We.quaternion);i.pos=Je().copy(We.position).addScaledVector(n,1.45).addScaledVector(t,.42).addScaledVector(e,.06);let s=new Nt().makeBasis(Je().copy(t).negate(),e,n);return i.quat=new ge().setFromRotationMatrix(s),i.scale=ke(.75+L.fish.lenM*.45,.85,1.45),i}function T_(){let i=L.catchInfo,t=i.rec.ancient?"\u269C \uACE0\uB300 \uAC1C\uCCB4 \uBC1C\uACAC!":i.isNew?"\u{1F195} \uC0C8\uB85C\uC6B4 \uC5B4\uC885!":i.isRecord?"\u{1F3C6} \uCD5C\uACE0 \uAE30\uB85D \uAC31\uC2E0!":"",e=st.tank.length>=wo;ct("card").innerHTML=Ka(i.rec,i.sp,{badge:t})+`<div class="d4btns">
      <button id="cardSell" class="d4btn gold">\uD310\uB9E4 <b>+${i.value.toLocaleString()}</b></button>
      <button id="cardKeep" class="d4btn" ${e?"disabled":""}>\u{1F420} \uC5B4\uD56D\uC5D0 \uB123\uAE30 <small>${st.tank.length}/${wo}</small></button>
    </div>`,ct("cardSell").onclick=()=>{st.coins+=i.value,Oe(),he.coin(),nn(`+${i.value.toLocaleString()} \uCF54\uC778`,1.4,"good"),ou()},ct("cardKeep").onclick=()=>{st.tank.length>=wo||(st.tank.push(i.rec),Oe(),he.plop(1),nn(`\uC5B4\uD56D\uC5D0 \uB123\uC5C8\uC5B4\uC694 (${st.tank.length}/${wo})`,1.6,"good"),ou())},ct("card").classList.add("show"),he.fanfare(i.sp.rarity+(i.rec.ancient?2:0)),(i.sp.rarity>=4||i.rec.ancient)&&ye.pattern([[80,255],[60,0],[80,255],[60,0],[300,255]]),Nn(!0)}function ou(){ct("card").classList.remove("show"),L.fish&&(cn.remove(L.fish.group),ni(L.fish),L.fish=null),L.catchInfo=null,Xe("ready"),Nn(!0)}var ep=Je();function A_(i){L.t+=i;let t=Pe.popSwing(),e=gc();switch(L.state){case"title":ae.tYaw=Math.sin(ne.time*.07)*.35,ae.tPitch=-.05;break;case"ready":{ae.tYaw=-Pe.steer*.25,ae.tPitch=-.1,L.rodElevT=.8+Pe.raise*.2,Xn(e?"\u{1F4F1} \uD3F0\uC744 <b>\uB4A4\uB85C \uC816\uD614\uB2E4\uAC00 \uC55E\uC73C\uB85C \uD718\uB458\uB7EC</b> \uCE90\uC2A4\uD305!<br><small>\uC138\uAC8C \uD718\uB450\uB97C\uC218\uB85D \uBA40\uB9AC \xB7 \uC88C\uC6B0\uB85C \uAE30\uC6B8\uC5EC \uBC29\uD5A5 \uC870\uC808</small>":"\u{1F3A3} <b>\uB358\uC9C0\uAE30</b> \uBC84\uD2BC\uC744 \uAE38\uAC8C \uB20C\uB7EC \uD798\uC744 \uBAA8\uC558\uB2E4\uAC00 \uB5BC\uC138\uC694<br><small>\uD654\uBA74\uC744 \uB4DC\uB798\uADF8\uD558\uBA74 \uC8FC\uBCC0 \uD48D\uACBD\uC744 \uB458\uB7EC\uBCFC \uC218 \uC788\uC5B4\uC694</small>"),t>0&&L.t>.4&&vu(ke((t-3)/9,.12,1));break}case"walk":{ae.tYaw=0,ae.tPitch=-.06,L.rodElevT=.55,g_(i),Xn("\u{1F6B6} <b>\u25B2\u25BC</b> \uC55E\uB4A4 \xB7 <b>\u25C0\u25B6</b> \uC606\uAC78\uC74C \xB7 <b>\u21BA\u21BB</b> \uB3CC\uAE30 \xB7 \uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30<br><small>\uACC4\uC18D \uB204\uB974\uBA74 \uB6F0\uC5B4\uC694 \xB7 \uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uACF3\uC5D0\uC11C <b>\uC5EC\uAE30\uC11C \uB09A\uC2DC</b></small>");break}case"charging":{L.power=.5-.5*Math.cos(L.t*Math.PI*1.4),ct("powerFill").style.width=(L.power*100).toFixed(0)+"%",L.rodElevT=.8+L.power*.5,ae.tYaw=-Pe.steer*.25,Xn("\uC190\uC744 \uB5BC\uBA74 \uB358\uC9D1\uB2C8\uB2E4!");break}case"casting":{let n=L.t;if(n<.16?L.rodElevT=1.35:n<.38?L.rodElevT=.25:L.rodElevT=.55,ae.tYaw=-L.aim*.6,!L.released&&n>.28&&(L.released=!0,L.flightStart.copy(ri.tip),L.flightT0=n),L.released){let s=ke((n-L.flightT0)/L.flightDur,0,1);L.bobberPos.lerpVectors(L.flightStart,L.target,s),L.bobberPos.y=cc(L.flightStart.y,0,s)+Math.sin(Math.PI*s)*(1.5+L.castDist*.16),s>=1&&(L.bobberPos.copy(L.target),ai.splash(L.target,.5,30),he.splash(.5),ye.land(),L.waitT=Un(2.5,7.5)*(.85+Math.random()*.3),L.bobberDip=0,Xe("waiting"),nn(`${L.castDist.toFixed(1)}m \xB7 ${ru[L.zone]}`,1.6))}break}case"waiting":case"approach":case"nibble":{if(ae.tYaw=-L.aim*.6,ae.tPitch=-.12,L.rodElevT=.55+Pe.raise*.15,L.state==="waiting")Xn("\uCC0C\uB97C \uC9C0\uCF1C\uBCF4\uC138\uC694\u2026 \u{1F390}<br><small>\uC785\uC9C8(\uC9C4\uB3D9)\uC774 \uC624\uBA74 \uCC38\uC558\uB2E4\uAC00, \uCC0C\uAC00 \uC465 \uB4E4\uC5B4\uAC08 \uB54C \uCC54\uC9C8! \xB7 \uB4DC\uB798\uADF8\uB85C \uD48D\uACBD \uAC10\uC0C1</small>"),L.waitT-=i,L.waitT<=0&&w_();else if(L.state==="approach"){let n=L.fish,s=E_(n),r=Kf(n,s,Math.max(.25,Math.min(1,L.fish.data.speed*.8)),i,1.8);n.group.position.y+=(s.y-n.group.position.y)*Math.min(1,i*.8),ns(n,i,.6,.05),(r<.35||L.t>9)&&(L.nibbles=1+Math.floor(Math.random()*3),L.nibbleT=Un(.5,1.2),Xe("nibble"))}else{let n=L.fish;ns(n,i,.3,.035),L.nibbleT-=i,L.nibbleT<=0&&(L.nibbles>0?(L.nibbles--,L.bobberDip=-.07,ye.nibble(),he.plop(.25),ai.ripple(L.bobberPos,.6,.9),L.nibbleT=Un(.7,1.6),n.group.position.x+=Math.cos(n.data.heading)*.06,n.group.position.z-=Math.sin(n.data.heading)*.06):(L.biteWindow=.5+.75*(1-n.sp.wary)+(e?0:.35),ye.bite(),he.splash(.35),ai.ripple(L.bobberPos,1,1.2),Xe("bite"))),Xn("\uD1A1\u2026 \uD1A1\u2026 \uC785\uC9C8\uC774 \uC628\uB2E4! <b>\uC544\uC9C1 \uAE30\uB2E4\uB9AC\uC138\uC694</b>")}t>0&&(L.state==="nibble"||L.state==="approach")&&(Cs("\uB108\uBB34 \uC131\uAE09\uD588\uC5B4\uC694! \uBB3C\uACE0\uAE30\uAC00 \uB180\uB77C \uB3C4\uB9DD\uAC14\uB2E4",!1),L.waitT=Un(3,6),Xe("waiting"));break}case"bite":{Xn(e?"\u26A1 \uC9C0\uAE08! <b>\uD3F0\uC744 \uC704\uB85C \uD655 \uCC44\uC138\uC694!</b>":"\u26A1 \uC9C0\uAE08! <b>\uCC54\uC9C8!</b> \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694");let n=L.fish;if(ns(n,i,1.4,.09),n.group.position.y+=(-.7-n.group.position.y)*Math.min(1,i*3),t>0){Qf(t);break}L.t>L.biteWindow&&Cs("\uBBF8\uB07C\uB9CC \uBA39\uACE0 \uB3C4\uB9DD\uAC14\uB2E4\u2026 \uD0C0\uC774\uBC0D\uC744 \uB178\uB9AC\uC138\uC694");break}case"fight":C_(i,t);break;case"landing":{let n=L.fish,s=L.landing,r=ke(L.t/1.3,0,1),o=r*r*(3-2*r),a=Bf({});n.group.position.lerpVectors(s.start,a.pos,o),n.group.position.y+=Math.sin(Math.PI*o)*.8,n.group.quaternion.slerpQuaternions(s.startQ,a.quat,o),n.group.scale.setScalar(cc(s.startScale,a.scale,o)),n.inner.rotation.z=0,n.inner.rotation.x=cc(n.restRotX,n.showRotX,o),ns(n,i,2.5,.12),ae.tYaw=0,ae.tPitch=-.08,L.rodElevT=.6,r>=1&&(Xe("showcase"),T_());break}case"showcase":{let n=L.fish,s=Bf({});n.group.position.copy(s.pos),n.group.position.y+=Math.sin(L.t*1.5)*.02;let r=new ge().setFromAxisAngle(new T(0,1,0),Math.sin(L.t*.6)*.5);n.group.quaternion.copy(r.multiply(s.quat)),n.group.scale.setScalar(s.scale),n.inner.rotation.x=n.showRotX;let o=Math.max(0,Math.sin(L.t*2.3))>.97?.16:.04;ns(n,i,2,o),L.rodElevT=.6,Xn("");break}case"retrieve":{let n=ke(L.t/.9,0,1),s=Je().copy(ri.tip).add(ep.set(0,-.55,0));L.bobberPos.lerpVectors(L.retrieveStart,s,n),L.bobberPos.y+=Math.sin(Math.PI*n)*.8,L.rodElevT=.95,L.t>.15&&L.t<.8&&Math.random()<i*25&&he.click(.06),n>=1&&Xe("ready");break}default:break}L.state!=="fight"&&(ye._lastRumble=ye._lastRumble||0)}function R_(i,t){let e=Math.random(),n=1-i.stamina;e<.18+n*.35?(i.runT=.1,i.lateralT=0,i.modeT=Un(1,2),i.mode="rest"):e<.5?(i.runT=1,i.lateralT=(Math.random()<.5?-1:1)*Un(.2,.6),i.modeT=Un(1.2,2.4),i.mode="run"):e<.85?(i.runT=.45,i.lateralT=Math.random()<.5?-1:1,i.modeT=Un(1.4,2.6),i.mode="side"):(i.runT=1,i.lateralT=(Math.random()-.5)*1.2,i.modeT=Un(.7,1.1),i.burst=i.modeT,i.mode="burst",ye.pattern([[110,255],[40,0],[160,255]]),ae.shake=.8,he.drag(1)),t.jump&&i.jumpT<0&&i.dist>7&&Math.random()<t.jump&&(i.jumpT=0,i.jumpDur=.9+i.sizeF*.3,i.jumpH=.5+i.sizeF*.7,i.jumpReeled=!1)}function C_(i,t){let e=L.fight,n=L.fish,s=n.sp,r=Qi[st.rod];e.modeT-=i,e.modeT<=0&&R_(e,s),e.burst=Math.max(0,e.burst-i),e.lateral+=(e.lateralT-e.lateral)*Math.min(1,i*2.2),e.runAway+=(e.runT-e.runAway)*Math.min(1,i*2.5);let o=Pe.steer,a=Pe.raise,c=L.reelHeld,l=s.power*(.6+.6*e.sizeF)*(.3+.7*e.stamina)*(e.burst>0?1.7:1)/r.power,h=ke(-e.lateral*o,-1,1);t>0&&e.jumpT<0&&(e.pump=.32,e.dist=Math.max(0,e.dist-(.8+r.power*.35)),e.stamina-=.035/s.stamina,ye.pattern([[50,220],[30,0],[30,120]]),he.click(.1,1600),nn("\uD38C\uD551!",.6,"good")),e.pump=Math.max(0,e.pump-i*.9);let u=1-.38*h,d=l*.55*(.55+.6*e.runAway)*u+(c?.26+.22*l:-.14)-.06*a+e.pump;d=ke(d,0,1.45),e.tension+=(d-e.tension)*Math.min(1,i*(d>e.tension?4:2.2));let f=l*s.speed*1.5*e.runAway*(c?.3:1)*i;e.tension>.95&&(f+=(e.tension-.95)*4*i);let g=c?r.reel*(1-Math.min(.85,l*.55*e.runAway))*i:0;e.dist=ke(e.dist+f-g,0,75),e.ang+=e.lateral*.2*s.speed*i*(1-.6*Math.max(h,0)),h>0&&(e.ang-=Math.sign(e.ang)*.04*h*i),e.ang=ke(e.ang,-.8,.8);let[x,p]=Rr(e.ang),m=Bt.x+x*e.dist,_=Bt.z+p*e.dist;Ze(m,_)>-.4&&e.dist>4&&(e.ang*=.98,e.lateralT=-Math.sign(e.ang)*.5),e.stamina-=i*(.022+.05*e.tension+.05*Math.max(h,0)+.02*Math.max(a,0))/s.stamina,e.stamina=Math.max(0,e.stamina);let y=0;if(e.jumpT>=0){e.jumpT===0&&(ai.splash(n.group.position,1,60),he.splash(1.1),ye.jump(),nn("\uC810\uD504! \uB9B4\uC744 \uBA48\uCD94\uC138\uC694!",1,"warn")),e.jumpT+=i;let lt=e.jumpT/e.jumpDur;if(y=Math.sin(Math.PI*Math.min(lt,1))*e.jumpH,c&&lt>.15&&lt<.85&&(e.jumpReeled=!0),lt>=1&&(e.jumpT=-1,ai.splash(n.group.position,.9,50),he.splash(.9),e.jumpReeled&&Math.random()<.45)){Cs("\uBC14\uB298\uC774 \uD138\uB838\uB2E4! \uC810\uD504 \uB54C\uB294 \uB9B4\uC744 \uBA48\uCDB0\uC57C \uD574\uC694");return}}if(e.tension>1?e.snapT+=i:e.snapT=Math.max(0,e.snapT-i*.6),e.snapT>r.tolerance){ye.snap(),he.snap(),ae.shake=1,Cs(st.rod<s.minRod?"\uC904\uC774 \uB04A\uC5B4\uC84C\uB2E4! \uB354 \uD2BC\uD2BC\uD55C \uB09A\uC2EF\uB300\uAC00 \uD544\uC694\uD574\uC694":"\uC904\uC774 \uB04A\uC5B4\uC84C\uB2E4! \uC7A5\uB825\uC744 \uC870\uC808\uD558\uC138\uC694");return}if(e.tension<.1?e.slackT+=i:e.slackT=Math.max(0,e.slackT-i),e.slackT>2.8){Cs("\uC904\uC774 \uB290\uC2A8\uD574\uC838 \uBB3C\uACE0\uAE30\uAC00 \uBE60\uC838\uB098\uAC14\uB2E4");return}if(e.dist>e.maxDist+15){Cs("\uC904\uC774 \uB2E4 \uD480\uB824\uBC84\uB838\uB2E4\u2026");return}if(e.dist<3){tp();return}e.depth+=((e.mode==="rest"?-.25:-.45-e.runAway*.25)-e.depth)*Math.min(1,i*1.5);let v=n.group.position,[R,E]=Rr(e.ang),A=Bt.x+R*e.dist,C=Bt.z+E*e.dist,b=A-v.x,M=C-v.z;v.x=A,v.z=C,v.y=y>0?y:e.depth;let I=R,H=E,B=-E,O=R,J=I*(.4+e.runAway)+B*e.lateral*1.2+b*2,q=H*(.4+e.runAway)+O*e.lateral*1.2+M*2,z=Math.atan2(-q,J)-n.group.rotation.y;for(;z>Math.PI;)z-=Math.PI*2;for(;z<-Math.PI;)z+=Math.PI*2;n.group.rotation.y+=z*Math.min(1,i*4),n.uniforms.uBend.value=ke(-z*.2,-.15,.15),n.inner.rotation.z=e.jumpT>=0?cc(.7,-.7,e.jumpT/e.jumpDur):0,ns(n,i,1+e.runAway*2+(e.burst>0?2:0),.07+e.runAway*.04+(e.burst>0?.04:0)),e.wake-=i,e.wake<0&&y<=0&&(e.wake=.35,ai.ripple(v,.6+n.lenM,1.2),e.runAway>.7&&Math.random()<.3&&ai.splash(v,.3,8)),L.bobberPos.set(v.x-I*.5,0,v.z-H*.5),ae.tYaw=-e.ang*.65,ae.tPitch=-.12,L.rodElevT=.7+a*.35-e.tension*.12,ye.rumble(ke(e.tension,0,1)*.9+(e.burst>0?.1:0),performance.now()),e.dragAcc+=f*6,e.dragAcc>1&&(e.dragAcc=0,he.drag(e.tension)),c&&(e.reelAcc+=i*14,e.reelAcc>1&&(e.reelAcc=0,he.click(.05,2600)),ri.crankAngle+=i*14);let K=ke(e.tension/1.1,0,1);ct("tensionFill").style.height=(K*100).toFixed(1)+"%",ct("tensionFill").style.background=e.tension>1?"#ff2b2b":e.tension>.78?"#ffb020":e.tension<.15?"#7fb8ff":"#4cd964",ct("tensionWrap").classList.toggle("danger",e.tension>1),ct("tensionWrap").classList.toggle("slack",e.tension<.12),ct("staminaFill").style.width=(e.stamina*100).toFixed(1)+"%",ct("distText").textContent=e.dist.toFixed(1)+" m";let Q=ct("dirHint");if(Math.abs(e.lateral)>.45&&e.jumpT<0){let lt=e.lateral<0;Q.innerHTML=lt?'<span class="arrow">\u25C0</span> \uC67C\uCABD\uC73C\uB85C \uB3C4\uB9DD! <b>\uD3F0\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uC138\uC694 \u25B6</b>':'<b>\u25C0 \uD3F0\uC744 \uC67C\uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uC138\uC694</b> \uC624\uB978\uCABD\uC73C\uB85C \uB3C4\uB9DD! <span class="arrow">\u25B6</span>',Q.classList.add("show"),Q.classList.toggle("good",h>.25)}else Q.classList.remove("show");ct("steerThumb").style.left=(50+o*45).toFixed(1)+"%",e.tension>1?Xn('<span class="warnText">\u26A0 \uC904\uC774 \uB04A\uC5B4\uC9C0\uB824 \uD574\uC694! \uB9B4\uC744 \uBA48\uCD94\uC138\uC694!</span>'):e.tension<.15?Xn("\uC904\uC774 \uB290\uC2A8\uD574\uC694! <b>\uB9B4\uC744 \uAC10\uC73C\uC138\uC694</b>"):e.mode==="rest"?Xn("\uBB3C\uACE0\uAE30\uAC00 \uC9C0\uCCE4\uB2E4! <b>\uC9C0\uAE08 \uAC10\uC544\uC694!</b>"):Xn(gc()?"\uB9B4\uC744 \uAC10\uACE0 \xB7 \uBC18\uB300\uB85C \uAE30\uC6B8\uC774\uACE0 \xB7 <b>\uD3F0\uC744 \uC704\uB85C \uCC44\uC11C \uD38C\uD551</b>":"\uB9B4 \uBC84\uD2BC\uC744 \uB20C\uB7EC \uAC10\uC73C\uC138\uC694 \xB7 \uC7A5\uB825\uC744 \uCD08\uB85D\uC0C9\uC73C\uB85C \uC720\uC9C0")}var Rs={elev:.8,yaw:0};function P_(i){Rs.elev+=(L.rodElevT-Rs.elev)*Math.min(1,i*(L.state==="casting"?14:5));let t=Yf,e=Je().set(1,0,0).applyQuaternion(t),n=Je().set(0,1,0).applyQuaternion(t),s=Je().set(0,0,-1).applyQuaternion(t),r=Je().copy(We.position).addScaledVector(e,.34).addScaledVector(n,-.38).addScaledVector(s,.4),o=.04;L.state==="fight"&&(o+=-Pe.steer*.25),(L.state==="showcase"||L.state==="landing")&&(o=.55),Rs.yaw+=(o-Rs.yaw)*Math.min(1,i*5);let a=Je().copy(s).multiplyScalar(Math.cos(Rs.elev)).addScaledVector(n,Math.sin(Rs.elev)).addScaledVector(e,Rs.yaw).normalize(),c,l=.1,h=.03,u=L.state;if(u==="ready"||u==="walk"||u==="charging"||u==="title"||u==="casting"&&!L.released?(L.bobberPos.copy(ri.tip).add(ep.set(0,-.55,0)),c=L.bobberPos):u==="fight"||u==="landing"||u==="showcase"?(c=L.fish.group.localToWorld(Je().set(.5,0,0)),l=u==="fight"?L.fight.tension:.9,h=u==="fight"?.12+ke(L.fight.tension,0,1.2)*.5:.25):(c=L.bobberPos,u==="bite"&&(h=.15,l=.6)),["waiting","approach","nibble","bite","fight"].includes(u)){L.bobberDip+=((u==="bite"?-.4:0)-L.bobberDip)*Math.min(1,i*(u==="bite"?10:6));let x=ne.waterHeight(L.bobberPos.x,L.bobberPos.z);L.bobberPos.y=x-.03+L.bobberDip+Math.sin(ne.time*2.1)*.006,u==="bite"&&(L.bobberPos.x+=Math.sin(L.t*9)*.002)}bo.group.visible=u!=="title"&&u!=="landing"&&u!=="showcase",bo.group.position.copy(L.bobberPos);let d=L.bobberPos.distanceTo(We.position);bo.group.scale.setScalar(1+Math.max(0,d-3)*.15),bo.group.rotation.z=Math.sin(ne.time*1.7)*.08,bo.tipMat.emissiveIntensity=.5+ne.night*2.5;let f=c,g=u!=="showcase";ri.blank.visible=ri.handle.visible=ri.reel.visible=g,ri.update(r,a,new T(0,1,0),f,h),ri.updateLine(u==="fight"||u==="landing"?c:L.bobberPos,l,u!=="title"&&u!=="showcase")}var kf=ct("sensorDot"),tu=0;function np(i){return i>=4.5&&i<7?"\uC0C8\uBCBD":i>=7&&i<11?"\uC544\uCE68":i>=11&&i<16?"\uB0AE":i>=16&&i<19.5?"\uC800\uB141":"\uBC24"}function Nn(i){if(tu-=1,!i&&tu>0)return;tu=10;let t=ne.hour,e=Math.floor(t),n=Math.floor((t-e)*60);ct("clock").textContent=`${np(t)} ${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`,ct("coins").textContent=st.coins.toLocaleString(),ct("rodName").textContent=Qi[st.rod].name;let s=ii(st.loc);ct("locName").textContent=`${s.icon} ${s.name} \xB7 ${Kt.def.icon} ${Kt.def.name}`,ct("tankBadge").textContent=st.tank.length?st.tank.length:"";let r=gc();kf.classList.toggle("on",r),kf.title=r?"\uBAA8\uC158 \uC13C\uC11C \uC0AC\uC6A9 \uC911":"\uC13C\uC11C \uC5C6\uC74C - \uD130\uCE58 \uC870\uC791",document.body.classList.toggle("touchMode",!r)}function I_(){let i=ct("actionBtn"),t=L.state;i.className="";let e="";t==="ready"?e="\uB358\uC9C0\uAE30":t==="walk"?(e="\uC5EC\uAE30\uC11C<br>\uB09A\uC2DC",i.className="walk"):t==="charging"?e="\uB193\uAE30!":t==="waiting"||t==="approach"||t==="nibble"?e="\uD68C\uC218":t==="bite"?(e="\uCC54\uC9C8!",i.className="hot"):t==="fight"?(e="\uB9B4 \uAC10\uAE30",i.className="reel"):i.className="hidden",i.innerHTML=e}var fc=ct("actionBtn");fc.addEventListener("pointerdown",i=>{i.preventDefault(),fc.setPointerCapture(i.pointerId);let t=L.state;if(t==="ready")M_();else if(t==="walk")gu();else if(t==="waiting"||t==="approach"||t==="nibble"){if(t!=="waiting"){Cs("\uBB3C\uACE0\uAE30\uAC00 \uB180\uB77C \uB3C4\uB9DD\uAC14\uB2E4");return}jf()}else t==="bite"?Qf(5):t==="fight"&&(L.reelHeld=!0)});var ip=()=>{L.state==="charging"&&vu(L.power),L.reelHeld=!1};fc.addEventListener("pointerup",ip);fc.addEventListener("pointercancel",ip);var sp={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",KeyD:"r",ArrowLeft:"tl",KeyQ:"tl",ArrowRight:"tr",KeyE:"tr",ShiftLeft:"run",ShiftRight:"run"};window.addEventListener("keydown",i=>{(i.code==="KeyR"||i.code==="Enter")&&(L.reelHeld=!0);let t=sp[i.code];t&&L.panel===null&&(L.state==="ready"&&t!=="run"&&mu(),L.state==="walk"&&(de.keys[t]=1,i.preventDefault())),i.code==="KeyF"&&L.state==="walk"&&gu()});window.addEventListener("keyup",i=>{(i.code==="KeyR"||i.code==="Enter")&&(L.reelHeld=!1);let t=sp[i.code];t&&(de.keys[t]=0)});ct("btnWalk").addEventListener("click",()=>mu());for(let i of document.querySelectorAll("#walkPad [data-k]")){let t=i.dataset.k,e=s=>{s.preventDefault(),i.setPointerCapture(s.pointerId),de.keys[t]=1,i.classList.add("on"),ye.tick()},n=()=>{de.keys[t]=0,i.classList.remove("on")};i.addEventListener("pointerdown",e),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("lostpointercapture",n)}function rp(){te.tYaw=0,te.tPitch=0}Ar.addEventListener("pointerdown",i=>{if(L.panel!==null||!lc.has(L.state))return;let t=performance.now();if(t-te.lastTap<300){rp(),te.lastTap=0;return}te.lastTap=t,te.drag={id:i.pointerId,x:i.clientX,y:i.clientY},Ar.setPointerCapture(i.pointerId)});Ar.addEventListener("pointermove",i=>{let t=te.drag;if(!t||t.id!==i.pointerId)return;let e=We.fov*Math.PI/180/window.innerHeight;te.tYaw=ke(te.tYaw+(i.clientX-t.x)*e*1.1,-2.5,2.5),te.tPitch=ke(te.tPitch+(i.clientY-t.y)*e*1.1,-.45,.85),t.x=i.clientX,t.y=i.clientY});var op=i=>{te.drag&&te.drag.id===i.pointerId&&(te.drag=null)};Ar.addEventListener("pointerup",op);Ar.addEventListener("pointercancel",op);ct("btnRecenter").addEventListener("click",()=>{rp(),ye.tick()});var Cr=ct("tiltPad");function ap(i){let t=Cr.getBoundingClientRect();Pe.pointerSteer=ke((i.clientX-t.left)/t.width*2-1,-1,1)}Cr.addEventListener("pointerdown",i=>{Cr.setPointerCapture(i.pointerId),Pe.pointerSteerActive=!0,ap(i)});Cr.addEventListener("pointermove",i=>{Pe.pointerSteerActive&&ap(i)});var cp=()=>{Pe.pointerSteerActive=!1};Cr.addEventListener("pointerup",cp);Cr.addEventListener("pointercancel",cp);ct("startBtn").addEventListener("click",async()=>{he.init(),Ci(),await Pe.enableBrowserMotion();try{!window.FishingNative&&document.documentElement.requestFullscreen&&matchMedia("(pointer: coarse)").matches&&(await document.documentElement.requestFullscreen(),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape").catch(()=>{}))}catch{}ct("title").classList.add("hide"),setTimeout(()=>{Pe.calibrate(),Xe("ready"),ye.buzz(40,120)},300)});function Pr(i){Ds(),L.panel=i,ct(i).classList.add("show"),i==="panelDex"&&D_(),i==="panelShop"&&hu(),i==="panelSettings"&&fp(),i==="panelMap"&&U_(),i==="panelSpot"&&H_(),he.click(.08,1800)}function Ds(){L.panel&&(ct(L.panel).classList.remove("show"),L.panel=null,document.body.classList.remove("aquaOpen"))}ct("btnDex").addEventListener("click",()=>Pr("panelDex"));ct("btnShop").addEventListener("click",()=>Pr("panelShop"));ct("btnSettings").addEventListener("click",()=>Pr("panelSettings"));ct("btnMap").addEventListener("click",()=>Pr("panelMap"));ct("btnAqua").addEventListener("click",()=>hp());document.querySelectorAll(".panel .close").forEach(i=>i.addEventListener("click",Ds));window.onAndroidBack=()=>ct("ttModal").classList.contains("show")?(pc(),!0):L.panel?(Ds(),!0):L.state==="showcase"?(ou(),!0):!1;window.onNativePause=()=>{he.suspend(),ye.stop(),Oe()};window.onNativeResume=()=>{st.settings.sound&&he.resume()};document.addEventListener("visibilitychange",()=>{document.hidden&&(Oe(),ye.stop())});var au={};function L_(){if(Object.keys(au).length)return;let i=document.createElement("canvas");i.width=240,i.height=120;let t;try{t=new eo({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0})}catch{return}t.toneMapping=ka,t.setClearColor(0,0);let e=new Gn;e.add(new Zi(16777215,4478310,1.4));let n=new wi(16777215,2.2);n.position.set(.4,1,1),e.add(n);let s=new Ue(30,2,.1,10);s.position.set(0,.05,2.1),s.lookAt(0,0,0);for(let r of xn){let o=Ss(r,100);o.group.scale.setScalar(1.05),o.group.rotation.y=Math.PI,o.group.rotation.x=.12,o.inner.rotation.x=o.showRotX,o.uniforms.uAmp.value=.03,e.add(o.group),t.render(e,s),au[r.id]=i.toDataURL("image/png"),e.remove(o.group),ni(o)}t.dispose(),t.forceContextLoss()}function D_(){L_();let i=ct("dexGrid");i.innerHTML="";let t=xn.filter(e=>st.log[e.id]).length;ct("dexCount").textContent=`${t} / ${xn.length}`;for(let e of wr){let n=xn.filter(o=>o.locs[0]===e.id||o.locs.includes(e.id)&&!wr.some(a=>a.id===o.locs[0])),s=xn.filter(o=>o.locs.includes(e.id)),r=document.createElement("div");r.className="dexHead",r.innerHTML=`${e.icon} ${e.name} <small>${s.filter(o=>st.log[o.id]).length} / ${s.length}</small>`,i.appendChild(r);for(let o of n){let a=st.log[o.id],c=Ai[o.rarity],l=document.createElement("div");l.className="dexItem"+(a?"":" unknown"),l.style.setProperty("--rc",c.color),l.innerHTML=`<img src="${au[o.id]||""}" alt="">
        <div class="dn" style="${a?`color:${c.color}`:""}">${a?o.name:"???"}</div>
        <div class="ds" style="color:${c.color}">${c.name}</div>
        <div class="dl">${a?`\uCD5C\uB300 ${a.maxLen.toFixed(1)}cm \xB7 ${a.n}\uB9C8\uB9AC`:"\uBBF8\uBC1C\uACAC"}</div>`,l.addEventListener("click",()=>{let h=o.hours.map(([d,f])=>`${d}~${f}\uC2DC`).join(", "),u=o.locs.map(d=>ii(d).name).join(", ");a&&a.best?lp(Ka(a.best,o,{badge:"\u{1F3C6} \uCD5C\uACE0 \uAE30\uB85D",footer:`<div class="d4note">\uD65C\uB3D9 \uC2DC\uAC04 ${h} \xB7 ${ru[o.zone]} \xB7 \uCD1D ${a.n}\uB9C8\uB9AC</div>`})):a?ct("dexDetail").innerHTML=`<b style="color:${c.color}">${o.name}</b> \xB7 ${o.desc}<br><small>${u} \xB7 ${h} \xB7 \uCD5C\uB300 ${a.maxLen.toFixed(1)}cm</small>`:ct("dexDetail").innerHTML=`<b>???</b> \xB7 <span style="color:${c.color}">${c.name}</span><br><small>\uD78C\uD2B8: ${u}\uC758 ${ru[o.zone]}, ${h}\uC5D0 \uD65C\uBC1C\uD558\uB2E4\uACE0 \uD55C\uB2E4.${o.minRod>0?` (${Qi[o.minRod].name} \uC774\uC0C1 \uAD8C\uC7A5)`:""}</small>`}),i.appendChild(l)}}ct("dexDetail").innerHTML=`<small>\uCD1D ${st.total}\uB9C8\uB9AC\uB97C \uB09A\uC558\uC5B4\uC694. \uC7A1\uC740 \uBB3C\uACE0\uAE30\uB97C \uB204\uB974\uBA74 \uCD5C\uACE0 \uAE30\uB85D \uC815\uBCF4\uB97C \uBCFC \uC218 \uC788\uC5B4\uC694.</small>`}function lp(i,t){let e=ct("ttModal");e.innerHTML=`<div class="ttWrap">${i}${t||""}</div>`,e.classList.add("show"),e.onclick=n=>{n.target===e&&pc()}}function pc(){ct("ttModal").classList.remove("show")}function U_(){let i=ct("mapList");i.innerHTML="",ct("mapCoins").textContent=st.coins.toLocaleString();for(let t of wr){let e=xn.filter(l=>l.locs.includes(t.id)),n=e.filter(l=>st.log[l.id]).length,s=st.unlocked.includes(t.id),r=st.loc===t.id,o=document.createElement("div");o.className="mapItem"+(r?" here":"")+(s?"":" locked"),o.style.background=t.card;let a=e.reduce((l,h)=>h.rarity>l.rarity?h:l,e[0]);o.innerHTML=`<div class="mi">${t.icon}</div>
      <div class="mt"><b>${t.name}</b>${r?' <span class="tag">\uD604\uC7AC \uC704\uCE58</span>':""}<br><small>${t.desc}</small>
      <div class="mf">\u{1F41F} ${n} / ${e.length}\uC885 \xB7 \uB300\uD45C \uC5B4\uC885: <span style="color:${Ai[a.rarity].color}">${st.log[a.id]?a.name:"???"}</span></div></div>`;let c=document.createElement("button");r?(c.textContent="\uB09A\uC2DC \uC911",c.disabled=!0):s?(c.textContent="\uC774\uB3D9",c.onclick=()=>lu(t.id)):(c.textContent=`\u{1F513} ${t.price.toLocaleString()}`,c.disabled=st.coins<t.price,c.onclick=()=>{st.coins<t.price||(st.coins-=t.price,st.unlocked.push(t.id),Oe(),he.coin(),lu(t.id))}),o.appendChild(c),i.appendChild(o)}}var N_=(i={})=>[i.zoneShift>0?"\u{1F30A} \uAE4A\uC740 \uBB3C \uC5B4\uC885 \u2191":i.zoneShift<0?"\u{1F33F} \uC595\uC740 \uBB3C \uC5B4\uC885 \u2191":"",i.rare?`\u2728 \uD76C\uADC0 \uC5B4\uC885 \xD7${i.rare}`:"",i.size?"\u{1F4CF} \uB300\uBB3C \uD655\uB960 \u2191":""].filter(Boolean).join(" \xB7 ")||"\uAE30\uBCF8 \uD3EC\uC778\uD2B8";function F_(i){return!i.price||st.spotsOwned.includes(st.loc+":"+i.id)}function H_(){let i=ii(st.loc);ct("spotTitle").textContent=`${i.icon} ${i.name}`,ct("spotCoins").textContent=st.coins.toLocaleString();let t=ct("spotList");t.innerHTML="";for(let e of ne.spots){let n=e.def,s=Kt.def.id===n.id,r=F_(n),o=document.createElement("div");o.className="mapItem spotItem"+(s?" here":"")+(r?"":" locked"),o.style.background=i.card,o.innerHTML=`<div class="mi">${n.icon}</div>
      <div class="mt"><b>${n.name}</b>${s?' <span class="tag">\uC5EC\uAE30\uC11C \uB09A\uC2DC \uC911</span>':""}<br><small>${n.desc||""}</small>
      <div class="mf">${N_(n.bonus)}</div></div>`;let a=document.createElement("button");s?(a.textContent="\uD604\uC7AC",a.disabled=!0):r?(a.textContent="\uC774\uB3D9",a.onclick=()=>cu(n.id)):(a.textContent=`${n.kind==="boat"?"\u{1F6A3} \uB300\uC5EC":"\u{1F513}"} ${n.price.toLocaleString()}`,a.disabled=st.coins<n.price,a.onclick=()=>{st.coins<n.price||(st.coins-=n.price,st.spotsOwned.push(st.loc+":"+n.id),he.coin(),cu(n.id))}),o.appendChild(a),t.appendChild(o)}}function cu(i){if(!["ready","walk","title","waiting"].includes(L.state)){nn("\uC9C0\uAE08\uC740 \uC774\uB3D9\uD560 \uC218 \uC5C6\uC5B4\uC694",1.4,"bad");return}Ds();let t=ne.spotById(i),e=ct("fade");ct("fadeText").textContent=`${t.def.icon} ${t.def.name}${t.def.kind==="boat"?"(\uC73C)\uB85C \uB178 \uC800\uC5B4 \uAC00\uB294 \uC911\u2026":"(\uC73C)\uB85C \uC774\uB3D9 \uC911\u2026"}`,e.classList.add("show"),setTimeout(()=>{L.fish&&(xu(L.fish),L.fish=null),du(i);for(let n of Ls)cn.remove(n.group),ni(n);Ls.length=0;for(let n=0;n<7;n++)mc();Xe("ready"),Oe(),Nn(!0),setTimeout(()=>{e.classList.remove("show"),nn(`${t.def.icon} ${t.def.name}`,2)},250)},650)}ct("btnSpot").addEventListener("click",()=>Pr("panelSpot"));ct("locChip").addEventListener("click",()=>Pr("panelSpot"));function lu(i){if(!["ready","walk","title","waiting"].includes(L.state)){nn("\uC9C0\uAE08\uC740 \uC774\uB3D9\uD560 \uC218 \uC5C6\uC5B4\uC694",1.4,"bad");return}Ds();let t=ct("fade"),e=ii(i);ct("fadeText").textContent=`${e.icon} ${e.name}`,t.classList.add("show"),setTimeout(()=>{let n=ne.hour;ne.dispose(),st.loc=i,ne=new vo(cn,e,qn,Is),ne.setHour(n),du(st.spot[i]||"pier"),window.__debug.world=ne;for(let s of Ls)cn.remove(s.group),ni(s);Ls.length=0;for(let s=0;s<7;s++)mc();L.fish&&(xu(L.fish),L.fish=null),Xe("ready"),Oe(),Nn(!0),setTimeout(()=>{t.classList.remove("show"),nn(`\u{1F4CD} ${e.name}`,2)},250)},650)}var ci=new ec(Is),oi=null;function hp(){Ds(),L.panel="panelAqua",ct("panelAqua").classList.add("show"),document.body.classList.add("aquaOpen"),ci.setFish(st.tank.map(i=>({sp:xn.find(t=>t.id===i.id),len:i.len}))),ci.resize(window.innerWidth,window.innerHeight),up(),he.plop(.6)}function up(){ct("aquaCount").textContent=`${st.tank.length} / ${wo}`;let i=ct("aquaList");i.innerHTML=st.tank.length?"":'<div class="aquaEmpty">\uC544\uC9C1 \uC5B4\uD56D\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC694. \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC73C\uBA74 "\uC5B4\uD56D\uC5D0 \uB123\uAE30"\uB97C \uB20C\uB7EC\uBCF4\uC138\uC694!</div>',st.tank.forEach((t,e)=>{let n=xn.find(r=>r.id===t.id),s=document.createElement("button");s.className="aquaChip",s.style.setProperty("--rc",Ai[n.rarity].color),s.innerHTML=`${t.ancient?"\u269C ":""}${n.name} <small>${t.len.toFixed(0)}cm</small>`,s.onclick=()=>dp(e),i.appendChild(s)})}function dp(i){let t=st.tank[i];if(!t)return;let e=xn.find(s=>s.id===t.id),n=Ja(t,e);lp(Ka(t,e),`<div class="d4btns">
    <button class="d4btn gold" id="tankSell">\uD310\uB9E4 <b>+${n.value.toLocaleString()}</b></button>
    <button class="d4btn" id="tankRelease">\u{1F30A} \uBC29\uC0DD\uD558\uAE30</button></div>`),ct("tankSell").onclick=()=>{st.tank.splice(i,1),st.coins+=n.value,Oe(),he.coin(),pc(),Of(),Nn(!0)},ct("tankRelease").onclick=()=>{st.tank.splice(i,1),Oe(),he.splash(.5),pc(),Of(),nn(`${e.name}\uC744(\uB97C) \uB193\uC544\uC8FC\uC5C8\uC5B4\uC694`,1.6)}}function Of(){ci.setFish(st.tank.map(i=>({sp:xn.find(t=>t.id===i.id),len:i.len}))),up()}var Eo=ct("aquaView");Eo.addEventListener("pointerdown",i=>{oi={x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY},Eo.setPointerCapture(i.pointerId)});Eo.addEventListener("pointermove",i=>{oi&&(ci.rotate(i.clientX-oi.x,i.clientY-oi.y),oi.x=i.clientX,oi.y=i.clientY)});Eo.addEventListener("pointerup",i=>{if(oi&&Math.hypot(i.clientX-oi.sx,i.clientY-oi.sy)<8){let t=ci.pick(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1);t>=0&&dp(t)}oi=null});Eo.addEventListener("wheel",i=>{ci.zoom(i.deltaY*.001),i.preventDefault()},{passive:!1});function hu(){let i=ct("shopList");i.innerHTML="",ct("shopCoins").textContent=st.coins.toLocaleString();for(let t of Qi){let e=st.owned.includes(t.id),n=st.rod===t.id,s=document.createElement("div");s.className="shopItem"+(n?" equipped":""),s.innerHTML=`<div class="rodSwatch" style="background:${t.color}"></div>
      <div class="si"><b>${t.name}</b><br><small>${t.desc}</small><br>
      <small>\uD798 ${"\u25A0".repeat(Math.round(t.power*1.4))} \xB7 \uB9B4 \uC18D\uB3C4 ${t.reel.toFixed(1)} \xB7 \uB0B4\uAD6C ${"\u25A0".repeat(Math.round(t.tolerance*5))}</small></div>`;let r=document.createElement("button");n?(r.textContent="\uC7A5\uCC29 \uC911",r.disabled=!0):e?(r.textContent="\uC7A5\uCC29",r.onclick=()=>{st.rod=t.id,Ci(),Oe(),hu(),Nn(!0),he.click()}):(r.textContent=`\u{1F4B0} ${t.price.toLocaleString()}`,r.disabled=st.coins<t.price,r.onclick=()=>{st.coins<t.price||(st.coins-=t.price,st.owned.push(t.id),st.rod=t.id,Ci(),Oe(),hu(),Nn(!0),he.coin(),ye.catch())}),s.appendChild(r),i.appendChild(s)}}function fp(){let i=st.settings;ct("setVib").checked=i.vib,ct("setVibStr").value=i.vibStrength,ct("setSound").checked=i.sound,ct("setSensors").checked=i.sensors,ct("setSens").value=i.sens,ct("setQuality").value=Is;let t=gc();ct("sensorStatus").textContent=t?`\u2705 \uBAA8\uC158 \uC13C\uC11C \uAC10\uC9C0\uB428 (${Pe.mode==="native"?"\uC548\uB4DC\uB85C\uC774\uB4DC \uB124\uC774\uD2F0\uBE0C":"\uBE0C\uB77C\uC6B0\uC800"})`:"\u26A0 \uBAA8\uC158 \uC13C\uC11C\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC5B4 \uD130\uCE58 \uC870\uC791\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4"}ct("setVib").addEventListener("change",i=>{st.settings.vib=i.target.checked,Ci(),Oe(),i.target.checked&&ye.bite()});ct("setVibStr").addEventListener("input",i=>{st.settings.vibStrength=+i.target.value,Ci()});ct("setVibStr").addEventListener("change",()=>{Oe(),ye.buzz(120,255)});ct("setSound").addEventListener("change",i=>{st.settings.sound=i.target.checked,Ci(),Oe()});ct("setSensors").addEventListener("change",i=>{st.settings.sensors=i.target.checked,Ci(),Oe(),fp()});ct("setSens").addEventListener("input",i=>{st.settings.sens=+i.target.value,Ci(),Oe()});ct("setQuality").addEventListener("change",i=>{st.settings.quality=i.target.value,Oe(),location.reload()});ct("btnCalib").addEventListener("click",()=>{Pe.calibrate(),nn("\uD604\uC7AC \uC790\uC138\uB97C \uAE30\uC900\uC73C\uB85C \uBCF4\uC815\uD588\uC5B4\uC694",1.6,"good"),ye.tick()});ct("btnRest").addEventListener("click",()=>{ne.setHour(ne.hour+3),Oe(),Nn(!0),nn(`3\uC2DC\uAC04 \uD734\uC2DD\u2026 ${np(ne.hour)}\uC774 \uB418\uC5C8\uC5B4\uC694`,2),Ds()});ct("btnTestVib").addEventListener("click",()=>ye.bite());ct("btnReset").addEventListener("click",()=>{confirm("\uBAA8\uB4E0 \uAE30\uB85D\uACFC \uCF54\uC778\uC744 \uCD08\uAE30\uD654\uD560\uAE4C\uC694?")&&(localStorage.removeItem(uu),location.reload())});var zf=performance.now(),eu=0;function pp(i){requestAnimationFrame(pp);let t=Math.min(.05,(i-zf)/1e3);zf=i,Pe.update(t);let e=L.panel!==null,n=L.state==="title"||e?0:t/h_;ne.update(t,n),e||A_(t),x_(t,ne.time),v_(t),y_(t),P_(t),ai.update(t,ne),uc>0&&(uc-=t,uc<=0&&(ct("toast").className="")),Nn(!1),eu+=t,eu>20&&(eu=0,Oe()),L.panel==="panelAqua"?(ci.update(t),ci.render(qn)):(ne.prerender(qn,We),qn.render(cn,We)),B_(t)}var ac=0,nu=0,iu=0;function B_(i){if(L.panel!==null||document.hidden||(ac+=i,nu++,ac<4))return;let t=nu/ac;ac=0,nu=0,iu=t<26?iu+1:0,iu>=2&&["title","ready","walk","waiting"].includes(L.state)&&Is!=="low"&&!st.settings.qualityLocked&&!window.__debug.noAutoQuality&&(st.settings.quality=Is==="high"?"medium":"low",st.settings.qualityLocked=!0,Oe(),location.reload())}Xe("title");Nn(!0);requestAnimationFrame(pp);var dc=null;window.__debug={look:te,moveSpot:i=>cu(i),get spot(){return Kt},walk:de,startWalk:mu,stopWalk:gu,walkGround:Ps,teleport:(i,t)=>{Bt.x=i,Bt.z=t},colliders:()=>[...ne.colGrid.values()].flat(),G:L,input:Pe,world:ne,save:st,cast:(i=.6)=>vu(i),swing:(i=8)=>Pe.swingQueue.push(i),reel:i=>{L.reelHeld=i},bite:()=>{L.state==="waiting"&&(L.waitT=0)},setHour:i=>ne.setHour(i),start:()=>ct("startBtn").click(),catchNow:(i,t)=>{let e=xn.find(n=>n.id===i);L.fish&&(cn.remove(L.fish.group),ni(L.fish)),L.fish=Ss(e,t||(e.len[0]+e.len[1])/2),L.fish.group.position.set(0,-.4,-12),cn.add(L.fish.group),tp()},travel:i=>{st.unlocked.includes(i)||st.unlocked.push(i),lu(i)},aqua:()=>hp(),forceSpecies:i=>{dc=xn.find(e=>e.id===i)}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
