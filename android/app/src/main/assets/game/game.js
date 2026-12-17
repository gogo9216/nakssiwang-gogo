(()=>{var Yc="170";var xf=0,zh=1,vf=2;var ed=1,$c=2,ti=3,wi=0,Me=1,xe=2,bi=0,Rs=1,Ei=2,kh=3,Hh=4,yf=5,qi=100,_f=101,Mf=102,bf=103,Sf=104,wf=200,Ef=201,Tf=202,Af=203,Sl=204,wl=205,Rf=206,Cf=207,Pf=208,If=209,Lf=210,Df=211,Uf=212,Nf=213,Ff=214,El=0,Tl=1,Al=2,Ls=3,Rl=4,Cl=5,Pl=6,Il=7,Zc=0,Bf=1,Of=2,Si=0,zf=1,kf=2,Hf=3,uo=4,Vf=5,Gf=6,Wf=7;var nd=300,Ds=301,Us=302,Ll=303,Dl=304,fo=306,Ti=1e3,ei=1001,Ul=1002,Ke=1003,Xf=1004;var Qr=1005;var on=1006,ko=1007;var $i=1008;var mn=1009,id=1010,sd=1011,Mr=1012,Jc=1013,Zi=1014,Bn=1015,Di=1016,Kc=1017,Qc=1018,Ns=1020,rd=35902,ad=1021,od=1022,ln=1023,ld=1024,cd=1025,Cs=1026,Fs=1027,jc=1028,th=1029,hd=1030,eh=1031;var nh=1033,Ia=33776,La=33777,Da=33778,Ua=33779,Nl=35840,Fl=35841,Bl=35842,Ol=35843,zl=36196,kl=37492,Hl=37496,Vl=37808,Gl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,$l=37814,Zl=37815,Jl=37816,Kl=37817,Ql=37818,jl=37819,tc=37820,ec=37821,Na=36492,nc=36494,ic=36495,ud=36283,sc=36284,rc=36285,ac=36286;var Fa=2300,oc=2301,Ho=2302,Vh=2400,Gh=2401,Wh=2402;var qf=3200,Yf=3201;var ih=0,$f=1,_i="",ye="srgb",qs="srgb-linear",po="linear",ie="srgb";var os=7680;var Xh=519,Zf=512,Jf=513,Kf=514,dd=515,Qf=516,jf=517,tp=518,ep=519,lc=35044;var qh="300 es",ni=2e3,Ba=2001,Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,cc=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function np(i,t){return(i%t+t)%t}function Go(i,t,e){return(1-e)*i+e*t}function Fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],y=s[7],P=s[2],E=s[5],T=s[8];return r[0]=a*x+o*v+l*P,r[3]=a*m+o*_+l*E,r[6]=a*p+o*y+l*T,r[1]=c*x+h*v+u*P,r[4]=c*m+h*_+u*E,r[7]=c*p+h*y+u*T,r[2]=d*x+f*v+g*P,r[5]=d*m+f*_+g*E,r[8]=d*p+f*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new Ot;function fd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ip(){let i=Oa("canvas");return i.style.display="block",i}var Yh={};function mr(i){i in Yh||(Yh[i]=!0,console.warn(i))}function sp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function rp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ap(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?po:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $h=[.64,.33,.3,.6,.15,.06],Zh=[.2126,.7152,.0722],Jh=[.3127,.329],Kh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[qs]:{primaries:$h,whitePoint:Jh,transfer:po,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:Zh,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:$h,whitePoint:Jh,transfer:ie,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:Zh,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}});var ls,hc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=Oa("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},op=0,za=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xo(s[a].image)):r.push(Xo(s[a]))}else r=Xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?hc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lp=0,Qe=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=on,a=$i,o=ln,l=mn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ii(),this.name="",this.source=new za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=nd;Qe.DEFAULT_ANISOTROPY=1;var Yt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,P=(p+1)/2,E=(h+d)/4,T=(u+x)/4,C=(g+m)/4;return _>y&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends Ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new za(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends uc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ka=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),E=Math.atan2(P,p*v);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P}let y=o*v;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qo=new A,jh=new be,ri=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),ta.subVectors(this.max,sr),cs.subVectors(t.a,sr),hs.subVectors(t.b,sr),us.subVectors(t.c,sr),pi.subVectors(hs,cs),mi.subVectors(us,hs),zi.subVectors(cs,us);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-zi.z,zi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,zi.z,0,-zi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-zi.y,zi.x,0];return!Yo(e,cs,hs,us,ta)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,cs,hs,us,ta))?!1:(ea.crossVectors(pi,mi),e=[ea.x,ea.y,ea.z],Yo(e,cs,hs,us,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zn=[new A,new A,new A,new A,new A,new A,new A,new A],wn=new A,jr=new ri,cs=new A,hs=new A,us=new A,pi=new A,mi=new A,zi=new A,sr=new A,ta=new A,ea=new A,ki=new A;function Yo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cp=new ri,rr=new A,$o=new A,ai=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add($o)),this.expandByPoint(rr.copy(t.center).sub($o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new A,Zo=new A,na=new A,gi=new A,Jo=new A,ia=new A,Ko=new A,Bs=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zo.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Zo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(na),o=gi.dot(this.direction),l=-gi.dot(na),c=gi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zo).addScaledVector(na,d),f}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){Jo.subVectors(e,t),ia.subVectors(n,t),Ko.crossVectors(Jo,ia);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,t);let l=o*this.direction.dot(ia.crossVectors(gi,ia));if(l<0)return null;let c=o*this.direction.dot(Jo.cross(gi));if(c<0||l+c>a)return null;let h=-o*gi.dot(Ko);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,up)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),xi.crossVectors(n,rn),xi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),xi.crossVectors(n,rn)),xi.normalize(),sa.crossVectors(rn,xi),s[0]=xi.x,s[4]=sa.x,s[8]=rn.x,s[1]=xi.y,s[5]=sa.y,s[9]=rn.y,s[2]=xi.z,s[6]=sa.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],P=n[15],E=s[0],T=s[4],C=s[8],S=s[12],M=s[1],I=s[5],O=s[9],B=s[13],z=s[2],q=s[6],H=s[10],Y=s[14],W=s[3],at=s[7],mt=s[11],Et=s[15];return r[0]=a*E+o*M+l*z+c*W,r[4]=a*T+o*I+l*q+c*at,r[8]=a*C+o*O+l*H+c*mt,r[12]=a*S+o*B+l*Y+c*Et,r[1]=h*E+u*M+d*z+f*W,r[5]=h*T+u*I+d*q+f*at,r[9]=h*C+u*O+d*H+f*mt,r[13]=h*S+u*B+d*Y+f*Et,r[2]=g*E+x*M+m*z+p*W,r[6]=g*T+x*I+m*q+p*at,r[10]=g*C+x*O+m*H+p*mt,r[14]=g*S+x*B+m*Y+p*Et,r[3]=v*E+_*M+y*z+P*W,r[7]=v*T+_*I+y*q+P*at,r[11]=v*C+_*O+y*H+P*mt,r[15]=v*S+_*B+y*Y+P*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,y=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,P=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,E=e*v+n*_+s*y+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=v*T,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*T,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*T,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*T,t[4]=_*T,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*T,t[8]=y*T,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*T,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*T,t[12]=P*T,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,v=l*c,_=l*h,y=l*u,P=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*P,s[1]=(f+y)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+_)*T,s[9]=(m-v)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),o=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let c=1/r,h=1/a,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ni){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===ni)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ba)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ni){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,g,x;if(o===ni)g=(a+r)*u,x=-2*u;else if(o===Ba)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new A,En=new Lt,hp=new A(0,0,0),up=new A(1,1,1),xi=new A,sa=new A,rn=new A,tu=new Lt,eu=new be,qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dp=0,nu=new A,fs=new be,Kn=new Lt,ra=new A,ar=new A,fp=new A,pp=new be,iu=new A(1,0,0),su=new A(0,1,0),ru=new A(0,0,1),au={type:"added"},mp={type:"removed"},ps={type:"childadded",child:null},Qo={type:"childremoved",child:null},ze=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new qe,n=new be,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Ot}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(ar,ra,this.up):Kn.lookAt(ra,ar,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(Kn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new A(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new A,Qn=new A,jo=new A,jn=new A,ms=new A,gs=new A,ou=new A,tl=new A,el=new A,nl=new A,il=new Yt,sl=new Yt,rl=new Yt,Mi=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Qn.subVectors(n,e),jo.subVectors(t,e);let a=Tn.dot(Tn),o=Tn.dot(Qn),l=Tn.dot(jo),c=Qn.dot(Qn),h=Qn.dot(jo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,n),rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(il,r.x),a.addScaledVector(sl,r.y),a.addScaledVector(rl,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Qn.subVectors(t,e),Tn.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Tn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,n),gs.subVectors(r,n),tl.subVectors(t,n);let l=ms.dot(tl),c=gs.dot(tl);if(l<=0&&c<=0)return e.copy(n);el.subVectors(t,s);let h=ms.dot(el),u=gs.dot(el);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ms,a);nl.subVectors(t,r);let f=ms.dot(nl),g=gs.dot(nl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(gs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ou.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(ou,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=np(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=al(a,r,t+1/3),this.g=al(a,r,t),this.b=al(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return Jt.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Be(Xe.r*255,0,255))*65536+Math.round(Be(Xe.g*255,0,255))*256+Math.round(Be(Xe.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=ye){Jt.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(aa);let n=Go(vi.h,aa.h,e),s=Go(vi.s,aa.s,e),r=Go(vi.l,aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new et;et.NAMES=pd;var gp=0,Cn=class extends Ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ii(),this.name="",this.blending=Rs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=wl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sl&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ye=class extends Cn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new A,oa=new tt,Qt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lc&&(t.usage=this.usage),t}};var Ha=class extends Qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends Qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Rt=class extends Qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},xp=0,pn=new Lt,ol=new ze,xs=new A,an=new ri,or=new ri,Fe=new A,Ht=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fd(t)?Va:Ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return ol.lookAt(t),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(an.min,or.min),an.expandByPoint(Fe),Fe.addVectors(an.max,or.max),an.expandByPoint(Fe)):(an.expandByPoint(or.min),an.expandByPoint(or.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),Fe.add(xs)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new A,l[C]=new A;let c=new A,h=new A,u=new A,d=new tt,f=new tt,g=new tt,x=new A,m=new A;function p(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(x),o[S].add(x),o[M].add(x),l[C].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,S=v.length;C<S;++C){let M=v[C],I=M.start,O=M.count;for(let B=I,z=I+O;B<z;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new A,y=new A,P=new A,E=new A;function T(C){P.fromBufferAttribute(s,C),E.copy(P);let S=o[C];_.copy(S),_.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(E,S);let I=y.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,S=v.length;C<S;++C){let M=v[C],I=M.start,O=M.count;for(let B=I,z=I+O;B<z;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lu=new Lt,Hi=new Bs,la=new ai,cu=new A,ca=new A,ha=new A,ua=new A,ll=new A,da=new A,hu=new A,fa=new A,j=class extends ze{constructor(t=new Ht,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ll.fromBufferAttribute(u,t),a?da.addScaledVector(ll,h):da.addScaledVector(ll.sub(e),h))}e.add(da)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(la.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(la,cu)===null||Hi.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,P=_;y<P;y+=3){let E=o.getX(y),T=o.getX(y+1),C=o.getX(y+2);s=pa(this,p,t,n,c,h,u,E,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=pa(this,a,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,P=_;y<P;y+=3){let E=y,T=y+1,C=y+2;s=pa(this,p,t,n,c,h,u,E,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;s=pa(this,a,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vp(i,t,e,n,s,r,a,o){let l;if(t.side===Me?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===wi,o),l===null)return null;fa.copy(o),fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:i}}function pa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ca),i.getVertexPosition(l,ha),i.getVertexPosition(c,ua);let h=vp(i,t,e,n,ca,ha,ua,hu);if(h){let u=new A;Mi.getBarycoord(hu,ca,ha,ua,u),s&&(h.uv=Mi.getInterpolatedAttribute(s,o,l,c,u,new tt)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,o,l,c,u,new tt)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new A,materialIndex:0};Mi.getNormal(ca,ha,ua,d.normal),h.face=d,h.barycoord=u}return h}var ae=class i extends Ht{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function g(x,m,p,v,_,y,P,E,T,C,S){let M=y/T,I=P/C,O=y/2,B=P/2,z=E/2,q=T+1,H=C+1,Y=0,W=0,at=new A;for(let mt=0;mt<H;mt++){let Et=mt*I-B;for(let Vt=0;Vt<q;Vt++){let re=Vt*M-O;at[x]=re*v,at[m]=Et*_,at[p]=z,c.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[p]=E>0?1:-1,h.push(at.x,at.y,at.z),u.push(Vt/T),u.push(1-mt/C),Y+=1}}for(let mt=0;mt<C;mt++)for(let Et=0;Et<T;Et++){let Vt=d+Et+q*mt,re=d+Et+q*(mt+1),Z=d+(Et+1)+q*(mt+1),st=d+(Et+1)+q*mt;l.push(Vt,re,st),l.push(re,Z,st),W+=6}o.addGroup(f,W,S),f+=W,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function md(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var zr={clone:Os,merge:Je},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Cn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=Mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ga=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new A,uu=new tt,du=new tt,Te=class extends Ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,uu,du),e.subVectors(du,uu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vs=-90,ys=1,Sr=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(vs,ys,t,e);s.layers=this.layers,this.add(s);let r=new Te(vs,ys,t,e);r.layers=this.layers,this.add(r);let a=new Te(vs,ys,t,e);a.layers=this.layers,this.add(a);let o=new Te(vs,ys,t,e);o.layers=this.layers,this.add(o);let l=new Te(vs,ys,t,e);l.layers=this.layers,this.add(l);let c=new Te(vs,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wa=class extends Qe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wr=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ae(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Me,blending:bi});r.uniforms.tEquirect.value=e;let a=new j(s,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=on),new Sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},cl=new A,bp=new A,Sp=new Ot,An=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cl.subVectors(n,e).cross(bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sp.getNormalMatrix(t),s=this.coplanarPoint(cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new ai,ma=new A,Er=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+a,d+h,m+g,y+v).normalize(),n[3].setComponents(l-a,d-h,m-g,y-v).normalize(),n[4].setComponents(l-o,d-u,m-x,y-_).normalize(),e===ni)n[5].setComponents(l+o,d+u,m+x,y+_).normalize();else if(e===Ba)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var en=class i extends Ht{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,y=v+c*(p+1),P=v+1+c*(p+1),E=v+1+c*p;f.push(_,y,E),f.push(y,P,E)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$p=`#define PI 3.141592653589793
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
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Sm=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,$0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,K0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Ep,alphahash_pars_fragment:Tp,alphamap_fragment:Ap,alphamap_pars_fragment:Rp,alphatest_fragment:Cp,alphatest_pars_fragment:Pp,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Up,begin_vertex:Np,beginnormal_vertex:Fp,bsdfs:Bp,iridescence_fragment:Op,bumpmap_pars_fragment:zp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Gp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:$p,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Kp,displacementmap_vertex:Qp,emissivemap_fragment:jp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:xm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:ym,lights_phong_fragment:_m,lights_phong_pars_fragment:Mm,lights_physical_fragment:bm,lights_physical_pars_fragment:Sm,lights_fragment_begin:wm,lights_fragment_maps:Em,lights_fragment_end:Tm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Pm,map_fragment:Im,map_pars_fragment:Lm,map_particle_fragment:Dm,map_particle_pars_fragment:Um,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Bm,morphcolor_vertex:Om,morphnormal_vertex:zm,morphtarget_pars_vertex:km,morphtarget_vertex:Hm,normal_fragment_begin:Vm,normal_fragment_maps:Gm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Km,opaque_fragment:Qm,packing:jm,premultiplied_alpha_fragment:t0,project_vertex:e0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:o0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:d0,skinnormal_vertex:f0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:v0,transmission_pars_fragment:y0,uv_pars_fragment:_0,uv_pars_vertex:M0,uv_vertex:b0,worldpos_vertex:S0,background_vert:w0,background_frag:E0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:I0,distanceRGBA_vert:L0,distanceRGBA_frag:D0,equirect_vert:U0,equirect_frag:N0,linedashed_vert:F0,linedashed_frag:B0,meshbasic_vert:O0,meshbasic_frag:z0,meshlambert_vert:k0,meshlambert_frag:H0,meshmatcap_vert:V0,meshmatcap_frag:G0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:$0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:K0,points_vert:Q0,points_frag:j0,shadow_vert:tg,shadow_frag:eg,sprite_vert:ng,sprite_frag:ig},ot={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Nn={basic:{uniforms:Je([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Je([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new et(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Je([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Je([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Je([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new et(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Je([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Je([ot.points,ot.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Je([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Je([ot.common,ot.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Je([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Je([ot.sprite,ot.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Je([ot.common,ot.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Je([ot.lights,ot.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Nn.physical={uniforms:Je([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var ga={r:0,b:0,g:0},Gi=new qe,sg=new Lt;function rg(i,t,e,n,s,r,a){let o=new et(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,y=g(v);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===fo)?(h===void 0&&(h=new j(new ae(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Os(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(_.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Gi)),h.material.toneMapped=Jt.getTransfer(y.colorSpace)!==ie,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new j(new en(2,2),new ke({name:"BackgroundMaterial",uniforms:Os(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(y.colorSpace)!==ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(ga,md(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m}}function ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,I,O,B,z){let q=!1,H=u(B,O,I);r!==H&&(r=H,c(r.object)),q=f(M,B,O,z),q&&g(M,B,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(M,I,O,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,O){let B=O.wireframe===!0,z=n[M.id];z===void 0&&(z={},n[M.id]=z);let q=z[I.id];q===void 0&&(q={},z[I.id]=q);let H=q[B];return H===void 0&&(H=d(l()),q[B]=H),H}function d(M){let I=[],O=[],B=[];for(let z=0;z<e;z++)I[z]=0,O[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,I,O,B){let z=r.attributes,q=I.attributes,H=0,Y=O.getAttributes();for(let W in Y)if(Y[W].location>=0){let mt=z[W],Et=q[W];if(Et===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor)),mt===void 0||mt.attribute!==Et||Et&&mt.data!==Et.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(M,I,O,B){let z={},q=I.attributes,H=0,Y=O.getAttributes();for(let W in Y)if(Y[W].location>=0){let mt=q[W];mt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));let Et={};Et.attribute=mt,mt&&mt.data&&(Et.data=mt.data),z[W]=Et,H++}r.attributes=z,r.attributesNum=H,r.index=B}function x(){let M=r.newAttributes;for(let I=0,O=M.length;I<O;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let O=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;O[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),z[M]!==I&&(i.vertexAttribDivisor(M,I),z[M]=I)}function v(){let M=r.newAttributes,I=r.enabledAttributes;for(let O=0,B=I.length;O<B;O++)I[O]!==M[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function _(M,I,O,B,z,q,H){H===!0?i.vertexAttribIPointer(M,I,O,z,q):i.vertexAttribPointer(M,I,O,B,z,q)}function y(M,I,O,B){x();let z=B.attributes,q=O.getAttributes(),H=I.defaultAttributeValues;for(let Y in q){let W=q[Y];if(W.location>=0){let at=z[Y];if(at===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){let mt=at.normalized,Et=at.itemSize,Vt=t.get(at);if(Vt===void 0)continue;let re=Vt.buffer,Z=Vt.type,st=Vt.bytesPerElement,bt=Z===i.INT||Z===i.UNSIGNED_INT||at.gpuType===Jc;if(at.isInterleavedBufferAttribute){let ht=at.data,It=ht.stride,Nt=at.offset;if(ht.isInstancedInterleavedBuffer){for(let Gt=0;Gt<W.locationSize;Gt++)p(W.location+Gt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Gt=0;Gt<W.locationSize;Gt++)m(W.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Gt=0;Gt<W.locationSize;Gt++)_(W.location+Gt,Et/W.locationSize,Z,mt,It*st,(Nt+Et/W.locationSize*Gt)*st,bt)}else{if(at.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)p(W.location+ht,at.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ht=0;ht<W.locationSize;ht++)m(W.location+ht);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ht=0;ht<W.locationSize;ht++)_(W.location+ht,Et/W.locationSize,Z,mt,Et*st,Et/W.locationSize*ht*st,bt)}}else if(H!==void 0){let mt=H[Y];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(W.location,mt);break;case 3:i.vertexAttrib3fv(W.location,mt);break;case 4:i.vertexAttrib4fv(W.location,mt);break;default:i.vertexAttrib1fv(W.location,mt)}}}}v()}function P(){C();for(let M in n){let I=n[M];for(let O in I){let B=I[O];for(let z in B)h(B[z].object),delete B[z];delete I[O]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let O in I){let B=I[O];for(let z in B)h(B[z].object),delete B[z];delete I[O]}delete n[M.id]}function T(M){for(let I in n){let O=n[I];if(O[M.id]===void 0)continue;let B=O[M.id];for(let z in B)h(B[z].object),delete B[z];delete O[M.id]}}function C(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function og(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==ln&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==mn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:E}}function cg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,_=v*4,y=p.clippingState||null;l.value=y,y=h(g,d,_,f);for(let P=0;P!==_;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function hg(i){let t=new WeakMap;function e(a,o){return o===Ll?a.mapping=Ds:o===Dl&&(a.mapping=Us),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ll||o===Dl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xa=class extends Ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,fu=[.125,.215,.35,.446,.526,.582],Yi=20,hl=new Xa,pu=new et,ul=null,dl=0,fl=0,pl=!1,Xi=(1+Math.sqrt(5))/2,_s=1/Xi,mu=[new A(-Xi,_s,0),new A(Xi,_s,0),new A(-_s,0,Xi),new A(_s,0,Xi),new A(0,Xi,-_s),new A(0,Xi,_s),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Ri=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ul,dl,fl),this._renderer.xr.enabled=pl,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Di,format:ln,colorSpace:qs,depthBuffer:!1},s=gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=dg(r,t,e)}return s}_compileMaterial(t){let e=new j(this._lodPlanes[0],t);this._renderer.compile(e,hl)}_sceneToCubeUV(t,e,n,s){let o=new Te(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(pu),h.toneMapping=Si,h.autoClear=!1;let f=new Ye({name:"PMREM.Background",side:Me,depthWrite:!1,depthTest:!1}),g=new j(new ae,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(pu),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;xa(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new j(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;xa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,hl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mu[(s-r-1)%mu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new j(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let p=[],v=0;for(let T=0;T<Yi;++T){let C=T/x,S=Math.exp(-C*C/2);p.push(S),T===0?v+=S:T<m&&(v+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[s],P=3*y*(s>_-Ts?s-_+Ts:0),E=4*(this._cubeSize-y);xa(e,P,E,3*y,2*y),l.setRenderTarget(e),l.render(u,hl)}};function ug(i){let t=[],e=[],n=[],s=i,r=i-Ts+1+fu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ts?l=fu[a-i+Ts-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,C=E>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(S,x*g*E),_.set(d,m*g*E);let M=[E,E,E,E,E,E];y.set(M,p*g*E)}let P=new Ht;P.setAttribute("position",new Qt(v,x)),P.setAttribute("uv",new Qt(_,m)),P.setAttribute("faceIndex",new Qt(y,p)),t.push(P),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gu(i,t,e){let n=new Rn(i,t,e);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function dg(i,t,e){let n=new Float32Array(Yi),s=new A(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sh(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function xu(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function vu(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function fg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ll||l===Dl,h=l===Ds||l===Us;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ri(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ri(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let P=v[_+0],E=v[_+1],T=v[_+2];d.push(P,E,E,T,T,P)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let P=_+0,E=_+1,T=_+2;d.push(P,E,E,T,T,P)}}else return;let m=new(fd(d)?Va:Ha)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function gg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vg(i,t,e){let n=new WeakMap,s=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*P*4*u),T=new ka(E,y,P,u);T.type=Bn,T.needsUpdate=!0;let C=_*4;for(let M=0;M<u;M++){let I=m[M],O=p[M],B=v[M],z=y*P*4*M;for(let q=0;q<I.count;q++){let H=q*C;f===!0&&(s.fromBufferAttribute(I,q),E[z+H+0]=s.x,E[z+H+1]=s.y,E[z+H+2]=s.z,E[z+H+3]=0),g===!0&&(s.fromBufferAttribute(O,q),E[z+H+4]=s.x,E[z+H+5]=s.y,E[z+H+6]=s.z,E[z+H+7]=0),x===!0&&(s.fromBufferAttribute(B,q),E[z+H+8]=s.x,E[z+H+9]=s.y,E[z+H+10]=s.z,E[z+H+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new tt(y,P)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function yg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var qa=class extends Qe{constructor(t,e,n,s,r,a,o,l,c,h=Cs){if(h!==Cs&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Cs&&(n=Zi),n===void 0&&h===Fs&&(n=Ns),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xd=new Qe,yu=new qa(1,1),vd=new ka,yd=new dc,_d=new Wa,_u=[],Mu=[],bu=new Float32Array(16),Su=new Float32Array(9),wu=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mo(i,t){let e=Mu[t];e===void 0&&(e=new Int32Array(t),Mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Ue(e,n)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),Ue(e,n)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;bu.set(n),i.uniformMatrix4fv(this.addr,!1,bu),Ue(e,n)}}function Ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yu.compareFunction=dd,r=yu):r=xd,e.setTexture2D(t||r,s)}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yd,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_d,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vd,s)}function zg(i){switch(i){case 5126:return _g;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Og}}function kg(i,t){i.uniform1fv(this.addr,t)}function Hg(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Vg(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function Gg(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function Wg(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xg(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qg(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yg(i,t){i.uniform1iv(this.addr,t)}function $g(i,t){i.uniform2iv(this.addr,t)}function Zg(i,t){i.uniform3iv(this.addr,t)}function Jg(i,t){i.uniform4iv(this.addr,t)}function Kg(i,t){i.uniform1uiv(this.addr,t)}function Qg(i,t){i.uniform2uiv(this.addr,t)}function jg(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||xd,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yd,r[a])}function ix(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_d,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vd,r[a])}function rx(i){switch(i){case 5126:return kg;case 35664:return Hg;case 35665:return Vg;case 35666:return Gg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return $g;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return Qg;case 36295:return jg;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zg(e.type)}},pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ml=/(\w+)(\])?(\[|\.)?/g;function Eu(i,t){i.seq.push(t),i.map[t.id]=t}function ax(i,t,e){let n=i.name,s=n.length;for(ml.lastIndex=0;;){let r=ml.exec(n),a=ml.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Eu(e,c===void 0?new fc(o,i,t):new pc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new mc(o),Eu(e,u)),e=u}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ax(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ox=37297,lx=0;function cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Au=new Ot;function hx(i){Jt._getMatrix(Au,Jt.workingColorSpace,i);let t=`mat3( ${Au.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ru(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cx(i.getShaderSource(t),a)}else return s}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dx(i,t){let e;switch(t){case zf:e="Linear";break;case kf:e="Reinhard";break;case Hf:e="Cineon";break;case uo:e="ACESFilmic";break;case Gf:e="AgX";break;case Wf:e="Neutral";break;case Vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var va=new A;function fx(){Jt.getLuminanceCoefficients(va);let i=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function gr(i){return i!==""}function Cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(xx,yx)}var vx=new Map;function yx(i,t){let e=kt[t];if(e===void 0){let n=vx.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(i){return i.replace(_x,Mx)}function Mx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Sx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function Ex(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zc:t="ENVMAP_BLENDING_MULTIPLY";break;case Bf:t="ENVMAP_BLENDING_MIX";break;case Of:t="ENVMAP_BLENDING_ADD";break}return t}function Tx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ax(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bx(e),c=Sx(e),h=wx(e),u=Ex(e),d=Tx(e),f=px(e),g=mx(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(m=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?kt.tonemapping_pars_fragment:"",e.toneMapping!==Si?dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),fx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),a=gc(a),a=Cu(a,e),a=Pu(a,e),o=gc(o),o=Cu(o,e),o=Pu(o,e),a=Iu(a),o=Iu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+a,y=v+p+o,P=Tu(s,s.VERTEX_SHADER,_),E=Tu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,P),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(E).trim(),q=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,E);else{let Y=Ru(s,P,"vertex"),W=Ru(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+Y+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||z==="")&&(H=!1);H&&(I.diagnostics={runnable:q,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(P),s.deleteShader(E),C=new Is(s,x),S=gx(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,ox)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var Rx=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vc(t),e.set(t,n)),n}},vc=class{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}};function Cx(i,t,e,n,s,r,a){let o=new br,l=new xc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,I,O,B){let z=O.fog,q=B.geometry,H=S.isMeshStandardMaterial?O.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),W=Y&&Y.mapping===fo?Y.image.height:null,at=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Et=mt!==void 0?mt.length:0,Vt=0;q.morphAttributes.position!==void 0&&(Vt=1),q.morphAttributes.normal!==void 0&&(Vt=2),q.morphAttributes.color!==void 0&&(Vt=3);let re,Z,st,bt;if(at){let ee=Nn[at];re=ee.vertexShader,Z=ee.fragmentShader}else re=S.vertexShader,Z=S.fragmentShader,l.update(S),st=l.getVertexShaderID(S),bt=l.getFragmentShaderID(S);let ht=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Nt=B.isInstancedMesh===!0,Gt=B.isBatchedMesh===!0,ve=!!S.map,$t=!!S.matcap,Ee=!!Y,F=!!S.aoMap,dn=!!S.lightMap,Wt=!!S.bumpMap,Xt=!!S.normalMap,Ct=!!S.displacementMap,ue=!!S.emissiveMap,At=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,k=S.clearcoat>0,J=S.dispersion>0,Q=S.iridescence>0,$=S.sheen>0,St=S.transmission>0,ut=b&&!!S.anisotropyMap,gt=k&&!!S.clearcoatMap,Zt=k&&!!S.clearcoatNormalMap,nt=k&&!!S.clearcoatRoughnessMap,xt=Q&&!!S.iridescenceMap,Pt=Q&&!!S.iridescenceThicknessMap,Dt=$&&!!S.sheenColorMap,vt=$&&!!S.sheenRoughnessMap,qt=!!S.specularMap,zt=!!S.specularColorMap,le=!!S.specularIntensityMap,D=St&&!!S.transmissionMap,ct=St&&!!S.thicknessMap,X=!!S.gradientMap,K=!!S.alphaMap,pt=S.alphaTest>0,dt=!!S.alphaHash,Ft=!!S.extensions,we=Si;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(we=i.toneMapping);let Ge={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:re,fragmentShader:Z,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:bt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&B._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&B.instanceColor!==null,instancingMorph:Nt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:qs,alphaToCoverage:!!S.alphaToCoverage,map:ve,matcap:$t,envMap:Ee,envMapMode:Ee&&Y.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:dn,bumpMap:Wt,normalMap:Xt,displacementMap:d&&Ct,emissiveMap:ue,normalMapObjectSpace:Xt&&S.normalMapType===$f,normalMapTangentSpace:Xt&&S.normalMapType===ih,metalnessMap:At,roughnessMap:R,anisotropy:b,anisotropyMap:ut,clearcoat:k,clearcoatMap:gt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:Pt,sheen:$,sheenColorMap:Dt,sheenRoughnessMap:vt,specularMap:qt,specularColorMap:zt,specularIntensityMap:le,transmission:St,transmissionMap:D,thicknessMap:ct,gradientMap:X,opaque:S.transparent===!1&&S.blending===Rs&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:pt,alphaHash:dt,combine:S.combine,mapUv:ve&&x(S.map.channel),aoMapUv:F&&x(S.aoMap.channel),lightMapUv:dn&&x(S.lightMap.channel),bumpMapUv:Wt&&x(S.bumpMap.channel),normalMapUv:Xt&&x(S.normalMap.channel),displacementMapUv:Ct&&x(S.displacementMap.channel),emissiveMapUv:ue&&x(S.emissiveMap.channel),metalnessMapUv:At&&x(S.metalnessMap.channel),roughnessMapUv:R&&x(S.roughnessMap.channel),anisotropyMapUv:ut&&x(S.anisotropyMap.channel),clearcoatMapUv:gt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(S.sheenRoughnessMap.channel),specularMapUv:qt&&x(S.specularMap.channel),specularColorMapUv:zt&&x(S.specularColorMap.channel),specularIntensityMapUv:le&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:K&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Xt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(ve||K),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:ve&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===ie,decodeVideoTextureEmissive:ue&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===xe,flipSided:S.side===Me,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let M=g[S.type],I;if(M){let O=Nn[M];I=zr.clone(O.uniforms)}else I=S.uniforms;return I}function P(S,M){let I;for(let O=0,B=h.length;O<B;O++){let z=h[O];if(z.cacheKey===M){I=z,++I.usedTimes;break}}return I===void 0&&(I=new Ax(i,M,S,r),h.push(I)),I}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function Px(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Ix),n.length>1&&n.sort(d||Du),s.length>1&&s.sort(d||Du)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Lx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Uu,i.set(n,[a])):s>=r.length?(a=new Uu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new et};break;case"SpotLight":e={position:new A,direction:new A,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new et,groundColor:new et};break;case"RectAreaLight":e={color:new et,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nx=0;function Fx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Dx,e=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new Lt,a=new Lt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,P=0,E=0,T=0;c.sort(Fx);for(let S=0,M=c.length;S<M;S++){let I=c[S],O=I.color,B=I.intensity,z=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*B,u+=O.g*B,d+=O.b*B;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],B);T++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,W=e.get(I);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=H,f++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(O).multiplyScalar(B),H.distance=z,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let Y=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,Y.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=Y.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=q,y++}x++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(O).multiplyScalar(B),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let Y=I.shadow,W=e.get(I);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(B),H.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==P||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=P,C.numLightProbes=T,n.version=Nx++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Nu(i){let t=new Bx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ox(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nu(i),t.set(s,[o])):r>=a.length?(o=new Nu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var yc=class extends Cn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_c=class extends Cn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`;function Hx(i,t,e){let n=new Er,s=new tt,r=new tt,a=new Yt,o=new yc({depthPacking:Yf}),l=new _c,c={},h=e.maxTextureSize,u={[wi]:Me,[Me]:wi,[xe]:xe},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:zx,fragmentShader:kx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new j(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let p=this.type;this.render=function(E,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(bi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=p!==ti&&this.type===ti,z=p===ti&&this.type!==ti;for(let q=0,H=E.length;q<H;q++){let Y=E[q],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let at=W.getFrameExtents();if(s.multiply(at),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,W.mapSize.y=r.y)),W.map===null||B===!0||z===!0){let Et=this.type!==ti?{minFilter:Ke,magFilter:Ke}:{};W.map!==null&&W.map.dispose(),W.map=new Rn(s.x,s.y,Et),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let mt=W.getViewportCount();for(let Et=0;Et<mt;Et++){let Vt=W.getViewport(Et);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),O.viewport(a),W.updateMatrices(Y,Et),n=W.getFrustum(),y(T,C,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===ti&&v(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,I)};function v(E,T){let C=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Rn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,C,f,x,null)}function _(E,T,C,S){let M=null,I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let O=M.uuid,B=T.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let q=z[B];q===void 0&&(q=M.clone(),z[B]=q,T.addEventListener("dispose",P)),M=q}if(M.visible=T.visible,M.wireframe=T.wireframe,S===ti?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=C}return M}function y(E,T,C,S,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ti)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let B=t.update(E),z=E.material;if(Array.isArray(z)){let q=B.groups;for(let H=0,Y=q.length;H<Y;H++){let W=q[H],at=z[W.materialIndex];if(at&&at.visible){let mt=_(E,at,S,M);E.onBeforeShadow(i,E,T,C,B,mt,W),i.renderBufferDirect(C,null,B,mt,E,W),E.onAfterShadow(i,E,T,C,B,mt,W)}}}else if(z.visible){let q=_(E,z,S,M);E.onBeforeShadow(i,E,T,C,B,q,null),i.renderBufferDirect(C,null,B,q,E,null),E.onAfterShadow(i,E,T,C,B,q,null)}}let O=E.children;for(let B=0,z=O.length;B<z;B++)y(O[B],T,C,S,M)}function P(E){E.target.removeEventListener("dispose",P);for(let C in c){let S=c[C],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Vx={[El]:Tl,[Al]:Pl,[Rl]:Il,[Ls]:Cl,[Tl]:El,[Pl]:Al,[Il]:Rl,[Cl]:Ls};function Gx(i,t){function e(){let D=!1,ct=new Yt,X=null,K=new Yt(0,0,0,0);return{setMask:function(pt){X!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),X=pt)},setLocked:function(pt){D=pt},setClear:function(pt,dt,Ft,we,Ge){Ge===!0&&(pt*=we,dt*=we,Ft*=we),ct.set(pt,dt,Ft,we),K.equals(ct)===!1&&(i.clearColor(pt,dt,Ft,we),K.copy(ct))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function n(){let D=!1,ct=!1,X=null,K=null,pt=null;return{setReversed:function(dt){if(ct!==dt){let Ft=t.get("EXT_clip_control");ct?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let we=pt;pt=null,this.setClear(we)}ct=dt},getReversed:function(){return ct},setTest:function(dt){dt?ht(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(dt){X!==dt&&!D&&(i.depthMask(dt),X=dt)},setFunc:function(dt){if(ct&&(dt=Vx[dt]),K!==dt){switch(dt){case El:i.depthFunc(i.NEVER);break;case Tl:i.depthFunc(i.ALWAYS);break;case Al:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Rl:i.depthFunc(i.EQUAL);break;case Cl:i.depthFunc(i.GEQUAL);break;case Pl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=dt}},setLocked:function(dt){D=dt},setClear:function(dt){pt!==dt&&(ct&&(dt=1-dt),i.clearDepth(dt),pt=dt)},reset:function(){D=!1,X=null,K=null,pt=null,ct=!1}}}function s(){let D=!1,ct=null,X=null,K=null,pt=null,dt=null,Ft=null,we=null,Ge=null;return{setTest:function(ee){D||(ee?ht(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(ee){ct!==ee&&!D&&(i.stencilMask(ee),ct=ee)},setFunc:function(ee,bn,Yn){(X!==ee||K!==bn||pt!==Yn)&&(i.stencilFunc(ee,bn,Yn),X=ee,K=bn,pt=Yn)},setOp:function(ee,bn,Yn){(dt!==ee||Ft!==bn||we!==Yn)&&(i.stencilOp(ee,bn,Yn),dt=ee,Ft=bn,we=Yn)},setLocked:function(ee){D=ee},setClear:function(ee){Ge!==ee&&(i.clearStencil(ee),Ge=ee)},reset:function(){D=!1,ct=null,X=null,K=null,pt=null,dt=null,Ft=null,we=null,Ge=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,P=null,E=null,T=new et(0,0,0),C=0,S=!1,M=null,I=null,O=null,B=null,z=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Y>=2);let at=null,mt={},Et=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),re=new Yt().fromArray(Et),Z=new Yt().fromArray(Vt);function st(D,ct,X,K){let pt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(D,dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<X;Ft++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ct+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return dt}let bt={};bt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(Ls),Wt(!1),Xt(zh),ht(i.CULL_FACE),F(bi);function ht(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function It(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Nt(D,ct){return u[D]!==ct?(i.bindFramebuffer(D,ct),u[D]=ct,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Gt(D,ct){let X=f,K=!1;if(D){X=d.get(ct),X===void 0&&(X=[],d.set(ct,X));let pt=D.textures;if(X.length!==pt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ft=pt.length;dt<Ft;dt++)X[dt]=i.COLOR_ATTACHMENT0+dt;X.length=pt.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function ve(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let $t={[qi]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[Mf]:i.FUNC_REVERSE_SUBTRACT};$t[bf]=i.MIN,$t[Sf]=i.MAX;let Ee={[wf]:i.ZERO,[Ef]:i.ONE,[Tf]:i.SRC_COLOR,[Sl]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[Pf]:i.DST_COLOR,[Rf]:i.DST_ALPHA,[Af]:i.ONE_MINUS_SRC_COLOR,[wl]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[Df]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Ff]:i.ONE_MINUS_CONSTANT_ALPHA};function F(D,ct,X,K,pt,dt,Ft,we,Ge,ee){if(D===bi){x===!0&&(It(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),D!==yf){if(D!==m||ee!==S){if((p!==qi||y!==qi)&&(i.blendEquation(i.FUNC_ADD),p=qi,y=qi),ee)switch(D){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,_=null,P=null,E=null,T.set(0,0,0),C=0,m=D,S=ee}return}pt=pt||ct,dt=dt||X,Ft=Ft||K,(ct!==p||pt!==y)&&(i.blendEquationSeparate($t[ct],$t[pt]),p=ct,y=pt),(X!==v||K!==_||dt!==P||Ft!==E)&&(i.blendFuncSeparate(Ee[X],Ee[K],Ee[dt],Ee[Ft]),v=X,_=K,P=dt,E=Ft),(we.equals(T)===!1||Ge!==C)&&(i.blendColor(we.r,we.g,we.b,Ge),T.copy(we),C=Ge),m=D,S=!1}function dn(D,ct){D.side===xe?It(i.CULL_FACE):ht(i.CULL_FACE);let X=D.side===Me;ct&&(X=!X),Wt(X),D.blending===Rs&&D.transparent===!1?F(bi):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;o.setTest(K),K&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ue(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Xt(D){D!==xf?(ht(i.CULL_FACE),D!==I&&(D===zh?i.cullFace(i.BACK):D===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),I=D}function Ct(D){D!==O&&(H&&i.lineWidth(D),O=D)}function ue(D,ct,X){D?(ht(i.POLYGON_OFFSET_FILL),(B!==ct||z!==X)&&(i.polygonOffset(ct,X),B=ct,z=X)):It(i.POLYGON_OFFSET_FILL)}function At(D){D?ht(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function R(D){D===void 0&&(D=i.TEXTURE0+q-1),at!==D&&(i.activeTexture(D),at=D)}function b(D,ct,X){X===void 0&&(at===null?X=i.TEXTURE0+q-1:X=at);let K=mt[X];K===void 0&&(K={type:void 0,texture:void 0},mt[X]=K),(K.type!==D||K.texture!==ct)&&(at!==X&&(i.activeTexture(X),at=X),i.bindTexture(D,ct||bt[D]),K.type=D,K.texture=ct)}function k(){let D=mt[at];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(D){re.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),re.copy(D))}function vt(D){Z.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function qt(D,ct){let X=c.get(ct);X===void 0&&(X=new WeakMap,c.set(ct,X));let K=X.get(D);K===void 0&&(K=i.getUniformBlockIndex(ct,D.name),X.set(D,K))}function zt(D,ct){let K=c.get(ct).get(D);l.get(ct)!==K&&(i.uniformBlockBinding(ct,K,D.__bindingPointIndex),l.set(ct,K))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,mt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,P=null,E=null,T=new et(0,0,0),C=0,S=!1,M=null,I=null,O=null,B=null,z=null,re.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:It,bindFramebuffer:Nt,drawBuffers:Gt,useProgram:ve,setBlending:F,setMaterial:dn,setFlipSided:Wt,setCullFace:Xt,setLineWidth:Ct,setPolygonOffset:ue,setScissorTest:At,activeTexture:R,bindTexture:b,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:xt,texImage3D:Pt,updateUBOMapping:qt,uniformBlockBinding:zt,texStorage2D:Zt,texStorage3D:nt,texSubImage2D:$,texSubImage3D:St,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Dt,viewport:vt,reset:le}}function Fu(i,t,e,n){let s=Wx(n);switch(e){case ad:return i*t;case ld:return i*t;case cd:return i*t*2;case jc:return i*t/s.components*s.byteLength;case th:return i*t/s.components*s.byteLength;case hd:return i*t*2/s.components*s.byteLength;case eh:return i*t*2/s.components*s.byteLength;case od:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case nh:return i*t*4/s.components*s.byteLength;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Nl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case zl:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ud:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wx(i){switch(i){case mn:case id:return{byteLength:1,components:1};case Mr:case sd:case Di:return{byteLength:2,components:1};case Kc:case Qc:return{byteLength:2,components:4};case Zi:case Jc:case Bn:return{byteLength:4,components:1};case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):Oa("canvas")}function x(R,b,k){let J=1,Q=At(R);if((Q.width>k||Q.height>k)&&(J=k/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let $=Math.floor(J*Q.width),St=Math.floor(J*Q.height);u===void 0&&(u=g($,St));let ut=b?g($,St):u;return ut.width=$,ut.height=St,ut.getContext("2d").drawImage(R,0,0,$,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+St+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,b,k,J,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=b;if(b===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),b===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),b===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),b===i.RGBA){let St=Q?po:Jt.getTransfer(J);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=St===ie?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(R,b){let k;return R?b===null||b===Zi||b===Ns?k=i.DEPTH24_STENCIL8:b===Bn?k=i.DEPTH32F_STENCIL8:b===Mr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zi||b===Ns?k=i.DEPTH_COMPONENT24:b===Bn?k=i.DEPTH_COMPONENT32F:b===Mr&&(k=i.DEPTH_COMPONENT16),k}function P(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ke&&R.minFilter!==on?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){let b=R.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&h.delete(b)}function T(R){let b=R.target;b.removeEventListener("dispose",T),M(b)}function C(R){let b=n.get(R);if(b.__webglInit===void 0)return;let k=R.source,J=d.get(k);if(J){let Q=J[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(R),Object.keys(J).length===0&&d.delete(k)}n.remove(R)}function S(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let k=R.source,J=d.get(k);delete J[b.__cacheKey],a.memory.textures--}function M(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let Q=0;Q<b.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=R.textures;for(let J=0,Q=k.length;J<Q;J++){let $=n.get(k[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(R)}let I=0;function O(){I=0}function B(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function q(R,b){let k=n.get(R);if(R.isVideoTexture&&Ct(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,R,b);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function H(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Z(k,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function Y(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Z(k,R,b);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function W(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){st(k,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let at={[Ti]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},mt={[Ke]:i.NEAREST,[Xf]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Et={[Zf]:i.NEVER,[ep]:i.ALWAYS,[Jf]:i.LESS,[dd]:i.LEQUAL,[Kf]:i.EQUAL,[tp]:i.GEQUAL,[Qf]:i.GREATER,[jf]:i.NOTEQUAL};function Vt(R,b){if(b.type===Bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===on||b.magFilter===ko||b.magFilter===Qr||b.magFilter===$i||b.minFilter===on||b.minFilter===ko||b.minFilter===Qr||b.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,at[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,at[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,at[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,mt[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,mt[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ke||b.minFilter!==Qr&&b.minFilter!==$i||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function re(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));let J=b.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let $=z(b);if($!==R.__cacheKey){Q[$]===void 0&&(Q[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[$].usedTimes++;let St=Q[R.__cacheKey];St!==void 0&&(Q[R.__cacheKey].usedTimes--,St.usedTimes===0&&S(b)),R.__cacheKey=$,R.__webglTexture=Q[$].texture}return k}function Z(R,b,k){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let Q=re(R,b),$=b.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+k);let St=n.get($);if($.version!==St.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);let ut=Jt.getPrimaries(Jt.workingColorSpace),gt=b.colorSpace===_i?null:Jt.getPrimaries(b.colorSpace),Zt=b.colorSpace===_i||ut===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let nt=x(b.image,!1,s.maxTextureSize);nt=ue(b,nt);let xt=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),Dt=_(b.internalFormat,xt,Pt,b.colorSpace,b.isVideoTexture);Vt(J,b);let vt,qt=b.mipmaps,zt=b.isVideoTexture!==!0,le=St.__version===void 0||Q===!0,D=$.dataReady,ct=P(b,nt);if(b.isDepthTexture)Dt=y(b.format===Fs,b.type),le&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Dt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,xt,Pt,null));else if(b.isDataTexture)if(qt.length>0){zt&&le&&e.texStorage2D(i.TEXTURE_2D,ct,Dt,qt[0].width,qt[0].height);for(let X=0,K=qt.length;X<K;X++)vt=qt[X],zt?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,vt.width,vt.height,xt,Pt,vt.data):e.texImage2D(i.TEXTURE_2D,X,Dt,vt.width,vt.height,0,xt,Pt,vt.data);b.generateMipmaps=!1}else zt?(le&&e.texStorage2D(i.TEXTURE_2D,ct,Dt,nt.width,nt.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,Pt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,xt,Pt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){zt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Dt,qt[0].width,qt[0].height,nt.depth);for(let X=0,K=qt.length;X<K;X++)if(vt=qt[X],b.format!==ln)if(xt!==null)if(zt){if(D)if(b.layerUpdates.size>0){let pt=Fu(vt.width,vt.height,b.format,b.type);for(let dt of b.layerUpdates){let Ft=vt.data.subarray(dt*pt/vt.data.BYTES_PER_ELEMENT,(dt+1)*pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,dt,vt.width,vt.height,1,xt,Ft)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,nt.depth,xt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Dt,vt.width,vt.height,nt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,nt.depth,xt,Pt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Dt,vt.width,vt.height,nt.depth,0,xt,Pt,vt.data)}else{zt&&le&&e.texStorage2D(i.TEXTURE_2D,ct,Dt,qt[0].width,qt[0].height);for(let X=0,K=qt.length;X<K;X++)vt=qt[X],b.format!==ln?xt!==null?zt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,vt.width,vt.height,xt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,vt.width,vt.height,xt,Pt,vt.data):e.texImage2D(i.TEXTURE_2D,X,Dt,vt.width,vt.height,0,xt,Pt,vt.data)}else if(b.isDataArrayTexture)if(zt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Dt,nt.width,nt.height,nt.depth),D)if(b.layerUpdates.size>0){let X=Fu(nt.width,nt.height,b.format,b.type);for(let K of b.layerUpdates){let pt=nt.data.subarray(K*X/nt.data.BYTES_PER_ELEMENT,(K+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,xt,Pt,pt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Pt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,nt.width,nt.height,nt.depth,0,xt,Pt,nt.data);else if(b.isData3DTexture)zt?(le&&e.texStorage3D(i.TEXTURE_3D,ct,Dt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Pt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,nt.width,nt.height,nt.depth,0,xt,Pt,nt.data);else if(b.isFramebufferTexture){if(le)if(zt)e.texStorage2D(i.TEXTURE_2D,ct,Dt,nt.width,nt.height);else{let X=nt.width,K=nt.height;for(let pt=0;pt<ct;pt++)e.texImage2D(i.TEXTURE_2D,pt,Dt,X,K,0,xt,Pt,null),X>>=1,K>>=1}}else if(qt.length>0){if(zt&&le){let X=At(qt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Dt,X.width,X.height)}for(let X=0,K=qt.length;X<K;X++)vt=qt[X],zt?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,xt,Pt,vt):e.texImage2D(i.TEXTURE_2D,X,Dt,xt,Pt,vt);b.generateMipmaps=!1}else if(zt){if(le){let X=At(nt);e.texStorage2D(i.TEXTURE_2D,ct,Dt,X.width,X.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Pt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,xt,Pt,nt);m(b)&&p(J),St.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function st(R,b,k){if(b.image.length!==6)return;let J=re(R,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let $=n.get(Q);if(Q.version!==$.__version||J===!0){e.activeTexture(i.TEXTURE0+k);let St=Jt.getPrimaries(Jt.workingColorSpace),ut=b.colorSpace===_i?null:Jt.getPrimaries(b.colorSpace),gt=b.colorSpace===_i||St===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Zt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,xt=[];for(let K=0;K<6;K++)!Zt&&!nt?xt[K]=x(b.image[K],!0,s.maxCubemapSize):xt[K]=nt?b.image[K].image:b.image[K],xt[K]=ue(b,xt[K]);let Pt=xt[0],Dt=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),qt=_(b.internalFormat,Dt,vt,b.colorSpace),zt=b.isVideoTexture!==!0,le=$.__version===void 0||J===!0,D=Q.dataReady,ct=P(b,Pt);Vt(i.TEXTURE_CUBE_MAP,b);let X;if(Zt){zt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,qt,Pt.width,Pt.height);for(let K=0;K<6;K++){X=xt[K].mipmaps;for(let pt=0;pt<X.length;pt++){let dt=X[pt];b.format!==ln?Dt!==null?zt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,dt.width,dt.height,Dt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,qt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,dt.width,dt.height,Dt,vt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,qt,dt.width,dt.height,0,Dt,vt,dt.data)}}}else{if(X=b.mipmaps,zt&&le){X.length>0&&ct++;let K=At(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,qt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){zt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xt[K].width,xt[K].height,Dt,vt,xt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,xt[K].width,xt[K].height,0,Dt,vt,xt[K].data);for(let pt=0;pt<X.length;pt++){let Ft=X[pt].image[K].image;zt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Ft.width,Ft.height,Dt,vt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,qt,Ft.width,Ft.height,0,Dt,vt,Ft.data)}}else{zt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,vt,xt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,Dt,vt,xt[K]);for(let pt=0;pt<X.length;pt++){let dt=X[pt];zt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Dt,vt,dt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,qt,Dt,vt,dt.image[K])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),$.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function bt(R,b,k,J,Q,$){let St=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),gt=_(k.internalFormat,St,ut,k.colorSpace),Zt=n.get(b),nt=n.get(k);if(nt.__renderTarget=b,!Zt.__hasExternalTextures){let xt=Math.max(1,b.width>>$),Pt=Math.max(1,b.height>>$);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,gt,xt,Pt,b.depth,0,St,ut,null):e.texImage2D(Q,$,gt,xt,Pt,0,St,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,nt.__webglTexture,0,Wt(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,nt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(R,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let J=b.depthTexture,Q=J&&J.isDepthTexture?J.type:null,$=y(b.stencilBuffer,Q),St=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Wt(b);Xt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,$,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,R)}else{let J=b.textures;for(let Q=0;Q<J.length;Q++){let $=J[Q],St=r.convert($.format,$.colorSpace),ut=r.convert($.type),gt=_($.internalFormat,St,ut,$.colorSpace),Zt=Wt(b);k&&Xt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,gt,b.width,b.height):Xt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,gt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);let Q=J.__webglTexture,$=Wt(b);if(b.depthTexture.format===Cs)Xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Fs)Xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Nt(R){let b=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=J}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");It(b.__webglFramebuffer,R)}else if(k){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),ht(b.__webglDepthbuffer[J],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ht(b.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(R,b,k){let J=n.get(R);b!==void 0&&bt(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Nt(R)}function ve(R){let b=R.texture,k=n.get(R),J=n.get(b);R.addEventListener("dispose",T);let Q=R.textures,$=R.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),$){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let gt=0;gt<b.mipmaps.length;gt++)k.__webglFramebuffer[ut][gt]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(St)for(let ut=0,gt=Q.length;ut<gt;ut++){let Zt=n.get(Q[ut]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Xt(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<Q.length;ut++){let gt=Q[ut];k.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);let Zt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),xt=_(gt.internalFormat,Zt,nt,gt.colorSpace,R.isXRRenderTarget===!0),Pt=Wt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,xt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)bt(k.__webglFramebuffer[ut][gt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else bt(k.__webglFramebuffer[ut],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ut=0,gt=Q.length;ut<gt;ut++){let Zt=Q[ut],nt=n.get(Zt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Vt(i.TEXTURE_2D,Zt),bt(k.__webglFramebuffer,R,Zt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(Zt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),Vt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)bt(k.__webglFramebuffer[gt],R,b,i.COLOR_ATTACHMENT0,ut,gt);else bt(k.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,ut,0);m(b)&&p(ut),e.unbindTexture()}R.depthBuffer&&Nt(R)}function $t(R){let b=R.textures;for(let k=0,J=b.length;k<J;k++){let Q=b[k];if(m(Q)){let $=v(R),St=n.get(Q).__webglTexture;e.bindTexture($,St),p($),e.unbindTexture()}}}let Ee=[],F=[];function dn(R){if(R.samples>0){if(Xt(R)===!1){let b=R.textures,k=R.width,J=R.height,Q=i.COLOR_BUFFER_BIT,$=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(R),ut=b.length>1;if(ut)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let Zt=n.get(b[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,Q,i.NEAREST),l===!0&&(Ee.length=0,F.length=0,Ee.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ee.push($),F.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let Zt=n.get(b[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Wt(R){return Math.min(s.maxSamples,R.samples)}function Xt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ue(R,b){let k=R.colorSpace,J=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==qs&&k!==_i&&(Jt.getTransfer(k)===ie?(J!==ln||Q!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function At(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=Gt,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Xt}function qx(i,t){function e(n,s=_i){let r,a=Jt.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===od)return i.RGB;if(n===ln)return i.RGBA;if(n===ld)return i.LUMINANCE;if(n===cd)return i.LUMINANCE_ALPHA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===jc)return i.RED;if(n===th)return i.RED_INTEGER;if(n===hd)return i.RG;if(n===eh)return i.RG_INTEGER;if(n===nh)return i.RGBA_INTEGER;if(n===Ia||n===La||n===Da||n===Ua)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Fl||n===Bl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===kl||n===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===kl)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl||n===Kl||n===Ql||n===jl||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===nc||n===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ud||n===sc||n===rc||n===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Mc=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yx={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:$x,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new j(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new bc,m=e.getContextAttributes(),p=null,v=null,_=[],y=[],P=new tt,E=null,T=new Te;T.viewport=new Yt;let C=new Te;C.viewport=new Yt;let S=[T,C],M=new Mc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=_[Z];return st===void 0&&(st=new xr,_[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=_[Z];return st===void 0&&(st=new xr,_[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=_[Z];return st===void 0&&(st=new xr,_[Z]=st),st.getHandSpace()};function B(Z){let st=y.indexOf(Z.inputSource);if(st===-1)return;let bt=_[st];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<_.length;Z++){let st=y[Z];st!==null&&(y[Z]=null,_[Z].disconnect(st))}I=null,O=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,v=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Rn(f.framebufferWidth,f.framebufferHeight,{format:ln,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,bt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Fs:Cs,bt=m.stencil?Ns:Zi);let It={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Rn(d.textureWidth,d.textureHeight,{format:ln,type:mn,depthTexture:new qa(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Z){for(let st=0;st<Z.removed.length;st++){let bt=Z.removed[st],ht=y.indexOf(bt);ht>=0&&(y[ht]=null,_[ht].disconnect(bt))}for(let st=0;st<Z.added.length;st++){let bt=Z.added[st],ht=y.indexOf(bt);if(ht===-1){for(let Nt=0;Nt<_.length;Nt++)if(Nt>=y.length){y.push(bt),ht=Nt;break}else if(y[Nt]===null){y[Nt]=bt,ht=Nt;break}if(ht===-1)break}let It=_[ht];It&&It.connect(bt)}}let H=new A,Y=new A;function W(Z,st,bt){H.setFromMatrixPosition(st.matrixWorld),Y.setFromMatrixPosition(bt.matrixWorld);let ht=H.distanceTo(Y),It=st.projectionMatrix.elements,Nt=bt.projectionMatrix.elements,Gt=It[14]/(It[10]-1),ve=It[14]/(It[10]+1),$t=(It[9]+1)/It[5],Ee=(It[9]-1)/It[5],F=(It[8]-1)/It[0],dn=(Nt[8]+1)/Nt[0],Wt=Gt*F,Xt=Gt*dn,Ct=ht/(-F+dn),ue=Ct*-F;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ue),Z.translateZ(Ct),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),It[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let At=Gt+Ct,R=ve+Ct,b=Wt-ue,k=Xt+(ht-ue),J=$t*ve/R*At,Q=Ee*ve/R*At;Z.projectionMatrix.makePerspective(b,k,J,Q,At,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,bt=Z.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),M.near=C.near=T.near=st,M.far=C.far=T.far=bt,(I!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,O=M.far),T.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;let ht=Z.parent,It=M.cameras;at(M,ht);for(let Nt=0;Nt<It.length;Nt++)at(It[Nt],ht);It.length===2?W(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),mt(Z,M,ht)};function mt(Z,st,bt){bt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=cc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Et=null;function Vt(Z,st){if(h=st.getViewerPose(c||a),g=st,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ht=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,ht=!0);for(let Nt=0;Nt<bt.length;Nt++){let Gt=bt[Nt],ve=null;if(f!==null)ve=f.getViewport(Gt);else{let Ee=u.getViewSubImage(d,Gt);ve=Ee.viewport,Nt===0&&(t.setRenderTargetTextures(v,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(v))}let $t=S[Nt];$t===void 0&&($t=new Te,$t.layers.enable(Nt),$t.viewport=new Yt,S[Nt]=$t),$t.matrix.fromArray(Gt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Gt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ve.x,ve.y,ve.width,ve.height),Nt===0&&(M.matrix.copy($t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ht===!0&&M.cameras.push($t)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let Nt=u.getDepthInformation(bt[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,s.renderState)}}for(let bt=0;bt<_.length;bt++){let ht=y[bt],It=_[bt];ht!==null&&It!==void 0&&It.update(ht,st,c||a)}Et&&Et(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let re=new gd;re.setAnimationLoop(Vt),this.setAnimationLoop=function(Z){Et=Z},this.dispose=function(){}}},Wi=new qe,Jx=new Lt;function Kx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,md(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Me&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Me&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,Wi.copy(y),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(Wi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Me&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(v,P);let E=t.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),P=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],y=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=y.length;E<T;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,M=C.length;S<M;S++){let I=C[S];if(f(I,E,S,P)===!0){let O=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],z=0;for(let q=0;q<B.length;q++){let H=B[q],Y=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,O+z,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,y,P){let E=v.value,T=_+"_"+y;if(P[T]===void 0)return typeof E=="number"||typeof E=="boolean"?P[T]=E:P[T]=E.clone(),!0;{let C=P[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return P[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(v){let _=v.uniforms,y=0,P=16;for(let T=0,C=_.length;T<C;T++){let S=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,I=S.length;M<I;M++){let O=S[M],B=Array.isArray(O.value)?O.value:[O.value];for(let z=0,q=B.length;z<q;z++){let H=B[z],Y=x(H),W=y%P,at=W%Y.boundary,mt=W+at;y+=at,mt!==0&&P-mt<Y.storage&&(y+=P-mt),O.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=Y.storage}}}let E=y%P;return E>0&&(y+=P-E),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Tr=class{constructor(t={}){let{canvas:e=ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Si,this.toneMappingExposure=1;let y=this,P=!1,E=0,T=0,C=null,S=-1,M=null,I=new Yt,O=new Yt,B=null,z=new et(0),q=0,H=e.width,Y=e.height,W=1,at=null,mt=null,Et=new Yt(0,0,H,Y),Vt=new Yt(0,0,H,Y),re=!1,Z=new Er,st=!1,bt=!1,ht=new Lt,It=new Lt,Nt=new A,Gt=new Yt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Ee(){return C===null?W:1}let F=n;function dn(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yc}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),F===null){let U="webgl2";if(F=dn(U,w),F===null)throw dn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Wt,Xt,Ct,ue,At,R,b,k,J,Q,$,St,ut,gt,Zt,nt,xt,Pt,Dt,vt,qt,zt,le,D;function ct(){Wt=new pg(F),Wt.init(),zt=new qx(F,Wt),Xt=new lg(F,Wt,t,zt),Ct=new Gx(F,Wt),Xt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),ue=new xg(F),At=new Px,R=new Xx(F,Wt,Ct,At,Xt,zt,ue),b=new hg(y),k=new fg(y),J=new wp(F),le=new ag(F,J),Q=new mg(F,J,ue,le),$=new yg(F,Q,J,ue),Dt=new vg(F,Xt,R),nt=new cg(At),St=new Cx(y,b,k,Wt,Xt,le,nt),ut=new Kx(y,At),gt=new Lx,Zt=new Ox(Wt),Pt=new rg(y,b,k,Ct,$,f,l),xt=new Hx(y,$,Xt),D=new Qx(F,ue,Xt,Ct),vt=new og(F,Wt,ue),qt=new gg(F,Wt,ue),ue.programs=St.programs,y.capabilities=Xt,y.extensions=Wt,y.properties=At,y.renderLists=gt,y.shadowMap=xt,y.state=Ct,y.info=ue}ct();let X=new Sc(y,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Wt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Wt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(H,Y,!1))},this.getSize=function(w){return w.set(H,Y)},this.setSize=function(w,U,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,Y=U,e.width=Math.floor(w*W),e.height=Math.floor(U*W),V===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(H*W,Y*W).floor()},this.setDrawingBufferSize=function(w,U,V){H=w,Y=U,W=V,e.width=Math.floor(w*V),e.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Et)},this.setViewport=function(w,U,V,G){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,U,V,G),Ct.viewport(I.copy(Et).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,U,V,G){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,U,V,G),Ct.scissor(O.copy(Vt).multiplyScalar(W).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){Ct.setScissorTest(re=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,U=!0,V=!0){let G=0;if(w){let N=!1;if(C!==null){let it=C.texture.format;N=it===nh||it===eh||it===th}if(N){let it=C.texture.type,ft=it===mn||it===Zi||it===Mr||it===Ns||it===Kc||it===Qc,yt=Pt.getClearColor(),_t=Pt.getClearAlpha(),Ut=yt.r,Bt=yt.g,Mt=yt.b;ft?(g[0]=Ut,g[1]=Bt,g[2]=Mt,g[3]=_t,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Ut,x[1]=Bt,x[2]=Mt,x[3]=_t,F.clearBufferiv(F.COLOR,0,x))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT),V&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),gt.dispose(),Zt.dispose(),At.dispose(),b.dispose(),k.dispose(),$.dispose(),le.dispose(),D.dispose(),St.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ih),X.removeEventListener("sessionend",Lh),Oi.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=ue.autoReset,U=xt.enabled,V=xt.autoUpdate,G=xt.needsUpdate,N=xt.type;ct(),ue.autoReset=w,xt.enabled=U,xt.autoUpdate=V,xt.needsUpdate=G,xt.type=N}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ft(w){let U=w.target;U.removeEventListener("dispose",Ft),we(U)}function we(w){Ge(w),At.remove(w)}function Ge(w){let U=At.get(w).programs;U!==void 0&&(U.forEach(function(V){St.releaseProgram(V)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,G,N,it){U===null&&(U=ve);let ft=N.isMesh&&N.matrixWorld.determinant()<0,yt=pf(w,U,V,G,N);Ct.setMaterial(G,ft);let _t=V.index,Ut=1;if(G.wireframe===!0){if(_t=Q.getWireframeAttribute(V),_t===void 0)return;Ut=2}let Bt=V.drawRange,Mt=V.attributes.position,Kt=Bt.start*Ut,ce=(Bt.start+Bt.count)*Ut;it!==null&&(Kt=Math.max(Kt,it.start*Ut),ce=Math.min(ce,(it.start+it.count)*Ut)),_t!==null?(Kt=Math.max(Kt,0),ce=Math.min(ce,_t.count)):Mt!=null&&(Kt=Math.max(Kt,0),ce=Math.min(ce,Mt.count));let de=ce-Kt;if(de<0||de===1/0)return;le.setup(N,G,yt,V,_t);let tn,jt=vt;if(_t!==null&&(tn=J.get(_t),jt=qt,jt.setIndex(tn)),N.isMesh)G.wireframe===!0?(Ct.setLineWidth(G.wireframeLinewidth*Ee()),jt.setMode(F.LINES)):jt.setMode(F.TRIANGLES);else if(N.isLine){let wt=G.linewidth;wt===void 0&&(wt=1),Ct.setLineWidth(wt*Ee()),N.isLineSegments?jt.setMode(F.LINES):N.isLineLoop?jt.setMode(F.LINE_LOOP):jt.setMode(F.LINE_STRIP)}else N.isPoints?jt.setMode(F.POINTS):N.isSprite&&jt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)jt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let wt=N._multiDrawStarts,$n=N._multiDrawCounts,te=N._multiDrawCount,Sn=_t?J.get(_t).bytesPerElement:1,as=At.get(G).currentProgram.getUniforms();for(let sn=0;sn<te;sn++)as.setValue(F,"_gl_DrawID",sn),jt.render(wt[sn]/Sn,$n[sn])}else if(N.isInstancedMesh)jt.renderInstances(Kt,de,N.count);else if(V.isInstancedBufferGeometry){let wt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,$n=Math.min(V.instanceCount,wt);jt.renderInstances(Kt,de,$n)}else jt.render(Kt,de)};function ee(w,U,V){w.transparent===!0&&w.side===xe&&w.forceSinglePass===!1?(w.side=Me,w.needsUpdate=!0,Kr(w,U,V),w.side=wi,w.needsUpdate=!0,Kr(w,U,V),w.side=xe):Kr(w,U,V)}this.compile=function(w,U,V=null){V===null&&(V=w),p=Zt.get(V),p.init(U),_.push(p),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==V&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let G=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let it=N.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let yt=it[ft];ee(yt,V,N),G.add(yt)}else ee(it,V,N),G.add(it)}),_.pop(),p=null,G},this.compileAsync=function(w,U,V=null){let G=this.compile(w,U,V);return new Promise(N=>{function it(){if(G.forEach(function(ft){At.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){N(w);return}setTimeout(it,10)}Wt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let bn=null;function Yn(w){bn&&bn(w)}function Ih(){Oi.stop()}function Lh(){Oi.start()}let Oi=new gd;Oi.setAnimationLoop(Yn),typeof self!="undefined"&&Oi.setContext(self),this.setAnimationLoop=function(w){bn=w,X.setAnimationLoop(w),w===null?Oi.stop():Oi.start()},X.addEventListener("sessionstart",Ih),X.addEventListener("sessionend",Lh),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,C),p=Zt.get(w,_.length),p.init(U),_.push(p),It.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(It),bt=this.localClippingEnabled,st=nt.init(this.clippingPlanes,bt),m=gt.get(w,v.length),m.init(),v.push(m),X.enabled===!0&&X.isPresenting===!0){let it=y.xr.getDepthSensingMesh();it!==null&&zo(it,U,-1/0,y.sortObjects)}zo(w,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(at,mt),$t=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,$t&&Pt.addToRenderList(m,w),this.info.render.frame++,st===!0&&nt.beginShadows();let V=p.state.shadowsArray;xt.render(V,w,U),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let it=U.cameras;if(N.length>0)for(let ft=0,yt=it.length;ft<yt;ft++){let _t=it[ft];Uh(G,N,w,_t)}$t&&Pt.render(w);for(let ft=0,yt=it.length;ft<yt;ft++){let _t=it[ft];Dh(m,w,_t,_t.viewport)}}else N.length>0&&Uh(G,N,w,U),$t&&Pt.render(w),Dh(m,w,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,U),le.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],st===!0&&nt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function zo(w,U,V,G){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){G&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);let ft=$.update(w),yt=w.material;yt.visible&&m.push(w,ft,yt,V,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let ft=$.update(w),yt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Gt.copy(ft.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(yt)){let _t=ft.groups;for(let Ut=0,Bt=_t.length;Ut<Bt;Ut++){let Mt=_t[Ut],Kt=yt[Mt.materialIndex];Kt&&Kt.visible&&m.push(w,ft,Kt,V,Gt.z,Mt)}}else yt.visible&&m.push(w,ft,yt,V,Gt.z,null)}}let it=w.children;for(let ft=0,yt=it.length;ft<yt;ft++)zo(it[ft],U,V,G)}function Dh(w,U,V,G){let N=w.opaque,it=w.transmissive,ft=w.transparent;p.setupLightsView(V),st===!0&&nt.setGlobalState(y.clippingPlanes,V),G&&Ct.viewport(I.copy(G)),N.length>0&&Jr(N,U,V),it.length>0&&Jr(it,U,V),ft.length>0&&Jr(ft,U,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Uh(w,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Rn(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Di:mn,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let it=p.state.transmissionRenderTarget[G.id],ft=G.viewport||I;it.setSize(ft.z,ft.w);let yt=y.getRenderTarget();y.setRenderTarget(it),y.getClearColor(z),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),$t&&Pt.render(V);let _t=y.toneMapping;y.toneMapping=Si;let Ut=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),st===!0&&nt.setGlobalState(y.clippingPlanes,G),Jr(w,V,G),R.updateMultisampleRenderTarget(it),R.updateRenderTargetMipmap(it),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Mt=0,Kt=U.length;Mt<Kt;Mt++){let ce=U[Mt],de=ce.object,tn=ce.geometry,jt=ce.material,wt=ce.group;if(jt.side===xe&&de.layers.test(G.layers)){let $n=jt.side;jt.side=Me,jt.needsUpdate=!0,Nh(de,V,G,tn,jt,wt),jt.side=$n,jt.needsUpdate=!0,Bt=!0}}Bt===!0&&(R.updateMultisampleRenderTarget(it),R.updateRenderTargetMipmap(it))}y.setRenderTarget(yt),y.setClearColor(z,q),Ut!==void 0&&(G.viewport=Ut),y.toneMapping=_t}function Jr(w,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,it=w.length;N<it;N++){let ft=w[N],yt=ft.object,_t=ft.geometry,Ut=G===null?ft.material:G,Bt=ft.group;yt.layers.test(V.layers)&&Nh(yt,U,V,_t,Ut,Bt)}}function Nh(w,U,V,G,N,it){w.onBeforeRender(y,U,V,G,N,it),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(y,U,V,G,w,it),N.transparent===!0&&N.side===xe&&N.forceSinglePass===!1?(N.side=Me,N.needsUpdate=!0,y.renderBufferDirect(V,U,G,N,w,it),N.side=wi,N.needsUpdate=!0,y.renderBufferDirect(V,U,G,N,w,it),N.side=xe):y.renderBufferDirect(V,U,G,N,w,it),w.onAfterRender(y,U,V,G,N,it)}function Kr(w,U,V){U.isScene!==!0&&(U=ve);let G=At.get(w),N=p.state.lights,it=p.state.shadowsArray,ft=N.state.version,yt=St.getParameters(w,N.state,it,U,V),_t=St.getProgramCacheKey(yt),Ut=G.programs;G.environment=w.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(w.isMeshStandardMaterial?k:b).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",Ft),Ut=new Map,G.programs=Ut);let Bt=Ut.get(_t);if(Bt!==void 0){if(G.currentProgram===Bt&&G.lightsStateVersion===ft)return Bh(w,yt),Bt}else yt.uniforms=St.getUniforms(w),w.onBeforeCompile(yt,y),Bt=St.acquireProgram(yt,_t),Ut.set(_t,Bt),G.uniforms=yt.uniforms;let Mt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=nt.uniform),Bh(w,yt),G.needsLights=gf(w),G.lightsStateVersion=ft,G.needsLights&&(Mt.ambientLightColor.value=N.state.ambient,Mt.lightProbe.value=N.state.probe,Mt.directionalLights.value=N.state.directional,Mt.directionalLightShadows.value=N.state.directionalShadow,Mt.spotLights.value=N.state.spot,Mt.spotLightShadows.value=N.state.spotShadow,Mt.rectAreaLights.value=N.state.rectArea,Mt.ltc_1.value=N.state.rectAreaLTC1,Mt.ltc_2.value=N.state.rectAreaLTC2,Mt.pointLights.value=N.state.point,Mt.pointLightShadows.value=N.state.pointShadow,Mt.hemisphereLights.value=N.state.hemi,Mt.directionalShadowMap.value=N.state.directionalShadowMap,Mt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Mt.spotShadowMap.value=N.state.spotShadowMap,Mt.spotLightMatrix.value=N.state.spotLightMatrix,Mt.spotLightMap.value=N.state.spotLightMap,Mt.pointShadowMap.value=N.state.pointShadowMap,Mt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Bt,G.uniformsList=null,Bt}function Fh(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Is.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Bh(w,U){let V=At.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function pf(w,U,V,G,N){U.isScene!==!0&&(U=ve),R.resetTextureUnits();let it=U.fog,ft=G.isMeshStandardMaterial?U.environment:null,yt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:qs,_t=(G.isMeshStandardMaterial?k:b).get(G.envMap||ft),Ut=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Bt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Mt=!!V.morphAttributes.position,Kt=!!V.morphAttributes.normal,ce=!!V.morphAttributes.color,de=Si;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(de=y.toneMapping);let tn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,jt=tn!==void 0?tn.length:0,wt=At.get(G),$n=p.state.lights;if(st===!0&&(bt===!0||w!==M)){let fn=w===M&&G.id===S;nt.setState(G,w,fn)}let te=!1;G.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==$n.state.version||wt.outputColorSpace!==yt||N.isBatchedMesh&&wt.batching===!1||!N.isBatchedMesh&&wt.batching===!0||N.isBatchedMesh&&wt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&wt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&wt.instancing===!1||!N.isInstancedMesh&&wt.instancing===!0||N.isSkinnedMesh&&wt.skinning===!1||!N.isSkinnedMesh&&wt.skinning===!0||N.isInstancedMesh&&wt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&wt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&wt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&wt.instancingMorph===!1&&N.morphTexture!==null||wt.envMap!==_t||G.fog===!0&&wt.fog!==it||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==nt.numPlanes||wt.numIntersection!==nt.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==Bt||wt.morphTargets!==Mt||wt.morphNormals!==Kt||wt.morphColors!==ce||wt.toneMapping!==de||wt.morphTargetsCount!==jt)&&(te=!0):(te=!0,wt.__version=G.version);let Sn=wt.currentProgram;te===!0&&(Sn=Kr(G,U,N));let as=!1,sn=!1,nr=!1,fe=Sn.getUniforms(),Un=wt.uniforms;if(Ct.useProgram(Sn.program)&&(as=!0,sn=!0,nr=!0),G.id!==S&&(S=G.id,sn=!0),as||M!==w){Ct.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),rp(ht),ap(ht),fe.setValue(F,"projectionMatrix",ht)):fe.setValue(F,"projectionMatrix",w.projectionMatrix),fe.setValue(F,"viewMatrix",w.matrixWorldInverse);let di=fe.map.cameraPosition;di!==void 0&&di.setValue(F,Nt.setFromMatrixPosition(w.matrixWorld)),Xt.logarithmicDepthBuffer&&fe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&fe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,sn=!0,nr=!0)}if(N.isSkinnedMesh){fe.setOptional(F,N,"bindMatrix"),fe.setOptional(F,N,"bindMatrixInverse");let fn=N.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),fe.setValue(F,"boneTexture",fn.boneTexture,R))}N.isBatchedMesh&&(fe.setOptional(F,N,"batchingTexture"),fe.setValue(F,"batchingTexture",N._matricesTexture,R),fe.setOptional(F,N,"batchingIdTexture"),fe.setValue(F,"batchingIdTexture",N._indirectTexture,R),fe.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&fe.setValue(F,"batchingColorTexture",N._colorsTexture,R));let ir=V.morphAttributes;if((ir.position!==void 0||ir.normal!==void 0||ir.color!==void 0)&&Dt.update(N,V,Sn),(sn||wt.receiveShadow!==N.receiveShadow)&&(wt.receiveShadow=N.receiveShadow,fe.setValue(F,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Un.envMap.value=_t,Un.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Un.envMapIntensity.value=U.environmentIntensity),sn&&(fe.setValue(F,"toneMappingExposure",y.toneMappingExposure),wt.needsLights&&mf(Un,nr),it&&G.fog===!0&&ut.refreshFogUniforms(Un,it),ut.refreshMaterialUniforms(Un,G,W,Y,p.state.transmissionRenderTarget[w.id]),Is.upload(F,Fh(wt),Un,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Is.upload(F,Fh(wt),Un,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&fe.setValue(F,"center",N.center),fe.setValue(F,"modelViewMatrix",N.modelViewMatrix),fe.setValue(F,"normalMatrix",N.normalMatrix),fe.setValue(F,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let fn=G.uniformsGroups;for(let di=0,fi=fn.length;di<fi;di++){let Oh=fn[di];D.update(Oh,Sn),D.bind(Oh,Sn)}}return Sn}function mf(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function gf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,U,V){At.get(w.texture).__webglTexture=U,At.get(w.depthTexture).__webglTexture=V;let G=At.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let V=At.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,V=0){C=w,E=U,T=V;let G=!0,N=null,it=!1,ft=!1;if(w){let _t=At.get(w);if(_t.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),G=!1;else if(_t.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(_t.__hasExternalTextures)R.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Mt=w.depthTexture;if(_t.__boundDepthTexture!==Mt){if(Mt!==null&&At.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);let Bt=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?N=Bt[U][V]:N=Bt[U],it=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?N=At.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?N=Bt[V]:N=Bt,I.copy(w.viewport),O.copy(w.scissor),B=w.scissorTest}else I.copy(Et).multiplyScalar(W).floor(),O.copy(Vt).multiplyScalar(W).floor(),B=re;if(Ct.bindFramebuffer(F.FRAMEBUFFER,N)&&G&&Ct.drawBuffers(w,N),Ct.viewport(I),Ct.scissor(O),Ct.setScissorTest(B),it){let _t=At.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,V)}else if(ft){let _t=At.get(w.texture),Ut=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.__webglTexture,V||0,Ut)}S=-1},this.readRenderTargetPixels=function(w,U,V,G,N,it,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(yt=yt[ft]),yt){Ct.bindFramebuffer(F.FRAMEBUFFER,yt);try{let _t=w.texture,Ut=_t.format,Bt=_t.type;if(!Xt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-G&&V>=0&&V<=w.height-N&&F.readPixels(U,V,G,N,zt.convert(Ut),zt.convert(Bt),it)}finally{let _t=C!==null?At.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,G,N,it,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(yt=yt[ft]),yt){let _t=w.texture,Ut=_t.format,Bt=_t.type;if(!Xt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-G&&V>=0&&V<=w.height-N){Ct.bindFramebuffer(F.FRAMEBUFFER,yt);let Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,it.byteLength,F.STREAM_READ),F.readPixels(U,V,G,N,zt.convert(Ut),zt.convert(Bt),0);let Kt=C!==null?At.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Kt);let ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await sp(F,ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,it),F.deleteBuffer(Mt),F.deleteSync(ce),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,V=0){w.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let G=Math.pow(2,-V),N=Math.floor(w.image.width*G),it=Math.floor(w.image.height*G),ft=U!==null?U.x:0,yt=U!==null?U.y:0;R.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,ft,yt,N,it),Ct.unbindTexture()},this.copyTextureToTexture=function(w,U,V=null,G=null,N=0){w.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let it,ft,yt,_t,Ut,Bt,Mt,Kt,ce,de=w.isCompressedTexture?w.mipmaps[N]:w.image;V!==null?(it=V.max.x-V.min.x,ft=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,_t=V.min.x,Ut=V.min.y,Bt=V.isBox3?V.min.z:0):(it=de.width,ft=de.height,yt=de.depth||1,_t=0,Ut=0,Bt=0),G!==null?(Mt=G.x,Kt=G.y,ce=G.z):(Mt=0,Kt=0,ce=0);let tn=zt.convert(U.format),jt=zt.convert(U.type),wt;U.isData3DTexture?(R.setTexture3D(U,0),wt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),wt=F.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),wt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let $n=F.getParameter(F.UNPACK_ROW_LENGTH),te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Sn=F.getParameter(F.UNPACK_SKIP_PIXELS),as=F.getParameter(F.UNPACK_SKIP_ROWS),sn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,de.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,_t),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Bt);let nr=w.isDataArrayTexture||w.isData3DTexture,fe=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Un=At.get(w),ir=At.get(U),fn=At.get(Un.__renderTarget),di=At.get(ir.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,fn.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let fi=0;fi<yt;fi++)nr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(w).__webglTexture,N,Bt+fi),w.isDepthTexture?(fe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(U).__webglTexture,N,ce+fi),F.blitFramebuffer(_t,Ut,it,ft,Mt,Kt,it,ft,F.DEPTH_BUFFER_BIT,F.NEAREST)):fe?F.copyTexSubImage3D(wt,N,Mt,Kt,ce+fi,_t,Ut,it,ft):F.copyTexSubImage2D(wt,N,Mt,Kt,ce+fi,_t,Ut,it,ft);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fe?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(wt,N,Mt,Kt,ce,it,ft,yt,tn,jt,de.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,N,Mt,Kt,ce,it,ft,yt,tn,de.data):F.texSubImage3D(wt,N,Mt,Kt,ce,it,ft,yt,tn,jt,de):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Mt,Kt,it,ft,tn,jt,de.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Mt,Kt,de.width,de.height,tn,de.data):F.texSubImage2D(F.TEXTURE_2D,N,Mt,Kt,it,ft,tn,jt,de);F.pixelStorei(F.UNPACK_ROW_LENGTH,$n),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Sn),F.pixelStorei(F.UNPACK_SKIP_ROWS,as),F.pixelStorei(F.UNPACK_SKIP_IMAGES,sn),N===0&&U.generateMipmaps&&F.generateMipmap(wt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,U,V=null,G=null,N=0){return w.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,V,G,N)},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,Ct.reset(),le.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var Ya=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new et(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pn=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},zs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lc,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ze=new A,Ci=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ks=class extends Cn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ms,lr=new A,bs=new A,Ss=new A,ws=new tt,cr=new tt,Md=new Lt,ya=new A,hr=new A,_a=new A,Bu=new tt,gl=new tt,Ou=new tt,Ar=class extends ze{constructor(t=new ks){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new Ht;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zs(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Ci(n,3,0,!1)),Ms.setAttribute("uv",new Ci(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),Md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ss.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ma(ya.set(-.5,-.5,0),Ss,a,bs,s,r),Ma(hr.set(.5,-.5,0),Ss,a,bs,s,r),Ma(_a.set(.5,.5,0),Ss,a,bs,s,r),Bu.set(0,0),gl.set(1,0),Ou.set(1,1);let o=t.ray.intersectTriangle(ya,hr,_a,!1,lr);if(o===null&&(Ma(hr.set(-.5,.5,0),Ss,a,bs,s,r),gl.set(0,1),o=t.ray.intersectTriangle(ya,_a,hr,!1,lr),o===null))return;let l=t.ray.origin.distanceTo(lr);l<t.near||l>t.far||e.push({distance:l,point:lr.clone(),uv:Mi.getInterpolation(lr,ya,hr,_a,Bu,gl,Ou,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ma(i,t,e,n,s,r){ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cr.x=r*ws.x-s*ws.y,cr.y=s*ws.x+r*ws.y):cr.copy(ws),i.copy(t),i.x+=cr.x,i.y+=cr.y,i.applyMatrix4(Md)}var Rr=class extends Qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ke,h=Ke,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Qt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new Lt,zu=new Lt,ba=[],ku=new ri,jx=new Lt,ur=new j,dr=new ai,In=class extends j{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),ku.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),dr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),t.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),zu.multiplyMatrices(n,Es),ur.matrixWorld=zu,ur.raycast(t,ba);for(let a=0,o=ba.length;a<o;a++){let l=ba[a];l.instanceId=r,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,jc,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pr=class extends Cn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new A,Za=new A,Hu=new Lt,fr=new Bs,Sa=new ai,xl=new A,Vu=new A,Ja=class extends ze{constructor(t=new Ht,e=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$a.fromBufferAttribute(e,s-1),Za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$a.distanceTo(Za);t.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Hu.copy(s).invert(),fr.copy(t.ray).applyMatrix4(Hu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),_=wa(this,t,fr,l,p,v);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=wa(this,t,fr,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=wa(this,t,fr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=wa(this,t,fr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wa(i,t,e,n,s,r){let a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),Za.fromBufferAttribute(a,r),e.distanceSqToSegment($a,Za,xl,Vu)>n)return;xl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xl);if(!(l<t.near||l>t.far))return{distance:l,point:Vu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var On=class extends Cn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gu=new Lt,wc=new Bs,Ea=new ai,Ta=new A,oi=class extends ze{constructor(t=new Ht,e=new On){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;Gu.copy(s).invert(),wc.copy(t.ray).applyMatrix4(Gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Ta.fromBufferAttribute(u,m),Wu(Ta,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Ta.fromBufferAttribute(u,g),Wu(Ta,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wu(i,t,e,n,s,r,a){let o=wc.distanceSqToPoint(i);if(o<e){let l=new A;wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ir=class extends Qe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ke,this.minFilter=Ke,this.generateMipmaps=!1,this.needsUpdate=!0}};var $e=class extends Qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new A,s=[],r=[],a=[],o=new A,l=new Lt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Be(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Be(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lr=class extends gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ec=class extends Lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Aa=new A,vl=new rh,yl=new rh,_l=new rh,Tc=class extends gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Aa.subVectors(s[0],s[1]).add(s[0]),c=Aa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),vl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),yl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),_l.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_l.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(vl.calc(l),yl.calc(l),_l.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function tv(i,t){let e=1-i;return e*e*t}function ev(i,t){return 2*(1-i)*i*t}function nv(i,t){return i*i*t}function vr(i,t,e,n){return tv(i,t)+ev(i,e)+nv(i,n)}function iv(i,t){let e=1-i;return e*e*e*t}function sv(i,t){let e=1-i;return 3*e*e*i*t}function rv(i,t){return 3*(1-i)*i*i*t}function av(i,t){return i*i*i*t}function yr(i,t,e,n,s){return iv(i,t)+sv(i,e)+rv(i,n)+av(i,s)}var Ka=class extends gn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dr=class extends gn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends gn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends gn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends gn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends gn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y),vr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Xu(o,l.x,c.x,h.x,u.x),Xu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},Rc=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:Tc,CubicBezierCurve:Ka,CubicBezierCurve3:Dr,EllipseCurve:Lr,LineCurve:Qa,LineCurve3:Ac,QuadraticBezierCurve:ja,QuadraticBezierCurve3:to,SplineCurve:eo}),Cc=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rc[s.type]().fromJSON(s))}return this}},Ur=class extends Cc{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qa(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ja(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ka(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Lr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pc=class i extends Ht{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Be(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new A,d=new tt,f=new A,g=new A,x=new A,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let _=n+v*h*s,y=Math.sin(_),P=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*P,a.push(u.x,u.y,u.z),d.x=v/e,d.y=E/(t.length-1),o.push(d.x,d.y);let T=l[3*E+0]*y,C=l[3*E+1],S=l[3*E+0]*P;c.push(T,C,S)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,P=y,E=y+t.length,T=y+t.length+1,C=y+1;r.push(P,E,C),r.push(T,C,E)}this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2)),this.setAttribute("normal",new Rt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},no=class i extends Pc{constructor(t=1,e=1,n=4,s=8){let r=new Ur;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},io=class i extends Ht{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new A,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(o,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ce=class i extends Ht{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function v(){let y=new A,P=new A,E=0,T=(e-t)/n;for(let C=0;C<=r;C++){let S=[],M=C/r,I=M*(e-t)+t;for(let O=0;O<=s;O++){let B=O/s,z=B*l+o,q=Math.sin(z),H=Math.cos(z);P.x=I*q,P.y=-M*n+m,P.z=I*H,u.push(P.x,P.y,P.z),y.set(q,T,H).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-M),S.push(g++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let M=x[S][C],I=x[S+1][C],O=x[S+1][C+1],B=x[S][C+1];(t>0||S!==0)&&(h.push(M,I,B),E+=3),(e>0||S!==r-1)&&(h.push(I,O,B),E+=3)}c.addGroup(p,E,0),p+=E}function _(y){let P=g,E=new tt,T=new A,C=0,S=y===!0?t:e,M=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let I=g;for(let O=0;O<=s;O++){let z=O/s*l+o,q=Math.cos(z),H=Math.sin(z);T.x=S*H,T.y=m*M,T.z=S*q,u.push(T.x,T.y,T.z),d.push(0,M,0),E.x=q*.5+.5,E.y=H*.5*M+.5,f.push(E.x,E.y),g++}for(let O=0;O<s;O++){let B=P+O,z=I+O;y===!0?h.push(z,z+1,B):h.push(z+1,z,B),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pi=class i extends Ce{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ic=class i extends Ht{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new A,y=new A,P=new A;for(let E=0;E<e.length;E+=3)f(e[E+0],_),f(e[E+1],y),f(e[E+2],P),l(_,y,P,v)}function l(v,_,y,P){let E=P+1,T=[];for(let C=0;C<=E;C++){T[C]=[];let S=v.clone().lerp(y,C/E),M=_.clone().lerp(y,C/E),I=E-C;for(let O=0;O<=I;O++)O===0&&C===E?T[C][O]=S:T[C][O]=S.clone().lerp(M,O/I)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){let M=Math.floor(S/2);S%2===0?(d(T[C][M+1]),d(T[C+1][M]),d(T[C][M])):(d(T[C][M+1]),d(T[C+1][M+1]),d(T[C+1][M]))}}function c(v){let _=new A;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new A;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=m(v)/2/Math.PI+.5,P=p(v)/Math.PI+.5;a.push(y,1-P)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],P=a[v+4],E=Math.max(_,y,P),T=Math.min(_,y,P);E>.9&&T<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let v=new A,_=new A,y=new A,P=new A,E=new tt,T=new tt,C=new tt;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),E.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),P.copy(v).add(_).add(y).divideScalar(3);let I=m(P);x(E,M+0,v,I),x(T,M+2,_,I),x(C,M+4,y,I)}}function x(v,_,y,P){P<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Hs=class i extends Ic{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ji=class extends Ur{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ur().fromJSON(s))}return this}},ov={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=bd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=dv(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Nr(r,a,e,o,l,f,0),a}};function bd(i,t,e,n,s){let r,a;if(s===Sv(i,t,e,n)>0)for(r=t;r<e;r+=n)a=qu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=qu(r,i[r],i[r+1],a);return a&&go(a,a.next)&&(Br(a),a=a.next),a}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(go(e,e.next)||_e(e.prev,e,e.next)===0)){if(Br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&xv(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?cv(i,n,s,r):lv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Br(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=hv(Ki(i),t,e),Nr(i,t,e,n,s,r,2)):a===2&&uv(i,t,e,n,s,r):Nr(Ki(i),t,e,n,s,r,1);break}}}function lv(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&As(s,o,r,l,a,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(_e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Lc(f,g,t,e,n),v=Lc(x,m,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&As(o,h,l,u,c,d,_.x,_.y)&&_e(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&As(o,h,l,u,c,d,y.x,y.y)&&_e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&As(o,h,l,u,c,d,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&As(o,h,l,u,c,d,y.x,y.y)&&_e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!go(s,r)&&Sd(s,n,n.next,r)&&Fr(s,r)&&Fr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Br(n),Br(n.next),n=i=r),n=n.next}while(n!==i);return Ki(n)}function uv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_v(a,o)){let l=wd(a,o);a=Ki(a,a.next),l=Ki(l,l.next),Nr(a,t,e,n,s,r,0),Nr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dv(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=bd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(yv(c));for(s.sort(fv),r=0;r<s.length;r++)e=pv(s[r],e);return e}function fv(i,t){return i.x-t.x}function pv(i,t){let e=mv(i,t);if(!e)return t;let n=wd(e,i);return Ki(n,n.next),Ki(e,e.next)}function mv(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&As(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Fr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&gv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function gv(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function xv(i,t,e,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vv(s)}function vv(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function As(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function _v(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Mv(i,t)&&(Fr(i,t)&&Fr(t,i)&&bv(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||go(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function go(i,t){return i.x===t.x&&i.y===t.y}function Sd(i,t,e,n){let s=Ca(_e(i,t,e)),r=Ca(_e(i,t,n)),a=Ca(_e(e,n,i)),o=Ca(_e(e,n,t));return!!(s!==r&&a!==o||s===0&&Ra(i,e,t)||r===0&&Ra(i,n,t)||a===0&&Ra(e,i,n)||o===0&&Ra(e,t,n))}function Ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ca(i){return i>0?1:i<0?-1:0}function Mv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function bv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wd(i,t){let e=new Dc(i.i,i.x,i.y),n=new Dc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qu(i,t,e,n){let s=new Dc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _r=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yu(t),$u(n,t);let a=t.length;e.forEach(Yu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,$u(n,e[l]);let o=ov.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var so=class i extends Ht{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new A,g=new tt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,_=v,y=v+n+1,P=v+n+2,E=v+1;o.push(_,y,E),o.push(y,P,E)}}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vs=class i extends Ht{constructor(t=new Ji([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;_r.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];_r.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=_r.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],_=v[0]+u,y=v[1]+u,P=v[2]+u;n.push(_,y,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return wv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function wv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var cn=class i extends Ht{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,d=new A,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],y=h[p][v],P=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(_,y,E),(p!==n-1||l<Math.PI)&&f.push(y,P,E)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ro=class i extends Ht{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;a.push(x,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ao=class i extends Ht{constructor(t=new to(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new tt,h=new A,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),v(),p()}function m(_){h=t.getPointAt(_/e,h);let y=a.normals[_],P=a.binormals[_];for(let E=0;E<=s;E++){let T=E/s*Math.PI*2,C=Math.sin(T),S=-Math.cos(T);l.x=S*y.x+C*P.x,l.y=S*y.y+C*P.y,l.z=S*y.z+C*P.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let P=(s+1)*(_-1)+(y-1),E=(s+1)*_+(y-1),T=(s+1)*_+y,C=(s+1)*(_-1)+y;g.push(P,E,C),g.push(E,T,C)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Gs=class extends ke{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Tt=class extends Cn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qi=class extends Tt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ii=class extends Cn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Pa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ev(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uc=class extends Ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,o=2*e-n;break;case Wh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,l=2*n-e;break;case Wh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+v*a[c+P]+_*a[l+P]+y*a[u+P];return r}},Nc=class extends Ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Fc=class extends Ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case oc:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ev(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=oc;var ji=class extends Ln{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Fa;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Ln{};Bc.prototype.ValueTypeName="color";var Oc=class extends Ln{};Oc.prototype.ValueTypeName="number";var zc=class extends Ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)be.slerpFlat(r,0,a,c-o,a,c,l);return r}},oo=class extends Ln{InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Ln{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fa;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Ln{};kc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Tv=new Hc,Vc=class{constructor(t){this.manager=t!==void 0?t:Tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Li=class extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ml=new Lt,Zu=new A,Ju=new A,lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zu),Ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ju),e.updateMatrixWorld(),Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ku=new Lt,pr=new A,bl=new A,Gc=class extends lo{constructor(){super(new Te(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(pr),bl.copy(n.position),bl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(bl),n.updateMatrixWorld(),s.makeTranslation(-pr.x,-pr.y,-pr.z),Ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku)}},Xs=class extends Or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wc=class extends lo{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zn=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ah="\\[\\]\\.:\\/",Av=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",Rv="[^"+ah.replace("\\.","")+"]",Cv=/((?:WC+[\/:])*)/.source.replace("WC",oh),Pv=/(WCOD+)?/.source.replace("WCOD",Rv),Iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Dv=new RegExp("^"+Cv+Pv+Iv+Lv+"$"),Uv=["material","materials","bones","map"],Xc=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Av,"")}static parseTrackName(t){let e=Dv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Xc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);var Qu=new Lt,co=class{constructor(t,e,n=0,s=1/0){this.ray=new Bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qu),this}intersectObject(t,e=!0,n=[]){return qc(t,this,n,e),n.sort(ju),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qc(t[s],this,n,e);return n.sort(ju),n}};function ju(i,t){return i.distance-t.distance}function qc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)qc(r[a],t,e,!0)}}var td=new tt,ho=class{constructor(t=new tt(1/0,1/0),e=new tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=td.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,td).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yc);function xn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ht,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ed(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=Ed(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ed(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Qt(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var kr=class i extends j{constructor(){let t=i.SkyShader,e=new ke({name:t.name,uniforms:zr.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Me,depthWrite:!1});super(new ae(1,1,1),e),this.isSky=!0}};kr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new A},up:{value:new A(0,1,0)}},vertexShader:`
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

		}`};var Hr=class i extends j{constructor(){super(i.Geometry,new Ye({opacity:0,transparent:!0})),this.isLensflare=!0,this.type="Lensflare",this.frustumCulled=!1,this.renderOrder=1/0;let t=new A,e=new A,n=new Ir(16,16),s=new Ir(16,16),r=mn,a=i.Geometry,o=new Gs({uniforms:{scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

				}`,depthTest:!0,depthWrite:!1,transparent:!1}),l=new Gs({uniforms:{map:{value:n},scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

				}`,depthTest:!1,depthWrite:!1,transparent:!1}),c=new j(a,o),h=[],u=kn.Shader,d=new Gs({name:u.name,uniforms:{map:{value:null},occlusionMap:{value:s},color:{value:new et(16777215)},scale:{value:new tt},screenPosition:{value:new A}},vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Ei,transparent:!0,depthWrite:!1}),f=new j(a,d);this.addElement=function(v){h.push(v)};let g=new tt,x=new tt,m=new ho,p=new Yt;this.onBeforeRender=function(v,_,y){v.getCurrentViewport(p);let P=v.getRenderTarget(),E=P!==null?P.texture.type:mn;r!==E&&(n.dispose(),s.dispose(),n.type=s.type=E,r=E);let T=p.w/p.z,C=p.z/2,S=p.w/2,M=16/p.w;if(g.set(M*T,M),m.min.set(p.x,p.y),m.max.set(p.x+(p.z-16),p.y+(p.w-16)),e.setFromMatrixPosition(this.matrixWorld),e.applyMatrix4(y.matrixWorldInverse),!(e.z>0)&&(t.copy(e).applyMatrix4(y.projectionMatrix),x.x=p.x+t.x*C+C-8,x.y=p.y+t.y*S+S-8,m.containsPoint(x))){v.copyFramebufferToTexture(n,x);let I=o.uniforms;I.scale.value=g,I.screenPosition.value=t,v.renderBufferDirect(y,null,a,o,c,null),v.copyFramebufferToTexture(s,x),I=l.uniforms,I.scale.value=g,I.screenPosition.value=t,v.renderBufferDirect(y,null,a,l,c,null);let O=-t.x*2,B=-t.y*2;for(let z=0,q=h.length;z<q;z++){let H=h[z],Y=d.uniforms;Y.color.value.copy(H.color),Y.map.value=H.texture,Y.screenPosition.value.x=t.x+O*H.distance,Y.screenPosition.value.y=t.y+B*H.distance,M=H.size/p.w;let W=p.w/p.z;Y.scale.value.set(M*W,M),d.uniformsNeedUpdate=!0,v.renderBufferDirect(y,null,a,d,f,null)}}},this.dispose=function(){o.dispose(),l.dispose(),d.dispose(),n.dispose(),s.dispose();for(let v=0,_=h.length;v<_;v++)h[v].texture.dispose()}}},kn=class{constructor(t,e=1,n=0,s=new et(16777215)){this.texture=t,this.size=e,this.distance=n,this.color=s}};kn.Shader={name:"LensflareElementShader",uniforms:{map:{value:null},occlusionMap:{value:null},color:{value:null},scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

		}`};Hr.Geometry=function(){let i=new Ht,t=new Float32Array([-1,-1,0,0,0,1,-1,0,1,0,1,1,0,1,1,-1,1,0,0,1]),e=new zs(t,5);return i.setIndex([0,1,2,0,2,3]),i.setAttribute("position",new Ci(e,3,0,!1)),i.setAttribute("uv",new Ci(e,2,3,!1)),i}();function xo(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function es(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Ad(i=256,t=1,e=5,n=4){let s=xo(t),r=es(i,i),a=r.getContext("2d"),o=a.createImageData(i,i),l=new Float32Array(i*i),c=1,h=0;for(let u=0;u<e;u++){let d=n<<u,f=new Float32Array(d*d);for(let g=0;g<f.length;g++)f[g]=s();for(let g=0;g<i;g++){let x=g/i*d,m=Math.floor(x),p=x-m,v=p*p*(3-2*p);for(let _=0;_<i;_++){let y=_/i*d,P=Math.floor(y),E=y-P,T=E*E*(3-2*E),C=f[m%d*d+P%d],S=f[m%d*d+(P+1)%d],M=f[(m+1)%d*d+P%d],I=f[(m+1)%d*d+(P+1)%d];l[g*i+_]+=c*(C+(S-C)*T+(M-C)*v+(C-S-M+I)*T*v)}}h+=c,c*=.5}for(let u=0;u<l.length;u++){let d=Math.round(l[u]/h*255);o.data[u*4]=o.data[u*4+1]=o.data[u*4+2]=d,o.data[u*4+3]=255}return a.putImageData(o,0,0),r}function lh(i,t=2,e=!0){let n=i.width,s=i.height,r=i.getContext("2d").getImageData(0,0,n,s).data,a=es(n,s),o=a.getContext("2d"),l=o.createImageData(n,s),c=(u,d)=>(e?(u=(u+n)%n,d=(d+s)%s):(u=Math.min(n-1,Math.max(0,u)),d=Math.min(s-1,Math.max(0,d))),r[(d*n+u)*4]/255);for(let u=0;u<s;u++)for(let d=0;d<n;d++){let f=(c(d+1,u)-c(d-1,u))*t,g=(c(d,u+1)-c(d,u-1))*t,x=Math.hypot(f,g,1),m=(u*n+d)*4;l.data[m]=(-f/x*.5+.5)*255,l.data[m+1]=(g/x*.5+.5)*255,l.data[m+2]=(1/x*.5+.5)*255,l.data[m+3]=255}o.putImageData(l,0,0);let h=new $e(a);return h.wrapS=h.wrapT=e?Ti:ei,h}function Rd(i=7){let e=Ad(512,i,6,8),n=e.getContext("2d"),s=xo(i+3);for(let c=0;c<5e3;c++){let h=s()*512,u=s()*512,d=2+s()*6,f=Math.round(90+s()*165);n.strokeStyle=`rgba(${f},${f},${f},0.35)`,n.lineWidth=1,n.beginPath(),n.moveTo(h,u),n.lineTo(h+(s()-.5)*2,u-d),n.stroke()}for(let c=0;c<260;c++){let h=s()*512,u=s()*512,d=1+s()*3,f=Math.round(60+s()*150);n.fillStyle=`rgba(${f},${f},${f},0.6)`,n.beginPath(),n.ellipse(h,u,d,d*.7,s()*3,0,Math.PI*2),n.fill()}let r=es(512,512);r.getContext("2d").drawImage(e,0,0);let a=n.getImageData(0,0,512,512);for(let c=0;c<a.data.length;c+=4){let h=150+a.data[c]*.42;a.data[c]=a.data[c+1]=a.data[c+2]=h}n.putImageData(a,0,0);let o=new $e(e);o.colorSpace=ye,o.wrapS=o.wrapT=Ti,o.anisotropy=8;let l=lh(r,3.5);return{map:o,normal:l}}function Td(i,t,e,n,s,r,a,o){let c=e,h=n;for(let u=0;u<10;u++){let d=(u+1)/10,f=e+r*s*d,g=n+a*s*d*d;i.strokeStyle="rgba(60,45,30,0.9)",i.lineWidth=Math.max(.6,2.4*(1-d)),i.beginPath(),i.moveTo(c,h),i.lineTo(f,g),i.stroke();let x=7;for(let m=0;m<x;m++){let p=o[Math.floor(t()*o.length)];i.strokeStyle=p,i.lineWidth=1.1;let v=(t()-.5)*2.6+(a>0?.6:0),_=4+t()*9*(1-d*.4),y=c+(f-c)*t(),P=h+(g-h)*t();i.beginPath(),i.moveTo(y,P),i.lineTo(y+Math.cos(v)*_*r,P+Math.sin(v)*_),i.stroke()}c=f,h=g}}function Cd(i=3,t=!1){let s=es(256,512),r=s.getContext("2d"),a=xo(i);r.fillStyle="#4a3624",r.fillRect(256/2-5,512*.1,10,512*.9);let o=t?["#16261c","#1f3324","#2a4030","#dfe8ee","#f2f6f8"]:["#0f2214","#152b19","#1b3420","#243f27","#2f4b2e","#121f12"],l=30;for(let h=0;h<l;h++){let u=h/l,d=512*(.92-u*.86),f=256*.48*Math.pow(1-u,.9)*(.75+a()*.35)+6;for(let g of[-1,1])Td(r,a,256/2,d+(a()-.5)*6,f,g,.25+a()*.2,o);a()<.6&&Td(r,a,256/2+(a()-.5)*10,d,f*.4,a()<.5?-1:1,.6,o)}r.strokeStyle=o[2],r.lineWidth=2,r.beginPath(),r.moveTo(256/2,512*.06),r.lineTo(256/2,512*.14),r.stroke();let c=new $e(s);return c.colorSpace=ye,c.anisotropy=4,c}function Pd(i=5){let n=es(512,512),s=n.getContext("2d"),r=xo(i);s.strokeStyle="#4a3828",s.lineCap="round";let a=(c,h,u,d,f,g)=>{let x=c+Math.cos(u)*d,m=h+Math.sin(u)*d;s.lineWidth=f,s.beginPath(),s.moveTo(c,h),s.lineTo(x,m),s.stroke(),g>0&&(a(x,m,u-.35-r()*.3,d*.72,f*.65,g-1),a(x,m,u+.35+r()*.3,d*.72,f*.65,g-1))};a(512/2,512,-Math.PI/2,512*.3,18,4);let o=[];for(let c=0;c<9;c++){let h=r()*Math.PI*2,u=Math.sqrt(r())*.6;o.push([512/2+Math.cos(h)*u*512*.32,512*.38+Math.sin(h)*u*512*.26,512*(.12+r()*.1)])}o.sort((c,h)=>h[1]-c[1]);for(let[c,h,u]of o)for(let d=0;d<1500;d++){let f=r()*Math.PI*2,g=Math.pow(r(),.6),x=c+Math.cos(f)*g*u*1.15,m=h+Math.sin(f)*g*u*.9,p=-Math.cos(f)*.4-Math.sin(f)*.6,v=.35+.65*Math.max(0,p)*g+(r()-.5)*.25,_=Math.max(.07,Math.min(.48,.1+v*.36));s.fillStyle=`hsl(${78+r()*30}, ${28+r()*22}%, ${_*100}%)`,s.beginPath(),s.ellipse(x,m,1.4+r()*2.4,.9+r()*1.4,r()*3,0,Math.PI*2),s.fill()}let l=new $e(n);return l.colorSpace=ye,l.anisotropy=4,l}function ch(i,t,e=3,n=1){let s=[],r=[],a=[],o=[];for(let c=0;c<e;c++){let h=c/e*Math.PI,u=Math.cos(h),d=Math.sin(h),f=s.length/3,g=4;for(let x=0;x<=g;x++){let m=x/g,p=1+(n-1)*Math.pow(m,1.15);for(let v=0;v<=1;v++){let _=(v*2-1)*p,y=_*i/2*u,P=_*i/2*d,E=m*t;s.push(y,E,P),r.push(.5+_*.5,m);let T=new A(y,(m-.35)*i*.6,P).normalize();a.push(T.x,T.y,T.z)}}for(let x=0;x<g;x++){let m=f+x*2;o.push(m,m+1,m+2,m+1,m+3,m+2)}}let l=new Ht;return l.setAttribute("position",new Rt(s,3)),l.setAttribute("uv",new Rt(r,2)),l.setAttribute("normal",new Rt(a,3)),l.setIndex(o),l}function vo(i){let e=es(128,128),n=e.getContext("2d"),s=n.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i==="core"?(s.addColorStop(0,"rgba(255,255,245,1)"),s.addColorStop(.15,"rgba(255,240,200,0.8)"),s.addColorStop(.5,"rgba(255,200,140,0.12)"),s.addColorStop(1,"rgba(255,180,120,0)")):i==="ring"?(s.addColorStop(0,"rgba(120,200,255,0)"),s.addColorStop(.7,"rgba(140,210,255,0.0)"),s.addColorStop(.85,"rgba(160,220,255,0.35)"),s.addColorStop(1,"rgba(160,220,255,0)")):(s.addColorStop(0,"rgba(255,230,190,0.35)"),s.addColorStop(.6,"rgba(255,200,160,0.15)"),s.addColorStop(1,"rgba(255,200,160,0)")),n.fillStyle=s,n.fillRect(0,0,128,128),new $e(e)}function Id(i=1){let n=es(512,256),s=n.getContext("2d");if(s.fillStyle="#808080",s.fillRect(0,0,512,256),i<=0){let a=Ad(128,9,3,8);return s.globalAlpha=.25,s.drawImage(a,0,0,512,256),s.globalAlpha=1,n}let r=6+i*6;for(let a=-r;a<256+r;a+=r*.62){let o=Math.round(a/(r*.62))%2*r*.5;for(let l=512+r;l>512*.12;l-=r){let c=s.createRadialGradient(l-r*.15,a,0,l,a,r*.62);c.addColorStop(0,"#b8b8b8"),c.addColorStop(.75,"#8a8a8a"),c.addColorStop(1,"#505050"),s.fillStyle=c,s.beginPath(),s.arc(l+o,a,r*.62,Math.PI*.5,Math.PI*1.5,!0),s.fill()}}return n}function Nv(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Fv(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var Bv=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Ov(i){let t=i.shape,e=t.tf,n=t.h,s=t.w,r=u=>{let d=Math.min(Math.max(u,0),1);return Math.pow(Math.max(Math.sin(Math.PI*Math.pow(d,t.a)),0),t.b)*(1-t.ped)+t.ped*Bv(0,.14,d)};return{prof:r,xOf:u=>.5-u*(1-e),tOf:u=>(.5-u)/(1-e),top:u=>n/2*r(u)*(1+Math.max(t.asym,0)),bot:u=>n/2*r(u)*(1-Math.abs(t.asym)),wid:u=>{let d=s/2*r(u);return t.flatHead&&(d*=1+.55*Math.pow(Math.max(0,1-u*2.2),1.5)),d},tf:e,H:n,W:s}}function zv(i,t){let s=[],r=[],a=[];for(let h=0;h<=40;h++){let u=Math.pow(h/40,1.25),d=t.xOf(u),f=t.top(u),g=t.bot(u),x=t.wid(u);for(let m=0;m<=20;m++){let p=m/20*Math.PI*2,v=Math.sin(p),_=Math.cos(p),y=v*(v>0?f:g),P=Math.sign(_)*Math.pow(Math.abs(_),.85)*x;s.push(d,y,P),r.push(u,i.shape.flat?.5+.5*_:.5+.5*v)}}let o=21;for(let h=0;h<40;h++)for(let u=0;u<20;u++){let d=h*o+u,f=d+o,g=f+1,x=d+1;a.push(d,f,x,f,g,x)}let l=new Ht;l.setAttribute("position",new Rt(s,3)),l.setAttribute("uv",new Rt(r,2)),l.setIndex(a),l.computeVertexNormals();let c=l.attributes.normal;for(let h=0;h<=40;h++){let u=h*o,d=h*o+20,f=c.getX(u)+c.getX(d),g=c.getY(u)+c.getY(d),x=c.getZ(u)+c.getZ(d),m=Math.hypot(f,g,x)||1;c.setXYZ(u,f/m,g/m,x/m),c.setXYZ(d,f/m,g/m,x/m)}return l}function kv(i){let t=new Ji;t.moveTo(i[0][0],i[0][1]);for(let e=1;e<i.length;e++)t.lineTo(i[e][0],i[e][1]);return t.closePath(),new Vs(t,6)}function hh(i,t,e){let[n,s,r,a,o]=t,l=i.H,c=r*Math.max(l,.12)*2.2*(e?1:.9),h=m=>e?i.top(m)*.88:-i.bot(m)*.88,u=e?1:-1,d=[],f=i.xOf(n),g=i.xOf(Math.min(s,.999));d.push([f,h(n)]),d.push([f-a-c*.25,h(n)+u*c]);let x=8;for(let m=1;m<=x;m++){let p=m/x,v=n+(s-n)*p,_=c*(1-p*(1-o))*(.92+.08*Math.sin(p*Math.PI));d.push([i.xOf(Math.min(v,.999))-a-c*.25*(1-p),h(Math.min(v,.999))+u*_])}d.push([g,h(Math.min(s,.999))]);for(let m=x-1;m>=1;m--){let p=n+(s-n)*(m/x);d.push([i.xOf(p),h(p)-u*.004])}return e||d.reverse(),kv(d)}function Hv(i,t){let e=i.shape.tail;if(e==="none")return null;let n=t.xOf(1)+.012,s=Math.max(t.tf,.1),r=t.top(1)*.95+.004,a=t.bot(1)*.95+.004,o=Math.max(t.H,.14)*.46,l=new Ji;return e==="fork"?(l.moveTo(n,r),l.quadraticCurveTo(n-s*.5,o*.55,-.5-.01,o),l.quadraticCurveTo(n-s*.65,o*.25,n-s*.5,0),l.quadraticCurveTo(n-s*.65,-o*.25,-.5-.01,-o),l.quadraticCurveTo(n-s*.5,-o*.55,n,-a)):e==="round"?(l.moveTo(n,r),l.quadraticCurveTo(n-s*.4,o*.8,n-s*.85,o*.8),l.quadraticCurveTo(-.5-s*.2,0,n-s*.85,-o*.8),l.quadraticCurveTo(n-s*.4,-o*.8,n,-a)):e==="hetero"&&(l.moveTo(n+.02,r),l.lineTo(-.5-.02,o*.85),l.quadraticCurveTo(n-s*.55,o*.1,n-s*.55,-o*.25),l.quadraticCurveTo(n-s*.45,-o*.75,n-s*.25,-o*.65),l.lineTo(n,-a)),l.closePath(),new Vs(l,8)}function uh(i,t,e,n,s,r,a){let o=new Ji,l=e;o.moveTo(0,0),o.quadraticCurveTo(-l*.45,l*.32,-l,l*.12),o.quadraticCurveTo(-l*.7,-l*.2,0,-l*.12),o.closePath();let c=new Vs(o,5),h=i.xOf(t),u=n>0?i.top(t)*n:i.bot(t)*n,d=i.wid(t)*.9*s,f=new Lt,g=new be().setFromEuler(new qe(Math.PI/2-a*s,r*s,0,"XYZ")),x=new Lt().makeRotationFromQuaternion(g);return f.makeTranslation(h,u,d).multiply(x),c.applyMatrix4(f),c}function Vv(i,t){let e=Nv(t),n=512,s=256,r=document.createElement("canvas");r.width=n,r.height=s;let a=r.getContext("2d"),o=i.colors,l=i.pattern,c=a.createLinearGradient(0,0,0,s);c.addColorStop(0,o.back),c.addColorStop(.28,o.back),c.addColorStop(.46,o.side),c.addColorStop(.62,o.side),c.addColorStop(.78,o.belly),c.addColorStop(1,o.belly),a.fillStyle=c,a.fillRect(0,0,n,s);let h=a.createLinearGradient(0,0,n,0);h.addColorStop(0,"rgba(0,0,0,0.18)"),h.addColorStop(.25,"rgba(0,0,0,0)"),h.addColorStop(.85,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,0.15)"),a.fillStyle=h,a.fillRect(0,0,n,s);let u=(m,p,v,_,y,P,E=0)=>{a.save(),a.globalAlpha=P,a.fillStyle=y,a.translate(m,p),a.rotate(E),a.beginPath();let T=9;for(let C=0;C<=T;C++){let S=C/T*Math.PI*2,M=.75+e()*.45,I=Math.cos(S)*v*M,O=Math.sin(S)*_*M;C===0?a.moveTo(I,O):a.quadraticCurveTo(Math.cos(S-.35)*v*1.1,Math.sin(S-.35)*_*1.1,I,O)}a.closePath(),a.fill(),a.restore()};if(l.tint){let m=a.createLinearGradient(0,s*.45,0,s*.8);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(.5,l.tint),m.addColorStop(1,"rgba(0,0,0,0)"),a.globalAlpha=.45,a.fillStyle=m,a.fillRect(n*.15,s*.45,n*.8,s*.35),a.globalAlpha=1}switch(l.type){case"bars":{let m=l.count||7;for(let p=0;p<m;p++){let v=n*(.22+.7*(p+.5)/m);a.save(),a.globalAlpha=l.alpha,a.fillStyle=l.color,a.beginPath();let _=n*.55/m*(.6+e()*.3);l.wavy?(a.moveTo(v-_/2,s*.05),a.bezierCurveTo(v+_,s*.25,v-_,s*.45,v,s*.66),a.lineTo(v+_*.6,s*.66),a.bezierCurveTo(v,s*.45,v+_*1.6,s*.25,v+_/2,s*.05)):a.ellipse(v,s*.32,_/2,s*.34,0,0,Math.PI*2),a.fill(),a.restore()}break}case"stripe":{for(let m=n*.12;m<n*.98;m+=9)u(m,s*(.47+(e()-.5)*.04),10+e()*8,s*(.05+e()*.05),l.color,l.alpha*(.6+e()*.4));for(let m=0;m<25;m++)u(n*(.15+e()*.8),s*(.2+e()*.22),6,5,l.color,.25);break}case"spots":{if(l.band){let p=a.createLinearGradient(0,s*.36,0,s*.62);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.5,l.band),p.addColorStop(1,"rgba(0,0,0,0)"),a.globalAlpha=.8,a.fillStyle=p,a.fillRect(n*.06,s*.36,n*.94,s*.26),a.globalAlpha=1}let m=220*(l.density||1);for(let p=0;p<m;p++){let v=s*Math.pow(e(),1.4)*.62,_=1.6+e()*2.6;a.globalAlpha=.85,a.fillStyle=l.color,a.beginPath(),a.arc(n*(.08+e()*.92),v,_,0,Math.PI*2),a.fill()}a.globalAlpha=1;break}case"parr":{for(let m=0;m<9;m++){let p=n*(.2+m*.085);u(p,s*.5,n*.022,s*.1,l.color,l.alpha)}for(let m=0;m<70;m++)a.globalAlpha=.7,a.fillStyle=l.spots,a.beginPath(),a.arc(n*(.15+e()*.8),s*(.08+e()*.3),1.5+e()*1.5,0,Math.PI*2),a.fill();a.globalAlpha=1;break}case"leopard":{for(let m=0;m<70;m++){let p=n*(.12+e()*.86),v=s*(.06+e()*.66),_=6+e()*12;u(p,v,_,_*(.7+e()*.5),l.color,l.alpha*(.5+e()*.5),e()*3)}a.globalAlpha=.7,a.strokeStyle=l.color,a.lineWidth=7,a.beginPath(),a.moveTo(0,s*.55),a.lineTo(n*.16,s*.32),a.stroke(),a.globalAlpha=1;break}case"mottle":{for(let m=0;m<90;m++)u(n*e(),s*(e()*.65),8+e()*20,6+e()*12,l.color,l.alpha*e());break}case"blotch":{for(let m=0;m<2;m++)for(let p=0;p<10;p++){let v=n*(.18+p*.08+e()*.02),_=s*(m?.62:.4);u(v,_,n*.028,s*(m?.07:.1),l.color,l.alpha,(e()-.5)*.8)}a.globalAlpha=.6,a.strokeStyle=l.color,a.lineWidth=5,a.beginPath(),a.moveTo(n*.02,s*.5),a.lineTo(n*.15,s*.48),a.stroke(),a.globalAlpha=1;break}case"mackerel":{a.save(),a.globalAlpha=l.alpha,a.strokeStyle=l.color,a.lineWidth=3;for(let m=0;m<26;m++){let p=n*(.15+m*.032);a.beginPath(),a.moveTo(p,0);for(let v=0;v<s*.4;v+=8)a.lineTo(p+Math.sin(v*.12+m)*7+v*.12,v);a.stroke()}a.restore();break}case"koi":{for(let m=0;m<6;m++)u(n*(.12+e()*.75),s*(.1+e()*.35),n*(.05+e()*.07),s*(.12+e()*.15),l.color,l.alpha,e()*2);u(n*.05,s*.2,n*.05,s*.2,l.color,.9);break}default:break}l.gillSpot&&u(n*.2,s*.42,n*.022,s*.08,l.gillSpot,.95);let d=l.scales!==void 0?l.scales:.8;if(d>0){let m=9*d+3;a.lineWidth=1;for(let p=0;p<s*.85;p+=m*.7){let v=Math.round(p/(m*.7))%2*m*.5;for(let _=n*.18+v;_<n;_+=m)a.strokeStyle="rgba(0,0,0,0.16)",a.beginPath(),a.arc(_,p,m*.55,Math.PI*.6,Math.PI*1.4),a.stroke(),a.strokeStyle="rgba(255,255,255,0.10)",a.beginPath(),a.arc(_-1.2,p,m*.55,Math.PI*.65,Math.PI*1.05),a.stroke()}}if(i.shape.tail!=="none"&&(a.strokeStyle="rgba(30,30,30,0.35)",a.lineWidth=1.5,a.beginPath(),a.moveTo(n*.2,s*.4),a.quadraticCurveTo(n*.5,s*.44,n,s*.5),a.stroke()),i.shape.tail!=="none"&&(a.strokeStyle="rgba(0,0,0,0.38)",a.lineWidth=3,a.beginPath(),a.ellipse(n*.04,s*.5,n*.13,s*.42,0,-Math.PI*.42,Math.PI*.42),a.stroke()),a.strokeStyle="rgba(20,10,10,0.75)",a.lineWidth=2.5,a.beginPath(),a.moveTo(0,s*.53),a.lineTo(n*(i.bigMouth?.11:.04),s*(i.bigMouth?.6:.56)),a.stroke(),i.scutes)for(let m=n*.12;m<n;m+=16)for(let p of[s*.06,s*.42,s*.86])a.fillStyle="rgba(230,230,215,0.55)",a.beginPath(),a.moveTo(m,p-5),a.lineTo(m+6,p),a.lineTo(m,p+5),a.lineTo(m-6,p),a.fill();let f=a.getImageData(0,0,n,s),g=f.data;for(let m=0;m<g.length;m+=4){let p=(e()-.5)*14;g[m]+=p,g[m+1]+=p,g[m+2]+=p}a.putImageData(f,0,0);let x=new $e(r);return x.colorSpace=ye,x.anisotropy=4,x}var yo={value:new et("#2e5a5c")};function dh(i,t){i.onBeforeCompile=e=>{e.uniforms.uWaterTint=yo,e.uniforms.uTintOn=t.uTintOn,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vWY;`).replace("#include <project_vertex>",`#include <project_vertex>
vWY = (modelMatrix * vec4(transformed, 1.0)).y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vWY;
uniform vec3 uWaterTint;
uniform float uTintOn;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if (uTintOn > 0.5 && vWY < -0.02) {
          float k = 1.0 - exp(-(-vWY) * 1.1);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uWaterTint * 0.7, k * 0.85);
        }`),e.uniforms.uTime=t.uTime,e.uniforms.uAmp=t.uAmp,e.uniforms.uFreq=t.uFreq,e.uniforms.uEel=t.uEel,e.uniforms.uBend=t.uBend,e.vertexShader=`uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uEel;
uniform float uBend;
`+e.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
        float sw = clamp(0.5 - position.x, 0.0, 1.15);
        float ww = mix(sw * sw * 0.9 + 0.06 * sw, 0.12 + sw * 0.75, uEel);
        float kk = mix(5.2, 11.0, uEel);
        transformed.z += sin(uTime * uFreq - sw * kk) * uAmp * ww + uBend * sw * sw;
        transformed.x -= abs(uBend) * sw * sw * 0.15;`)},i.customProgramCacheKey=()=>"swim2"}var fh=new Map;function Gv(i){if(fh.has(i.id))return fh.get(i.id);let t=Ov(i),e=zv(i,t),n=[],s=Hv(i,t);s&&n.push(s);for(let E of i.fins.dorsal||[])n.push(hh(t,E,!0));for(let E of i.fins.anal||[])n.push(hh(t,E,!1));if(i.fins.adipose&&n.push(hh(t,[.8,.86,.05,.01,.4],!0)),!i.shape.flat)if(i.shape.tail!=="none"){let E=Math.max(t.H,.12)*.55;for(let T of[1,-1])n.push(uh(t,i.shape.flatHead?.2:.24,E,-.45,T,.55,.35)),n.push(uh(t,.5,E*.75,-.85,T,.35,.6))}else for(let E of[1,-1])n.push(uh(t,.12,.035,0,E,.6,.2));let r=xn(n.map(E=>E.toNonIndexed?E.toNonIndexed():E),!1);r.computeVertexNormals();let a=i.shape.tail==="none"?.035:i.shape.snout?.16:.085,o=Math.min(Math.max(t.H*.12,.012),.032)*(i.shape.flatHead?.6:1),l=t.xOf(a),c=t.top(a)*(i.shape.flatHead?.55:.28),h=t.wid(a)*.82,u=[],d=[],f=i.shape.flat?[[l,t.top(a)*.35,1],[l-.035,-t.bot(a)*.05,1]]:[[l,c,1],[l,c,-1]];for(let[E,T,C]of f){let S=i.shape.flat?t.wid(a)*.6+o*.3:h,M=new cn(o,14,10);M.scale(1,1,.55),M.translate(E,T,S*C),u.push(M);let I=new cn(o*.58,12,8);I.scale(1,1,.5),I.translate(E,T,(S+o*.35)*C),d.push(I)}let g=xn(u),x=xn(d),m=null;if(i.barbels){let E=[],T=i.barbels.n,C=i.barbels.len;for(let S=0;S<T;S++){let M=S%2?1:-1,I=Math.floor(S/2),O,B,z,q;if(i.barbels.under){let Y=.44-I*.02;O=new A(Y,-t.bot(.05)*.8,M*.01),B=new A(Y-.005,O.y-C*.4,M*.012),z=new A(Y-.01,O.y-C*.8,M*.014),q=new A(Y-.012,O.y-C,M*.015)}else{let W=-t.bot(.02)*.3+I*.01;O=new A(.49,W,M*t.wid(.03)*.8),B=new A(.49+C*.15,W-C*.05,M*(t.wid(.03)+C*.3)),z=new A(.49-C*.25,W-C*.25,M*(t.wid(.03)+C*.6)),q=new A(.49-C*.7,W-C*.35-I*C*.1,M*(t.wid(.03)+C*.55))}let H=new Dr(O,B,z,q);E.push(new ao(H,12,Math.max(.0025,C*.025),5,!1))}m=xn(E)}let p=null;if(i.scutes){let E=[];for(let T=.12;T<.95;T+=.045){let C=t.xOf(T),S=[[0,t.top(T)*.98,0,0],[t.wid(T)*.92,t.top(T)*.05,1,1],[-t.wid(T)*.92,t.top(T)*.05,-1,1]];for(let[M,I,O,B]of S){let z=new Pi(.008,.016,4);B&&z.rotateX(O*Math.PI/2),z.translate(C,I,M),E.push(z)}}p=xn(E)}let v=Vv(i,Fv(i.id)),_=i.pattern.scales!==void 0?i.pattern.scales:.8,y=lh(Id(_),2.2,!1),P={P:t,body:e,fins:r,eyes:g,pupils:x,barbels:m,scutes:p,skin:v,scaleNormal:y};return fh.set(i.id,P),P}function ns(i,t){let e=Gv(i),n={uTime:{value:Math.random()*10},uAmp:{value:.05},uFreq:{value:7},uEel:{value:i.swimEel||0},uBend:{value:0},uTintOn:{value:1}},s=new Qi({map:e.skin,normalMap:e.scaleNormal,normalScale:new tt(.55,.55),roughness:i.metallic?.32:.5,metalness:i.metallic?.5:.08,clearcoat:.85,clearcoatRoughness:.12,iridescence:i.metallic?.55:.12,iridescenceIOR:1.6,iridescenceThicknessRange:[180,520],sheen:.2,sheenColor:new et(i.colors.belly),side:xe}),r=new Qi({color:i.colors.fin,clearcoat:.5,clearcoatRoughness:.2,roughness:.45,metalness:0,transparent:!0,opacity:.82,side:xe,depthWrite:!0}),a=new Qi({color:i.id==="koi"?"#f8e0a0":"#d8b84a",roughness:.15,metalness:.35,clearcoat:1,clearcoatRoughness:.02}),o=new Qi({color:"#030303",roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:0});for(let g of[s,r,a,o])dh(g,n);let l=new Oe,c=new Oe;l.add(c);let h=new j(e.body,s);if(h.castShadow=!0,c.add(h),c.add(new j(e.fins,r)),c.add(new j(e.eyes,a)),c.add(new j(e.pupils,o)),e.barbels){let g=new Tt({color:i.colors.fin,roughness:.7});dh(g,n),c.add(new j(e.barbels,g))}if(e.scutes){let g=new Tt({color:"#cfcab6",roughness:.5});dh(g,n),c.add(new j(e.scutes,g))}let u=t/100;l.scale.setScalar(u),l.userData={sp:i,lengthCm:t,uniforms:n};let d=i.shape.flat?-Math.PI/2:0,f=i.shape.flat?Math.PI:0;return c.rotation.x=d,{group:l,inner:c,uniforms:n,sp:i,lengthCm:t,lenM:u,restRotX:d,showRotX:f}}function li(i){i.group.traverse(t=>{t.material&&t.material.dispose()})}var Gr={high:{shadows:!0,shadowSize:2048,refl:.5,trees:1,flare:!0,pixelRatio:1.6},medium:{shadows:!0,shadowSize:1024,refl:.33,trees:.7,flare:!0,pixelRatio:1.25},low:{shadows:!1,shadowSize:512,refl:0,trees:.45,flare:!1,pixelRatio:1}},Ld={};function ph(i,t){return Ld[i]||(Ld[i]=t())}function _o(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Wv(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=_o(e,n),c=_o(e+1,n),h=_o(e,n+1),u=_o(e+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}function Vr(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*Wv(i*r,t*r),r*=2.03,s*=.5;return n}var Se={cx:0,cz:-52,rx:72,rz:52,depth:6.8,shoreRise:16,mtn:70,mtnStart:.45,noise:.16,cliff:!1};function Xv(i){Object.assign(Se,{cliff:!1},i)}var Pe=new A(0,2.25,-6.6);function qv(i,t){let e=(i-Se.cx)/Se.rx,n=(t-Se.cz)/Se.rz;return Math.sqrt(e*e+n*n)+(Vr(i*.025+3,t*.025+7,3)-.5)*Se.noise}function hn(i,t){let e=qv(i,t);if(e<1){let a=1-e*e;return-.35-Se.depth*Math.pow(a,.65)+(Vr(i*.08,t*.08,2)-.5)*.6}let n=e-1,s=-.35+Math.min(n*Se.shoreRise,2.6)+Vr(i*.02,t*.02,4)*5*Math.min(n*3,1);if(s+=Math.pow(Math.max(n-Se.mtnStart,0),1.6)*Se.mtn*(.35+Vr(i*.008+11,t*.008+5,5)),Se.cliff){let a=Se.cz-Se.rz;s+=20*Ni(a+1,a-6,t)*(1-Ni(6,22,Math.abs(i)))}let r=Math.max(0,1-Math.abs(i)/4)*Ni(-2,6,t)*(1-Ni(14,26,t));return s=s*(1-r)+.5*r,s}function Ni(i,t,e){let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}var Fd=[{d:[.96,.28],a:.055,k:.42,w:1.05},{d:[-.37,.93],a:.04,k:.73,w:1.45},{d:[.71,-.71],a:.022,k:1.37,w:2.1},{d:[.2,.98],a:.012,k:2.6,w:3.1}];function Yv(i,t,e,n=1){let s=0;for(let r of Fd)s+=r.a*Math.sin(r.k*(r.d[0]*i+r.d[1]*t)+r.w*e);return s*n}var Dd=(()=>{let i=`float waveH(vec2 p, float t){ float h = 0.0;
`,t=`vec2 waveG(vec2 p, float t){ vec2 g = vec2(0.0);
`;for(let e of Fd){let n=`vec2(${e.d[0].toFixed(3)}, ${e.d[1].toFixed(3)})`;i+=`  h += ${e.a.toFixed(4)} * sin(${e.k.toFixed(3)} * dot(${n}, p) + ${e.w.toFixed(3)} * t);
`,t+=`  g += ${(e.a*e.k).toFixed(5)} * ${n} * cos(${e.k.toFixed(3)} * dot(${n}, p) + ${e.w.toFixed(3)} * t);
`}return i+`  return h * uCalm; }
`+t+`  return g * uCalm; }
`})(),mh=[{h:0,top:"#060b1e",hor:"#18223e",sun:"#7d8cc0",si:.32,amb:.32,fog:"#141a30",deep:"#03080f",shal:"#0a1a24"},{h:4.3,top:"#0e1636",hor:"#2c3456",sun:"#8a90b8",si:.3,amb:.34,fog:"#262c44",deep:"#050c16",shal:"#0e2028"},{h:5.5,top:"#2d3f72",hor:"#f0a070",sun:"#ff9858",si:.75,amb:.5,fog:"#a89098",deep:"#0b2232",shal:"#1d4048"},{h:7,top:"#4d8ad6",hor:"#f3d2a8",sun:"#ffd9a8",si:1.9,amb:.85,fog:"#c4d0dc",deep:"#0c3346",shal:"#2c6468"},{h:12,top:"#2f74d8",hor:"#b9d9f2",sun:"#fff7ea",si:2.8,amb:1.05,fog:"#b6cee4",deep:"#0b3a52",shal:"#2f7a7e"},{h:16.5,top:"#3f74c6",hor:"#f2cf98",sun:"#ffc678",si:2.1,amb:.85,fog:"#d4c6ac",deep:"#0c3448",shal:"#2e6868"},{h:18.6,top:"#383c80",hor:"#f47a48",sun:"#ff6a2c",si:1,amb:.55,fog:"#a8766e",deep:"#122634",shal:"#3a4a4c"},{h:20,top:"#151c44",hor:"#4a3a5a",sun:"#8a86b8",si:.4,amb:.36,fog:"#2c2c46",deep:"#060e18",shal:"#121e28"},{h:24,top:"#060b1e",hor:"#18223e",sun:"#7d8cc0",si:.32,amb:.32,fog:"#141a30",deep:"#03080f",shal:"#0a1a24"}],Ud=new et,Nd=new et;function Ui(i,t,e){for(let n=0;n<mh.length-1;n++){let s=mh[n],r=mh[n+1];if(i>=s.h&&i<=r.h){let a=(i-s.h)/(r.h-s.h);return typeof s[t]=="number"?s[t]+(r[t]-s[t])*a:(Ud.set(s[t]),Nd.set(r[t]),e.copy(Ud).lerp(Nd,a))}}return e}function Zs(i=64){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,i,i),new $e(t)}function $v(i){let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d"),n=i,s=()=>(n=(n*9301+49297)%233280,n/233280);for(let a=0;a<26;a++){let o=40+s()*176,l=50+s()*40-Math.abs(o-128)*.15,c=18+s()*30,h=e.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(255,255,255,0.55)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}let r=new $e(t);return r.colorSpace=ye,r}function Zv(){let i=document.createElement("canvas");i.width=128,i.height=512;let t=i.getContext("2d");t.fillStyle="#8a6a48",t.fillRect(0,0,128,512);for(let n=0;n<70;n++){let s=Math.random()*128;t.strokeStyle=`rgba(${60+Math.random()*40},${40+Math.random()*25},${20+Math.random()*20},${.2+Math.random()*.35})`,t.lineWidth=1+Math.random()*2.5,t.beginPath(),t.moveTo(s,0),t.bezierCurveTo(s+(Math.random()-.5)*12,170,s+(Math.random()-.5)*12,340,s+(Math.random()-.5)*8,512),t.stroke()}for(let n=0;n<4;n++){let s=Math.random()*128,r=Math.random()*512;t.fillStyle="rgba(50,30,15,0.5)",t.beginPath(),t.ellipse(s,r,5,9,0,0,Math.PI*2),t.fill()}let e=new $e(i);return e.colorSpace=ye,e.wrapS=e.wrapT=Ti,e}var Wr=class{constructor(t,e,n,s="high"){this.loc=e,this.renderer=n,this.Q=Gr[s]||Gr.high;let r=this.Q.trees;if(Xv(e.basin),this.root=new Oe,t.add(this.root),this.scene=this.root,this.realScene=t,this.animated=[],this.quality=r,this.time=0,this.hour=6.5,this.calm=e.calm,this.night=0,this.sunDir=new A(0,1,0),this.tmpColor=new et,this.fogColor=new et,this.skyTop=new et,this.skyHor=new et,this.sunColor=new et,t.fog=new Ya(11980516,e.fog[0],e.fog[1]),this.hemi=new Li(12572927,4866096,1),this.root.add(this.hemi),this.sun=new zn(16777215,2.5),this.root.add(this.sun),this.root.add(this.sun.target),this.sun.target.position.set(0,0,-24),this.Q.shadows){let o=this.sun.shadow;this.sun.castShadow=!0,o.mapSize.set(this.Q.shadowSize,this.Q.shadowSize),o.camera.left=-42,o.camera.right=42,o.camera.top=42,o.camera.bottom=-42,o.camera.near=1,o.camera.far=320,o.bias=-8e-4,o.normalBias=.09,o.radius=3}this.buildSky(),this.buildTerrain(),this.buildWater(),this.buildTrees(),e.reeds?this.buildReeds():this.reedUniforms={uTime:{value:0}},e.lilies&&this.buildLilies(),this.buildPier(),this.buildClouds(),this.Q.flare&&this.buildFlare();let a=e.extras;if(a.includes("rocks")&&this.buildRocks(),a.includes("waterfall")&&this.buildWaterfall(),a.includes("tetrapods")&&this.buildTetrapods(),a.includes("lighthouse")&&this.buildLighthouse(),a.includes("birds")&&this.buildBirds(),a.includes("ice")&&this.buildIce(),a.includes("snow")&&this.buildSnow(),this.Q.shadows){let o=new Set([this.water,this.terrain,this.sky,this.physSky]);this.root.traverse(l=>{if(!l.isMesh||o.has(l)||l.isInstancedMesh)return;let c=Array.isArray(l.material)?l.material[0]:l.material;!c||c.transparent||c.isShaderMaterial||c.isMeshBasicMaterial||(l.castShadow=!0,l.receiveShadow=!0)})}this.setHour(this.hour)}dispose(){this.realScene.remove(this.root),this.realScene.environment=null,this.realScene.background=null,this.cubeRT&&this.cubeRT.dispose(),this.envRT&&this.envRT.dispose(),this.pmrem&&this.pmrem.dispose(),this.reflRT&&this.reflRT.dispose(),this.depthTex&&this.depthTex.dispose(),this.root.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=Array.isArray(t.material)?t.material:[t.material];for(let n of e)n.dispose()}})}buildSky(){let t=kr.SkyShader;this.skyGain={value:1},this.physSkyMat=new ke({name:"PhysSky",uniforms:{...zr.clone(t.uniforms),uGain:this.skyGain},vertexShader:t.vertexShader,fragmentShader:t.fragmentShader.replace("uniform vec3 up;",`uniform vec3 up;
uniform float uGain;`).replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * uGain, 1.0 );"),side:Me,depthWrite:!1});let e={lake:3,valley:6,sea:2.2,glacier:1.6}[this.loc.id]||3,n=this.physSkyMat.uniforms;n.turbidity.value=e,n.rayleigh.value=this.loc.id==="glacier"?1.4:1.1,n.mieCoefficient.value=.004,n.mieDirectionalG.value=.82;let s=new ae(1,1,1);this.physSky=new j(s,this.physSkyMat),this.physSky.scale.setScalar(1e3),this.physSky.renderOrder=-11,this.physSky.frustumCulled=!1;let r=new cn(450,32,16);this.skyUniforms={uTop:{value:new et},uHor:{value:new et},uSunDir:{value:new A(0,1,0)},uSunColor:{value:new et},uMoonDir:{value:new A(0,1,0)},uNight:{value:0}},this.nightMat=new ke({uniforms:this.skyUniforms,side:Me,depthWrite:!1,transparent:!0,fog:!1,vertexShader:`varying vec3 vDir;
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
        }`}),this.sky=new j(r,this.nightMat),this.sky.renderOrder=-10;let a=1500,o=new Float32Array(a*3);for(let u=0;u<a;u++){let d=Math.random(),f=Math.random()*.95+.05,g=d*Math.PI*2,x=Math.acos(f);o[u*3]=Math.sin(x)*Math.cos(g)*420,o[u*3+1]=Math.cos(x)*420,o[u*3+2]=Math.sin(x)*Math.sin(g)*420}let l=new Ht;l.setAttribute("position",new Qt(o,3)),this.starMat=new On({color:16777215,size:1.5,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.stars=new oi(l,this.starMat),this.stars.renderOrder=-9,this.root.add(this.stars),this.envScene=new Pn;let c=new j(s,this.physSkyMat);c.scale.setScalar(1e3),this.envScene.add(c);let h=new j(r,this.nightMat);this.envScene.add(h),this.pmrem=new Ri(this.renderer),this.envHour=-99}updateEnv(){if(Math.abs(this.hour-this.envHour)<.2&&this.envRT)return;this.envHour=this.hour,this.cubeRT||(this.cubeRT=new wr(this.Q.refl>0?256:128,{type:Di}),this.cubeCam=new Sr(1,2e3,this.cubeRT)),this.cubeCam.update(this.renderer,this.envScene),this.realScene.background=this.cubeRT.texture;let t=this.envRT;this.envRT=this.pmrem.fromCubemap(this.cubeRT.texture),this.realScene.environment=this.envRT.texture,t&&t.dispose()}buildFlare(){let t=vo("core"),e=vo("ring"),n=vo("ghost");this.flare=new Hr,this.flare.addElement(new kn(t,420,0,new et(1,.95,.85))),this.flare.addElement(new kn(n,70,.45,new et(.7,.85,1))),this.flare.addElement(new kn(e,120,.65,new et(.8,.9,1))),this.flare.addElement(new kn(n,50,.85,new et(1,.8,.6))),this.flare.addElement(new kn(e,200,1.05,new et(.6,.8,1))),this.root.add(this.flare)}prerender(t,e){if(this.updateEnv(),this.flare&&(this.flare.position.copy(e.position).addScaledVector(this.sunDir,900),this.flare.visible=this.sunDir.y>.03&&this.night<.5),!this.reflRT)return;let n=t.getDrawingBufferSize(this._sz||(this._sz=new tt)),s=Math.max(64,Math.floor(n.x*this.Q.refl)),r=Math.max(64,Math.floor(n.y*this.Q.refl));(this.reflRT.width!==s||this.reflRT.height!==r)&&this.reflRT.setSize(s,r);let a=this.mirrorCam,o=new A(0,1,0),l=new A().setFromMatrixPosition(e.matrixWorld);if(l.y<=.05)return;let c=new Lt().extractRotation(e.matrixWorld),h=new A(0,0,-1).applyMatrix4(c).add(l);a.position.set(l.x,-l.y,l.z),a.up.set(0,1,0).applyMatrix4(c).reflect(o),a.lookAt(h.x,-h.y,h.z),a.far=e.far,a.updateMatrixWorld(),a.projectionMatrix.copy(e.projectionMatrix);let u=this.waterUniforms.uTexMat.value;u.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),u.multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let d=new An().setFromNormalAndCoplanarPoint(o,new A(0,.02,0));d.applyMatrix4(a.matrixWorldInverse);let f=new Yt(d.normal.x,d.normal.y,d.normal.z,d.constant),g=a.projectionMatrix.elements,x=new Yt((Math.sign(f.x)+g[8])/g[0],(Math.sign(f.y)+g[9])/g[5],-1,(1+g[10])/g[14]);f.multiplyScalar(2/f.dot(x)),g[2]=f.x,g[6]=f.y,g[10]=f.z+1,g[14]=f.w;let m=[this.water,this.flare,this.stars].filter(Boolean),p=m.map(_=>_.visible);m.forEach(_=>{_.visible=!1});let v=t.getRenderTarget();t.setRenderTarget(this.reflRT),t.clear(),t.render(this.realScene,a),t.setRenderTarget(v),m.forEach((_,y)=>{_.visible=p[y]})}buildTerrain(){let t=this.quality>.7?230:170,e=new en(760,760,t,t);e.rotateX(-Math.PI/2),e.translate(0,0,-60);let n=e.attributes.position,s=new Float32Array(n.count*3),r=new et,a=this.loc.palette,o=new et(a.mud),l=new et(a.sand),c=new et(a.grass),h=new et(a.grass2),u=new et(a.rock),d=new et(a.snow),f=new et(a.deep),g=a.snowLine;for(let v=0;v<n.count;v++){let _=n.getX(v),y=n.getZ(v),P=hn(_,y);n.setY(v,P);let E=Vr(_*.05,y*.05,3);P<-2.5?r.copy(f):P<-.15?r.copy(f).lerp(o,(P+2.5)/2.35):P<.55?r.copy(l).lerp(o,.25*E):P<Math.min(16,g)?r.copy(c).lerp(h,E*.9):P<g?r.copy(c).lerp(u,Math.min(1,(P-16)/12)):r.copy(g<16?c:u).lerp(d,Math.min(1,(P-g)/10));let T=.85+E*.3;s[v*3]=r.r*T,s[v*3+1]=r.g*T,s[v*3+2]=r.b*T}e.setAttribute("color",new Qt(s,3));let x=e.attributes.uv;for(let v=0;v<n.count;v++)x.setXY(v,n.getX(v)/6,n.getZ(v)/6);e.computeVertexNormals();let m=ph("ground",()=>Rd(11)),p=this.Q.refl<.5?new Ii({vertexColors:!0,map:m.map,normalMap:this.Q.refl>0?m.normal:null,normalScale:new tt(.9,.9)}):new Tt({vertexColors:!0,map:m.map,normalMap:m.normal,normalScale:new tt(.9,.9),roughness:.93,metalness:0});this.causticU={uTime:{value:0},uSunI:{value:1}},this.Q.refl>0&&(p.onBeforeCompile=v=>{v.uniforms.uTime=this.causticU.uTime,v.uniforms.uSunI=this.causticU.uSunI,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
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
          }`)}),this.terrain=new j(e,p),this.terrain.receiveShadow=!0,this.scene.add(this.terrain)}buildWater(){let t=this.loc.waterSize||520,e=new en(t,t,160,160);e.rotateX(-Math.PI/2),e.translate(0,0,-t/2+200);let n=256,s=300,r=0,a=-130,o=new Uint8Array(n*n*4);for(let c=0;c<n;c++)for(let h=0;h<n;h++){let u=r+(h/(n-1)-.5)*s,d=a+(c/(n-1)-.5)*s,f=Math.min(12,Math.max(0,-hn(u,d)))/12,g=(c*n+h)*4;o[g]=Math.round(f*255),o[g+3]=255}this.depthTex=new Rr(o,n,n,ln),this.depthTex.magFilter=on,this.depthTex.minFilter=on,this.depthTex.needsUpdate=!0,this.Q.refl>0&&(this.reflRT=new Rn(256,256,{type:Di}),this.mirrorCam=new Te),this.waterUniforms={uTime:{value:0},uCalm:{value:1},uSunDir:{value:new A(0,1,0)},uSunColor:{value:new et},uTop:{value:new et},uHor:{value:new et},uDeep:{value:new et},uShallow:{value:new et},uFogColor:{value:new et},uFogNear:{value:this.loc.fog[0]},uFogFar:{value:this.loc.fog[1]},uSpec:{value:1},uDay:{value:1},uDepthTex:{value:this.depthTex},uDepthRect:{value:new Yt(r-s/2,a-s/2,s,s)},tReflect:{value:this.reflRT?this.reflRT.texture:null},uUseRefl:{value:this.reflRT?1:0},uTexMat:{value:new Lt}};let l=new ke({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime; uniform float uCalm; uniform mat4 uTexMat;
        varying vec3 vWorld; varying vec4 vMirror;
        ${Dd}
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
        ${Dd}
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
        }`});this.water=new j(e,l),this.water.renderOrder=5,this.scene.add(this.water)}buildTrees(){let t=this.loc.trees,e=Math.round(t.count*this.quality),n=ph(t.snowy?"pineSnow":"pine",()=>Cd(3,t.snowy)),s=ph("leaf",()=>Pd(5)),r=this.Q.refl===0,a=y=>this.Q.refl<.5?new Ii({map:y,alphaTest:.45,side:xe}):new Tt({map:y,alphaTest:.45,side:xe,roughness:.85,metalness:0}),o=a(n),l=a(s);for(let y of[o,l])y.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_begin>",`float faceDirection = gl_FrontFacing ? 1.0 : -1.0;
vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},y.customProgramCacheKey=()=>"treeNoFlip";o.shadowSide=l.shadowSide=xe;let c=r?2:3,h=new In(ch(6,11,c,.12),o,e),u=new In(ch(9,9,c,.72),l,e),d=0,f=0,g=new Lt,x=new be,m=new A,p=new A,v=new et,_=0;for(;d+f<e&&_<e*20;){_++;let y=Math.random()*Math.PI*2,P=14+Math.pow(Math.random(),.8)*280,E=Pe.x+Math.cos(y)*P*1.2,T=Pe.z-50+Math.sin(y)*P,C=hn(E,T);if(C<.9||C>34||Math.abs(E)<7&&T>-8&&T<30||Math.hypot(E-Pe.x,T-Pe.z)<14)continue;let S=.7+Math.random()*.9;if(x.setFromAxisAngle(p.set(0,1,0),Math.random()*6.28),m.set(S,S*(.85+Math.random()*.4),S),g.compose(p.set(E,C-.3,T),x,m),Math.random()<t.pine){h.setMatrixAt(d,g);let M=.75+Math.random()*.3;v.setRGB(M*(.9+Math.random()*.1),M,M*(.88+Math.random()*.12)),h.setColorAt(d++,v)}else{u.setMatrixAt(f,g);let M=.8+Math.random()*.25;v.setRGB(M*(.85+Math.random()*.2),M,M*.85),Math.random()<t.autumn&&v.setRGB(2.1,1+Math.random()*.35,.3),u.setColorAt(f++,v)}}h.count=d,u.count=f;for(let y of[h,u])y.frustumCulled=!1,y.castShadow=!0,y.receiveShadow=!0,this.scene.add(y)}buildReeds(){let t=new Ht,e=[],n=4;for(let p=0;p<n;p++){let v=p/n,_=(p+1)/n,y=.035*(1-v),P=.035*(1-_),E=v*v*.25,T=_*_*.25;e.push(-y,v,E,y,v,E,-P,_,T,y,v,E,P,_,T,-P,_,T)}t.setAttribute("position",new Rt(e,3)),t.computeVertexNormals();let s=Math.round(2600*this.quality);this.reedUniforms={uTime:{value:0}};let r=new Ii({color:"#ffffff",side:xe});r.onBeforeCompile=p=>{p.uniforms.uTime=this.reedUniforms.uTime,p.vertexShader=`uniform float uTime;
`+p.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         vec4 wpos = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
         float sway = sin(uTime * 1.6 + wpos.x * 0.4 + wpos.z * 0.3) * 0.12 * position.y * position.y;
         transformed.x += sway; transformed.z += sway * 0.5;`)};let a=new In(t,r,s),o=new Lt,l=new be,c=new A,h=new A,u=new et,d=0,f=0,g=0,x=0,m=0;for(;d<s&&f<s*40;){if(f++,m<=0){let P=Math.random()*Math.PI*2;g=Se.cx+Math.cos(P)*Se.rx*(.93+Math.random()*.1),x=Se.cz+Math.sin(P)*Se.rz*(.93+Math.random()*.1),m=30+Math.random()*60}let p=g+(Math.random()-.5)*7,v=x+(Math.random()-.5)*7;m--;let _=hn(p,v);if(_<-.9||_>.5||Math.abs(p)<6&&v>-12&&v<8)continue;let y=1.2+Math.random()*1.3;l.setFromAxisAngle(h.set(0,1,0),Math.random()*6.28),c.set(1,y,1),o.compose(h.set(p,_,v),l,c),a.setMatrixAt(d,o),u.setHSL(.17+Math.random()*.08,.45,.28+Math.random()*.15),a.setColorAt(d,u),d++}a.count=d,a.frustumCulled=!1,this.scene.add(a)}buildLilies(){let t=new io(.45,14,.35,Math.PI*2-.35);t.rotateX(-Math.PI/2);let e=140,n=new In(t,new Ii({color:"#ffffff",side:xe}),e),s=xn([new Pi(.12,.14,8,1,!0).rotateX(Math.PI).translate(0,.08,0),new cn(.04,6,4).translate(0,.06,0)]),r=new In(s,new Ii({color:"#ffffff",side:xe}),40),a=new Lt,o=new be,l=new A,c=new A,h=new et,u=0,d=0,f=0;for(;u<e&&f<5e3;){f++;let g=Math.random()*Math.PI*2,x=.72+Math.random()*.24,m=Se.cx+Math.cos(g)*Se.rx*x,p=Se.cz+Math.sin(g)*Se.rz*x,v=hn(m,p);if(!(v>-.5||v<-2.5)&&!(Math.abs(m)<5&&p>-16))for(let _=0;_<4&&u<e;_++){let y=m+(Math.random()-.5)*3,P=p+(Math.random()-.5)*3,E=.6+Math.random()*.8;o.setFromAxisAngle(c.set(0,1,0),Math.random()*6.28),a.compose(c.set(y,.03,P),o,l.set(E,1,E)),n.setMatrixAt(u,a),h.setHSL(.28+Math.random()*.05,.55,.22+Math.random()*.1),n.setColorAt(u++,h),d<40&&Math.random()<.25&&(a.compose(c.set(y+.1,.03,P),o,l.set(1,1,1)),r.setMatrixAt(d,a),h.set(Math.random()<.5?"#f7c6d6":"#fbfbf4"),r.setColorAt(d++,h))}}n.count=u,r.count=d,this.lilies=n,this.scene.add(n,r)}buildPier(){let t=Zv(),e=new Oe,n=.62,s=[];for(let x=6;x>-8.2;x-=.32){let m=new ae(2.6+(Math.random()-.5)*.06,.07,.28);m.translate((Math.random()-.5)*.04,n+(Math.random()-.5)*.015,x),m.rotateY((Math.random()-.5)*.008),s.push(m)}let r=xn(s),a=this.loc.pier;if(a==="concrete"){this.buildBreakwater();return}let o=new Tt({map:t,color:a==="snowwood"?"#e4e8ec":"#b89270",roughness:.9});e.add(new j(r,o));let l=[];for(let x=6;x>=-8.2;x-=3.5)for(let m of[-1.25,1.25]){let p=new Ce(.11,.12,4.2,8);p.translate(m,n-2.15,x),l.push(p)}let c=[];for(let x of[-1.15,1.15]){let m=new ae(.12,.16,14.4);m.translate(x,n-.1,-1.1),c.push(m)}let h=new Tt({map:t,color:"#6e563e",roughness:.95});e.add(new j(xn(l),h)),e.add(new j(xn(c),h));let u=new j(new ae(.5,.26,.3),new Tt({color:"#2f6e3a",roughness:.5}));u.position.set(-.8,n+.16,-6.2),u.rotation.y=.3,e.add(u);let d=new j(new Ce(.18,.15,.32,16,1,!0),new Tt({color:"#c0c4c8",roughness:.35,metalness:.6,side:xe}));d.position.set(.85,n+.19,-5.6),e.add(d);let f=new j(new Ce(.04,.05,1.6,6),h);f.position.set(-1.25,n+.8+.45,-4.5),e.add(f),this.lanternMat=new Tt({color:"#ffd28a",emissive:"#ffb050",emissiveIntensity:0});let g=new j(new cn(.1,12,8),this.lanternMat);g.position.set(-1.25,n+2.1,-4.5),e.add(g),this.lantern=new Xs("#ffb862",0,14,1.6),this.lantern.position.copy(g.position),e.add(this.lantern),this.scene.add(e)}buildRocks(){let t=new Hs(1,0),e=260,n=new In(t,new Tt({color:"#ffffff",roughness:.95,flatShading:!0}),e),s=new Lt,r=new be,a=new A,o=new A,l=new et,c=0,h=0,u=new et(this.loc.palette.rock);for(;c<e&&h<2e4;){h++;let d=Pe.x+(Math.random()-.5)*260,f=Pe.z-Math.random()*230+20,g=hn(d,f);if(g<-1.6||g>9||Math.abs(d)<6&&f>-14&&f<12)continue;let x=.5+Math.pow(Math.random(),2)*3.2;r.setFromEuler(new qe(Math.random()*3,Math.random()*3,Math.random()*3)),s.compose(o.set(d,g+x*.2,f),r,a.set(x,x*(.6+Math.random()*.5),x)),n.setMatrixAt(c,s),l.copy(u).multiplyScalar(.75+Math.random()*.5),this.loc.trees.snowy&&Math.random()<.5&&l.set("#e8eef4"),n.setColorAt(c++,l)}n.count=c,n.frustumCulled=!1,this.scene.add(n)}buildWaterfall(){let t=Se.cz-Se.rz,e=19,n=new en(9,e+1,1,1),s={uTime:{value:0}},r=new ke({uniforms:s,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec2 vUv;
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
        }`}),a=new j(n,r);a.position.set(0,e/2-.3,t-1.5),a.renderOrder=6,this.scene.add(a);let o=Zs(),l=[];for(let c=0;c<10;c++){let h=new Ar(new ks({map:o,color:"#ffffff",transparent:!0,depthWrite:!1,opacity:.5}));h.position.set((Math.random()-.5)*8,.6,t+.5+Math.random()*2),h.userData.phase=Math.random()*6.28,l.push(h),this.scene.add(h)}this.animated.push((c,h)=>{s.uTime.value=h;for(let u of l){let d=(h*.8+u.userData.phase)%1,f=2+d*4;u.scale.set(f,f*.6,1),u.position.y=.4+d*1.5,u.material.opacity=(1-d)*.55}})}buildBreakwater(){let e=new Tt({color:"#a8a8a2",roughness:.95}),n=new j(new ae(3.4,5,24),e);n.position.set(0,.62-2.5,2),this.scene.add(n);let s=new j(new ae(.3,.5,24),new Tt({color:"#c4c4be",roughness:.9}));s.position.set(-1.55,.62+.25,2),this.scene.add(s);let r=new Tt({color:"#2a2a2a",roughness:.6,metalness:.3});for(let l of[-8.6,-3]){let c=new j(new Ce(.14,.18,.4,12),r);c.position.set(1.3,.62+.2,l),this.scene.add(c)}let a=new j(new ae(.55,.36,.34),new Tt({color:"#2a6ab0",roughness:.4}));a.position.set(-.8,.62+.18,-6),a.rotation.y=.3,this.scene.add(a);let o=new j(new ae(.57,.06,.36),new Tt({color:"#f0f0f0",roughness:.4}));o.position.set(-.8,.62+.39,-6),o.rotation.y=.3,this.scene.add(o)}buildTetrapods(){let e=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].map(d=>{let f=new A(...d).normalize(),g=new Ce(.22,.42,1.3,8);return g.translate(0,.65,0),g.applyQuaternion(new be().setFromUnitVectors(new A(0,1,0),f)),g}),n=xn(e),s=90,r=new In(n,new Tt({color:"#ffffff",roughness:.95}),s),a=new Lt,o=new be,l=new A,c=new A,h=new et,u=0;for(let d of[-1,1])for(let f=0;f<s/2;f++){let g=12-Math.random()*22,x=d*(2.1+Math.random()*3.2),m=-1.6+Math.random()*1.6-Math.abs(x)*.15;o.setFromEuler(new qe(Math.random()*6,Math.random()*6,Math.random()*6));let p=.9+Math.random()*.4;a.compose(c.set(x,m,g),o,l.set(p,p,p)),r.setMatrixAt(u,a),h.setHSL(.1,.05,.55+Math.random()*.15),r.setColorAt(u++,h)}r.count=u,this.scene.add(r)}buildLighthouse(){let t=new Oe,e=new Tt({color:"#f2f2ee",roughness:.6}),n=new Tt({color:"#c8281e",roughness:.6}),s=new j(new Ce(4,5,4,10),new Tt({color:"#7a7670",roughness:1,flatShading:!0}));s.position.y=0,t.add(s);for(let c=0;c<4;c++){let h=new j(new Ce(1.35-(c+1)*.1,1.35-c*.1,3,16),c%2?n:e);h.position.y=3.5+c*3,t.add(h)}this.beaconMat=new Tt({color:"#fff2b0",emissive:"#ffd36a",emissiveIntensity:1});let r=new j(new Ce(.8,.8,1.2,12),this.beaconMat);r.position.y=15.6,t.add(r);let a=new j(new Pi(1.1,1.2,12),n);a.position.y=16.8,t.add(a),this.beamMat=new Ye({color:"#fff4c0",transparent:!0,opacity:0,blending:Ei,depthWrite:!1,side:xe,fog:!1});let o=new Pi(6,70,16,1,!0);o.translate(0,-35,0),o.rotateZ(Math.PI/2);let l=new j(o,this.beamMat);l.position.y=15.6,t.add(l),t.position.set(-42,0,-70),this.scene.add(t),this.animated.push(c=>{l.rotation.y+=c*.8})}buildBirds(){let t=new Ht;t.setAttribute("position",new Rt([0,0,-.12,0,0,.12,.9,0,.05],3)),t.computeVertexNormals();let e=new Ye({color:"#f4f4f4",side:xe}),n=[];for(let s=0;s<7;s++){let r=new Oe,a=new j(t,e),o=new j(t,e);o.scale.x=-1;let l=new j(new no(.08,.35,3,6),e);l.rotation.z=Math.PI/2,l.rotation.y=Math.PI/2,r.add(a,o,l),r.userData={l:a,r:o,a:Math.random()*6.28,rad:15+Math.random()*25,cx:(Math.random()-.5)*50,cz:-30-Math.random()*40,y:9+Math.random()*10,sp:.2+Math.random()*.2,ph:Math.random()*6},r.scale.setScalar(1.4),n.push(r),this.scene.add(r)}this.animated.push((s,r)=>{for(let a of n){let o=a.userData;o.a+=o.sp*s,a.position.set(o.cx+Math.cos(o.a)*o.rad,o.y+Math.sin(r+o.ph)*.8,o.cz+Math.sin(o.a)*o.rad),a.rotation.y=-o.a;let l=Math.sin(r*7+o.ph)*.55;o.l.rotation.z=l,o.r.rotation.z=-l}})}buildIce(){let t=new Ce(1,1,.25,7),e=70,n=new In(t,new Tt({color:"#ffffff",roughness:.35,metalness:.05}),e),s=new Lt,r=new be,a=new A,o=new A,l=new et,c=0,h=0;for(;c<e&&h<5e3;){h++;let u=(Math.random()-.5)*120,d=-10-Math.random()*100;hn(u,d)>-.6||Math.abs(u)<10&&d>-45||(r.setFromAxisAngle(o.set(0,1,0),Math.random()*6.28),s.compose(o.set(u,.04,d),r,a.set(1+Math.random()*3.5,1,.8+Math.random()*2.5)),n.setMatrixAt(c,s),l.setHSL(.54,.35,.85+Math.random()*.12),n.setColorAt(c++,l))}n.count=c,this.scene.add(n)}buildSnow(){let e=new Float32Array(4200),n={x:60,y:30,z:70};for(let o=0;o<1400;o++)e[o*3]=(Math.random()-.5)*n.x,e[o*3+1]=Math.random()*n.y,e[o*3+2]=-Math.random()*n.z+5;let s=new Ht;s.setAttribute("position",new Qt(e,3));let r=new On({color:"#ffffff",size:.12,map:Zs(),transparent:!0,depthWrite:!1,opacity:.9}),a=new oi(s,r);a.frustumCulled=!1,this.scene.add(a),this.animated.push((o,l)=>{for(let c=0;c<1400;c++)e[c*3+1]-=o*(.8+c%7*.12),e[c*3]+=Math.sin(l*.7+c)*o*.3,e[c*3+1]<-.2&&(e[c*3+1]=n.y);s.attributes.position.needsUpdate=!0})}buildClouds(){this.clouds=[];for(let t=0;t<16;t++){let e=new ks({map:$v(t*977+13),transparent:!0,depthWrite:!1,fog:!1,opacity:.9}),n=new Ar(e),s=-Math.PI/2+(Math.random()-.5)*Math.PI*1.6,r=220+Math.random()*160;n.position.set(Math.cos(s)*r,55+Math.random()*70,Math.sin(s)*r-40);let a=120+Math.random()*110;n.scale.set(a,a*.45,1),n.userData.speed=.4+Math.random()*.6,this.clouds.push(n),this.scene.add(n)}}setHour(t){this.hour=(t%24+24)%24;let e=this.hour;if(this.night=Math.min(1,Math.max(0,1-Ni(4.8,6.2,e)+Ni(19.2,20.8,e))),Ui(e,"top",this.skyTop),Ui(e,"hor",this.skyHor),Ui(e,"sun",this.sunColor),Ui(e,"fog",this.fogColor),this.loc.skyTint){let d=new et(this.loc.skyTint).multiplyScalar(Math.max(.15,1-this.night*.85));this.skyHor.lerp(d,.35),this.fogColor.lerp(d,.35)}let n=Ui(e,"si"),s=Ui(e,"amb"),r=(e-6)/12*Math.PI;this.sunDir.set(Math.cos(r)*.75,Math.sin(r),-.62).normalize();let a=(e-18)/12*Math.PI,o=new A(Math.cos(a)*.6,Math.max(Math.sin(a),.15),-.75).normalize(),l=1-Ni(4.8,6.2,e)+Ni(19.2,20.8,e);this.night=Math.min(1,Math.max(0,l));let c=this.sunDir.y>.02?this.sunDir:o;this.sun.position.copy(this.sun.target.position).addScaledVector(c,160),this.physSkyMat.uniforms.sunPosition.value.copy(this.sunDir),this.skyGain.value=.42*(1-this.night*.6),this.realScene.environmentIntensity=.3+(1-this.night)*1.1,this.causticU.uSunI.value=Math.max(0,this.sunDir.y)*(1-this.night),yo.value.copy(this.waterUniforms?this.waterUniforms.uShallow.value:this.fogColor),this.sun.color.copy(this.sunColor),this.sun.intensity=n,this.hemi.intensity=s*(this.Q.refl>=.5?.5:.95),this.hemi.color.copy(this.skyTop).lerp(new et("#ffffff"),.45),this.hemi.groundColor.set(this.night>.5?"#141822":"#5a4c38"),this.realScene.fog.color.copy(this.fogColor),this.skyUniforms.uTop.value.copy(this.skyTop),this.skyUniforms.uHor.value.copy(this.skyHor),this.skyUniforms.uSunDir.value.copy(this.sunDir),this.skyUniforms.uSunColor.value.copy(this.sunColor),this.skyUniforms.uMoonDir.value.copy(o),this.skyUniforms.uNight.value=this.night,this.starMat.opacity=this.night*.9;let h=this.waterUniforms;if(h.uSunDir.value.copy(c),h.uSunColor.value.copy(this.sunColor).multiplyScalar(this.sunDir.y>.02?1:.35),h.uTop.value.copy(this.skyTop),h.uHor.value.copy(this.skyHor),Ui(e,"deep",h.uDeep.value),Ui(e,"shal",h.uShallow.value),this.loc.waterTint){let d=Math.min(1,Math.max(.12,n/2.8));h.uDeep.value.lerp(this.tmpColor.set(this.loc.waterTint.deep).multiplyScalar(d),.6),h.uShallow.value.lerp(this.tmpColor.set(this.loc.waterTint.shal).multiplyScalar(d),.6)}h.uFogColor.value.copy(this.fogColor),h.uDay.value=Math.min(1,n/2.2),yo.value.copy(h.uDeep.value).lerp(h.uShallow.value,.5);let u=new et().copy(this.skyHor).lerp(new et("#ffffff"),.55-this.night*.45);for(let d of this.clouds)d.material.color.copy(u),d.material.opacity=.85-this.night*.45;this.lantern&&(this.lantern.intensity=this.night*3.2,this.lanternMat.emissiveIntensity=this.night*2.5),this.beaconMat&&(this.beaconMat.emissiveIntensity=.3+this.night*3,this.beamMat.opacity=this.night*.22)}update(t,e){this.time+=t,this.waterUniforms.uTime.value=this.time,this.waterUniforms.uCalm.value=this.calm,this.reedUniforms.uTime.value=this.time,this.causticU.uTime.value=this.time,e&&this.setHour(this.hour+e);for(let n of this.animated)n(t,this.time);for(let n of this.clouds)n.position.x+=n.userData.speed*t,n.position.x>420&&(n.position.x=-420)}waterHeight(t,e){return Yv(t,e,this.time,this.calm)}};var Js=[{id:"lake",name:"\uACE0\uC694\uD55C \uD638\uC218",icon:"\u{1F3DE}\uFE0F",price:0,water:"fresh",desc:"\uC5F0\uC78E\uACFC \uAC08\uB300\uAC00 \uC6B0\uAC70\uC9C4 \uD3C9\uD654\uB85C\uC6B4 \uD638\uC218. \uBD95\uC5B4\xB7\uC789\uC5B4\uBD80\uD130 \uC804\uC124\uC758 \uD669\uAE08 \uBE44\uB2E8\uC789\uC5B4\uAE4C\uC9C0.",card:"linear-gradient(160deg,#2f6f4a,#1c4a6a 60%,#0e2a3a)",basin:{cx:0,cz:-52,rx:72,rz:52,depth:6.8,shoreRise:16,mtn:70,mtnStart:.45,noise:.16},palette:{deep:"#22301e",mud:"#3d3a26",sand:"#b9a57a",grass:"#4f7a32",grass2:"#7a8c3a",rock:"#77726a",snow:"#eef2f6",snowLine:38},trees:{count:900,pine:.62,autumn:.12,snowy:!1},reeds:!0,lilies:!0,pier:"wood",waterTint:null,calm:1,fog:[70,330],extras:[]},{id:"valley",name:"\uC548\uAC1C \uACC4\uACE1",icon:"\u{1F3D4}\uFE0F",price:200,water:"fresh",desc:"\uD3ED\uD3EC\uAC00 \uC3DF\uC544\uC9C0\uB294 \uAE4A\uC740 \uD611\uACE1\uC758 \uC5D0\uBA54\uB784\uB4DC\uBE5B \uC18C(\u6CBC). \uC0B0\uCC9C\uC5B4\uC640 \uADC0\uD55C \uC5F4\uBAA9\uC5B4\uAC00 \uC0B0\uB2E4.",card:"linear-gradient(160deg,#4a6a5a,#1f6a62 55%,#0c2a2a)",basin:{cx:0,cz:-72,rx:30,rz:70,depth:5.5,shoreRise:30,mtn:120,mtnStart:.22,noise:.1,cliff:!0},palette:{deep:"#18281e",mud:"#3a3a30",sand:"#8a8478",grass:"#3f6a2c",grass2:"#56702e",rock:"#6a6862",snow:"#eef2f6",snowLine:60},trees:{count:1100,pine:.85,autumn:.05,snowy:!1},reeds:!1,lilies:!1,pier:"wood",waterTint:{deep:"#0b3a36",shal:"#2f8a76"},calm:.55,fog:[35,250],extras:["rocks","waterfall"]},{id:"sea",name:"\uD478\uB978 \uBC14\uB2E4 \uBC29\uD30C\uC81C",icon:"\u{1F30A}",price:600,water:"sea",desc:"\uC218\uD3C9\uC120\uC774 \uD3BC\uCCD0\uC9C4 \uBC29\uD30C\uC81C. \uACE0\uB4F1\uC5B4\xB7\uC6B0\uB7ED\uBD80\uD130 \uBC14\uB2E4\uC758 \uD0C4\uD658 \uCC38\uB2E4\uB791\uC5B4\uAE4C\uC9C0 \uB178\uB9B4 \uC218 \uC788\uB2E4.",card:"linear-gradient(160deg,#4aa0d0,#1a5a9a 55%,#0a2448)",basin:{cx:0,cz:-520,rx:520,rz:520,depth:14,shoreRise:90,mtn:400,mtnStart:.12,noise:.006},palette:{deep:"#1e2a2a",mud:"#5a5440",sand:"#d2c29a",grass:"#5a7a38",grass2:"#7a8a40",rock:"#7a7670",snow:"#eef2f6",snowLine:60},trees:{count:260,pine:.75,autumn:0,snowy:!1},reeds:!1,lilies:!1,pier:"concrete",waterTint:{deep:"#0a3a6e",shal:"#1d7aa0"},calm:1.7,fog:[120,650],waterSize:1500,extras:["tetrapods","lighthouse","birds"]},{id:"glacier",name:"\uC124\uC0B0 \uBE59\uD558\uD638",icon:"\u2744\uFE0F",price:1500,water:"fresh",desc:"\uB208 \uB36E\uC778 \uBD09\uC6B0\uB9AC\uC5D0 \uB458\uB7EC\uC2F8\uC778 \uC5BC\uC74C \uD638\uC218. \uBE59\uC5B4\uC640 \uACE4\uB4E4\uB9E4\uAE30, \uADF8\uB9AC\uACE0 \uACE0\uB300\uC758 \uCCA0\uAC11\uC0C1\uC5B4\uAC00 \uC7A0\uB4E4\uC5B4 \uC788\uB2E4.",card:"linear-gradient(160deg,#c8dcec,#4a8aa8 55%,#12304a)",basin:{cx:0,cz:-50,rx:62,rz:48,depth:7.5,shoreRise:20,mtn:110,mtnStart:.3,noise:.14},palette:{deep:"#1a2a30",mud:"#3a4a50",sand:"#a4aeb4",grass:"#e6edf3",grass2:"#c9d6e0",rock:"#6d7880",snow:"#f4f8fb",snowLine:6},trees:{count:650,pine:1,autumn:0,snowy:!0},reeds:!1,lilies:!1,pier:"snowwood",waterTint:{deep:"#0a3550",shal:"#3a90a8"},calm:.45,fog:[55,300],skyTint:"#d0e0f0",extras:["ice","snow","rocks"]}];function is(i){return Js.find(t=>t.id===i)||Js[0]}var ci=[null,{name:"\uC77C\uBC18",color:"#d4d4d4",stars:1,weight:100},{name:"\uB9C8\uBC95",color:"#7f8fff",stars:2,weight:42},{name:"\uD76C\uADC0",color:"#ffd94a",stars:3,weight:16},{name:"\uC804\uC124",color:"#ff8a1e",stars:4,weight:5},{name:"\uACE0\uC720",color:"#c9ad78",stars:5,weight:1.4}],nn=[{id:"pale_chub",locs:["lake","valley"],name:"\uD53C\uB77C\uBBF8",en:"Pale chub",rarity:1,len:[8,16],k:.01,power:.18,speed:1.4,stamina:.5,wary:.6,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"\uB9D1\uC740 \uD558\uCC9C\uACFC \uD638\uC218 \uAC00\uC7A5\uC790\uB9AC\uC5D0 \uBB34\uB9AC\uC9C0\uC5B4 \uC0AC\uB294 \uC791\uC740 \uBB3C\uACE0\uAE30. \uBC88\uC2DD\uAE30 \uC218\uCEF7\uC740 \uD654\uB824\uD55C \uD63C\uC778\uC0C9\uC744 \uB764\uB2E4.",shape:{h:.22,w:.11,a:.75,b:.65,ped:.22,tf:.2,asym:.05,tail:"fork"},colors:{back:"#6f8a8c",side:"#c9d6d8",belly:"#f4f1ee",fin:"#d98a7a"},pattern:{type:"bars",color:"#4f7fa8",count:9,alpha:.5,tint:"#e58c8c"},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.6,.8,.1,.04,.3]]}},{id:"bluegill",locs:["lake"],name:"\uBE14\uB8E8\uAE38",en:"Bluegill",rarity:1,len:[10,24],k:.026,power:.3,speed:1,stamina:.7,wary:.3,hours:[[6,21]],zone:"near",minRod:0,price:5,desc:"\uB465\uAE00\uB113\uC801\uD55C \uBAB8\uC5D0 \uC544\uAC00\uBBF8 \uB69C\uAED1 \uB05D\uC758 \uAC80\uD478\uB978 \uBC18\uC810\uC774 \uD2B9\uC9D5. \uBA39\uC131\uC774 \uC88B\uC544 \uC27D\uAC8C \uB09A\uC778\uB2E4.",shape:{h:.5,w:.13,a:.85,b:.55,ped:.2,tf:.17,asym:0,tail:"round"},colors:{back:"#3c5a4a",side:"#7d8f6a",belly:"#e9b65a",fin:"#5d6b52"},pattern:{type:"bars",color:"#2c3b33",count:7,alpha:.45,gillSpot:"#122040"},fins:{dorsal:[[.3,.82,.16,.02,.9]],anal:[[.55,.85,.13,.02,.8]]}},{id:"crucian",locs:["lake"],name:"\uBD95\uC5B4",en:"Crucian carp",rarity:1,len:[15,42],k:.021,power:.45,speed:.9,stamina:.9,wary:.45,hours:[[4,9],[16,23]],zone:"mid",minRod:0,price:6,desc:"\uD55C\uAD6D \uBBFC\uBB3C\uB09A\uC2DC\uC758 \uB300\uD45C \uC5B4\uC885. \uD669\uAE08\uBE5B \uBE44\uB298\uC774 \uCD18\uCD18\uD558\uACE0, \uC774\uB978 \uC544\uCE68\uACFC \uD574\uC9C8\uB158\uC5D0 \uC785\uC9C8\uC774 \uC7A6\uB2E4.",shape:{h:.4,w:.15,a:.8,b:.55,ped:.24,tf:.18,asym:.08,tail:"fork"},colors:{back:"#5a5a30",side:"#b59a4a",belly:"#efe0a8",fin:"#7a6a3a"},pattern:{type:"none",scales:1},fins:{dorsal:[[.3,.7,.13,.02,.45]],anal:[[.62,.78,.1,.03,.4]]}},{id:"carp",locs:["lake"],name:"\uC789\uC5B4",en:"Common carp",rarity:2,len:[40,95],k:.016,power:1.05,speed:.9,stamina:1.4,wary:.5,hours:[[0,24]],zone:"mid",minRod:1,price:4,desc:"\uB450 \uC30D\uC758 \uC218\uC5FC\uACFC \uD07C\uC9C1\uD55C \uBE44\uB298\uC744 \uAC00\uC9C4 \uD638\uC218\uC758 \uD130\uC90F\uB300\uAC10. \uD798\uC774 \uC138\uC11C \uC624\uB798 \uBC84\uD2F4\uB2E4.",shape:{h:.3,w:.15,a:.85,b:.6,ped:.22,tf:.18,asym:.1,tail:"fork"},colors:{back:"#4a4228",side:"#a8863e",belly:"#e8d39a",fin:"#8a5a2e"},pattern:{type:"none",scales:1.4},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.06}},{id:"bass",locs:["lake"],name:"\uBC30\uC2A4",en:"Largemouth bass",rarity:2,len:[25,62],k:.015,power:.85,speed:1.3,stamina:1,wary:.25,hours:[[5,11],[15,21]],zone:"near",minRod:0,price:6,jump:.5,desc:"\uD070 \uC785\uC73C\uB85C \uBB34\uC5C7\uC774\uB4E0 \uC0BC\uD0A4\uB294 \uD3EC\uC2DD\uC790. \uAC78\uB9AC\uBA74 \uC218\uBA74 \uC704\uB85C \uD280\uC5B4\uC624\uB974\uBA70 \uBC14\uB298\uC744 \uD138\uC5B4\uB0B4\uB824 \uD55C\uB2E4.",shape:{h:.27,w:.14,a:.8,b:.6,ped:.24,tf:.17,asym:.05,tail:"round"},colors:{back:"#344a24",side:"#7d9150",belly:"#eef0d8",fin:"#5f6e3a"},pattern:{type:"stripe",color:"#22301a",alpha:.75},fins:{dorsal:[[.3,.5,.13,.02,.4],[.52,.75,.12,.01,.6]],anal:[[.62,.8,.1,.02,.6]]},bigMouth:!0},{id:"masu",locs:["valley","glacier"],name:"\uC0B0\uCC9C\uC5B4",en:"Cherry salmon",rarity:2,len:[20,38],k:.011,power:.55,speed:1.6,stamina:.8,wary:.7,hours:[[4,10],[16,20]],zone:"far",minRod:0,price:14,desc:"\uCC28\uAC00\uC6B4 \uACC4\uACE1\uBB3C\uC5D0 \uC0AC\uB294 \uC1A1\uC5B4\uB958. \uC606\uAD6C\uB9AC\uC758 \uD0C0\uC6D0\uD615 \uD30C \uB9C8\uD06C(parr mark)\uAC00 \uC544\uB984\uB2F5\uB2E4.",shape:{h:.22,w:.12,a:.8,b:.6,ped:.2,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a5a52",side:"#b9c3b4",belly:"#f3f0ea",fin:"#8c9488"},pattern:{type:"parr",color:"#3a4a5a",alpha:.6,spots:"#2b2b2b"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"trout",locs:["valley","glacier"],name:"\uBB34\uC9C0\uAC1C\uC1A1\uC5B4",en:"Rainbow trout",rarity:2,len:[30,72],k:.012,power:.9,speed:1.7,stamina:1,wary:.5,hours:[[4,12],[15,20]],zone:"far",minRod:1,price:9,jump:.35,desc:"\uC606\uAD6C\uB9AC\uC5D0 \uBD84\uD64D\uBE5B \uBB34\uC9C0\uAC1C \uB760\uC640 \uAC80\uC740 \uC810\uC774 \uD769\uBFCC\uB824\uC838 \uC788\uB2E4. \uBE60\uB974\uACE0 \uB0A0\uB835\uD55C \uD30C\uC774\uD130.",shape:{h:.23,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#3e5640",side:"#c0c6b0",belly:"#f2efe8",fin:"#8a8f78"},pattern:{type:"spots",color:"#1e1e1e",band:"#e0708a",density:1},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"mandarin",locs:["lake","valley"],name:"\uC3D8\uAC00\uB9AC",en:"Mandarin fish",rarity:3,len:[20,52],k:.016,power:.95,speed:1.2,stamina:1.1,wary:.85,hours:[[18,24],[0,6]],zone:"mid",minRod:1,price:30,desc:"\uD45C\uBC94\uCC98\uB7FC \uC5BC\uB8E9\uC9C4 \uBB34\uB2AC\uB97C \uAC00\uC9C4 '\uBBFC\uBB3C\uC758 \uC81C\uC655'. \uACBD\uACC4\uC2EC\uC774 \uAC15\uD574 \uCC54\uC9C8 \uD0C0\uC774\uBC0D\uC774 \uB9E4\uC6B0 \uC9E7\uB2E4.",shape:{h:.3,w:.14,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#6a5a28",side:"#cdb062",belly:"#f2e6bc",fin:"#a08a40"},pattern:{type:"leopard",color:"#2a2212",alpha:.85},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0},{id:"catfish",locs:["lake"],name:"\uBA54\uAE30",en:"Far Eastern catfish",rarity:3,len:[40,105],k:.008,power:1.25,speed:.8,stamina:1.6,wary:.2,hours:[[19,24],[0,5]],zone:"mid",minRod:1,price:10,desc:"\uB113\uC801\uD55C \uBA38\uB9AC\uC640 \uAE34 \uC218\uC5FC\uC744 \uAC00\uC9C4 \uC57C\uD589\uC131 \uD3EC\uC2DD\uC790. \uBB35\uC9C1\uD558\uAC8C \uBC14\uB2E5\uC73C\uB85C \uD30C\uACE0\uB4E0\uB2E4.",shape:{h:.17,w:.17,a:.55,b:.5,ped:.15,tf:.12,asym:-.25,tail:"round",flatHead:!0},colors:{back:"#2e3028",side:"#5b5c4c",belly:"#d8d4c4",fin:"#3a3a32"},pattern:{type:"mottle",color:"#1f2018",alpha:.5,scales:0},fins:{dorsal:[[.25,.3,.06,.01,.5]],anal:[[.4,.98,.06,0,1]]},barbels:{n:4,len:.28},swimEel:.35},{id:"snakehead",locs:["lake"],name:"\uAC00\uBB3C\uCE58",en:"Snakehead",rarity:3,len:[50,95],k:.01,power:1.35,speed:1.2,stamina:1.4,wary:.4,hours:[[0,24]],zone:"near",minRod:2,price:12,jump:.2,desc:"\uBC40\uCC98\uB7FC \uAE34 \uBAB8\uACFC \uC5BC\uB8E9\uBB34\uB2AC\uB97C \uAC00\uC9C4 \uACF5\uACA9\uC801\uC778 \uD3EC\uC2DD\uC790. \uC5C4\uCCAD\uB09C \uC21C\uAC04 \uD798\uC744 \uB0B8\uB2E4.",shape:{h:.17,w:.13,a:.6,b:.45,ped:.3,tf:.12,asym:0,tail:"round"},colors:{back:"#2c3326",side:"#7c7e60",belly:"#dcd8c0",fin:"#45483a"},pattern:{type:"blotch",color:"#181a12",alpha:.8},fins:{dorsal:[[.28,.98,.07,0,1]],anal:[[.5,.98,.06,0,1]]},swimEel:.4},{id:"eel",locs:["lake","valley"],name:"\uBC40\uC7A5\uC5B4",en:"Japanese eel",rarity:3,len:[50,105],k:.0035,power:.9,speed:1.1,stamina:1.3,wary:.5,hours:[[20,24],[0,4]],zone:"far",minRod:1,price:40,desc:"\uAE4A\uC740 \uBC14\uB2E4\uC5D0\uC11C \uD0DC\uC5B4\uB098 \uAC15\uC744 \uAC70\uC2AC\uB7EC \uC624\uB974\uB294 \uC2E0\uBE44\uD55C \uBB3C\uACE0\uAE30. \uAFC8\uD2C0\uB300\uBA70 \uC904\uC744 \uAC10\uB294\uB2E4.",shape:{h:.075,w:.07,a:.45,b:.25,ped:.35,tf:0,asym:0,tail:"none"},colors:{back:"#232a20",side:"#4b5534",belly:"#e8e2c0",fin:"#3e4a30"},pattern:{type:"none",scales:0},fins:{dorsal:[[.35,1,.035,0,1]],anal:[[.48,1,.03,0,1]]},swimEel:1},{id:"salmon",locs:["sea"],aspect:"\uADC0\uD5A5\uC758 \uBCF8\uB2A5: \uD0DC\uC5B4\uB09C \uAC15\uC758 \uB0C4\uC0C8\uB97C \uAE30\uC5B5\uD574 \uC218\uCC9C km\uB97C \uD5E4\uC5C4\uCCD0 \uB3CC\uC544\uC628\uB2E4.",name:"\uC5F0\uC5B4",en:"Chum salmon",rarity:4,len:[60,100],k:.011,power:1.6,speed:1.8,stamina:1.5,wary:.5,hours:[[4,10],[16,19]],zone:"far",minRod:2,price:16,jump:.3,desc:"\uACE0\uD5A5\uC758 \uAC15\uC73C\uB85C \uB3CC\uC544\uC628 \uC740\uBE5B \uC5EC\uD589\uC790. \uD3ED\uBC1C\uC801\uC778 \uC9C8\uC8FC\uB85C \uC904\uC744 \uD480\uC5B4\uB0B8\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"fork"},colors:{back:"#334a5a",side:"#b7c2c8",belly:"#f6f6f4",fin:"#5c6c74"},pattern:{type:"bars",color:"#7a4a5a",count:6,alpha:.3,wavy:!0},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"sturgeon",locs:["glacier"],aspect:"\uACE0\uB300\uC758 \uAC11\uC8FC: 1\uC5B5 \uB144 \uB3D9\uC548 \uBCC0\uD558\uC9C0 \uC54A\uC740 \uBF08\uD310\uC774 \uBAA8\uB4E0 \uBC14\uB298\uC744 \uD295\uACA8\uB0B8\uB2E4.",name:"\uCCA0\uAC11\uC0C1\uC5B4",en:"Sturgeon",rarity:5,len:[100,240],k:.0065,power:2.6,speed:.9,stamina:2.4,wary:.35,hours:[[0,24]],zone:"far",minRod:3,price:20,desc:"\uACF5\uB8E1 \uC2DC\uB300\uBD80\uD130 \uC0B4\uC544\uC628 \uAC11\uC637 \uBB3C\uACE0\uAE30. \uB4F1\uACFC \uC606\uAD6C\uB9AC\uC5D0 \uBF08\uD310\uC774 \uC904\uC9C0\uC5B4 \uC788\uB2E4. \uCD5C\uACE0\uAE09 \uB09A\uC2EF\uB300\uAC00 \uD544\uC694\uD558\uB2E4.",shape:{h:.13,w:.13,a:1.15,b:.7,ped:.18,tf:.16,asym:-.15,tail:"hetero",snout:!0},colors:{back:"#3e4850",side:"#7a8890",belly:"#e4e6e2",fin:"#4e5a62"},pattern:{type:"none",scales:0},fins:{dorsal:[[.72,.84,.09,.03,.5]],anal:[[.74,.84,.07,.03,.5]]},barbels:{n:4,len:.05,under:!0},scutes:!0},{id:"koi",locs:["lake"],aspect:"\uD669\uAE08\uC758 \uCD95\uBCF5: \uC774 \uBB3C\uACE0\uAE30\uB97C \uBCF8 \uB09A\uC2DC\uAFBC\uC5D0\uAC8C\uB294 \uC77C \uB144 \uB0B4\uB0B4 \uD589\uC6B4\uC774 \uB530\uB978\uB2E4\uACE0 \uC804\uD574\uC9C4\uB2E4.",name:"\uD669\uAE08 \uBE44\uB2E8\uC789\uC5B4",en:"Golden koi",rarity:5,len:[50,92],k:.016,power:1.4,speed:.9,stamina:1.6,wary:.6,hours:[[5,8],[17,20]],zone:"mid",minRod:2,price:120,desc:"\uD574\uB730\uB158\uACFC \uD574\uC9C8\uB158\uC5D0\uB9CC \uBAA8\uC2B5\uC744 \uB4DC\uB7EC\uB0B8\uB2E4\uB294 \uD638\uC218\uC758 \uC804\uC124. \uAE08\uBE5B \uBE44\uB298\uC774 \uD587\uBE5B\uC5D0 \uBC18\uC9DD\uC778\uB2E4.",shape:{h:.29,w:.15,a:.85,b:.6,ped:.22,tf:.2,asym:.1,tail:"fork"},colors:{back:"#f0a020",side:"#ffd24a",belly:"#fff4cc",fin:"#ffcf6a"},pattern:{type:"koi",color:"#e0401c",alpha:.95,scales:1.2},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.05},metallic:!0},{id:"minnow",name:"\uBC84\uB4E4\uCE58",en:"Chinese minnow",rarity:1,locs:["valley"],len:[6,14],k:.01,power:.15,speed:1.3,stamina:.5,wary:.5,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"1\uAE09\uC218 \uACC4\uACE1\uC758 \uD130\uC90F\uB300\uAC10. \uBC14\uC704 \uD2C8\uC744 \uC7AC\uBE60\uB974\uAC8C \uC624\uAC00\uBA70 \uBB34\uC5C7\uC774\uB4E0 \uCABC\uC544 \uBA39\uB294\uB2E4.",shape:{h:.2,w:.12,a:.75,b:.65,ped:.25,tf:.18,asym:.03,tail:"fork"},colors:{back:"#5a5a40",side:"#a39a72",belly:"#e8e2cc",fin:"#8a8460"},pattern:{type:"mottle",color:"#2e2a1c",alpha:.45,scales:.5},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]}},{id:"aucha",name:"\uAEBD\uC9C0",en:"Korean aucha perch",rarity:1,locs:["valley"],len:[10,22],k:.02,power:.35,speed:1.1,stamina:.8,wary:.4,hours:[[5,10],[16,22]],zone:"near",minRod:0,price:7,desc:"\uD55C\uAD6D\uC5D0\uB9CC \uC0AC\uB294 \uACE0\uC720\uC885. \uC544\uAC00\uBBF8 \uB69C\uAED1\uC758 \uD478\uB978 \uD14C\uB450\uB9AC \uBC18\uC810\uC774 \uB208\uCC98\uB7FC \uBCF4\uC778\uB2E4.",shape:{h:.32,w:.13,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#4a4030",side:"#8a7a58",belly:"#d8ccaa",fin:"#6a5a3e"},pattern:{type:"bars",color:"#2a2418",count:8,alpha:.5,gillSpot:"#1e3a5a"},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0},{id:"lenok",name:"\uC5F4\uBAA9\uC5B4",en:"Manchurian trout",rarity:4,locs:["valley"],len:[30,72],k:.011,power:1.15,speed:1.6,stamina:1.3,wary:.65,hours:[[4,10],[16,20]],zone:"far",minRod:1,price:26,desc:"\uB208\uC5D0 \uC5F4\uC774 \uB9CE\uC544 \uCC28\uAC00\uC6B4 \uBB3C\uC744 \uCC3E\uC544 \uB2E4\uB2CC\uB2E4\uB294 \uACC4\uACE1\uC758 \uC740\uC790. \uAE4A\uC740 \uC18C(\u6CBC)\uC5D0\uB9CC \uBAA8\uC2B5\uC744 \uB4DC\uB7EC\uB0B8\uB2E4.",aspect:"\uB0C9\uB958\uC758 \uC218\uD638\uC790: \uC218\uC628\uC774 20\uB3C4\uB97C \uB118\uB294 \uBB3C\uC5D0\uB294 \uACB0\uCF54 \uBA38\uBB34\uB974\uC9C0 \uC54A\uB294\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a3a2e",side:"#b08a6a",belly:"#efe4d4",fin:"#9a6a4e"},pattern:{type:"spots",color:"#1a1410",density:.6,band:"#c06a5a"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"mackerel",name:"\uACE0\uB4F1\uC5B4",en:"Chub mackerel",rarity:1,locs:["sea"],len:[20,45],k:.009,power:.45,speed:1.9,stamina:.7,wary:.3,hours:[[4,11],[15,21]],zone:"mid",minRod:0,price:6,desc:"\uB4F1\uC758 \uD478\uB978 \uBB3C\uACB0\uBB34\uB2AC\uAC00 \uD2B9\uC9D5\uC778 \uAD6D\uBBFC \uC0DD\uC120. \uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uBE60\uB974\uAC8C \uD68C\uC720\uD55C\uB2E4.",shape:{h:.2,w:.13,a:.8,b:.6,ped:.14,tf:.2,asym:.03,tail:"fork"},colors:{back:"#1f5a6a",side:"#9ab8c0",belly:"#f4f6f6",fin:"#4a6a70"},pattern:{type:"mackerel",color:"#0e2a30",alpha:.85,scales:0},fins:{dorsal:[[.3,.45,.1,.02,.4],[.58,.68,.08,.02,.5]],anal:[[.6,.7,.07,.02,.5]]},metallic:!0},{id:"rockfish",name:"\uC6B0\uB7ED",en:"Korean rockfish",rarity:1,locs:["sea"],len:[18,45],k:.022,power:.55,speed:.8,stamina:.9,wary:.2,hours:[[0,24]],zone:"near",minRod:0,price:8,desc:"\uBC29\uD30C\uC81C \uD14C\uD2B8\uB77C\uD3EC\uB4DC \uC0AC\uC774\uC5D0 \uC228\uC5B4 \uC0AC\uB294 \uC870\uD53C\uBCFC\uB77D. \uD070 \uC785\uC73C\uB85C \uBBF8\uB07C\uB97C \uB365\uC11D \uBB38\uB2E4.",shape:{h:.32,w:.16,a:.8,b:.55,ped:.25,tf:.16,asym:.05,tail:"round"},colors:{back:"#3a3530",side:"#6a625a",belly:"#cfc6ba",fin:"#4a4440"},pattern:{type:"mottle",color:"#1e1a16",alpha:.6},fins:{dorsal:[[.2,.55,.14,.01,.6],[.56,.78,.12,.01,.6]],anal:[[.62,.8,.11,.02,.6]]},bigMouth:!0},{id:"blackbream",name:"\uAC10\uC131\uB3D4",en:"Black seabream",rarity:2,locs:["sea"],len:[25,55],k:.02,power:.85,speed:1.1,stamina:1.2,wary:.75,hours:[[4,9],[16,21]],zone:"mid",minRod:1,price:14,desc:"\uAC2F\uBC14\uC704 \uB09A\uC2DC\uAFBC\uB4E4\uC758 \uB85C\uB9DD. \uC608\uBBFC\uD574\uC11C \uCC0C\uB97C \uC0B4\uC9DD \uAC74\uB4DC\uB9AC\uACE0 \uC0AC\uB77C\uC9C0\uAE30 \uC77C\uC464\uB2E4.",shape:{h:.38,w:.14,a:.8,b:.55,ped:.2,tf:.17,asym:.05,tail:"fork"},colors:{back:"#3a4048",side:"#8a929a",belly:"#d8dce0",fin:"#2e3238"},pattern:{type:"bars",color:"#2a3038",count:6,alpha:.25,scales:1.1},fins:{dorsal:[[.25,.75,.13,.01,.6]],anal:[[.62,.8,.1,.02,.5]]}},{id:"seabass",name:"\uB18D\uC5B4",en:"Japanese seabass",rarity:2,locs:["sea"],len:[40,100],k:.01,power:1,speed:1.5,stamina:1.1,wary:.45,hours:[[17,24],[0,6]],zone:"near",minRod:1,price:10,jump:.45,desc:"\uBC24\uC758 \uBC29\uD30C\uC81C\uB97C \uC9C0\uBC30\uD558\uB294 \uC740\uBE5B \uD3EC\uC2DD\uC790. \uAC78\uB9AC\uBA74 \uC218\uBA74\uC744 \uBC15\uCC28\uACE0 \uBC14\uB298\uD138\uC774\uB97C \uD55C\uB2E4.",shape:{h:.22,w:.12,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"fork"},colors:{back:"#4a5a60",side:"#c4ccd0",belly:"#f4f4f2",fin:"#6a7478"},pattern:{type:"spots",color:"#2a3034",density:.2},fins:{dorsal:[[.3,.5,.12,.02,.4],[.52,.72,.1,.01,.6]],anal:[[.62,.78,.09,.02,.6]]},bigMouth:!0,metallic:!0},{id:"redbream",name:"\uCC38\uB3D4",en:"Red seabream",rarity:3,locs:["sea"],len:[30,90],k:.02,power:1.3,speed:1.3,stamina:1.4,wary:.5,hours:[[5,11],[15,19]],zone:"far",minRod:2,price:22,desc:"\uBC14\uB2E4\uC758 \uC5EC\uC655. \uBD89\uC740 \uBE44\uB2E8 \uAC19\uC740 \uBAB8\uC5D0 \uC0AC\uD30C\uC774\uC5B4\uBE5B \uC810\uC774 \uD769\uBFCC\uB824\uC838 \uC788\uB2E4.",shape:{h:.4,w:.14,a:.85,b:.55,ped:.2,tf:.17,asym:.08,tail:"fork"},colors:{back:"#c8505a",side:"#f09090",belly:"#f8e0e0",fin:"#e07a80"},pattern:{type:"spots",color:"#5ab0e8",density:.35},fins:{dorsal:[[.25,.75,.13,.01,.6]],anal:[[.62,.8,.1,.02,.5]]},metallic:!0},{id:"flounder",name:"\uAD11\uC5B4",en:"Olive flounder",rarity:3,locs:["sea"],len:[35,90],k:.013,power:1.1,speed:.9,stamina:1.3,wary:.55,hours:[[0,24]],zone:"mid",minRod:1,price:24,desc:"\uBAA8\uB798 \uBC14\uB2E5\uC5D0 \uB0A9\uC791 \uC5CE\uB4DC\uB824 \uBA39\uC774\uB97C \uAE30\uB2E4\uB9AC\uB294 \uB119\uCE58. \uB450 \uB208\uC774 \uBAB8 \uD55C\uCABD\uC5D0 \uBAB0\uB824 \uC788\uB2E4.",shape:{h:.5,w:.06,a:.9,b:.5,ped:.15,tf:.12,asym:0,tail:"round",flat:!0},colors:{back:"#6a5a42",side:"#7a6a50",belly:"#f2f0ea",fin:"#6a5a42"},pattern:{type:"mottle",color:"#3a2e20",alpha:.6,scales:0},fins:{dorsal:[[.08,.97,.06,0,1]],anal:[[.3,.97,.06,0,1]]}},{id:"tuna",name:"\uCC38\uB2E4\uB791\uC5B4",en:"Pacific bluefin tuna",rarity:5,locs:["sea"],len:[120,280],k:.015,power:3.2,speed:2.2,stamina:2.6,wary:.4,hours:[[5,10],[16,19]],zone:"far",minRod:3,price:40,desc:"\uC2DC\uC18D 70km\uB85C \uBC14\uB2E4\uB97C \uAC00\uB974\uB294 \uC0B4\uC544\uC788\uB294 \uD0C4\uD658. \uBAA8\uB4E0 \uBC14\uB2E4 \uB09A\uC2DC\uAFBC\uC758 \uCD5C\uC885 \uBAA9\uD45C.",aspect:"\uC2EC\uD574\uC758 \uD3ED\uAD70: \uAC78\uB9B0 \uC21C\uAC04\uBD80\uD130 \uC904\uC774 \uBE44\uBA85\uC744 \uC9C0\uB974\uBA70 \uD480\uB824 \uB098\uAC04\uB2E4.",shape:{h:.27,w:.2,a:.9,b:.55,ped:.1,tf:.2,asym:.05,tail:"fork"},colors:{back:"#16224a",side:"#7c8aa0",belly:"#eef0f4",fin:"#2a3a5a"},pattern:{type:"none",scales:0},fins:{dorsal:[[.32,.45,.12,.03,.3],[.55,.62,.12,.04,.2]],anal:[[.58,.64,.11,.04,.2]]},metallic:!0},{id:"smelt",name:"\uBE59\uC5B4",en:"Pond smelt",rarity:1,locs:["glacier"],len:[6,15],k:.006,power:.12,speed:1.4,stamina:.4,wary:.3,hours:[[0,24]],zone:"near",minRod:0,price:5,desc:"\uC5BC\uC74C \uBC11 \uCC28\uAC00\uC6B4 \uBB3C\uC744 \uBB34\uB9AC\uC9C0\uC5B4 \uB2E4\uB2C8\uB294 \uD22C\uBA85\uD55C \uC740\uBE5B \uBB3C\uACE0\uAE30.",shape:{h:.17,w:.1,a:.75,b:.65,ped:.2,tf:.18,asym:.02,tail:"fork"},colors:{back:"#9ab0b0",side:"#dfe8e8",belly:"#f8fafa",fin:"#c8d4d4"},pattern:{type:"spots",color:"#556066",density:.05,band:"#b8d8e8",scales:.4},fins:{dorsal:[[.42,.54,.1,.03,.35]],anal:[[.62,.78,.08,.03,.35]],adipose:!0},metallic:!0},{id:"char",name:"\uACE4\uB4E4\uB9E4\uAE30",en:"Arctic char",rarity:3,locs:["glacier"],len:[25,62],k:.011,power:.95,speed:1.4,stamina:1.2,wary:.6,hours:[[18,24],[0,8]],zone:"far",minRod:1,price:28,desc:"\uBE59\uD558\uAE30\uBD80\uD130 \uC0B4\uC544\uB0A8\uC740 \uB0C9\uC218\uC131 \uC5F0\uC5B4\uACFC. \uB178\uC744\uCC98\uB7FC \uBD89\uC740 \uBC30\uAC00 \uC5BC\uC74C\uBB3C \uC18D\uC5D0\uC11C \uBE5B\uB09C\uB2E4.",shape:{h:.23,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#3a4a44",side:"#8a9a8e",belly:"#f0a070",fin:"#e07a4a"},pattern:{type:"spots",color:"#f0d0a0",density:.6},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}}],Fi=[{id:0,name:"\uB300\uB098\uBB34 \uB09A\uC2EF\uB300",power:1,reel:2.4,tolerance:.55,price:0,color:"#c8a45a",desc:"\uAC00\uBCCD\uACE0 \uC190\uB9DB\uC774 \uC88B\uC740 \uC785\uBB38\uC6A9."},{id:1,name:"\uCE74\uBCF8 \uB09A\uC2EF\uB300",power:1.6,reel:3,tolerance:.7,price:250,color:"#2b2f36",desc:"\uC789\uC5B4\xB7\uC1A1\uC5B4\uB3C4 \uC0C1\uB300\uD560 \uC218 \uC788\uB294 \uD2BC\uD2BC\uD55C \uB09A\uC2EF\uB300."},{id:2,name:"\uD504\uB85C \uB8E8\uC5B4\uB300",power:2.4,reel:3.6,tolerance:.85,price:900,color:"#1f4fa0",desc:"\uB300\uBB3C \uC804\uC6A9. \uAC15\uD55C \uB4DC\uB799\uACFC \uBE60\uB978 \uB9B4."},{id:3,name:"\uC804\uC124\uC758 \uB09A\uC2EF\uB300",power:3.6,reel:4.2,tolerance:1,price:3e3,color:"#d4a017",desc:"\uCCA0\uAC11\uC0C1\uC5B4\uB3C4 \uB04C\uC5B4\uB0BC \uC218 \uC788\uB294 \uAFC8\uC758 \uC7A5\uBE44."}];function gh(i,t){return i.hours.some(([e,n])=>t>=e&&t<n)}var Bd=[{id:"value",w:10,range:[10,30],text:i=>`\uD310\uB9E4 \uAC00\uCE58 <em>+${i}%</em>`,mult:i=>1+i/100},{id:"shine",w:8,range:[5,25],text:i=>`\uBE44\uB298 \uAD11\uD0DD <em>+${i}%</em>`,mult:i=>1+i/100},{id:"fresh",w:8,range:[5,20],text:i=>`\uC120\uB3C4 <em>+${i}%</em>`,mult:i=>1+i/100},{id:"fat",w:6,range:[5,30],text:i=>`\uC9C0\uBC29 \uD568\uB7C9 <em>+${i}%</em>`,mult:i=>1+i/200},{id:"fight",w:8,range:[40,100],text:i=>`\uD22C\uC9C0 <em>${i}</em>`,mult:i=>1+(i-40)/400},{id:"age",w:7,range:[2,25],text:i=>`\uCD94\uC815 \uB098\uC774 <em>${i}\uB144</em>`,mult:i=>1+i/200},{id:"speed",w:6,range:[8,24],text:i=>`\uD5E4\uC5C4 \uC18D\uB3C4 <em>+${i}%</em>`,mult:()=>1.05},{id:"roe",w:3,range:null,text:()=>"\uC54C\uC744 \uBC34 \uAC1C\uCCB4 <em>(\uAC00\uCE58 +25%)</em>",mult:()=>1.25},{id:"scar",w:5,range:[5,15],bad:!0,text:i=>`\uC9C0\uB290\uB7EC\uBBF8 \uC190\uC0C1 <em>-${i}%</em>`,mult:i=>1-i/100}],Jv=[0,1,2,3,3,4],Kv=[0,1,1.6,2.5,4,7],Qv=(i,t)=>Math.round(i+Math.random()*(t-i));function Od(i){let t=Math.random()<(i.rarity>=3?.05:.025),e=Jv[i.rarity],n=Bd.slice(),s=[];for(let r=0;r<e&&n.length;r++){let a=n.reduce((d,f)=>d+f.w,0),o=Math.random()*a,l=0;for(;l<n.length-1&&(o-=n[l].w,!(o<=0));l++);let c=n.splice(l,1)[0],h=!c.bad&&c.range&&(t||Math.random()<.1),u=c.range?h?Math.round(c.range[1]*1.5):Qv(c.range[0],c.range[1]):0;s.push({id:c.id,v:u,g:!!h})}return{affixes:s,ancient:t}}function zd(i){return Bd.find(t=>t.id===i)}function Mo(i,t){let e=Math.min(1,Math.max(0,(i.len-t.len[0])/(t.len[1]-t.len[0]))),n=t.price*(.7+1.3*e)*Kv[t.rarity];for(let o of i.affixes){let l=zd(o.id);l&&(n*=l.mult(o.v))}i.ancient&&(n*=2);let s=Math.pow(e,1/1.7),r=Math.max(1,Math.round((1-s)*100)),a=Math.min(999,Math.round(100+t.rarity*120+e*200+(i.ancient?100:0)));return{value:Math.max(1,Math.round(n)),top:r,power:a,sizeF:e}}function jv(i){return i>=1e3?(i/1e3).toFixed(2)+" kg":Math.round(i)+" g"}function ty(i){let t=Math.floor(i),e=Math.floor((i-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function bo(i,t,e={}){let n=ci[t.rarity],s=Mo(i,t),r=is(i.loc),a=r.water==="sea"?"\uBC14\uB2E4 \uBB3C\uACE0\uAE30":"\uBBFC\uBB3C\uACE0\uAE30",o=t.k*i.len**3,l="\u25C6".repeat(Math.min(5,Math.max(1,Math.round(t.power*1.6)))).padEnd(5,"\u25C7"),c=i.affixes.map(d=>{let f=zd(d.id);if(!f)return"";let g=f.range&&!d.g?` <span class="rng">[${f.range[0]} - ${f.range[1]}]</span>`:"";return`<li class="${f.bad?"bad":""} ${d.g?"greater":""}"><i>${d.g?"\u272A":"\u25C6"}</i>${f.text(d.v)}${g}</li>`}).join(""),h=t.aspect?`<div class="aspect ${t.rarity===5?"unique":""}"><i>\u2726</i> ${t.aspect.replace(/^([^:]+):/,"<b>$1</b>:")}</div>`:"",u=e.badge?`<div class="badge">${e.badge}</div>`:"";return`<div class="d4 ${i.ancient?"ancient":""}" style="--rc:${n.color}">
    <div class="hdr">
      ${u}
      <div class="nm">${i.ancient?'<span class="anc">\uACE0\uB300\uC758</span> ':""}${t.name}</div>
      <div class="ty">${i.ancient?"\uACE0\uB300 ":""}${n.name} ${a}</div>
      <div class="ip"><b>${s.power}</b> \uBB3C\uACE0\uAE30 \uD30C\uC6CC</div>
    </div>
    <div class="bd">
      <div class="big">${i.len.toFixed(1)}<span> cm</span></div>
      <div class="bigsub">\uAE38\uC774 \xB7 \uC0C1\uC704 ${s.top}% \uD06C\uAE30</div>
      <ul class="base">
        <li><i>\u25C6</i>\uBB34\uAC8C <em>${jv(o)}</em></li>
        <li><i>\u25C6</i>\uD798 <em class="dots">${l}</em></li>
        <li><i>\u25C6</i>\uC11C\uC2DD\uC9C0 <em>${r.name}</em></li>
      </ul>
      ${c?`<div class="sep"></div><ul class="aff">${c}</ul>`:""}
      ${h}
      <div class="sep"></div>
      <div class="flavor">\u201C${t.desc}\u201D</div>
      <div class="ft">
        ${t.minRod>0?`<div class="req">\uD544\uC694 \uC7A5\uBE44: ${Fi[t.minRod].name}</div>`:""}
        <div class="row"><span>\uD310\uB9E4 \uAC00\uCE58</span><span class="gold">${s.value.toLocaleString()} <b class="coin"></b></span></div>
        <div class="row dim"><span>${t.en}</span><span>${i.hour!==void 0?ty(i.hour):""}</span></div>
      </div>
      ${e.footer||""}
    </div>
  </div>`}var So=class extends Pn{constructor(){super();let t=new ae;t.deleteAttribute("uv");let e=new Tt({side:Me}),n=new Tt,s=new Xs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new j(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new j(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new j(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new j(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new j(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new j(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new j(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new j(t,Ks(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new j(t,Ks(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new j(t,Ks(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new j(t,Ks(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new j(t,Ks(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new j(t,Ks(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ks(i){let t=new Ye;return t.color.setScalar(i),t}var vn=4.2,Ae=2.3,yn=2,wo=class{constructor(){this.scene=new Pn,this.scene.background=new et("#0b1016"),this.camera=new Te(45,1,.1,100),this.yaw=0,this.pitch=.08,this.dist=5.4,this.fish=[],this.time=0,this.build()}build(){let t=this.scene;t.add(new Li("#bfe6ff","#20262c",.9));let e=new zn("#ffffff",2.4);e.position.set(.5,6,2),t.add(e);let n=new zn("#9fd8ff",.8);n.position.set(0,1,6),t.add(n);let s=new Tt({color:"#3a2a1e",roughness:.7}),r=new j(new ae(vn+.5,1.2,yn+.4),s);r.position.y=-Ae/2-.68,t.add(r);let a=new Tt({color:"#15181c",roughness:.4,metalness:.5}),o=new j(new ae(vn+.2,.12,yn+.2),a);o.position.y=Ae/2+.08,t.add(o);let l=new j(new ae(vn+.2,.1,yn+.2),a);l.position.y=-Ae/2-.05,t.add(l);let c=new j(new en(vn*.9,yn*.6),new Ye({color:"#eaffff"}));c.rotation.x=Math.PI/2,c.position.y=Ae/2+.015,t.add(c);let h=new j(new ae(vn,Ae,yn),new Tt({color:"#2d7f9a",transparent:!0,opacity:.35,side:Me,roughness:.1,depthWrite:!1}));t.add(h);let u=document.createElement("canvas");u.width=4,u.height=256;let d=u.getContext("2d"),f=d.createLinearGradient(0,0,0,256);f.addColorStop(0,"#5ec4dc"),f.addColorStop(.6,"#1d6a86"),f.addColorStop(1,"#0c3446"),d.fillStyle=f,d.fillRect(0,0,4,256);let g=new $e(u);g.colorSpace=ye;let x=new j(new en(vn,Ae),new Ye({map:g}));x.position.z=-yn/2+.01,t.add(x),this.glass=new j(new ae(vn+.04,Ae+.04,yn+.04),new Tt({color:"#d8f4ff",transparent:!0,opacity:.07,roughness:.02,metalness:.4,depthWrite:!1})),this.glass.renderOrder=10,t.add(this.glass);let m=new en(vn,yn,40,20);m.rotateX(-Math.PI/2);let p=m.attributes.position;for(let B=0;B<p.count;B++){let z=p.getX(B),q=p.getZ(B);p.setY(B,Math.sin(z*2.1)*.04+Math.cos(q*3+z)*.03-q*.06)}m.computeVertexNormals();let v=new j(m,new Tt({color:"#d8c49a",roughness:1}));v.position.y=-Ae/2+.12,t.add(v);let _=new Tt({color:"#6a6a66",roughness:.9,flatShading:!0});for(let[B,z,q]of[[-1.5,-.5,.35],[-1.15,-.65,.22],[1.4,-.55,.4],[.6,-.7,.18],[1.75,.3,.2]]){let H=new j(new Hs(q,0),_);H.position.set(B,-Ae/2+.1+q*.5,z),H.rotation.set(Math.random(),Math.random(),Math.random()),H.scale.y=.7,t.add(H)}let y=new j(new Ce(.06,.1,1.6,7),new Tt({color:"#5a4030",roughness:1}));y.position.set(-.2,-Ae/2+.3,-.6),y.rotation.set(.2,.4,1.2),t.add(y),this.plantU={uTime:{value:0}};let P=new Tt({color:"#ffffff",side:xe,roughness:.7,vertexColors:!0});P.onBeforeCompile=B=>{B.uniforms.uTime=this.plantU.uTime,B.vertexShader=`uniform float uTime;
`+B.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         float k = max(position.y, 0.0);
         transformed.x += sin(uTime * 1.3 + position.x * 4.0 + position.z * 3.0) * 0.08 * k * k;
         transformed.z += cos(uTime * 1.1 + position.x * 3.0) * 0.05 * k * k;`)};let E=[],T=new et,C=(B,z,q,H)=>{let Y=new en(.07,q,1,6);Y.translate(0,q/2,0),Y.rotateY(Math.random()*3),Y.translate(B,0,z);let W=[];for(let at=0;at<Y.attributes.position.count;at++)T.setHSL(H,.55,.22+Y.attributes.position.getY(at)*.12),W.push(T.r,T.g,T.b);Y.setAttribute("color",new Rt(W,3)),E.push(Y)};for(let[B,z,q,H]of[[-1.7,.2,14,.3],[1,-.6,18,.33],[-.6,-.75,10,.27],[1.85,-.2,9,.02],[.2,.55,6,.32]])for(let Y=0;Y<q;Y++)C(B+(Math.random()-.5)*.4,z+(Math.random()-.5)*.3,.5+Math.random()*1.2,H);let S=ey(E),M=new j(S,P);M.position.y=-Ae/2+.1,t.add(M),this.bubbleN=90,this.bubblePos=new Float32Array(this.bubbleN*3);for(let B=0;B<this.bubbleN;B++)this.resetBubble(B,!0);let I=new Ht;I.setAttribute("position",new Qt(this.bubblePos,3)),this.bubbles=new oi(I,new On({size:.05,map:Zs(),transparent:!0,depthWrite:!1,color:"#e8ffff"})),t.add(this.bubbles);let O=new j(new en(30,30),new Tt({color:"#16120e",roughness:.9}));O.rotation.x=-Math.PI/2,O.position.y=-Ae/2-1.28,t.add(O)}resetBubble(t,e){let n=t%3===0?[-1.65,-.3]:t%3===1?[1.5,-.5]:[(Math.random()-.5)*vn*.8,(Math.random()-.5)*yn*.6];this.bubblePos[t*3]=n[0]+(Math.random()-.5)*.08,this.bubblePos[t*3+1]=e?-Ae/2+Math.random()*Ae:-Ae/2+.15,this.bubblePos[t*3+2]=n[1]+(Math.random()-.5)*.08}setFish(t){for(let e of this.fish)this.scene.remove(e.group),li(e);this.fish=t.map((e,n)=>{let s=ns(e.sp,e.len);s.uniforms.uTintOn.value=0;let r=Math.min(1.35,Math.max(.3,.32+s.lenM*.45));return s.group.scale.setScalar(r),s.dispLen=r,s.index=n,s.group.position.set((Math.random()-.5)*(vn-r-.4),(Math.random()-.4)*(Ae-.8),(Math.random()-.5)*(yn-.6)),s.flat=!!e.sp.shape.flat,s.data={heading:Math.random()*6.28,target:this.randomPoint(r,s.flat),speed:.25+Math.random()*.2,pause:0},s.group.traverse(a=>{a.userData.fishIndex=n}),this.scene.add(s.group),s})}randomPoint(t,e=!1){return new A((Math.random()-.5)*(vn-t-.4),-Ae/2+.35+Math.random()*(Ae-.8)*(e?.2:1),(Math.random()-.5)*(yn-.7))}resize(t,e){this.camera.aspect=t/e,this.camera.fov=t/e<1.3?60:45,this.camera.updateProjectionMatrix()}rotate(t,e){this.yaw=Math.max(-.9,Math.min(.9,this.yaw-t*.005)),this.pitch=Math.max(-.2,Math.min(.5,this.pitch+e*.004))}zoom(t){this.dist=Math.max(3.6,Math.min(9,this.dist*(1+t)))}pick(t,e){let n=new co;n.setFromCamera(new tt(t,e),this.camera);let s=n.intersectObjects(this.fish.map(r=>r.group),!0);return s.length?s[0].object.userData.fishIndex:-1}update(t){this.time+=t,this.plantU.uTime.value=this.time;for(let n of this.fish){let s=n.data,r=n.group.position,a=s.target;s.pause>0&&(s.pause-=t);let o=a.x-r.x,l=a.y-r.y,c=a.z-r.z,h=Math.hypot(o,c),d=Math.atan2(-c,o)-s.heading;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;s.heading+=Math.max(-1.2*t,Math.min(1.2*t,d));let f=s.pause>0?.03:s.speed*(.4+Math.min(1,h));r.x+=Math.cos(s.heading)*f*t,r.z-=Math.sin(s.heading)*f*t,r.y+=Math.max(-.15,Math.min(.15,l))*t;let g=vn/2-n.dispLen*.5-.1,x=yn/2-n.dispLen*.3-.1;r.x=Math.max(-g,Math.min(g,r.x)),r.z=Math.max(-x,Math.min(x,r.z)),r.y=Math.max(-Ae/2+.3,Math.min(Ae/2-.3,r.y)),n.group.rotation.y=s.heading,n.uniforms.uBend.value+=(Math.max(-.12,Math.min(.12,-d*.25))-n.uniforms.uBend.value)*Math.min(1,t*3),n.uniforms.uFreq.value=1,n.uniforms.uTime.value+=t*(s.pause>0?3:7),n.uniforms.uAmp.value=s.pause>0?.025:.055,h<.25&&(s.target=this.randomPoint(n.dispLen,n.flat),Math.random()<.3&&(s.pause=1+Math.random()*2))}for(let n=0;n<this.bubbleN;n++)this.bubblePos[n*3+1]+=t*(.35+n%5*.08),this.bubblePos[n*3]+=Math.sin(this.time*3+n)*t*.05,this.bubblePos[n*3+1]>Ae/2-.05&&this.resetBubble(n,!1);this.bubbles.geometry.attributes.position.needsUpdate=!0;let e=this.camera;e.position.set(Math.sin(this.yaw)*this.dist*Math.cos(this.pitch),.15+Math.sin(this.pitch)*this.dist,Math.cos(this.yaw)*this.dist*Math.cos(this.pitch)),e.lookAt(0,-.1,0)}render(t){if(!this.envRT){let e=new Ri(t);this.envRT=e.fromScene(new So,.04),e.dispose(),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.55}t.render(this.scene,this.camera)}};function ey(i){let t=0;for(let l of i)t+=l.attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),r=[],a=0;for(let l of i){e.set(l.attributes.position.array,a*3),n.set(l.attributes.color.array,a*3),s.set(l.attributes.normal.array,a*3);for(let c of l.index.array)r.push(c+a);a+=l.attributes.position.count}let o=new Ht;return o.setAttribute("position",new Qt(e,3)),o.setAttribute("color",new Qt(n,3)),o.setAttribute("normal",new Qt(s,3)),o.setIndex(r),o}var un=()=>new A,Eo=class{constructor(t){this.scene=t,this.segs=24,this.radial=8,this.length=2.5;let e=(this.segs+1)*(this.radial+1),n=new Float32Array(e*3),s=[],r=this.radial+1;for(let d=0;d<this.segs;d++)for(let f=0;f<this.radial;f++){let g=d*r+f,x=g+r;s.push(g,x,g+1,x,x+1,g+1)}this.geo=new Ht,this.geo.setAttribute("position",new Qt(n,3)),this.geo.setAttribute("normal",new Qt(new Float32Array(e*3),3)),this.geo.setIndex(s),this.blankMat=new Tt({color:"#c8a45a",roughness:.35,metalness:.25}),this.blank=new j(this.geo,this.blankMat),this.blank.frustumCulled=!1,t.add(this.blank),this.handle=new j(new Ce(.03,.026,.55,12),new Tt({color:"#a8835a",roughness:.95})),t.add(this.handle),this.reel=new Oe;let a=new j(new Ce(.055,.055,.05,20),new Tt({color:"#30343a",metalness:.8,roughness:.3}));a.rotation.z=Math.PI/2,this.reel.add(a);let o=new j(new ro(.056,.006,6,20),new Tt({color:"#c0c4c8",metalness:.9,roughness:.2}));o.rotation.y=Math.PI/2,o.position.x=.027,this.reel.add(o),this.crank=new Oe;let l=new j(new ae(.008,.075,.012),new Tt({color:"#b8bcc0",metalness:.9,roughness:.25}));l.position.y=.035;let c=new j(new Ce(.012,.012,.03,10),new Tt({color:"#202020",roughness:.6}));c.rotation.z=Math.PI/2,c.position.set(.018,.07,0),this.crank.add(l,c),this.crank.position.x=.04,this.reel.add(this.crank);let h=new j(new ae(.012,.05,.02),new Tt({color:"#30343a",metalness:.7,roughness:.3}));h.position.y=.05,this.reel.add(h),t.add(this.reel),this.linePts=40;let u=new Float32Array(this.linePts*3);this.lineGeo=new Ht,this.lineGeo.setAttribute("position",new Qt(u,3)),this.lineMat=new Pr({color:"#f4f4f0",transparent:!0,opacity:.85}),this.line=new Ja(this.lineGeo,this.lineMat),this.line.frustumCulled=!1,t.add(this.line),this.tip=un(),this.base=un(),this.crankAngle=0}setColor(t){this.blankMat.color.set(t)}update(t,e,n,s,r){let a=this.length;this.base.copy(t);let o=un().subVectors(s,t),l=o.dot(e),c=o.sub(un().copy(e).multiplyScalar(l)).normalize(),h=[];for(let E=0;E<=this.segs;E++){let T=E/this.segs,C=un().copy(t).addScaledVector(e,a*T*(1-r*.18*T*T));C.addScaledVector(c,a*r*.55*T*T*T),h.push(C)}this.tip.copy(h[this.segs]);let u=this.geo.attributes.position.array,d=this.geo.attributes.normal.array,f=un(),g=un(),x=un(),m=un(),p=0;for(let E=0;E<=this.segs;E++){let T=E/this.segs,C=h[Math.max(0,E-1)],S=h[Math.min(this.segs,E+1)];f.subVectors(S,C).normalize(),g.crossVectors(f,n).normalize(),x.crossVectors(g,f).normalize();let M=.017*(1-T)+.0035*T;for(let I=0;I<=this.radial;I++){let O=I/this.radial*Math.PI*2;m.copy(g).multiplyScalar(Math.cos(O)).addScaledVector(x,Math.sin(O)),u[p]=h[E].x+m.x*M,d[p++]=m.x,u[p]=h[E].y+m.y*M,d[p++]=m.y,u[p]=h[E].z+m.z*M,d[p++]=m.z}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0;let v=new be().setFromUnitVectors(new A(0,1,0),e);this.handle.quaternion.copy(v),this.handle.position.copy(t).addScaledVector(e,-.18);let _=un().crossVectors(e,n).normalize(),y=un().crossVectors(_,e).normalize().negate();this.reel.position.copy(t).addScaledVector(e,.05).addScaledVector(y,.085);let P=new Lt().makeBasis(_,un().copy(y).negate(),un().copy(e).negate());this.reel.quaternion.setFromRotationMatrix(P),this.crank.rotation.x=this.crankAngle}updateLine(t,e,n=!0){if(this.line.visible=n,!n)return;let s=this.tip,r=s.distanceTo(t),a=Math.max(0,1-e)*(.15+r*.045),o=this.lineGeo.attributes.position.array;for(let l=0;l<this.linePts;l++){let c=l/(this.linePts-1);o[l*3]=s.x+(t.x-s.x)*c,o[l*3+1]=s.y+(t.y-s.y)*c-a*4*c*(1-c),o[l*3+2]=s.z+(t.z-s.z)*c}this.lineGeo.attributes.position.needsUpdate=!0}},To=class{constructor(t){this.group=new Oe;let e=new j(new cn(.06,16,8,0,Math.PI*2,0,Math.PI/2),new Tt({color:"#f4f4f4",roughness:.3})),n=new j(new cn(.06,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new Tt({color:"#e0281e",roughness:.3})),s=new j(new Ce(.008,.008,.16,6),new Tt({color:"#f4f4f4"}));s.position.y=.1;let r=new Tt({color:"#ff8a00",emissive:"#ff6a00",emissiveIntensity:.6}),a=new j(new cn(.018,8,6),r);a.position.y=.18,this.tipMat=r,this.group.add(e,n,s,a),t.add(this.group),this.group.visible=!1}},Ao=class{constructor(t){this.scene=t,this.max=400,this.pos=new Float32Array(this.max*3),this.col=new Float32Array(this.max*3),this.vel=new Float32Array(this.max*3),this.life=new Float32Array(this.max),this.maxLife=new Float32Array(this.max);let e=new Ht;e.setAttribute("position",new Qt(this.pos,3)),e.setAttribute("color",new Qt(this.col,3)),this.points=new oi(e,new On({size:.14,map:Zs(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ei,sizeAttenuation:!0})),this.points.frustumCulled=!1,this.points.renderOrder=8,t.add(this.points),this.next=0,this.rings=[];let n=new so(.85,1,40);n.rotateX(-Math.PI/2);for(let s=0;s<16;s++){let r=new j(n,new Ye({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}));r.visible=!1,r.renderOrder=7,r.userData={t:0,dur:1,size:1},t.add(r),this.rings.push(r)}this.ringIdx=0}splash(t,e=1,n=40){for(let s=0;s<n;s++){let r=this.next;this.next=(this.next+1)%this.max;let a=Math.random()*Math.PI*2,o=Math.random()*.15*e;this.pos[r*3]=t.x+Math.cos(a)*o,this.pos[r*3+1]=t.y+.02,this.pos[r*3+2]=t.z+Math.sin(a)*o;let l=(.5+Math.random()*1.6)*e;this.vel[r*3]=Math.cos(a)*l*.6,this.vel[r*3+1]=(1.5+Math.random()*2.5)*Math.sqrt(e),this.vel[r*3+2]=Math.sin(a)*l*.6,this.life[r]=this.maxLife[r]=.5+Math.random()*.6}this.ripple(t,e*1.4,1.4),this.ripple(t,e*.8,1)}ripple(t,e=1,n=1.6){let s=this.rings[this.ringIdx];this.ringIdx=(this.ringIdx+1)%this.rings.length,s.position.set(t.x,.04,t.z),s.userData.t=0,s.userData.dur=n,s.userData.size=e,s.visible=!0}update(t,e){for(let n=0;n<this.max;n++){if(this.life[n]<=0){this.col[n*3]=this.col[n*3+1]=this.col[n*3+2]=0;continue}this.life[n]-=t,this.vel[n*3+1]-=9.8*t,this.pos[n*3]+=this.vel[n*3]*t,this.pos[n*3+1]+=this.vel[n*3+1]*t,this.pos[n*3+2]+=this.vel[n*3+2]*t,this.pos[n*3+1]<-.05&&(this.life[n]=0);let s=Math.max(0,this.life[n]/this.maxLife[n])*.75;this.col[n*3]=s*.95,this.col[n*3+1]=s*.98,this.col[n*3+2]=s}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0;for(let n of this.rings){if(!n.visible)continue;let s=n.userData;s.t+=t;let r=s.t/s.dur;if(r>=1){n.visible=!1;continue}let a=.1+r*s.size;n.scale.set(a,1,a),n.position.y=e.waterHeight(n.position.x,n.position.z)+.02,n.material.opacity=(1-r)*.5}}};var Xr=Math.PI/180,Ro=class{constructor(){this.native=typeof window.FishingNative!="undefined"?window.FishingNative:null,this.mode=this.native?"native":"none",this.grav=[0,9.81,0],this.gyro=[0,0,0],this.hasGyro=!1,this.sensorFresh=!1,this.lastMotion=0,this.sensitivity=1,this.useSensors=!0,this.pitch=0,this.roll=0,this.calibPitch=35,this.calibRoll=0,this.steer=0,this.raise=0,this.gyroMag=0,this.keySteer=0,this.keys={},this.pointerSteer=0,this.pointerSteerActive=!1,this.swingQueue=[],this.capturing=!1,this.peak=0,this.capT=0,this.cooldown=0,this.swingThreshold=3.6,this._onMotion=this._onMotion.bind(this),window.addEventListener("keydown",t=>{this.keys[t.code]=!0,t.code==="Space"&&this.swingQueue.push(9)}),window.addEventListener("keyup",t=>{this.keys[t.code]=!1})}async enableBrowserMotion(){if(this.native)return!0;try{return typeof DeviceMotionEvent!="undefined"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(window.addEventListener("devicemotion",this._onMotion),!0)}catch{return!1}}_screenAngle(){return screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:typeof window.orientation=="number"?(window.orientation+360)%360:0}_remap(t,e,n,s){switch(this._screenAngle()){case 90:s[0]=-e,s[1]=t;break;case 180:s[0]=-t,s[1]=-e;break;case 270:s[0]=e,s[1]=-t;break;default:s[0]=t,s[1]=e}s[2]=n}_onMotion(t){let e=t.accelerationIncludingGravity;if(!e||e.x===null)return;let n=[0,0,0];this._remap(e.x,e.y,e.z,n);for(let r=0;r<3;r++)this.grav[r]+=(n[r]-this.grav[r])*.25;let s=t.rotationRate;if(s&&s.alpha!==null){let r=[0,0,0];this._remap((s.beta||0)*Xr,(s.gamma||0)*Xr,(s.alpha||0)*Xr,r),this.gyro=r,this.hasGyro=!0}this.mode="motion",this.lastMotion=performance.now()}sensorsAvailable(){return this.useSensors?this.mode==="native"?this.sensorFresh:this.mode==="motion"?performance.now()-this.lastMotion<1500:!1:!1}calibrate(){this.calibPitch=this.pitch,this.calibRoll=this.roll}update(t){if(this.native)try{let c=this.native.getSensors().split(",").map(Number);this.grav[0]=c[0],this.grav[1]=c[1],this.grav[2]=c[2],this.gyro[0]=c[3],this.gyro[1]=c[4],this.gyro[2]=c[5],this.hasGyro=c[6]===1,this.sensorFresh=c[7]===1}catch{this.sensorFresh=!1}let[e,n,s]=this.grav;this.pitch=Math.atan2(s,Math.max(Math.abs(n),.001)*Math.sign(n||1))/Xr,this.roll=Math.atan2(-e,n)/Xr,this.keySteer=(this.keys.ArrowRight||this.keys.KeyD?1:0)-(this.keys.ArrowLeft||this.keys.KeyA?1:0);let r=(this.keys.ArrowUp||this.keys.KeyW?1:0)-(this.keys.ArrowDown||this.keys.KeyS?1:0);if(this.sensorsAvailable()){let c=this.roll-this.calibRoll;this.steer=kd(c/28,-1,1),this.raise=kd((this.calibPitch-this.pitch)/25,-1,1),this.keySteer&&(this.steer=this.keySteer)}else{let c=this.keySteer||(this.pointerSteerActive?this.pointerSteer:0);this.steer+=(c-this.steer)*Math.min(1,t*8),this.raise+=(r*.8-this.raise)*Math.min(1,t*5)}let[a,o,l]=this.gyro;this.gyroMag=Math.sqrt(a*a+o*o+l*l)*this.sensitivity,(!this.useSensors||!this.hasGyro)&&(this.gyroMag=0),this.cooldown>0&&(this.cooldown-=t),!this.capturing&&this.cooldown<=0&&this.gyroMag>this.swingThreshold&&(this.capturing=!0,this.peak=0,this.capT=0),this.capturing&&(this.peak=Math.max(this.peak,this.gyroMag),this.capT+=t,this.capT>.16&&(this.capturing=!1,this.cooldown=.45,this.swingQueue.push(this.peak)))}popSwing(){if(!this.swingQueue.length)return 0;let t=Math.max(...this.swingQueue);return this.swingQueue.length=0,t}clearSwings(){this.swingQueue.length=0}};function kd(i,t,e){return i<t?t:i>e?e:i}var Hn=typeof window.FishingNative!="undefined"?window.FishingNative:null,pe={enabled:!0,strength:1,_lastRumble:0,available(){if(Hn)try{return Hn.hasVibrator()}catch{return!1}return typeof navigator.vibrate=="function"},buzz(i,t=255){if(this.enabled&&(t=Math.round(Math.min(255,t*this.strength)),!(t<=0))){if(Hn){try{Hn.vibrate(Math.round(i),t)}catch{}return}navigator.vibrate&&navigator.vibrate(Math.max(5,Math.round(i*Math.max(.3,t/255))))}},pattern(i){if(!this.enabled)return;if(Hn){try{Hn.pattern(i.map(n=>Math.round(n[0])).join(","),i.map(n=>Math.round(Math.min(255,n[1]*this.strength))).join(","))}catch{}return}if(!navigator.vibrate)return;let t=[],e=!0;for(let[n,s]of i){let r=s>0;t.length===0&&!r&&(t.push(0),e=!1),r===e?(t.push(n),e=!e):t[t.length-1]+=n}navigator.vibrate(t)},rumble(i,t){if(!this.enabled||i<=.02)return;let e=Hn?95:140;t-this._lastRumble<e||(this._lastRumble=t,Hn?this.buzz(e+15,25+i*230):navigator.vibrate&&navigator.vibrate(Math.round(10+i*90)))},stop(){if(Hn)try{Hn.cancelVibration()}catch{}else navigator.vibrate&&navigator.vibrate(0)},nibble(){this.buzz(28,90)},bite(){this.pattern([[140,255],[70,0],[220,255],[60,0],[90,200]])},cast(){this.pattern([[18,120],[40,0],[30,200]])},land(){this.buzz(25,70)},hookSet(){this.pattern([[60,255],[30,0],[40,180]])},jump(){this.pattern([[80,255],[40,0],[120,220]])},snap(){this.pattern([[350,255],[60,0],[80,120]])},catch(){this.pattern([[60,180],[60,0],[60,220],[60,0],[200,255]])},tick(){this.buzz(12,60)}};var Co=class{constructor(){this.ctx=null,this.enabled=!0,this.master=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*2;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;this._ambient()}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.enabled&&this.ctx.resume()}setEnabled(t){this.enabled=t,this.ctx&&(t?this.ctx.resume():this.ctx.suspend())}_noiseSrc(){let t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=!0,t}_ambient(){let t=this._noiseSrc(),e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=420;let n=this.ctx.createGain();n.gain.value=.05;let s=this.ctx.createOscillator();s.frequency.value=.18;let r=this.ctx.createGain();r.gain.value=.03,s.connect(r).connect(n.gain),t.connect(e).connect(n).connect(this.master),t.start(),s.start(),this.ambientGain=n}splash(t=1){if(!this.ctx)return;let e=this.ctx.currentTime,n=this._noiseSrc(),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1800/Math.sqrt(t),e),s.frequency.exponentialRampToValueAtTime(400,e+.4*t),s.Q.value=.8;let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.5*Math.min(1.5,t),e+.02),r.gain.exponentialRampToValueAtTime(1e-4,e+.5*t+.1),n.connect(s).connect(r).connect(this.master),n.start(e,Math.random()),n.stop(e+.7*t+.2),this.plop(.6)}plop(t=1){if(!this.ctx)return;let e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(520,e),n.frequency.exponentialRampToValueAtTime(140,e+.12);let s=this.ctx.createGain();s.gain.setValueAtTime(.25*t,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.15),n.connect(s).connect(this.master),n.start(e),n.stop(e+.16)}whoosh(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this._noiseSrc(),n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(400,t),n.frequency.exponentialRampToValueAtTime(2500,t+.25),n.Q.value=2;let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.35,t+.1),s.gain.exponentialRampToValueAtTime(1e-4,t+.35),e.connect(n).connect(s).connect(this.master),e.start(t),e.stop(t+.4);let r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(60,t),r.frequency.linearRampToValueAtTime(30,t+.8);let a=this.ctx.createGain();a.gain.setValueAtTime(.04,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.9),r.connect(a).connect(this.master),r.start(t),r.stop(t+.9)}click(t=.12,e=2400){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="square",s.frequency.value=e;let r=this.ctx.createGain();r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.02),s.connect(r).connect(this.master),s.start(n),s.stop(n+.03)}drag(t){this.click(.05+t*.08,900+Math.random()*300)}snap(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(1400,t),e.frequency.exponentialRampToValueAtTime(90,t+.35);let n=this.ctx.createGain();n.gain.setValueAtTime(.35,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.4),e.connect(n).connect(this.master),e.start(t),e.stop(t+.42)}tone(t,e,n,s="triangle",r=.18){let a=this.ctx.currentTime+e,o=this.ctx.createOscillator();o.type=s,o.frequency.value=t;let l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(r,a+.02),l.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(l).connect(this.master),o.start(a),o.stop(a+n+.05)}fanfare(t=1){if(!this.ctx)return;[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.tone(n,s*.09,.35)),t>=3&&[1174.66,1318.5,1567.98].forEach((n,s)=>this.tone(n,.4+s*.08,.5,"sine",.14)),t>=5&&[783.99,987.77,1174.66,1567.98].forEach(n=>this.tone(n,.75,1.2,"sine",.08))}fail(){this.ctx&&[392,329.63,261.63].forEach((t,e)=>this.tone(t,e*.14,.3,"triangle",.14))}coin(){this.ctx&&(this.tone(987.77,0,.08,"square",.06),this.tone(1318.5,.07,.25,"square",.06))}};var rt=i=>document.getElementById(i),_n=(i,t)=>i+Math.random()*(t-i),He=(i,t,e)=>i<t?t:i>e?e:i,Io=(i,t,e)=>i+(t-i)*e,Ne=()=>new A,ny=45,Rh="nakssiwang-gogo-v1";function Hd(){return{coins:0,rod:0,owned:[0],log:{},hour:6.2,total:0,loc:"lake",unlocked:["lake"],tank:[],settings:{vib:!0,vibStrength:1,sound:!0,sensors:!0,sens:1,quality:"medium"}}}function iy(){try{let i=JSON.parse(localStorage.getItem(Rh));if(i){let t=Hd();return{...t,...i,settings:{...t.settings,...i.settings||{}}}}}catch{}return Hd()}var lt=iy();function Le(){lt.hour=he.hour;try{localStorage.setItem(Rh,JSON.stringify(lt))}catch{}}var sy=rt("scene"),Dn=new Tr({canvas:sy,antialias:!0,powerPreference:"high-performance"}),js=Gr[lt.settings.quality]?lt.settings.quality:"medium",qd=Gr[js];Dn.setPixelRatio(Math.min(window.devicePixelRatio||1,qd.pixelRatio));Dn.toneMapping=uo;Dn.toneMappingExposure=.95;Dn.shadowMap.enabled=qd.shadows;Dn.shadowMap.type=$c;var je=new Pn,Ie=new Te(60,1,.05,1200);Ie.rotation.order="YXZ";function Yd(){let i=window.innerWidth,t=window.innerHeight;Dn.setSize(i,t,!1),Ie.aspect=i/t,Ie.fov=i/t<1.2?75:60,Ie.updateProjectionMatrix()}window.addEventListener("resize",()=>{Yd(),typeof qn!="undefined"&&qn.resize(window.innerWidth,window.innerHeight)});Yd();var Yr=12,he=new Wr(je,is(lt.loc),Dn,js),Qs=new zn(16777215,.5);je.add(Qs,Qs.target);he.setHour(lt.hour);var Vn=new Eo(je),qr=new To(je),Xn=new Ao(je),me=new Ro,ne=new Co;function hi(){let i=lt.settings;pe.enabled=i.vib,pe.strength=i.vibStrength,ne.setEnabled(i.sound),me.useSensors=i.sensors,me.sensitivity=i.sens,Vn.setColor(Fi[lt.rod].color)}hi();var oe={yaw:0,pitch:-.1,tYaw:0,tPitch:-.1,shake:0};function ry(i,t){oe.yaw+=(oe.tYaw-oe.yaw)*Math.min(1,i*2.2),oe.pitch+=(oe.tPitch-oe.pitch)*Math.min(1,i*2.2),oe.shake=Math.max(0,oe.shake-i*2);let e=Math.sin(t*.6)*.008+(Math.random()-.5)*oe.shake*.02,n=Math.sin(t*.83)*.01+(Math.random()-.5)*oe.shake*.02;Ie.position.set(Pe.x+e,Pe.y+n,Pe.z),Ie.rotation.set(oe.pitch+n*.2,oe.yaw+e*.2,0),Ie.updateMatrixWorld(),Qs.position.copy(Ie.position).add(Ne().set(.6,1.2,.8).applyQuaternion(Ie.quaternion)),Qs.target.position.copy(Ie.position).add(Ne().set(0,0,-3).applyQuaternion(Ie.quaternion));let s=L.state==="landing"||L.state==="showcase";Qs.intensity+=((s?2.2:.45+he.night*.3)-Qs.intensity)*Math.min(1,i*3)}function bh(i=-1.8){for(let t=0;t<60;t++){let e=Pe.x+(Math.random()-.5)*100,n=Pe.z-8-Math.random()*75;if(hn(e,n)<i)return new A(e,0,n)}return new A(0,0,-40)}function $d(i,t){let e=0,n=i.map(r=>{let a=t(r);return e+=a,a}),s=Math.random()*e;for(let r=0;r<i.length;r++)if(s-=n[r],s<=0)return i[r];return i[i.length-1]}function Zd(i,t=1.7){return i.len[0]+(i.len[1]-i.len[0])*Math.pow(Math.random(),t)}function Jd(){return nn.filter(i=>i.locs.includes(lt.loc))}var $r=[];function Ch(){let i=$d(Jd(),n=>Math.pow(ci[n.rarity].weight,.75)*(gh(n,he.hour)?1:.3)),t=ns(i,Zd(i)),e=bh(-2.2);t.group.position.set(e.x,i.shape.flat?-2:_n(-1.4,-.6),e.z),t.data={target:bh(-2.2),speed:_n(.35,.9)*(.6+i.speed*.4),heading:Math.random()*6.28,depth:t.group.position.y},je.add(t.group),$r.push(t)}for(let i=0;i<7;i++)Ch();var xh=30;function Kd(i,t,e,n,s=1.4){let r=i.group.position,a=t.x-r.x,o=t.z-r.z,c=Math.atan2(-o,a)-i.data.heading;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;let h=He(c,-s*n,s*n);return i.data.heading+=h,r.x+=Math.cos(i.data.heading)*e*n,r.z-=Math.sin(i.data.heading)*e*n,i.group.rotation.y=i.data.heading,i.uniforms.uBend.value+=(He(-c*.25,-.12,.12)-i.uniforms.uBend.value)*Math.min(1,n*3),Math.hypot(a,o)}function Bi(i,t,e,n=.06){let s=5+e*9/Math.max(.3,i.lenM);i.uniforms.uFreq.value=1,i.uniforms.uTime.value+=t*Math.min(s,18),i.uniforms.uAmp.value+=(n-i.uniforms.uAmp.value)*Math.min(1,t*4)}function ay(i){for(let t of $r){Kd(t,t.data.target,t.data.speed,i,.9)<2&&(t.data.target=bh(-2.2));let n=t.group.position,s=hn(n.x,n.z)+.35;n.y+=(Math.min(-.45,Math.max(t.data.depth,s))-n.y)*Math.min(1,i),Bi(t,i,t.data.speed,.05)}if(xh-=i,xh<0){xh=_n(25,45);let t=$r.shift();je.remove(t.group),li(t),Ch()}}var Lo=[];function Qd(i){i&&(i.data=i.data||{},i.data.fleeT=0,Lo.push(i))}function oy(i){for(let t=Lo.length-1;t>=0;t--){let e=Lo[t];e.data.fleeT+=i;let n=e.group.rotation.y;e.group.position.x+=Math.cos(n)*3*i,e.group.position.z-=Math.sin(n)*3*i,e.group.position.y-=.8*i,e.inner.rotation.z=Math.max(e.inner.rotation.z-i*2,-.4),Bi(e,i,3,.12),e.data.fleeT>2.5&&(je.remove(e.group),li(e),Lo.splice(t,1))}}var L={state:"title",t:0,aim:0,power:0,target:Ne(),castDist:0,zone:"near",bobberPos:Ne(),bobberDip:0,bobberDipTarget:0,flightStart:Ne(),flightDur:1,released:!1,waitT:0,fish:null,nibbles:0,nibbleT:0,biteWindow:1,rodElev:.75,rodElevT:.75,reelHeld:!1,fight:null,landing:null,catchInfo:null,retrieveStart:Ne(),panel:null};window.__game=L;function Ve(i){L.state=i,L.t=0,document.body.dataset.state=i,yy()}function ly(i){return i<18?"near":i<32?"mid":"far"}var Sh={near:"\uAC00\uAE4C\uC6B4 \uBB3C\uAC00",mid:"\uD638\uC218 \uC911\uAC04",far:"\uBA3C \uAE4A\uC740 \uACF3"},Do=0;function Mn(i,t=2.2,e=""){let n=rt("toast");n.textContent=i,n.className="show "+e,Do=t}function Gn(i){rt("prompt").innerHTML=i}function Bo(){return me.sensorsAvailable()&&me.hasGyro}function cy(){Ve("charging"),L.power=0}function Ph(i){i=He(i,.08,1),L.aim=He(me.steer*.45,-.5,.5);let t=7+i*41,e=Pe.x,n=Pe.z;for(;t>5;t-=.8){let s=e+Math.sin(L.aim)*t,r=n-Math.cos(L.aim)*t;if(hn(s,r)<-.8){L.target.set(s,0,r);break}}L.castDist=t,L.zone=ly(t),L.released=!1,L.flightDur=.55+t*.02,Ve("casting"),pe.cast(),ne.whoosh(),me.clearSwings()}function hy(){let i=he.hour;return $d(Jd(),t=>{let e=ci[t.rarity].weight;return e*=gh(t,i)?1:.1,e*=t.zone===L.zone?1.9:.65,lt.rod<t.minRod&&(e*=.45),e})}function uy(){let i=hy();Uo&&(i=Uo,Uo=null);let t=Zd(i),e=ns(i,t),n=null;for(let s=0;s<12;s++){let r=Math.random()*Math.PI*2,a=L.target.x+Math.cos(r)*7,o=L.target.z+Math.sin(r)*7;if(hn(a,o)<-1.4){n=new A(a,-1.4,o);break}}n||(n=new A(L.target.x,-1.2,L.target.z-5)),e.group.position.copy(n),e.data={heading:Math.atan2(-(L.target.z-n.z),L.target.x-n.x),speed:.9},e.group.rotation.y=e.data.heading,je.add(e.group),L.fish=e,Ve("approach")}function dy(i){let t=i.data.heading;return new A(L.target.x-Math.cos(t)*i.lenM*.5,-.35-i.lenM*.1,L.target.z+Math.sin(t)*i.lenM*.5)}function jd(i){let t=L.fish,e=t.sp,n=(t.lengthCm-e.len[0])/(e.len[1]-e.len[0]),s=L.target.x-Pe.x,r=L.target.z-Pe.z;L.fight={dist:Math.hypot(s,r),ang:Math.atan2(s,-r),stamina:1,tension:.45,lateral:0,lateralT:0,runAway:1,runT:1,burst:0,modeT:.4,snapT:0,slackT:0,jumpT:-1,jumpDur:1,jumpH:.8,pump:0,sizeF:n,depth:-.4,dragAcc:0,reelAcc:0,wake:0,maxDist:0},L.fight.maxDist=L.fight.dist+25,pe.hookSet(),ne.splash(.8),Xn.splash(L.bobberPos,.8,50),oe.shake=.6,Ve("fight");let a=ci[e.rarity];Mn(i>=7?"\uC644\uBCBD\uD55C \uCC54\uC9C8!":"\uAC78\uB838\uB2E4!",1.4,"good"),rt("fishHint").textContent=e.rarity>=4?"\uC5C4\uCCAD\uB09C \uD798\uC774\uB2E4\u2026! \uB300\uBB3C\uC774\uB2E4!":e.rarity>=3?"\uBB35\uC9C1\uD55C \uC190\uB9DB! \uBC94\uC0C1\uCE58 \uC54A\uB2E4":"\uBB34\uC5B8\uAC00 \uAC78\uB838\uB2E4!",rt("fishHint").style.color=e.rarity>=4?a.color:""}function rs(i,t=!0){Mn(i,2.6,"bad"),ne.fail(),L.fish&&(Qd(L.fish),L.fish=null),L.fight=null,t?tf():Ve("ready")}function tf(){L.retrieveStart.copy(L.bobberPos),Ve("retrieve")}function fy(i,t){return i.k*t*t*t}function ef(){let i=L.fish,t=i.sp,e=i.lengthCm,n=fy(t,e),{affixes:s,ancient:r}=Od(t),a={id:t.id,len:e,affixes:s,ancient:r,loc:lt.loc,hour:he.hour,t:Date.now()},o=Mo(a,t),l=lt.log[t.id],c=!l,h=!!l&&e>l.maxLen;lt.log[t.id]={n:(l?l.n:0)+1,maxLen:Math.max(l?l.maxLen:0,e),maxW:Math.max(l?l.maxW:0,n),best:!l||h||!l.best?a:l.best},lt.total++,Le(),L.catchInfo={sp:t,rec:a,value:o.value,isNew:c,isRecord:h};let u=i.group.position.clone(),d=i.group.quaternion.clone();L.landing={start:u,startQ:d,startScale:i.group.scale.x},Xn.splash(u,1.2,70),ne.splash(1.4),pe.catch(),Ve("landing")}function Vd(i){let t=Ne().set(1,0,0).applyQuaternion(Ie.quaternion),e=Ne().set(0,1,0).applyQuaternion(Ie.quaternion),n=Ne().set(0,0,-1).applyQuaternion(Ie.quaternion);i.pos=Ne().copy(Ie.position).addScaledVector(n,1.45).addScaledVector(t,.42).addScaledVector(e,.06);let s=new Lt().makeBasis(Ne().copy(t).negate(),e,n);return i.quat=new be().setFromRotationMatrix(s),i.scale=He(.75+L.fish.lenM*.45,.85,1.45),i}function py(){let i=L.catchInfo,t=i.rec.ancient?"\u269C \uACE0\uB300 \uAC1C\uCCB4 \uBC1C\uACAC!":i.isNew?"\u{1F195} \uC0C8\uB85C\uC6B4 \uC5B4\uC885!":i.isRecord?"\u{1F3C6} \uCD5C\uACE0 \uAE30\uB85D \uAC31\uC2E0!":"",e=lt.tank.length>=Yr;rt("card").innerHTML=bo(i.rec,i.sp,{badge:t})+`<div class="d4btns">
      <button id="cardSell" class="d4btn gold">\uD310\uB9E4 <b>+${i.value.toLocaleString()}</b></button>
      <button id="cardKeep" class="d4btn" ${e?"disabled":""}>\u{1F420} \uC5B4\uD56D\uC5D0 \uB123\uAE30 <small>${lt.tank.length}/${Yr}</small></button>
    </div>`,rt("cardSell").onclick=()=>{lt.coins+=i.value,Le(),ne.coin(),Mn(`+${i.value.toLocaleString()} \uCF54\uC778`,1.4,"good"),wh()},rt("cardKeep").onclick=()=>{lt.tank.length>=Yr||(lt.tank.push(i.rec),Le(),ne.plop(1),Mn(`\uC5B4\uD56D\uC5D0 \uB123\uC5C8\uC5B4\uC694 (${lt.tank.length}/${Yr})`,1.6,"good"),wh())},rt("card").classList.add("show"),ne.fanfare(i.sp.rarity+(i.rec.ancient?2:0)),(i.sp.rarity>=4||i.rec.ancient)&&pe.pattern([[80,255],[60,0],[80,255],[60,0],[300,255]]),ui(!0)}function wh(){rt("card").classList.remove("show"),L.fish&&(je.remove(L.fish.group),li(L.fish),L.fish=null),L.catchInfo=null,Ve("ready"),ui(!0)}var nf=Ne();function my(i){L.t+=i;let t=me.popSwing(),e=Bo();switch(L.state){case"title":oe.tYaw=Math.sin(he.time*.07)*.35,oe.tPitch=-.05;break;case"ready":{oe.tYaw=-me.steer*.25,oe.tPitch=-.1,L.rodElevT=.8+me.raise*.2,Gn(e?"\u{1F4F1} \uD3F0\uC744 <b>\uB4A4\uB85C \uC816\uD614\uB2E4\uAC00 \uC55E\uC73C\uB85C \uD718\uB458\uB7EC</b> \uCE90\uC2A4\uD305!<br><small>\uC138\uAC8C \uD718\uB450\uB97C\uC218\uB85D \uBA40\uB9AC \xB7 \uC88C\uC6B0\uB85C \uAE30\uC6B8\uC5EC \uBC29\uD5A5 \uC870\uC808</small>":"\u{1F3A3} <b>\uB358\uC9C0\uAE30</b> \uBC84\uD2BC\uC744 \uAE38\uAC8C \uB20C\uB7EC \uD798\uC744 \uBAA8\uC558\uB2E4\uAC00 \uB5BC\uC138\uC694"),t>0&&L.t>.4&&Ph(He((t-3)/9,.12,1));break}case"charging":{L.power=.5-.5*Math.cos(L.t*Math.PI*1.4),rt("powerFill").style.width=(L.power*100).toFixed(0)+"%",L.rodElevT=.8+L.power*.5,oe.tYaw=-me.steer*.25,Gn("\uC190\uC744 \uB5BC\uBA74 \uB358\uC9D1\uB2C8\uB2E4!");break}case"casting":{let n=L.t;if(n<.16?L.rodElevT=1.35:n<.38?L.rodElevT=.25:L.rodElevT=.55,oe.tYaw=-L.aim*.6,!L.released&&n>.28&&(L.released=!0,L.flightStart.copy(Vn.tip),L.flightT0=n),L.released){let s=He((n-L.flightT0)/L.flightDur,0,1);L.bobberPos.lerpVectors(L.flightStart,L.target,s),L.bobberPos.y=Io(L.flightStart.y,0,s)+Math.sin(Math.PI*s)*(1.5+L.castDist*.16),s>=1&&(L.bobberPos.copy(L.target),Xn.splash(L.target,.5,30),ne.splash(.5),pe.land(),L.waitT=_n(2.5,7.5)*(.85+Math.random()*.3),L.bobberDip=0,Ve("waiting"),Mn(`${L.castDist.toFixed(1)}m \xB7 ${Sh[L.zone]}`,1.6))}break}case"waiting":case"approach":case"nibble":{if(oe.tYaw=-L.aim*.6,oe.tPitch=-.12,L.rodElevT=.55+me.raise*.15,L.state==="waiting")Gn("\uCC0C\uB97C \uC9C0\uCF1C\uBCF4\uC138\uC694\u2026 \u{1F390}<br><small>\uC785\uC9C8(\uC9C4\uB3D9)\uC774 \uC624\uBA74 \uCC38\uC558\uB2E4\uAC00, \uCC0C\uAC00 \uC465 \uB4E4\uC5B4\uAC08 \uB54C \uCC54\uC9C8!</small>"),L.waitT-=i,L.waitT<=0&&uy();else if(L.state==="approach"){let n=L.fish,s=dy(n),r=Kd(n,s,Math.max(.25,Math.min(1,L.fish.data.speed*.8)),i,1.8);n.group.position.y+=(s.y-n.group.position.y)*Math.min(1,i*.8),Bi(n,i,.6,.05),(r<.35||L.t>9)&&(L.nibbles=1+Math.floor(Math.random()*3),L.nibbleT=_n(.5,1.2),Ve("nibble"))}else{let n=L.fish;Bi(n,i,.3,.035),L.nibbleT-=i,L.nibbleT<=0&&(L.nibbles>0?(L.nibbles--,L.bobberDip=-.07,pe.nibble(),ne.plop(.25),Xn.ripple(L.bobberPos,.6,.9),L.nibbleT=_n(.7,1.6),n.group.position.x+=Math.cos(n.data.heading)*.06,n.group.position.z-=Math.sin(n.data.heading)*.06):(L.biteWindow=.5+.75*(1-n.sp.wary)+(e?0:.35),pe.bite(),ne.splash(.35),Xn.ripple(L.bobberPos,1,1.2),Ve("bite"))),Gn("\uD1A1\u2026 \uD1A1\u2026 \uC785\uC9C8\uC774 \uC628\uB2E4! <b>\uC544\uC9C1 \uAE30\uB2E4\uB9AC\uC138\uC694</b>")}t>0&&(L.state==="nibble"||L.state==="approach")&&(rs("\uB108\uBB34 \uC131\uAE09\uD588\uC5B4\uC694! \uBB3C\uACE0\uAE30\uAC00 \uB180\uB77C \uB3C4\uB9DD\uAC14\uB2E4",!1),L.waitT=_n(3,6),Ve("waiting"));break}case"bite":{Gn(e?"\u26A1 \uC9C0\uAE08! <b>\uD3F0\uC744 \uC704\uB85C \uD655 \uCC44\uC138\uC694!</b>":"\u26A1 \uC9C0\uAE08! <b>\uCC54\uC9C8!</b> \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694");let n=L.fish;if(Bi(n,i,1.4,.09),n.group.position.y+=(-.7-n.group.position.y)*Math.min(1,i*3),t>0){jd(t);break}L.t>L.biteWindow&&rs("\uBBF8\uB07C\uB9CC \uBA39\uACE0 \uB3C4\uB9DD\uAC14\uB2E4\u2026 \uD0C0\uC774\uBC0D\uC744 \uB178\uB9AC\uC138\uC694");break}case"fight":xy(i,t);break;case"landing":{let n=L.fish,s=L.landing,r=He(L.t/1.3,0,1),a=r*r*(3-2*r),o=Vd({});n.group.position.lerpVectors(s.start,o.pos,a),n.group.position.y+=Math.sin(Math.PI*a)*.8,n.group.quaternion.slerpQuaternions(s.startQ,o.quat,a),n.group.scale.setScalar(Io(s.startScale,o.scale,a)),n.inner.rotation.z=0,n.inner.rotation.x=Io(n.restRotX,n.showRotX,a),Bi(n,i,2.5,.12),oe.tYaw=0,oe.tPitch=-.08,L.rodElevT=.6,r>=1&&(Ve("showcase"),py());break}case"showcase":{let n=L.fish,s=Vd({});n.group.position.copy(s.pos),n.group.position.y+=Math.sin(L.t*1.5)*.02;let r=new be().setFromAxisAngle(new A(0,1,0),Math.sin(L.t*.6)*.5);n.group.quaternion.copy(r.multiply(s.quat)),n.group.scale.setScalar(s.scale),n.inner.rotation.x=n.showRotX;let a=Math.max(0,Math.sin(L.t*2.3))>.97?.16:.04;Bi(n,i,2,a),L.rodElevT=.6,Gn("");break}case"retrieve":{let n=He(L.t/.9,0,1),s=Ne().copy(Vn.tip).add(nf.set(0,-.55,0));L.bobberPos.lerpVectors(L.retrieveStart,s,n),L.bobberPos.y+=Math.sin(Math.PI*n)*.8,L.rodElevT=.95,L.t>.15&&L.t<.8&&Math.random()<i*25&&ne.click(.06),n>=1&&Ve("ready");break}default:break}L.state!=="fight"&&(pe._lastRumble=pe._lastRumble||0)}function gy(i,t){let e=Math.random(),n=1-i.stamina;e<.18+n*.35?(i.runT=.1,i.lateralT=0,i.modeT=_n(1,2),i.mode="rest"):e<.5?(i.runT=1,i.lateralT=(Math.random()<.5?-1:1)*_n(.2,.6),i.modeT=_n(1.2,2.4),i.mode="run"):e<.85?(i.runT=.45,i.lateralT=Math.random()<.5?-1:1,i.modeT=_n(1.4,2.6),i.mode="side"):(i.runT=1,i.lateralT=(Math.random()-.5)*1.2,i.modeT=_n(.7,1.1),i.burst=i.modeT,i.mode="burst",pe.pattern([[110,255],[40,0],[160,255]]),oe.shake=.8,ne.drag(1)),t.jump&&i.jumpT<0&&i.dist>7&&Math.random()<t.jump&&(i.jumpT=0,i.jumpDur=.9+i.sizeF*.3,i.jumpH=.5+i.sizeF*.7,i.jumpReeled=!1)}function xy(i,t){let e=L.fight,n=L.fish,s=n.sp,r=Fi[lt.rod];e.modeT-=i,e.modeT<=0&&gy(e,s),e.burst=Math.max(0,e.burst-i),e.lateral+=(e.lateralT-e.lateral)*Math.min(1,i*2.2),e.runAway+=(e.runT-e.runAway)*Math.min(1,i*2.5);let a=me.steer,o=me.raise,l=L.reelHeld,c=s.power*(.6+.6*e.sizeF)*(.3+.7*e.stamina)*(e.burst>0?1.7:1)/r.power,h=He(-e.lateral*a,-1,1);t>0&&e.jumpT<0&&(e.pump=.32,e.dist=Math.max(0,e.dist-(.8+r.power*.35)),e.stamina-=.035/s.stamina,pe.pattern([[50,220],[30,0],[30,120]]),ne.click(.1,1600),Mn("\uD38C\uD551!",.6,"good")),e.pump=Math.max(0,e.pump-i*.9);let u=1-.38*h,d=c*.55*(.55+.6*e.runAway)*u+(l?.26+.22*c:-.14)-.06*o+e.pump;d=He(d,0,1.45),e.tension+=(d-e.tension)*Math.min(1,i*(d>e.tension?4:2.2));let f=c*s.speed*1.5*e.runAway*(l?.3:1)*i;e.tension>.95&&(f+=(e.tension-.95)*4*i);let g=l?r.reel*(1-Math.min(.85,c*.55*e.runAway))*i:0;e.dist=He(e.dist+f-g,0,75),e.ang+=e.lateral*.2*s.speed*i*(1-.6*Math.max(h,0)),h>0&&(e.ang-=Math.sign(e.ang)*.04*h*i),e.ang=He(e.ang,-.8,.8);let x=Pe.x+Math.sin(e.ang)*e.dist,m=Pe.z-Math.cos(e.ang)*e.dist;hn(x,m)>-.4&&e.dist>4&&(e.ang*=.98,e.lateralT=-Math.sign(e.ang)*.5),e.stamina-=i*(.022+.05*e.tension+.05*Math.max(h,0)+.02*Math.max(o,0))/s.stamina,e.stamina=Math.max(0,e.stamina);let p=0;if(e.jumpT>=0){e.jumpT===0&&(Xn.splash(n.group.position,1,60),ne.splash(1.1),pe.jump(),Mn("\uC810\uD504! \uB9B4\uC744 \uBA48\uCD94\uC138\uC694!",1,"warn")),e.jumpT+=i;let Y=e.jumpT/e.jumpDur;if(p=Math.sin(Math.PI*Math.min(Y,1))*e.jumpH,l&&Y>.15&&Y<.85&&(e.jumpReeled=!0),Y>=1&&(e.jumpT=-1,Xn.splash(n.group.position,.9,50),ne.splash(.9),e.jumpReeled&&Math.random()<.45)){rs("\uBC14\uB298\uC774 \uD138\uB838\uB2E4! \uC810\uD504 \uB54C\uB294 \uB9B4\uC744 \uBA48\uCDB0\uC57C \uD574\uC694");return}}if(e.tension>1?e.snapT+=i:e.snapT=Math.max(0,e.snapT-i*.6),e.snapT>r.tolerance){pe.snap(),ne.snap(),oe.shake=1,rs(lt.rod<s.minRod?"\uC904\uC774 \uB04A\uC5B4\uC84C\uB2E4! \uB354 \uD2BC\uD2BC\uD55C \uB09A\uC2EF\uB300\uAC00 \uD544\uC694\uD574\uC694":"\uC904\uC774 \uB04A\uC5B4\uC84C\uB2E4! \uC7A5\uB825\uC744 \uC870\uC808\uD558\uC138\uC694");return}if(e.tension<.1?e.slackT+=i:e.slackT=Math.max(0,e.slackT-i),e.slackT>2.8){rs("\uC904\uC774 \uB290\uC2A8\uD574\uC838 \uBB3C\uACE0\uAE30\uAC00 \uBE60\uC838\uB098\uAC14\uB2E4");return}if(e.dist>e.maxDist+15){rs("\uC904\uC774 \uB2E4 \uD480\uB824\uBC84\uB838\uB2E4\u2026");return}if(e.dist<3){ef();return}e.depth+=((e.mode==="rest"?-.25:-.45-e.runAway*.25)-e.depth)*Math.min(1,i*1.5);let v=n.group.position,_=Pe.x+Math.sin(e.ang)*e.dist,y=Pe.z-Math.cos(e.ang)*e.dist,P=_-v.x,E=y-v.z;v.x=_,v.z=y,v.y=p>0?p:e.depth;let T=Math.sin(e.ang),C=-Math.cos(e.ang),S=Math.cos(e.ang),M=Math.sin(e.ang),I=T*(.4+e.runAway)+S*e.lateral*1.2+P*2,O=C*(.4+e.runAway)+M*e.lateral*1.2+E*2,z=Math.atan2(-O,I)-n.group.rotation.y;for(;z>Math.PI;)z-=Math.PI*2;for(;z<-Math.PI;)z+=Math.PI*2;n.group.rotation.y+=z*Math.min(1,i*4),n.uniforms.uBend.value=He(-z*.2,-.15,.15),n.inner.rotation.z=e.jumpT>=0?Io(.7,-.7,e.jumpT/e.jumpDur):0,Bi(n,i,1+e.runAway*2+(e.burst>0?2:0),.07+e.runAway*.04+(e.burst>0?.04:0)),e.wake-=i,e.wake<0&&p<=0&&(e.wake=.35,Xn.ripple(v,.6+n.lenM,1.2),e.runAway>.7&&Math.random()<.3&&Xn.splash(v,.3,8)),L.bobberPos.set(v.x-T*.5,0,v.z-C*.5),oe.tYaw=-e.ang*.65,oe.tPitch=-.12,L.rodElevT=.7+o*.35-e.tension*.12,pe.rumble(He(e.tension,0,1)*.9+(e.burst>0?.1:0),performance.now()),e.dragAcc+=f*6,e.dragAcc>1&&(e.dragAcc=0,ne.drag(e.tension)),l&&(e.reelAcc+=i*14,e.reelAcc>1&&(e.reelAcc=0,ne.click(.05,2600)),Vn.crankAngle+=i*14);let q=He(e.tension/1.1,0,1);rt("tensionFill").style.height=(q*100).toFixed(1)+"%",rt("tensionFill").style.background=e.tension>1?"#ff2b2b":e.tension>.78?"#ffb020":e.tension<.15?"#7fb8ff":"#4cd964",rt("tensionWrap").classList.toggle("danger",e.tension>1),rt("tensionWrap").classList.toggle("slack",e.tension<.12),rt("staminaFill").style.width=(e.stamina*100).toFixed(1)+"%",rt("distText").textContent=e.dist.toFixed(1)+" m";let H=rt("dirHint");if(Math.abs(e.lateral)>.45&&e.jumpT<0){let Y=e.lateral<0;H.innerHTML=Y?'<span class="arrow">\u25C0</span> \uC67C\uCABD\uC73C\uB85C \uB3C4\uB9DD! <b>\uD3F0\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uC138\uC694 \u25B6</b>':'<b>\u25C0 \uD3F0\uC744 \uC67C\uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uC138\uC694</b> \uC624\uB978\uCABD\uC73C\uB85C \uB3C4\uB9DD! <span class="arrow">\u25B6</span>',H.classList.add("show"),H.classList.toggle("good",h>.25)}else H.classList.remove("show");rt("steerThumb").style.left=(50+a*45).toFixed(1)+"%",e.tension>1?Gn('<span class="warnText">\u26A0 \uC904\uC774 \uB04A\uC5B4\uC9C0\uB824 \uD574\uC694! \uB9B4\uC744 \uBA48\uCD94\uC138\uC694!</span>'):e.tension<.15?Gn("\uC904\uC774 \uB290\uC2A8\uD574\uC694! <b>\uB9B4\uC744 \uAC10\uC73C\uC138\uC694</b>"):e.mode==="rest"?Gn("\uBB3C\uACE0\uAE30\uAC00 \uC9C0\uCCE4\uB2E4! <b>\uC9C0\uAE08 \uAC10\uC544\uC694!</b>"):Gn(Bo()?"\uB9B4\uC744 \uAC10\uACE0 \xB7 \uBC18\uB300\uB85C \uAE30\uC6B8\uC774\uACE0 \xB7 <b>\uD3F0\uC744 \uC704\uB85C \uCC44\uC11C \uD38C\uD551</b>":"\uB9B4 \uBC84\uD2BC\uC744 \uB20C\uB7EC \uAC10\uC73C\uC138\uC694 \xB7 \uC7A5\uB825\uC744 \uCD08\uB85D\uC0C9\uC73C\uB85C \uC720\uC9C0")}var ss={elev:.8,yaw:0};function vy(i){ss.elev+=(L.rodElevT-ss.elev)*Math.min(1,i*(L.state==="casting"?14:5));let t=Ie.quaternion,e=Ne().set(1,0,0).applyQuaternion(t),n=Ne().set(0,1,0).applyQuaternion(t),s=Ne().set(0,0,-1).applyQuaternion(t),r=Ne().copy(Ie.position).addScaledVector(e,.34).addScaledVector(n,-.38).addScaledVector(s,.4),a=.04;L.state==="fight"&&(a+=-me.steer*.25),(L.state==="showcase"||L.state==="landing")&&(a=.55),ss.yaw+=(a-ss.yaw)*Math.min(1,i*5);let o=Ne().copy(s).multiplyScalar(Math.cos(ss.elev)).addScaledVector(n,Math.sin(ss.elev)).addScaledVector(e,ss.yaw).normalize(),l,c=.1,h=.03,u=L.state;if(u==="ready"||u==="charging"||u==="title"||u==="casting"&&!L.released?(L.bobberPos.copy(Vn.tip).add(nf.set(0,-.55,0)),l=L.bobberPos):u==="fight"||u==="landing"||u==="showcase"?(l=L.fish.group.localToWorld(Ne().set(.5,0,0)),c=u==="fight"?L.fight.tension:.9,h=u==="fight"?.12+He(L.fight.tension,0,1.2)*.5:.25):(l=L.bobberPos,u==="bite"&&(h=.15,c=.6)),["waiting","approach","nibble","bite","fight"].includes(u)){L.bobberDip+=((u==="bite"?-.4:0)-L.bobberDip)*Math.min(1,i*(u==="bite"?10:6));let x=he.waterHeight(L.bobberPos.x,L.bobberPos.z);L.bobberPos.y=x-.03+L.bobberDip+Math.sin(he.time*2.1)*.006,u==="bite"&&(L.bobberPos.x+=Math.sin(L.t*9)*.002)}qr.group.visible=u!=="title"&&u!=="landing"&&u!=="showcase",qr.group.position.copy(L.bobberPos);let d=L.bobberPos.distanceTo(Ie.position);qr.group.scale.setScalar(1+Math.max(0,d-3)*.15),qr.group.rotation.z=Math.sin(he.time*1.7)*.08,qr.tipMat.emissiveIntensity=.5+he.night*2.5;let f=l,g=u!=="showcase";Vn.blank.visible=Vn.handle.visible=Vn.reel.visible=g,Vn.update(r,o,new A(0,1,0),f,h),Vn.updateLine(u==="fight"||u==="landing"?l:L.bobberPos,c,u!=="title"&&u!=="showcase")}var Gd=rt("sensorDot"),vh=0;function sf(i){return i>=4.5&&i<7?"\uC0C8\uBCBD":i>=7&&i<11?"\uC544\uCE68":i>=11&&i<16?"\uB0AE":i>=16&&i<19.5?"\uC800\uB141":"\uBC24"}function ui(i){if(vh-=1,!i&&vh>0)return;vh=10;let t=he.hour,e=Math.floor(t),n=Math.floor((t-e)*60);rt("clock").textContent=`${sf(t)} ${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`,rt("coins").textContent=lt.coins.toLocaleString(),rt("rodName").textContent=Fi[lt.rod].name;let s=is(lt.loc);rt("locName").textContent=`${s.icon} ${s.name}`,rt("tankBadge").textContent=lt.tank.length?lt.tank.length:"";let r=Bo();Gd.classList.toggle("on",r),Gd.title=r?"\uBAA8\uC158 \uC13C\uC11C \uC0AC\uC6A9 \uC911":"\uC13C\uC11C \uC5C6\uC74C - \uD130\uCE58 \uC870\uC791",document.body.classList.toggle("touchMode",!r)}function yy(){let i=rt("actionBtn"),t=L.state;i.className="";let e="";t==="ready"?e="\uB358\uC9C0\uAE30":t==="charging"?e="\uB193\uAE30!":t==="waiting"||t==="approach"||t==="nibble"?e="\uD68C\uC218":t==="bite"?(e="\uCC54\uC9C8!",i.className="hot"):t==="fight"?(e="\uB9B4 \uAC10\uAE30",i.className="reel"):i.className="hidden",i.textContent=e}var No=rt("actionBtn");No.addEventListener("pointerdown",i=>{i.preventDefault(),No.setPointerCapture(i.pointerId);let t=L.state;if(t==="ready")cy();else if(t==="waiting"||t==="approach"||t==="nibble"){if(t!=="waiting"){rs("\uBB3C\uACE0\uAE30\uAC00 \uB180\uB77C \uB3C4\uB9DD\uAC14\uB2E4");return}tf()}else t==="bite"?jd(5):t==="fight"&&(L.reelHeld=!0)});var rf=()=>{L.state==="charging"&&Ph(L.power),L.reelHeld=!1};No.addEventListener("pointerup",rf);No.addEventListener("pointercancel",rf);window.addEventListener("keydown",i=>{(i.code==="KeyR"||i.code==="Enter")&&(L.reelHeld=!0)});window.addEventListener("keyup",i=>{(i.code==="KeyR"||i.code==="Enter")&&(L.reelHeld=!1)});var tr=rt("tiltPad");function af(i){let t=tr.getBoundingClientRect();me.pointerSteer=He((i.clientX-t.left)/t.width*2-1,-1,1)}tr.addEventListener("pointerdown",i=>{tr.setPointerCapture(i.pointerId),me.pointerSteerActive=!0,af(i)});tr.addEventListener("pointermove",i=>{me.pointerSteerActive&&af(i)});var of=()=>{me.pointerSteerActive=!1};tr.addEventListener("pointerup",of);tr.addEventListener("pointercancel",of);rt("startBtn").addEventListener("click",async()=>{ne.init(),hi(),await me.enableBrowserMotion();try{!window.FishingNative&&document.documentElement.requestFullscreen&&matchMedia("(pointer: coarse)").matches&&(await document.documentElement.requestFullscreen(),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape").catch(()=>{}))}catch{}rt("title").classList.add("hide"),setTimeout(()=>{me.calibrate(),Ve("ready"),pe.buzz(40,120)},300)});function Oo(i){er(),L.panel=i,rt(i).classList.add("show"),i==="panelDex"&&My(),i==="panelShop"&&Ah(),i==="panelSettings"&&df(),i==="panelMap"&&by(),ne.click(.08,1800)}function er(){L.panel&&(rt(L.panel).classList.remove("show"),L.panel=null,document.body.classList.remove("aquaOpen"))}rt("btnDex").addEventListener("click",()=>Oo("panelDex"));rt("btnShop").addEventListener("click",()=>Oo("panelShop"));rt("btnSettings").addEventListener("click",()=>Oo("panelSettings"));rt("btnMap").addEventListener("click",()=>Oo("panelMap"));rt("btnAqua").addEventListener("click",()=>cf());document.querySelectorAll(".panel .close").forEach(i=>i.addEventListener("click",er));window.onAndroidBack=()=>rt("ttModal").classList.contains("show")?(Fo(),!0):L.panel?(er(),!0):L.state==="showcase"?(wh(),!0):!1;window.onNativePause=()=>{ne.suspend(),pe.stop(),Le()};window.onNativeResume=()=>{lt.settings.sound&&ne.resume()};document.addEventListener("visibilitychange",()=>{document.hidden&&(Le(),pe.stop())});var Eh={};function _y(){if(Object.keys(Eh).length)return;let i=document.createElement("canvas");i.width=240,i.height=120;let t;try{t=new Tr({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0})}catch{return}t.toneMapping=uo,t.setClearColor(0,0);let e=new Pn;e.add(new Li(16777215,4478310,1.4));let n=new zn(16777215,2.2);n.position.set(.4,1,1),e.add(n);let s=new Te(30,2,.1,10);s.position.set(0,.05,2.1),s.lookAt(0,0,0);for(let r of nn){let a=ns(r,100);a.group.scale.setScalar(1.05),a.group.rotation.y=Math.PI,a.group.rotation.x=.12,a.inner.rotation.x=a.showRotX,a.uniforms.uAmp.value=.03,e.add(a.group),t.render(e,s),Eh[r.id]=i.toDataURL("image/png"),e.remove(a.group),li(a)}t.dispose(),t.forceContextLoss()}function My(){_y();let i=rt("dexGrid");i.innerHTML="";let t=nn.filter(e=>lt.log[e.id]).length;rt("dexCount").textContent=`${t} / ${nn.length}`;for(let e of Js){let n=nn.filter(a=>a.locs[0]===e.id||a.locs.includes(e.id)&&!Js.some(o=>o.id===a.locs[0])),s=nn.filter(a=>a.locs.includes(e.id)),r=document.createElement("div");r.className="dexHead",r.innerHTML=`${e.icon} ${e.name} <small>${s.filter(a=>lt.log[a.id]).length} / ${s.length}</small>`,i.appendChild(r);for(let a of n){let o=lt.log[a.id],l=ci[a.rarity],c=document.createElement("div");c.className="dexItem"+(o?"":" unknown"),c.style.setProperty("--rc",l.color),c.innerHTML=`<img src="${Eh[a.id]||""}" alt="">
        <div class="dn" style="${o?`color:${l.color}`:""}">${o?a.name:"???"}</div>
        <div class="ds" style="color:${l.color}">${l.name}</div>
        <div class="dl">${o?`\uCD5C\uB300 ${o.maxLen.toFixed(1)}cm \xB7 ${o.n}\uB9C8\uB9AC`:"\uBBF8\uBC1C\uACAC"}</div>`,c.addEventListener("click",()=>{let h=a.hours.map(([d,f])=>`${d}~${f}\uC2DC`).join(", "),u=a.locs.map(d=>is(d).name).join(", ");o&&o.best?lf(bo(o.best,a,{badge:"\u{1F3C6} \uCD5C\uACE0 \uAE30\uB85D",footer:`<div class="d4note">\uD65C\uB3D9 \uC2DC\uAC04 ${h} \xB7 ${Sh[a.zone]} \xB7 \uCD1D ${o.n}\uB9C8\uB9AC</div>`})):o?rt("dexDetail").innerHTML=`<b style="color:${l.color}">${a.name}</b> \xB7 ${a.desc}<br><small>${u} \xB7 ${h} \xB7 \uCD5C\uB300 ${o.maxLen.toFixed(1)}cm</small>`:rt("dexDetail").innerHTML=`<b>???</b> \xB7 <span style="color:${l.color}">${l.name}</span><br><small>\uD78C\uD2B8: ${u}\uC758 ${Sh[a.zone]}, ${h}\uC5D0 \uD65C\uBC1C\uD558\uB2E4\uACE0 \uD55C\uB2E4.${a.minRod>0?` (${Fi[a.minRod].name} \uC774\uC0C1 \uAD8C\uC7A5)`:""}</small>`}),i.appendChild(c)}}rt("dexDetail").innerHTML=`<small>\uCD1D ${lt.total}\uB9C8\uB9AC\uB97C \uB09A\uC558\uC5B4\uC694. \uC7A1\uC740 \uBB3C\uACE0\uAE30\uB97C \uB204\uB974\uBA74 \uCD5C\uACE0 \uAE30\uB85D \uC815\uBCF4\uB97C \uBCFC \uC218 \uC788\uC5B4\uC694.</small>`}function lf(i,t){let e=rt("ttModal");e.innerHTML=`<div class="ttWrap">${i}${t||""}</div>`,e.classList.add("show"),e.onclick=n=>{n.target===e&&Fo()}}function Fo(){rt("ttModal").classList.remove("show")}function by(){let i=rt("mapList");i.innerHTML="",rt("mapCoins").textContent=lt.coins.toLocaleString();for(let t of Js){let e=nn.filter(c=>c.locs.includes(t.id)),n=e.filter(c=>lt.log[c.id]).length,s=lt.unlocked.includes(t.id),r=lt.loc===t.id,a=document.createElement("div");a.className="mapItem"+(r?" here":"")+(s?"":" locked"),a.style.background=t.card;let o=e.reduce((c,h)=>h.rarity>c.rarity?h:c,e[0]);a.innerHTML=`<div class="mi">${t.icon}</div>
      <div class="mt"><b>${t.name}</b>${r?' <span class="tag">\uD604\uC7AC \uC704\uCE58</span>':""}<br><small>${t.desc}</small>
      <div class="mf">\u{1F41F} ${n} / ${e.length}\uC885 \xB7 \uB300\uD45C \uC5B4\uC885: <span style="color:${ci[o.rarity].color}">${lt.log[o.id]?o.name:"???"}</span></div></div>`;let l=document.createElement("button");r?(l.textContent="\uB09A\uC2DC \uC911",l.disabled=!0):s?(l.textContent="\uC774\uB3D9",l.onclick=()=>Th(t.id)):(l.textContent=`\u{1F513} ${t.price.toLocaleString()}`,l.disabled=lt.coins<t.price,l.onclick=()=>{lt.coins<t.price||(lt.coins-=t.price,lt.unlocked.push(t.id),Le(),ne.coin(),Th(t.id))}),a.appendChild(l),i.appendChild(a)}}function Th(i){if(!["ready","title","waiting"].includes(L.state)){Mn("\uC9C0\uAE08\uC740 \uC774\uB3D9\uD560 \uC218 \uC5C6\uC5B4\uC694",1.4,"bad");return}er();let t=rt("fade"),e=is(i);rt("fadeText").textContent=`${e.icon} ${e.name}`,t.classList.add("show"),setTimeout(()=>{let n=he.hour;he.dispose(),lt.loc=i,he=new Wr(je,e,Dn,js),he.setHour(n),window.__debug.world=he;for(let s of $r)je.remove(s.group),li(s);$r.length=0;for(let s=0;s<7;s++)Ch();L.fish&&(Qd(L.fish),L.fish=null),Ve("ready"),Le(),ui(!0),setTimeout(()=>{t.classList.remove("show"),Mn(`\u{1F4CD} ${e.name}`,2)},250)},650)}var qn=new wo,Wn=null;function cf(){er(),L.panel="panelAqua",rt("panelAqua").classList.add("show"),document.body.classList.add("aquaOpen"),qn.setFish(lt.tank.map(i=>({sp:nn.find(t=>t.id===i.id),len:i.len}))),qn.resize(window.innerWidth,window.innerHeight),hf(),ne.plop(.6)}function hf(){rt("aquaCount").textContent=`${lt.tank.length} / ${Yr}`;let i=rt("aquaList");i.innerHTML=lt.tank.length?"":'<div class="aquaEmpty">\uC544\uC9C1 \uC5B4\uD56D\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC694. \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC73C\uBA74 "\uC5B4\uD56D\uC5D0 \uB123\uAE30"\uB97C \uB20C\uB7EC\uBCF4\uC138\uC694!</div>',lt.tank.forEach((t,e)=>{let n=nn.find(r=>r.id===t.id),s=document.createElement("button");s.className="aquaChip",s.style.setProperty("--rc",ci[n.rarity].color),s.innerHTML=`${t.ancient?"\u269C ":""}${n.name} <small>${t.len.toFixed(0)}cm</small>`,s.onclick=()=>uf(e),i.appendChild(s)})}function uf(i){let t=lt.tank[i];if(!t)return;let e=nn.find(s=>s.id===t.id),n=Mo(t,e);lf(bo(t,e),`<div class="d4btns">
    <button class="d4btn gold" id="tankSell">\uD310\uB9E4 <b>+${n.value.toLocaleString()}</b></button>
    <button class="d4btn" id="tankRelease">\u{1F30A} \uBC29\uC0DD\uD558\uAE30</button></div>`),rt("tankSell").onclick=()=>{lt.tank.splice(i,1),lt.coins+=n.value,Le(),ne.coin(),Fo(),Wd(),ui(!0)},rt("tankRelease").onclick=()=>{lt.tank.splice(i,1),Le(),ne.splash(.5),Fo(),Wd(),Mn(`${e.name}\uC744(\uB97C) \uB193\uC544\uC8FC\uC5C8\uC5B4\uC694`,1.6)}}function Wd(){qn.setFish(lt.tank.map(i=>({sp:nn.find(t=>t.id===i.id),len:i.len}))),hf()}var Zr=rt("aquaView");Zr.addEventListener("pointerdown",i=>{Wn={x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY},Zr.setPointerCapture(i.pointerId)});Zr.addEventListener("pointermove",i=>{Wn&&(qn.rotate(i.clientX-Wn.x,i.clientY-Wn.y),Wn.x=i.clientX,Wn.y=i.clientY)});Zr.addEventListener("pointerup",i=>{if(Wn&&Math.hypot(i.clientX-Wn.sx,i.clientY-Wn.sy)<8){let t=qn.pick(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1);t>=0&&uf(t)}Wn=null});Zr.addEventListener("wheel",i=>{qn.zoom(i.deltaY*.001),i.preventDefault()},{passive:!1});function Ah(){let i=rt("shopList");i.innerHTML="",rt("shopCoins").textContent=lt.coins.toLocaleString();for(let t of Fi){let e=lt.owned.includes(t.id),n=lt.rod===t.id,s=document.createElement("div");s.className="shopItem"+(n?" equipped":""),s.innerHTML=`<div class="rodSwatch" style="background:${t.color}"></div>
      <div class="si"><b>${t.name}</b><br><small>${t.desc}</small><br>
      <small>\uD798 ${"\u25A0".repeat(Math.round(t.power*1.4))} \xB7 \uB9B4 \uC18D\uB3C4 ${t.reel.toFixed(1)} \xB7 \uB0B4\uAD6C ${"\u25A0".repeat(Math.round(t.tolerance*5))}</small></div>`;let r=document.createElement("button");n?(r.textContent="\uC7A5\uCC29 \uC911",r.disabled=!0):e?(r.textContent="\uC7A5\uCC29",r.onclick=()=>{lt.rod=t.id,hi(),Le(),Ah(),ui(!0),ne.click()}):(r.textContent=`\u{1F4B0} ${t.price.toLocaleString()}`,r.disabled=lt.coins<t.price,r.onclick=()=>{lt.coins<t.price||(lt.coins-=t.price,lt.owned.push(t.id),lt.rod=t.id,hi(),Le(),Ah(),ui(!0),ne.coin(),pe.catch())}),s.appendChild(r),i.appendChild(s)}}function df(){let i=lt.settings;rt("setVib").checked=i.vib,rt("setVibStr").value=i.vibStrength,rt("setSound").checked=i.sound,rt("setSensors").checked=i.sensors,rt("setSens").value=i.sens,rt("setQuality").value=js;let t=Bo();rt("sensorStatus").textContent=t?`\u2705 \uBAA8\uC158 \uC13C\uC11C \uAC10\uC9C0\uB428 (${me.mode==="native"?"\uC548\uB4DC\uB85C\uC774\uB4DC \uB124\uC774\uD2F0\uBE0C":"\uBE0C\uB77C\uC6B0\uC800"})`:"\u26A0 \uBAA8\uC158 \uC13C\uC11C\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC5B4 \uD130\uCE58 \uC870\uC791\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4"}rt("setVib").addEventListener("change",i=>{lt.settings.vib=i.target.checked,hi(),Le(),i.target.checked&&pe.bite()});rt("setVibStr").addEventListener("input",i=>{lt.settings.vibStrength=+i.target.value,hi()});rt("setVibStr").addEventListener("change",()=>{Le(),pe.buzz(120,255)});rt("setSound").addEventListener("change",i=>{lt.settings.sound=i.target.checked,hi(),Le()});rt("setSensors").addEventListener("change",i=>{lt.settings.sensors=i.target.checked,hi(),Le(),df()});rt("setSens").addEventListener("input",i=>{lt.settings.sens=+i.target.value,hi(),Le()});rt("setQuality").addEventListener("change",i=>{lt.settings.quality=i.target.value,Le(),location.reload()});rt("btnCalib").addEventListener("click",()=>{me.calibrate(),Mn("\uD604\uC7AC \uC790\uC138\uB97C \uAE30\uC900\uC73C\uB85C \uBCF4\uC815\uD588\uC5B4\uC694",1.6,"good"),pe.tick()});rt("btnRest").addEventListener("click",()=>{he.setHour(he.hour+3),Le(),ui(!0),Mn(`3\uC2DC\uAC04 \uD734\uC2DD\u2026 ${sf(he.hour)}\uC774 \uB418\uC5C8\uC5B4\uC694`,2),er()});rt("btnTestVib").addEventListener("click",()=>pe.bite());rt("btnReset").addEventListener("click",()=>{confirm("\uBAA8\uB4E0 \uAE30\uB85D\uACFC \uCF54\uC778\uC744 \uCD08\uAE30\uD654\uD560\uAE4C\uC694?")&&(localStorage.removeItem(Rh),location.reload())});var Xd=performance.now(),yh=0;function ff(i){requestAnimationFrame(ff);let t=Math.min(.05,(i-Xd)/1e3);Xd=i,me.update(t);let e=L.panel!==null,n=L.state==="title"||e?0:t/ny;he.update(t,n),e||my(t),ry(t,he.time),ay(t),oy(t),vy(t),Xn.update(t,he),Do>0&&(Do-=t,Do<=0&&(rt("toast").className="")),ui(!1),yh+=t,yh>20&&(yh=0,Le()),L.panel==="panelAqua"?(qn.update(t),qn.render(Dn)):(he.prerender(Dn,Ie),Dn.render(je,Ie)),Sy(t)}var Po=0,_h=0,Mh=0;function Sy(i){if(L.panel!==null||document.hidden||(Po+=i,_h++,Po<4))return;let t=_h/Po;Po=0,_h=0,Mh=t<26?Mh+1:0,Mh>=2&&["title","ready","waiting"].includes(L.state)&&js!=="low"&&!lt.settings.qualityLocked&&!window.__debug.noAutoQuality&&(lt.settings.quality=js==="high"?"medium":"low",lt.settings.qualityLocked=!0,Le(),location.reload())}Ve("title");ui(!0);requestAnimationFrame(ff);var Uo=null;window.__debug={G:L,input:me,world:he,save:lt,cast:(i=.6)=>Ph(i),swing:(i=8)=>me.swingQueue.push(i),reel:i=>{L.reelHeld=i},bite:()=>{L.state==="waiting"&&(L.waitT=0)},setHour:i=>he.setHour(i),start:()=>rt("startBtn").click(),catchNow:(i,t)=>{let e=nn.find(n=>n.id===i);L.fish&&(je.remove(L.fish.group),li(L.fish)),L.fish=ns(e,t||(e.len[0]+e.len[1])/2),L.fish.group.position.set(0,-.4,-12),je.add(L.fish.group),ef()},travel:i=>{lt.unlocked.includes(i)||lt.unlocked.push(i),Th(i)},aqua:()=>cf(),forceSpecies:i=>{Uo=nn.find(e=>e.id===i)}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
