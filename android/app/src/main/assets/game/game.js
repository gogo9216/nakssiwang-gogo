(()=>{var Eu="170";var tm=0,Gd=1,nm=2;var o0=1,Su=2,Bi=3,fs=0,Zt=1,Xe=2,us=0,Dr=1,yn=2,Wd=3,Xd=4,im=5,Us=100,sm=101,rm=102,am=103,om=104,cm=200,lm=201,hm=202,um=203,sh=204,rh=205,dm=206,fm=207,pm=208,mm=209,gm=210,ym=211,vm=212,xm=213,Mm=214,ah=0,oh=1,ch=2,Nr=3,lh=4,hh=5,uh=6,dh=7,Tu=0,_m=1,bm=2,ds=0,wm=1,Em=2,Sm=3,ja=4,Tm=5,Rm=6,Am=7;var c0=300,Fr=301,zr=302,fh=303,ph=304,Tc=306,ui=1e3,Oi=1001,mh=1002,bn=1003,Cm=1004;var yo=1005;var Fn=1006,wl=1007;var Ns=1008;var Yn=1009,l0=1010,h0=1011,ka=1012,Ru=1013,Fs=1014,_i=1015,Ti=1016,Au=1017,Cu=1018,Br=1020,u0=35902,d0=1021,f0=1022,zn=1023,p0=1024,m0=1025,kr=1026,Or=1027,Pu=1028,Iu=1029,g0=1030,Lu=1031;var Du=1033,Jo=33776,Ko=33777,Qo=33778,jo=33779,gh=35840,yh=35841,vh=35842,xh=35843,Mh=36196,_h=37492,bh=37496,wh=37808,Eh=37809,Sh=37810,Th=37811,Rh=37812,Ah=37813,Ch=37814,Ph=37815,Ih=37816,Lh=37817,Dh=37818,kh=37819,Uh=37820,Hh=37821,ec=36492,Nh=36494,Fh=36495,y0=36283,zh=36284,Bh=36285,Oh=36286;var tc=2300,Vh=2301,El=2302,qd=2400,$d=2401,Yd=2402;var Pm=3200,Im=3201;var ku=0,Lm=1,ls="",It="srgb",Kr="srgb-linear",Rc="linear",Ct="srgb";var dr=7680;var Zd=519,Dm=512,km=513,Um=514,v0=515,Hm=516,Nm=517,Fm=518,zm=519,Gh=35044;var Jd="300 es",Vi=2e3,nc=2001,ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kd=1234567,Aa=Math.PI/180,Ua=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function on(i,e,t){return Math.max(e,Math.min(t,i))}function Uu(i,e){return(i%e+e)%e}function Bm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Om(i,e,t){return i!==e?(t-i)/(e-i):0}function Ca(i,e,t){return(1-t)*i+t*e}function Vm(i,e,t,n){return Ca(i,e,1-Math.exp(-t*n))}function Gm(i,e=1){return e-Math.abs(Uu(i,e*2)-e)}function Wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $m(i,e){return i+Math.random()*(e-i)}function Ym(i){return i*(.5-Math.random())}function Zm(i){i!==void 0&&(Kd=i);let e=Kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(i){return i*Aa}function Km(i){return i*Ua}function Qm(i){return(i&i-1)===0&&i!==0}function jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ac={DEG2RAD:Aa,RAD2DEG:Ua,generateUUID:bi,clamp:on,euclideanModulo:Uu,mapLinear:Bm,inverseLerp:Om,lerp:Ca,damp:Vm,pingpong:Gm,smoothstep:Wm,smootherstep:Xm,randInt:qm,randFloat:$m,randFloatSpread:Ym,seededRandom:Zm,degToRad:Jm,radToDeg:Km,isPowerOfTwo:Qm,ceilPowerOfTwo:jm,floorPowerOfTwo:eg,setQuaternionFromProperEuler:tg,normalize:Tt,denormalize:hi},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],x=s[1],M=s[4],v=s[7],A=s[2],S=s[5],R=s[8];return r[0]=a*y+o*x+c*A,r[3]=a*p+o*M+c*S,r[6]=a*m+o*v+c*R,r[1]=l*y+h*x+u*A,r[4]=l*p+h*M+u*S,r[7]=l*m+h*v+u*R,r[2]=d*y+f*x+g*A,r[5]=d*p+f*M+g*S,r[8]=d*m+f*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new tt;function x0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ic(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ng(){let i=ic("canvas");return i.style.display="block",i}var Qd={};function Ta(i){i in Qd||(Qd[i]=!0,console.warn(i))}function ig(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function sg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var pt={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ct&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ct&&(i.r=Ur(i.r),i.g=Ur(i.g),i.b=Ur(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ls?Rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jd=[.64,.33,.3,.6,.15,.06],ef=[.2126,.7152,.0722],tf=[.3127,.329],nf=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[Kr]:{primaries:jd,whitePoint:tf,transfer:Rc,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:ef,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:jd,whitePoint:tf,transfer:Ct,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:ef,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});var fr,Wh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fr===void 0&&(fr=ic("canvas")),fr.width=e.width,fr.height=e.height;let n=fr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ic("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ag=0,sc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tl(s[a].image)):r.push(Tl(s[a]))}else r=Tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Wh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var og=0,wn=class i extends ps{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Fn,a=Ns,o=zn,c=Yn,l=i.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=bi(),this.name="",this.source=new sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==c0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ui:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ui:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=c0;wn.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(f+1)/2,A=(m+1)/2,S=(h+d)/4,R=(u+y)/4,C=(g+p)/4;return M>v&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=R/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=C/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xh=class extends ps{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Xh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rc=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qh=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||c!==d||l!==f||h!==g){let p=1-o,m=c*d+l*f+h*g+u*y,x=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let A=Math.sqrt(M),S=Math.atan2(A,m*x);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A}let v=o*x;if(c=c*p+d*v,l=l*p+f*v,h=h*p+g*v,u=u*p+y*v,p===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new b,rf=new ft,En=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),xo.subVectors(this.max,ma),pr.subVectors(e.a,ma),mr.subVectors(e.b,ma),gr.subVectors(e.c,ma),is.subVectors(mr,pr),ss.subVectors(gr,mr),As.subVectors(pr,gr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-As.z,As.y,is.z,0,-is.x,ss.z,0,-ss.x,As.z,0,-As.x,-is.y,is.x,0,-ss.y,ss.x,0,-As.y,As.x,0];return!Al(t,pr,mr,gr,xo)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,pr,mr,gr,xo))?!1:(Mo.crossVectors(is,ss),t=[Mo.x,Mo.y,Mo.z],Al(t,pr,mr,gr,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ui=[new b,new b,new b,new b,new b,new b,new b,new b],oi=new b,vo=new En,pr=new b,mr=new b,gr=new b,is=new b,ss=new b,As=new b,ma=new b,xo=new b,Mo=new b,Cs=new b;function Al(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=e.dot(Cs),l=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var cg=new En,ga=new b,Cl=new b,Wi=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ga,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(Cl)),this.expandByPoint(ga.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new b,Pl=new b,_o=new b,rs=new b,Il=new b,bo=new b,Ll=new b,Vr=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pl.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(Pl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=rs.dot(this.direction),c=-rs.dot(_o),l=rs.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pl).addScaledVector(_o,d),f}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){Il.subVectors(t,e),bo.subVectors(n,e),Ll.crossVectors(Il,bo);let a=this.direction.dot(Ll),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rs.subVectors(this.origin,e);let c=o*this.direction.dot(bo.crossVectors(rs,bo));if(c<0)return null;let l=o*this.direction.dot(Il.cross(rs));if(l<0||c+l>a)return null;let h=-o*rs.dot(Ll);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,y,p)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),a=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,y=l*u;t[0]=d+y*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,y=l*u;t[0]=d-y*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=y-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lg,e,hg)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),as.crossVectors(n,Hn),as.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),as.crossVectors(n,Hn)),as.normalize(),wo.crossVectors(Hn,as),s[0]=as.x,s[4]=wo.x,s[8]=Hn.x,s[1]=as.y,s[5]=wo.y,s[9]=Hn.y,s[2]=as.z,s[6]=wo.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],x=n[3],M=n[7],v=n[11],A=n[15],S=s[0],R=s[4],C=s[8],w=s[12],_=s[1],I=s[5],z=s[9],B=s[13],O=s[2],J=s[6],Z=s[10],se=s[14],W=s[3],j=s[7],te=s[11],le=s[15];return r[0]=a*S+o*_+c*O+l*W,r[4]=a*R+o*I+c*J+l*j,r[8]=a*C+o*z+c*Z+l*te,r[12]=a*w+o*B+c*se+l*le,r[1]=h*S+u*_+d*O+f*W,r[5]=h*R+u*I+d*J+f*j,r[9]=h*C+u*z+d*Z+f*te,r[13]=h*w+u*B+d*se+f*le,r[2]=g*S+y*_+p*O+m*W,r[6]=g*R+y*I+p*J+m*j,r[10]=g*C+y*z+p*Z+m*te,r[14]=g*w+y*B+p*se+m*le,r[3]=x*S+M*_+v*O+A*W,r[7]=x*R+M*I+v*J+A*j,r[11]=x*C+M*z+v*Z+A*te,r[15]=x*w+M*B+v*se+A*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+y*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+p*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+m*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],x=u*p*l-y*d*l+y*c*f-o*p*f-u*c*m+o*d*m,M=g*d*l-h*p*l-g*c*f+a*p*f+h*c*m-a*d*m,v=h*y*l-g*u*l+g*o*f-a*y*f-h*o*m+a*u*m,A=g*u*c-h*y*c-g*o*d+a*y*d+h*o*p-a*u*p,S=t*x+n*M+s*v+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=x*R,e[1]=(y*d*r-u*p*r-y*s*f+n*p*f+u*s*m-n*d*m)*R,e[2]=(o*p*r-y*c*r+y*s*l-n*p*l-o*s*m+n*c*m)*R,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*R,e[4]=M*R,e[5]=(h*p*r-g*d*r+g*s*f-t*p*f-h*s*m+t*d*m)*R,e[6]=(g*c*r-a*p*r-g*s*l+t*p*l+a*s*m-t*c*m)*R,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*R,e[8]=v*R,e[9]=(g*u*r-h*y*r-g*n*f+t*y*f+h*n*m-t*u*m)*R,e[10]=(a*y*r-g*o*r+g*n*l-t*y*l-a*n*m+t*o*m)*R,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*R,e[12]=A*R,e[13]=(h*y*s-g*u*s+g*n*d-t*y*d-h*n*p+t*u*p)*R,e[14]=(g*o*s-a*y*s-g*n*c+t*y*c+a*n*p-t*o*p)*R,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,y=a*h,p=a*u,m=o*u,x=c*l,M=c*h,v=c*u,A=n.x,S=n.y,R=n.z;return s[0]=(1-(y+m))*A,s[1]=(f+v)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+M)*R,s[9]=(p-x)*R,s[10]=(1-(d+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=yr.set(s[0],s[1],s[2]).length(),a=yr.set(s[4],s[5],s[6]).length(),o=yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ci.copy(this);let l=1/r,h=1/a,u=1/o;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Vi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(o===Vi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nc)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,f=(n+s)*h,g,y;if(o===Vi)g=(a+r)*u,y=-2*u;else if(o===nc)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new b,ci=new Ue,lg=new b(0,0,0),hg=new b(1,1,1),as=new b,wo=new b,Hn=new b,af=new Ue,of=new ft,Lt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(on(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return of.setFromEuler(this),this.setFromQuaternion(of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lt.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ug=0,cf=new b,vr=new ft,Ni=new Ue,Eo=new b,ya=new b,dg=new b,fg=new ft,lf=new b(1,0,0),hf=new b(0,1,0),uf=new b(0,0,1),df={type:"added"},pg={type:"removed"},xr={type:"childadded",child:null},Dl={type:"childremoved",child:null},un=class i extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new b,t=new Lt,n=new ft,s=new b(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new tt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(lf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return cf.copy(e).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ya,Eo,this.up):Ni.lookAt(Eo,ya,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Ni),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(df),xr.child=e,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pg),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(df),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new b(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new b,Fi=new b,kl=new b,zi=new b,Mr=new b,_r=new b,ff=new b,Ul=new b,Hl=new b,Nl=new b,Fl=new ct,zl=new ct,Bl=new ct,hs=class i{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),Fi.subVectors(n,t),kl.subVectors(e,t);let a=li.dot(li),o=li.dot(Fi),c=li.dot(kl),l=Fi.dot(Fi),h=Fi.dot(kl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fl.setScalar(0),zl.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Fi.subVectors(e,t),li.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),li.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Mr.subVectors(s,n),_r.subVectors(r,n),Ul.subVectors(e,n);let c=Mr.dot(Ul),l=_r.dot(Ul);if(c<=0&&l<=0)return t.copy(n);Hl.subVectors(e,s);let h=Mr.dot(Hl),u=_r.dot(Hl);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Mr,a);Nl.subVectors(e,r);let f=Mr.dot(Nl),g=_r.dot(Nl);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(_r,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return ff.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(ff,o);let m=1/(p+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(Mr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},M0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},So={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Uu(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ol(a,r,e+1/3),this.g=Ol(a,r,e),this.b=Ol(a,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=M0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return pt.fromWorkingColorSpace(gn.copy(this),e),Math.round(on(gn.r*255,0,255))*65536+Math.round(on(gn.g*255,0,255))*256+Math.round(on(gn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=It){pt.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(So);let n=Ca(os.h,So.h,t),s=Ca(os.s,So.s,t),r=Ca(os.l,So.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ee;ee.NAMES=M0;var mg=0,di=class extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=bi(),this.name="",this.blending=Dr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==fs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sh&&(n.blendSrc=this.blendSrc),this.blendDst!==rh&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jt=class extends di{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=Tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new b,To=new re,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gh&&(e.usage=this.usage),e}};var ac=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oc=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Te=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gg=0,$n=new Ue,Vl=new un,br=new b,Nn=new En,va=new En,hn=new b,Be=class i extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(x0(e)?oc:ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];va.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Nn.min,va.min),Nn.expandByPoint(hn),hn.addVectors(Nn.max,va.max),Nn.expandByPoint(hn)):(Nn.expandByPoint(va.min),Nn.expandByPoint(va.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)hn.fromBufferAttribute(o,l),c&&(br.fromBufferAttribute(e,l),hn.add(br)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new b,c[C]=new b;let l=new b,h=new b,u=new b,d=new re,f=new re,g=new re,y=new b,p=new b;function m(C,w,_){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(y),o[w].add(y),o[_].add(y),c[C].add(p),c[w].add(p),c[_].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,w=x.length;C<w;++C){let _=x[C],I=_.start,z=_.count;for(let B=I,O=I+z;B<O;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new b,v=new b,A=new b,S=new b;function R(C){A.fromBufferAttribute(s,C),S.copy(A);let w=o[C];M.copy(w),M.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(S,w);let I=v.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,w=x.length;C<w;++C){let _=x[C],I=_.start,z=_.count;for(let B=I,O=I+z;B<O;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new b,r=new b,a=new b,o=new b,c=new b,l=new b,h=new b,u=new b;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new Ue,Ps=new Vr,Ro=new Wi,mf=new b,Ao=new b,Co=new b,Po=new b,Gl=new b,Io=new b,gf=new b,Lo=new b,U=class extends un{constructor(e=new Be,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Gl.fromBufferAttribute(u,e),a?Io.addScaledVector(Gl,h):Io.addScaledVector(Gl.sub(t),h))}t.add(Io)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(Ro.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Ro,mf)===null||Ps.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(pf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,A=M;v<A;v+=3){let S=o.getX(v),R=o.getX(v+1),C=o.getX(v+2);s=Do(this,m,e,n,l,h,u,S,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=o.getX(p),M=o.getX(p+1),v=o.getX(p+2);s=Do(this,a,e,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,A=M;v<A;v+=3){let S=v,R=v+1,C=v+2;s=Do(this,m,e,n,l,h,u,S,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=p,M=p+1,v=p+2;s=Do(this,a,e,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function yg(i,e,t,n,s,r,a,o){let c;if(e.side===Zt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===fs,o),c===null)return null;Lo.copy(o),Lo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Lo);return l<t.near||l>t.far?null:{distance:l,point:Lo.clone(),object:i}}function Do(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ao),i.getVertexPosition(c,Co),i.getVertexPosition(l,Po);let h=yg(i,e,t,n,Ao,Co,Po,gf);if(h){let u=new b;hs.getBarycoord(gf,Ao,Co,Po,u),s&&(h.uv=hs.getInterpolatedAttribute(s,o,c,l,u,new re)),r&&(h.uv1=hs.getInterpolatedAttribute(r,o,c,l,u,new re)),a&&(h.normal=hs.getInterpolatedAttribute(a,o,c,l,u,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new b,materialIndex:0};hs.getNormal(Ao,Co,Po,d.normal),h.face=d,h.barycoord=u}return h}var $e=class i extends Be{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(u,2));function g(y,p,m,x,M,v,A,S,R,C,w){let _=v/R,I=A/C,z=v/2,B=A/2,O=S/2,J=R+1,Z=C+1,se=0,W=0,j=new b;for(let te=0;te<Z;te++){let le=te*I-B;for(let we=0;we<J;we++){let Ie=we*_-z;j[y]=Ie*x,j[p]=le*M,j[m]=O,l.push(j.x,j.y,j.z),j[y]=0,j[p]=0,j[m]=S>0?1:-1,h.push(j.x,j.y,j.z),u.push(we/R),u.push(1-te/C),se+=1}}for(let te=0;te<C;te++)for(let le=0;le<R;le++){let we=d+le+J*te,Ie=d+le+J*(te+1),q=d+(le+1)+J*(te+1),ie=d+(le+1)+J*te;c.push(we,Ie,ie),c.push(Ie,q,ie),W+=6}o.addGroup(f,W,w),f+=W,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Gr(i[t]);for(let s in n)e[s]=n[s]}return e}function vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Xs={clone:Gr,merge:Mn},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends di{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cc=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new b,yf=new re,vf=new re,Ut=class extends cc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,yf,vf),t.subVectors(vf,yf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Er=1,Na=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(wr,Er,e,t);s.layers=this.layers,this.add(s);let r=new Ut(wr,Er,e,t);r.layers=this.layers,this.add(r);let a=new Ut(wr,Er,e,t);a.layers=this.layers,this.add(a);let o=new Ut(wr,Er,e,t);o.layers=this.layers,this.add(o);let c=new Ut(wr,Er,e,t);c.layers=this.layers,this.add(c);let l=new Ut(wr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===nc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lc=class extends wn{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Fr,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fa=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:us});r.uniforms.tEquirect.value=t;let a=new U(s,r),o=t.minFilter;return t.minFilter===Ns&&(t.minFilter=Fn),new Na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Wl=new b,_g=new b,bg=new tt,_n=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(_g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bg.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new Wi,ko=new b,za=class{constructor(e=new _n,t=new _n,n=new _n,s=new _n,r=new _n,a=new _n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],p=s[11],m=s[12],x=s[13],M=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,p-f,v-m).normalize(),n[1].setComponents(c+r,d+l,p+f,v+m).normalize(),n[2].setComponents(c+a,d+h,p+g,v+x).normalize(),n[3].setComponents(c-a,d-h,p-g,v-x).normalize(),n[4].setComponents(c-o,d-u,p-y,v-M).normalize(),t===Vi)n[5].setComponents(c+o,d+u,p+y,v+M).normalize();else if(t===nc)n[5].setComponents(o,u,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function b0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wg(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var qt=class i extends Be{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let x=m*d-a;for(let M=0;M<l;M++){let v=M*u-r;g.push(v,-x,0),y.push(0,0,1),p.push(M/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let M=x+l*m,v=x+l*(m+1),A=x+1+l*(m+1),S=x+1+l*m;f.push(M,v,S),f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lg=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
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
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,my=`uniform bool receiveShadow;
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
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_y=`PhysicalMaterial material;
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
#endif`,by=`struct PhysicalMaterial {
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
}`,wy=`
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ry=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dy=`#if defined( USE_POINTS_UV )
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
#endif`,ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ny=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`#ifdef USE_MORPHTARGETS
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
#endif`,By=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qy=`#ifdef USE_NORMALMAP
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
#endif`,$y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cv=`float getShadowMask() {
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
}`,lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`#include <common>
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
}`,Pv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,zv=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,Ov=`#define MATCAP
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
}`,Vv=`#define MATCAP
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
}`,Gv=`#define NORMAL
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define PHONG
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
}`,qv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,Kv=`uniform float size;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Eg,alphahash_pars_fragment:Sg,alphamap_fragment:Tg,alphamap_pars_fragment:Rg,alphatest_fragment:Ag,alphatest_pars_fragment:Cg,aomap_fragment:Pg,aomap_pars_fragment:Ig,batching_pars_vertex:Lg,batching_vertex:Dg,begin_vertex:kg,beginnormal_vertex:Ug,bsdfs:Hg,iridescence_fragment:Ng,bumpmap_pars_fragment:Fg,clipping_planes_fragment:zg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Vg,color_fragment:Gg,color_pars_fragment:Wg,color_pars_vertex:Xg,color_vertex:qg,common:$g,cube_uv_reflection_fragment:Yg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Jg,displacementmap_vertex:Kg,emissivemap_fragment:Qg,emissivemap_pars_fragment:jg,colorspace_fragment:ey,colorspace_pars_fragment:ty,envmap_fragment:ny,envmap_common_pars_fragment:iy,envmap_pars_fragment:sy,envmap_pars_vertex:ry,envmap_physical_pars_fragment:gy,envmap_vertex:ay,fog_vertex:oy,fog_pars_vertex:cy,fog_fragment:ly,fog_pars_fragment:hy,gradientmap_pars_fragment:uy,lightmap_pars_fragment:dy,lights_lambert_fragment:fy,lights_lambert_pars_fragment:py,lights_pars_begin:my,lights_toon_fragment:yy,lights_toon_pars_fragment:vy,lights_phong_fragment:xy,lights_phong_pars_fragment:My,lights_physical_fragment:_y,lights_physical_pars_fragment:by,lights_fragment_begin:wy,lights_fragment_maps:Ey,lights_fragment_end:Sy,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:Ry,logdepthbuf_pars_vertex:Ay,logdepthbuf_vertex:Cy,map_fragment:Py,map_pars_fragment:Iy,map_particle_fragment:Ly,map_particle_pars_fragment:Dy,metalnessmap_fragment:ky,metalnessmap_pars_fragment:Uy,morphinstance_vertex:Hy,morphcolor_vertex:Ny,morphnormal_vertex:Fy,morphtarget_pars_vertex:zy,morphtarget_vertex:By,normal_fragment_begin:Oy,normal_fragment_maps:Vy,normal_pars_fragment:Gy,normal_pars_vertex:Wy,normal_vertex:Xy,normalmap_pars_fragment:qy,clearcoat_normal_fragment_begin:$y,clearcoat_normal_fragment_maps:Yy,clearcoat_pars_fragment:Zy,iridescence_pars_fragment:Jy,opaque_fragment:Ky,packing:Qy,premultiplied_alpha_fragment:jy,project_vertex:ev,dithering_fragment:tv,dithering_pars_fragment:nv,roughnessmap_fragment:iv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:rv,shadowmap_pars_vertex:av,shadowmap_vertex:ov,shadowmask_pars_fragment:cv,skinbase_vertex:lv,skinning_pars_vertex:hv,skinning_vertex:uv,skinnormal_vertex:dv,specularmap_fragment:fv,specularmap_pars_fragment:pv,tonemapping_fragment:mv,tonemapping_pars_fragment:gv,transmission_fragment:yv,transmission_pars_fragment:vv,uv_pars_fragment:xv,uv_pars_vertex:Mv,uv_vertex:_v,worldpos_vertex:bv,background_vert:wv,background_frag:Ev,backgroundCube_vert:Sv,backgroundCube_frag:Tv,cube_vert:Rv,cube_frag:Av,depth_vert:Cv,depth_frag:Pv,distanceRGBA_vert:Iv,distanceRGBA_frag:Lv,equirect_vert:Dv,equirect_frag:kv,linedashed_vert:Uv,linedashed_frag:Hv,meshbasic_vert:Nv,meshbasic_frag:Fv,meshlambert_vert:zv,meshlambert_frag:Bv,meshmatcap_vert:Ov,meshmatcap_frag:Vv,meshnormal_vert:Gv,meshnormal_frag:Wv,meshphong_vert:Xv,meshphong_frag:qv,meshphysical_vert:$v,meshphysical_frag:Yv,meshtoon_vert:Zv,meshtoon_frag:Jv,points_vert:Kv,points_frag:Qv,shadow_vert:jv,shadow_frag:ex,sprite_vert:tx,sprite_frag:nx},ye={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Mi={basic:{uniforms:Mn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Mn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ee(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Mn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Mn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Mn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ee(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Mn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Mn([ye.points,ye.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Mn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Mn([ye.common,ye.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Mn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Mn([ye.sprite,ye.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Mn([ye.common,ye.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Mn([ye.lights,ye.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Mi.physical={uniforms:Mn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Uo={r:0,b:0,g:0},Ls=new Lt,ix=new Ue;function sx(i,e,t,n,s,r,a){let o=new ee(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function y(x){let M=!1,v=g(x);v===null?m(o,c):v&&v.isColor&&(m(v,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===Tc)?(h===void 0&&(h=new U(new $e(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Gr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ls.copy(M.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(Ls)),h.material.toneMapped=pt.getTransfer(v.colorSpace)!==Ct,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new U(new qt(2,2),new Ht({name:"BackgroundMaterial",uniforms:Gr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=pt.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(Uo,_0(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),c=M,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(o,c)},render:y,addToRenderList:p}}function rx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,I,z,B,O){let J=!1,Z=u(B,z,I);r!==Z&&(r=Z,l(r.object)),J=f(_,B,z,O),J&&g(_,B,z,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(_,I,z,B),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,I,z){let B=z.wireframe===!0,O=n[_.id];O===void 0&&(O={},n[_.id]=O);let J=O[I.id];J===void 0&&(J={},O[I.id]=J);let Z=J[B];return Z===void 0&&(Z=d(c()),J[B]=Z),Z}function d(_){let I=[],z=[],B=[];for(let O=0;O<t;O++)I[O]=0,z[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:B,object:_,attributes:{},index:null}}function f(_,I,z,B){let O=r.attributes,J=I.attributes,Z=0,se=z.getAttributes();for(let W in se)if(se[W].location>=0){let te=O[W],le=J[W];if(le===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(le=_.instanceColor)),te===void 0||te.attribute!==le||le&&te.data!==le.data)return!0;Z++}return r.attributesNum!==Z||r.index!==B}function g(_,I,z,B){let O={},J=I.attributes,Z=0,se=z.getAttributes();for(let W in se)if(se[W].location>=0){let te=J[W];te===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(te=_.instanceColor));let le={};le.attribute=te,te&&te.data&&(le.data=te.data),O[W]=le,Z++}r.attributes=O,r.attributesNum=Z,r.index=B}function y(){let _=r.newAttributes;for(let I=0,z=_.length;I<z;I++)_[I]=0}function p(_){m(_,0)}function m(_,I){let z=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;z[_]=1,B[_]===0&&(i.enableVertexAttribArray(_),B[_]=1),O[_]!==I&&(i.vertexAttribDivisor(_,I),O[_]=I)}function x(){let _=r.newAttributes,I=r.enabledAttributes;for(let z=0,B=I.length;z<B;z++)I[z]!==_[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function M(_,I,z,B,O,J,Z){Z===!0?i.vertexAttribIPointer(_,I,z,O,J):i.vertexAttribPointer(_,I,z,B,O,J)}function v(_,I,z,B){y();let O=B.attributes,J=z.getAttributes(),Z=I.defaultAttributeValues;for(let se in J){let W=J[se];if(W.location>=0){let j=O[se];if(j===void 0&&(se==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),se==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){let te=j.normalized,le=j.itemSize,we=e.get(j);if(we===void 0)continue;let Ie=we.buffer,q=we.type,ie=we.bytesPerElement,ve=q===i.INT||q===i.UNSIGNED_INT||j.gpuType===Ru;if(j.isInterleavedBufferAttribute){let ue=j.data,Se=ue.stride,Ne=j.offset;if(ue.isInstancedInterleavedBuffer){for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve,ue.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)p(W.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let Ve=0;Ve<W.locationSize;Ve++)M(W.location+Ve,le/W.locationSize,q,te,Se*ie,(Ne+le/W.locationSize*Ve)*ie,ve)}else{if(j.isInstancedBufferAttribute){for(let ue=0;ue<W.locationSize;ue++)m(W.location+ue,j.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ue=0;ue<W.locationSize;ue++)p(W.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let ue=0;ue<W.locationSize;ue++)M(W.location+ue,le/W.locationSize,q,te,le*ie,le/W.locationSize*ue*ie,ve)}}else if(Z!==void 0){let te=Z[se];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(W.location,te);break;case 3:i.vertexAttrib3fv(W.location,te);break;case 4:i.vertexAttrib4fv(W.location,te);break;default:i.vertexAttrib1fv(W.location,te)}}}}x()}function A(){C();for(let _ in n){let I=n[_];for(let z in I){let B=I[z];for(let O in B)h(B[O].object),delete B[O];delete I[z]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let z in I){let B=I[z];for(let O in B)h(B[O].object),delete B[O];delete I[z]}delete n[_.id]}function R(_){for(let I in n){let z=n[I];if(z[_.id]===void 0)continue;let B=z[_.id];for(let O in B)h(B[O].object),delete B[O];delete z[_.id]}}function C(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function ax(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ox(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let C=R===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==_i&&!C)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:S}}function cx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new _n,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let x=r?0:n,M=x*4,v=m.clippingState||null;c.value=v,v=h(g,d,M,f);for(let A=0;A!==M;++A)v[A]=t[A];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=f+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=f;M!==y;++M,v+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function lx(i){let e=new WeakMap;function t(a,o){return o===fh?a.mapping=Fr:o===ph&&(a.mapping=zr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===fh||o===ph)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Fa(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var hc=class extends cc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ir=4,xf=[.125,.215,.35,.446,.526,.582],Hs=20,Xl=new hc,Mf=new ee,ql=null,$l=0,Yl=0,Zl=!1,ks=(1+Math.sqrt(5))/2,Sr=1/ks,_f=[new b(-ks,Sr,0),new b(ks,Sr,0),new b(-Sr,0,ks),new b(Sr,0,ks),new b(0,ks,-Sr),new b(0,ks,Sr),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ql=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ql,$l,Yl),this._renderer.xr.enabled=Zl,e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fr||e.mapping===zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ql=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ti,format:zn,colorSpace:Kr,depthBuffer:!1},s=bf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hx(r)),this._blurMaterial=ux(r,e,t)}return s}_compileMaterial(e){let t=new U(this._lodPlanes[0],e);this._renderer.compile(t,Xl)}_sceneToCubeUV(e,t,n,s){let o=new Ut(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mf),h.toneMapping=ds,h.autoClear=!1;let f=new Jt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new U(new $e,f),y=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,y=!0):(f.color.copy(Mf),y=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):x===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));let M=this._cubeSize;Ho(s,x*M,m>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fr||e.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new U(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ho(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Xl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_f[(s-r-1)%_f.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new U(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hs-1),y=r/g,p=isFinite(r)?1+Math.floor(h*y):Hs;p>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hs}`);let m=[],x=0;for(let R=0;R<Hs;++R){let C=R/y,w=Math.exp(-C*C/2);m.push(w),R===0?x+=w:R<p&&(x+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let v=this._sizeLods[s],A=3*v*(s>M-Ir?s-M+Ir:0),S=4*(this._cubeSize-v);Ho(t,A,S,3*v,2*v),c.setRenderTarget(t),c.render(u,Xl)}};function hx(i){let e=[],t=[],n=[],s=i,r=i-Ir+1+xf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ir?c=xf[a-i+Ir-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,p=2,m=1,x=new Float32Array(y*g*f),M=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let S=0;S<f;S++){let R=S%3*2/3-1,C=S>2?0:-1,w=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];x.set(w,y*g*S),M.set(d,p*g*S);let _=[S,S,S,S,S,S];v.set(_,m*g*S)}let A=new Be;A.setAttribute("position",new rt(x,y)),A.setAttribute("uv",new rt(M,p)),A.setAttribute("faceIndex",new rt(v,m)),e.push(A),s>Ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bf(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=Tc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ux(i,e,t){let n=new Float32Array(Hs),s=new b(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function wf(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Ef(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Hu(){return`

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
	`}function dx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===fh||c===ph,h=c===Fr||c===zr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ms(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new ms(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function px(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)e.remove(y[p])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let y=f[g];for(let p=0,m=y.length;p<m;p++)e.update(y[p],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let M=0,v=x.length;M<v;M+=3){let A=x[M+0],S=x[M+1],R=x[M+2];d.push(A,S,S,R,R,A)}}else if(g!==void 0){let x=g.array;y=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){let A=M+0,S=M+1,R=M+2;d.push(A,S,S,R,R,A)}}else return;let p=new(x0(d)?oc:ac)(d,1);p.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function mx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,y){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/a,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*y[x];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*A*4*u),R=new rc(S,v,A,u);R.type=_i,R.needsUpdate=!0;let C=M*4;for(let _=0;_<u;_++){let I=p[_],z=m[_],B=x[_],O=v*A*4*_;for(let J=0;J<I.count;J++){let Z=J*C;f===!0&&(s.fromBufferAttribute(I,J),S[O+Z+0]=s.x,S[O+Z+1]=s.y,S[O+Z+2]=s.z,S[O+Z+3]=0),g===!0&&(s.fromBufferAttribute(z,J),S[O+Z+4]=s.x,S[O+Z+5]=s.y,S[O+Z+6]=s.z,S[O+Z+7]=0),y===!0&&(s.fromBufferAttribute(B,J),S[O+Z+8]=s.x,S[O+Z+9]=s.y,S[O+Z+10]=s.z,S[O+Z+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new re(v,A)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var uc=class extends wn{constructor(e,t,n,s,r,a,o,c,l,h=kr){if(h!==kr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===kr&&(n=Fs),n===void 0&&h===Or&&(n=Br),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bn,this.minFilter=c!==void 0?c:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},w0=new wn,Sf=new uc(1,1),E0=new rc,S0=new qh,T0=new lc,Tf=[],Rf=[],Af=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=Rf[e];t===void 0&&(t=new Int32Array(e),Rf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Pf.set(n),i.uniformMatrix2fv(this.addr,!1,Pf),ln(t,n)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),ln(t,n)}}function Sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),ln(t,n)}}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function Px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sf.compareFunction=v0,r=Sf):r=w0,t.setTexture2D(e||r,s)}function Ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||S0,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||T0,s)}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||E0,s)}function Fx(i){switch(i){case 5126:return xx;case 35664:return Mx;case 35665:return _x;case 35666:return bx;case 35674:return wx;case 35675:return Ex;case 35676:return Sx;case 5124:case 35670:return Tx;case 35667:case 35671:return Rx;case 35668:case 35672:return Ax;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Nx}}function zx(i,e){i.uniform1fv(this.addr,e)}function Bx(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ox(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Vx(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Gx(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wx(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xx(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qx(i,e){i.uniform1iv(this.addr,e)}function $x(i,e){i.uniform2iv(this.addr,e)}function Yx(i,e){i.uniform3iv(this.addr,e)}function Zx(i,e){i.uniform4iv(this.addr,e)}function Jx(i,e){i.uniform1uiv(this.addr,e)}function Kx(i,e){i.uniform2uiv(this.addr,e)}function Qx(i,e){i.uniform3uiv(this.addr,e)}function jx(i,e){i.uniform4uiv(this.addr,e)}function e1(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||w0,r[a])}function t1(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||S0,r[a])}function n1(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||T0,r[a])}function i1(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||E0,r[a])}function s1(i){switch(i){case 5126:return zx;case 35664:return Bx;case 35665:return Ox;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return $x;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Kx;case 36295:return Qx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}var $h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fx(t.type)}},Yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s1(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function If(i,e){i.seq.push(e),i.map[e.id]=e}function r1(i,e,t){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),a=Jl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){If(t,l===void 0?new $h(o,i,e):new Yh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Zh(o),If(t,u)),t=u}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);r1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Lf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a1=37297,o1=0;function c1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Df=new tt;function l1(i){pt._getMatrix(Df,pt.workingColorSpace,i);let e=`mat3( ${Df.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Rc:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+c1(i.getShaderSource(e),a)}else return s}function h1(i,e){let t=l1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u1(i,e){let t;switch(e){case wm:t="Linear";break;case Em:t="Reinhard";break;case Sm:t="Cineon";break;case ja:t="ACESFilmic";break;case Rm:t="AgX";break;case Am:t="Neutral";break;case Tm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var No=new b;function d1(){pt.getLuminanceCoefficients(No);let i=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function p1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ra(i){return i!==""}function Uf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(i){return i.replace(g1,v1)}var y1=new Map;function v1(i,e){let t=nt[e];if(t===void 0){let n=y1.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jh(t)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(x1,M1)}function M1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===o0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function b1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fr:case zr:e="ENVMAP_TYPE_CUBE";break;case Tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zr:e="ENVMAP_MODE_REFRACTION";break}return e}function E1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tu:e="ENVMAP_BLENDING_MULTIPLY";break;case _m:e="ENVMAP_BLENDING_MIX";break;case bm:e="ENVMAP_BLENDING_ADD";break}return e}function S1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function T1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=_1(t),l=b1(t),h=w1(t),u=E1(t),d=S1(t),f=f1(t),g=p1(r),y=s.createProgram(),p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(p=[Ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[Ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?nt.tonemapping_pars_fragment:"",t.toneMapping!==ds?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,h1("linearToOutputTexel",t.outputColorSpace),d1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Jh(a),a=Uf(a,t),a=Hf(a,t),o=Jh(o),o=Uf(o,t),o=Hf(o,t),a=Nf(a),o=Nf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+p+a,v=x+m+o,A=Lf(s,s.VERTEX_SHADER,M),S=Lf(s,s.FRAGMENT_SHADER,v);s.attachShader(y,A),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(y).trim(),B=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(S).trim(),J=!0,Z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,S);else{let se=kf(s,A,"vertex"),W=kf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+se+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||O==="")&&(Z=!1);Z&&(I.diagnostics={runnable:J,programLog:z,vertexShader:{log:B,prefix:p},fragmentShader:{log:O,prefix:m}})}s.deleteShader(A),s.deleteShader(S),C=new Hr(s,y),w=m1(s,y)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,a1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=S,this}var R1=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qh(e),t.set(e,n)),n}},Qh=class{constructor(e){this.id=R1++,this.code=e,this.usedTimes=0}};function A1(i,e,t,n,s,r,a){let o=new Ha,c=new Kh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,_,I,z,B){let O=z.fog,J=B.geometry,Z=w.isMeshStandardMaterial?z.environment:null,se=(w.isMeshStandardMaterial?t:e).get(w.envMap||Z),W=se&&se.mapping===Tc?se.image.height:null,j=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let te=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,le=te!==void 0?te.length:0,we=0;J.morphAttributes.position!==void 0&&(we=1),J.morphAttributes.normal!==void 0&&(we=2),J.morphAttributes.color!==void 0&&(we=3);let Ie,q,ie,ve;if(j){let dt=Mi[j];Ie=dt.vertexShader,q=dt.fragmentShader}else Ie=w.vertexShader,q=w.fragmentShader,c.update(w),ie=c.getVertexShaderID(w),ve=c.getFragmentShaderID(w);let ue=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ne=B.isInstancedMesh===!0,Ve=B.isBatchedMesh===!0,ht=!!w.map,Oe=!!w.matcap,Nt=!!se,H=!!w.aoMap,rn=!!w.lightMap,je=!!w.bumpMap,Ze=!!w.normalMap,De=!!w.displacementMap,bt=!!w.emissiveMap,ke=!!w.metalnessMap,P=!!w.roughnessMap,E=w.anisotropy>0,V=w.clearcoat>0,ne=w.dispersion>0,ae=w.iridescence>0,K=w.sheen>0,Re=w.transmission>0,fe=E&&!!w.anisotropyMap,xe=V&&!!w.clearcoatMap,st=V&&!!w.clearcoatNormalMap,oe=V&&!!w.clearcoatRoughnessMap,be=ae&&!!w.iridescenceMap,Fe=ae&&!!w.iridescenceThicknessMap,Ge=K&&!!w.sheenColorMap,_e=K&&!!w.sheenRoughnessMap,ot=!!w.specularMap,Je=!!w.specularColorMap,pe=!!w.specularIntensityMap,k=Re&&!!w.transmissionMap,ce=Re&&!!w.thicknessMap,Y=!!w.gradientMap,Q=!!w.alphaMap,de=w.alphaTest>0,ge=!!w.alphaHash,We=!!w.extensions,At=ds;w.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(At=i.toneMapping);let an={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:Ie,fragmentShader:q,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:ve,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ve,batchingColor:Ve&&B._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&B.instanceColor!==null,instancingMorph:Ne&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Kr,alphaToCoverage:!!w.alphaToCoverage,map:ht,matcap:Oe,envMap:Nt,envMapMode:Nt&&se.mapping,envMapCubeUVHeight:W,aoMap:H,lightMap:rn,bumpMap:je,normalMap:Ze,displacementMap:d&&De,emissiveMap:bt,normalMapObjectSpace:Ze&&w.normalMapType===Lm,normalMapTangentSpace:Ze&&w.normalMapType===ku,metalnessMap:ke,roughnessMap:P,anisotropy:E,anisotropyMap:fe,clearcoat:V,clearcoatMap:xe,clearcoatNormalMap:st,clearcoatRoughnessMap:oe,dispersion:ne,iridescence:ae,iridescenceMap:be,iridescenceThicknessMap:Fe,sheen:K,sheenColorMap:Ge,sheenRoughnessMap:_e,specularMap:ot,specularColorMap:Je,specularIntensityMap:pe,transmission:Re,transmissionMap:k,thicknessMap:ce,gradientMap:Y,opaque:w.transparent===!1&&w.blending===Dr&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:de,alphaHash:ge,combine:w.combine,mapUv:ht&&y(w.map.channel),aoMapUv:H&&y(w.aoMap.channel),lightMapUv:rn&&y(w.lightMap.channel),bumpMapUv:je&&y(w.bumpMap.channel),normalMapUv:Ze&&y(w.normalMap.channel),displacementMapUv:De&&y(w.displacementMap.channel),emissiveMapUv:bt&&y(w.emissiveMap.channel),metalnessMapUv:ke&&y(w.metalnessMap.channel),roughnessMapUv:P&&y(w.roughnessMap.channel),anisotropyMapUv:fe&&y(w.anisotropyMap.channel),clearcoatMapUv:xe&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:st&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:_e&&y(w.sheenRoughnessMap.channel),specularMapUv:ot&&y(w.specularMap.channel),specularColorMapUv:Je&&y(w.specularColorMap.channel),specularIntensityMapUv:pe&&y(w.specularIntensityMap.channel),transmissionMapUv:k&&y(w.transmissionMap.channel),thicknessMapUv:ce&&y(w.thicknessMap.channel),alphaMapUv:Q&&y(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ze||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!J.attributes.uv&&(ht||Q),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Se,skinning:B.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:we,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:ht&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===Ct,decodeVideoTextureEmissive:bt&&w.emissiveMap.isVideoTexture===!0&&pt.getTransfer(w.emissiveMap.colorSpace)===Ct,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Xe,flipSided:w.side===Zt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:We&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&w.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function m(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)_.push(I),_.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(x(_,w),M(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function x(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let _=g[w.type],I;if(_){let z=Mi[_];I=Xs.clone(z.uniforms)}else I=w.uniforms;return I}function A(w,_){let I;for(let z=0,B=h.length;z<B;z++){let O=h[z];if(O.cacheKey===_){I=O,++I.usedTimes;break}}return I===void 0&&(I=new T1(i,_,w,r),h.push(I)),I}function S(w){if(--w.usedTimes===0){let _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:C}}function C1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function P1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,y,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=p),e++,m}function o(u,d,f,g,y,p){let m=a(u,d,f,g,y,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(u,d,f,g,y,p){let m=a(u,d,f,g,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||P1),n.length>1&&n.sort(d||zf),s.length>1&&s.sort(d||zf)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function I1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Bf,i.set(n,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function L1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new ee};break;case"SpotLight":t={position:new b,direction:new b,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":t={color:new ee,position:new b,halfWidth:new b,halfHeight:new b};break}return i[e.id]=t,t}}}function D1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k1=0;function U1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H1(i){let e=new L1,t=D1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new b);let s=new b,r=new Ue,a=new Ue;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,x=0,M=0,v=0,A=0,S=0,R=0;l.sort(U1);for(let w=0,_=l.length;w<_;w++){let I=l[w],z=I.color,B=I.intensity,O=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*B,u+=z.g*B,d+=z.b*B;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(I.sh.coefficients[Z],B);R++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let se=I.shadow,W=t.get(I);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=I.shadow.matrix,x++}n.directional[f]=Z,f++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(z).multiplyScalar(B),Z.distance=O,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[y]=Z;let se=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,se.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[y]=se.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=J,v++}y++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy(z).multiplyScalar(B),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=Z,p++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let se=I.shadow,W=t.get(I);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(B),Z.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[m]=Z,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==A||C.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,C.directionalLength=f,C.pointLength=g,C.spotLength=y,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=A,C.numLightProbes=R,n.version=k1++)}function c(l,h){let u=0,d=0,f=0,g=0,y=0,p=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let M=l[m];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),y++}}}return{setup:o,setupView:c,state:n}}function Of(i){let e=new H1(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function N1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Of(i),e.set(s,[o])):r>=a.length?(o=new Of(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jh=class extends di{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eu=class extends di{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`;function B1(i,e,t){let n=new za,s=new re,r=new re,a=new ct,o=new jh({depthPacking:Im}),c=new eu,l={},h=t.maxTextureSize,u={[fs]:Zt,[Zt]:fs,[Xe]:Xe},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:F1,fragmentShader:z1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new U(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=o0;let m=this.type;this.render=function(S,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(us),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let B=m!==Bi&&this.type===Bi,O=m===Bi&&this.type!==Bi;for(let J=0,Z=S.length;J<Z;J++){let se=S[J],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();if(s.multiply(j),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,W.mapSize.y=r.y)),W.map===null||B===!0||O===!0){let le=this.type!==Bi?{minFilter:bn,magFilter:bn}:{};W.map!==null&&W.map.dispose(),W.map=new Bn(s.x,s.y,le),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let te=W.getViewportCount();for(let le=0;le<te;le++){let we=W.getViewport(le);a.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),z.viewport(a),W.updateMatrices(se,le),n=W.getFrustum(),v(R,C,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===Bi&&x(W,C),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,_,I)};function x(S,R){let C=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Bn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,C,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,C,f,y,null)}function M(S,R,C,w){let _=null,I=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)_=I;else if(_=C.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=_.uuid,B=R.uuid,O=l[z];O===void 0&&(O={},l[z]=O);let J=O[B];J===void 0&&(J=_.clone(),O[B]=J,R.addEventListener("dispose",A)),_=J}if(_.visible=R.visible,_.wireframe=R.wireframe,w===Bi?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let z=i.properties.get(_);z.light=C}return _}function v(S,R,C,w,_){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Bi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let B=e.update(S),O=S.material;if(Array.isArray(O)){let J=B.groups;for(let Z=0,se=J.length;Z<se;Z++){let W=J[Z],j=O[W.materialIndex];if(j&&j.visible){let te=M(S,j,w,_);S.onBeforeShadow(i,S,R,C,B,te,W),i.renderBufferDirect(C,null,B,te,S,W),S.onAfterShadow(i,S,R,C,B,te,W)}}}else if(O.visible){let J=M(S,O,w,_);S.onBeforeShadow(i,S,R,C,B,J,null),i.renderBufferDirect(C,null,B,J,S,null),S.onAfterShadow(i,S,R,C,B,J,null)}}let z=S.children;for(let B=0,O=z.length;B<O;B++)v(z[B],R,C,w,_)}function A(S){S.target.removeEventListener("dispose",A);for(let C in l){let w=l[C],_=S.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var O1={[ah]:oh,[ch]:uh,[lh]:dh,[Nr]:hh,[oh]:ah,[uh]:ch,[dh]:lh,[hh]:Nr};function V1(i,e){function t(){let k=!1,ce=new ct,Y=null,Q=new ct(0,0,0,0);return{setMask:function(de){Y!==de&&!k&&(i.colorMask(de,de,de,de),Y=de)},setLocked:function(de){k=de},setClear:function(de,ge,We,At,an){an===!0&&(de*=At,ge*=At,We*=At),ce.set(de,ge,We,At),Q.equals(ce)===!1&&(i.clearColor(de,ge,We,At),Q.copy(ce))},reset:function(){k=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let k=!1,ce=!1,Y=null,Q=null,de=null;return{setReversed:function(ge){if(ce!==ge){let We=e.get("EXT_clip_control");ce?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let At=de;de=null,this.setClear(At)}ce=ge},getReversed:function(){return ce},setTest:function(ge){ge?ue(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ge){Y!==ge&&!k&&(i.depthMask(ge),Y=ge)},setFunc:function(ge){if(ce&&(ge=O1[ge]),Q!==ge){switch(ge){case ah:i.depthFunc(i.NEVER);break;case oh:i.depthFunc(i.ALWAYS);break;case ch:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case lh:i.depthFunc(i.EQUAL);break;case hh:i.depthFunc(i.GEQUAL);break;case uh:i.depthFunc(i.GREATER);break;case dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ge}},setLocked:function(ge){k=ge},setClear:function(ge){de!==ge&&(ce&&(ge=1-ge),i.clearDepth(ge),de=ge)},reset:function(){k=!1,Y=null,Q=null,de=null,ce=!1}}}function s(){let k=!1,ce=null,Y=null,Q=null,de=null,ge=null,We=null,At=null,an=null;return{setTest:function(dt){k||(dt?ue(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(dt){ce!==dt&&!k&&(i.stencilMask(dt),ce=dt)},setFunc:function(dt,pn,kn){(Y!==dt||Q!==pn||de!==kn)&&(i.stencilFunc(dt,pn,kn),Y=dt,Q=pn,de=kn)},setOp:function(dt,pn,kn){(ge!==dt||We!==pn||At!==kn)&&(i.stencilOp(dt,pn,kn),ge=dt,We=pn,At=kn)},setLocked:function(dt){k=dt},setClear:function(dt){an!==dt&&(i.clearStencil(dt),an=dt)},reset:function(){k=!1,ce=null,Y=null,Q=null,de=null,ge=null,We=null,At=null,an=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,x=null,M=null,v=null,A=null,S=null,R=new ee(0,0,0),C=0,w=!1,_=null,I=null,z=null,B=null,O=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,se=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=se>=2);let j=null,te={},le=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Ie=new ct().fromArray(le),q=new ct().fromArray(we);function ie(k,ce,Y,Q){let de=new Uint8Array(4),ge=i.createTexture();i.bindTexture(k,ge),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Y;We++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ce+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ge}let ve={};ve[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Nr),je(!1),Ze(Gd),ue(i.CULL_FACE),H(us);function ue(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Se(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ne(k,ce){return u[k]!==ce?(i.bindFramebuffer(k,ce),u[k]=ce,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ce),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ve(k,ce){let Y=f,Q=!1;if(k){Y=d.get(ce),Y===void 0&&(Y=[],d.set(ce,Y));let de=k.textures;if(Y.length!==de.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,We=de.length;ge<We;ge++)Y[ge]=i.COLOR_ATTACHMENT0+ge;Y.length=de.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function ht(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Oe={[Us]:i.FUNC_ADD,[sm]:i.FUNC_SUBTRACT,[rm]:i.FUNC_REVERSE_SUBTRACT};Oe[am]=i.MIN,Oe[om]=i.MAX;let Nt={[cm]:i.ZERO,[lm]:i.ONE,[hm]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[gm]:i.SRC_ALPHA_SATURATE,[pm]:i.DST_COLOR,[dm]:i.DST_ALPHA,[um]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[mm]:i.ONE_MINUS_DST_COLOR,[fm]:i.ONE_MINUS_DST_ALPHA,[ym]:i.CONSTANT_COLOR,[vm]:i.ONE_MINUS_CONSTANT_COLOR,[xm]:i.CONSTANT_ALPHA,[Mm]:i.ONE_MINUS_CONSTANT_ALPHA};function H(k,ce,Y,Q,de,ge,We,At,an,dt){if(k===us){y===!0&&(Se(i.BLEND),y=!1);return}if(y===!1&&(ue(i.BLEND),y=!0),k!==im){if(k!==p||dt!==w){if((m!==Us||v!==Us)&&(i.blendEquation(i.FUNC_ADD),m=Us,v=Us),dt)switch(k){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case Wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,M=null,A=null,S=null,R.set(0,0,0),C=0,p=k,w=dt}return}de=de||ce,ge=ge||Y,We=We||Q,(ce!==m||de!==v)&&(i.blendEquationSeparate(Oe[ce],Oe[de]),m=ce,v=de),(Y!==x||Q!==M||ge!==A||We!==S)&&(i.blendFuncSeparate(Nt[Y],Nt[Q],Nt[ge],Nt[We]),x=Y,M=Q,A=ge,S=We),(At.equals(R)===!1||an!==C)&&(i.blendColor(At.r,At.g,At.b,an),R.copy(At),C=an),p=k,w=!1}function rn(k,ce){k.side===Xe?Se(i.CULL_FACE):ue(i.CULL_FACE);let Y=k.side===Zt;ce&&(Y=!Y),je(Y),k.blending===Dr&&k.transparent===!1?H(us):H(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Q=k.stencilWrite;o.setTest(Q),Q&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),bt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(k){_!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),_=k)}function Ze(k){k!==tm?(ue(i.CULL_FACE),k!==I&&(k===Gd?i.cullFace(i.BACK):k===nm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),I=k}function De(k){k!==z&&(Z&&i.lineWidth(k),z=k)}function bt(k,ce,Y){k?(ue(i.POLYGON_OFFSET_FILL),(B!==ce||O!==Y)&&(i.polygonOffset(ce,Y),B=ce,O=Y)):Se(i.POLYGON_OFFSET_FILL)}function ke(k){k?ue(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function P(k){k===void 0&&(k=i.TEXTURE0+J-1),j!==k&&(i.activeTexture(k),j=k)}function E(k,ce,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+J-1:Y=j);let Q=te[Y];Q===void 0&&(Q={type:void 0,texture:void 0},te[Y]=Q),(Q.type!==k||Q.texture!==ce)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(k,ce||ve[k]),Q.type=k,Q.texture=ce)}function V(){let k=te[j];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ge(k){Ie.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ie.copy(k))}function _e(k){q.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),q.copy(k))}function ot(k,ce){let Y=l.get(ce);Y===void 0&&(Y=new WeakMap,l.set(ce,Y));let Q=Y.get(k);Q===void 0&&(Q=i.getUniformBlockIndex(ce,k.name),Y.set(k,Q))}function Je(k,ce){let Q=l.get(ce).get(k);c.get(ce)!==Q&&(i.uniformBlockBinding(ce,Q,k.__bindingPointIndex),c.set(ce,Q))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,te={},u={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,x=null,M=null,v=null,A=null,S=null,R=new ee(0,0,0),C=0,w=!1,_=null,I=null,z=null,B=null,O=null,Ie.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Se,bindFramebuffer:Ne,drawBuffers:Ve,useProgram:ht,setBlending:H,setMaterial:rn,setFlipSided:je,setCullFace:Ze,setLineWidth:De,setPolygonOffset:bt,setScissorTest:ke,activeTexture:P,bindTexture:E,unbindTexture:V,compressedTexImage2D:ne,compressedTexImage3D:ae,texImage2D:be,texImage3D:Fe,updateUBOMapping:ot,uniformBlockBinding:Je,texStorage2D:st,texStorage3D:oe,texSubImage2D:K,texSubImage3D:Re,compressedTexSubImage2D:fe,compressedTexSubImage3D:xe,scissor:Ge,viewport:_e,reset:pe}}function Vf(i,e,t,n){let s=G1(n);switch(t){case d0:return i*e;case p0:return i*e;case m0:return i*e*2;case Pu:return i*e/s.components*s.byteLength;case Iu:return i*e/s.components*s.byteLength;case g0:return i*e*2/s.components*s.byteLength;case Lu:return i*e*2/s.components*s.byteLength;case f0:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Du:return i*e*4/s.components*s.byteLength;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yh:case xh:return Math.max(i,16)*Math.max(e,8)/4;case gh:case vh:return Math.max(i,8)*Math.max(e,8)/2;case Mh:case _h:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ec:case Nh:case Fh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case y0:case zh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bh:case Oh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G1(i){switch(i){case Yn:case l0:return{byteLength:1,components:1};case ka:case h0:case Ti:return{byteLength:2,components:1};case Au:case Cu:return{byteLength:2,components:4};case Fs:case Ru:case _i:return{byteLength:4,components:1};case u0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function W1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):ic("canvas")}function y(P,E,V){let ne=1,ae=ke(P);if((ae.width>V||ae.height>V)&&(ne=V/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let K=Math.floor(ne*ae.width),Re=Math.floor(ne*ae.height);u===void 0&&(u=g(K,Re));let fe=E?g(K,Re):u;return fe.width=K,fe.height=Re,fe.getContext("2d").drawImage(P,0,0,K,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+K+"x"+Re+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,V,ne,ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=E;if(E===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),E===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),E===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),E===i.RGBA){let Re=ae?Rc:pt.getTransfer(ne);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=Re===Ct?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(P,E){let V;return P?E===null||E===Fs||E===Br?V=i.DEPTH24_STENCIL8:E===_i?V=i.DEPTH32F_STENCIL8:E===ka&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fs||E===Br?V=i.DEPTH_COMPONENT24:E===_i?V=i.DEPTH_COMPONENT32F:E===ka&&(V=i.DEPTH_COMPONENT16),V}function A(P,E){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){let E=P.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function R(P){let E=P.target;E.removeEventListener("dispose",R),_(E)}function C(P){let E=n.get(P);if(E.__webglInit===void 0)return;let V=P.source,ne=d.get(V);if(ne){let ae=ne[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&w(P),Object.keys(ne).length===0&&d.delete(V)}n.remove(P)}function w(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let V=P.source,ne=d.get(V);delete ne[E.__cacheKey],a.memory.textures--}function _(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let ae=0;ae<E.__webglFramebuffer[ne].length;ae++)i.deleteFramebuffer(E.__webglFramebuffer[ne][ae]);else i.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ne]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=P.textures;for(let ne=0,ae=V.length;ne<ae;ne++){let K=n.get(V[ne]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(V[ne])}n.remove(P)}let I=0;function z(){I=0}function B(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function O(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function J(P,E){let V=n.get(P);if(P.isVideoTexture&&De(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){let ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,P,E);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function Z(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function se(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,E);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function W(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){ie(V,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let j={[ui]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[mh]:i.MIRRORED_REPEAT},te={[bn]:i.NEAREST,[Cm]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},le={[Dm]:i.NEVER,[zm]:i.ALWAYS,[km]:i.LESS,[v0]:i.LEQUAL,[Um]:i.EQUAL,[Fm]:i.GEQUAL,[Hm]:i.GREATER,[Nm]:i.NOTEQUAL};function we(P,E){if(E.type===_i&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===wl||E.magFilter===yo||E.magFilter===Ns||E.minFilter===Fn||E.minFilter===wl||E.minFilter===yo||E.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,j[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,j[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,j[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,te[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,te[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bn||E.minFilter!==yo&&E.minFilter!==Ns||E.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ie(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));let ne=E.source,ae=d.get(ne);ae===void 0&&(ae={},d.set(ne,ae));let K=O(E);if(K!==P.__cacheKey){ae[K]===void 0&&(ae[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ae[K].usedTimes++;let Re=ae[P.__cacheKey];Re!==void 0&&(ae[P.__cacheKey].usedTimes--,Re.usedTimes===0&&w(E)),P.__cacheKey=K,P.__webglTexture=ae[K].texture}return V}function q(P,E,V){let ne=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=i.TEXTURE_3D);let ae=Ie(P,E),K=E.source;t.bindTexture(ne,P.__webglTexture,i.TEXTURE0+V);let Re=n.get(K);if(K.version!==Re.__version||ae===!0){t.activeTexture(i.TEXTURE0+V);let fe=pt.getPrimaries(pt.workingColorSpace),xe=E.colorSpace===ls?null:pt.getPrimaries(E.colorSpace),st=E.colorSpace===ls||fe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let oe=y(E.image,!1,s.maxTextureSize);oe=bt(E,oe);let be=r.convert(E.format,E.colorSpace),Fe=r.convert(E.type),Ge=M(E.internalFormat,be,Fe,E.colorSpace,E.isVideoTexture);we(ne,E);let _e,ot=E.mipmaps,Je=E.isVideoTexture!==!0,pe=Re.__version===void 0||ae===!0,k=K.dataReady,ce=A(E,oe);if(E.isDepthTexture)Ge=v(E.format===Or,E.type),pe&&(Je?t.texStorage2D(i.TEXTURE_2D,1,Ge,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ge,oe.width,oe.height,0,be,Fe,null));else if(E.isDataTexture)if(ot.length>0){Je&&pe&&t.texStorage2D(i.TEXTURE_2D,ce,Ge,ot[0].width,ot[0].height);for(let Y=0,Q=ot.length;Y<Q;Y++)_e=ot[Y],Je?k&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,_e.width,_e.height,be,Fe,_e.data):t.texImage2D(i.TEXTURE_2D,Y,Ge,_e.width,_e.height,0,be,Fe,_e.data);E.generateMipmaps=!1}else Je?(pe&&t.texStorage2D(i.TEXTURE_2D,ce,Ge,oe.width,oe.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,be,Fe,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Ge,oe.width,oe.height,0,be,Fe,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Je&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,Ge,ot[0].width,ot[0].height,oe.depth);for(let Y=0,Q=ot.length;Y<Q;Y++)if(_e=ot[Y],E.format!==zn)if(be!==null)if(Je){if(k)if(E.layerUpdates.size>0){let de=Vf(_e.width,_e.height,E.format,E.type);for(let ge of E.layerUpdates){let We=_e.data.subarray(ge*de/_e.data.BYTES_PER_ELEMENT,(ge+1)*de/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ge,_e.width,_e.height,1,be,We)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_e.width,_e.height,oe.depth,be,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ge,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_e.width,_e.height,oe.depth,be,Fe,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ge,_e.width,_e.height,oe.depth,0,be,Fe,_e.data)}else{Je&&pe&&t.texStorage2D(i.TEXTURE_2D,ce,Ge,ot[0].width,ot[0].height);for(let Y=0,Q=ot.length;Y<Q;Y++)_e=ot[Y],E.format!==zn?be!==null?Je?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,_e.width,_e.height,be,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Ge,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?k&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,_e.width,_e.height,be,Fe,_e.data):t.texImage2D(i.TEXTURE_2D,Y,Ge,_e.width,_e.height,0,be,Fe,_e.data)}else if(E.isDataArrayTexture)if(Je){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,Ge,oe.width,oe.height,oe.depth),k)if(E.layerUpdates.size>0){let Y=Vf(oe.width,oe.height,E.format,E.type);for(let Q of E.layerUpdates){let de=oe.data.subarray(Q*Y/oe.data.BYTES_PER_ELEMENT,(Q+1)*Y/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,be,Fe,de)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,Fe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,oe.width,oe.height,oe.depth,0,be,Fe,oe.data);else if(E.isData3DTexture)Je?(pe&&t.texStorage3D(i.TEXTURE_3D,ce,Ge,oe.width,oe.height,oe.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,Fe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,oe.width,oe.height,oe.depth,0,be,Fe,oe.data);else if(E.isFramebufferTexture){if(pe)if(Je)t.texStorage2D(i.TEXTURE_2D,ce,Ge,oe.width,oe.height);else{let Y=oe.width,Q=oe.height;for(let de=0;de<ce;de++)t.texImage2D(i.TEXTURE_2D,de,Ge,Y,Q,0,be,Fe,null),Y>>=1,Q>>=1}}else if(ot.length>0){if(Je&&pe){let Y=ke(ot[0]);t.texStorage2D(i.TEXTURE_2D,ce,Ge,Y.width,Y.height)}for(let Y=0,Q=ot.length;Y<Q;Y++)_e=ot[Y],Je?k&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,be,Fe,_e):t.texImage2D(i.TEXTURE_2D,Y,Ge,be,Fe,_e);E.generateMipmaps=!1}else if(Je){if(pe){let Y=ke(oe);t.texStorage2D(i.TEXTURE_2D,ce,Ge,Y.width,Y.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Fe,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ge,be,Fe,oe);p(E)&&m(ne),Re.__version=K.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ie(P,E,V){if(E.image.length!==6)return;let ne=Ie(P,E),ae=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let K=n.get(ae);if(ae.version!==K.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let Re=pt.getPrimaries(pt.workingColorSpace),fe=E.colorSpace===ls?null:pt.getPrimaries(E.colorSpace),xe=E.colorSpace===ls||Re===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let st=E.isCompressedTexture||E.image[0].isCompressedTexture,oe=E.image[0]&&E.image[0].isDataTexture,be=[];for(let Q=0;Q<6;Q++)!st&&!oe?be[Q]=y(E.image[Q],!0,s.maxCubemapSize):be[Q]=oe?E.image[Q].image:E.image[Q],be[Q]=bt(E,be[Q]);let Fe=be[0],Ge=r.convert(E.format,E.colorSpace),_e=r.convert(E.type),ot=M(E.internalFormat,Ge,_e,E.colorSpace),Je=E.isVideoTexture!==!0,pe=K.__version===void 0||ne===!0,k=ae.dataReady,ce=A(E,Fe);we(i.TEXTURE_CUBE_MAP,E);let Y;if(st){Je&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,ot,Fe.width,Fe.height);for(let Q=0;Q<6;Q++){Y=be[Q].mipmaps;for(let de=0;de<Y.length;de++){let ge=Y[de];E.format!==zn?Ge!==null?Je?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,ge.width,ge.height,Ge,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,ot,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,ge.width,ge.height,Ge,_e,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,ot,ge.width,ge.height,0,Ge,_e,ge.data)}}}else{if(Y=E.mipmaps,Je&&pe){Y.length>0&&ce++;let Q=ke(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,ot,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){Je?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be[Q].width,be[Q].height,Ge,_e,be[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ot,be[Q].width,be[Q].height,0,Ge,_e,be[Q].data);for(let de=0;de<Y.length;de++){let We=Y[de].image[Q].image;Je?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,We.width,We.height,Ge,_e,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,ot,We.width,We.height,0,Ge,_e,We.data)}}else{Je?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ge,_e,be[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ot,Ge,_e,be[Q]);for(let de=0;de<Y.length;de++){let ge=Y[de];Je?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,Ge,_e,ge.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,ot,Ge,_e,ge.image[Q])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),K.__version=ae.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ve(P,E,V,ne,ae,K){let Re=r.convert(V.format,V.colorSpace),fe=r.convert(V.type),xe=M(V.internalFormat,Re,fe,V.colorSpace),st=n.get(E),oe=n.get(V);if(oe.__renderTarget=E,!st.__hasExternalTextures){let be=Math.max(1,E.width>>K),Fe=Math.max(1,E.height>>K);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,K,xe,be,Fe,E.depth,0,Re,fe,null):t.texImage2D(ae,K,xe,be,Fe,0,Re,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ze(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ae,oe.__webglTexture,0,je(E)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ae,oe.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(P,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ne=E.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,K=v(E.stencilBuffer,ae),Re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=je(E);Ze(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,K,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,P)}else{let ne=E.textures;for(let ae=0;ae<ne.length;ae++){let K=ne[ae],Re=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),xe=M(K.internalFormat,Re,fe,K.colorSpace),st=je(E);V&&Ze(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,xe,E.width,E.height):Ze(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,xe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(E.depthTexture);ne.__renderTarget=E,(!ne.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J(E.depthTexture,0);let ae=ne.__webglTexture,K=je(E);if(E.depthTexture.format===kr)Ze(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(E.depthTexture.format===Or)Ze(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ne(P){let E=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=ne}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Se(E.__webglFramebuffer,P)}else if(V){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=i.createRenderbuffer(),ue(E.__webglDepthbuffer[ne],P,!1);else{let ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ue(E.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(P,E,V){let ne=n.get(P);E!==void 0&&ve(ne.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ne(P)}function ht(P){let E=P.texture,V=n.get(P),ne=n.get(E);P.addEventListener("dispose",R);let ae=P.textures,K=P.isWebGLCubeRenderTarget===!0,Re=ae.length>1;if(Re||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=E.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[fe]=[];for(let xe=0;xe<E.mipmaps.length;xe++)V.__webglFramebuffer[fe][xe]=i.createFramebuffer()}else V.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let fe=0;fe<E.mipmaps.length;fe++)V.__webglFramebuffer[fe]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Re)for(let fe=0,xe=ae.length;fe<xe;fe++){let st=n.get(ae[fe]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ze(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<ae.length;fe++){let xe=ae[fe];V.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);let st=r.convert(xe.format,xe.colorSpace),oe=r.convert(xe.type),be=M(xe.internalFormat,st,oe,xe.colorSpace,P.isXRRenderTarget===!0),Fe=je(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,be,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),we(i.TEXTURE_CUBE_MAP,E);for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)ve(V.__webglFramebuffer[fe][xe],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else ve(V.__webglFramebuffer[fe],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(E)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let fe=0,xe=ae.length;fe<xe;fe++){let st=ae[fe],oe=n.get(st);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),we(i.TEXTURE_2D,st),ve(V.__webglFramebuffer,P,st,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),p(st)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ne.__webglTexture),we(fe,E),E.mipmaps&&E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)ve(V.__webglFramebuffer[xe],P,E,i.COLOR_ATTACHMENT0,fe,xe);else ve(V.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,fe,0);p(E)&&m(fe),t.unbindTexture()}P.depthBuffer&&Ne(P)}function Oe(P){let E=P.textures;for(let V=0,ne=E.length;V<ne;V++){let ae=E[V];if(p(ae)){let K=x(P),Re=n.get(ae).__webglTexture;t.bindTexture(K,Re),m(K),t.unbindTexture()}}}let Nt=[],H=[];function rn(P){if(P.samples>0){if(Ze(P)===!1){let E=P.textures,V=P.width,ne=P.height,ae=i.COLOR_BUFFER_BIT,K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(P),fe=E.length>1;if(fe)for(let xe=0;xe<E.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);let st=n.get(E[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,ae,i.NEAREST),c===!0&&(Nt.length=0,H.length=0,Nt.push(i.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Nt.push(K),H.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let xe=0;xe<E.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);let st=n.get(E[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function je(P){return Math.min(s.maxSamples,P.samples)}function Ze(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function De(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function bt(P,E){let V=P.colorSpace,ne=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Kr&&V!==ls&&(pt.getTransfer(V)===Ct?(ne!==zn||ae!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function ke(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=Z,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=Ve,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ze}function X1(i,e){function t(n,s=ls){let r,a=pt.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Au)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===u0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===l0)return i.BYTE;if(n===h0)return i.SHORT;if(n===ka)return i.UNSIGNED_SHORT;if(n===Ru)return i.INT;if(n===Fs)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===d0)return i.ALPHA;if(n===f0)return i.RGB;if(n===zn)return i.RGBA;if(n===p0)return i.LUMINANCE;if(n===m0)return i.LUMINANCE_ALPHA;if(n===kr)return i.DEPTH_COMPONENT;if(n===Or)return i.DEPTH_STENCIL;if(n===Pu)return i.RED;if(n===Iu)return i.RED_INTEGER;if(n===g0)return i.RG;if(n===Lu)return i.RG_INTEGER;if(n===Du)return i.RGBA_INTEGER;if(n===Jo||n===Ko||n===Qo||n===jo)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===yh||n===vh||n===xh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mh||n===_h||n===bh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mh||n===_h)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wh||n===Eh||n===Sh||n===Th||n===Rh||n===Ah||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===kh||n===Uh||n===Hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Th)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ah)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ch)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ph)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ih)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===Nh||n===Fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===y0||n===zh||n===Bh||n===Oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var tu=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ee=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},q1={type:"move"},Pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new wn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:$1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends ps{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,y=new nu,p=t.getContextAttributes(),m=null,x=null,M=[],v=[],A=new re,S=null,R=new Ut;R.viewport=new ct;let C=new Ut;C.viewport=new ct;let w=[R,C],_=new tu,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=M[q];return ie===void 0&&(ie=new Pa,M[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=M[q];return ie===void 0&&(ie=new Pa,M[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=M[q];return ie===void 0&&(ie=new Pa,M[q]=ie),ie.getHandSpace()};function B(q){let ie=v.indexOf(q.inputSource);if(ie===-1)return;let ve=M[ie];ve!==void 0&&(ve.update(q.inputSource,q.frame,l||a),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let q=0;q<M.length;q++){let ie=v[q];ie!==null&&(v[q]=null,M[q].disconnect(ie))}I=null,z=null,y.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,x=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ie={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Bn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ie=null,ve=null,ue=null;p.depth&&(ue=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=p.stencil?Or:kr,ve=p.stencil?Br:Fs);let Se={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Bn(d.textureWidth,d.textureHeight,{format:zn,type:Yn,depthTexture:new uc(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(q){for(let ie=0;ie<q.removed.length;ie++){let ve=q.removed[ie],ue=v.indexOf(ve);ue>=0&&(v[ue]=null,M[ue].disconnect(ve))}for(let ie=0;ie<q.added.length;ie++){let ve=q.added[ie],ue=v.indexOf(ve);if(ue===-1){for(let Ne=0;Ne<M.length;Ne++)if(Ne>=v.length){v.push(ve),ue=Ne;break}else if(v[Ne]===null){v[Ne]=ve,ue=Ne;break}if(ue===-1)break}let Se=M[ue];Se&&Se.connect(ve)}}let Z=new b,se=new b;function W(q,ie,ve){Z.setFromMatrixPosition(ie.matrixWorld),se.setFromMatrixPosition(ve.matrixWorld);let ue=Z.distanceTo(se),Se=ie.projectionMatrix.elements,Ne=ve.projectionMatrix.elements,Ve=Se[14]/(Se[10]-1),ht=Se[14]/(Se[10]+1),Oe=(Se[9]+1)/Se[5],Nt=(Se[9]-1)/Se[5],H=(Se[8]-1)/Se[0],rn=(Ne[8]+1)/Ne[0],je=Ve*H,Ze=Ve*rn,De=ue/(-H+rn),bt=De*-H;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(bt),q.translateZ(De),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Se[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let ke=Ve+De,P=ht+De,E=je-bt,V=Ze+(ue-bt),ne=Oe*ht/P*ke,ae=Nt*ht/P*ke;q.projectionMatrix.makePerspective(E,V,ne,ae,ke,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function j(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,ve=q.far;y.texture!==null&&(y.depthNear>0&&(ie=y.depthNear),y.depthFar>0&&(ve=y.depthFar)),_.near=C.near=R.near=ie,_.far=C.far=R.far=ve,(I!==_.near||z!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,z=_.far),R.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,_.layers.mask=R.layers.mask|C.layers.mask;let ue=q.parent,Se=_.cameras;j(_,ue);for(let Ne=0;Ne<Se.length;Ne++)j(Se[Ne],ue);Se.length===2?W(_,R,C):_.projectionMatrix.copy(R.projectionMatrix),te(q,_,ue)};function te(q,ie,ve){ve===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ua*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let le=null;function we(q,ie){if(h=ie.getViewerPose(l||a),g=ie,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ue=!1;ve.length!==_.cameras.length&&(_.cameras.length=0,ue=!0);for(let Ne=0;Ne<ve.length;Ne++){let Ve=ve[Ne],ht=null;if(f!==null)ht=f.getViewport(Ve);else{let Nt=u.getViewSubImage(d,Ve);ht=Nt.viewport,Ne===0&&(e.setRenderTargetTextures(x,Nt.colorTexture,d.ignoreDepthValues?void 0:Nt.depthStencilTexture),e.setRenderTarget(x))}let Oe=w[Ne];Oe===void 0&&(Oe=new Ut,Oe.layers.enable(Ne),Oe.viewport=new ct,w[Ne]=Oe),Oe.matrix.fromArray(Ve.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ve.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ht.x,ht.y,ht.width,ht.height),Ne===0&&(_.matrix.copy(Oe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ue===!0&&_.cameras.push(Oe)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Ne=u.getDepthInformation(ve[0]);Ne&&Ne.isValid&&Ne.texture&&y.init(e,Ne,s.renderState)}}for(let ve=0;ve<M.length;ve++){let ue=v[ve],Se=M[ve];ue!==null&&Se!==void 0&&Se.update(ue,ie,l||a)}le&&le(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Ie=new b0;Ie.setAnimationLoop(we),this.setAnimationLoop=function(q){le=q},this.dispose=function(){}}},Ds=new Lt,Z1=new Ue;function J1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,_0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,x,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),M=x.envMap,v=x.envMapRotation;M&&(p.envMap.value=M,Ds.copy(v),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),p.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(Ds)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){let v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",p));let A=M.program;n.updateUBOMapping(x,A);let S=e.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function h(x){let M=u();x.__bindingPointIndex=M;let v=i.createBuffer(),A=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let M=s[x.id],v=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,R=v.length;S<R;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,_=C.length;w<_;w++){let I=C[w];if(f(I,S,w,A)===!0){let z=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],O=0;for(let J=0;J<B.length;J++){let Z=B[J],se=y(Z);typeof Z=="number"||typeof Z=="boolean"?(I.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,z+O,I.__data)):Z.isMatrix3?(I.__data[0]=Z.elements[0],I.__data[1]=Z.elements[1],I.__data[2]=Z.elements[2],I.__data[3]=0,I.__data[4]=Z.elements[3],I.__data[5]=Z.elements[4],I.__data[6]=Z.elements[5],I.__data[7]=0,I.__data[8]=Z.elements[6],I.__data[9]=Z.elements[7],I.__data[10]=Z.elements[8],I.__data[11]=0):(Z.toArray(I.__data,O),O+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,v,A){let S=x.value,R=M+"_"+v;if(A[R]===void 0)return typeof S=="number"||typeof S=="boolean"?A[R]=S:A[R]=S.clone(),!0;{let C=A[R];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return A[R]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(x){let M=x.uniforms,v=0,A=16;for(let R=0,C=M.length;R<C;R++){let w=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,I=w.length;_<I;_++){let z=w[_],B=Array.isArray(z.value)?z.value:[z.value];for(let O=0,J=B.length;O<J;O++){let Z=B[O],se=y(Z),W=v%A,j=W%se.boundary,te=W+j;v+=j,te!==0&&A-te<se.storage&&(v+=A-te),z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=se.storage}}}let S=v%A;return S>0&&(v+=A-S),x.__size=v,x.__cache={},this}function y(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){let M=x.target;M.removeEventListener("dispose",p);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Wr=class{constructor(e={}){let{canvas:t=ng(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),y=new Int32Array(4),p=null,m=null,x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=ds,this.toneMappingExposure=1;let v=this,A=!1,S=0,R=0,C=null,w=-1,_=null,I=new ct,z=new ct,B=null,O=new ee(0),J=0,Z=t.width,se=t.height,W=1,j=null,te=null,le=new ct(0,0,Z,se),we=new ct(0,0,Z,se),Ie=!1,q=new za,ie=!1,ve=!1,ue=new Ue,Se=new Ue,Ne=new b,Ve=new ct,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Nt(){return C===null?W:1}let H=n;function rn(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eu}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ge,!1),H===null){let N="webgl2";if(H=rn(N,T),H===null)throw rn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let je,Ze,De,bt,ke,P,E,V,ne,ae,K,Re,fe,xe,st,oe,be,Fe,Ge,_e,ot,Je,pe,k;function ce(){je=new fx(H),je.init(),Je=new X1(H,je),Ze=new ox(H,je,e,Je),De=new V1(H,je),Ze.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),bt=new gx(H),ke=new C1,P=new W1(H,je,De,ke,Ze,Je,bt),E=new lx(v),V=new dx(v),ne=new wg(H),pe=new rx(H,ne),ae=new px(H,ne,bt,pe),K=new vx(H,ae,ne,bt),Ge=new yx(H,Ze,P),oe=new cx(ke),Re=new A1(v,E,V,je,Ze,pe,oe),fe=new J1(v,ke),xe=new I1,st=new N1(je),Fe=new sx(v,E,V,De,K,f,c),be=new B1(v,K,Ze),k=new K1(H,bt,Ze,De),_e=new ax(H,je,bt),ot=new mx(H,je,bt),bt.programs=Re.programs,v.capabilities=Ze,v.extensions=je,v.properties=ke,v.renderLists=xe,v.shadowMap=be,v.state=De,v.info=bt}ce();let Y=new iu(v,H);this.xr=Y,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(Z,se,!1))},this.getSize=function(T){return T.set(Z,se)},this.setSize=function(T,N,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,se=N,t.width=Math.floor(T*W),t.height=Math.floor(N*W),X===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Z*W,se*W).floor()},this.setDrawingBufferSize=function(T,N,X){Z=T,se=N,W=X,t.width=Math.floor(T*X),t.height=Math.floor(N*X),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(le)},this.setViewport=function(T,N,X,$){T.isVector4?le.set(T.x,T.y,T.z,T.w):le.set(T,N,X,$),De.viewport(I.copy(le).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(we)},this.setScissor=function(T,N,X,$){T.isVector4?we.set(T.x,T.y,T.z,T.w):we.set(T,N,X,$),De.scissor(z.copy(we).multiplyScalar(W).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(T){De.setScissorTest(Ie=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){te=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(T=!0,N=!0,X=!0){let $=0;if(T){let F=!1;if(C!==null){let he=C.texture.format;F=he===Du||he===Lu||he===Iu}if(F){let he=C.texture.type,Me=he===Yn||he===Fs||he===ka||he===Br||he===Au||he===Cu,Ae=Fe.getClearColor(),Ce=Fe.getClearAlpha(),Ye=Ae.r,et=Ae.g,Pe=Ae.b;Me?(g[0]=Ye,g[1]=et,g[2]=Pe,g[3]=Ce,H.clearBufferuiv(H.COLOR,0,g)):(y[0]=Ye,y[1]=et,y[2]=Pe,y[3]=Ce,H.clearBufferiv(H.COLOR,0,y))}else $|=H.COLOR_BUFFER_BIT}N&&($|=H.DEPTH_BUFFER_BIT),X&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),xe.dispose(),st.dispose(),ke.dispose(),E.dispose(),V.dispose(),K.dispose(),pe.dispose(),k.dispose(),Re.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",hr),Y.removeEventListener("sessionend",Di),Rs.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=bt.autoReset,N=be.enabled,X=be.autoUpdate,$=be.needsUpdate,F=be.type;ce(),bt.autoReset=T,be.enabled=N,be.autoUpdate=X,be.needsUpdate=$,be.type=F}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let N=T.target;N.removeEventListener("dispose",We),At(N)}function At(T){an(T),ke.remove(T)}function an(T){let N=ke.get(T).programs;N!==void 0&&(N.forEach(function(X){Re.releaseProgram(X)}),T.isShaderMaterial&&Re.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,X,$,F,he){N===null&&(N=ht);let Me=F.isMesh&&F.matrixWorld.determinant()<0,Ae=Qp(T,N,X,$,F);De.setMaterial($,Me);let Ce=X.index,Ye=1;if($.wireframe===!0){if(Ce=ae.getWireframeAttribute(X),Ce===void 0)return;Ye=2}let et=X.drawRange,Pe=X.attributes.position,yt=et.start*Ye,kt=(et.start+et.count)*Ye;he!==null&&(yt=Math.max(yt,he.start*Ye),kt=Math.min(kt,(he.start+he.count)*Ye)),Ce!==null?(yt=Math.max(yt,0),kt=Math.min(kt,Ce.count)):Pe!=null&&(yt=Math.max(yt,0),kt=Math.min(kt,Pe.count));let Ft=kt-yt;if(Ft<0||Ft===1/0)return;pe.setup(F,$,Ae,X,Ce);let An,wt=_e;if(Ce!==null&&(An=ne.get(Ce),wt=ot,wt.setIndex(An)),F.isMesh)$.wireframe===!0?(De.setLineWidth($.wireframeLinewidth*Nt()),wt.setMode(H.LINES)):wt.setMode(H.TRIANGLES);else if(F.isLine){let Le=$.linewidth;Le===void 0&&(Le=1),De.setLineWidth(Le*Nt()),F.isLineSegments?wt.setMode(H.LINES):F.isLineLoop?wt.setMode(H.LINE_LOOP):wt.setMode(H.LINE_STRIP)}else F.isPoints?wt.setMode(H.POINTS):F.isSprite&&wt.setMode(H.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)wt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))wt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Le=F._multiDrawStarts,ki=F._multiDrawCounts,Et=F._multiDrawCount,ai=Ce?ne.get(Ce).bytesPerElement:1,ur=ke.get($).currentProgram.getUniforms();for(let Un=0;Un<Et;Un++)ur.setValue(H,"_gl_DrawID",Un),wt.render(Le[Un]/ai,ki[Un])}else if(F.isInstancedMesh)wt.renderInstances(yt,Ft,F.count);else if(X.isInstancedBufferGeometry){let Le=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ki=Math.min(X.instanceCount,Le);wt.renderInstances(yt,Ft,ki)}else wt.render(yt,Ft)};function dt(T,N,X){T.transparent===!0&&T.side===Xe&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,go(T,N,X),T.side=fs,T.needsUpdate=!0,go(T,N,X),T.side=Xe):go(T,N,X)}this.compile=function(T,N,X=null){X===null&&(X=T),m=st.get(X),m.init(N),M.push(m),X.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),T!==X&&T.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let $=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let he=F.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){let Ae=he[Me];dt(Ae,X,F),$.add(Ae)}else dt(he,X,F),$.add(he)}),M.pop(),m=null,$},this.compileAsync=function(T,N,X=null){let $=this.compile(T,N,X);return new Promise(F=>{function he(){if($.forEach(function(Me){ke.get(Me).currentProgram.isReady()&&$.delete(Me)}),$.size===0){F(T);return}setTimeout(he,10)}je.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let pn=null;function kn(T){pn&&pn(T)}function hr(){Rs.stop()}function Di(){Rs.start()}let Rs=new b0;Rs.setAnimationLoop(kn),typeof self!="undefined"&&Rs.setContext(self),this.setAnimationLoop=function(T){pn=T,Y.setAnimationLoop(T),T===null?Rs.stop():Rs.start()},Y.addEventListener("sessionstart",hr),Y.addEventListener("sessionend",Di),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,C),m=st.get(T,M.length),m.init(N),M.push(m),Se.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(Se),ve=this.localClippingEnabled,ie=oe.init(this.clippingPlanes,ve),p=xe.get(T,x.length),p.init(),x.push(p),Y.enabled===!0&&Y.isPresenting===!0){let he=v.xr.getDepthSensingMesh();he!==null&&bl(he,N,-1/0,v.sortObjects)}bl(T,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(j,te),Oe=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Oe&&Fe.addToRenderList(p,T),this.info.render.frame++,ie===!0&&oe.beginShadows();let X=m.state.shadowsArray;be.render(X,T,N),ie===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,F=p.transmissive;if(m.setupLights(),N.isArrayCamera){let he=N.cameras;if(F.length>0)for(let Me=0,Ae=he.length;Me<Ae;Me++){let Ce=he[Me];Fd($,F,T,Ce)}Oe&&Fe.render(T);for(let Me=0,Ae=he.length;Me<Ae;Me++){let Ce=he[Me];Nd(p,T,Ce,Ce.viewport)}}else F.length>0&&Fd($,F,T,N),Oe&&Fe.render(T),Nd(p,T,N);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,N),pe.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],ie===!0&&oe.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function bl(T,N,X,$){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){$&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let Me=K.update(T),Ae=T.material;Ae.visible&&p.push(T,Me,Ae,X,Ve.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){let Me=K.update(T),Ae=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ve.copy(Me.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(Ae)){let Ce=Me.groups;for(let Ye=0,et=Ce.length;Ye<et;Ye++){let Pe=Ce[Ye],yt=Ae[Pe.materialIndex];yt&&yt.visible&&p.push(T,Me,yt,X,Ve.z,Pe)}}else Ae.visible&&p.push(T,Me,Ae,X,Ve.z,null)}}let he=T.children;for(let Me=0,Ae=he.length;Me<Ae;Me++)bl(he[Me],N,X,$)}function Nd(T,N,X,$){let F=T.opaque,he=T.transmissive,Me=T.transparent;m.setupLightsView(X),ie===!0&&oe.setGlobalState(v.clippingPlanes,X),$&&De.viewport(I.copy($)),F.length>0&&mo(F,N,X),he.length>0&&mo(he,N,X),Me.length>0&&mo(Me,N,X),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Fd(T,N,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Bn(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?Ti:Yn,minFilter:Ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let he=m.state.transmissionRenderTarget[$.id],Me=$.viewport||I;he.setSize(Me.z,Me.w);let Ae=v.getRenderTarget();v.setRenderTarget(he),v.getClearColor(O),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),Oe&&Fe.render(X);let Ce=v.toneMapping;v.toneMapping=ds;let Ye=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),ie===!0&&oe.setGlobalState(v.clippingPlanes,$),mo(T,X,$),P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he),je.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Pe=0,yt=N.length;Pe<yt;Pe++){let kt=N[Pe],Ft=kt.object,An=kt.geometry,wt=kt.material,Le=kt.group;if(wt.side===Xe&&Ft.layers.test($.layers)){let ki=wt.side;wt.side=Zt,wt.needsUpdate=!0,zd(Ft,X,$,An,wt,Le),wt.side=ki,wt.needsUpdate=!0,et=!0}}et===!0&&(P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he))}v.setRenderTarget(Ae),v.setClearColor(O,J),Ye!==void 0&&($.viewport=Ye),v.toneMapping=Ce}function mo(T,N,X){let $=N.isScene===!0?N.overrideMaterial:null;for(let F=0,he=T.length;F<he;F++){let Me=T[F],Ae=Me.object,Ce=Me.geometry,Ye=$===null?Me.material:$,et=Me.group;Ae.layers.test(X.layers)&&zd(Ae,N,X,Ce,Ye,et)}}function zd(T,N,X,$,F,he){T.onBeforeRender(v,N,X,$,F,he),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(v,N,X,$,T,he),F.transparent===!0&&F.side===Xe&&F.forceSinglePass===!1?(F.side=Zt,F.needsUpdate=!0,v.renderBufferDirect(X,N,$,F,T,he),F.side=fs,F.needsUpdate=!0,v.renderBufferDirect(X,N,$,F,T,he),F.side=Xe):v.renderBufferDirect(X,N,$,F,T,he),T.onAfterRender(v,N,X,$,F,he)}function go(T,N,X){N.isScene!==!0&&(N=ht);let $=ke.get(T),F=m.state.lights,he=m.state.shadowsArray,Me=F.state.version,Ae=Re.getParameters(T,F.state,he,N,X),Ce=Re.getProgramCacheKey(Ae),Ye=$.programs;$.environment=T.isMeshStandardMaterial?N.environment:null,$.fog=N.fog,$.envMap=(T.isMeshStandardMaterial?V:E).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ye===void 0&&(T.addEventListener("dispose",We),Ye=new Map,$.programs=Ye);let et=Ye.get(Ce);if(et!==void 0){if($.currentProgram===et&&$.lightsStateVersion===Me)return Od(T,Ae),et}else Ae.uniforms=Re.getUniforms(T),T.onBeforeCompile(Ae,v),et=Re.acquireProgram(Ae,Ce),Ye.set(Ce,et),$.uniforms=Ae.uniforms;let Pe=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),Od(T,Ae),$.needsLights=em(T),$.lightsStateVersion=Me,$.needsLights&&(Pe.ambientLightColor.value=F.state.ambient,Pe.lightProbe.value=F.state.probe,Pe.directionalLights.value=F.state.directional,Pe.directionalLightShadows.value=F.state.directionalShadow,Pe.spotLights.value=F.state.spot,Pe.spotLightShadows.value=F.state.spotShadow,Pe.rectAreaLights.value=F.state.rectArea,Pe.ltc_1.value=F.state.rectAreaLTC1,Pe.ltc_2.value=F.state.rectAreaLTC2,Pe.pointLights.value=F.state.point,Pe.pointLightShadows.value=F.state.pointShadow,Pe.hemisphereLights.value=F.state.hemi,Pe.directionalShadowMap.value=F.state.directionalShadowMap,Pe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pe.spotShadowMap.value=F.state.spotShadowMap,Pe.spotLightMatrix.value=F.state.spotLightMatrix,Pe.spotLightMap.value=F.state.spotLightMap,Pe.pointShadowMap.value=F.state.pointShadowMap,Pe.pointShadowMatrix.value=F.state.pointShadowMatrix),$.currentProgram=et,$.uniformsList=null,et}function Bd(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Hr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Od(T,N){let X=ke.get(T);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Qp(T,N,X,$,F){N.isScene!==!0&&(N=ht),P.resetTextureUnits();let he=N.fog,Me=$.isMeshStandardMaterial?N.environment:null,Ae=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Kr,Ce=($.isMeshStandardMaterial?V:E).get($.envMap||Me),Ye=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pe=!!X.morphAttributes.position,yt=!!X.morphAttributes.normal,kt=!!X.morphAttributes.color,Ft=ds;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=v.toneMapping);let An=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=An!==void 0?An.length:0,Le=ke.get($),ki=m.state.lights;if(ie===!0&&(ve===!0||T!==_)){let qn=T===_&&$.id===w;oe.setState($,T,qn)}let Et=!1;$.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==ki.state.version||Le.outputColorSpace!==Ae||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==Ce||$.fog===!0&&Le.fog!==he||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==Ye||Le.vertexTangents!==et||Le.morphTargets!==Pe||Le.morphNormals!==yt||Le.morphColors!==kt||Le.toneMapping!==Ft||Le.morphTargetsCount!==wt)&&(Et=!0):(Et=!0,Le.__version=$.version);let ai=Le.currentProgram;Et===!0&&(ai=go($,N,F));let ur=!1,Un=!1,fa=!1,zt=ai.getUniforms(),xi=Le.uniforms;if(De.useProgram(ai.program)&&(ur=!0,Un=!0,fa=!0),$.id!==w&&(w=$.id,Un=!0),ur||_!==T){De.buffers.depth.getReversed()?(ue.copy(T.projectionMatrix),sg(ue),rg(ue),zt.setValue(H,"projectionMatrix",ue)):zt.setValue(H,"projectionMatrix",T.projectionMatrix),zt.setValue(H,"viewMatrix",T.matrixWorldInverse);let ts=zt.map.cameraPosition;ts!==void 0&&ts.setValue(H,Ne.setFromMatrixPosition(T.matrixWorld)),Ze.logarithmicDepthBuffer&&zt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&zt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,Un=!0,fa=!0)}if(F.isSkinnedMesh){zt.setOptional(H,F,"bindMatrix"),zt.setOptional(H,F,"bindMatrixInverse");let qn=F.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),zt.setValue(H,"boneTexture",qn.boneTexture,P))}F.isBatchedMesh&&(zt.setOptional(H,F,"batchingTexture"),zt.setValue(H,"batchingTexture",F._matricesTexture,P),zt.setOptional(H,F,"batchingIdTexture"),zt.setValue(H,"batchingIdTexture",F._indirectTexture,P),zt.setOptional(H,F,"batchingColorTexture"),F._colorsTexture!==null&&zt.setValue(H,"batchingColorTexture",F._colorsTexture,P));let pa=X.morphAttributes;if((pa.position!==void 0||pa.normal!==void 0||pa.color!==void 0)&&Ge.update(F,X,ai),(Un||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,zt.setValue(H,"receiveShadow",F.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(xi.envMap.value=Ce,xi.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&N.environment!==null&&(xi.envMapIntensity.value=N.environmentIntensity),Un&&(zt.setValue(H,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&jp(xi,fa),he&&$.fog===!0&&fe.refreshFogUniforms(xi,he),fe.refreshMaterialUniforms(xi,$,W,se,m.state.transmissionRenderTarget[T.id]),Hr.upload(H,Bd(Le),xi,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Hr.upload(H,Bd(Le),xi,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&zt.setValue(H,"center",F.center),zt.setValue(H,"modelViewMatrix",F.modelViewMatrix),zt.setValue(H,"normalMatrix",F.normalMatrix),zt.setValue(H,"modelMatrix",F.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let qn=$.uniformsGroups;for(let ts=0,ns=qn.length;ts<ns;ts++){let Vd=qn[ts];k.update(Vd,ai),k.bind(Vd,ai)}}return ai}function jp(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function em(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,N,X){ke.get(T.texture).__webglTexture=N,ke.get(T.depthTexture).__webglTexture=X;let $=ke.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let X=ke.get(T);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,X=0){C=T,S=N,R=X;let $=!0,F=null,he=!1,Me=!1;if(T){let Ce=ke.get(T);if(Ce.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(H.FRAMEBUFFER,null),$=!1;else if(Ce.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Ce.__hasExternalTextures)P.rebindTextures(T,ke.get(T.texture).__webglTexture,ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Pe=T.depthTexture;if(Ce.__boundDepthTexture!==Pe){if(Pe!==null&&ke.has(Pe)&&(T.width!==Pe.image.width||T.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let Ye=T.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Me=!0);let et=ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(et[N])?F=et[N][X]:F=et[N],he=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?F=ke.get(T).__webglMultisampledFramebuffer:Array.isArray(et)?F=et[X]:F=et,I.copy(T.viewport),z.copy(T.scissor),B=T.scissorTest}else I.copy(le).multiplyScalar(W).floor(),z.copy(we).multiplyScalar(W).floor(),B=Ie;if(De.bindFramebuffer(H.FRAMEBUFFER,F)&&$&&De.drawBuffers(T,F),De.viewport(I),De.scissor(z),De.setScissorTest(B),he){let Ce=ke.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ce.__webglTexture,X)}else if(Me){let Ce=ke.get(T.texture),Ye=N||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ce.__webglTexture,X||0,Ye)}w=-1},this.readRenderTargetPixels=function(T,N,X,$,F,he,Me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae){De.bindFramebuffer(H.FRAMEBUFFER,Ae);try{let Ce=T.texture,Ye=Ce.format,et=Ce.type;if(!Ze.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-$&&X>=0&&X<=T.height-F&&H.readPixels(N,X,$,F,Je.convert(Ye),Je.convert(et),he)}finally{let Ce=C!==null?ke.get(C).__webglFramebuffer:null;De.bindFramebuffer(H.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,N,X,$,F,he,Me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae){let Ce=T.texture,Ye=Ce.format,et=Ce.type;if(!Ze.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-$&&X>=0&&X<=T.height-F){De.bindFramebuffer(H.FRAMEBUFFER,Ae);let Pe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Pe),H.bufferData(H.PIXEL_PACK_BUFFER,he.byteLength,H.STREAM_READ),H.readPixels(N,X,$,F,Je.convert(Ye),Je.convert(et),0);let yt=C!==null?ke.get(C).__webglFramebuffer:null;De.bindFramebuffer(H.FRAMEBUFFER,yt);let kt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ig(H,kt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Pe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,he),H.deleteBuffer(Pe),H.deleteSync(kt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,X=0){T.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);let $=Math.pow(2,-X),F=Math.floor(T.image.width*$),he=Math.floor(T.image.height*$),Me=N!==null?N.x:0,Ae=N!==null?N.y:0;P.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,X,0,0,Me,Ae,F,he),De.unbindTexture()},this.copyTextureToTexture=function(T,N,X=null,$=null,F=0){T.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],N=arguments[2],F=arguments[3]||0,X=null);let he,Me,Ae,Ce,Ye,et,Pe,yt,kt,Ft=T.isCompressedTexture?T.mipmaps[F]:T.image;X!==null?(he=X.max.x-X.min.x,Me=X.max.y-X.min.y,Ae=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,Ye=X.min.y,et=X.isBox3?X.min.z:0):(he=Ft.width,Me=Ft.height,Ae=Ft.depth||1,Ce=0,Ye=0,et=0),$!==null?(Pe=$.x,yt=$.y,kt=$.z):(Pe=0,yt=0,kt=0);let An=Je.convert(N.format),wt=Je.convert(N.type),Le;N.isData3DTexture?(P.setTexture3D(N,0),Le=H.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Le=H.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Le=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,N.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,N.unpackAlignment);let ki=H.getParameter(H.UNPACK_ROW_LENGTH),Et=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ai=H.getParameter(H.UNPACK_SKIP_PIXELS),ur=H.getParameter(H.UNPACK_SKIP_ROWS),Un=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ft.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ft.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ce),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ye),H.pixelStorei(H.UNPACK_SKIP_IMAGES,et);let fa=T.isDataArrayTexture||T.isData3DTexture,zt=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let xi=ke.get(T),pa=ke.get(N),qn=ke.get(xi.__renderTarget),ts=ke.get(pa.__renderTarget);De.bindFramebuffer(H.READ_FRAMEBUFFER,qn.__webglFramebuffer),De.bindFramebuffer(H.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let ns=0;ns<Ae;ns++)fa&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(T).__webglTexture,F,et+ns),T.isDepthTexture?(zt&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(N).__webglTexture,F,kt+ns),H.blitFramebuffer(Ce,Ye,he,Me,Pe,yt,he,Me,H.DEPTH_BUFFER_BIT,H.NEAREST)):zt?H.copyTexSubImage3D(Le,F,Pe,yt,kt+ns,Ce,Ye,he,Me):H.copyTexSubImage2D(Le,F,Pe,yt,kt+ns,Ce,Ye,he,Me);De.bindFramebuffer(H.READ_FRAMEBUFFER,null),De.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else zt?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Le,F,Pe,yt,kt,he,Me,Ae,An,wt,Ft.data):N.isCompressedArrayTexture?H.compressedTexSubImage3D(Le,F,Pe,yt,kt,he,Me,Ae,An,Ft.data):H.texSubImage3D(Le,F,Pe,yt,kt,he,Me,Ae,An,wt,Ft):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,F,Pe,yt,he,Me,An,wt,Ft.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,F,Pe,yt,Ft.width,Ft.height,An,Ft.data):H.texSubImage2D(H.TEXTURE_2D,F,Pe,yt,he,Me,An,wt,Ft);H.pixelStorei(H.UNPACK_ROW_LENGTH,ki),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ai),H.pixelStorei(H.UNPACK_SKIP_ROWS,ur),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Un),F===0&&N.generateMipmaps&&H.generateMipmap(Le),De.unbindTexture()},this.copyTextureToTexture3D=function(T,N,X=null,$=null,F=0){return T.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,T=arguments[2],N=arguments[3],F=arguments[4]||0),Ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,X,$,F)},this.initRenderTarget=function(T){ke.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),De.unbindTexture()},this.resetState=function(){S=0,R=0,C=null,De.reset(),pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Xr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cn=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lt,this.environmentIntensity=1,this.environmentRotation=new Lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gh,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new b,gs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ba=class extends di{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,xa=new b,Rr=new b,Ar=new b,Cr=new re,Ma=new re,R0=new Ue,Fo=new b,_a=new b,zo=new b,Gf=new re,Kl=new re,Wf=new re,dc=class extends un{constructor(e=new Ba){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new Be;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qr(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new gs(n,3,0,!1)),Tr.setAttribute("uv",new gs(n,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),R0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Bo(Fo.set(-.5,-.5,0),Ar,a,Rr,s,r),Bo(_a.set(.5,-.5,0),Ar,a,Rr,s,r),Bo(zo.set(.5,.5,0),Ar,a,Rr,s,r),Gf.set(0,0),Kl.set(1,0),Wf.set(1,1);let o=e.ray.intersectTriangle(Fo,_a,zo,!1,xa);if(o===null&&(Bo(_a.set(-.5,.5,0),Ar,a,Rr,s,r),Kl.set(0,1),o=e.ray.intersectTriangle(Fo,zo,_a,!1,xa),o===null))return;let c=e.ray.origin.distanceTo(xa);c<e.near||c>e.far||t.push({distance:c,point:xa.clone(),uv:hs.getInterpolation(xa,Fo,_a,zo,Gf,Kl,Wf,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Bo(i,e,t,n,s,r){Cr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ma.x=r*Cr.x-s*Cr.y,Ma.y=s*Cr.x+r*Cr.y):Ma.copy(Cr),i.copy(e),i.x+=Ma.x,i.y+=Ma.y,i.applyMatrix4(R0)}var Oa=class extends wn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=bn,h=bn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Va=class extends rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new Ue,Xf=new Ue,Oo=[],qf=new En,Q1=new Ue,ba=new U,wa=new Wi,dn=class extends U{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),qf.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),wa.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Xf.multiplyMatrices(n,Pr),ba.matrixWorld=Xf,ba.raycast(e,Oo);for(let a=0,o=Oo.length;a<o;a++){let c=Oo[a];c.instanceId=r,c.object=this,t.push(c)}Oo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,Pu,_i));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zs=class extends di{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new b,pc=new b,$f=new Ue,Ea=new Vr,Vo=new Wi,Ql=new b,Yf=new b,$r=class extends un{constructor(e=new Be,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fc.fromBufferAttribute(t,s-1),pc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fc.distanceTo(pc);e.setAttribute("lineDistance",new Te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;$f.copy(s).invert(),Ea.copy(e.ray).applyMatrix4($f);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=l){let m=h.getX(y),x=h.getX(y+1),M=Go(this,e,Ea,c,m,x);M&&t.push(M)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=Go(this,e,Ea,c,y,p);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=l){let m=Go(this,e,Ea,c,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Go(this,e,Ea,c,g-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Go(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(fc.fromBufferAttribute(a,s),pc.fromBufferAttribute(a,r),t.distanceSqToSegment(fc,pc,Ql,Yf)>n)return;Ql.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ql);if(!(c<e.near||c>e.far))return{distance:c,point:Yf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Zn=class extends di{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zf=new Ue,su=new Vr,Wo=new Wi,Xo=new b,On=class extends un{constructor(e=new Be,t=new Zn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;Zf.copy(s).invert(),su.copy(e.ray).applyMatrix4(Zf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,y=f;g<y;g++){let p=l.getX(g);Xo.fromBufferAttribute(u,p),Jf(Xo,p,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,y=f;g<y;g++)Xo.fromBufferAttribute(u,g),Jf(Xo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jf(i,e,t,n,s,r,a){let o=su.distanceSqToPoint(i);if(o<t){let c=new b;su.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ga=class extends wn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=bn,this.minFilter=bn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Bt=class extends wn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new re:new b);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new b,s=[],r=[],a=[],o=new b,c=new Ue;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new b)}r[0]=new b,a[0]=new b;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(on(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(on(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wa=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ru=class extends Wa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var qo=new b,jl=new Nu,eh=new Nu,th=new Nu,fi=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new b){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),l=qo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),jl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,y,p),eh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,y,p),th.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),eh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),th.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(jl.calc(c),eh.calc(c),th.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new b().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function j1(i,e){let t=1-i;return t*t*e}function eM(i,e){return 2*(1-i)*i*e}function tM(i,e){return i*i*e}function Ia(i,e,t,n){return j1(i,e)+eM(i,t)+tM(i,n)}function nM(i,e){let t=1-i;return t*t*t*e}function iM(i,e){let t=1-i;return 3*t*t*i*e}function sM(i,e){return 3*(1-i)*i*i*e}function rM(i,e){return i*i*i*e}function La(i,e,t,n,s){return nM(i,e)+iM(i,t)+sM(i,n)+rM(i,s)}var mc=class extends Jn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(e,s.x,r.x,a.x,o.x),La(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Jn{constructor(e=new b,t=new b,n=new b,s=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new b){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(e,s.x,r.x,a.x,o.x),La(e,s.y,r.y,a.y,o.y),La(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends Jn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends Jn{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends Jn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Jn{constructor(e=new b,t=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new b){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y),Ia(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Kf(o,c.x,l.x,h.x,u.x),Kf(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},ou=Object.freeze({__proto__:null,ArcCurve:ru,CatmullRomCurve3:fi,CubicBezierCurve:mc,CubicBezierCurve3:Xa,EllipseCurve:Wa,LineCurve:gc,LineCurve3:au,QuadraticBezierCurve:yc,QuadraticBezierCurve3:vc,SplineCurve:xc}),cu=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ou[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ou[s.type]().fromJSON(s))}return this}},qa=class extends cu{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gc(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new yc(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new mc(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Wa(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bs=class i extends Be{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=on(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new b,d=new re,f=new b,g=new b,y=new b,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(g)}for(let x=0;x<=t;x++){let M=n+x*h*s,v=Math.sin(M),A=Math.cos(M);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*A,a.push(u.x,u.y,u.z),d.x=x/t,d.y=S/(e.length-1),o.push(d.x,d.y);let R=c[3*S+0]*v,C=c[3*S+1],w=c[3*S+0]*A;l.push(R,C,w)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let v=M+x*e.length,A=v,S=v+e.length,R=v+e.length+1,C=v+1;r.push(A,S,C),r.push(R,C,S)}this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wi=class i extends Bs{constructor(e=1,t=1,n=4,s=8){let r=new qa;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ei=class i extends Be{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new b,h=new re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ze=class i extends Be{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],p=n/2,m=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function x(){let v=new b,A=new b,S=0,R=(t-e)/n;for(let C=0;C<=r;C++){let w=[],_=C/r,I=_*(t-e)+e;for(let z=0;z<=s;z++){let B=z/s,O=B*c+o,J=Math.sin(O),Z=Math.cos(O);A.x=I*J,A.y=-_*n+p,A.z=I*Z,u.push(A.x,A.y,A.z),v.set(J,R,Z).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-_),w.push(g++)}y.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let _=y[w][C],I=y[w+1][C],z=y[w+1][C+1],B=y[w][C+1];(e>0||w!==0)&&(h.push(_,I,B),S+=3),(t>0||w!==r-1)&&(h.push(I,z,B),S+=3)}l.addGroup(m,S,0),m+=S}function M(v){let A=g,S=new re,R=new b,C=0,w=v===!0?e:t,_=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),g++;let I=g;for(let z=0;z<=s;z++){let O=z/s*c+o,J=Math.cos(O),Z=Math.sin(O);R.x=w*Z,R.y=p*_,R.z=w*J,u.push(R.x,R.y,R.z),d.push(0,_,0),S.x=J*.5+.5,S.y=Z*.5*_+.5,f.push(S.x,S.y),g++}for(let z=0;z<s;z++){let B=A+z,O=I+z;v===!0?h.push(O,O+1,B):h.push(O+1,O,B),C+=3}l.addGroup(m,C,v===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vn=class i extends ze{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$a=class i extends Be{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new b,v=new b,A=new b;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],v),f(t[S+2],A),c(M,v,A,x)}function c(x,M,v,A){let S=A+1,R=[];for(let C=0;C<=S;C++){R[C]=[];let w=x.clone().lerp(v,C/S),_=M.clone().lerp(v,C/S),I=S-C;for(let z=0;z<=I;z++)z===0&&C===S?R[C][z]=w:R[C][z]=w.clone().lerp(_,z/I)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){let _=Math.floor(w/2);w%2===0?(d(R[C][_+1]),d(R[C+1][_]),d(R[C][_])):(d(R[C][_+1]),d(R[C+1][_+1]),d(R[C+1][_]))}}function l(x){let M=new b;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let x=new b;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let v=p(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(v,1-A)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let M=a[x+0],v=a[x+2],A=a[x+4],S=Math.max(M,v,A),R=Math.min(M,v,A);S>.9&&R<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,M){let v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let x=new b,M=new b,v=new b,A=new b,S=new re,R=new re,C=new re;for(let w=0,_=0;w<r.length;w+=9,_+=6){x.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),S.set(a[_+0],a[_+1]),R.set(a[_+2],a[_+3]),C.set(a[_+4],a[_+5]),A.copy(x).add(M).add(v).divideScalar(3);let I=p(A);y(S,_+0,x,I),y(R,_+2,M,I),y(C,_+4,v,I)}}function y(x,M,v,A){A<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Mc=class i extends $a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Os=class extends qa{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qa().fromJSON(s))}return this}},aM={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=A0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(n&&(r=uM(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return Ya(r,a,t,o,c,f,0),a}};function A0(i,e,t,n,s){let r,a;if(s===bM(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Qf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Qf(r,i[r],i[r+1],a);return a&&Pc(a,a.next)&&(Ja(a),a=a.next),a}function Vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pc(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Ja(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ya(i,e,t,n,s,r,a){if(!i)return;!a&&r&&gM(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?cM(i,n,s,r):oM(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ja(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=lM(Vs(i),e,t),Ya(i,e,t,n,s,r,2)):a===2&&hM(i,e,t,n,s,r):Ya(Vs(i),e,t,n,s,r,1);break}}}function oM(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Lr(s,o,r,c,a,l,g.x,g.y)&&Xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cM(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Xt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,y=o>c?o>l?o:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,m=lu(f,g,e,t,n),x=lu(y,p,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=x;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Lr(o,h,c,u,l,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Lr(o,h,c,u,l,d,v.x,v.y)&&Xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Lr(o,h,c,u,l,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Lr(o,h,c,u,l,d,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lM(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Pc(s,r)&&C0(s,n,n.next,r)&&Za(s,r)&&Za(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ja(n),Ja(n.next),n=i=r),n=n.next}while(n!==i);return Vs(n)}function hM(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xM(a,o)){let c=P0(a,o);a=Vs(a,a.next),c=Vs(c,c.next),Ya(a,e,t,n,s,r,0),Ya(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function uM(i,e,t,n){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=A0(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(vM(l));for(s.sort(dM),r=0;r<s.length;r++)t=fM(s[r],t);return t}function dM(i,e){return i.x-e.x}function fM(i,e){let t=pM(i,e);if(!t)return e;let n=P0(t,i);return Vs(n,n.next),Vs(t,t.next)}function pM(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Lr(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Za(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&mM(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function mM(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function gM(i,e,t,n){let s=i;do s.z===0&&(s.z=lu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yM(s)}function yM(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function lu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function vM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function xM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!MM(i,e)&&(Za(i,e)&&Za(e,i)&&_M(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||Pc(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pc(i,e){return i.x===e.x&&i.y===e.y}function C0(i,e,t,n){let s=Yo(Xt(i,e,t)),r=Yo(Xt(i,e,n)),a=Yo(Xt(t,n,i)),o=Yo(Xt(t,n,e));return!!(s!==r&&a!==o||s===0&&$o(i,t,e)||r===0&&$o(i,n,e)||a===0&&$o(t,i,n)||o===0&&$o(t,e,n))}function $o(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yo(i){return i>0?1:i<0?-1:0}function MM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&C0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Za(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function _M(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function P0(i,e){let t=new hu(i.i,i.x,i.y),n=new hu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qf(i,e,t,n){let s=new hu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bM(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Da=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];jf(e),e0(n,e);let a=e.length;t.forEach(jf);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,e0(n,t[c]);let o=aM.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function jf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function e0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Si=class i extends $a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_c=class i extends $a{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},bc=class i extends Be{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new b,g=new re;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let x=m+p,M=x,v=x+n+1,A=x+n+2,S=x+1;o.push(M,v,S),o.push(v,A,S)}}this.setIndex(o),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Yr=class i extends Be{constructor(e=new Os([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Da.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Da.isClockWise(x)===!0&&(g[p]=x.reverse())}let y=Da.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,m=y.length;p<m;p++){let x=y[p],M=x[0]+u,v=x[1]+u,A=x[2]+u;n.push(M,v,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return wM(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function wM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var vt=class i extends Be{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new b,d=new b,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let x=[],M=m/n,v=0;m===0&&a===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+S*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(S+v,1-M),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let M=h[m][x+1],v=h[m][x],A=h[m+1][x],S=h[m+1][x+1];(m!==0||a>0)&&f.push(M,v,S),(m!==n-1||c<Math.PI)&&f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sn=class i extends Be{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new b,u=new b,d=new b;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(y),u.y=(e+t*Math.cos(p))*Math.sin(y),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(y,p,x),a.push(p,m,x)}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kn=class i extends Be{constructor(e=new vc(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new b,c=new b,l=new re,h=new b,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function y(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),x(),m()}function p(M){h=e.getPointAt(M/t,h);let v=a.normals[M],A=a.binormals[M];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,C=Math.sin(R),w=-Math.cos(R);c.x=w*v.x+C*A.x,c.y=w*v.y+C*A.y,c.z=w*v.z+C*A.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let A=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),R=(s+1)*M+v,C=(s+1)*(M-1)+v;g.push(A,S,C),g.push(S,R,C)}}function x(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)l.x=M/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ou[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Zr=class extends Ht{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},me=class extends di{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ku,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends me{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ys=class extends di{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ku,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=Tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Zo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function EM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Jr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uu=class extends Jr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qd,endingEnd:qd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $d:r=e,o=2*t-n;break;case Yd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $d:a=e,c=2*n-t;break;case Yd:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*y+.5*g,v=f*p-f*y;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+x*a[l+A]+M*a[c+A]+v*a[u+A];return r}},du=class extends Jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},fu=class extends Jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case tc:t=this.InterpolantFactoryMethodDiscrete;break;case Vh:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tc;case this.InterpolantFactoryMethodLinear:return Vh;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&EM(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===El,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Vh;var Gs=class extends pi{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=tc;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var pu=class extends pi{};pu.prototype.ValueTypeName="color";var mu=class extends pi{};mu.prototype.ValueTypeName="number";var gu=class extends Jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ft.slerpFlat(r,0,a,l-o,a,l,c);return r}},wc=class extends pi{InterpolantFactoryMethodLinear(e){return new gu(this.times,this.values,this.getValueSize(),e)}};wc.prototype.ValueTypeName="quaternion";wc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends pi{constructor(e,t,n){super(e,t,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=tc;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends pi{};yu.prototype.ValueTypeName="vector";var vu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},SM=new vu,xu=class{constructor(e){this.manager=e!==void 0?e:SM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ka=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},mi=class extends Ka{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nh=new Ue,t0=new b,n0=new b,Ec=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;t0.setFromMatrixPosition(e.matrixWorld),t.position.copy(t0),n0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(n0),t.updateMatrixWorld(),nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var i0=new Ue,Sa=new b,ih=new b,Mu=class extends Ec{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sa),ih.copy(n.position),ih.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ih),n.updateMatrixWorld(),s.makeTranslation(-Sa.x,-Sa.y,-Sa.z),i0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(i0)}},gi=class extends Ka{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_u=class extends Ec{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jn=class extends Ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fu="\\[\\]\\.:\\/",TM=new RegExp("["+Fu+"]","g"),zu="[^"+Fu+"]",RM="[^"+Fu.replace("\\.","")+"]",AM=/((?:WC+[\/:])*)/.source.replace("WC",zu),CM=/(WCOD+)?/.source.replace("WCOD",RM),PM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),IM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),LM=new RegExp("^"+AM+CM+PM+IM+"$"),DM=["material","materials","bones","map"],bu=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(TM,"")}static parseTrackName(e){let t=LM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);DM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=bu;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vb=new Float32Array(1);var s0=new Ue,Qa=class{constructor(e,t,n=0,s=1/0){this.ray=new Vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return s0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(s0),this}intersectObject(e,t=!0,n=[]){return wu(e,this,n,t),n.sort(r0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)wu(e[s],this,n,t);return n.sort(r0),n}};function r0(i,e){return i.distance-e.distance}function wu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)wu(r[a],e,t,!0)}}var a0=new re,Sc=class{constructor(e=new re(1/0,1/0),t=new re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=a0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,a0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eu);function Qt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Be,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=I0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let g=I0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function I0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new rt(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let y=h.getComponent(d,g);o.setComponent(d+u,g,y)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var eo=class i extends U{constructor(){let e=i.SkyShader,t=new Ht({name:e.name,uniforms:Xs.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Zt,depthWrite:!1});super(new $e(1,1,1),t),this.isSky=!0}};eo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new b},up:{value:new b(0,1,0)}},vertexShader:`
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

		}`};var to=class i extends U{constructor(){super(i.Geometry,new Jt({opacity:0,transparent:!0})),this.isLensflare=!0,this.type="Lensflare",this.frustumCulled=!1,this.renderOrder=1/0;let e=new b,t=new b,n=new Ga(16,16),s=new Ga(16,16),r=Yn,a=i.Geometry,o=new Zr({uniforms:{scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

				}`,depthTest:!0,depthWrite:!1,transparent:!1}),c=new Zr({uniforms:{map:{value:n},scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

				}`,depthTest:!1,depthWrite:!1,transparent:!1}),l=new U(a,o),h=[],u=Ri.Shader,d=new Zr({name:u.name,uniforms:{map:{value:null},occlusionMap:{value:s},color:{value:new ee(16777215)},scale:{value:new re},screenPosition:{value:new b}},vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:yn,transparent:!0,depthWrite:!1}),f=new U(a,d);this.addElement=function(x){h.push(x)};let g=new re,y=new re,p=new Sc,m=new ct;this.onBeforeRender=function(x,M,v){x.getCurrentViewport(m);let A=x.getRenderTarget(),S=A!==null?A.texture.type:Yn;r!==S&&(n.dispose(),s.dispose(),n.type=s.type=S,r=S);let R=m.w/m.z,C=m.z/2,w=m.w/2,_=16/m.w;if(g.set(_*R,_),p.min.set(m.x,m.y),p.max.set(m.x+(m.z-16),m.y+(m.w-16)),t.setFromMatrixPosition(this.matrixWorld),t.applyMatrix4(v.matrixWorldInverse),!(t.z>0)&&(e.copy(t).applyMatrix4(v.projectionMatrix),y.x=m.x+e.x*C+C-8,y.y=m.y+e.y*w+w-8,p.containsPoint(y))){x.copyFramebufferToTexture(n,y);let I=o.uniforms;I.scale.value=g,I.screenPosition.value=e,x.renderBufferDirect(v,null,a,o,l,null),x.copyFramebufferToTexture(s,y),I=c.uniforms,I.scale.value=g,I.screenPosition.value=e,x.renderBufferDirect(v,null,a,c,l,null);let z=-e.x*2,B=-e.y*2;for(let O=0,J=h.length;O<J;O++){let Z=h[O],se=d.uniforms;se.color.value.copy(Z.color),se.map.value=Z.texture,se.screenPosition.value.x=e.x+z*Z.distance,se.screenPosition.value.y=e.y+B*Z.distance,_=Z.size/m.w;let W=m.w/m.z;se.scale.value.set(_*W,_),d.uniformsNeedUpdate=!0,x.renderBufferDirect(v,null,a,d,f,null)}}},this.dispose=function(){o.dispose(),c.dispose(),d.dispose(),n.dispose(),s.dispose();for(let x=0,M=h.length;x<M;x++)h[x].texture.dispose()}}},Ri=class{constructor(e,t=1,n=0,s=new ee(16777215)){this.texture=e,this.size=t,this.distance=n,this.color=s}};Ri.Shader={name:"LensflareElementShader",uniforms:{map:{value:null},occlusionMap:{value:null},color:{value:null},scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

		}`};to.Geometry=function(){let i=new Be,e=new Float32Array([-1,-1,0,0,0,1,-1,0,1,0,1,1,0,1,1,-1,1,0,0,1]),t=new qr(e,5);return i.setIndex([0,1,2,0,2,3]),i.setAttribute("position",new gs(t,3,0,!1)),i.setAttribute("uv",new gs(t,2,3,!1)),i}();function Ic(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function qs(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Xi(i=256,e=1,t=5,n=4){let s=Ic(e),r=qs(i,i),a=r.getContext("2d"),o=a.createImageData(i,i),c=new Float32Array(i*i),l=1,h=0;for(let u=0;u<t;u++){let d=n<<u,f=new Float32Array(d*d);for(let g=0;g<f.length;g++)f[g]=s();for(let g=0;g<i;g++){let y=g/i*d,p=Math.floor(y),m=y-p,x=m*m*(3-2*m);for(let M=0;M<i;M++){let v=M/i*d,A=Math.floor(v),S=v-A,R=S*S*(3-2*S),C=f[p%d*d+A%d],w=f[p%d*d+(A+1)%d],_=f[(p+1)%d*d+A%d],I=f[(p+1)%d*d+(A+1)%d];c[g*i+M]+=l*(C+(w-C)*R+(_-C)*x+(C-w-_+I)*R*x)}}h+=l,l*=.5}for(let u=0;u<c.length;u++){let d=Math.round(c[u]/h*255);o.data[u*4]=o.data[u*4+1]=o.data[u*4+2]=d,o.data[u*4+3]=255}return a.putImageData(o,0,0),r}function $s(i,e=2,t=!0){let n=i.width,s=i.height,r=i.getContext("2d").getImageData(0,0,n,s).data,a=qs(n,s),o=a.getContext("2d"),c=o.createImageData(n,s),l=(u,d)=>(t?(u=(u+n)%n,d=(d+s)%s):(u=Math.min(n-1,Math.max(0,u)),d=Math.min(s-1,Math.max(0,d))),r[(d*n+u)*4]/255);for(let u=0;u<s;u++)for(let d=0;d<n;d++){let f=(l(d+1,u)-l(d-1,u))*e,g=(l(d,u+1)-l(d,u-1))*e,y=Math.hypot(f,g,1),p=(u*n+d)*4;c.data[p]=(-f/y*.5+.5)*255,c.data[p+1]=(g/y*.5+.5)*255,c.data[p+2]=(1/y*.5+.5)*255,c.data[p+3]=255}o.putImageData(c,0,0);let h=new Bt(a);return h.wrapS=h.wrapT=t?ui:Oi,h}function D0(i=7){let t=Xi(512,i,6,8),n=t.getContext("2d"),s=Ic(i+3);for(let l=0;l<5e3;l++){let h=s()*512,u=s()*512,d=2+s()*6,f=Math.round(90+s()*165);n.strokeStyle=`rgba(${f},${f},${f},0.35)`,n.lineWidth=1,n.beginPath(),n.moveTo(h,u),n.lineTo(h+(s()-.5)*2,u-d),n.stroke()}for(let l=0;l<260;l++){let h=s()*512,u=s()*512,d=1+s()*3,f=Math.round(60+s()*150);n.fillStyle=`rgba(${f},${f},${f},0.6)`,n.beginPath(),n.ellipse(h,u,d,d*.7,s()*3,0,Math.PI*2),n.fill()}let r=qs(512,512);r.getContext("2d").drawImage(t,0,0);let a=n.getImageData(0,0,512,512);for(let l=0;l<a.data.length;l+=4){let h=150+a.data[l]*.42;a.data[l]=a.data[l+1]=a.data[l+2]=h}n.putImageData(a,0,0);let o=new Bt(t);o.colorSpace=It,o.wrapS=o.wrapT=ui,o.anisotropy=8;let c=$s(r,3.5);return{map:o,normal:c}}function L0(i,e,t,n,s,r,a,o){let l=t,h=n;for(let u=0;u<10;u++){let d=(u+1)/10,f=t+r*s*d,g=n+a*s*d*d;i.strokeStyle="rgba(60,45,30,0.9)",i.lineWidth=Math.max(.6,2.4*(1-d)),i.beginPath(),i.moveTo(l,h),i.lineTo(f,g),i.stroke();let y=7;for(let p=0;p<y;p++){let m=o[Math.floor(e()*o.length)];i.strokeStyle=m,i.lineWidth=1.1;let x=(e()-.5)*2.6+(a>0?.6:0),M=4+e()*9*(1-d*.4),v=l+(f-l)*e(),A=h+(g-h)*e();i.beginPath(),i.moveTo(v,A),i.lineTo(v+Math.cos(x)*M*r,A+Math.sin(x)*M),i.stroke()}l=f,h=g}}function k0(i=3,e=!1){let s=qs(256,512),r=s.getContext("2d"),a=Ic(i);r.fillStyle="#4a3624",r.fillRect(256/2-5,512*.1,10,512*.9);let o=e?["#16261c","#1f3324","#2a4030","#dfe8ee","#f2f6f8"]:["#0f2214","#152b19","#1b3420","#243f27","#2f4b2e","#121f12"],c=30;for(let h=0;h<c;h++){let u=h/c,d=512*(.92-u*.86),f=256*.48*Math.pow(1-u,.9)*(.75+a()*.35)+6;for(let g of[-1,1])L0(r,a,256/2,d+(a()-.5)*6,f,g,.25+a()*.2,o);a()<.6&&L0(r,a,256/2+(a()-.5)*10,d,f*.4,a()<.5?-1:1,.6,o)}r.strokeStyle=o[2],r.lineWidth=2,r.beginPath(),r.moveTo(256/2,512*.06),r.lineTo(256/2,512*.14),r.stroke();let l=new Bt(s);return l.colorSpace=It,l.anisotropy=4,l}function U0(i=5){let n=qs(512,512),s=n.getContext("2d"),r=Ic(i);s.strokeStyle="#4a3828",s.lineCap="round";let a=(l,h,u,d,f,g)=>{let y=l+Math.cos(u)*d,p=h+Math.sin(u)*d;s.lineWidth=f,s.beginPath(),s.moveTo(l,h),s.lineTo(y,p),s.stroke(),g>0&&(a(y,p,u-.35-r()*.3,d*.72,f*.65,g-1),a(y,p,u+.35+r()*.3,d*.72,f*.65,g-1))};a(512/2,512,-Math.PI/2,512*.3,18,4);let o=[];for(let l=0;l<9;l++){let h=r()*Math.PI*2,u=Math.sqrt(r())*.6;o.push([512/2+Math.cos(h)*u*512*.32,512*.38+Math.sin(h)*u*512*.26,512*(.12+r()*.1)])}o.sort((l,h)=>h[1]-l[1]);for(let[l,h,u]of o)for(let d=0;d<1500;d++){let f=r()*Math.PI*2,g=Math.pow(r(),.6),y=l+Math.cos(f)*g*u*1.15,p=h+Math.sin(f)*g*u*.9,m=-Math.cos(f)*.4-Math.sin(f)*.6,x=.35+.65*Math.max(0,m)*g+(r()-.5)*.25,M=Math.max(.07,Math.min(.48,.1+x*.36));s.fillStyle=`hsl(${78+r()*30}, ${28+r()*22}%, ${M*100}%)`,s.beginPath(),s.ellipse(y,p,1.4+r()*2.4,.9+r()*1.4,r()*3,0,Math.PI*2),s.fill()}let c=new Bt(n);return c.colorSpace=It,c.anisotropy=4,c}function Bu(i,e,t=3,n=1){let s=[],r=[],a=[],o=[];for(let l=0;l<t;l++){let h=l/t*Math.PI,u=Math.cos(h),d=Math.sin(h),f=s.length/3,g=4;for(let y=0;y<=g;y++){let p=y/g,m=1+(n-1)*Math.pow(p,1.15);for(let x=0;x<=1;x++){let M=(x*2-1)*m,v=M*i/2*u,A=M*i/2*d,S=p*e;s.push(v,S,A),r.push(.5+M*.5,p);let R=new b(v,(p-.35)*i*.6,A).normalize();a.push(R.x,R.y,R.z)}}for(let y=0;y<g;y++){let p=f+y*2;o.push(p,p+1,p+2,p+1,p+3,p+2)}}let c=new Be;return c.setAttribute("position",new Te(s,3)),c.setAttribute("uv",new Te(r,2)),c.setAttribute("normal",new Te(a,3)),c.setIndex(o),c}function Lc(i){let t=qs(128,128),n=t.getContext("2d"),s=n.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i==="core"?(s.addColorStop(0,"rgba(255,255,245,1)"),s.addColorStop(.15,"rgba(255,240,200,0.8)"),s.addColorStop(.5,"rgba(255,200,140,0.12)"),s.addColorStop(1,"rgba(255,180,120,0)")):i==="ring"?(s.addColorStop(0,"rgba(120,200,255,0)"),s.addColorStop(.7,"rgba(140,210,255,0.0)"),s.addColorStop(.85,"rgba(160,220,255,0.35)"),s.addColorStop(1,"rgba(160,220,255,0)")):(s.addColorStop(0,"rgba(255,230,190,0.35)"),s.addColorStop(.6,"rgba(255,200,160,0.15)"),s.addColorStop(1,"rgba(255,200,160,0)")),n.fillStyle=s,n.fillRect(0,0,128,128),new Bt(t)}function H0(i=1){let n=qs(512,256),s=n.getContext("2d");if(s.fillStyle="#808080",s.fillRect(0,0,512,256),i<=0){let a=Xi(128,9,3,8);return s.globalAlpha=.25,s.drawImage(a,0,0,512,256),s.globalAlpha=1,n}let r=6+i*6;for(let a=-r;a<256+r;a+=r*.62){let o=Math.round(a/(r*.62))%2*r*.5;for(let c=512+r;c>512*.12;c-=r){let l=s.createRadialGradient(c-r*.15,a,0,c,a,r*.62);l.addColorStop(0,"#b8b8b8"),l.addColorStop(.75,"#8a8a8a"),l.addColorStop(1,"#505050"),s.fillStyle=l,s.beginPath(),s.arc(c+o,a,r*.62,Math.PI*.5,Math.PI*1.5,!0),s.fill()}}return n}var vs={uAquaTime:{value:0},uAquaStart:{value:4},uAquaColor:{value:new ee("#1f5f66")},uAquaSurf:{value:1}},Ou=`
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
}`,Vu=`
{
  vec3 wn = inverseTransformDirection(normal, viewMatrix);
  float up = clamp(wn.y * 0.6 + 0.5, 0.0, 1.0);
  float dd = max(uAquaSurf - vAquaW.y, 0.0);
  totalEmissiveRadiance += diffuseColor.rgb * aquaCaus(vAquaW) * 1.6 * up * exp(-dd * 0.3);
}`,Gu=`
{
  float d = max(length(vAquaW - cameraPosition) - uAquaStart, 0.0);
  float dd = clamp((uAquaSurf - vAquaW.y) / 2.4, 0.0, 1.0);
  gl_FragColor.rgb *= mix(1.0, 0.72, dd);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uAquaColor * mix(1.0, 0.55, dd), (1.0 - exp(-d * 0.42)) * 0.6);
}`;function Wu(i){for(let e in vs)i.uniforms[e]=vs[e]}function fn(i,e={}){return i.onBeforeCompile=t=>{Wu(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;
uniform float uAquaTime;`+(e.sway?`
attribute vec2 aSway;`:"")).replace("#include <begin_vertex>",e.sway?`vec3 transformed = vec3(position);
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
        }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;`+Ou.replace("uniform float uAquaTime;","uniform float uAquaTime;")).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>"+Vu+(e.glow?`
totalEmissiveRadiance += diffuseColor.rgb * ${e.glow.toFixed(2)} * (0.3 + 0.7 * clamp((vAquaW.y - uAquaSurf + 2.2) / 2.2, 0.0, 1.0));`:"")).replace("#include <dithering_fragment>","#include <dithering_fragment>"+Gu)},i.customProgramCacheKey=()=>"aqua"+(e.sway?"s":"")+(e.glow||0),i}function kM(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function UM(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}var HM=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function NM(i){let e=i.shape,t=e.tf,n=e.h,s=e.w,r=u=>{let d=Math.min(Math.max(u,0),1);return Math.pow(Math.max(Math.sin(Math.PI*Math.pow(d,e.a)),0),e.b)*(1-e.ped)+e.ped*HM(0,.14,d)};return{prof:r,xOf:u=>.5-u*(1-t),tOf:u=>(.5-u)/(1-t),top:u=>n/2*r(u)*(1+Math.max(e.asym,0)),bot:u=>n/2*r(u)*(1-Math.abs(e.asym)),wid:u=>{let d=s/2*r(u);return e.flatHead&&(d*=1+.55*Math.pow(Math.max(0,1-u*2.2),1.5)),d},tf:t,H:n,W:s}}function FM(i,e){let s=[],r=[],a=[];for(let h=0;h<=40;h++){let u=Math.pow(h/40,1.25),d=e.xOf(u),f=e.top(u),g=e.bot(u),y=e.wid(u);for(let p=0;p<=20;p++){let m=p/20*Math.PI*2,x=Math.sin(m),M=Math.cos(m),v=x*(x>0?f:g),A=Math.sign(M)*Math.pow(Math.abs(M),.85)*y;s.push(d,v,A),r.push(u,i.shape.flat?.5+.5*M:.5+.5*x)}}let o=21;for(let h=0;h<40;h++)for(let u=0;u<20;u++){let d=h*o+u,f=d+o,g=f+1,y=d+1;a.push(d,f,y,f,g,y)}let c=new Be;c.setAttribute("position",new Te(s,3)),c.setAttribute("uv",new Te(r,2)),c.setIndex(a),c.computeVertexNormals();let l=c.attributes.normal;for(let h=0;h<=40;h++){let u=h*o,d=h*o+20,f=l.getX(u)+l.getX(d),g=l.getY(u)+l.getY(d),y=l.getZ(u)+l.getZ(d),p=Math.hypot(f,g,y)||1;l.setXYZ(u,f/p,g/p,y/p),l.setXYZ(d,f/p,g/p,y/p)}return c}function zM(i){let e=new Os;e.moveTo(i[0][0],i[0][1]);for(let t=1;t<i.length;t++)e.lineTo(i[t][0],i[t][1]);return e.closePath(),new Yr(e,6)}function Xu(i,e,t){let[n,s,r,a,o]=e,c=i.H,l=r*Math.max(c,.12)*2.2*(t?1:.9),h=p=>t?i.top(p)*.88:-i.bot(p)*.88,u=t?1:-1,d=[],f=i.xOf(n),g=i.xOf(Math.min(s,.999));d.push([f,h(n)]),d.push([f-a-l*.25,h(n)+u*l]);let y=8;for(let p=1;p<=y;p++){let m=p/y,x=n+(s-n)*m,M=l*(1-m*(1-o))*(.92+.08*Math.sin(m*Math.PI));d.push([i.xOf(Math.min(x,.999))-a-l*.25*(1-m),h(Math.min(x,.999))+u*M])}d.push([g,h(Math.min(s,.999))]);for(let p=y-1;p>=1;p--){let m=n+(s-n)*(p/y);d.push([i.xOf(m),h(m)-u*.004])}return t||d.reverse(),zM(d)}function BM(i,e){let t=i.shape.tail;if(t==="none")return null;let n=e.xOf(1)+.012,s=Math.max(e.tf,.1),r=e.top(1)*.95+.004,a=e.bot(1)*.95+.004,o=Math.max(e.H,.14)*.46,c=new Os;return t==="fork"?(c.moveTo(n,r),c.quadraticCurveTo(n-s*.5,o*.55,-.5-.01,o),c.quadraticCurveTo(n-s*.65,o*.25,n-s*.5,0),c.quadraticCurveTo(n-s*.65,-o*.25,-.5-.01,-o),c.quadraticCurveTo(n-s*.5,-o*.55,n,-a)):t==="round"?(c.moveTo(n,r),c.quadraticCurveTo(n-s*.4,o*.8,n-s*.85,o*.8),c.quadraticCurveTo(-.5-s*.2,0,n-s*.85,-o*.8),c.quadraticCurveTo(n-s*.4,-o*.8,n,-a)):t==="hetero"&&(c.moveTo(n+.02,r),c.lineTo(-.5-.02,o*.85),c.quadraticCurveTo(n-s*.55,o*.1,n-s*.55,-o*.25),c.quadraticCurveTo(n-s*.45,-o*.75,n-s*.25,-o*.65),c.lineTo(n,-a)),c.closePath(),new Yr(c,8)}function qu(i,e,t,n,s,r,a){let o=new Os,c=t;o.moveTo(0,0),o.quadraticCurveTo(-c*.45,c*.32,-c,c*.12),o.quadraticCurveTo(-c*.7,-c*.2,0,-c*.12),o.closePath();let l=new Yr(o,5),h=i.xOf(e),u=n>0?i.top(e)*n:i.bot(e)*n,d=i.wid(e)*.9*s,f=new Ue,g=new ft().setFromEuler(new Lt(Math.PI/2-a*s,r*s,0,"XYZ")),y=new Ue().makeRotationFromQuaternion(g);return f.makeTranslation(h,u,d).multiply(y),l.applyMatrix4(f),l}function OM(i,e){let t=kM(e),n=512,s=256,r=document.createElement("canvas");r.width=n,r.height=s;let a=r.getContext("2d"),o=i.colors,c=i.pattern,l=a.createLinearGradient(0,0,0,s);l.addColorStop(0,o.back),l.addColorStop(.28,o.back),l.addColorStop(.46,o.side),l.addColorStop(.62,o.side),l.addColorStop(.78,o.belly),l.addColorStop(1,o.belly),a.fillStyle=l,a.fillRect(0,0,n,s);let h=a.createLinearGradient(0,0,n,0);h.addColorStop(0,"rgba(0,0,0,0.18)"),h.addColorStop(.25,"rgba(0,0,0,0)"),h.addColorStop(.85,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,0.15)"),a.fillStyle=h,a.fillRect(0,0,n,s);let u=(p,m,x,M,v,A,S=0)=>{a.save(),a.globalAlpha=A,a.fillStyle=v,a.translate(p,m),a.rotate(S),a.beginPath();let R=9;for(let C=0;C<=R;C++){let w=C/R*Math.PI*2,_=.75+t()*.45,I=Math.cos(w)*x*_,z=Math.sin(w)*M*_;C===0?a.moveTo(I,z):a.quadraticCurveTo(Math.cos(w-.35)*x*1.1,Math.sin(w-.35)*M*1.1,I,z)}a.closePath(),a.fill(),a.restore()};if(c.tint){let p=a.createLinearGradient(0,s*.45,0,s*.8);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.5,c.tint),p.addColorStop(1,"rgba(0,0,0,0)"),a.globalAlpha=.45,a.fillStyle=p,a.fillRect(n*.15,s*.45,n*.8,s*.35),a.globalAlpha=1}switch(c.type){case"bars":{let p=c.count||7;for(let m=0;m<p;m++){let x=n*(.22+.7*(m+.5)/p);a.save(),a.globalAlpha=c.alpha,a.fillStyle=c.color,a.beginPath();let M=n*.55/p*(.6+t()*.3);c.wavy?(a.moveTo(x-M/2,s*.05),a.bezierCurveTo(x+M,s*.25,x-M,s*.45,x,s*.66),a.lineTo(x+M*.6,s*.66),a.bezierCurveTo(x,s*.45,x+M*1.6,s*.25,x+M/2,s*.05)):a.ellipse(x,s*.32,M/2,s*.34,0,0,Math.PI*2),a.fill(),a.restore()}break}case"stripe":{for(let p=n*.12;p<n*.98;p+=9)u(p,s*(.47+(t()-.5)*.04),10+t()*8,s*(.05+t()*.05),c.color,c.alpha*(.6+t()*.4));for(let p=0;p<25;p++)u(n*(.15+t()*.8),s*(.2+t()*.22),6,5,c.color,.25);break}case"spots":{if(c.band){let m=a.createLinearGradient(0,s*.36,0,s*.62);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(.5,c.band),m.addColorStop(1,"rgba(0,0,0,0)"),a.globalAlpha=.8,a.fillStyle=m,a.fillRect(n*.06,s*.36,n*.94,s*.26),a.globalAlpha=1}let p=220*(c.density||1);for(let m=0;m<p;m++){let x=s*Math.pow(t(),1.4)*.62,M=1.6+t()*2.6;a.globalAlpha=.85,a.fillStyle=c.color,a.beginPath(),a.arc(n*(.08+t()*.92),x,M,0,Math.PI*2),a.fill()}a.globalAlpha=1;break}case"parr":{for(let p=0;p<9;p++){let m=n*(.2+p*.085);u(m,s*.5,n*.022,s*.1,c.color,c.alpha)}for(let p=0;p<70;p++)a.globalAlpha=.7,a.fillStyle=c.spots,a.beginPath(),a.arc(n*(.15+t()*.8),s*(.08+t()*.3),1.5+t()*1.5,0,Math.PI*2),a.fill();a.globalAlpha=1;break}case"leopard":{for(let p=0;p<70;p++){let m=n*(.12+t()*.86),x=s*(.06+t()*.66),M=6+t()*12;u(m,x,M,M*(.7+t()*.5),c.color,c.alpha*(.5+t()*.5),t()*3)}a.globalAlpha=.7,a.strokeStyle=c.color,a.lineWidth=7,a.beginPath(),a.moveTo(0,s*.55),a.lineTo(n*.16,s*.32),a.stroke(),a.globalAlpha=1;break}case"mottle":{for(let p=0;p<90;p++)u(n*t(),s*(t()*.65),8+t()*20,6+t()*12,c.color,c.alpha*t());break}case"blotch":{for(let p=0;p<2;p++)for(let m=0;m<10;m++){let x=n*(.18+m*.08+t()*.02),M=s*(p?.62:.4);u(x,M,n*.028,s*(p?.07:.1),c.color,c.alpha,(t()-.5)*.8)}a.globalAlpha=.6,a.strokeStyle=c.color,a.lineWidth=5,a.beginPath(),a.moveTo(n*.02,s*.5),a.lineTo(n*.15,s*.48),a.stroke(),a.globalAlpha=1;break}case"mackerel":{a.save(),a.globalAlpha=c.alpha,a.strokeStyle=c.color,a.lineWidth=3;for(let p=0;p<26;p++){let m=n*(.15+p*.032);a.beginPath(),a.moveTo(m,0);for(let x=0;x<s*.4;x+=8)a.lineTo(m+Math.sin(x*.12+p)*7+x*.12,x);a.stroke()}a.restore();break}case"koi":{for(let p=0;p<6;p++)u(n*(.12+t()*.75),s*(.1+t()*.35),n*(.05+t()*.07),s*(.12+t()*.15),c.color,c.alpha,t()*2);u(n*.05,s*.2,n*.05,s*.2,c.color,.9);break}default:break}c.gillSpot&&u(n*.2,s*.42,n*.022,s*.08,c.gillSpot,.95);let d=c.scales!==void 0?c.scales:.8;if(d>0){let p=9*d+3;a.lineWidth=1;for(let m=0;m<s*.85;m+=p*.7){let x=Math.round(m/(p*.7))%2*p*.5;for(let M=n*.18+x;M<n;M+=p)a.strokeStyle="rgba(0,0,0,0.16)",a.beginPath(),a.arc(M,m,p*.55,Math.PI*.6,Math.PI*1.4),a.stroke(),a.strokeStyle="rgba(255,255,255,0.10)",a.beginPath(),a.arc(M-1.2,m,p*.55,Math.PI*.65,Math.PI*1.05),a.stroke()}}if(i.shape.tail!=="none"&&(a.strokeStyle="rgba(30,30,30,0.35)",a.lineWidth=1.5,a.beginPath(),a.moveTo(n*.2,s*.4),a.quadraticCurveTo(n*.5,s*.44,n,s*.5),a.stroke()),i.shape.tail!=="none"&&(a.strokeStyle="rgba(0,0,0,0.38)",a.lineWidth=3,a.beginPath(),a.ellipse(n*.04,s*.5,n*.13,s*.42,0,-Math.PI*.42,Math.PI*.42),a.stroke()),a.strokeStyle="rgba(20,10,10,0.75)",a.lineWidth=2.5,a.beginPath(),a.moveTo(0,s*.53),a.lineTo(n*(i.bigMouth?.11:.04),s*(i.bigMouth?.6:.56)),a.stroke(),i.scutes)for(let p=n*.12;p<n;p+=16)for(let m of[s*.06,s*.42,s*.86])a.fillStyle="rgba(230,230,215,0.55)",a.beginPath(),a.moveTo(p,m-5),a.lineTo(p+6,m),a.lineTo(p,m+5),a.lineTo(p-6,m),a.fill();let f=a.getImageData(0,0,n,s),g=f.data;for(let p=0;p<g.length;p+=4){let m=(t()-.5)*14;g[p]+=m,g[p+1]+=m,g[p+2]+=m}a.putImageData(f,0,0);let y=new Bt(r);return y.colorSpace=It,y.anisotropy=4,y}var Dc={value:new ee("#2e5a5c")};function $u(i,e){i.onBeforeCompile=t=>{t.uniforms.uWaterTint=Dc,t.uniforms.uTintOn=e.uTintOn,Wu(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;`).replace("#include <project_vertex>",`#include <project_vertex>
vAquaW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;
uniform vec3 uWaterTint;
uniform float uTintOn;`+Ou).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (uTintOn > 1.5)`+Vu).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if (uTintOn > 0.5 && uTintOn < 1.5 && vAquaW.y < -0.02) {
          float k = 1.0 - exp(-(-vAquaW.y) * 1.1);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uWaterTint * 0.7, k * 0.85);
        }
        if (uTintOn > 1.5)`+Gu),t.uniforms.uTime=e.uTime,t.uniforms.uAmp=e.uAmp,t.uniforms.uFreq=e.uFreq,t.uniforms.uEel=e.uEel,t.uniforms.uBend=e.uBend,t.vertexShader=`uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uEel;
uniform float uBend;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
        float sw = clamp(0.5 - position.x, 0.0, 1.15);
        float ww = mix(sw * sw * 0.9 + 0.06 * sw, 0.12 + sw * 0.75, uEel);
        float kk = mix(5.2, 11.0, uEel);
        transformed.z += sin(uTime * uFreq - sw * kk) * uAmp * ww + uBend * sw * sw;
        transformed.x -= abs(uBend) * sw * sw * 0.15;`)},i.customProgramCacheKey=()=>"swim3"}var Yu=new Map;function VM(i){if(Yu.has(i.id))return Yu.get(i.id);let e=NM(i),t=FM(i,e),n=[],s=BM(i,e);s&&n.push(s);for(let S of i.fins.dorsal||[])n.push(Xu(e,S,!0));for(let S of i.fins.anal||[])n.push(Xu(e,S,!1));if(i.fins.adipose&&n.push(Xu(e,[.8,.86,.05,.01,.4],!0)),!i.shape.flat)if(i.shape.tail!=="none"){let S=Math.max(e.H,.12)*.55;for(let R of[1,-1])n.push(qu(e,i.shape.flatHead?.2:.24,S,-.45,R,.55,.35)),n.push(qu(e,.5,S*.75,-.85,R,.35,.6))}else for(let S of[1,-1])n.push(qu(e,.12,.035,0,S,.6,.2));let r=Qt(n.map(S=>S.toNonIndexed?S.toNonIndexed():S),!1);r.computeVertexNormals();let a=i.shape.tail==="none"?.035:i.shape.snout?.16:.085,o=Math.min(Math.max(e.H*.12,.012),.032)*(i.shape.flatHead?.6:1),c=e.xOf(a),l=e.top(a)*(i.shape.flatHead?.55:.28),h=e.wid(a)*.82,u=[],d=[],f=i.shape.flat?[[c,e.top(a)*.35,1],[c-.035,-e.bot(a)*.05,1]]:[[c,l,1],[c,l,-1]];for(let[S,R,C]of f){let w=i.shape.flat?e.wid(a)*.6+o*.3:h,_=new vt(o,14,10);_.scale(1,1,.55),_.translate(S,R,w*C),u.push(_);let I=new vt(o*.58,12,8);I.scale(1,1,.5),I.translate(S,R,(w+o*.35)*C),d.push(I)}let g=Qt(u),y=Qt(d),p=null;if(i.barbels){let S=[],R=i.barbels.n,C=i.barbels.len;for(let w=0;w<R;w++){let _=w%2?1:-1,I=Math.floor(w/2),z,B,O,J;if(i.barbels.under){let se=.44-I*.02;z=new b(se,-e.bot(.05)*.8,_*.01),B=new b(se-.005,z.y-C*.4,_*.012),O=new b(se-.01,z.y-C*.8,_*.014),J=new b(se-.012,z.y-C,_*.015)}else{let W=-e.bot(.02)*.3+I*.01;z=new b(.49,W,_*e.wid(.03)*.8),B=new b(.49+C*.15,W-C*.05,_*(e.wid(.03)+C*.3)),O=new b(.49-C*.25,W-C*.25,_*(e.wid(.03)+C*.6)),J=new b(.49-C*.7,W-C*.35-I*C*.1,_*(e.wid(.03)+C*.55))}let Z=new Xa(z,B,O,J);S.push(new Kn(Z,12,Math.max(.0025,C*.025),5,!1))}p=Qt(S)}let m=null;if(i.scutes){let S=[];for(let R=.12;R<.95;R+=.045){let C=e.xOf(R),w=[[0,e.top(R)*.98,0,0],[e.wid(R)*.92,e.top(R)*.05,1,1],[-e.wid(R)*.92,e.top(R)*.05,-1,1]];for(let[_,I,z,B]of w){let O=new Vn(.008,.016,4);B&&O.rotateX(z*Math.PI/2),O.translate(C,I,_),S.push(O)}}m=Qt(S)}let x=OM(i,UM(i.id)),M=i.pattern.scales!==void 0?i.pattern.scales:.8,v=$s(H0(M),2.2,!1),A={P:e,body:t,fins:r,eyes:g,pupils:y,barbels:p,scutes:m,skin:x,scaleNormal:v};return Yu.set(i.id,A),A}function Ai(i,e){let t=VM(i),n={uTime:{value:Math.random()*10},uAmp:{value:.05},uFreq:{value:7},uEel:{value:i.swimEel||0},uBend:{value:0},uTintOn:{value:1}},s=new Qn({map:t.skin,normalMap:t.scaleNormal,normalScale:new re(.55,.55),roughness:i.metallic?.32:.5,metalness:i.metallic?.5:.08,clearcoat:.85,clearcoatRoughness:.12,iridescence:i.metallic?.55:.12,iridescenceIOR:1.6,iridescenceThicknessRange:[180,520],sheen:.2,sheenColor:new ee(i.colors.belly),side:Xe}),r=new Qn({color:i.colors.fin,clearcoat:.5,clearcoatRoughness:.2,roughness:.45,metalness:0,transparent:!0,opacity:.82,side:Xe,depthWrite:!0}),a=new Qn({color:i.id==="koi"?"#f8e0a0":"#d8b84a",roughness:.15,metalness:.35,clearcoat:1,clearcoatRoughness:.02}),o=new Qn({color:"#030303",roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:0});for(let g of[s,r,a,o])$u(g,n);let c=new Ee,l=new Ee;c.add(l);let h=new U(t.body,s);if(h.castShadow=!0,l.add(h),l.add(new U(t.fins,r)),l.add(new U(t.eyes,a)),l.add(new U(t.pupils,o)),t.barbels){let g=new me({color:i.colors.fin,roughness:.7});$u(g,n),l.add(new U(t.barbels,g))}if(t.scutes){let g=new me({color:"#cfcab6",roughness:.5});$u(g,n),l.add(new U(t.scutes,g))}let u=e/100;c.scale.setScalar(u),c.userData={sp:i,lengthCm:e,uniforms:n};let d=i.shape.flat?-Math.PI/2:0,f=i.shape.flat?Math.PI:0;return l.rotation.x=d,{group:c,inner:l,uniforms:n,sp:i,lengthCm:e,lenM:u,restRotX:d,showRotX:f}}function yi(i){i.group.traverse(e=>{e.material&&e.material.dispose()})}var qi=new b(0,2.25,-6.6);function N0(i){return(i.spots||[{id:"pier",kind:"pier",name:"\uC794\uAD50",icon:"\u{1FAB5}"}]).map(e=>{if(e.kind==="pier")return{def:e,pos:qi.clone(),yaw:0,ground:qi.y-1.65};let t=e.ang,n=h=>new b(xt.cx+Math.cos(t)*xt.rx*h,0,xt.cz+Math.sin(t)*xt.rz*h),s,r=0;if(e.kind==="boat"||e.kind==="ice")s=n(e.e),r=e.kind==="ice"?.16:.25;else{let h=.55;for(;h<1.6&&jt(n(h).x,n(h).z)<.2;)h+=.004;s=n(h);let u=new b(Math.cos(t)*xt.rx,0,Math.sin(t)*xt.rz).normalize();s.addScaledVector(u,e.kind==="rock"?.4:1.1),r=Math.max(jt(s.x,s.z),.25)+(e.kind==="rock"?.75:0)}let a=xt.cx-s.x,o=xt.cz-s.z,c=Math.atan2(-a,-o)+(e.turn||0),l=e.kind==="boat"?1.05:1.65;return{def:e,pos:new b(s.x,r+l,s.z),yaw:c,ground:r,base:s}})}function GM(i){let e=new ze(1.5,2.1,1.6,11,3),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),a=t.getZ(n),o=Math.sin(s*2.3+a*1.7)*.18+Math.sin(a*3.1-s)*.12+Math.sin(r*4+s*2)*.08;t.setXYZ(n,s*(1+o),r>.7?.8+o*.12:r,a*(1+o*.8))}return e.computeVertexNormals(),new U(e,new me({color:i,roughness:.95,flatShading:!0}))}function WM(i){let s=M=>.68*Math.pow(Math.sin(Math.PI*Math.min(.98,Math.max(.02,M))),.55),r=M=>.42+.12*Math.cos(Math.PI*(M-.5)*2)*-.5,a=[],o=[],c=[];for(let M=0;M<=22;M++){let v=M/22,A=(v-.5)*3.4,S=.12*Math.pow(Math.abs(v-.5)*2,2);for(let R=0;R<=12;R++){let C=R/12,w=Math.PI*C,_=Math.cos(w)*s(v),I=-Math.sin(w)*r(v)*(.35+.65*Math.pow(Math.sin(w),.5))+S;a.push(_,I,A),o.push(C*2,v*4)}}for(let M=0;M<22;M++)for(let v=0;v<12;v++){let A=M*13+v,S=A+12+1;c.push(A,S,A+1,S,S+1,A+1)}let l=new Be;l.setAttribute("position",new Te(a,3)),l.setAttribute("uv",new Te(o,2)),l.setIndex(c),l.computeVertexNormals();let h=new me({map:i,color:"#c49a72",roughness:.8,side:Xe}),u=new me({color:"#2f5a6a",roughness:.6,side:Xe}),d=new Ee,f=new U(l,u),g=new U(l,h);g.scale.set(.96,.96,.985),g.position.y=.01,d.add(f,g);let y=new Kn(new fi(Array.from({length:13},(M,v)=>{let A=.03+v/12*.94;return new b(s(A),.12*Math.pow(Math.abs(A-.5)*2,2)+.01,(A-.5)*3.4)})),40,.035,6),p=new me({map:i,color:"#8a6040",roughness:.7}),m=new U(y,p),x=new U(y,p);x.scale.x=-1,d.add(m,x);for(let[M,v]of[[.85,1.1],[-.35,1.25],[-1.15,.85]]){let A=new U(new $e(v,.05,.26),p);A.position.set(0,-.12,M),d.add(A)}for(let M of[-1,1]){let v=new Ee,A=new U(new ze(.025,.025,2.3,8),p);A.rotation.x=Math.PI/2;let S=new U(new $e(.16,.02,.55),p);S.position.z=-1.35,v.add(A,S),v.position.set(M*.5,.06,.15),v.rotation.y=M*.08,d.add(v)}return d.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),d}function XM(){let i=new ze(2.4,2.6,.5,9,1),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getZ(n),a=1+Math.sin(Math.atan2(r,s)*3+1)*.15;e.setX(n,s*a),e.setZ(n,r*a*.85)}i.computeVertexNormals();let t=new U(i,new me({color:"#e4f2fa",roughness:.3,metalness:.02,flatShading:!0}));return t.receiveShadow=!0,t}function F0(i,e,t){let n=i.loc.palette.rock;for(let s of e){let r=s.def.kind;if(r==="rock"){let a=GM(n);a.position.set(s.base.x,s.ground-.8,s.base.z),a.rotation.y=s.yaw,a.castShadow=!0,a.receiveShadow=!0,i.scene.add(a)}else if(r==="boat"){let a=WM(t);a.position.copy(s.base),a.rotation.order="YXZ",a.rotation.y=s.yaw,i.scene.add(a),s.prop=a;let o=new b(-Math.sin(s.yaw),0,-Math.cos(s.yaw));s.boatCenter=s.base.clone().addScaledVector(o,1.05),a.position.copy(s.boatCenter),s.pos.x=s.base.x,s.pos.z=s.base.z}else if(r==="ice"){let a=XM();a.position.set(s.base.x,-.09,s.base.z),a.rotation.y=s.yaw,i.scene.add(a),s.prop=a}}i.animated.push((s,r)=>{for(let a of e){if(!a.prop)continue;let o=a.def.kind==="boat"?a.boatCenter:a.base,c=Zu(i,a,r);a.prop.position.y=(a.def.kind==="boat"?.02:-.09)+c.y,a.def.kind==="boat"&&(a.prop.rotation.x=c.pitch,a.prop.rotation.z=c.roll),a.prop.position.x=o.x,a.prop.position.z=o.z}})}function Zu(i,e,t){if(e.def.kind!=="boat"&&e.def.kind!=="ice")return{y:0,roll:0,pitch:0};let n=e.def.kind==="boat"?e.boatCenter:e.base,s=i.calm,r=Ys(n.x,n.z,t,s),a=e.def.kind==="boat"?1:.25;return{y:r*a,roll:(Ys(n.x+.6,n.z,t,s)-Ys(n.x-.6,n.z,t,s))*.9*a+Math.sin(t*.9)*.012*a,pitch:(Ys(n.x,n.z-1.2,t,s)-Ys(n.x,n.z+1.2,t,s))*.4*a}}var no={high:{shadows:!0,shadowSize:2048,refl:.5,trees:1,flare:!0,pixelRatio:1.6},medium:{shadows:!0,shadowSize:1024,refl:.33,trees:.7,flare:!0,pixelRatio:1.25},low:{shadows:!1,shadowSize:512,refl:0,trees:.45,flare:!1,pixelRatio:1}},z0={};function kc(i,e){return z0[i]||(z0[i]=e())}function Uc(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function qM(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=Uc(t,n),l=Uc(t+1,n),h=Uc(t,n+1),u=Uc(t+1,n+1);return c+(l-c)*a+(h-c)*o+(c-l-h+u)*a*o}function jr(i,e,t=4){let n=0,s=.5,r=1;for(let a=0;a<t;a++)n+=s*qM(i*r,e*r),r*=2.03,s*=.5;return n}var xt={cx:0,cz:-52,rx:72,rz:52,depth:6.8,shoreRise:16,mtn:70,mtnStart:.45,noise:.16,cliff:!1};function $M(i){Object.assign(xt,{cliff:!1},i)}var He=new b(0,2.25,-6.6);function Ku(i,e){let t=(i-xt.cx)/xt.rx,n=(e-xt.cz)/xt.rz;return Math.sqrt(t*t+n*n)+(jr(i*.025+3,e*.025+7,3)-.5)*xt.noise}function jt(i,e){let t=Ku(i,e);if(t<1){let c=1-t*t;return-.35-xt.depth*Math.pow(c,.65)+(jr(i*.08,e*.08,2)-.5)*.6}let n=t-1,s=-.35+Math.min(n*xt.shoreRise,2.6)+jr(i*.02,e*.02,4)*5*Math.min(n*3,1),r=Math.max(n-xt.mtnStart,0),a=1-Math.exp(-Math.pow(r,1.6)*.9);if(s+=a*xt.mtn*1.35*(.3+jr(i*.008+11,e*.008+5,5))*(.85+.3*jr(i*.03+3,e*.03-7,3)),xt.cliff){let c=xt.cz-xt.rz;s+=20*Ms(c+1,c-6,e)*(1-Ms(6,22,Math.abs(i)))}let o=Math.max(0,1-Math.abs(i)/4)*Ms(-2,6,e)*(1-Ms(14,26,e));return s=s*(1-o)+.5*o,s}function Ms(i,e,t){let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)}var W0=[{d:[.96,.28],a:.055,k:.42,w:1.05},{d:[-.37,.93],a:.04,k:.73,w:1.45},{d:[.71,-.71],a:.022,k:1.37,w:2.1},{d:[.2,.98],a:.012,k:2.6,w:3.1}];function Ys(i,e,t,n=1){let s=0;for(let r of W0)s+=r.a*Math.sin(r.k*(r.d[0]*i+r.d[1]*e)+r.w*t);return s*n}var B0=(()=>{let i=`float waveH(vec2 p, float t){ float h = 0.0;
`,e=`vec2 waveG(vec2 p, float t){ vec2 g = vec2(0.0);
`;for(let t of W0){let n=`vec2(${t.d[0].toFixed(3)}, ${t.d[1].toFixed(3)})`;i+=`  h += ${t.a.toFixed(4)} * sin(${t.k.toFixed(3)} * dot(${n}, p) + ${t.w.toFixed(3)} * t);
`,e+=`  g += ${(t.a*t.k).toFixed(5)} * ${n} * cos(${t.k.toFixed(3)} * dot(${n}, p) + ${t.w.toFixed(3)} * t);
`}return i+`  return h * uCalm; }
`+e+`  return g * uCalm; }
`})(),Ju=[{h:0,top:"#060b1e",hor:"#18223e",sun:"#7d8cc0",si:.32,amb:.32,fog:"#141a30",deep:"#03080f",shal:"#0a1a24"},{h:4.3,top:"#0e1636",hor:"#2c3456",sun:"#8a90b8",si:.3,amb:.34,fog:"#262c44",deep:"#050c16",shal:"#0e2028"},{h:5.5,top:"#2d3f72",hor:"#f0a070",sun:"#ff9858",si:.75,amb:.5,fog:"#a89098",deep:"#0b2232",shal:"#1d4048"},{h:7,top:"#4d8ad6",hor:"#f3d2a8",sun:"#ffd9a8",si:1.9,amb:.85,fog:"#c4d0dc",deep:"#0c3346",shal:"#2c6468"},{h:12,top:"#2f74d8",hor:"#b9d9f2",sun:"#fff7ea",si:2.8,amb:1.05,fog:"#b6cee4",deep:"#0b3a52",shal:"#2f7a7e"},{h:16.5,top:"#3f74c6",hor:"#f2cf98",sun:"#ffc678",si:2.1,amb:.85,fog:"#d4c6ac",deep:"#0c3448",shal:"#2e6868"},{h:18.6,top:"#383c80",hor:"#f47a48",sun:"#ff6a2c",si:1,amb:.55,fog:"#a8766e",deep:"#122634",shal:"#3a4a4c"},{h:20,top:"#151c44",hor:"#4a3a5a",sun:"#8a86b8",si:.4,amb:.36,fog:"#2c2c46",deep:"#060e18",shal:"#121e28"},{h:24,top:"#060b1e",hor:"#18223e",sun:"#7d8cc0",si:.32,amb:.32,fog:"#141a30",deep:"#03080f",shal:"#0a1a24"}],O0=new ee,V0=new ee;function xs(i,e,t){for(let n=0;n<Ju.length-1;n++){let s=Ju[n],r=Ju[n+1];if(i>=s.h&&i<=r.h){let a=(i-s.h)/(r.h-s.h);return typeof s[e]=="number"?s[e]+(r[e]-s[e])*a:(O0.set(s[e]),V0.set(r[e]),t.copy(O0).lerp(V0,a))}}return t}function Hc(i=64){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,i,i),new Bt(e)}function G0(){let i=document.createElement("canvas");i.width=128,i.height=512;let e=i.getContext("2d");e.fillStyle="#8a6a48",e.fillRect(0,0,128,512);for(let n=0;n<70;n++){let s=Math.random()*128;e.strokeStyle=`rgba(${60+Math.random()*40},${40+Math.random()*25},${20+Math.random()*20},${.2+Math.random()*.35})`,e.lineWidth=1+Math.random()*2.5,e.beginPath(),e.moveTo(s,0),e.bezierCurveTo(s+(Math.random()-.5)*12,170,s+(Math.random()-.5)*12,340,s+(Math.random()-.5)*8,512),e.stroke()}for(let n=0;n<4;n++){let s=Math.random()*128,r=Math.random()*512;e.fillStyle="rgba(50,30,15,0.5)",e.beginPath(),e.ellipse(s,r,5,9,0,0,Math.PI*2),e.fill()}let t=new Bt(i);return t.colorSpace=It,t.wrapS=t.wrapT=ui,t}var io=class{constructor(e,t,n,s="high"){this.loc=t,this.renderer=n,this.Q=no[s]||no.high;let r=this.Q.trees;if($M(t.basin),this.spots=N0(t),this.colGrid=new Map,this.root=new Ee,e.add(this.root),this.scene=this.root,this.realScene=e,this.animated=[],this.quality=r,this.time=0,this.hour=6.5,this.calm=t.calm,this.night=0,this.sunDir=new b(0,1,0),this.tmpColor=new ee,this.fogColor=new ee,this.skyTop=new ee,this.skyHor=new ee,this.sunColor=new ee,e.fog=new Xr(11980516,t.fog[0],t.fog[1]),this.hemi=new mi(12572927,4866096,1),this.root.add(this.hemi),this.sun=new jn(16777215,2.5),this.root.add(this.sun),this.root.add(this.sun.target),this.sun.target.position.set(0,0,-24),this.Q.shadows){let o=this.sun.shadow;this.sun.castShadow=!0,o.mapSize.set(this.Q.shadowSize,this.Q.shadowSize),o.camera.left=-42,o.camera.right=42,o.camera.top=42,o.camera.bottom=-42,o.camera.near=1,o.camera.far=320,o.bias=-8e-4,o.normalBias=.09,o.radius=3}this.buildSky(),this.buildTerrain(),this.buildWater(),this.buildTrees(),t.reeds?this.buildReeds():this.reedUniforms={uTime:{value:0}},t.lilies&&this.buildLilies(),this.buildPier(),F0(this,this.spots,G0()),this.buildClouds(),this.Q.flare&&this.buildFlare();let a=t.extras;if(a.includes("rocks")&&this.buildRocks(),a.includes("waterfall")&&this.buildWaterfall(),a.includes("tetrapods")&&this.buildTetrapods(),a.includes("lighthouse")&&this.buildLighthouse(),a.includes("birds")&&this.buildBirds(),a.includes("ice")&&this.buildIce(),a.includes("snow")&&this.buildSnow(),this.Q.shadows){let o=new Set([this.water,this.terrain,this.sky,this.physSky]);this.root.traverse(c=>{if(!c.isMesh||o.has(c)||c.isInstancedMesh)return;let l=Array.isArray(c.material)?c.material[0]:c.material;!l||l.transparent||l.isShaderMaterial||l.isMeshBasicMaterial||(c.castShadow=!0,c.receiveShadow=!0)})}this.setHour(this.hour)}nearSpot(e,t,n){for(let s of this.spots){if(s.def.kind==="pier")continue;let r=s.base;if((e-r.x)**2+(t-r.z)**2<n*n)return!0}return!1}followShadow(e,t){if(!this.Q.shadows||!this.lightDir)return;let n=Math.round(e/8)*8,s=Math.round(t/8)*8,r=this.sun.target.position;r.x===n&&r.z===s||(r.set(n,0,s),this.sun.position.copy(r).addScaledVector(this.lightDir,160))}addCollider(e,t,n){let s=Math.floor(e/8)*4096+Math.floor(t/8),r=this.colGrid.get(s);r||this.colGrid.set(s,r=[]),r.push({x:e,z:t,r:n})}resolveCollision(e,t,n=.3){let s=!1;for(let r=0;r<3;r++){let a=!1,o=Math.floor(e/8),c=Math.floor(t/8);for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){let u=this.colGrid.get((o+l)*4096+c+h);if(u)for(let d of u){let f=e-d.x,g=t-d.z,y=d.r+n,p=f*f+g*g;if(p>=y*y)continue;let m=Math.sqrt(p)||1e-4;e=d.x+f/m*y,t=d.z+g/m*y,s=a=!0}}if(!a)break}return[e,t,s]}spotById(e){return this.spots.find(t=>t.def.id===e)||this.spots[0]}spotBob(e){return Zu(this,e,this.time)}dispose(){this.realScene.remove(this.root),this.realScene.environment=null,this.realScene.background=null,this.cubeRT&&this.cubeRT.dispose(),this.envRT&&this.envRT.dispose(),this.pmrem&&this.pmrem.dispose(),this.reflRT&&this.reflRT.dispose(),this.depthTex&&this.depthTex.dispose(),this.root.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){let t=Array.isArray(e.material)?e.material:[e.material];for(let n of t)n.dispose()}})}buildSky(){let e=eo.SkyShader;this.skyGain={value:1},this.physSkyMat=new Ht({name:"PhysSky",uniforms:{...Xs.clone(e.uniforms),uGain:this.skyGain},vertexShader:e.vertexShader,fragmentShader:e.fragmentShader.replace("uniform vec3 up;",`uniform vec3 up;
uniform float uGain;`).replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * uGain, 1.0 );"),side:Zt,depthWrite:!1});let t={lake:2.1,valley:4,sea:2,glacier:1.6}[this.loc.id]||2.5,n=this.physSkyMat.uniforms;n.turbidity.value=t,n.rayleigh.value=this.loc.id==="glacier"?1.4:1.1,n.mieCoefficient.value=.004,n.mieDirectionalG.value=.82;let s=new $e(1,1,1);this.physSky=new U(s,this.physSkyMat),this.physSky.scale.setScalar(1e3),this.physSky.renderOrder=-11,this.physSky.frustumCulled=!1;let r=new vt(450,32,16);this.skyUniforms={uTop:{value:new ee},uHor:{value:new ee},uSunDir:{value:new b(0,1,0)},uSunColor:{value:new ee},uMoonDir:{value:new b(0,1,0)},uNight:{value:0}},this.nightMat=new Ht({uniforms:this.skyUniforms,side:Zt,depthWrite:!1,transparent:!0,fog:!1,vertexShader:`varying vec3 vDir;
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
        }`}),this.sky=new U(r,this.nightMat),this.sky.renderOrder=-10;let a=1500,o=new Float32Array(a*3);for(let u=0;u<a;u++){let d=Math.random(),f=Math.random()*.95+.05,g=d*Math.PI*2,y=Math.acos(f);o[u*3]=Math.sin(y)*Math.cos(g)*420,o[u*3+1]=Math.cos(y)*420,o[u*3+2]=Math.sin(y)*Math.sin(g)*420}let c=new Be;c.setAttribute("position",new rt(o,3)),this.starMat=new Zn({color:16777215,size:1.5,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.stars=new On(c,this.starMat),this.stars.renderOrder=-9,this.root.add(this.stars),this.envScene=new Cn;let l=new U(s,this.physSkyMat);l.scale.setScalar(1e3),this.envScene.add(l);let h=new U(r,this.nightMat);this.envScene.add(h),this.pmrem=new ms(this.renderer),this.envHour=-99}updateEnv(){if(Math.abs(this.hour-this.envHour)<.2&&this.envRT)return;this.envHour=this.hour,this.cubeRT||(this.cubeRT=new Fa(this.Q.refl>0?256:128,{type:Ti}),this.cubeCam=new Na(1,2e3,this.cubeRT)),this.cubeCam.update(this.renderer,this.envScene),this.realScene.background=this.cubeRT.texture;let e=this.envRT;this.envRT=this.pmrem.fromCubemap(this.cubeRT.texture),this.realScene.environment=this.envRT.texture,e&&e.dispose()}buildFlare(){let e=Lc("core"),t=Lc("ring"),n=Lc("ghost");this.flare=new to,this.flare.addElement(new Ri(e,420,0,new ee(1,.95,.85))),this.flare.addElement(new Ri(n,70,.45,new ee(.7,.85,1))),this.flare.addElement(new Ri(t,120,.65,new ee(.8,.9,1))),this.flare.addElement(new Ri(n,50,.85,new ee(1,.8,.6))),this.flare.addElement(new Ri(t,200,1.05,new ee(.6,.8,1))),this.root.add(this.flare)}prerender(e,t,n){if(this.updateEnv(),this.flare&&(this.flare.position.copy(t.position).addScaledVector(this.sunDir,900),this.flare.visible=this.sunDir.y>.03&&this.night<.5),!this.reflRT)return;let s=e.getDrawingBufferSize(this._sz||(this._sz=new re)),r=Math.max(64,Math.floor(s.x*this.Q.refl)),a=Math.max(64,Math.floor(s.y*this.Q.refl));(this.reflRT.width!==r||this.reflRT.height!==a)&&this.reflRT.setSize(r,a);let o=this.mirrorCam,c=new b(0,1,0),l=new b().setFromMatrixPosition(t.matrixWorld);if(l.y<=.05)return;let h=new Ue().extractRotation(t.matrixWorld),u=new b(0,0,-1).applyMatrix4(h).add(l);o.position.set(l.x,-l.y,l.z),o.up.set(0,1,0).applyMatrix4(h).reflect(c),o.lookAt(u.x,-u.y,u.z),o.far=t.far,o.updateMatrixWorld(),o.projectionMatrix.copy(t.projectionMatrix);let d=this.waterUniforms.uTexMat.value;d.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d.multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let f=new _n().setFromNormalAndCoplanarPoint(c,new b(0,.02,0));f.applyMatrix4(o.matrixWorldInverse);let g=new ct(f.normal.x,f.normal.y,f.normal.z,f.constant),y=o.projectionMatrix.elements,p=new ct((Math.sign(g.x)+y[8])/y[0],(Math.sign(g.y)+y[9])/y[5],-1,(1+y[10])/y[14]);g.multiplyScalar(2/g.dot(p)),y[2]=g.x,y[6]=g.y,y[10]=g.z+1,y[14]=g.w;let m=[this.water,this.flare,this.stars].filter(Boolean),x=m.map(v=>v.visible);m.forEach(v=>{v.visible=!1});let M=e.getRenderTarget();e.setRenderTarget(this.reflRT),e.clear(),n&&n(!0),e.render(this.realScene,o),n&&n(!1),e.setRenderTarget(M),m.forEach((v,A)=>{v.visible=x[A]})}buildTerrain(){let e=this.quality>.7?230:170,t=new qt(760,760,e,e);t.rotateX(-Math.PI/2),t.translate(0,0,-60);let n=t.attributes.position,s=new Float32Array(n.count*3),r=new ee,a=this.loc.palette,o=new ee(a.mud),c=new ee(a.sand),l=new ee(a.grass),h=new ee(a.grass2),u=new ee(a.rock),d=new ee(a.snow),f=new ee(a.deep),g=a.snowLine;for(let x=0;x<n.count;x++){let M=n.getX(x),v=n.getZ(x),A=jt(M,v);n.setY(x,A);let S=jr(M*.05,v*.05,3);A<-2.5?r.copy(f):A<-.15?r.copy(f).lerp(o,(A+2.5)/2.35):A<.55?r.copy(c).lerp(o,.25*S):A<Math.min(16,g)?r.copy(l).lerp(h,S*.9):A<g?r.copy(l).lerp(u,Math.min(1,(A-16)/12)):r.copy(g<16?l:u).lerp(d,Math.min(1,(A-g)/10));let R=.85+S*.3;s[x*3]=r.r*R,s[x*3+1]=r.g*R,s[x*3+2]=r.b*R}t.setAttribute("color",new rt(s,3));let y=t.attributes.uv;for(let x=0;x<n.count;x++)y.setXY(x,n.getX(x)/6,n.getZ(x)/6);t.computeVertexNormals();let p=kc("ground",()=>D0(11)),m=this.Q.refl<.5?new ys({vertexColors:!0,map:p.map,normalMap:this.Q.refl>0?p.normal:null,normalScale:new re(.9,.9)}):new me({vertexColors:!0,map:p.map,normalMap:p.normal,normalScale:new re(.9,.9),roughness:.93,metalness:0});this.causticU={uTime:{value:0},uSunI:{value:1}},this.Q.refl>0&&(m.onBeforeCompile=x=>{x.uniforms.uTime=this.causticU.uTime,x.uniforms.uSunI=this.causticU.uSunI,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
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
          }`)}),this.terrain=new U(t,m),this.terrain.receiveShadow=!0,this.scene.add(this.terrain)}buildWater(){let e=this.loc.waterSize||520,t=new qt(e,e,160,160);t.rotateX(-Math.PI/2),t.translate(0,0,-e/2+200);let n=256,s=300,r=0,a=-130,o=new Uint8Array(n*n*4);for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=r+(h/(n-1)-.5)*s,d=a+(l/(n-1)-.5)*s,f=Math.min(12,Math.max(0,-jt(u,d)))/12,g=(l*n+h)*4;o[g]=Math.round(f*255),o[g+3]=255}this.depthTex=new Oa(o,n,n,zn),this.depthTex.magFilter=Fn,this.depthTex.minFilter=Fn,this.depthTex.needsUpdate=!0,this.Q.refl>0&&(this.reflRT=new Bn(256,256,{type:Ti}),this.mirrorCam=new Ut),this.waterUniforms={uTime:{value:0},uCalm:{value:1},uSunDir:{value:new b(0,1,0)},uSunColor:{value:new ee},uTop:{value:new ee},uHor:{value:new ee},uDeep:{value:new ee},uShallow:{value:new ee},uFogColor:{value:new ee},uFogNear:{value:this.loc.fog[0]},uFogFar:{value:this.loc.fog[1]},uSpec:{value:1},uDay:{value:1},uDepthTex:{value:this.depthTex},uDepthRect:{value:new ct(r-s/2,a-s/2,s,s)},tReflect:{value:this.reflRT?this.reflRT.texture:null},uUseRefl:{value:this.reflRT?1:0},uTexMat:{value:new Ue}};let c=new Ht({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime; uniform float uCalm; uniform mat4 uTexMat;
        varying vec3 vWorld; varying vec4 vMirror;
        ${B0}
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
        ${B0}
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
          // still water right below the angler mirrors them clearly enough to see their own reflection
          if (uUseRefl > 0.5) fres = max(fres, 0.34 * (1.0 - smoothstep(3.0, 12.0, dist)));

          vec3 refl;
          if (uUseRefl > 0.5) {
            vec2 ruv = vMirror.xy / vMirror.w + N.xz * (0.06 / (1.0 + dist * 0.02)) * (0.22 + 0.78 * smoothstep(1.5, 9.0, dist));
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
        }`});this.water=new U(t,c),this.water.renderOrder=5,this.scene.add(this.water)}buildTrees(){let e=this.loc.trees,t=Math.round(e.count*this.quality),n=kc(e.snowy?"pineSnow":"pine",()=>k0(3,e.snowy)),s=kc("leaf",()=>U0(5)),r=this.Q.refl===0,a=v=>this.Q.refl<.5?new ys({map:v,alphaTest:.45,side:Xe}):new me({map:v,alphaTest:.45,side:Xe,roughness:.85,metalness:0}),o=a(n),c=a(s);for(let v of[o,c])v.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_begin>",`float faceDirection = gl_FrontFacing ? 1.0 : -1.0;
vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},v.customProgramCacheKey=()=>"treeNoFlip";o.shadowSide=c.shadowSide=Xe;let l=r?2:3,h=new dn(Bu(6,11,l,.12),o,t),u=new dn(Bu(9,9,l,.72),c,t),d=0,f=0,g=new Ue,y=new ft,p=new b,m=new b,x=new ee,M=0;for(;d+f<t&&M<t*20;){M++;let v=Math.random()*Math.PI*2,A=14+Math.pow(Math.random(),.8)*280,S=qi.x+Math.cos(v)*A*1.2,R=qi.z-50+Math.sin(v)*A,C=jt(S,R);if(C<.9||C>34||Math.abs(S)<7&&R>-8&&R<30||Math.hypot(S-qi.x,R-qi.z)<14||this.nearSpot(S,R,7))continue;let w=.7+Math.random()*.9;if(y.setFromAxisAngle(m.set(0,1,0),Math.random()*6.28),p.set(w,w*(.85+Math.random()*.4),w),g.compose(m.set(S,C-.3,R),y,p),this.addCollider(S,R,.28+w*.22),Math.random()<e.pine){h.setMatrixAt(d,g);let _=.75+Math.random()*.3;x.setRGB(_*(.9+Math.random()*.1),_,_*(.88+Math.random()*.12)),h.setColorAt(d++,x)}else{u.setMatrixAt(f,g);let _=.8+Math.random()*.25;x.setRGB(_*(.85+Math.random()*.2),_,_*.85),Math.random()<e.autumn&&x.setRGB(2.1,1+Math.random()*.35,.3),u.setColorAt(f++,x)}}h.count=d,u.count=f;for(let v of[h,u])v.frustumCulled=!1,v.castShadow=!0,v.receiveShadow=!0,this.scene.add(v)}buildReeds(){let e=new Be,t=[],n=4;for(let m=0;m<n;m++){let x=m/n,M=(m+1)/n,v=.035*(1-x),A=.035*(1-M),S=x*x*.25,R=M*M*.25;t.push(-v,x,S,v,x,S,-A,M,R,v,x,S,A,M,R,-A,M,R)}e.setAttribute("position",new Te(t,3)),e.computeVertexNormals();let s=Math.round(2600*this.quality);this.reedUniforms={uTime:{value:0}};let r=new ys({color:"#ffffff",side:Xe});r.onBeforeCompile=m=>{m.uniforms.uTime=this.reedUniforms.uTime,m.vertexShader=`uniform float uTime;
`+m.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         vec4 wpos = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
         float sway = sin(uTime * 1.6 + wpos.x * 0.4 + wpos.z * 0.3) * 0.12 * position.y * position.y;
         transformed.x += sway; transformed.z += sway * 0.5;`)};let a=new dn(e,r,s),o=new Ue,c=new ft,l=new b,h=new b,u=new ee,d=0,f=0,g=0,y=0,p=0;for(;d<s&&f<s*40;){if(f++,p<=0){let A=Math.random()*Math.PI*2;g=xt.cx+Math.cos(A)*xt.rx*(.93+Math.random()*.1),y=xt.cz+Math.sin(A)*xt.rz*(.93+Math.random()*.1),p=30+Math.random()*60}let m=g+(Math.random()-.5)*7,x=y+(Math.random()-.5)*7;p--;let M=jt(m,x);if(M<-.9||M>.5||Math.abs(m)<6&&x>-12&&x<8||this.nearSpot(m,x,3.2))continue;let v=1.2+Math.random()*1.3;c.setFromAxisAngle(h.set(0,1,0),Math.random()*6.28),l.set(1,v,1),o.compose(h.set(m,M,x),c,l),a.setMatrixAt(d,o),u.setHSL(.17+Math.random()*.08,.45,.28+Math.random()*.15),a.setColorAt(d,u),d++}a.count=d,a.frustumCulled=!1,this.scene.add(a)}buildLilies(){let e=new Ei(.45,14,.35,Math.PI*2-.35);e.rotateX(-Math.PI/2);let t=140,n=new dn(e,new ys({color:"#ffffff",side:Xe}),t),s=Qt([new Vn(.12,.14,8,1,!0).rotateX(Math.PI).translate(0,.08,0),new vt(.04,6,4).translate(0,.06,0)]),r=new dn(s,new ys({color:"#ffffff",side:Xe}),40),a=new Ue,o=new ft,c=new b,l=new b,h=new ee,u=0,d=0,f=0;for(;u<t&&f<5e3;){f++;let g=Math.random()*Math.PI*2,y=.72+Math.random()*.24,p=xt.cx+Math.cos(g)*xt.rx*y,m=xt.cz+Math.sin(g)*xt.rz*y,x=jt(p,m);if(!(x>-.5||x<-2.5)&&!(Math.abs(p)<5&&m>-16)&&!this.nearSpot(p,m,4))for(let M=0;M<4&&u<t;M++){let v=p+(Math.random()-.5)*3,A=m+(Math.random()-.5)*3,S=.6+Math.random()*.8;o.setFromAxisAngle(l.set(0,1,0),Math.random()*6.28),a.compose(l.set(v,.03,A),o,c.set(S,1,S)),n.setMatrixAt(u,a),h.setHSL(.28+Math.random()*.05,.55,.22+Math.random()*.1),n.setColorAt(u++,h),d<40&&Math.random()<.25&&(a.compose(l.set(v+.1,.03,A),o,c.set(1,1,1)),r.setMatrixAt(d,a),h.set(Math.random()<.5?"#f7c6d6":"#fbfbf4"),r.setColorAt(d++,h))}}n.count=u,r.count=d,this.lilies=n,this.scene.add(n,r)}buildPier(){let e=G0(),t=new Ee,n=.62,s=[];for(let y=6;y>-8.2;y-=.32){let p=new $e(2.6+(Math.random()-.5)*.06,.07,.28);p.translate((Math.random()-.5)*.04,n+(Math.random()-.5)*.015,y),p.rotateY((Math.random()-.5)*.008),s.push(p)}let r=Qt(s),a=this.loc.pier;if(a==="concrete"){this.buildBreakwater();return}let o=new me({map:e,color:a==="snowwood"?"#e4e8ec":"#b89270",roughness:.9});t.add(new U(r,o));let c=[];for(let y=6;y>=-8.2;y-=3.5)for(let p of[-1.25,1.25]){let m=new ze(.11,.12,4.2,8);m.translate(p,n-2.15,y),c.push(m)}let l=[];for(let y of[-1.15,1.15]){let p=new $e(.12,.16,14.4);p.translate(y,n-.1,-1.1),l.push(p)}let h=new me({map:e,color:"#6e563e",roughness:.95});t.add(new U(Qt(c),h)),t.add(new U(Qt(l),h));let u=new U(new $e(.5,.26,.3),new me({color:"#2f6e3a",roughness:.5}));u.position.set(-.8,n+.16,-6.2),u.rotation.y=.3,t.add(u);let d=new U(new ze(.18,.15,.32,16,1,!0),new me({color:"#c0c4c8",roughness:.35,metalness:.6,side:Xe}));d.position.set(.85,n+.19,-5.6),t.add(d);let f=new U(new ze(.04,.05,1.6,6),h);f.position.set(-1.25,n+.8+.45,-4.5),t.add(f),this.lanternMat=new me({color:"#ffd28a",emissive:"#ffb050",emissiveIntensity:0});let g=new U(new vt(.1,12,8),this.lanternMat);g.position.set(-1.25,n+2.1,-4.5),t.add(g),this.lantern=new gi("#ffb862",0,14,1.6),this.lantern.position.copy(g.position),t.add(this.lantern),this.scene.add(t)}buildRocks(){let e=new Mc(1,0),t=260,n=new dn(e,new me({color:"#ffffff",roughness:.95,flatShading:!0}),t),s=new Ue,r=new ft,a=new b,o=new b,c=new ee,l=0,h=0,u=new ee(this.loc.palette.rock);for(;l<t&&h<2e4;){h++;let d=qi.x+(Math.random()-.5)*260,f=qi.z-Math.random()*230+20,g=jt(d,f);if(g<-1.6||g>9||this.nearSpot(d,f,9)||Math.abs(d)<6&&f>-14&&f<12)continue;let y=.5+Math.pow(Math.random(),2)*3.2;r.setFromEuler(new Lt(Math.random()*3,Math.random()*3,Math.random()*3));let p=y*(.6+Math.random()*.5);s.compose(o.set(d,g+y*.2,f),r,a.set(y,p,y)),n.setMatrixAt(l,s),y*.2+p*.8>.45&&this.addCollider(d,f,y*1.02),c.copy(u).multiplyScalar(.75+Math.random()*.5),this.loc.trees.snowy&&Math.random()<.5&&c.set("#e8eef4"),n.setColorAt(l++,c)}n.count=l,n.frustumCulled=!1,this.scene.add(n)}buildWaterfall(){let e=xt.cz-xt.rz,t=19,n=new qt(9,t+1,1,1),s={uTime:{value:0}},r=new Ht({uniforms:s,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec2 vUv;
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
        }`}),a=new U(n,r);a.position.set(0,t/2-.3,e-1.5),a.renderOrder=6,this.scene.add(a);let o=Hc(),c=[];for(let l=0;l<10;l++){let h=new dc(new Ba({map:o,color:"#ffffff",transparent:!0,depthWrite:!1,opacity:.5}));h.position.set((Math.random()-.5)*8,.6,e+.5+Math.random()*2),h.userData.phase=Math.random()*6.28,c.push(h),this.scene.add(h)}this.animated.push((l,h)=>{s.uTime.value=h;for(let u of c){let d=(h*.8+u.userData.phase)%1,f=2+d*4;u.scale.set(f,f*.6,1),u.position.y=.4+d*1.5,u.material.opacity=(1-d)*.55}})}buildBreakwater(){let t=new me({color:"#a8a8a2",roughness:.95}),n=new U(new $e(3.4,5,24),t);n.position.set(0,.62-2.5,2),this.scene.add(n);let s=new U(new $e(.3,.5,24),new me({color:"#c4c4be",roughness:.9}));s.position.set(-1.55,.62+.25,2),this.scene.add(s);let r=new me({color:"#2a2a2a",roughness:.6,metalness:.3});for(let c of[-8.6,-3]){let l=new U(new ze(.14,.18,.4,12),r);l.position.set(1.3,.62+.2,c),this.scene.add(l)}let a=new U(new $e(.55,.36,.34),new me({color:"#2a6ab0",roughness:.4}));a.position.set(-.8,.62+.18,-6),a.rotation.y=.3,this.scene.add(a);let o=new U(new $e(.57,.06,.36),new me({color:"#f0f0f0",roughness:.4}));o.position.set(-.8,.62+.39,-6),o.rotation.y=.3,this.scene.add(o)}buildTetrapods(){let t=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].map(d=>{let f=new b(...d).normalize(),g=new ze(.22,.42,1.3,8);return g.translate(0,.65,0),g.applyQuaternion(new ft().setFromUnitVectors(new b(0,1,0),f)),g}),n=Qt(t),s=90,r=new dn(n,new me({color:"#ffffff",roughness:.95}),s),a=new Ue,o=new ft,c=new b,l=new b,h=new ee,u=0;for(let d of[-1,1])for(let f=0;f<s/2;f++){let g=12-Math.random()*22,y=d*(2.1+Math.random()*3.2),p=-1.6+Math.random()*1.6-Math.abs(y)*.15;o.setFromEuler(new Lt(Math.random()*6,Math.random()*6,Math.random()*6));let m=.9+Math.random()*.4;a.compose(l.set(y,p,g),o,c.set(m,m,m)),r.setMatrixAt(u,a),h.setHSL(.1,.05,.55+Math.random()*.15),r.setColorAt(u++,h)}r.count=u,this.scene.add(r)}buildLighthouse(){let e=new Ee,t=new me({color:"#f2f2ee",roughness:.6}),n=new me({color:"#c8281e",roughness:.6}),s=new U(new ze(4,5,4,10),new me({color:"#7a7670",roughness:1,flatShading:!0}));s.position.y=0,e.add(s);for(let l=0;l<4;l++){let h=new U(new ze(1.35-(l+1)*.1,1.35-l*.1,3,16),l%2?n:t);h.position.y=3.5+l*3,e.add(h)}this.beaconMat=new me({color:"#fff2b0",emissive:"#ffd36a",emissiveIntensity:1});let r=new U(new ze(.8,.8,1.2,12),this.beaconMat);r.position.y=15.6,e.add(r);let a=new U(new Vn(1.1,1.2,12),n);a.position.y=16.8,e.add(a),this.beamMat=new Jt({color:"#fff4c0",transparent:!0,opacity:0,blending:yn,depthWrite:!1,side:Xe,fog:!1});let o=new Vn(6,70,16,1,!0);o.translate(0,-35,0),o.rotateZ(Math.PI/2);let c=new U(o,this.beamMat);c.position.y=15.6,e.add(c),e.position.set(-42,0,-70),this.scene.add(e),this.animated.push(l=>{c.rotation.y+=l*.8})}buildBirds(){let e=new Be;e.setAttribute("position",new Te([0,0,-.12,0,0,.12,.9,0,.05],3)),e.computeVertexNormals();let t=new Jt({color:"#f4f4f4",side:Xe}),n=[];for(let s=0;s<7;s++){let r=new Ee,a=new U(e,t),o=new U(e,t);o.scale.x=-1;let c=new U(new wi(.08,.35,3,6),t);c.rotation.z=Math.PI/2,c.rotation.y=Math.PI/2,r.add(a,o,c),r.userData={l:a,r:o,a:Math.random()*6.28,rad:15+Math.random()*25,cx:(Math.random()-.5)*50,cz:-30-Math.random()*40,y:9+Math.random()*10,sp:.2+Math.random()*.2,ph:Math.random()*6},r.scale.setScalar(1.4),n.push(r),this.scene.add(r)}this.animated.push((s,r)=>{for(let a of n){let o=a.userData;o.a+=o.sp*s,a.position.set(o.cx+Math.cos(o.a)*o.rad,o.y+Math.sin(r+o.ph)*.8,o.cz+Math.sin(o.a)*o.rad),a.rotation.y=-o.a;let c=Math.sin(r*7+o.ph)*.55;o.l.rotation.z=c,o.r.rotation.z=-c}})}buildIce(){let e=new ze(1,1,.25,7),t=70,n=new dn(e,new me({color:"#ffffff",roughness:.35,metalness:.05}),t),s=new Ue,r=new ft,a=new b,o=new b,c=new ee,l=0,h=0;for(;l<t&&h<5e3;){h++;let u=(Math.random()-.5)*120,d=-10-Math.random()*100;jt(u,d)>-.6||Math.abs(u)<10&&d>-45||this.nearSpot(u,d,6)||(r.setFromAxisAngle(o.set(0,1,0),Math.random()*6.28),s.compose(o.set(u,.04,d),r,a.set(1+Math.random()*3.5,1,.8+Math.random()*2.5)),n.setMatrixAt(l,s),c.setHSL(.54,.35,.85+Math.random()*.12),n.setColorAt(l++,c))}n.count=l,this.scene.add(n)}buildSnow(){let t=new Float32Array(4200),n={x:60,y:30,z:70};for(let o=0;o<1400;o++)t[o*3]=(Math.random()-.5)*n.x,t[o*3+1]=Math.random()*n.y,t[o*3+2]=-Math.random()*n.z+5;let s=new Be;s.setAttribute("position",new rt(t,3));let r=new Zn({color:"#ffffff",size:.12,map:Hc(),transparent:!0,depthWrite:!1,opacity:.9}),a=new On(s,r);a.frustumCulled=!1,this.scene.add(a),this.animated.push((o,c)=>{for(let l=0;l<1400;l++)t[l*3+1]-=o*(.8+l%7*.12),t[l*3]+=Math.sin(c*.7+l)*o*.3,t[l*3+1]<-.2&&(t[l*3+1]=n.y);s.attributes.position.needsUpdate=!0})}buildClouds(){var s;let e=kc("cloudNoise",()=>{let r=new Bt(Xi(256,71,6,4));return r.wrapS=r.wrapT=ui,r}),t=(s={lake:.47,valley:.44,sea:.5,glacier:.46}[this.loc.id])!=null?s:.47;this.cloudU={uNoise:{value:e},uTime:{value:0},uCov:{value:t},uCov0:t,uOff:{value:new re(Math.random()*10,Math.random()*10)},uSunDir:{value:new b(0,1,0)},uSunCol:{value:new ee},uHor:{value:new ee},uTop:{value:new ee},uNight:{value:0}};let n=new Ht({uniforms:this.cloudU,side:Zt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vW;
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
        }`});this.cloudDome=new U(new vt(800,48,24,0,Math.PI*2,0,Math.PI*.5),n),this.cloudDome.renderOrder=-8,this.cloudDome.frustumCulled=!1,this.scene.add(this.cloudDome)}setHour(e){this.hour=(e%24+24)%24;let t=this.hour;if(this.night=Math.min(1,Math.max(0,1-Ms(4.8,6.2,t)+Ms(19.2,20.8,t))),xs(t,"top",this.skyTop),xs(t,"hor",this.skyHor),xs(t,"sun",this.sunColor),xs(t,"fog",this.fogColor),this.loc.skyTint){let d=new ee(this.loc.skyTint).multiplyScalar(Math.max(.15,1-this.night*.85));this.skyHor.lerp(d,.35),this.fogColor.lerp(d,.35)}let n=xs(t,"si"),s=xs(t,"amb"),r=(t-6)/12*Math.PI;this.sunDir.set(Math.cos(r)*.75,Math.sin(r),-.62).normalize();let a=(t-18)/12*Math.PI,o=new b(Math.cos(a)*.6,Math.max(Math.sin(a),.15),-.75).normalize(),c=1-Ms(4.8,6.2,t)+Ms(19.2,20.8,t);this.night=Math.min(1,Math.max(0,c));let l=this.sunDir.y>.02?this.sunDir:o;this.lightDir=l.clone(),this.sun.position.copy(this.sun.target.position).addScaledVector(l,160),this.physSkyMat.uniforms.sunPosition.value.copy(this.sunDir),this.skyGain.value=.42*(1-this.night*.6),this.realScene.environmentIntensity=.3+(1-this.night)*1.1,this.causticU.uSunI.value=Math.max(0,this.sunDir.y)*(1-this.night),Dc.value.copy(this.waterUniforms?this.waterUniforms.uShallow.value:this.fogColor),this.sun.color.copy(this.sunColor),this.sun.intensity=n,this.hemi.intensity=s*(this.Q.refl>=.5?.5:.95),this.hemi.color.copy(this.skyTop).lerp(new ee("#ffffff"),.45),this.hemi.groundColor.set(this.night>.5?"#141822":"#5a4c38"),this.realScene.fog.color.copy(this.fogColor),this.skyUniforms.uTop.value.copy(this.skyTop),this.skyUniforms.uHor.value.copy(this.skyHor),this.skyUniforms.uSunDir.value.copy(this.sunDir),this.skyUniforms.uSunColor.value.copy(this.sunColor),this.skyUniforms.uMoonDir.value.copy(o),this.skyUniforms.uNight.value=this.night,this.starMat.opacity=this.night*.9;let h=this.waterUniforms;if(h.uSunDir.value.copy(l),h.uSunColor.value.copy(this.sunColor).multiplyScalar(this.sunDir.y>.02?1:.35),h.uTop.value.copy(this.skyTop),h.uHor.value.copy(this.skyHor),xs(t,"deep",h.uDeep.value),xs(t,"shal",h.uShallow.value),this.loc.waterTint){let d=Math.min(1,Math.max(.12,n/2.8));h.uDeep.value.lerp(this.tmpColor.set(this.loc.waterTint.deep).multiplyScalar(d),.6),h.uShallow.value.lerp(this.tmpColor.set(this.loc.waterTint.shal).multiplyScalar(d),.6)}h.uFogColor.value.copy(this.fogColor),h.uDay.value=Math.min(1,n/2.2),Dc.value.copy(h.uDeep.value).lerp(h.uShallow.value,.5);let u=this.cloudU;u.uSunDir.value.copy(this.sunDir.y>-.05?this.sunDir:o),u.uSunCol.value.copy(this.sunColor),u.uHor.value.copy(this.skyHor),u.uTop.value.copy(this.skyTop),u.uNight.value=this.night,this.lantern&&(this.lantern.intensity=this.night*3.2,this.lanternMat.emissiveIntensity=this.night*2.5),this.beaconMat&&(this.beaconMat.emissiveIntensity=.3+this.night*3,this.beamMat.opacity=this.night*.22)}update(e,t){this.time+=e,this.waterUniforms.uTime.value=this.time,this.waterUniforms.uCalm.value=this.calm,this.reedUniforms.uTime.value=this.time,this.causticU.uTime.value=this.time,t&&this.setHour(this.hour+t);for(let n of this.animated)n(e,this.time);this.cloudU.uTime.value=this.time,this.cloudU.uCov.value=this.cloudU.uCov0+Math.sin(this.time*.004+this.cloudU.uOff.value.x)*.07}waterHeight(e,t){return Ys(e,t,this.time,this.calm)}};var ea=[{id:"lake",name:"\uACE0\uC694\uD55C \uD638\uC218",icon:"\u{1F3DE}\uFE0F",price:0,water:"fresh",desc:"\uC5F0\uC78E\uACFC \uAC08\uB300\uAC00 \uC6B0\uAC70\uC9C4 \uD3C9\uD654\uB85C\uC6B4 \uD638\uC218. \uBD95\uC5B4\xB7\uC789\uC5B4\uBD80\uD130 \uC804\uC124\uC758 \uD669\uAE08 \uBE44\uB2E8\uC789\uC5B4\uAE4C\uC9C0.",card:"linear-gradient(160deg,#2f6f4a,#1c4a6a 60%,#0e2a3a)",basin:{cx:0,cz:-52,rx:72,rz:52,depth:6.8,shoreRise:16,mtn:70,mtnStart:.45,noise:.16},palette:{deep:"#22301e",mud:"#3d3a26",sand:"#b9a57a",grass:"#4f7a32",grass2:"#7a8c3a",rock:"#77726a",snow:"#eef2f6",snowLine:38},trees:{count:900,pine:.62,autumn:.12,snowy:!1},reeds:!0,lilies:!0,pier:"wood",waterTint:null,calm:1,fog:[60,760],spots:[{id:"pier",kind:"pier",name:"\uB098\uBB34 \uC794\uAD50",icon:"\u{1FAB5}",desc:"\uD638\uC218 \uB0A8\uCABD\uC758 \uB09A\uC2DC \uC794\uAD50. \uC774\uAC83\uC800\uAC83 \uACE0\uB974\uAC8C \uB09A\uC778\uB2E4."},{id:"reeds",kind:"shore",name:"\uAC08\uB300 \uBB3C\uAC00",icon:"\u{1F33E}",ang:Math.PI/2+1.05,desc:"\uAC08\uB300\uC640 \uC5F0\uC78E \uC0AC\uC774\uC758 \uC595\uC740 \uBB3C\uAC00. \uD53C\uB77C\uBBF8\xB7\uBD95\uC5B4 \uAC19\uC740 \uC595\uC740 \uBB3C \uC5B4\uC885\uC774 \uC798 \uBB38\uB2E4.",bonus:{zoneShift:-1}},{id:"rock",kind:"rock",name:"\uB3D9\uCABD \uBC14\uC704 \uACF6",icon:"\u{1FAA8}",ang:.3,desc:"\uD638\uC218\uB85C \uD280\uC5B4\uB098\uC628 \uBC14\uC704 \uB05D. \uBC1C\uBC11\uBD80\uD130 \uAE4A\uC5B4\uC11C \uBC30\uC2A4\xB7\uBA54\uAE30\uAC00 \uC228\uC5B4 \uC788\uB2E4.",bonus:{zoneShift:1,rare:1.15}},{id:"boat",kind:"boat",name:"\uD638\uC218 \uD55C\uAC00\uC6B4\uB370 \uBCF4\uD2B8",icon:"\u{1F6A3}",ang:Math.PI/2,e:.32,price:150,desc:"\uB178\uB97C \uC800\uC5B4 \uD638\uC218 \uC911\uC2EC\uC73C\uB85C. \uAE4A\uC740 \uACF3\uC758 \uD070 \uBB3C\uACE0\uAE30\uB97C \uB178\uB9B0\uB2E4.",bonus:{zoneShift:1,size:1.35,rare:1.25}}],extras:[]},{id:"valley",name:"\uC548\uAC1C \uACC4\uACE1",icon:"\u{1F3D4}\uFE0F",price:200,water:"fresh",desc:"\uD3ED\uD3EC\uAC00 \uC3DF\uC544\uC9C0\uB294 \uAE4A\uC740 \uD611\uACE1\uC758 \uC5D0\uBA54\uB784\uB4DC\uBE5B \uC18C(\u6CBC). \uC0B0\uCC9C\uC5B4\uC640 \uADC0\uD55C \uC5F4\uBAA9\uC5B4\uAC00 \uC0B0\uB2E4.",card:"linear-gradient(160deg,#4a6a5a,#1f6a62 55%,#0c2a2a)",basin:{cx:0,cz:-72,rx:30,rz:70,depth:5.5,shoreRise:30,mtn:120,mtnStart:.22,noise:.1,cliff:!0},palette:{deep:"#18281e",mud:"#3a3a30",sand:"#8a8478",grass:"#3f6a2c",grass2:"#56702e",rock:"#6a6862",snow:"#eef2f6",snowLine:60},trees:{count:1100,pine:.85,autumn:.05,snowy:!1},reeds:!1,lilies:!1,pier:"wood",waterTint:{deep:"#0b3a36",shal:"#2f8a76"},calm:.55,fog:[40,560],spots:[{id:"pier",kind:"pier",name:"\uACC4\uACE1 \uC785\uAD6C \uC794\uAD50",icon:"\u{1FAB5}",desc:"\uACC4\uACE1 \uB0A8\uCABD \uB05D\uC758 \uC791\uC740 \uC794\uAD50."},{id:"rock",kind:"rock",name:"\uC808\uBCBD \uC544\uB798 \uB108\uB7ED\uBC14\uC704",icon:"\u{1FAA8}",ang:.15,desc:"\uD611\uACE1 \uBCBD \uC544\uB798 \uD3C9\uD3C9\uD55C \uBC14\uC704. \uB9DE\uC740\uD3B8 \uBB3C\uC0B4 \uC18D\uC5D0 \uC0B0\uCC9C\uC5B4\uAC00 \uB178\uB2CC\uB2E4.",bonus:{zoneShift:1,rare:1.1}},{id:"falls",kind:"rock",name:"\uD3ED\uD3EC \uC18C(\u6CBC)",icon:"\u{1F4A6}",ang:Math.PI+.75,turn:-.35,desc:"\uD3ED\uD3EC\uAC00 \uB5A8\uC5B4\uC9C0\uB294 \uAE4A\uC740 \uC18C. \uADC0\uD55C \uC5F4\uBAA9\uC5B4\uAC00 \uC228\uC5B4 \uC788\uB2E4.",bonus:{zoneShift:1,rare:1.35,size:1.15}}],extras:["rocks","waterfall"]},{id:"sea",name:"\uD478\uB978 \uBC14\uB2E4 \uBC29\uD30C\uC81C",icon:"\u{1F30A}",price:600,water:"sea",desc:"\uC218\uD3C9\uC120\uC774 \uD3BC\uCCD0\uC9C4 \uBC29\uD30C\uC81C. \uACE0\uB4F1\uC5B4\xB7\uC6B0\uB7ED\uBD80\uD130 \uBC14\uB2E4\uC758 \uD0C4\uD658 \uCC38\uB2E4\uB791\uC5B4\uAE4C\uC9C0 \uB178\uB9B4 \uC218 \uC788\uB2E4.",card:"linear-gradient(160deg,#4aa0d0,#1a5a9a 55%,#0a2448)",basin:{cx:0,cz:-520,rx:520,rz:520,depth:14,shoreRise:90,mtn:400,mtnStart:.12,noise:.006},palette:{deep:"#1e2a2a",mud:"#5a5440",sand:"#d2c29a",grass:"#5a7a38",grass2:"#7a8a40",rock:"#7a7670",snow:"#eef2f6",snowLine:60},trees:{count:260,pine:.75,autumn:0,snowy:!1},reeds:!1,lilies:!1,pier:"concrete",waterTint:{deep:"#0a3a6e",shal:"#1d7aa0"},calm:1.7,fog:[140,950],waterSize:1500,spots:[{id:"pier",kind:"pier",name:"\uBC29\uD30C\uC81C \uB05D",icon:"\u{1F9F1}",desc:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC\uAC00 \uC313\uC778 \uBC29\uD30C\uC81C \uB05D."},{id:"rock",kind:"rock",name:"\uAC2F\uBC14\uC704",icon:"\u{1FAA8}",ang:Math.PI/2+.14,desc:"\uD30C\uB3C4\uAC00 \uBD80\uC11C\uC9C0\uB294 \uAC2F\uBC14\uC704. \uC6B0\uB7ED\xB7\uAC10\uC131\uB3D4 \uAC19\uC740 \uBC14\uC704 \uC5B4\uC885\uC774 \uC798 \uB09A\uC778\uB2E4.",bonus:{rare:1.2}},{id:"boat",kind:"boat",name:"\uBA3C\uBC14\uB2E4 \uB09A\uC2EF\uBC30",icon:"\u{1F6A4}",ang:Math.PI/2,e:.88,price:400,desc:"\uBC30\uB97C \uD0C0\uACE0 \uBA3C\uBC14\uB2E4\uB85C. \uCC38\uB3D4\xB7\uB2E4\uB791\uC5B4 \uAC19\uC740 \uB300\uBB3C\uC744 \uB178\uB9B0\uB2E4.",bonus:{zoneShift:1,size:1.4,rare:1.35}}],extras:["tetrapods","lighthouse","birds"]},{id:"glacier",name:"\uC124\uC0B0 \uBE59\uD558\uD638",icon:"\u2744\uFE0F",price:1500,water:"fresh",desc:"\uB208 \uB36E\uC778 \uBD09\uC6B0\uB9AC\uC5D0 \uB458\uB7EC\uC2F8\uC778 \uC5BC\uC74C \uD638\uC218. \uBE59\uC5B4\uC640 \uACE4\uB4E4\uB9E4\uAE30, \uADF8\uB9AC\uACE0 \uACE0\uB300\uC758 \uCCA0\uAC11\uC0C1\uC5B4\uAC00 \uC7A0\uB4E4\uC5B4 \uC788\uB2E4.",card:"linear-gradient(160deg,#c8dcec,#4a8aa8 55%,#12304a)",basin:{cx:0,cz:-50,rx:62,rz:48,depth:7.5,shoreRise:20,mtn:110,mtnStart:.3,noise:.14},palette:{deep:"#1a2a30",mud:"#3a4a50",sand:"#a4aeb4",grass:"#e6edf3",grass2:"#c9d6e0",rock:"#6d7880",snow:"#f4f8fb",snowLine:6},trees:{count:650,pine:1,autumn:0,snowy:!0},reeds:!1,lilies:!1,pier:"snowwood",waterTint:{deep:"#0a3550",shal:"#3a90a8"},calm:.45,fog:[60,700],skyTint:"#d0e0f0",spots:[{id:"pier",kind:"pier",name:"\uB208 \uB36E\uC778 \uC794\uAD50",icon:"\u{1FAB5}",desc:"\uD638\uC22B\uAC00\uC758 \uB208 \uB36E\uC778 \uC794\uAD50."},{id:"ice",kind:"ice",name:"\uC5BC\uC74C \uC704",icon:"\u{1F9CA}",ang:Math.PI/2-.9,e:.74,price:200,desc:"\uD638\uC218\uC5D0 \uB72C \uB450\uAEBC\uC6B4 \uC5BC\uC74C\uD310 \uC704. \uBE59\uC5B4 \uB5BC\uAC00 \uBAB0\uB824\uB4E0\uB2E4.",bonus:{rare:1.15,zoneShift:1}},{id:"rock",kind:"rock",name:"\uC11C\uCABD \uBE59\uD1F4\uC11D",icon:"\u{1FAA8}",ang:Math.PI+.2,desc:"\uBE59\uD558\uAC00 \uB0A8\uAE34 \uBC14\uC704 \uB354\uBBF8. \uCC28\uAC00\uC6B4 \uAE4A\uC740 \uBB3C\uC758 \uACE4\uB4E4\uB9E4\uAE30\uB97C \uB178\uB9B0\uB2E4.",bonus:{zoneShift:1,size:1.2}}],extras:["ice","snow","rocks"]}];function Wn(i){return ea.find(e=>e.id===i)||ea[0]}var Nc=[{id:"str",name:"\uD798",icon:"\u{1F4AA}",desc:"\uB09A\uC2EF\uB300 \uD798\xB7\uB9B4 \uAC10\uB294 \uC18D\uB3C4 +3% / \uD3EC\uC778\uD2B8",short:i=>`\uB09A\uC2EF\uB300 \uD798\xB7\uB9B4 \uC18D\uB3C4 +${i*3}%`},{id:"dex",name:"\uC190\uAE30\uC220",icon:"\u{1F3AF}",desc:"\uC904\uC774 \uBC84\uD2F0\uB294 \uC7A5\uB825 +2.5% / \uD3EC\uC778\uD2B8",short:i=>`\uC904 \uB0B4\uAD6C +${(i*2.5).toFixed(1)}%`},{id:"luk",name:"\uD589\uC6B4",icon:"\u{1F340}",desc:"\uD76C\uADC0 \uC774\uC0C1 \uC5B4\uC885 \uD655\uB960 +5%, \uD070 \uAC1C\uCCB4 \uD655\uB960\u2191 / \uD3EC\uC778\uD2B8",short:i=>`\uD76C\uADC0 \uC5B4\uC885 +${i*5}% \xB7 \uB300\uBB3C\u2191`},{id:"sen",name:"\uAC10\uAC01",icon:"\u{1F441}\uFE0F",desc:"\uC785\uC9C8\uC774 \uBE68\uB9AC \uC634 +3%, \uCC54\uC9C8 \uC2DC\uAC04 +4% / \uD3EC\uC778\uD2B8",short:i=>`\uC785\uC9C8 \uC18D\uB3C4 +${i*3}% \xB7 \uCC54\uC9C8 \uC5EC\uC720 +${i*4}%`}];function Zs(i){return Math.round(20*Math.pow(i,1.5))}var YM=[0,12,30,80,250,500];function Fc(i,e,t){let n=Math.max(0,Math.min(1,(e.len-i.len[0])/(i.len[1]-i.len[0]))),s=YM[i.rarity]*(.8+n*.6);return e.ancient&&(s*=2),t&&(s*=1.5),Math.max(1,Math.round(s))}function Tn(i){if(i.minLevel)return i.minLevel;switch(i.rarity){case 1:return 1;case 2:return 2+Math.round(i.power*3);case 3:return 6+Math.round(i.power*5);case 4:return 15;default:return 20}}function Qu(){return{level:1,xp:0,points:0,stats:{str:0,dex:0,luk:0,sen:0}}}function zc(i,e){let t=0;for(i.xp+=e;i.level<60&&i.xp>=Zs(i.level);)i.xp-=Zs(i.level),i.level++,i.points+=3,t++;return i.level>=60&&(i.xp=0),t}var Pn=[null,{name:"\uC77C\uBC18",color:"#d4d4d4",stars:1,weight:100},{name:"\uB9C8\uBC95",color:"#7f8fff",stars:2,weight:42},{name:"\uD76C\uADC0",color:"#ffd94a",stars:3,weight:16},{name:"\uC804\uC124",color:"#ff8a1e",stars:4,weight:5},{name:"\uACE0\uC720",color:"#c9ad78",stars:5,weight:1.4}],$t=[{id:"pale_chub",locs:["lake","valley"],name:"\uD53C\uB77C\uBBF8",en:"Pale chub",rarity:1,len:[8,16],k:.01,power:.18,speed:1.4,stamina:.5,wary:.6,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"\uB9D1\uC740 \uD558\uCC9C\uACFC \uD638\uC218 \uAC00\uC7A5\uC790\uB9AC\uC5D0 \uBB34\uB9AC\uC9C0\uC5B4 \uC0AC\uB294 \uC791\uC740 \uBB3C\uACE0\uAE30. \uBC88\uC2DD\uAE30 \uC218\uCEF7\uC740 \uD654\uB824\uD55C \uD63C\uC778\uC0C9\uC744 \uB764\uB2E4.",shape:{h:.22,w:.11,a:.75,b:.65,ped:.22,tf:.2,asym:.05,tail:"fork"},colors:{back:"#6f8a8c",side:"#c9d6d8",belly:"#f4f1ee",fin:"#d98a7a"},pattern:{type:"bars",color:"#4f7fa8",count:9,alpha:.5,tint:"#e58c8c"},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.6,.8,.1,.04,.3]]}},{id:"bluegill",locs:["lake"],name:"\uBE14\uB8E8\uAE38",en:"Bluegill",rarity:1,len:[10,24],k:.026,power:.3,speed:1,stamina:.7,wary:.3,hours:[[6,21]],zone:"near",minRod:0,price:5,desc:"\uB465\uAE00\uB113\uC801\uD55C \uBAB8\uC5D0 \uC544\uAC00\uBBF8 \uB69C\uAED1 \uB05D\uC758 \uAC80\uD478\uB978 \uBC18\uC810\uC774 \uD2B9\uC9D5. \uBA39\uC131\uC774 \uC88B\uC544 \uC27D\uAC8C \uB09A\uC778\uB2E4.",shape:{h:.5,w:.13,a:.85,b:.55,ped:.2,tf:.17,asym:0,tail:"round"},colors:{back:"#3c5a4a",side:"#7d8f6a",belly:"#e9b65a",fin:"#5d6b52"},pattern:{type:"bars",color:"#2c3b33",count:7,alpha:.45,gillSpot:"#122040"},fins:{dorsal:[[.3,.82,.16,.02,.9]],anal:[[.55,.85,.13,.02,.8]]}},{id:"crucian",locs:["lake"],name:"\uBD95\uC5B4",en:"Crucian carp",rarity:1,len:[15,42],k:.021,power:.45,speed:.9,stamina:.9,wary:.45,hours:[[4,9],[16,23]],zone:"mid",minRod:0,price:6,desc:"\uD55C\uAD6D \uBBFC\uBB3C\uB09A\uC2DC\uC758 \uB300\uD45C \uC5B4\uC885. \uD669\uAE08\uBE5B \uBE44\uB298\uC774 \uCD18\uCD18\uD558\uACE0, \uC774\uB978 \uC544\uCE68\uACFC \uD574\uC9C8\uB158\uC5D0 \uC785\uC9C8\uC774 \uC7A6\uB2E4.",shape:{h:.4,w:.15,a:.8,b:.55,ped:.24,tf:.18,asym:.08,tail:"fork"},colors:{back:"#5a5a30",side:"#b59a4a",belly:"#efe0a8",fin:"#7a6a3a"},pattern:{type:"none",scales:1},fins:{dorsal:[[.3,.7,.13,.02,.45]],anal:[[.62,.78,.1,.03,.4]]}},{id:"carp",locs:["lake"],name:"\uC789\uC5B4",en:"Common carp",rarity:2,len:[40,95],k:.016,power:1.05,speed:.9,stamina:1.4,wary:.5,hours:[[0,24]],zone:"mid",minRod:1,price:4,desc:"\uB450 \uC30D\uC758 \uC218\uC5FC\uACFC \uD07C\uC9C1\uD55C \uBE44\uB298\uC744 \uAC00\uC9C4 \uD638\uC218\uC758 \uD130\uC90F\uB300\uAC10. \uD798\uC774 \uC138\uC11C \uC624\uB798 \uBC84\uD2F4\uB2E4.",shape:{h:.3,w:.15,a:.85,b:.6,ped:.22,tf:.18,asym:.1,tail:"fork"},colors:{back:"#4a4228",side:"#a8863e",belly:"#e8d39a",fin:"#8a5a2e"},pattern:{type:"none",scales:1.4},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.06}},{id:"bass",locs:["lake"],name:"\uBC30\uC2A4",en:"Largemouth bass",rarity:2,len:[25,62],k:.015,power:.85,speed:1.3,stamina:1,wary:.25,hours:[[5,11],[15,21]],zone:"near",minRod:0,price:6,jump:.5,desc:"\uD070 \uC785\uC73C\uB85C \uBB34\uC5C7\uC774\uB4E0 \uC0BC\uD0A4\uB294 \uD3EC\uC2DD\uC790. \uAC78\uB9AC\uBA74 \uC218\uBA74 \uC704\uB85C \uD280\uC5B4\uC624\uB974\uBA70 \uBC14\uB298\uC744 \uD138\uC5B4\uB0B4\uB824 \uD55C\uB2E4.",shape:{h:.27,w:.14,a:.8,b:.6,ped:.24,tf:.17,asym:.05,tail:"round"},colors:{back:"#344a24",side:"#7d9150",belly:"#eef0d8",fin:"#5f6e3a"},pattern:{type:"stripe",color:"#22301a",alpha:.75},fins:{dorsal:[[.3,.5,.13,.02,.4],[.52,.75,.12,.01,.6]],anal:[[.62,.8,.1,.02,.6]]},bigMouth:!0},{id:"masu",locs:["valley","glacier"],name:"\uC0B0\uCC9C\uC5B4",en:"Cherry salmon",rarity:2,len:[20,38],k:.011,power:.55,speed:1.6,stamina:.8,wary:.7,hours:[[4,10],[16,20]],zone:"far",minRod:0,price:14,desc:"\uCC28\uAC00\uC6B4 \uACC4\uACE1\uBB3C\uC5D0 \uC0AC\uB294 \uC1A1\uC5B4\uB958. \uC606\uAD6C\uB9AC\uC758 \uD0C0\uC6D0\uD615 \uD30C \uB9C8\uD06C(parr mark)\uAC00 \uC544\uB984\uB2F5\uB2E4.",shape:{h:.22,w:.12,a:.8,b:.6,ped:.2,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a5a52",side:"#b9c3b4",belly:"#f3f0ea",fin:"#8c9488"},pattern:{type:"parr",color:"#3a4a5a",alpha:.6,spots:"#2b2b2b"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"trout",locs:["valley","glacier"],name:"\uBB34\uC9C0\uAC1C\uC1A1\uC5B4",en:"Rainbow trout",rarity:2,len:[30,72],k:.012,power:.9,speed:1.7,stamina:1,wary:.5,hours:[[4,12],[15,20]],zone:"far",minRod:1,price:9,jump:.35,desc:"\uC606\uAD6C\uB9AC\uC5D0 \uBD84\uD64D\uBE5B \uBB34\uC9C0\uAC1C \uB760\uC640 \uAC80\uC740 \uC810\uC774 \uD769\uBFCC\uB824\uC838 \uC788\uB2E4. \uBE60\uB974\uACE0 \uB0A0\uB835\uD55C \uD30C\uC774\uD130.",shape:{h:.23,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#3e5640",side:"#c0c6b0",belly:"#f2efe8",fin:"#8a8f78"},pattern:{type:"spots",color:"#1e1e1e",band:"#e0708a",density:1},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"mandarin",locs:["lake","valley"],name:"\uC3D8\uAC00\uB9AC",en:"Mandarin fish",rarity:3,len:[20,52],k:.016,power:.95,speed:1.2,stamina:1.1,wary:.85,hours:[[18,24],[0,6]],zone:"mid",minRod:1,price:30,desc:"\uD45C\uBC94\uCC98\uB7FC \uC5BC\uB8E9\uC9C4 \uBB34\uB2AC\uB97C \uAC00\uC9C4 '\uBBFC\uBB3C\uC758 \uC81C\uC655'. \uACBD\uACC4\uC2EC\uC774 \uAC15\uD574 \uCC54\uC9C8 \uD0C0\uC774\uBC0D\uC774 \uB9E4\uC6B0 \uC9E7\uB2E4.",shape:{h:.3,w:.14,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#6a5a28",side:"#cdb062",belly:"#f2e6bc",fin:"#a08a40"},pattern:{type:"leopard",color:"#2a2212",alpha:.85},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0},{id:"catfish",locs:["lake"],name:"\uBA54\uAE30",en:"Far Eastern catfish",rarity:3,len:[40,105],k:.008,power:1.25,speed:.8,stamina:1.6,wary:.2,hours:[[19,24],[0,5]],zone:"mid",minRod:1,price:10,desc:"\uB113\uC801\uD55C \uBA38\uB9AC\uC640 \uAE34 \uC218\uC5FC\uC744 \uAC00\uC9C4 \uC57C\uD589\uC131 \uD3EC\uC2DD\uC790. \uBB35\uC9C1\uD558\uAC8C \uBC14\uB2E5\uC73C\uB85C \uD30C\uACE0\uB4E0\uB2E4.",shape:{h:.17,w:.17,a:.55,b:.5,ped:.15,tf:.12,asym:-.25,tail:"round",flatHead:!0},colors:{back:"#2e3028",side:"#5b5c4c",belly:"#d8d4c4",fin:"#3a3a32"},pattern:{type:"mottle",color:"#1f2018",alpha:.5,scales:0},fins:{dorsal:[[.25,.3,.06,.01,.5]],anal:[[.4,.98,.06,0,1]]},barbels:{n:4,len:.28},swimEel:.35},{id:"snakehead",locs:["lake"],name:"\uAC00\uBB3C\uCE58",en:"Snakehead",rarity:3,len:[50,95],k:.01,power:1.35,speed:1.2,stamina:1.4,wary:.4,hours:[[0,24]],zone:"near",minRod:2,price:12,jump:.2,desc:"\uBC40\uCC98\uB7FC \uAE34 \uBAB8\uACFC \uC5BC\uB8E9\uBB34\uB2AC\uB97C \uAC00\uC9C4 \uACF5\uACA9\uC801\uC778 \uD3EC\uC2DD\uC790. \uC5C4\uCCAD\uB09C \uC21C\uAC04 \uD798\uC744 \uB0B8\uB2E4.",shape:{h:.17,w:.13,a:.6,b:.45,ped:.3,tf:.12,asym:0,tail:"round"},colors:{back:"#2c3326",side:"#7c7e60",belly:"#dcd8c0",fin:"#45483a"},pattern:{type:"blotch",color:"#181a12",alpha:.8},fins:{dorsal:[[.28,.98,.07,0,1]],anal:[[.5,.98,.06,0,1]]},swimEel:.4},{id:"eel",locs:["lake","valley"],name:"\uBC40\uC7A5\uC5B4",en:"Japanese eel",rarity:3,len:[50,105],k:.0035,power:.9,speed:1.1,stamina:1.3,wary:.5,hours:[[20,24],[0,4]],zone:"far",minRod:1,price:40,desc:"\uAE4A\uC740 \uBC14\uB2E4\uC5D0\uC11C \uD0DC\uC5B4\uB098 \uAC15\uC744 \uAC70\uC2AC\uB7EC \uC624\uB974\uB294 \uC2E0\uBE44\uD55C \uBB3C\uACE0\uAE30. \uAFC8\uD2C0\uB300\uBA70 \uC904\uC744 \uAC10\uB294\uB2E4.",shape:{h:.075,w:.07,a:.45,b:.25,ped:.35,tf:0,asym:0,tail:"none"},colors:{back:"#232a20",side:"#4b5534",belly:"#e8e2c0",fin:"#3e4a30"},pattern:{type:"none",scales:0},fins:{dorsal:[[.35,1,.035,0,1]],anal:[[.48,1,.03,0,1]]},swimEel:1},{id:"salmon",locs:["sea"],aspect:"\uADC0\uD5A5\uC758 \uBCF8\uB2A5: \uD0DC\uC5B4\uB09C \uAC15\uC758 \uB0C4\uC0C8\uB97C \uAE30\uC5B5\uD574 \uC218\uCC9C km\uB97C \uD5E4\uC5C4\uCCD0 \uB3CC\uC544\uC628\uB2E4.",name:"\uC5F0\uC5B4",en:"Chum salmon",rarity:4,len:[60,100],k:.011,power:1.6,speed:1.8,stamina:1.5,wary:.5,hours:[[4,10],[16,19]],zone:"far",minRod:2,price:16,jump:.3,desc:"\uACE0\uD5A5\uC758 \uAC15\uC73C\uB85C \uB3CC\uC544\uC628 \uC740\uBE5B \uC5EC\uD589\uC790. \uD3ED\uBC1C\uC801\uC778 \uC9C8\uC8FC\uB85C \uC904\uC744 \uD480\uC5B4\uB0B8\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"fork"},colors:{back:"#334a5a",side:"#b7c2c8",belly:"#f6f6f4",fin:"#5c6c74"},pattern:{type:"bars",color:"#7a4a5a",count:6,alpha:.3,wavy:!0},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"sturgeon",locs:["glacier"],aspect:"\uACE0\uB300\uC758 \uAC11\uC8FC: 1\uC5B5 \uB144 \uB3D9\uC548 \uBCC0\uD558\uC9C0 \uC54A\uC740 \uBF08\uD310\uC774 \uBAA8\uB4E0 \uBC14\uB298\uC744 \uD295\uACA8\uB0B8\uB2E4.",name:"\uCCA0\uAC11\uC0C1\uC5B4",en:"Sturgeon",rarity:5,len:[100,240],k:.0065,power:2.6,speed:.9,stamina:2.4,wary:.35,hours:[[0,24]],zone:"far",minRod:3,price:20,desc:"\uACF5\uB8E1 \uC2DC\uB300\uBD80\uD130 \uC0B4\uC544\uC628 \uAC11\uC637 \uBB3C\uACE0\uAE30. \uB4F1\uACFC \uC606\uAD6C\uB9AC\uC5D0 \uBF08\uD310\uC774 \uC904\uC9C0\uC5B4 \uC788\uB2E4. \uCD5C\uACE0\uAE09 \uB09A\uC2EF\uB300\uAC00 \uD544\uC694\uD558\uB2E4.",shape:{h:.13,w:.13,a:1.15,b:.7,ped:.18,tf:.16,asym:-.15,tail:"hetero",snout:!0},colors:{back:"#3e4850",side:"#7a8890",belly:"#e4e6e2",fin:"#4e5a62"},pattern:{type:"none",scales:0},fins:{dorsal:[[.72,.84,.09,.03,.5]],anal:[[.74,.84,.07,.03,.5]]},barbels:{n:4,len:.05,under:!0},scutes:!0},{id:"koi",locs:["lake"],aspect:"\uD669\uAE08\uC758 \uCD95\uBCF5: \uC774 \uBB3C\uACE0\uAE30\uB97C \uBCF8 \uB09A\uC2DC\uAFBC\uC5D0\uAC8C\uB294 \uC77C \uB144 \uB0B4\uB0B4 \uD589\uC6B4\uC774 \uB530\uB978\uB2E4\uACE0 \uC804\uD574\uC9C4\uB2E4.",name:"\uD669\uAE08 \uBE44\uB2E8\uC789\uC5B4",en:"Golden koi",rarity:5,len:[50,92],k:.016,power:1.4,speed:.9,stamina:1.6,wary:.6,hours:[[5,8],[17,20]],zone:"mid",minRod:2,price:120,desc:"\uD574\uB730\uB158\uACFC \uD574\uC9C8\uB158\uC5D0\uB9CC \uBAA8\uC2B5\uC744 \uB4DC\uB7EC\uB0B8\uB2E4\uB294 \uD638\uC218\uC758 \uC804\uC124. \uAE08\uBE5B \uBE44\uB298\uC774 \uD587\uBE5B\uC5D0 \uBC18\uC9DD\uC778\uB2E4.",shape:{h:.29,w:.15,a:.85,b:.6,ped:.22,tf:.2,asym:.1,tail:"fork"},colors:{back:"#f0a020",side:"#ffd24a",belly:"#fff4cc",fin:"#ffcf6a"},pattern:{type:"koi",color:"#e0401c",alpha:.95,scales:1.2},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.05},metallic:!0},{id:"minnow",name:"\uBC84\uB4E4\uCE58",en:"Chinese minnow",rarity:1,locs:["valley"],len:[6,14],k:.01,power:.15,speed:1.3,stamina:.5,wary:.5,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"1\uAE09\uC218 \uACC4\uACE1\uC758 \uD130\uC90F\uB300\uAC10. \uBC14\uC704 \uD2C8\uC744 \uC7AC\uBE60\uB974\uAC8C \uC624\uAC00\uBA70 \uBB34\uC5C7\uC774\uB4E0 \uCABC\uC544 \uBA39\uB294\uB2E4.",shape:{h:.2,w:.12,a:.75,b:.65,ped:.25,tf:.18,asym:.03,tail:"fork"},colors:{back:"#5a5a40",side:"#a39a72",belly:"#e8e2cc",fin:"#8a8460"},pattern:{type:"mottle",color:"#2e2a1c",alpha:.45,scales:.5},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]}},{id:"aucha",name:"\uAEBD\uC9C0",en:"Korean aucha perch",rarity:1,locs:["valley"],len:[10,22],k:.02,power:.35,speed:1.1,stamina:.8,wary:.4,hours:[[5,10],[16,22]],zone:"near",minRod:0,price:7,desc:"\uD55C\uAD6D\uC5D0\uB9CC \uC0AC\uB294 \uACE0\uC720\uC885. \uC544\uAC00\uBBF8 \uB69C\uAED1\uC758 \uD478\uB978 \uD14C\uB450\uB9AC \uBC18\uC810\uC774 \uB208\uCC98\uB7FC \uBCF4\uC778\uB2E4.",shape:{h:.32,w:.13,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#4a4030",side:"#8a7a58",belly:"#d8ccaa",fin:"#6a5a3e"},pattern:{type:"bars",color:"#2a2418",count:8,alpha:.5,gillSpot:"#1e3a5a"},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0},{id:"lenok",name:"\uC5F4\uBAA9\uC5B4",en:"Manchurian trout",rarity:4,locs:["valley"],len:[30,72],k:.011,power:1.15,speed:1.6,stamina:1.3,wary:.65,hours:[[4,10],[16,20]],zone:"far",minRod:1,price:26,desc:"\uB208\uC5D0 \uC5F4\uC774 \uB9CE\uC544 \uCC28\uAC00\uC6B4 \uBB3C\uC744 \uCC3E\uC544 \uB2E4\uB2CC\uB2E4\uB294 \uACC4\uACE1\uC758 \uC740\uC790. \uAE4A\uC740 \uC18C(\u6CBC)\uC5D0\uB9CC \uBAA8\uC2B5\uC744 \uB4DC\uB7EC\uB0B8\uB2E4.",aspect:"\uB0C9\uB958\uC758 \uC218\uD638\uC790: \uC218\uC628\uC774 20\uB3C4\uB97C \uB118\uB294 \uBB3C\uC5D0\uB294 \uACB0\uCF54 \uBA38\uBB34\uB974\uC9C0 \uC54A\uB294\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a3a2e",side:"#b08a6a",belly:"#efe4d4",fin:"#9a6a4e"},pattern:{type:"spots",color:"#1a1410",density:.6,band:"#c06a5a"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"mackerel",name:"\uACE0\uB4F1\uC5B4",en:"Chub mackerel",rarity:1,locs:["sea"],len:[20,45],k:.009,power:.45,speed:1.9,stamina:.7,wary:.3,hours:[[4,11],[15,21]],zone:"mid",minRod:0,price:6,desc:"\uB4F1\uC758 \uD478\uB978 \uBB3C\uACB0\uBB34\uB2AC\uAC00 \uD2B9\uC9D5\uC778 \uAD6D\uBBFC \uC0DD\uC120. \uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uBE60\uB974\uAC8C \uD68C\uC720\uD55C\uB2E4.",shape:{h:.2,w:.13,a:.8,b:.6,ped:.14,tf:.2,asym:.03,tail:"fork"},colors:{back:"#1f5a6a",side:"#9ab8c0",belly:"#f4f6f6",fin:"#4a6a70"},pattern:{type:"mackerel",color:"#0e2a30",alpha:.85,scales:0},fins:{dorsal:[[.3,.45,.1,.02,.4],[.58,.68,.08,.02,.5]],anal:[[.6,.7,.07,.02,.5]]},metallic:!0},{id:"rockfish",name:"\uC6B0\uB7ED",en:"Korean rockfish",rarity:1,locs:["sea"],len:[18,45],k:.022,power:.55,speed:.8,stamina:.9,wary:.2,hours:[[0,24]],zone:"near",minRod:0,price:8,desc:"\uBC29\uD30C\uC81C \uD14C\uD2B8\uB77C\uD3EC\uB4DC \uC0AC\uC774\uC5D0 \uC228\uC5B4 \uC0AC\uB294 \uC870\uD53C\uBCFC\uB77D. \uD070 \uC785\uC73C\uB85C \uBBF8\uB07C\uB97C \uB365\uC11D \uBB38\uB2E4.",shape:{h:.32,w:.16,a:.8,b:.55,ped:.25,tf:.16,asym:.05,tail:"round"},colors:{back:"#3a3530",side:"#6a625a",belly:"#cfc6ba",fin:"#4a4440"},pattern:{type:"mottle",color:"#1e1a16",alpha:.6},fins:{dorsal:[[.2,.55,.14,.01,.6],[.56,.78,.12,.01,.6]],anal:[[.62,.8,.11,.02,.6]]},bigMouth:!0},{id:"blackbream",name:"\uAC10\uC131\uB3D4",en:"Black seabream",rarity:2,locs:["sea"],len:[25,55],k:.02,power:.85,speed:1.1,stamina:1.2,wary:.75,hours:[[4,9],[16,21]],zone:"mid",minRod:1,price:14,desc:"\uAC2F\uBC14\uC704 \uB09A\uC2DC\uAFBC\uB4E4\uC758 \uB85C\uB9DD. \uC608\uBBFC\uD574\uC11C \uCC0C\uB97C \uC0B4\uC9DD \uAC74\uB4DC\uB9AC\uACE0 \uC0AC\uB77C\uC9C0\uAE30 \uC77C\uC464\uB2E4.",shape:{h:.38,w:.14,a:.8,b:.55,ped:.2,tf:.17,asym:.05,tail:"fork"},colors:{back:"#3a4048",side:"#8a929a",belly:"#d8dce0",fin:"#2e3238"},pattern:{type:"bars",color:"#2a3038",count:6,alpha:.25,scales:1.1},fins:{dorsal:[[.25,.75,.13,.01,.6]],anal:[[.62,.8,.1,.02,.5]]}},{id:"seabass",name:"\uB18D\uC5B4",en:"Japanese seabass",rarity:2,locs:["sea"],len:[40,100],k:.01,power:1,speed:1.5,stamina:1.1,wary:.45,hours:[[17,24],[0,6]],zone:"near",minRod:1,price:10,jump:.45,desc:"\uBC24\uC758 \uBC29\uD30C\uC81C\uB97C \uC9C0\uBC30\uD558\uB294 \uC740\uBE5B \uD3EC\uC2DD\uC790. \uAC78\uB9AC\uBA74 \uC218\uBA74\uC744 \uBC15\uCC28\uACE0 \uBC14\uB298\uD138\uC774\uB97C \uD55C\uB2E4.",shape:{h:.22,w:.12,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"fork"},colors:{back:"#4a5a60",side:"#c4ccd0",belly:"#f4f4f2",fin:"#6a7478"},pattern:{type:"spots",color:"#2a3034",density:.2},fins:{dorsal:[[.3,.5,.12,.02,.4],[.52,.72,.1,.01,.6]],anal:[[.62,.78,.09,.02,.6]]},bigMouth:!0,metallic:!0},{id:"redbream",name:"\uCC38\uB3D4",en:"Red seabream",rarity:3,locs:["sea"],len:[30,90],k:.02,power:1.3,speed:1.3,stamina:1.4,wary:.5,hours:[[5,11],[15,19]],zone:"far",minRod:2,price:22,desc:"\uBC14\uB2E4\uC758 \uC5EC\uC655. \uBD89\uC740 \uBE44\uB2E8 \uAC19\uC740 \uBAB8\uC5D0 \uC0AC\uD30C\uC774\uC5B4\uBE5B \uC810\uC774 \uD769\uBFCC\uB824\uC838 \uC788\uB2E4.",shape:{h:.4,w:.14,a:.85,b:.55,ped:.2,tf:.17,asym:.08,tail:"fork"},colors:{back:"#c8505a",side:"#f09090",belly:"#f8e0e0",fin:"#e07a80"},pattern:{type:"spots",color:"#5ab0e8",density:.35},fins:{dorsal:[[.25,.75,.13,.01,.6]],anal:[[.62,.8,.1,.02,.5]]},metallic:!0},{id:"flounder",name:"\uAD11\uC5B4",en:"Olive flounder",rarity:3,locs:["sea"],len:[35,90],k:.013,power:1.1,speed:.9,stamina:1.3,wary:.55,hours:[[0,24]],zone:"mid",minRod:1,price:24,desc:"\uBAA8\uB798 \uBC14\uB2E5\uC5D0 \uB0A9\uC791 \uC5CE\uB4DC\uB824 \uBA39\uC774\uB97C \uAE30\uB2E4\uB9AC\uB294 \uB119\uCE58. \uB450 \uB208\uC774 \uBAB8 \uD55C\uCABD\uC5D0 \uBAB0\uB824 \uC788\uB2E4.",shape:{h:.5,w:.06,a:.9,b:.5,ped:.15,tf:.12,asym:0,tail:"round",flat:!0},colors:{back:"#6a5a42",side:"#7a6a50",belly:"#f2f0ea",fin:"#6a5a42"},pattern:{type:"mottle",color:"#3a2e20",alpha:.6,scales:0},fins:{dorsal:[[.08,.97,.06,0,1]],anal:[[.3,.97,.06,0,1]]}},{id:"tuna",name:"\uCC38\uB2E4\uB791\uC5B4",en:"Pacific bluefin tuna",rarity:5,locs:["sea"],len:[120,280],k:.015,power:3.2,speed:2.2,stamina:2.6,wary:.4,hours:[[5,10],[16,19]],zone:"far",minRod:3,price:40,desc:"\uC2DC\uC18D 70km\uB85C \uBC14\uB2E4\uB97C \uAC00\uB974\uB294 \uC0B4\uC544\uC788\uB294 \uD0C4\uD658. \uBAA8\uB4E0 \uBC14\uB2E4 \uB09A\uC2DC\uAFBC\uC758 \uCD5C\uC885 \uBAA9\uD45C.",aspect:"\uC2EC\uD574\uC758 \uD3ED\uAD70: \uAC78\uB9B0 \uC21C\uAC04\uBD80\uD130 \uC904\uC774 \uBE44\uBA85\uC744 \uC9C0\uB974\uBA70 \uD480\uB824 \uB098\uAC04\uB2E4.",shape:{h:.27,w:.2,a:.9,b:.55,ped:.1,tf:.2,asym:.05,tail:"fork"},colors:{back:"#16224a",side:"#7c8aa0",belly:"#eef0f4",fin:"#2a3a5a"},pattern:{type:"none",scales:0},fins:{dorsal:[[.32,.45,.12,.03,.3],[.55,.62,.12,.04,.2]],anal:[[.58,.64,.11,.04,.2]]},metallic:!0},{id:"smelt",name:"\uBE59\uC5B4",en:"Pond smelt",rarity:1,locs:["glacier"],len:[6,15],k:.006,power:.12,speed:1.4,stamina:.4,wary:.3,hours:[[0,24]],zone:"near",minRod:0,price:5,desc:"\uC5BC\uC74C \uBC11 \uCC28\uAC00\uC6B4 \uBB3C\uC744 \uBB34\uB9AC\uC9C0\uC5B4 \uB2E4\uB2C8\uB294 \uD22C\uBA85\uD55C \uC740\uBE5B \uBB3C\uACE0\uAE30.",shape:{h:.17,w:.1,a:.75,b:.65,ped:.2,tf:.18,asym:.02,tail:"fork"},colors:{back:"#9ab0b0",side:"#dfe8e8",belly:"#f8fafa",fin:"#c8d4d4"},pattern:{type:"spots",color:"#556066",density:.05,band:"#b8d8e8",scales:.4},fins:{dorsal:[[.42,.54,.1,.03,.35]],anal:[[.62,.78,.08,.03,.35]],adipose:!0},metallic:!0},{id:"char",name:"\uACE4\uB4E4\uB9E4\uAE30",en:"Arctic char",rarity:3,locs:["glacier"],len:[25,62],k:.011,power:.95,speed:1.4,stamina:1.2,wary:.6,hours:[[18,24],[0,8]],zone:"far",minRod:1,price:28,desc:"\uBE59\uD558\uAE30\uBD80\uD130 \uC0B4\uC544\uB0A8\uC740 \uB0C9\uC218\uC131 \uC5F0\uC5B4\uACFC. \uB178\uC744\uCC98\uB7FC \uBD89\uC740 \uBC30\uAC00 \uC5BC\uC74C\uBB3C \uC18D\uC5D0\uC11C \uBE5B\uB09C\uB2E4.",shape:{h:.23,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#3a4a44",side:"#8a9a8e",belly:"#f0a070",fin:"#e07a4a"},pattern:{type:"spots",color:"#f0d0a0",density:.6},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"cg_chub",locs:["valley"],name:"\uCCAD\uACC4 \uC740\uD558\uD53C\uB77C\uBBF8",en:"Cheonggye galaxy chub",rarity:4,aspect:"\uB3C4\uC2EC\uC758 \uBCC4\uBE5B: \uB124\uC628\uACFC \uB2EC\uBE5B\uC744 \uBE44\uB298\uC5D0 \uBAA8\uC544 \uBC24\uC758 \uBB3C\uAE38\uC744 \uC740\uD558\uC218\uCC98\uB7FC \uBC1D\uD78C\uB2E4.",len:[18,32],k:.01,power:.9,speed:2,stamina:1.1,wary:.75,hours:[[0,24]],zone:"near",minRod:0,price:30,jump:.4,desc:"\uBCF5\uC6D0\uB41C \uCCAD\uACC4\uCC9C\uC5D0\uC11C\uB9CC \uBAA9\uACA9\uB41C\uB2E4\uB294 \uD53C\uB77C\uBBF8\uC758 \uC655. \uD63C\uC778\uC0C9\uC774 \uBCC4\uBE5B\uCC98\uB7FC \uBC18\uC9DD\uC778\uB2E4.",shape:{h:.23,w:.11,a:.75,b:.65,ped:.2,tf:.21,asym:.05,tail:"fork"},colors:{back:"#2a4a8a",side:"#c8d8f0",belly:"#fbf6f4",fin:"#f07a8a"},pattern:{type:"bars",color:"#3a6ad8",count:9,alpha:.6,tint:"#ff8aa0"},fins:{dorsal:[[.4,.56,.16,.04,.4]],anal:[[.58,.84,.15,.05,.35]]},metallic:!0},{id:"yj_catfish",locs:["lake"],name:"\uC591\uC7AC \uB300\uC655\uBA54\uAE30",en:"Yangjae king catfish",rarity:5,aspect:"\uB454\uCE58\uC758 \uC218\uD638\uC2E0: \uD070\uBE44\uAC00 \uC624\uAE30 \uC804\uB0A0\uC774\uBA74 \uC218\uBA74 \uC704\uB85C \uAC70\uB300\uD55C \uC218\uC5FC\uC744 \uB4DC\uB7EC\uB0B8\uB2E4.",len:[90,160],k:.008,power:2.2,speed:.9,stamina:2.3,wary:.3,hours:[[0,24]],zone:"mid",minRod:2,price:30,desc:"\uC591\uC7AC\uCC9C \uAE4A\uC740 \uC6C5\uB369\uC774\uC5D0 \uC218\uC2ED \uB144\uC9F8 \uC0B0\uB2E4\uB294 \uAC70\uB300 \uBA54\uAE30. \uB4F1\uC5D0 \uC624\uB798\uB41C \uBC14\uB298 \uC790\uAD6D\uC774 \uB0A8\uC544 \uC788\uB2E4.",shape:{h:.18,w:.18,a:.55,b:.5,ped:.15,tf:.12,asym:-.25,tail:"round",flatHead:!0},colors:{back:"#1e2418",side:"#4a5236",belly:"#d8d2b0",fin:"#2a3020"},pattern:{type:"mottle",color:"#a89a50",alpha:.4,scales:0},fins:{dorsal:[[.25,.3,.06,.01,.5]],anal:[[.4,.98,.07,0,1]]},barbels:{n:4,len:.34},swimEel:.35},{id:"steed",locs:["lake","valley"],name:"\uB204\uCE58",en:"Steed barbel",rarity:1,len:[20,55],k:.011,power:.5,speed:1,stamina:.9,wary:.4,hours:[[5,19]],zone:"mid",minRod:0,price:5,desc:"\uBAA8\uB798 \uBC14\uB2E5\uC744 \uC785\uC73C\uB85C \uB4A4\uC9C0\uBA70 \uBA39\uC774\uB97C \uCC3E\uB294 \uC740\uBE5B \uC789\uC5B4\uACFC \uBB3C\uACE0\uAE30. \uB369\uCE58\uC5D0 \uBE44\uD574 \uC21C\uD558\uB2E4.",shape:{h:.21,w:.12,a:.8,b:.62,ped:.2,tf:.18,asym:.08,tail:"fork"},colors:{back:"#5c6266",side:"#b8bcbc",belly:"#f2f0ea",fin:"#9aa0a0"},pattern:{type:"spots",color:"#4a5054",density:.08,scales:1.1},fins:{dorsal:[[.36,.48,.13,.03,.4]],anal:[[.64,.76,.09,.03,.4]]},barbels:{n:2,len:.03},metallic:!0},{id:"bitterling",locs:["lake"],name:"\uB0A9\uC790\uB8E8",en:"Bitterling",rarity:1,len:[5,10],k:.02,power:.1,speed:1.1,stamina:.4,wary:.5,hours:[[6,18]],zone:"near",minRod:0,price:4,desc:"\uC870\uAC1C \uC18D\uC5D0 \uC54C\uC744 \uB0B3\uB294 \uC791\uC740 \uBB3C\uACE0\uAE30. \uBC88\uC2DD\uAE30 \uC218\uCEF7\uC740 \uBB34\uC9C0\uAC2F\uBE5B \uD63C\uC778\uC0C9\uC73C\uB85C \uBC18\uC9DD\uC778\uB2E4.",shape:{h:.36,w:.1,a:.82,b:.55,ped:.2,tf:.18,asym:.03,tail:"fork"},colors:{back:"#5a6a72",side:"#b4c0c8",belly:"#f0dcd8",fin:"#d0806a"},pattern:{type:"stripe",color:"#3a6a9a",alpha:.55,tint:"#e0909a",scales:.6},fins:{dorsal:[[.38,.62,.12,.02,.6]],anal:[[.6,.8,.1,.02,.6]]},metallic:!0},{id:"moroko",locs:["lake"],name:"\uCC38\uBD95\uC5B4",en:"Stone moroko",rarity:1,len:[5,12],k:.012,power:.1,speed:1.2,stamina:.4,wary:.4,hours:[[5,20]],zone:"near",minRod:0,price:3,desc:"\uC774\uB984\uACFC \uB2EC\uB9AC \uBD95\uC5B4\uAC00 \uC544\uB2CC \uC791\uC740 \uC789\uC5B4\uACFC. \uBAB8 \uAC00\uC6B4\uB370\uB85C \uAC80\uC740 \uC904\uC774 \uD76C\uBBF8\uD558\uAC8C \uC9C0\uB09C\uB2E4.",shape:{h:.22,w:.12,a:.78,b:.65,ped:.24,tf:.18,asym:.03,tail:"fork"},colors:{back:"#6a6a4a",side:"#b8b498",belly:"#efece0",fin:"#a09a7a"},pattern:{type:"stripe",color:"#3a3a2a",alpha:.45,scales:1},fins:{dorsal:[[.42,.55,.11,.03,.35]],anal:[[.62,.75,.08,.03,.35]]}},{id:"gengoro",locs:["lake"],name:"\uB5A1\uBD95\uC5B4",en:"Japanese white crucian",rarity:1,len:[20,48],k:.022,power:.5,speed:.85,stamina:1,wary:.5,hours:[[4,10],[15,22]],zone:"mid",minRod:0,price:6,desc:"\uBD95\uC5B4\uBCF4\uB2E4 \uCCB4\uACE0\uAC00 \uB192\uACE0 \uC740\uBE5B\uC774 \uAC15\uD558\uB2E4. \uC911\uCE35\uC5D0 \uB5A0\uC11C \uD50C\uB791\uD06C\uD1A4\uC744 \uBA39\uB294\uB2E4.",shape:{h:.44,w:.14,a:.82,b:.55,ped:.22,tf:.18,asym:.1,tail:"fork"},colors:{back:"#5e6258",side:"#c2c4b4",belly:"#f4f2e8",fin:"#8a8c7c"},pattern:{type:"none",scales:1.2},fins:{dorsal:[[.3,.7,.13,.02,.45]],anal:[[.62,.78,.1,.03,.4]]},metallic:!0},{id:"loach",locs:["lake"],name:"\uBBF8\uAFB8\uB77C\uC9C0",en:"Pond loach",rarity:1,len:[8,20],k:.006,power:.15,speed:.9,stamina:.6,wary:.2,hours:[[0,24]],zone:"near",minRod:0,price:5,desc:"\uC9C4\uD759 \uC18D\uC744 \uD30C\uACE0\uB4DC\uB294 \uBBF8\uB048\uD55C \uBB3C\uACE0\uAE30. \uC785\uAC00\uC758 \uC218\uC5FC \uB2E4\uC12F \uC30D\uC73C\uB85C \uBA39\uC774\uB97C \uB354\uB4EC\uB294\uB2E4.",shape:{h:.12,w:.1,a:.55,b:.4,ped:.4,tf:.12,asym:0,tail:"round"},colors:{back:"#5a5034",side:"#8a7c54",belly:"#e0d6b0",fin:"#7a6c48"},pattern:{type:"spots",color:"#2e2818",density:.7,scales:0},fins:{dorsal:[[.48,.58,.07,.02,.6]],anal:[[.68,.78,.05,.02,.6]]},barbels:{n:4,len:.08},swimEel:.6},{id:"skygazer",locs:["lake"],name:"\uB044\uB9AC",en:"Korean piscivorous chub",rarity:2,len:[20,40],k:.009,power:.6,speed:1.6,stamina:.8,wary:.35,hours:[[5,11],[15,20]],zone:"mid",minRod:0,price:9,jump:.3,desc:"\uC785\uC774 W\uC790\uB85C \uD718\uC5B4\uC9C4 \uC0AC\uB0E5\uAFBC. \uC218\uBA74 \uAC00\uAE4C\uC774\uC5D0\uC11C \uC791\uC740 \uBB3C\uACE0\uAE30 \uB5BC\uB97C \uC2B5\uACA9\uD55C\uB2E4.",shape:{h:.23,w:.11,a:.78,b:.62,ped:.18,tf:.2,asym:.02,tail:"fork"},colors:{back:"#3e5a6a",side:"#b0c4cc",belly:"#f6f4f0",fin:"#c07060"},pattern:{type:"bars",color:"#3a5a7a",count:10,alpha:.35,tint:"#e09a90"},fins:{dorsal:[[.44,.56,.12,.03,.35]],anal:[[.6,.82,.1,.03,.35]]},bigMouth:!0,metallic:!0},{id:"culter",locs:["lake"],name:"\uAC15\uC900\uCE58",en:"Redfin culter",rarity:2,len:[40,100],k:.006,power:.95,speed:1.6,stamina:1,wary:.4,hours:[[4,10],[16,22]],zone:"far",minRod:1,price:7,jump:.35,desc:"\uC704\uB85C \uB4E4\uB9B0 \uC785\uC744 \uAC00\uC9C4 \uAE38\uCB49\uD55C \uC740\uBE5B \uD3EC\uC2DD\uC790. \uC218\uBA74\uC744 \uAC00\uB974\uBA70 \uC0AC\uB0E5\uD558\uB294 \uBAA8\uC2B5\uC774 \uC7A5\uAD00\uC774\uB2E4.",shape:{h:.2,w:.09,a:.75,b:.6,ped:.16,tf:.2,asym:.12,tail:"fork"},colors:{back:"#4a5a5a",side:"#c8d0d0",belly:"#f8f8f6",fin:"#b0a090"},pattern:{type:"none",scales:.7},fins:{dorsal:[[.48,.56,.12,.04,.3]],anal:[[.55,.85,.08,.02,.4]]},bigMouth:!0,metallic:!0},{id:"bagrid",locs:["lake","valley"],name:"\uB3D9\uC790\uAC1C",en:"Korean bullhead",rarity:2,len:[15,32],k:.011,power:.55,speed:.9,stamina:1,wary:.3,hours:[[18,24],[0,6]],zone:"mid",minRod:0,price:11,desc:'"\uBE60\uAC00\uBE60\uAC00" \uC18C\uB9AC\uB97C \uB0B8\uB2E4 \uD574\uC11C \uBE60\uAC00\uC0AC\uB9AC. \uB178\uB780 \uBAB8\uC5D0 \uAC80\uC740 \uC5BC\uB8E9, \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8\uC5D0 \uAC00\uC2DC\uAC00 \uC788\uB2E4.',shape:{h:.19,w:.15,a:.6,b:.5,ped:.22,tf:.15,asym:-.15,tail:"fork",flatHead:!0},colors:{back:"#5a4a1e",side:"#c8a440",belly:"#f2e2a0",fin:"#8a7030"},pattern:{type:"blotch",color:"#2a2210",alpha:.7,scales:0},fins:{dorsal:[[.25,.32,.12,.02,.4]],anal:[[.6,.85,.07,.01,.8]],adipose:!0},barbels:{n:4,len:.12}},{id:"mirror_carp",locs:["lake"],name:"\uD5A5\uC5B4",en:"Mirror carp",rarity:2,len:[35,85],k:.018,power:1,speed:.8,stamina:1.5,wary:.45,hours:[[0,24]],zone:"mid",minRod:1,price:6,desc:"\uBE44\uB298\uC774 \uBA87 \uC7A5 \uB4EC\uC131\uB4EC\uC131 \uB0A8\uC740 \uAC1C\uB7C9 \uC789\uC5B4. \uAC70\uC6B8\uCC98\uB7FC \uBC88\uCA4D\uC774\uB294 \uD070 \uBE44\uB298\uC774 \uD2B9\uC9D5\uC774\uB2E4.",shape:{h:.32,w:.16,a:.85,b:.58,ped:.22,tf:.17,asym:.12,tail:"fork"},colors:{back:"#4a4a3a",side:"#9a9070",belly:"#e8dcb8",fin:"#7a6a48"},pattern:{type:"mottle",color:"#c8b88a",alpha:.6,scales:.2},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.06}},{id:"grass_carp",locs:["lake"],name:"\uCD08\uC5B4",en:"Grass carp",rarity:2,len:[50,120],k:.012,power:1.2,speed:1,stamina:1.6,wary:.55,hours:[[6,19]],zone:"near",minRod:1,price:5,desc:"\uC218\uCD08\uB97C \uBA39\uC5B4 \uCE58\uC6B0\uB294 \uC6D0\uD1B5\uD615 \uB300\uD615 \uC789\uC5B4\uACFC. \uAC08\uB300\uBC2D \uADFC\uCC98\uC5D0\uC11C \uC6B0\uC801\uC6B0\uC801 \uD480\uC744 \uB72F\uB294\uB2E4.",shape:{h:.21,w:.15,a:.8,b:.6,ped:.24,tf:.16,asym:.05,tail:"fork"},colors:{back:"#3e4a30",side:"#98a078",belly:"#ece8d0",fin:"#5e6448"},pattern:{type:"none",scales:1.5},fins:{dorsal:[[.36,.48,.11,.03,.4]],anal:[[.66,.78,.09,.03,.4]]}},{id:"swamp_eel",locs:["lake"],name:"\uB4DC\uB801\uD5C8\uB9AC",en:"Asian swamp eel",rarity:3,len:[30,70],k:.003,power:.75,speed:.9,stamina:1.3,wary:.6,hours:[[19,24],[0,5]],zone:"near",minRod:0,price:26,desc:"\uB17C\uB450\uB801\uC5D0 \uAD6C\uBA4D\uC744 \uB6AB\uACE0 \uC0AC\uB294 \uC9C0\uB290\uB7EC\uBBF8 \uC5C6\uB294 \uBB3C\uACE0\uAE30. \uACF5\uAE30 \uD638\uD761\uB3C4 \uD560 \uC218 \uC788\uB2E4.",shape:{h:.07,w:.07,a:.45,b:.25,ped:.4,tf:0,asym:0,tail:"none"},colors:{back:"#4a3a1e",side:"#8a6a34",belly:"#d8b870",fin:"#6a5228"},pattern:{type:"spots",color:"#2a1e0e",density:.5,scales:0},fins:{dorsal:[[.8,1,.02,0,1]],anal:[[.85,1,.02,0,1]]},swimEel:1},{id:"gold_mandarin",locs:["lake","valley"],name:"\uD669\uC3D8\uAC00\uB9AC",en:"Golden mandarin fish",rarity:3,len:[20,48],k:.016,power:.95,speed:1.2,stamina:1.1,wary:.9,hours:[[19,24],[0,4]],zone:"far",minRod:1,price:55,desc:"\uBB34\uB2AC \uC5C6\uC774 \uC628\uBAB8\uC774 \uD669\uAE08\uBE5B\uC778 \uC3D8\uAC00\uB9AC\uC758 \uBCC0\uC774 \uAC1C\uCCB4. \uD3C9\uC0DD \uD55C \uBC88 \uBCF4\uAE30\uB3C4 \uC5B4\uB835\uB2E4.",shape:{h:.3,w:.14,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#d09020",side:"#f4c440",belly:"#fff0b8",fin:"#e8b040"},pattern:{type:"leopard",color:"#c07a10",alpha:.25},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0,metallic:!0},{id:"silver_carp",locs:["lake"],name:"\uBC31\uB828\uC5B4",en:"Silver carp",rarity:3,len:[60,110],k:.012,power:1.4,speed:1.3,stamina:1.4,wary:.6,hours:[[7,17]],zone:"far",minRod:2,price:9,jump:.7,desc:"\uBC30 \uC18C\uB9AC\uC5D0 \uB180\uB77C \uC218\uBA74 \uC704\uB85C \uD384\uCA4D\uD384\uCA4D \uB6F0\uC5B4\uC624\uB974\uB294 \uAC70\uB300\uD55C \uC740\uBE5B \uBB3C\uACE0\uAE30.",shape:{h:.27,w:.14,a:.82,b:.6,ped:.2,tf:.17,asym:.15,tail:"fork"},colors:{back:"#5a6a6e",side:"#d0d8da",belly:"#fafaf8",fin:"#9aa4a6"},pattern:{type:"none",scales:.5},fins:{dorsal:[[.46,.56,.11,.03,.3]],anal:[[.62,.8,.09,.02,.4]]},metallic:!0},{id:"pike",locs:["lake","glacier"],name:"\uAC15\uAF2C\uCE58\uACE0\uAE30",en:"Northern pike",rarity:3,len:[45,120],k:.0075,power:1.35,speed:1.6,stamina:1.2,wary:.35,hours:[[5,11],[15,20]],zone:"near",minRod:2,price:16,jump:.25,desc:"\uC624\uB9AC \uC8FC\uB465\uC774 \uAC19\uC740 \uC785\uC5D0 \uB0A0\uCE74\uB85C\uC6B4 \uC774\uBE68\uC774 \uAC00\uB4DD\uD55C \uB9E4\uBCF5 \uC0AC\uB0E5\uAFBC. \uC218\uCD08 \uADF8\uB298\uC5D0\uC11C \uBC88\uAC1C\uCC98\uB7FC \uD280\uC5B4\uB098\uC628\uB2E4.",shape:{h:.15,w:.11,a:.7,b:.55,ped:.22,tf:.15,asym:0,tail:"fork"},colors:{back:"#2e4028",side:"#7e9258",belly:"#eeead0",fin:"#7a6a3a"},pattern:{type:"spots",color:"#e4e2b0",density:.55},fins:{dorsal:[[.7,.84,.1,.02,.5]],anal:[[.72,.84,.08,.02,.5]]},bigMouth:!0},{id:"shiri",locs:["valley"],name:"\uC26C\uB9AC",en:"Korean splendid dace",rarity:1,len:[8,14],k:.009,power:.12,speed:1.6,stamina:.4,wary:.6,hours:[[6,18]],zone:"near",minRod:0,price:7,desc:"\uD55C\uAD6D \uACE0\uC720\uC885. \uBA38\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uB178\uB791\xB7\uC8FC\uD669\xB7\uAC80\uC815 \uB760\uAC00 \uC120\uBA85\uD55C \uC5EC\uC6B8\uC758 \uBCF4\uC11D.",shape:{h:.18,w:.11,a:.76,b:.64,ped:.22,tf:.18,asym:.03,tail:"fork"},colors:{back:"#3e4a3a",side:"#e0b050",belly:"#f2eee0",fin:"#c09050"},pattern:{type:"stripe",color:"#1c2430",alpha:.8,tint:"#f08a3a",scales:.5},fins:{dorsal:[[.42,.54,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]}},{id:"dark_chub",locs:["valley"],name:"\uAC08\uACA8\uB2C8",en:"Dark chub",rarity:1,len:[10,20],k:.01,power:.2,speed:1.4,stamina:.5,wary:.5,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"\uD070 \uB208\uACFC \uBAB8 \uC606\uC758 \uAD75\uC740 \uAC80\uC740 \uB760\uAC00 \uD2B9\uC9D5. \uD53C\uB77C\uBBF8\uC640 \uD568\uAED8 \uACC4\uACE1 \uC5EC\uC6B8\uC744 \uB204\uBE48\uB2E4.",shape:{h:.23,w:.11,a:.76,b:.64,ped:.22,tf:.2,asym:.04,tail:"fork"},colors:{back:"#4e5a52",side:"#b8c0b4",belly:"#f2f0e8",fin:"#d0a050"},pattern:{type:"stripe",color:"#22302a",alpha:.7,tint:"#e07a6a"},fins:{dorsal:[[.44,.56,.12,.03,.35]],anal:[[.6,.8,.1,.03,.35]]}},{id:"gudgeon",locs:["valley","lake"],name:"\uBAA8\uB798\uBB34\uC9C0",en:"Sand gudgeon",rarity:1,len:[10,25],k:.01,power:.2,speed:.9,stamina:.6,wary:.3,hours:[[6,19]],zone:"mid",minRod:0,price:5,desc:"\uBAA8\uB798 \uC18D\uC5D0 \uBAB8\uC744 \uBB3B\uACE0 \uB208\uB9CC \uB0B4\uB193\uB294 \uBC14\uB2E5 \uBB3C\uACE0\uAE30. \uBAA8\uB798\uB97C \uBA38\uAE08\uC5C8\uB2E4\uAC00 \uC544\uAC00\uBBF8\uB85C \uBC49\uB294\uB2E4.",shape:{h:.17,w:.13,a:.7,b:.62,ped:.24,tf:.17,asym:-.12,tail:"fork",flatHead:!0},colors:{back:"#8a7a5a",side:"#c8b894",belly:"#f4eee0",fin:"#a89874"},pattern:{type:"blotch",color:"#4a3e2a",alpha:.55,scales:.8},fins:{dorsal:[[.36,.48,.12,.03,.4]],anal:[[.66,.78,.08,.03,.4]]},barbels:{n:2,len:.03}},{id:"stone_gudgeon",locs:["valley"],name:"\uB3CC\uACE0\uAE30",en:"Striped shiner",rarity:1,len:[8,16],k:.012,power:.15,speed:1.1,stamina:.5,wary:.4,hours:[[5,19]],zone:"near",minRod:0,price:4,desc:"\uB3CC \uD2C8\uC5D0 \uBD99\uC5B4 \uC0AC\uB294 \uD1B5\uD1B5\uD55C \uBB3C\uACE0\uAE30. \uC8FC\uB465\uC774\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uAC80\uC740 \uB760\uAC00 \uD55C \uC904 \uC9C0\uB09C\uB2E4.",shape:{h:.22,w:.13,a:.78,b:.62,ped:.26,tf:.17,asym:.03,tail:"fork"},colors:{back:"#5a5042",side:"#a8987c",belly:"#eee4d0",fin:"#8a7a60"},pattern:{type:"stripe",color:"#1e1a14",alpha:.85},fins:{dorsal:[[.4,.54,.12,.03,.35]],anal:[[.63,.76,.08,.03,.35]]}},{id:"sleeper",locs:["valley","lake"],name:"\uB3D9\uC0AC\uB9AC",en:"Dark sleeper",rarity:1,len:[8,20],k:.013,power:.2,speed:.7,stamina:.6,wary:.2,hours:[[18,24],[0,6]],zone:"near",minRod:0,price:6,desc:"\uBC14\uC704 \uBC11\uC5D0 \uAF3C\uC9DD \uC54A\uACE0 \uC228\uC5B4 \uC788\uB2E4\uAC00 \uC9C0\uB098\uAC00\uB294 \uBA39\uC774\uB97C \uB365\uC11D \uBB34\uB294 \uD55C\uAD6D \uACE0\uC720\uC885.",shape:{h:.2,w:.15,a:.62,b:.5,ped:.26,tf:.15,asym:-.1,tail:"round",flatHead:!0},colors:{back:"#3a3428",side:"#6e6248",belly:"#c8bc9e",fin:"#5a503a"},pattern:{type:"blotch",color:"#1a160e",alpha:.7,scales:.4},fins:{dorsal:[[.3,.42,.1,.02,.5],[.48,.7,.1,.01,.6]],anal:[[.55,.75,.08,.02,.6]]},bigMouth:!0},{id:"sweetfish",locs:["valley"],name:"\uC740\uC5B4",en:"Sweetfish",rarity:2,len:[15,28],k:.009,power:.4,speed:1.7,stamina:.7,wary:.6,hours:[[6,18]],zone:"mid",minRod:0,price:16,desc:"\uB3CC\uC5D0 \uBD99\uC740 \uC774\uB07C\uB97C \uAE01\uC5B4 \uBA39\uB294 1\uAE09\uC218\uC758 \uADC0\uACF5\uC790. \uC0B4\uC5D0\uC11C \uC218\uBC15 \uD5A5\uC774 \uB09C\uB2E4.",shape:{h:.2,w:.11,a:.78,b:.62,ped:.18,tf:.19,asym:.03,tail:"fork"},colors:{back:"#5a6a4a",side:"#c4ccb4",belly:"#f6f4ea",fin:"#d8c070"},pattern:{type:"spots",color:"#e8c050",density:.04,band:"#e8d080",scales:.3},fins:{dorsal:[[.38,.52,.13,.03,.4]],anal:[[.62,.8,.09,.03,.4]],adipose:!0},metallic:!0},{id:"barbel_chub",locs:["valley"],name:"\uCC38\uB9C8\uC790",en:"Long-nosed barbel",rarity:2,len:[15,28],k:.01,power:.4,speed:1.2,stamina:.7,wary:.45,hours:[[5,19]],zone:"mid",minRod:0,price:10,desc:"\uC606\uAD6C\uB9AC\uC5D0 \uC791\uC740 \uAC80\uC740 \uC810\uC774 \uC5EC\uB7EC \uC904\uB85C \uB298\uC5B4\uC120 \uC5EC\uC6B8\uC758 \uBB3C\uACE0\uAE30. \uC8FC\uB465\uC774\uAC00 \uAE38\uCB49\uD558\uB2E4.",shape:{h:.19,w:.12,a:.72,b:.62,ped:.22,tf:.18,asym:0,tail:"fork"},colors:{back:"#6a6a54",side:"#c0bea6",belly:"#f2f0e6",fin:"#9a987e"},pattern:{type:"spots",color:"#2a2a1e",density:.45,scales:.9},fins:{dorsal:[[.38,.5,.12,.03,.4]],anal:[[.64,.76,.08,.03,.4]]},barbels:{n:2,len:.03}},{id:"torrent_cat",locs:["valley"],name:"\uD241\uAC00\uB9AC",en:"Korean torrent catfish",rarity:2,len:[7,15],k:.01,power:.3,speed:.9,stamina:.9,wary:.3,hours:[[19,24],[0,5]],zone:"near",minRod:0,price:14,desc:"\uB3CC \uBC11\uC5D0 \uC228\uC5B4 \uC0AC\uB294 \uC791\uC740 \uBA54\uAE30. \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8 \uAC00\uC2DC\uC5D0 \uB3C5\uC774 \uC788\uC5B4 \uC3D8\uC774\uBA74 \uD241\uD241 \uBD93\uB294\uB2E4.",shape:{h:.16,w:.15,a:.58,b:.5,ped:.24,tf:.15,asym:-.2,tail:"round",flatHead:!0},colors:{back:"#6a4a2a",side:"#a8784a",belly:"#e8d0a8",fin:"#8a6038"},pattern:{type:"none",scales:0},fins:{dorsal:[[.25,.32,.1,.02,.4]],anal:[[.6,.85,.06,.01,.8]],adipose:!0},barbels:{n:4,len:.15}},{id:"freckled_cat",locs:["valley"],name:"\uC790\uAC00\uC0AC\uB9AC",en:"Freckled torrent catfish",rarity:2,len:[6,13],k:.01,power:.25,speed:.9,stamina:.8,wary:.3,hours:[[19,24],[0,5]],zone:"near",minRod:0,price:12,desc:"\uD241\uAC00\uB9AC\uB97C \uB2EE\uC558\uC9C0\uB9CC \uBAB8\uBE5B\uC774 \uB354 \uB178\uB797\uB2E4. \uBC24\uC774 \uB418\uBA74 \uBC14\uC704 \uBC11\uC5D0\uC11C \uB098\uC640 \uACE4\uCDA9\uC744 \uC0AC\uB0E5\uD55C\uB2E4.",shape:{h:.15,w:.14,a:.58,b:.5,ped:.24,tf:.15,asym:-.2,tail:"round",flatHead:!0},colors:{back:"#8a6a30",side:"#c89a4a",belly:"#f0dca8",fin:"#a87e3a"},pattern:{type:"mottle",color:"#5a4020",alpha:.4,scales:0},fins:{dorsal:[[.25,.32,.1,.02,.4]],anal:[[.6,.85,.06,.01,.8]],adipose:!0},barbels:{n:4,len:.12}},{id:"brown_trout",locs:["valley","glacier"],name:"\uBE0C\uB77C\uC6B4\uC1A1\uC5B4",en:"Brown trout",rarity:3,len:[30,80],k:.012,power:1.05,speed:1.6,stamina:1.2,wary:.75,hours:[[18,24],[0,7]],zone:"far",minRod:1,price:24,jump:.3,desc:"\uBD89\uC740 \uC810\uACFC \uAC80\uC740 \uC810\uC774 \uD769\uBFCC\uB824\uC9C4 \uD669\uAC08\uC0C9 \uC1A1\uC5B4. \uC601\uB9AC\uD574\uC11C \uD50C\uB77C\uC774 \uB09A\uC2DC\uAFBC\uB4E4\uC758 \uC219\uC801\uC774\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.24,tf:.16,asym:.04,tail:"round"},colors:{back:"#5a4a24",side:"#c4a464",belly:"#f2e6c0",fin:"#9a7a40"},pattern:{type:"spots",color:"#2a1a10",density:.7,band:"#c8704a"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"redfin",locs:["valley","sea"],name:"\uD669\uC5B4",en:"Pacific redfin",rarity:3,len:[25,45],k:.011,power:.8,speed:1.4,stamina:1,wary:.55,hours:[[5,12],[15,19]],zone:"mid",minRod:1,price:20,jump:.2,desc:"\uBD04\uC774\uBA74 \uBC14\uB2E4\uC5D0\uC11C \uAC15\uC73C\uB85C \uC62C\uB77C\uC640 \uBAB8\uC5D0 \uBD89\uC740 \uD63C\uC778\uC0C9 \uB760\uB97C \uB450\uB978\uB2E4.",shape:{h:.23,w:.12,a:.8,b:.6,ped:.2,tf:.18,asym:.04,tail:"fork"},colors:{back:"#3a3a30",side:"#9a9480",belly:"#f0e6d8",fin:"#d0503a"},pattern:{type:"stripe",color:"#d04a30",alpha:.6,tint:"#e05a3a",scales:1},fins:{dorsal:[[.4,.52,.12,.03,.4]],anal:[[.63,.76,.09,.03,.4]]}},{id:"sculpin",locs:["valley"],name:"\uB451\uC911\uAC1C",en:"Torrent sculpin",rarity:3,len:[8,17],k:.015,power:.3,speed:.8,stamina:.9,wary:.65,hours:[[17,24],[0,7]],zone:"near",minRod:0,price:34,desc:"\uBA38\uB9AC\uAC00 \uD06C\uACE0 \uB113\uC801\uD55C \uB0C9\uC218\uC131 \uBB3C\uACE0\uAE30. \uB3CC\uACFC \uB611\uAC19\uC740 \uC5BC\uB8E9\uBB34\uB2AC\uB85C \uAC10\uCABD\uAC19\uC774 \uC228\uB294\uB2E4.",shape:{h:.18,w:.18,a:.5,b:.55,ped:.24,tf:.15,asym:-.25,tail:"round",flatHead:!0},colors:{back:"#4a4232",side:"#80745a",belly:"#d4ccb4",fin:"#6a604a"},pattern:{type:"mottle",color:"#1e1a12",alpha:.75,scales:0},fins:{dorsal:[[.25,.4,.1,.02,.6],[.42,.75,.1,.01,.8]],anal:[[.5,.78,.08,.01,.8]]},bigMouth:!0},{id:"kumgang",locs:["valley","glacier"],name:"\uAE08\uAC15\uBAA8\uCE58",en:"Kumgang fat minnow",rarity:3,len:[6,11],k:.01,power:.12,speed:1.6,stamina:.4,wary:.8,hours:[[6,17]],zone:"near",minRod:0,price:38,desc:"\uD574\uBC1C \uB192\uC740 \uACC4\uACE1 \uCD5C\uC0C1\uB958\uC5D0\uB9CC \uC0AC\uB294 \uC791\uC740 \uBCF4\uC11D. \uC606\uAD6C\uB9AC\uC758 \uC8FC\uD669 \uB760 \uB450 \uC904\uC774 \uC601\uB871\uD558\uB2E4.",shape:{h:.2,w:.11,a:.76,b:.64,ped:.24,tf:.18,asym:.03,tail:"fork"},colors:{back:"#4a4a3a",side:"#b0a888",belly:"#f2ece0",fin:"#d08a40"},pattern:{type:"spots",color:"#2a2a20",density:.3,band:"#f08a30",scales:.6},fins:{dorsal:[[.42,.54,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]},metallic:!0},{id:"horse_mackerel",locs:["sea"],name:"\uC804\uAC31\uC774",en:"Japanese jack mackerel",rarity:1,len:[15,40],k:.011,power:.4,speed:1.8,stamina:.7,wary:.3,hours:[[17,24],[0,7]],zone:"mid",minRod:0,price:6,desc:"\uC606\uC904\uC744 \uB530\uB77C \uBC29\uD328 \uBAA8\uC591 \uBE44\uB298(\uBAA8\uBE44\uB298)\uC774 \uC904\uC9C0\uC5B4 \uC788\uB294 \uD68C\uC720\uC5B4. \uBC24 \uBC29\uD30C\uC81C\uC758 \uB2E8\uACE8\uC190\uB2D8.",shape:{h:.24,w:.12,a:.8,b:.6,ped:.12,tf:.2,asym:.04,tail:"fork"},colors:{back:"#3a5a5a",side:"#b8c8c4",belly:"#f6f6f0",fin:"#c8b868"},pattern:{type:"stripe",color:"#8a9a90",alpha:.5,band:"#e8d880",scales:.3},fins:{dorsal:[[.3,.42,.1,.02,.4],[.45,.85,.07,.01,.8]],anal:[[.55,.85,.06,.01,.8]]},metallic:!0},{id:"darkbanded_rf",locs:["sea"],name:"\uBCFC\uB77D",en:"Darkbanded rockfish",rarity:1,len:[12,30],k:.02,power:.35,speed:1,stamina:.8,wary:.35,hours:[[18,24],[0,5]],zone:"near",minRod:0,price:9,desc:"\uB208\uC774 \uCEE4\uB2E4\uB780 \uBC24\uC758 \uBB3C\uACE0\uAE30. \uB2EC \uBC1D\uC740 \uBC24\uC774\uBA74 \uC218\uBA74 \uAC00\uAE4C\uC774 \uB5A0\uC62C\uB77C \uBA39\uC774\uB97C \uCAD3\uB294\uB2E4.",shape:{h:.32,w:.14,a:.8,b:.55,ped:.24,tf:.16,asym:.04,tail:"round"},colors:{back:"#4a4038",side:"#8a7a6a",belly:"#d8ccc0",fin:"#5a4c42"},pattern:{type:"bars",color:"#2a221c",count:5,alpha:.5},fins:{dorsal:[[.2,.55,.14,.01,.6],[.56,.78,.12,.01,.6]],anal:[[.62,.8,.11,.02,.6]]},bigMouth:!0},{id:"greenling",locs:["sea"],name:"\uB178\uB798\uBBF8",en:"Fat greenling",rarity:1,len:[15,35],k:.012,power:.4,speed:1,stamina:.8,wary:.3,hours:[[5,19]],zone:"near",minRod:0,price:7,desc:"\uD574\uC870\uB958 \uC232 \uC0AC\uC774\uB97C \uC5B4\uC2AC\uB801\uAC70\uB9AC\uB294 \uAC08\uC0C9 \uBB3C\uACE0\uAE30. \uBAB8\uBE5B\uC774 \uC0AC\uB294 \uACF3\uC5D0 \uB530\uB77C \uC81C\uAC01\uAC01\uC774\uB2E4.",shape:{h:.22,w:.12,a:.75,b:.6,ped:.24,tf:.15,asym:.03,tail:"round"},colors:{back:"#5a4228",side:"#9a7a50",belly:"#e0ccaa",fin:"#7a5c38"},pattern:{type:"mottle",color:"#3a2616",alpha:.6,scales:.5},fins:{dorsal:[[.15,.95,.09,0,.9]],anal:[[.5,.95,.07,0,.9]]}},{id:"halfbeak",locs:["sea"],name:"\uD559\uACF5\uCE58",en:"Japanese halfbeak",rarity:1,len:[20,40],k:.003,power:.3,speed:1.9,stamina:.5,wary:.4,hours:[[6,17]],zone:"near",minRod:0,price:8,jump:.3,desc:"\uC544\uB798\uD131\uC774 \uBC14\uB298\uCC98\uB7FC \uAE38\uAC8C \uD280\uC5B4\uB098\uC628 \uAC00\uB290\uB2E4\uB780 \uBB3C\uACE0\uAE30. \uC218\uBA74 \uBC14\uB85C \uC544\uB798\uB97C \uB5BC\uC9C0\uC5B4 \uB2E4\uB2CC\uB2E4.",shape:{h:.09,w:.07,a:.7,b:.6,ped:.2,tf:.15,asym:0,tail:"fork",snout:!0},colors:{back:"#2e5a5a",side:"#c4d4d0",belly:"#f8faf8",fin:"#8aa4a0"},pattern:{type:"stripe",color:"#4a7a8a",alpha:.6,scales:0},fins:{dorsal:[[.72,.84,.06,.02,.6]],anal:[[.7,.84,.05,.02,.6]]},metallic:!0},{id:"goby",locs:["sea"],name:"\uBB38\uC808\uB9DD\uB451",en:"Yellowfin goby",rarity:1,len:[10,25],k:.01,power:.2,speed:.9,stamina:.5,wary:.1,hours:[[0,24]],zone:"near",minRod:0,price:4,desc:'"\uB9DD\uB465\uC5B4\uAC00 \uB6F0\uB2C8 \uAF34\uB69C\uAE30\uB3C4 \uB6F4\uB2E4"\uC758 \uADF8 \uB9DD\uB465\uC5B4. \uC544\uBB34 \uBBF8\uB07C\uB098 \uB365\uC11D \uBB34\uB294 \uCD08\uBCF4\uC758 \uCE5C\uAD6C.',shape:{h:.17,w:.14,a:.6,b:.55,ped:.28,tf:.16,asym:-.1,tail:"round",flatHead:!0},colors:{back:"#7a6a4a",side:"#b8a888",belly:"#f0e8d8",fin:"#a8986e"},pattern:{type:"blotch",color:"#4a3e28",alpha:.5,scales:.5},fins:{dorsal:[[.3,.42,.1,.02,.5],[.48,.72,.09,.01,.6]],anal:[[.55,.75,.07,.02,.6]]},bigMouth:!0},{id:"filefish",locs:["sea"],name:"\uC950\uCE58",en:"Thread-sail filefish",rarity:1,len:[12,28],k:.022,power:.3,speed:.8,stamina:.7,wary:.45,hours:[[6,18]],zone:"mid",minRod:0,price:7,desc:"\uC791\uC740 \uC785\uC73C\uB85C \uBBF8\uB07C\uB9CC \uC3D9\uC3D9 \uBE7C\uBA39\uB294 \uBBF8\uB07C \uB3C4\uB451. \uAC00\uC8FD\uC774 \uC0AC\uD3EC\uCC98\uB7FC \uAE4C\uB04C\uAE4C\uB04C\uD558\uB2E4.",shape:{h:.48,w:.09,a:.75,b:.55,ped:.18,tf:.16,asym:0,tail:"round"},colors:{back:"#6a5a40",side:"#a89474",belly:"#e0d4c0",fin:"#c0a870"},pattern:{type:"mottle",color:"#4a3a24",alpha:.5,scales:0},fins:{dorsal:[[.22,.27,.16,.03,.3],[.5,.82,.1,0,.8]],anal:[[.5,.82,.09,0,.8]]}},{id:"mullet",locs:["sea"],name:"\uC22D\uC5B4",en:"Flathead grey mullet",rarity:2,len:[30,75],k:.011,power:.85,speed:1.4,stamina:1.1,wary:.6,hours:[[5,18]],zone:"near",minRod:0,price:7,jump:.55,desc:'"\uC22D\uC5B4\uAC00 \uB6F0\uB2C8 \uB9DD\uB465\uC5B4\uB3C4 \uB6F4\uB2E4". \uC218\uBA74 \uC704\uB85C \uD798\uCC28\uAC8C \uB6F0\uC5B4\uC624\uB974\uB294 \uC740\uD68C\uC0C9 \uBB3C\uACE0\uAE30.',shape:{h:.21,w:.14,a:.78,b:.62,ped:.22,tf:.17,asym:0,tail:"fork",flatHead:!0},colors:{back:"#3e4a52",side:"#a8b2b6",belly:"#f2f2ee",fin:"#6a767c"},pattern:{type:"stripe",color:"#5a6a74",alpha:.45,scales:1.2},fins:{dorsal:[[.36,.44,.1,.03,.3],[.6,.7,.09,.03,.3]],anal:[[.62,.74,.08,.03,.4]]}},{id:"spanish_mackerel",locs:["sea"],name:"\uC0BC\uCE58",en:"Japanese Spanish mackerel",rarity:2,len:[50,100],k:.006,power:1,speed:2,stamina:.9,wary:.35,hours:[[5,11],[15,19]],zone:"far",minRod:1,price:9,desc:"\uB0A0\uCE74\uB85C\uC6B4 \uC774\uBE68\uB85C \uC904\uC744 \uB04A\uC5B4 \uBA39\uB294 \uACE0\uC18D \uC0AC\uB0E5\uAFBC. \uC740\uBE5B \uC606\uAD6C\uB9AC\uC5D0 \uD68C\uC0C9 \uC810\uC774 \uC904\uC9C0\uC5B4 \uC788\uB2E4.",shape:{h:.16,w:.1,a:.78,b:.62,ped:.1,tf:.18,asym:0,tail:"fork"},colors:{back:"#2a4a6a",side:"#b8c4cc",belly:"#f6f6f4",fin:"#4a5a6a"},pattern:{type:"spots",color:"#5a6a7a",density:.35,scales:0},fins:{dorsal:[[.3,.5,.08,.01,.6],[.6,.68,.07,.02,.4]],anal:[[.6,.68,.06,.02,.4]]},bigMouth:!0,metallic:!0},{id:"cutlass",locs:["sea"],name:"\uAC08\uCE58",en:"Largehead hairtail",rarity:2,len:[60,140],k:8e-4,power:.7,speed:1.3,stamina:.9,wary:.4,hours:[[19,24],[0,4]],zone:"far",minRod:1,price:18,desc:"\uCE7C\uCC98\uB7FC \uB0A9\uC791\uD558\uACE0 \uAE34 \uC740\uBE5B \uBAB8. \uBC24\uBC14\uB2E4\uC5D0\uC11C \uBA38\uB9AC\uB97C \uC704\uB85C \uC138\uC6B4 \uCC44 \uC11C\uC11C \uD5E4\uC5C4\uCE5C\uB2E4.",shape:{h:.08,w:.035,a:.6,b:.3,ped:.5,tf:0,asym:0,tail:"none"},colors:{back:"#b8c4cc",side:"#e4ecf0",belly:"#f8fafc",fin:"#d8e0e4"},pattern:{type:"none",scales:0},fins:{dorsal:[[.1,1,.04,0,1]],anal:[[.4,1,.015,0,1]]},bigMouth:!0,metallic:!0,swimEel:.8},{id:"stone_flounder",locs:["sea"],name:"\uB3C4\uB2E4\uB9AC",en:"Marbled flounder",rarity:2,len:[20,45],k:.014,power:.6,speed:.8,stamina:1,wary:.5,hours:[[5,18]],zone:"mid",minRod:0,price:12,desc:'"\uBD04 \uB3C4\uB2E4\uB9AC, \uAC00\uC744 \uC804\uC5B4". \uAD11\uC5B4\uC640 \uBC18\uB300\uB85C \uB208\uC774 \uBAB8 \uC624\uB978\uCABD\uC5D0 \uBAB0\uB9B0 \uAC00\uC790\uBBF8\uB958.',shape:{h:.48,w:.06,a:.88,b:.5,ped:.18,tf:.13,asym:0,tail:"round",flat:!0},colors:{back:"#7a6a4a",side:"#8a7a58",belly:"#f4f2ec",fin:"#7a6a4a"},pattern:{type:"spots",color:"#e8dcc0",density:.3,scales:0},fins:{dorsal:[[.1,.96,.06,0,1]],anal:[[.32,.96,.06,0,1]]}},{id:"opaleye",locs:["sea"],name:"\uBCB5\uC5D0\uB3D4",en:"Largescale blackfish",rarity:2,len:[20,55],k:.022,power:.95,speed:1.2,stamina:1.3,wary:.8,hours:[[5,10],[16,20]],zone:"near",minRod:1,price:15,desc:"\uAC70\uCE5C \uD30C\uB3C4\uC758 \uAC2F\uBC14\uC704\uC5D0 \uC0AC\uB294 \uAC80\uD478\uB978 \uBB3C\uACE0\uAE30. \uC608\uBBFC\uD574\uC11C \uBC11\uBC25 \uC5C6\uC774\uB294 \uC5BC\uAD74\uB3C4 \uBCF4\uAE30 \uD798\uB4E4\uB2E4.",shape:{h:.38,w:.14,a:.85,b:.55,ped:.22,tf:.16,asym:.04,tail:"fork"},colors:{back:"#1e2a30",side:"#3a4a52",belly:"#7a8a90",fin:"#1a2228"},pattern:{type:"none",scales:1.3},fins:{dorsal:[[.25,.75,.12,.01,.6]],anal:[[.62,.8,.1,.02,.5]]},metallic:!0},{id:"yellowtail",locs:["sea"],name:"\uBC29\uC5B4",en:"Japanese amberjack",rarity:3,len:[50,110],k:.012,power:1.5,speed:1.9,stamina:1.5,wary:.35,hours:[[5,11],[14,18]],zone:"far",minRod:2,price:14,desc:"\uB178\uB780 \uC904\uC774 \uC606\uAD6C\uB9AC\uB97C \uAC00\uB85C\uC9C0\uB974\uB294 \uACA8\uC6B8 \uBC14\uB2E4\uC758 \uC655\uC790. \uC21C\uAC04 \uAC00\uC18D\uB825\uC774 \uC5C4\uCCAD\uB098\uB2E4.",shape:{h:.23,w:.14,a:.85,b:.58,ped:.12,tf:.2,asym:.04,tail:"fork"},colors:{back:"#2a4a62",side:"#b0bcc4",belly:"#f4f4f0",fin:"#c8b040"},pattern:{type:"spots",color:"#2a4a62",density:.02,band:"#f0d040",scales:.3},fins:{dorsal:[[.3,.38,.06,.02,.4],[.42,.85,.08,.01,.8]],anal:[[.6,.85,.07,.01,.8]]},metallic:!0},{id:"beakfish",locs:["sea"],name:"\uB3CC\uB3D4",en:"Striped beakfish",rarity:3,len:[25,65],k:.024,power:1.3,speed:1.1,stamina:1.5,wary:.7,hours:[[6,17]],zone:"near",minRod:2,price:28,desc:'\uC77C\uACF1 \uC904\uC758 \uAC80\uC740 \uB760\uB97C \uB450\uB978 "\uAC2F\uBC14\uC704\uC758 \uC81C\uC655". \uBD80\uB9AC \uAC19\uC740 \uC774\uBE68\uB85C \uC131\uAC8C\uB3C4 \uAE68 \uBA39\uB294\uB2E4.',shape:{h:.42,w:.14,a:.85,b:.55,ped:.22,tf:.16,asym:.05,tail:"round"},colors:{back:"#5a6470",side:"#d8dcd8",belly:"#f0f0ea",fin:"#3a3e44"},pattern:{type:"bars",color:"#1a1c20",count:7,alpha:.9},fins:{dorsal:[[.25,.8,.12,.01,.7]],anal:[[.62,.82,.1,.02,.6]]}},{id:"grouper",locs:["sea"],name:"\uBD89\uBC14\uB9AC",en:"Red spotted grouper",rarity:3,len:[25,60],k:.018,power:1.25,speed:1,stamina:1.4,wary:.6,hours:[[0,24]],zone:"far",minRod:2,price:48,desc:"\uBC14\uC704 \uAD74\uC5D0 \uC228\uC5B4 \uC0AC\uB294 \uADC0\uD55C \uBC14\uB9AC\uACFC \uBB3C\uACE0\uAE30. \uAC78\uB9AC\uBA74 \uAD74\uB85C \uD30C\uACE0\uB4E4\uC5B4 \uC904\uC744 \uB04A\uB294\uB2E4.",shape:{h:.3,w:.15,a:.82,b:.56,ped:.26,tf:.15,asym:.04,tail:"round"},colors:{back:"#9a5a3a",side:"#d0905a",belly:"#f2d4b0",fin:"#c07a4a"},pattern:{type:"spots",color:"#c0402a",density:.8},fins:{dorsal:[[.22,.8,.12,.01,.7]],anal:[[.62,.8,.1,.02,.6]]},bigMouth:!0},{id:"croaker",locs:["sea"],name:"\uBBFC\uC5B4",en:"Brown croaker",rarity:3,len:[50,110],k:.011,power:1.35,speed:1,stamina:1.5,wary:.5,hours:[[17,24],[0,5]],zone:"far",minRod:2,price:22,desc:'"\uBC31\uC131\uC758 \uBB3C\uACE0\uAE30"\uB77C \uBD88\uB9B0 \uC5EC\uB984 \uBCF4\uC591\uC2DD. \uBD80\uB808\uB85C "\uBD80\uC6B1\uBD80\uC6B1" \uC18C\uB9AC\uB97C \uB0B8\uB2E4.',shape:{h:.24,w:.14,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"round"},colors:{back:"#5a5448",side:"#a49c88",belly:"#ece4d0",fin:"#8a7e64"},pattern:{type:"none",scales:1.1},fins:{dorsal:[[.3,.45,.12,.02,.5],[.46,.85,.09,.01,.8]],anal:[[.66,.78,.08,.02,.5]]},bigMouth:!0,metallic:!0},{id:"stickleback",locs:["glacier"],name:"\uD070\uAC00\uC2DC\uACE0\uAE30",en:"Threespine stickleback",rarity:1,len:[5,10],k:.01,power:.08,speed:1.2,stamina:.3,wary:.3,hours:[[6,18]],zone:"near",minRod:0,price:5,desc:"\uB4F1\uC5D0 \uAC00\uC2DC \uC138 \uAC1C\uB97C \uC138\uC6B4 \uC791\uC740 \uBB3C\uACE0\uAE30. \uC218\uCEF7\uC774 \uC218\uCD08\uB85C \uB465\uC9C0\uB97C \uC9D3\uACE0 \uC54C\uC744 \uC9C0\uD0A8\uB2E4.",shape:{h:.24,w:.1,a:.76,b:.6,ped:.14,tf:.18,asym:.04,tail:"round"},colors:{back:"#3a5048",side:"#a8b8a8",belly:"#e08a6a",fin:"#8a9a8a"},pattern:{type:"bars",color:"#2a3a32",count:6,alpha:.3,scales:0},fins:{dorsal:[[.25,.28,.12,.03,.1],[.35,.38,.12,.03,.1],[.55,.75,.08,.01,.6]],anal:[[.58,.76,.07,.01,.6]]}},{id:"amur_minnow",locs:["glacier","valley"],name:"\uBC84\uB4E4\uAC1C",en:"Amur minnow",rarity:1,len:[8,15],k:.01,power:.14,speed:1.3,stamina:.5,wary:.5,hours:[[5,19]],zone:"near",minRod:0,price:5,desc:"\uBC84\uB4E4\uCE58\uB97C \uB2EE\uC558\uC9C0\uB9CC \uB354 \uCC28\uAC00\uC6B4 \uBB3C\uC5D0 \uC0B0\uB2E4. \uC606\uAD6C\uB9AC\uC758 \uAC80\uC740 \uC904\uACFC \uC794\uC810\uC774 \uD2B9\uC9D5.",shape:{h:.2,w:.12,a:.75,b:.65,ped:.25,tf:.18,asym:.03,tail:"fork"},colors:{back:"#4e5440",side:"#9ca084",belly:"#ece8d8",fin:"#80846a"},pattern:{type:"stripe",color:"#262a1c",alpha:.6,scales:.4},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]}},{id:"perch",locs:["glacier"],name:"\uC720\uB7FD\uD37C\uCE58",en:"European perch",rarity:1,len:[12,35],k:.015,power:.35,speed:1.1,stamina:.8,wary:.3,hours:[[6,19]],zone:"mid",minRod:0,price:7,desc:"\uCD08\uB85D \uBAB8\uC5D0 \uAC80\uC740 \uC138\uB85C\uB760, \uC8FC\uD669 \uBC30\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uC120\uBA85\uD55C \uBD81\uBC29\uC758 \uB18D\uC5B4. \uC5BC\uC74C \uBC11\uC5D0\uC11C\uB3C4 \uC798 \uBB38\uB2E4.",shape:{h:.3,w:.13,a:.82,b:.58,ped:.22,tf:.16,asym:.08,tail:"fork"},colors:{back:"#3a4a28",side:"#a0a860",belly:"#eee8c8",fin:"#e07030"},pattern:{type:"bars",color:"#1e2614",count:6,alpha:.75},fins:{dorsal:[[.25,.5,.14,.01,.5],[.52,.72,.11,.01,.6]],anal:[[.62,.78,.1,.02,.6]]}},{id:"whitefish",locs:["glacier"],name:"\uD770\uC1A1\uC5B4",en:"Lake whitefish",rarity:1,len:[25,55],k:.011,power:.5,speed:1.2,stamina:.9,wary:.5,hours:[[0,24]],zone:"far",minRod:0,price:9,desc:"\uC791\uC740 \uC785\uACFC \uC740\uBE5B \uD070 \uBE44\uB298\uC744 \uAC00\uC9C4 \uB0C9\uC218\uC131 \uC5F0\uC5B4\uACFC. \uC5BC\uC74C\uD638\uC218 \uAE4A\uC740 \uACF3\uC5D0 \uBB34\uB9AC\uB97C \uC9D3\uB294\uB2E4.",shape:{h:.24,w:.12,a:.8,b:.6,ped:.2,tf:.18,asym:.06,tail:"fork"},colors:{back:"#5a6a6a",side:"#d0d8d8",belly:"#fafaf8",fin:"#a8b4b4"},pattern:{type:"none",scales:1.2},fins:{dorsal:[[.38,.5,.13,.03,.4]],anal:[[.64,.76,.08,.03,.4]],adipose:!0},metallic:!0},{id:"lamprey",locs:["glacier","valley"],name:"\uCE60\uC131\uC7A5\uC5B4",en:"Arctic lamprey",rarity:2,len:[30,60],k:.002,power:.5,speed:.9,stamina:1,wary:.5,hours:[[20,24],[0,5]],zone:"far",minRod:0,price:18,desc:"\uD131 \uC5C6\uC774 \uBE68\uD310 \uC785\uC744 \uAC00\uC9C4 \uACE0\uB300 \uC5B4\uB958. \uB208 \uB4A4\uC758 \uC77C\uACF1 \uAC1C \uC544\uAC00\uBBF8\uAD6C\uBA4D\uC774 \uBCC4\uCC98\uB7FC \uBCF4\uC778\uB2E4.",shape:{h:.07,w:.07,a:.45,b:.25,ped:.35,tf:0,asym:0,tail:"none"},colors:{back:"#3a3a30",side:"#6a6a58",belly:"#d0ccb8",fin:"#5a5a48"},pattern:{type:"none",scales:0,gillSpot:"#d8d4c0"},fins:{dorsal:[[.6,.75,.04,0,.8],[.78,1,.04,0,1]],anal:[[.9,1,.02,0,1]]},swimEel:1},{id:"burbot",locs:["glacier"],name:"\uBAA8\uCE90",en:"Burbot",rarity:2,len:[30,80],k:.006,power:.8,speed:.8,stamina:1.2,wary:.3,hours:[[18,24],[0,7]],zone:"far",minRod:1,price:14,desc:"\uBBFC\uBB3C\uC5D0 \uC0AC\uB294 \uC720\uC77C\uD55C \uB300\uAD6C \uBB34\uB9AC. \uD55C\uACA8\uC6B8 \uC5BC\uC74C \uBC11\uC5D0\uC11C \uC54C\uC744 \uB0B3\uB294 \uCD94\uC704\uC758 \uBB3C\uACE0\uAE30.",shape:{h:.14,w:.13,a:.55,b:.45,ped:.3,tf:.12,asym:-.1,tail:"round",flatHead:!0},colors:{back:"#4a4a30",side:"#8a8456",belly:"#e0dcc0",fin:"#6a6440"},pattern:{type:"mottle",color:"#24220e",alpha:.7,scales:0},fins:{dorsal:[[.3,.42,.06,.01,.6],[.45,.98,.06,0,1]],anal:[[.5,.98,.05,0,1]]},barbels:{n:1,len:.06,under:!0},swimEel:.4},{id:"grayling",locs:["glacier","valley"],name:"\uC0AC\uB8E8\uAE30",en:"Arctic grayling",rarity:2,len:[25,50],k:.01,power:.6,speed:1.5,stamina:.9,wary:.6,hours:[[5,20]],zone:"mid",minRod:0,price:16,jump:.25,desc:"\uB3DB\uCC98\uB7FC \uCEE4\uB2E4\uB780 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uC5D0 \uBCF4\uB78F\uBE5B \uC810\uC774 \uBC15\uD78C \uBD81\uBC29 \uACC4\uACE1\uC758 \uADC0\uC871.",shape:{h:.22,w:.12,a:.78,b:.62,ped:.2,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a4a5a",side:"#b0b0bc",belly:"#f0eef0",fin:"#8a6a9a"},pattern:{type:"spots",color:"#2a2a3a",density:.15,band:"#c0a0d0",scales:1},fins:{dorsal:[[.25,.6,.22,.02,.7]],anal:[[.64,.76,.08,.03,.4]],adipose:!0},metallic:!0},{id:"taimen",locs:["glacier"],name:"\uC790\uCE58",en:"Siberian taimen",rarity:3,len:[60,150],k:.009,power:1.9,speed:1.6,stamina:1.8,wary:.55,hours:[[17,24],[0,8]],zone:"far",minRod:3,price:18,jump:.2,desc:"\uC138\uACC4\uC5D0\uC11C \uAC00\uC7A5 \uD070 \uC5F0\uC5B4\uACFC \uBB3C\uACE0\uAE30. \uBD89\uC740 \uAF2C\uB9AC\uB97C \uD718\uB450\uB974\uBA70 \uC950\uB3C4 \uD1B5\uC9F8\uB85C \uC0BC\uD0A8\uB2E4.",shape:{h:.19,w:.13,a:.78,b:.6,ped:.22,tf:.16,asym:.03,tail:"fork"},colors:{back:"#3a4038",side:"#8a8c78",belly:"#e8e2d0",fin:"#b0503a"},pattern:{type:"spots",color:"#1a1a14",density:.4,band:"#b8705a"},fins:{dorsal:[[.38,.5,.11,.03,.4]],anal:[[.63,.76,.09,.03,.4]],adipose:!0},bigMouth:!0},{id:"lake_trout",locs:["glacier"],name:"\uD638\uC218\uC1A1\uC5B4",en:"Lake trout",rarity:3,len:[40,100],k:.011,power:1.4,speed:1.3,stamina:1.6,wary:.5,hours:[[0,24]],zone:"far",minRod:2,price:20,desc:"\uC218\uC2EC \uAE4A\uC740 \uC5BC\uC74C\uD638\uC218\uC758 \uD130\uC90F\uB300\uAC10. \uD68C\uB179\uC0C9 \uBAB8\uC5D0 \uC5F0\uD55C \uBC18\uC810\uC774 \uB208\uC1A1\uC774\uCC98\uB7FC \uD769\uC5B4\uC838 \uC788\uB2E4.",shape:{h:.22,w:.13,a:.8,b:.6,ped:.2,tf:.17,asym:.04,tail:"fork"},colors:{back:"#2e3e3a",side:"#7a8a84",belly:"#ece8e0",fin:"#5a6a64"},pattern:{type:"spots",color:"#d8e0d4",density:.9},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"ice_goby",locs:["glacier"],name:"\uC5BC\uC74C\uB9DD\uB451",en:"Ice goby",rarity:2,len:[6,14],k:.01,power:.12,speed:.9,stamina:.4,wary:.2,hours:[[0,24]],zone:"near",minRod:0,price:10,desc:"\uBAB8\uC774 \uAC70\uC758 \uD22C\uBA85\uD574 \uB0B4\uC7A5\uC774 \uBE44\uCCD0 \uBCF4\uC774\uB294 \uC791\uC740 \uB9DD\uB451\uC5B4. \uBD04\uC774\uBA74 \uC5BC\uC74C \uB179\uC740 \uAC1C\uC6B8\uB85C \uC62C\uB77C\uC628\uB2E4.",shape:{h:.15,w:.12,a:.65,b:.58,ped:.26,tf:.16,asym:-.05,tail:"round"},colors:{back:"#c8d0cc",side:"#e4ece8",belly:"#f8faf8",fin:"#dce4e0"},pattern:{type:"spots",color:"#8a9490",density:.15,scales:0},fins:{dorsal:[[.4,.52,.08,.02,.5],[.56,.74,.08,.01,.6]],anal:[[.58,.74,.06,.02,.6]]},metallic:!0},{id:"char_dolly",locs:["glacier","valley"],name:"\uD64D\uC1A1\uC5B4",en:"Dolly Varden",rarity:2,len:[20,50],k:.011,power:.65,speed:1.4,stamina:.9,wary:.55,hours:[[4,11],[15,21]],zone:"mid",minRod:0,price:15,desc:"\uBD84\uD64D\uBE5B \uC810\uC774 \uD769\uBFCC\uB824\uC9C4 \uACE4\uB4E4\uB9E4\uAE30\uC758 \uC0AC\uCD0C. \uC9C0\uB290\uB7EC\uBBF8 \uC55E \uAC00\uC7A5\uC790\uB9AC\uAC00 \uD558\uC597\uAC8C \uBE5B\uB09C\uB2E4.",shape:{h:.22,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#40504a",side:"#98a49a",belly:"#f2e6dc",fin:"#c87a5a"},pattern:{type:"spots",color:"#f0a0a8",density:.55},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}}],_s=[{id:0,name:"\uB300\uB098\uBB34 \uB09A\uC2EF\uB300",power:1,reel:2.4,tolerance:.55,price:0,color:"#c8a45a",desc:"\uAC00\uBCCD\uACE0 \uC190\uB9DB\uC774 \uC88B\uC740 \uC785\uBB38\uC6A9."},{id:1,name:"\uCE74\uBCF8 \uB09A\uC2EF\uB300",power:1.6,reel:3,tolerance:.7,price:250,color:"#2b2f36",desc:"\uC789\uC5B4\xB7\uC1A1\uC5B4\uB3C4 \uC0C1\uB300\uD560 \uC218 \uC788\uB294 \uD2BC\uD2BC\uD55C \uB09A\uC2EF\uB300."},{id:2,name:"\uD504\uB85C \uB8E8\uC5B4\uB300",power:2.4,reel:3.6,tolerance:.85,price:900,color:"#1f4fa0",desc:"\uB300\uBB3C \uC804\uC6A9. \uAC15\uD55C \uB4DC\uB799\uACFC \uBE60\uB978 \uB9B4."},{id:3,name:"\uC804\uC124\uC758 \uB09A\uC2EF\uB300",power:3.6,reel:4.2,tolerance:1,price:3e3,color:"#d4a017",desc:"\uCCA0\uAC11\uC0C1\uC5B4\uB3C4 \uB04C\uC5B4\uB0BC \uC218 \uC788\uB294 \uAFC8\uC758 \uC7A5\uBE44."}];function ju(i,e){return i.hours.some(([t,n])=>e>=t&&e<n)}var Js=[{id:"soyang",name:"\uCD98\uCC9C \uC18C\uC591\uD638",lat:37.946,lon:127.819,r:7,fish:"koi",loc:"lake",story:"\uB310 \uC544\uB798 \uAC00\uC7A5 \uAE4A\uC740 \uBB3C\uC18D\uC5D0 \uD669\uAE08\uBE5B \uBE44\uB298\uC774 \uBC88\uB729\uC778\uB2E4\uB294 \uC804\uC124\uC774 \uC788\uB2E4."},{id:"baekcheon",name:"\uBD09\uD654 \uBC31\uCC9C\uACC4\uACE1",lat:36.959,lon:128.948,r:7,fish:"lenok",loc:"valley",story:"\uCC9C\uC5F0\uAE30\uB150\uBB3C \uC5F4\uBAA9\uC5B4\uAC00 \uC0AC\uB294 \uAC00\uC7A5 \uB0A8\uCABD\uC758 \uCC28\uAC00\uC6B4 \uACC4\uACE1."},{id:"namdaecheon",name:"\uC591\uC591 \uB0A8\uB300\uCC9C",lat:38.071,lon:128.628,r:7,fish:"salmon",loc:"sea",story:"\uAC00\uC744\uC774\uBA74 \uD0DC\uC5B4\uB09C \uAC15\uC744 \uCC3E\uC544 \uC5F0\uC5B4 \uB5BC\uAC00 \uAC70\uC2AC\uB7EC \uC624\uB978\uB2E4."},{id:"seogwipo",name:"\uC81C\uC8FC \uC11C\uADC0\uD3EC \uC55E\uBC14\uB2E4",lat:33.239,lon:126.561,r:12,fish:"tuna",loc:"sea",story:"\uCFE0\uB85C\uC2DC\uC624 \uB09C\uB958\uB97C \uD0C0\uACE0 \uAC70\uB300\uD55C \uCC38\uB2E4\uB791\uC5B4\uAC00 \uC9C0\uB098\uAC04\uB2E4."},{id:"hwacheon",name:"\uD654\uCC9C \uC5BC\uC74C\uBC8C\uD310",lat:38.106,lon:127.708,r:7,fish:"sturgeon",loc:"glacier",story:"\uAF41\uAF41 \uC5B8 \uAC15 \uC544\uB798, 1\uC5B5 \uB144\uC744 \uC0B4\uC544\uC628 \uAC11\uC637 \uBB3C\uACE0\uAE30\uAC00 \uC7A0\uB4E4\uC5B4 \uC788\uB2E4."},{id:"cheonggye",name:"\uC11C\uC6B8 \uCCAD\uACC4\uCC9C",lat:37.5695,lon:127.005,r:3.5,fish:"cg_chub",loc:"valley",story:"\uBE4C\uB529 \uC232 \uC544\uB798 \uB418\uC0B4\uC544\uB09C \uBB3C\uAE38, \uB2EC \uBC1D\uC740 \uBC24\uC774\uBA74 \uC740\uBE5B \uC655\uD53C\uB77C\uBBF8\uAC00 \uC9D5\uAC80\uB2E4\uB9AC \uC0AC\uC774\uB97C \uC2A4\uCE5C\uB2E4."},{id:"yangjae",name:"\uC11C\uC6B8 \uC591\uC7AC\uCC9C",lat:37.4805,lon:127.048,r:3,fish:"yj_catfish",loc:"lake",story:"\uBC84\uB4DC\uB098\uBB34 \uB298\uC5B4\uC9C4 \uB454\uCE58 \uC544\uB798, \uC218\uC2ED \uB144 \uBB35\uC740 \uB300\uC655\uBA54\uAE30\uAC00 \uC0B0\uB2E4\uB294 \uC18C\uBB38\uC774 \uB3C8\uB2E4."}],bs=new Set(Js.map(i=>i.fish));function so(i,e){let n=Math.PI/180,s=(e.lat-i.lat)*n,r=(e.lon-i.lon)*n,a=Math.sin(s/2)**2+Math.cos(i.lat*n)*Math.cos(e.lat*n)*Math.sin(r/2)**2;return 2*6371*Math.asin(Math.min(1,Math.sqrt(a)))}function X0(i,e){let t=Math.PI/180,n=Math.sin((e.lon-i.lon)*t)*Math.cos(e.lat*t),s=Math.cos(i.lat*t)*Math.sin(e.lat*t)-Math.sin(i.lat*t)*Math.cos(e.lat*t)*Math.cos((e.lon-i.lon)*t),r=(Math.atan2(n,s)/t+360)%360;return["\uBD81","\uBD81\uB3D9","\uB3D9","\uB0A8\uB3D9","\uB0A8","\uB0A8\uC11C","\uC11C","\uBD81\uC11C"][Math.round(r/45)%8]}var ZM=[[126.62,37.78],[126.9,37.95],[127.1,38.06],[127.4,38.3],[127.8,38.32],[128.1,38.33],[128.36,38.61],[128.47,38.38],[128.6,38.2],[128.66,38.06],[128.9,37.8],[129.1,37.5],[129.2,37.35],[129.42,36.98],[129.4,36.5],[129.45,36.05],[129.57,36.08],[129.47,35.8],[129.4,35.5],[129.25,35.3],[129.12,35.12],[128.95,35.05],[128.65,34.85],[128.4,34.82],[128.05,34.88],[127.9,34.75],[127.7,34.72],[127.5,34.6],[127.35,34.48],[127.1,34.5],[126.95,34.45],[126.72,34.33],[126.53,34.3],[126.4,34.55],[126.35,34.78],[126.42,35.05],[126.4,35.25],[126.5,35.55],[126.62,35.95],[126.55,36.12],[126.5,36.35],[126.35,36.5],[126.15,36.7],[126.35,36.9],[126.6,36.95],[126.85,37],[126.7,37.2],[126.6,37.45],[126.55,37.62]],In={lon0:125.7,lon1:131.2,lat0:32.9,lat1:38.8};function q0(i,e,t=300){let n=Math.cos(36*Math.PI/180),s=t/((In.lon1-In.lon0)*n),r=(In.lat1-In.lat0)*s,a=(y,p)=>[((y-In.lon0)*n*s).toFixed(1),((In.lat1-p)*s).toFixed(1)],o=ZM.map(([y,p],m)=>(m?"L":"M")+a(y,p).join(",")).join("")+"Z",[c,l]=a(126.55,33.38),[h,u]=a(130.87,37.5),[d,f]=a(131.87,37.24),g=`<svg viewBox="0 0 ${t} ${r.toFixed(0)}" class="kmap" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="sea" cx="50%" cy="45%"><stop offset="0" stop-color="#1b4d6e"/><stop offset="1" stop-color="#0b2236"/></radialGradient></defs>
    <rect width="${t}" height="${r.toFixed(0)}" fill="url(#sea)" rx="12"/>
    <path d="${o}" fill="#3d5b3a" stroke="#a9c79a" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="${c}" cy="${l}" rx="${(.36*n*s).toFixed(1)}" ry="${(.17*s).toFixed(1)}" fill="#3d5b3a" stroke="#a9c79a" stroke-width="1.2"/>
    <circle cx="${h}" cy="${u}" r="2.5" fill="#3d5b3a" stroke="#a9c79a"/><circle cx="${d}" cy="${f}" r="1.4" fill="#a9c79a"/>`;for(let y of Js){let[p,m]=a(y.lon,y.lat),x=e&&e.id===y.id;g+=`<g class="lgPin${x?" on":""}"><circle cx="${p}" cy="${m}" r="${(y.r/111*s).toFixed(1)}" fill="rgba(255,138,30,.18)" stroke="rgba(255,170,60,.7)" stroke-dasharray="2 2"/>
      <circle cx="${p}" cy="${m}" r="4.5" fill="#ff8a1e" stroke="#fff" stroke-width="1.5"/></g>`}if(i){let y=i.lon>In.lon0&&i.lon<In.lon1&&i.lat>In.lat0&&i.lat<In.lat1,[p,m]=a(Math.min(In.lon1-.05,Math.max(In.lon0+.05,i.lon)),Math.min(In.lat1-.05,Math.max(In.lat0+.05,i.lat)));g+=`<g class="mePin"><circle cx="${p}" cy="${m}" r="10" fill="rgba(80,180,255,.25)"><animate attributeName="r" values="6;13;6" dur="2s" repeatCount="indefinite"/></circle>
      <circle cx="${p}" cy="${m}" r="5" fill="${y?"#4fb4ff":"#888"}" stroke="#fff" stroke-width="2"/></g>`}return g+"</svg>"}var $0=50,Y0=[{id:"value",w:10,range:[10,30],text:i=>`\uD310\uB9E4 \uAC00\uCE58 <em>+${i}%</em>`,mult:i=>1+i/100},{id:"shine",w:8,range:[5,25],text:i=>`\uBE44\uB298 \uAD11\uD0DD <em>+${i}%</em>`,mult:i=>1+i/100},{id:"fresh",w:8,range:[5,20],text:i=>`\uC120\uB3C4 <em>+${i}%</em>`,mult:i=>1+i/100},{id:"fat",w:6,range:[5,30],text:i=>`\uC9C0\uBC29 \uD568\uB7C9 <em>+${i}%</em>`,mult:i=>1+i/200},{id:"fight",w:8,range:[40,100],text:i=>`\uD22C\uC9C0 <em>${i}</em>`,mult:i=>1+(i-40)/400},{id:"age",w:7,range:[2,25],text:i=>`\uCD94\uC815 \uB098\uC774 <em>${i}\uB144</em>`,mult:i=>1+i/200},{id:"speed",w:6,range:[8,24],text:i=>`\uD5E4\uC5C4 \uC18D\uB3C4 <em>+${i}%</em>`,mult:()=>1.05},{id:"roe",w:3,range:null,text:()=>"\uC54C\uC744 \uBC34 \uAC1C\uCCB4 <em>(\uAC00\uCE58 +25%)</em>",mult:()=>1.25},{id:"scar",w:5,range:[5,15],bad:!0,text:i=>`\uC9C0\uB290\uB7EC\uBBF8 \uC190\uC0C1 <em>-${i}%</em>`,mult:i=>1-i/100}],JM=[0,1,2,3,3,4],KM=[0,1,1.6,2.5,4,7],QM=(i,e)=>Math.round(i+Math.random()*(e-i));function Z0(i){let e=Math.random()<(i.rarity>=3?.05:.025),t=JM[i.rarity],n=Y0.slice(),s=[];for(let r=0;r<t&&n.length;r++){let a=n.reduce((d,f)=>d+f.w,0),o=Math.random()*a,c=0;for(;c<n.length-1&&(o-=n[c].w,!(o<=0));c++);let l=n.splice(c,1)[0],h=!l.bad&&l.range&&(e||Math.random()<.1),u=l.range?h?Math.round(l.range[1]*1.5):QM(l.range[0],l.range[1]):0;s.push({id:l.id,v:u,g:!!h})}return{affixes:s,ancient:e}}function J0(i){return Y0.find(e=>e.id===i)}function Bc(i,e){let t=Math.min(1,Math.max(0,(i.len-e.len[0])/(e.len[1]-e.len[0]))),n=e.price*(.7+1.3*t)*KM[e.rarity];for(let o of i.affixes){let c=J0(o.id);c&&(n*=c.mult(o.v))}i.ancient&&(n*=2),bs.has(e.id)&&(n*=$0);let s=Math.pow(t,1/1.7),r=Math.max(1,Math.round((1-s)*100)),a=Math.min(999,Math.round(100+e.rarity*120+t*200+(i.ancient?100:0)));return{value:Math.max(1,Math.round(n)),top:r,power:a,sizeF:t}}function jM(i){return i>=1e3?(i/1e3).toFixed(2)+" kg":Math.round(i)+" g"}function e_(i){let e=Math.floor(i),t=Math.floor((i-e)*60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function Oc(i,e,t={}){let n=Pn[e.rarity],s=Bc(i,e),r=Wn(i.loc),a=r.water==="sea"?"\uBC14\uB2E4 \uBB3C\uACE0\uAE30":"\uBBFC\uBB3C\uACE0\uAE30",o=e.k*i.len**3,c="\u25C6".repeat(Math.min(5,Math.max(1,Math.round(e.power*1.6)))).padEnd(5,"\u25C7"),l=i.affixes.map(g=>{let y=J0(g.id);if(!y)return"";let p=y.range&&!g.g?` <span class="rng">[${y.range[0]} - ${y.range[1]}]</span>`:"";return`<li class="${y.bad?"bad":""} ${g.g?"greater":""}"><i>${g.g?"\u272A":"\u25C6"}</i>${y.text(g.v)}${p}</li>`}).join(""),h=e.aspect?`<div class="aspect ${e.rarity===5?"unique":""}"><i>\u2726</i> ${e.aspect.replace(/^([^:]+):/,"<b>$1</b>:")}</div>`:"",u=t.badge?`<div class="badge">${t.badge}</div>`:"",d=bs.has(e.id)?"tier-legend":e.rarity>=3||i.ancient?"tier-gold":"tier-silver",f=t.img?`<div class="pic"><img src="${t.img}" alt=""><span>${i.len.toFixed(0)}cm</span></div>`:"";return`<div class="d4 ${d} ${i.ancient?"ancient":""} ${f?"hasPic":""}" style="--rc:${n.color}">
    <div class="hdr">
      <div class="hdTxt">
        ${u}
        <div class="nm">${i.ancient?'<span class="anc">\uACE0\uB300\uC758</span> ':""}${e.name}</div>
        <div class="ty">${i.ancient?"\uACE0\uB300 ":""}${n.name} ${a}</div>
        <div class="ip"><b>${s.power}</b> \uBB3C\uACE0\uAE30 \uD30C\uC6CC</div>
      </div>
      ${f}
    </div>
    <div class="bd">
      <div class="big">${i.len.toFixed(1)}<span> cm</span></div>
      <div class="bigsub">\uAE38\uC774 \xB7 \uC0C1\uC704 ${s.top}% \uD06C\uAE30</div>
      <ul class="base">
        <li><i>\u25C6</i>\uBB34\uAC8C <em>${jM(o)}</em></li>
        <li><i>\u25C6</i>\uD798 <em class="dots">${c}</em></li>
        <li><i>\u25C6</i>\uC11C\uC2DD\uC9C0 <em>${r.name}</em></li>
      </ul>
      ${l?`<div class="sep"></div><ul class="aff">${l}</ul>`:""}
      ${h}
      <div class="sep"></div>
      <div class="flavor">\u201C${e.desc}\u201D</div>
      <div class="ft">
        ${e.minRod>0?`<div class="req">\uD544\uC694 \uC7A5\uBE44: ${_s[e.minRod].name}</div>`:""}
        ${Tn(e)>1?`<div class="req">\uD544\uC694 \uB808\uBCA8: Lv.${Tn(e)}</div>`:""}
        ${bs.has(e.id)?`<div class="row legendPrem"><span>\u{1F4CD} \uC804\uC124 \uD504\uB9AC\uBBF8\uC5C4</span><span class="gold">\xD7${$0}</span></div>`:""}
        <div class="row"><span>\uD310\uB9E4 \uAC00\uCE58</span><span class="gold">${s.value.toLocaleString()} <b class="coin"></b></span></div>
        <div class="row dim"><span>${e.en}</span><span>${i.hour!==void 0?e_(i.hour):""}</span></div>
      </div>
      ${t.footer||""}
    </div>
  </div>`}var Vc=class extends Cn{constructor(){super();let e=new $e;e.deleteAttribute("uv");let t=new me({side:Zt}),n=new me,s=new gi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new U(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new U(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new U(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new U(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new U(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new U(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new U(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new U(e,ta(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new U(e,ta(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new U(e,ta(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new U(e,ta(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let p=new U(e,ta(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new U(e,ta(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ta(i){let e=new Jt;return e.color.setScalar(i),e}function Q0(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ws(i){let e=i.W||256,t=i.H||512,n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d"),r=Q0(i.seed||1),a=120,o=(d=1)=>{s.beginPath();for(let f=0;f<=a;f++){let g=f/a,y=i.wave?1+i.wave*Math.sin(g*(i.waveF||30)):1,p=i.width(g)*y*(e/2-2)*d,m=t-2-g*(t-4);f===0?s.moveTo(e/2-p,m):s.lineTo(e/2-p,m)}for(let f=a;f>=0;f--){let g=f/a,y=i.wave?1+i.wave*Math.sin(g*(i.waveF||30)+1.3):1,p=i.width(g)*y*(e/2-2)*d;s.lineTo(e/2+p,t-2-g*(t-4))}s.closePath()};s.save(),o(),s.clip();let c=s.createLinearGradient(0,t,0,0);c.addColorStop(0,i.cols[0]),c.addColorStop(.45,i.cols[1]),c.addColorStop(1,i.cols[2]),s.fillStyle=c,s.fillRect(0,0,e,t);let l=s.createLinearGradient(0,0,e,0);l.addColorStop(0,"rgba(0,0,0,0.38)"),l.addColorStop(.3,"rgba(0,0,0,0.05)"),l.addColorStop(.5,"rgba(255,255,220,0.10)"),l.addColorStop(.7,"rgba(0,0,0,0.05)"),l.addColorStop(1,"rgba(0,0,0,0.38)"),s.fillStyle=l,s.fillRect(0,0,e,t);for(let d=0;d<e*t/60;d++){let f=r()*e,g=r()*t;s.fillStyle=r()<.5?`rgba(0,0,0,${.03+r()*.05})`:`rgba(255,255,200,${.02+r()*.04})`,s.fillRect(f,g,1+r()*2,1+r()*3)}let h=i.veinCol||"rgba(225,240,170,0.45)";if(s.strokeStyle=h,s.lineCap="round",i.veins==="parallel"){for(let d=-3;d<=3;d++){s.lineWidth=d===0?1.6:.8,s.globalAlpha=d===0?.9:.5,s.beginPath();for(let f=0;f<=a;f++){let g=f/a,y=i.width(g)*(e/2-2),p=e/2+d/4*y,m=t-2-g*(t-4);f===0?s.moveTo(p,m):s.lineTo(p,m)}s.stroke()}s.globalAlpha=.25,s.lineWidth=.6;for(let d=4;d<t;d+=7+r()*6){let f=1-d/t,g=i.width(f)*(e/2-2);s.beginPath(),s.moveTo(e/2-g,d),s.lineTo(e/2+g,d+(r()-.5)*2),s.stroke()}}else{if(s.globalAlpha=.95,s.lineWidth=i.midrib||4,s.beginPath(),s.moveTo(e/2,t),s.lineTo(e/2,t*.02),s.stroke(),s.globalAlpha=.6,s.lineWidth=Math.max(1,(i.midrib||4)*.35),i.veins==="arcuate")for(let f of[.38,.7])for(let g of[-1,1]){s.beginPath();for(let y=0;y<=a;y++){let p=i.bladeStart+y/a*(1-i.bladeStart),m=i.width(p)*(e/2-2)*f,x=e/2+g*m,M=t-2-p*(t-4);y===0?s.moveTo(x,M):s.lineTo(x,M)}s.stroke()}s.lineWidth=Math.max(.8,(i.midrib||4)*.28),s.globalAlpha=i.veins==="arcuate"?.3:.55;let d=i.veinStep||18;for(let f=t*(1-(i.bladeStart||0))-6;f>t*.04;f-=d*(.8+r()*.4)){let g=1-f/t,y=i.width(g)*(e/2-2);for(let p of[-1,1])s.beginPath(),s.moveTo(e/2,f),s.quadraticCurveTo(e/2+p*y*.5,f-d*.4,e/2+p*y*.95,f-d*1.5),s.stroke()}}s.globalAlpha=1,s.lineWidth=3,s.strokeStyle="rgba(20,30,10,0.35)",o(),s.stroke();for(let d=0;d<(i.spots||0);d++)s.fillStyle=`rgba(${90+r()*40},${70+r()*30},20,${.25+r()*.3})`,s.beginPath(),s.ellipse(r()*e,r()*t,1+r()*4,1+r()*3,0,0,Math.PI*2),s.fill();s.restore();let u=new Bt(n);return u.colorSpace=It,u.anisotropy=8,u}var K0={val:()=>ws({W:64,H:512,seed:3,width:i=>i<.97?1:Math.sqrt(Math.max(0,1-((i-.97)/.03)**2)),cols:["#3d6a24","#5d9a34","#86b347"],veins:"parallel",spots:6,veinCol:"rgba(200,235,150,0.5)"}),sword:()=>ws({W:256,H:512,seed:5,bladeStart:.34,width:i=>i<.34?.07:.07+.93*Math.pow(Math.sin(Math.PI*Math.min(1,(i-.34)/.66)*.98),.8)*(1-Math.pow((i-.34)/.66,3)*.2),cols:["#5b7a2a","#3f7a2a","#5a9a38"],veins:"arcuate",midrib:5,veinStep:22,spots:4}),crypt:()=>ws({W:256,H:512,seed:7,bladeStart:.3,wave:.08,waveF:45,width:i=>i<.3?.06:.06+.94*Math.pow(Math.sin(Math.PI*Math.min(1,(i-.3)/.7)),.7),cols:["#5a4a2a","#4d5a2a","#6a6a30"],veins:"pinnate",midrib:4,veinStep:26,veinCol:"rgba(170,120,90,0.55)"}),anubias:()=>ws({W:256,H:384,seed:9,bladeStart:.28,width:i=>i<.28?.06:.06+.94*Math.pow(Math.sin(Math.PI*Math.min(1,(i-.28)/.72)),.55)*(1-.15*((i-.28)/.72)),cols:["#1f3a18","#244a1c","#2c5822"],veins:"pinnate",midrib:5,veinStep:16,veinCol:"rgba(120,170,90,0.4)",spots:3}),fern:()=>ws({W:128,H:512,seed:11,bladeStart:.06,wave:.06,waveF:60,width:i=>.1+.9*Math.pow(Math.sin(Math.PI*Math.min(1,i*1.05)),.6),cols:["#2e4e1e","#3a6626","#4c7a2e"],veins:"pinnate",midrib:3,veinStep:11,veinCol:"rgba(170,210,120,0.45)",spots:5}),stem:()=>ws({W:64,H:192,seed:13,width:i=>.12+.88*Math.pow(Math.sin(Math.PI*Math.min(1,i*1.02)),.7),cols:["#d0d8c0","#e0e6cc","#ecefdc"],veins:"pinnate",midrib:2,veinStep:14,veinCol:"rgba(255,255,240,0.5)"}),carpet:()=>ws({W:64,H:64,seed:15,width:i=>Math.sqrt(Math.max(0,1-((i-.5)/.5)**2))*.98,cols:["#4a8a2a","#5fa834","#79c046"],veins:"pinnate",midrib:1.5,veinStep:12}),float:()=>ws({W:64,H:64,seed:17,width:i=>Math.sqrt(Math.max(0,1-((i-.5)/.5)**2))*.98,cols:["#4f8a2e","#6aa63c","#7ab448"],veins:"pinnate",midrib:1.5,veinStep:10})};function na({len:i,wid:e,segs:t=8,bend:n=.3,fold:s=.15,twist:r=0,taper:a=null}){let o=[],c=[],l=[];for(let u=0;u<=t;u++){let d=u/t,f=e*(a?a(d):1),g=r*d,y=n*d*1.6,p=i*d*(y>.001?Math.sin(y)/y:1),m=i*d*(y>.001?(1-Math.cos(y))/y:0);for(let x=0;x<3;x++){let v=(x-1)*f/2,A=x===1?-s*f:0;o.push(v*Math.cos(g)-A*Math.sin(g),p,m+v*Math.sin(g)+A*Math.cos(g)),c.push(x/2,d)}}for(let u=0;u<t;u++)for(let d=0;d<2;d++){let f=u*3+d;l.push(f,f+1,f+3,f+1,f+4,f+3)}let h=new Be;return h.setAttribute("position",new Te(o,3)),h.setAttribute("uv",new Te(c,2)),h.setIndex(l),h.computeVertexNormals(),h}var $i=class{constructor(){this.geos=[]}add(e,t,n,s){let r=e.attributes.position.count,a=new Float32Array(r*2),o=new Float32Array(r*3);for(let c=0;c<r;c++)a[c*2]=t,a[c*2+1]=n,o[c*3]=s.r,o[c*3+1]=s.g,o[c*3+2]=s.b;e.setAttribute("aSway",new rt(a,2)),e.setAttribute("color",new rt(o,3)),this.geos.push(e)}mesh(e,t={}){var r,a;if(!this.geos.length)return null;let n=fn(new me({map:e,vertexColors:!0,side:Xe,alphaTest:.45,roughness:(r=t.roughness)!=null?r:.55,metalness:0}),{sway:!0,glow:(a=t.glow)!=null?a:.14});n.shadowSide=Xe;let s=new U(Qt(this.geos),n);return s.castShadow=!0,s.receiveShadow=!0,s}},ed=(i,e,t,n)=>Math.atan2(-i*.6,-e-.1)+(t()-.5)*n,Gc=(i,e=0,t=0)=>new ee().setHSL(.25+e+(i()-.5)*.03,.15,.5).lerp(new ee(1,1,1),.75).multiplyScalar(.85+i()*.3+t);function j0(i){let{sandY:e,SURF:t,lite:n}=i,s=Q0(2024),r=new Ee,a=n?.55:1,o=new $i;for(let[j,te,le]of[[-1.72,-.68,26],[-.85,-.82,18],[.15,-.86,20],[1.05,-.84,16],[1.86,-.66,22]])for(let we=0;we<Math.round(le*a);we++){let Ie=j+(s()-.5)*.4,q=te+(s()-.5)*.22,ie=e(Ie,q)-.02,ve=t-ie-.05,ue=Math.min(ve*1.08,.8+s()*1.4),Se=na({len:ue,wid:.03+s()*.018,segs:16,bend:.1+s()*.3+(ue>ve*.9?.45:0),fold:.12,twist:(s()-.5)*3});Se.rotateY(ed(Ie,q,s,2.2)),Se.translate(Ie,ie,q),o.add(Se,ie,.03+s()*.02,Gc(s,(s()-.5)*.04))}let c=new $i,l=new $i,h=(j,te,le,we,Ie,q,ie,ve,ue=0)=>{let Se=e(te,le)-.02;for(let Ne=0;Ne<we;Ne++){let Ve=Ne/we,ht=Ie[0]+s()*(Ie[1]-Ie[0])*(1-Ve*.4),Oe=na({len:ht,wid:q*(.8+s()*.4),segs:10,bend:ie[0]+s()*(ie[1]-ie[0])+(1-Ve)*.3,fold:.2,twist:(s()-.5)*.5});Oe.rotateX(-ue*(1-Ve)),Oe.rotateY(Ne*2.399+s()*.3),Oe.translate(te+(s()-.5)*.03,Se,le+(s()-.5)*.03),j.add(Oe,Se,ve,Gc(s,(s()-.5)*.03,-.1*Ve))}};h(c,-.72,-.32,Math.round(20*a)+4,[.45,.85],.17,[.5,.9],.02),h(c,1.5,-.2,Math.round(14*a)+4,[.35,.65],.14,[.6,1],.02);for(let[j,te]of[[.45,-.05],[-1.25,.15],[1.05,.2],[-.05,.15]])h(l,j,te,Math.round(9*a)+3,[.16,.3],.085,[.6,1.1],.015);let u=new $i,d=new $i;for(let[j,te,le,we]of i.anubiasSpots)for(let Ie=0;Ie<Math.round(we*a)+2;Ie++){let q=na({len:.16+s()*.1,wid:.11+s()*.03,segs:6,bend:.5+s()*.6,fold:.12});q.rotateX(-.25),q.rotateY(s()*Math.PI*2),q.translate(j+(s()-.5)*.12,te,le+(s()-.5)*.08),u.add(q,te,.008,Gc(s,0,-.05))}for(let[j,te,le,we]of i.fernSpots)for(let Ie=0;Ie<Math.round(we*a)+2;Ie++){let q=na({len:.25+s()*.25,wid:.06+s()*.02,segs:9,bend:.5+s()*.7,fold:.18,twist:(s()-.5)*.6});q.rotateX(-.3+s()*.2),q.rotateY(ed(j,le,s,3.5)),q.translate(j+(s()-.5)*.08,te,le+(s()-.5)*.06),d.add(q,te,.02,Gc(s))}let f=new $i,g=new $i,y=[[-1.3,-.45,18],[1.9,-.25,10],[-.25,-.75,10]];for(let[j,te,le]of y)for(let we=0;we<Math.round(le*a)+2;we++){let Ie=j+(s()-.5)*.32,q=te+(s()-.5)*.22,ie=e(Ie,q)-.02,ve=Math.min(t-ie-.08,.6+s()*.9),ue=s()*.2,Se=na({len:ve,wid:.008,segs:8,bend:ue,fold:0}),Ne=ed(Ie,q,s,2.5);Se.rotateY(Ne),Se.translate(Ie,ie,q),g.add(Se,ie,.03,new ee(.6,.45,.35));for(let Ve=.06;Ve<ve;Ve+=.04+s()*.012){let ht=Ve/ve,Oe=ue*ht*1.6,Nt=ve*ht*(Math.abs(Oe)>.001?Math.sin(Oe)/Oe:1),H=ve*ht*(Math.abs(Oe)>.001?(1-Math.cos(Oe))/Oe:0),rn=new b(0,Nt,H).applyAxisAngle(new b(0,1,0),Ne);for(let je=0;je<4;je++){let Ze=na({len:.06+.03*Math.sin(Math.PI*Math.min(1,ht*1.3)),wid:.022,segs:3,bend:.4,fold:.1});Ze.rotateX(.75+(1-ht)*.35),Ze.rotateY(je*Math.PI/2+Ve*7),Ze.translate(Ie+rn.x,ie+rn.y,q+rn.z);let De=Math.min(1,Math.max(0,(ht-.55)/.35)),bt=new ee(.36,.62,.2).lerp(new ee(.95,.32,.26),De).multiplyScalar(.85+s()*.3);f.add(Ze,ie,.03,bt)}}}let p={};for(let j in K0)p[j]=K0[j]();for(let[j,te,le]of[[o,p.val,{glow:.2,roughness:.6}],[c,p.sword,{glow:.12,roughness:.45}],[l,p.crypt,{glow:.08,roughness:.5}],[u,p.anubias,{glow:.03,roughness:.3}],[d,p.fern,{glow:.08,roughness:.5}],[f,p.stem,{glow:.16,roughness:.55}],[g,p.stem,{glow:.05}]]){let we=j.mesh(te,le);we&&r.add(we)}let m=n?2200:6e3,x=new qt(.042,.042);x.rotateX(-Math.PI/2);let M=fn(new me({map:p.carpet,alphaTest:.45,side:Xe,roughness:.6}),{glow:.06}),v=new dn(x,M,m),A=new Ue,S=new ft,R=new b,C=new b,w=new Lt,_=new ee,I=i.carpetPatches;for(let j=0;j<m;j++){let te=I[j%I.length],le=s()*Math.PI*2,we=Math.pow(s(),.7)*te[2],Ie=te[0]+Math.cos(le)*we,q=Math.min(i.TD/2-.03,te[1]+Math.sin(le)*we*.55),ie=s()*s()*.035;w.set((s()-.5)*1.1,s()*6.28,(s()-.5)*1.1),S.setFromEuler(w);let ve=.7+s()*.7;A.compose(C.set(Ie,e(Ie,q)+.006+ie,q),S,R.set(ve,ve,ve)),v.setMatrixAt(j,A),v.setColorAt(j,_.setRGB(1,1,1).multiplyScalar(.55+ie*12+s()*.25))}v.receiveShadow=!0,r.add(v);let z=n?500:1400,B=new dn(new Si(.03,1),fn(new me({roughness:1})),z);for(let j=0;j<z;j++){let te=I[j%I.length],le=s()*Math.PI*2,we=Math.pow(s(),.8)*te[2]*.92,Ie=te[0]+Math.cos(le)*we,q=Math.min(i.TD/2-.04,te[1]+Math.sin(le)*we*.55);w.set(0,s()*6.28,0),S.setFromEuler(w);let ie=.8+s()*.8;A.compose(C.set(Ie,e(Ie,q)+.004,q),S,R.set(ie*1.4,ie*.45,ie*1.4)),B.setMatrixAt(j,A),B.setColorAt(j,_.setHSL(.26+s()*.05,.55,.07+s()*.05))}B.receiveShadow=!0,r.add(B);let O=n?50:120,J=new Ei(.035,10);J.rotateX(-Math.PI/2);let Z=fn(new me({map:p.float,alphaTest:.45,side:Xe,roughness:.4}),{glow:.1}),se=new dn(J,Z,O),W=[];for(let j=0;j<O;j++){let te=j%3===0?[1.6,-.5]:[-1.55,-.55],le=s()*6.28,we=Math.sqrt(s())*.42;W.push({x:te[0]+Math.cos(le)*we,z:te[1]+Math.sin(le)*we*.7,r:s()*6.28,k:.6+s()*.8,ph:s()*6.28}),se.setColorAt(j,_.setRGB(1,1,1).multiplyScalar(.8+s()*.3))}return se.castShadow=!0,se.userData.leaves=W,r.add(se),{group:r,floaters:se}}function ep(i,e,t,n,s){let r=new Ue,a=new ft,o=new b,c=new b,l=new Lt;i.userData.leaves.forEach((h,u)=>{let d=Math.max(-n/2+.05,Math.min(n/2-.05,h.x+Math.sin(e*.1+h.ph)*.04)),f=Math.max(-s/2+.05,Math.min(s/2-.05,h.z+Math.cos(e*.08+h.ph)*.03));l.set(Math.sin(e*.7+h.ph)*.06,h.r+e*.02,Math.cos(e*.6+h.ph)*.06),a.setFromEuler(l),r.compose(c.set(d,t+.004,f),a,o.set(h.k,h.k,h.k)),i.setMatrixAt(u,r)}),i.instanceMatrix.needsUpdate=!0}var td=[{id:"chest",icon:"\u{1F4B0}",name:"\uBCF4\uBB3C\uC0C1\uC790",price:800,desc:"\uAC00\uB054 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uBA70 \uACF5\uAE30\uBC29\uC6B8\uC774 \uBFDC\uC5B4\uC838 \uB098\uC640\uC694. \uC548\uC5D0\uB294 \uAE08\uD654\uAC00 \uBC18\uC9DD!"},{id:"castle",icon:"\u{1F3F0}",name:"\uBC14\uC704 \uC131",price:1200,desc:"\uD0D1 \uC138 \uAC1C\uC640 \uC131\uBB38\uC774 \uC788\uB294 \uB3CC \uC131. \uC791\uC740 \uBB3C\uACE0\uAE30\uAC00 \uC131\uBB38\uC744 \uB4DC\uB098\uB4E4\uC5B4\uC694"},{id:"wreck",icon:"\u26F5",name:"\uCE68\uBAB0\uC120",price:2500,desc:"\uC774\uB07C \uB080 \uB09C\uD30C\uC120. \uBD80\uB7EC\uC9C4 \uB3DB\uB300\uC640 \uB4DC\uB7EC\uB09C \uB291\uACE8"},{id:"amphora",icon:"\u{1F3FA}",name:"\uACE0\uB300 \uD56D\uC544\uB9AC",price:600,desc:"\uBC18\uCBE4 \uBAA8\uB798\uC5D0 \uBB3B\uD78C \uD14C\uB77C\uCF54\uD0C0 \uD56D\uC544\uB9AC"},{id:"diver",icon:"\u{1F93F}",name:"\uC7A0\uC218\uBD80 \uC778\uD615",price:1500,desc:"\uD669\uB3D9 \uD5EC\uBA67 \uC7A0\uC218\uBD80. \uD5EC\uBA67\uC5D0\uC11C \uC228\uC26C\uB4EF \uAE30\uD3EC\uAC00 \uC62C\uB77C\uC640\uC694"},{id:"coral",icon:"\u{1FAB8}",name:"\uC0B0\uD638\uC640 \uC870\uAC1C",price:900,desc:"\uAC00\uC9C0 \uC0B0\uD638, \uB1CC \uC0B0\uD638, \uAC00\uB9AC\uBE44 \uAECD\uB370\uAE30 \uC138\uD2B8"},{id:"arch",icon:"\u{1F309}",name:"\uB3CC \uC544\uCE58",price:700,desc:"\uBB3C\uACE0\uAE30\uAC00 \uC9C0\uB098\uB2E4\uB2C8\uB294 \uC790\uC5F0\uC11D \uC544\uCE58"},{id:"curtain",icon:"\u{1FAE7}",name:"\uAE30\uD3EC \uCEE4\uD2BC",price:500,desc:"\uB4A4\uCABD \uBC14\uB2E5\uC5D0\uC11C \uAE30\uD3EC\uAC00 \uCEE4\uD2BC\uCC98\uB7FC \uC62C\uB77C\uC640\uC694"},{id:"led_moon",icon:"\u{1F319}",name:"\uB2EC\uBE5B LED",price:1e3,theme:!0,desc:"\uC870\uBA85\uC744 \uD478\uB978 \uB2EC\uBE5B\uC73C\uB85C \uBC14\uAFD4\uC694"},{id:"sand_black",icon:"\u2B1B",name:"\uD751\uC0AC \uBC14\uB2E5\uC7AC",price:700,theme:!0,desc:"\uBC14\uB2E5 \uBAA8\uB798\uB97C \uAC80\uC740 \uD654\uC0B0\uC0AC\uB85C \uBC14\uAFD4\uC694. \uBB3C\uACE0\uAE30 \uC0C9\uC774 \uB354 \uB3CB\uBCF4\uC5EC\uC694"},{id:"bg_ocean",icon:"\u{1F30A}",name:"\uC2EC\uD574 \uBC30\uACBD \uD544\uB984",price:800,theme:!0,desc:"\uB4B7\uBA74\uC744 \uAE4A\uC740 \uBC14\uB2E4 \uADF8\uB9BC\uC73C\uB85C \uBC14\uAFD4\uC694"}];var en=i=>fn(new me(i));function t_(i){return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i}function Wc(i,e,t=1){let n=i.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),a=n.getY(s),o=n.getZ(s),c=Math.sin(r*37+t)*Math.sin(a*41+t*2)*Math.sin(o*29+t*3)+.5*Math.sin(r*83+a*61+o*47+t),l=1+c*e;n.setXYZ(s,r*l,a*(1+c*e*.5),o*l)}return i.computeVertexNormals(),i}function n_(i){let e=new Ee,t=en({map:i.barkMap,color:"#8a5a34",roughness:.8}),n=en({color:"#c9a24a",roughness:.35,metalness:.85}),s=en({color:"#ffd35a",roughness:.25,metalness:1,emissive:"#6b4a00",emissiveIntensity:.35}),r=.26,a=.13,o=.17,c=new U(new $e(r,a,o),t);c.position.y=a/2,e.add(c);for(let p of[-r/2+.03,0,r/2-.03]){let m=new U(new $e(.018,a+.004,o+.006),n);m.position.set(p,a/2,0),e.add(m)}let l=[];for(let p=0;p<26;p++){let m=new ze(.016,.016,.004,12);m.rotateX((Math.random()-.5)*1.2),m.rotateZ((Math.random()-.5)*1.2),m.translate((Math.random()-.5)*(r-.05),a-.01+Math.random()*.025,(Math.random()-.5)*(o-.05)),l.push(m)}e.add(new U(Qt(l),s));let h=new Ee;h.position.set(0,a,-o/2),e.add(h);let u=new ze(o/2,o/2,r,16,1,!1,0,Math.PI);u.rotateZ(Math.PI/2),u.rotateX(-Math.PI/2),u.translate(0,0,o/2);let d=new U(u,t);h.add(d);for(let p of[-r/2+.03,0,r/2-.03]){let m=new Sn(o/2+.003,.008,6,16,Math.PI);m.rotateY(Math.PI/2),m.translate(p,0,o/2),h.add(new U(m,n))}let f=new U(new $e(.035,.04,.012),n);f.position.set(0,a-.01,o/2+.004),e.add(f);let g=Math.random()*6,y=!1;return e.userData.update=(p,m)=>{g+=p;let x=g%9,M=x<6?0:x<6.6?(x-6)/.6:x<8.2?1:1-(x-8.2)/.8;h.rotation.x=-M*1.05,M>.6&&!y&&(y=!0,m.emit(e.localToWorld(new b(0,a+.05,0)),26,.08)),M===0?y=!1:M>.9&&Math.random()<p*8&&m.emit(e.localToWorld(new b((Math.random()-.5)*.15,a+.04,0)),1,.05)},e}function i_(i){let e=new Ee,t=en({map:i.rockMap,normalMap:i.rockNormal,color:"#b4ab9c",roughness:.95}),n=en({color:"#7a3a2c",roughness:.8}),s=en({color:"#0d0f10",roughness:1}),r=[],a=(l,h,u,d)=>{r.push(Wc(new ze(u*.92,u,d,14,6),.03,l*10).translate(l,d/2,h));for(let g=0;g<8;g++){let y=g/8*Math.PI*2;r.push(new $e(u*.32,u*.32,u*.3).rotateY(-y).translate(l+Math.cos(y)*u*.85,d+u*.14,h+Math.sin(y)*u*.85))}let f=new U(new Vn(u*1.1,u*2.2,14),n);f.position.set(l,d+u*1.4,h),e.add(f);for(let g=0;g<2;g++){let y=new U(new $e(u*.22,u*.4,.02),s);y.position.set(l,d*(.45+g*.3),h+u*.95),e.add(y)}};a(-.17,-.02,.075,.42),a(.17,-.02,.075,.36),a(0,-.12,.09,.55),r.push(Wc(new $e(.32,.22,.12,8,6,3),.025,3).translate(0,.11,0));for(let l=0;l<6;l++)r.push(new $e(.03,.03,.03).translate(-.135+l*.054,.235,.05));e.add(new U(Qt(r),t));let o=new U(new ze(.045,.045,.02,14,1,!1,0,Math.PI),s);o.rotation.set(Math.PI/2,0,Math.PI/2),o.position.set(0,.06,.062),o.scale.set(1,1,1.4);let c=new U(new $e(.09,.07,.02),s);return c.position.set(0,.035,.062),e.add(o,c),e}function s_(i){let e=new Ee,t=en({map:i.barkMap,color:"#6e5a44",roughness:.9}),n=en({map:i.barkMap,color:"#4f6a3a",roughness:1}),s=.95,r=20,a=10,o=[],c=[],l=[];for(let y=0;y<=r;y++){let p=y/r,m=Math.pow(Math.sin(Math.PI*Math.min(.97,Math.max(.03,p*.92+.04))),.6);for(let x=0;x<=a;x++){let M=Math.PI*(x/a),v=p>.82?Math.max(0,Math.sin(x*2.3)*.5+.2)*(p-.82)*4:0;o.push((p-.5)*s,-Math.sin(M)*.17*m+.17-v*.1,Math.cos(M)*.17*m),c.push(p*4,x/a)}}for(let y=0;y<r;y++)for(let p=0;p<a;p++){let m=y*(a+1)+p,x=m+a+1;l.push(m,x,m+1,x,x+1,m+1)}let h=new Be;h.setAttribute("position",new Te(o,3)),h.setAttribute("uv",new Te(c,2)),h.setIndex(l),h.computeVertexNormals();let u=new U(h,en({map:i.barkMap,color:"#6e5a44",roughness:.9,side:Xe}));e.add(u);for(let y=0;y<4;y++){let p=new U(new Sn(.16,.012,5,12,Math.PI*(.8-y*.1)),t);p.rotation.set(Math.PI,Math.PI/2,0),p.position.set(s*.36+y*.05,.17,0),e.add(p)}for(let y=0;y<5;y++){let p=new U(new $e(.03,.015,.3),t);p.position.set(-.32+y*.13,.16,0),e.add(p)}let d=new U(new ze(.018,.024,.5,8),t);d.position.set(-.08,.38,0),d.rotation.z=.35,e.add(d);let f=new U(new ze(.01,.01,.34,6),t);f.position.set(-.16,.52,0),f.rotation.set(.3,0,1.4),e.add(f);let g=new U(Wc(new vt(.09,10,6,0,Math.PI*2,0,Math.PI/2),.25,4),n);return g.position.set(-.3,.17,.05),g.scale.set(1.6,.4,1.2),e.add(g),e.rotation.z=.14,e.userData.sink=.07,e}function r_(){let i=new Ee,e=en({color:"#b5663e",roughness:.85}),t=[],n=[[0,0],[.035,.005],[.07,.05],[.1,.14],[.105,.2],[.09,.27],[.05,.32],[.035,.36],[.034,.4],[.045,.41],[.04,.42],[.028,.415]];for(let[a,o]of n)t.push(new re(a,o));let s=new U(new Bs(t,24),e);s.material.side=Xe,i.add(s);for(let a of[-1,1]){let o=new U(new Sn(.045,.01,6,12,Math.PI*1.1),e);o.position.set(a*.045,.33,0),o.rotation.z=a>0?-.6:Math.PI+.6,i.add(o)}let r=new Ee;return i.rotation.z=1.42,i.position.set(.2,.05,0),r.add(i),r.rotation.y=.5,r.userData.sink=.03,r}function a_(i){let e=new Ee,t=en({color:"#c08a3e",roughness:.3,metalness:.9}),n=en({map:i.barkMap,color:"#8d8a70",roughness:.9}),s=en({color:"#10181c",roughness:.05,metalness:.2}),r=en({color:"#2a2622",roughness:.6}),a=new U(new wi(.06,.11,4,12),n);a.position.y=.21,e.add(a);for(let u of[-1,1]){let d=new U(new wi(.03,.1,4,8),n);d.position.set(u*.032,.085,0);let f=new U(new $e(.045,.03,.07),r);f.position.set(u*.032,.015,.01);let g=new U(new wi(.022,.1,4,8),n);g.position.set(u*.08,.22,.02),g.rotation.z=u*.35,g.rotation.x=-.4,e.add(d,f,g)}let o=new U(new ze(.07,.075,.03,16),t);o.position.y=.3;let c=new U(new vt(.07,18,14),t);c.position.y=.36,e.add(o,c);for(let[u,d,f]of[[0,.365,.066],[.06,.36,.03],[-.06,.36,.03]]){let g=new U(new ze(.022,.022,.012,14),s);g.position.set(u,d,f),g.lookAt(new b(u*2,d,f*2).add(new b(0,0,0))),g.rotateX(Math.PI/2);let y=new U(new Sn(.024,.005,6,14),t);y.position.copy(g.position),y.lookAt(u*3,d,f*3),e.add(g,y)}let l=new U(new Kn(new fi([new b(0,.4,-.05),new b(0,.46,-.14),new b(.02,.3,-.24),new b(.05,.02,-.3)]),20,.008,6),en({color:"#3a3a36",roughness:.7}));e.add(l);let h=Math.random()*3;return e.userData.update=(u,d)=>{h+=u,h%3.2<.5&&Math.random()<u*14&&d.emit(e.localToWorld(new b(0,.43,0)),1,.01)},e.rotation.y=-.4,e}function o_(){let i=new Ee,e=en({color:"#e27b62",roughness:.75}),t=en({color:"#8e5aa8",roughness:.8}),n=en({color:"#eadcc6",roughness:.5}),s=[],r=(l,h,u,d,f)=>{let g=l.clone().addScaledVector(h,u),y=new ze(d*.75,d,u,7);y.translate(0,u/2,0),y.applyQuaternion(new ft().setFromUnitVectors(new b(0,1,0),h)),y.translate(l.x,l.y,l.z),s.push(y);let p=new vt(d*.78,7,5);if(p.translate(g.x,g.y,g.z),s.push(p),!(f<=0))for(let m=0;m<2;m++){let x=h.clone().add(new b((Math.random()-.5)*1.1,.35,(Math.random()-.5)*1.1)).normalize();r(g,x,u*.78,d*.72,f-1)}};r(new b(0,0,0),new b(0,1,0),.1,.022,3),r(new b(.05,0,.03),new b(.3,1,.1).normalize(),.07,.016,2),i.add(new U(Qt(s),e));let a=new vt(.08,28,18,0,Math.PI*2,0,Math.PI/2),o=a.attributes.position;for(let l=0;l<o.count;l++){let h=o.getX(l),u=o.getY(l),d=o.getZ(l),f=1+.06*Math.sin(h*90+Math.sin(d*60)*2.5);o.setXYZ(l,h*f,u*f*.8,d*f)}a.computeVertexNormals();let c=new U(a,t);c.position.set(-.13,0,.04),i.add(c);for(let[l,h,u]of[[.12,.08,.5],[.02,.13,-.8]]){let d=new vt(.035,16,6,0,Math.PI,0,Math.PI/2),f=d.attributes.position;for(let y=0;y<f.count;y++){let p=f.getX(y),m=f.getZ(y),x=Math.atan2(m,p);f.setY(y,f.getY(y)*.4+Math.abs(Math.sin(x*9))*.003)}d.computeVertexNormals();let g=new U(d,n);g.position.set(l,.002,h),g.rotation.y=u,i.add(g)}return i}function c_(i){let e=en({map:i.rockMap,normalMap:i.rockNormal,color:"#8f887c",roughness:.95}),t=Wc(new Sn(.17,.055,10,22,Math.PI),.12,7);t.scale(1,1.15,.9);let n=new U(t,e);n.rotation.y=.25;let s=new Ee;return s.add(n),s.userData.sink=.03,s}function l_(){let i=new Ee,e=new U(new ze(.014,.014,1.1,8),en({color:"#3d4240",roughness:.95}));return e.rotation.z=Math.PI/2,e.position.y=.012,i.add(e),i.userData.update=(t,n)=>{let s=Math.random()<t*60?1:0;for(let r=0;r<s;r++)n.emit(i.localToWorld(new b((Math.random()-.5)*1.05,.02,0)),1,.005)},i}var h_={chest:[-.48,.5,.35,1],castle:[-1.2,.3,.3,1],wreck:[1.05,.25,-.35,1],amphora:[.42,.56,0,1],diver:[1.75,.6,0,1],coral:[-1.8,.55,0,1],arch:[0,.66,0,1],curtain:[-.75,-.82,0,1]},u_={chest:n_,castle:i_,wreck:s_,amphora:r_,diver:a_,coral:o_,arch:c_,curtain:l_};function tp(i,e){let t=u_[i];if(!t)return null;let n=t_(t(e)),[s,r,a,o]=h_[i],c=new Ee;return c.add(n),c.position.set(s,e.sandY(s,r)-(n.userData.sink||.01),r),c.rotation.y=a,c.scale.setScalar(o),c.userData.update=n.userData.update,c}var ro=class i extends U{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Ut;let n=this,s=t.color!==void 0?new ee(t.color):new ee(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new _n,u=new b,d=new b,f=new b,g=new Ue,y=new b(0,0,-1),p=new ct,m=new b,x=new b,M=new ct,v=new Ue,A=this.camera,S=new Bn(r,a,{samples:l,type:Ti}),R=new Ht({name:c.name!==void 0?c.name:"unspecified",uniforms:Xs.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=S.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=v,this.material=R,this.onBeforeRender=function(C,w,_){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(d,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(d),g.extractRotation(_.matrixWorld),y.set(0,0,-1),y.applyMatrix4(g),y.add(f),x.subVectors(d,y),x.reflect(u).negate(),x.add(d),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(x),A.far=_.far,A.updateMatrixWorld(),A.projectionMatrix.copy(_.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=A.projectionMatrix;M.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],M.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],M.z=-1,M.w=(1+I.elements[10])/I.elements[14],p.multiplyScalar(2/p.dot(M)),I.elements[2]=p.x,I.elements[6]=p.y,I.elements[10]=p.z+1-o,I.elements[14]=p.w,n.visible=!1;let z=C.getRenderTarget(),B=C.xr.enabled,O=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(w,A),C.xr.enabled=B,C.shadowMap.autoUpdate=O,C.setRenderTarget(z);let J=_.viewport;J!==void 0&&C.state.viewport(J),n.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};ro.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var _t=4.2,ei=2.3,St=2,Rt=-ei/2,tn=ei/2-.14,ao=Rt-1.3;function Ln(i,e){return Rt+.17+(.5-e/St)*.24+Math.sin(i*2.1)*.03+Math.cos(e*3+i*1.3)*.02+Math.exp(-((i+1.5)**2+(e+.5)**2)*4)*.12+Math.exp(-((i-1.3)**2+(e+.5)**2)*3)*.14}function Zi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Yi(i,e=[1,1],t=!0){let n=new Bt(i);return t&&(n.colorSpace=It),n.wrapS=n.wrapT=ui,n.repeat.set(e[0],e[1]),n.anisotropy=8,n}function Ks(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function d_(){let e=Ks(21),t=Zi(512,512),n=t.getContext("2d"),s=Zi(512,512),r=s.getContext("2d");n.fillStyle="#b9a27c",n.fillRect(0,0,512,512),r.fillStyle="#606060",r.fillRect(0,0,512,512);let a=["#d8c6a2","#c9b089","#a88d66","#e9e0cc","#7d6a52","#5a5048","#cfa77a","#f2efe6","#8c7a66"];for(let o=0;o<26e3;o++){let c=e()*512,l=e()*512,h=.7+e()*e()*3.2;n.fillStyle=a[Math.floor(e()*a.length)],n.beginPath(),n.ellipse(c,l,h,h*(.6+e()*.4),e()*3,0,Math.PI*2),n.fill();let u=110+Math.round(h*30);r.fillStyle=`rgb(${u},${u},${u})`,r.beginPath(),r.ellipse(c,l,h,h*.8,0,0,Math.PI*2),r.fill()}for(let o=0;o<90;o++){let c=e()*512,l=e()*512,h=3+e()*5,u=30+e()*45;n.fillStyle=`hsl(${25+e()*20}, ${10+e()*20}%, ${u}%)`,n.beginPath(),n.ellipse(c,l,h,h*.7,e()*3,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.25)",n.beginPath(),n.ellipse(c-h*.3,l-h*.3,h*.35,h*.2,0,0,Math.PI*2),n.fill(),r.fillStyle="#e0e0e0",r.beginPath(),r.ellipse(c,l,h,h*.7,0,0,Math.PI*2),r.fill()}return{map:Yi(t,[3,1.5]),normal:(()=>{let o=$s(s,2.5);return o.repeat.set(3,1.5),o})()}}function nd(i,e,t){let r=Ks(t),a=Zi(1024,1024),o=a.getContext("2d"),c=e?8:1;for(let l=0;l<c;l++){let h=l*1024/c,u=1024/c,d=i?16+r()*8:24+r()*10;o.fillStyle=`hsl(${22+r()*8}, ${35+r()*15}%, ${d}%)`,o.fillRect(0,h,1024,u);for(let f=0;f<160;f++){let g=h+r()*u,y=2+r()*6,p=.004+r()*.01,m=r()*6;o.strokeStyle=`rgba(${r()<.5?"0,0,0":"255,220,170"},${.04+r()*.1})`,o.lineWidth=.6+r()*1.8,o.beginPath();for(let x=0;x<=1024;x+=16){let M=g+Math.sin(x*p+m)*y;x===0?o.moveTo(x,M):o.lineTo(x,M)}o.stroke()}for(let f=0;f<(e?1:3);f++){let g=r()*1024,y=h+u*(.2+r()*.6);for(let p=8;p>0;p--)o.strokeStyle=`rgba(30,15,5,${.08+p*.01})`,o.lineWidth=1.5,o.beginPath(),o.ellipse(g,y,p*5,p*1.8,0,0,Math.PI*2),o.stroke()}if(e){o.fillStyle="rgba(0,0,0,0.65)",o.fillRect(0,h,1024,2);let f=r()*1024;o.fillRect(f,h,2,u)}}return a}function f_(){let e=Ks(31),t=Xi(512,33,6,6),n=t.getContext("2d");for(let o=0;o<9e3;o++){let c=Math.round(e()<.5?40+e()*60:170+e()*80);n.fillStyle=`rgba(${c},${c},${c},${.2+e()*.4})`,n.fillRect(e()*512,e()*512,1+e()*2,1+e()*2)}n.lineCap="round";for(let o=0;o<40;o++){let c=e()*512,l=e()*512;n.strokeStyle=`rgba(20,20,20,${.25+e()*.35})`,n.lineWidth=.6+e()*1.4,n.beginPath(),n.moveTo(c,l);for(let h=0;h<8;h++)c+=(e()-.5)*30,l+=(e()-.5)*30,n.lineTo(c,l);n.stroke()}let s=Zi(512,512);s.getContext("2d").drawImage(t,0,0);let r=n.getImageData(0,0,512,512);for(let o=0;o<r.data.length;o+=4){let c=140+r.data[o]*.45;r.data[o]=c,r.data[o+1]=c*.98,r.data[o+2]=c*.94}n.putImageData(r,0,0);let a=$s(s,4);return a.repeat.set(2,2),{map:Yi(t,[2,2]),normal:a}}function p_(){let i=Xi(256,41,6,4),e=i.getContext("2d"),t=e.getImageData(0,0,256,256);for(let n=0;n<t.data.length;n+=4){let s=t.data[n]/255;t.data[n]=52+s*22,t.data[n+1]=46+s*20,t.data[n+2]=42+s*18}return e.putImageData(t,0,0),Yi(i,[6,3])}function m_(){let t=Ks(5),n=Zi(512,256),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,"#2b6f86"),r.addColorStop(.45,"#123f55"),r.addColorStop(1,"#061520"),s.fillStyle=r,s.fillRect(0,0,512,256),s.filter="blur(6px)";for(let o=0;o<60;o++){let c=t()*512,l=256*(.25+t()*.5);s.strokeStyle=`rgba(20,60,40,${.15+t()*.2})`,s.lineWidth=3+t()*6,s.beginPath(),s.moveTo(c,256),s.quadraticCurveTo(c+(t()-.5)*60,256-l*.6,c+(t()-.5)*40,256-l),s.stroke()}s.filter="none";let a=Xi(128,8,4,8);return s.globalAlpha=.12,s.globalCompositeOperation="overlay",s.drawImage(a,0,0,512,256),Yi(n)}function g_(){let t=Ks(13),n=Zi(512,256),s=n.getContext("2d");s.fillStyle="#4a3324",s.fillRect(0,0,512,256);for(let r=0;r<400;r++){let a=t()*256,o=40+t()*260,c=t()*512;s.strokeStyle=t()<.6?`rgba(20,10,4,${.25+t()*.4})`:`rgba(140,110,80,${.12+t()*.2})`,s.lineWidth=.8+t()*2.5,s.beginPath(),s.moveTo(c,a),s.bezierCurveTo(c+o*.3,a+(t()-.5)*8,c+o*.6,a+(t()-.5)*8,c+o,a+(t()-.5)*6),s.stroke()}return Yi(n,[3,1])}function y_(){let i=Zi(1024,512),e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#2b8fc4"),t.addColorStop(.45,"#0f4f86"),t.addColorStop(1,"#04172e"),e.fillStyle=t,e.fillRect(0,0,1024,512),e.globalCompositeOperation="lighter";for(let n=0;n<9;n++){let s=80+n*110+Math.random()*40,r=e.createLinearGradient(s,0,s+120,512);r.addColorStop(0,"rgba(160,220,255,0.18)"),r.addColorStop(1,"rgba(160,220,255,0)"),e.fillStyle=r,e.beginPath(),e.moveTo(s,0),e.lineTo(s+30+Math.random()*30,0),e.lineTo(s+200,512),e.lineTo(s+90,512),e.fill()}e.globalCompositeOperation="source-over";for(let n=0;n<2;n++){e.fillStyle=n?"rgba(3,18,34,0.95)":"rgba(10,40,70,0.7)",e.beginPath(),e.moveTo(0,512);for(let s=0;s<=1024;s+=16)e.lineTo(s,400-n*30+Math.sin(s*.013+n*3)*30+Math.sin(s*.051)*12+Math.random()*8-n*-60);e.lineTo(1024,512),e.fill()}e.fillStyle="rgba(180,220,255,0.35)";for(let n=0;n<40;n++){let s=600+Math.random()*260,r=150+Math.random()*90;e.beginPath(),e.ellipse(s,r,7,2.5,.1,0,Math.PI*2),e.fill()}return Yi(i)}function v_(){let e=Zi(64,64),t=e.getContext("2d"),n=t.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,0.05)"),n.addColorStop(.7,"rgba(220,245,255,0.18)"),n.addColorStop(.88,"rgba(255,255,255,0.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),t.fillStyle="rgba(255,255,255,0.95)",t.beginPath(),t.ellipse(64*.36,64*.33,64*.1,64*.06,-.6,0,Math.PI*2),t.fill(),new Bt(e)}function x_(){let e=Zi(32,32),t=e.getContext("2d"),n=t.createRadialGradient(32/2,32/2,0,32/2,32/2,32/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,32,32),new Bt(e)}function M_(i,e,t){let n=Ks(e),s=new Si(i,5),r=s.attributes.position,a=[n()*9,n()*9,n()*9,n()*9],o=new Float32Array(r.count*3),c=new ee,l=new ee("#3f5a2a"),h=new ee("#2a2622"),u=new b;for(let d=0;d<r.count;d++){u.fromBufferAttribute(r,d).normalize();let f=Math.sin(u.x*3.1+a[0])*Math.sin(u.y*2.7+a[1])*Math.sin(u.z*3.3+a[2])*.22+Math.sin(u.x*9+u.z*7+a[3])*.04+Math.sin(u.y*13+u.x*11)*.025;f+=Math.round(u.y*5+Math.sin(u.x*4)*.4)*.012;let g=i*(1+f),y=u.x*g*1.15,p=Math.max(u.y*g*.8,-i*.25),m=u.z*g;r.setXYZ(d,y,p,m);let x=.5+.5*Math.sin(u.y*22+Math.sin(u.x*5)*2);c.copy(t).multiplyScalar(.75+x*.35+f*.8),c.lerp(h,Math.max(0,-f*2.5)),u.y>.55&&c.lerp(l,Math.min(.75,(u.y-.55)*2.2*(.5+.5*Math.sin(u.x*6+a[0])))),o[d*3]=c.r,o[d*3+1]=c.g,o[d*3+2]=c.b}return s.setAttribute("color",new rt(o,3)),s.computeVertexNormals(),s}function Xc(i,e,t,n=8){let s=new fi(i),r=32,a=new Kn(s,r,1,n,!1),o=a.attributes.position,c=new b,l=new b;for(let h=0;h<=r;h++){let u=h/r;s.getPointAt(u,c);let d=e+(t-e)*u;for(let f=0;f<=n;f++){let g=h*(n+1)+f;l.fromBufferAttribute(o,g).sub(c).multiplyScalar(d*(.85+.3*Math.sin(f*2.3+h*.7))),o.setXYZ(g,c.x+l.x,c.y+l.y,c.z+l.z)}}return a.computeVertexNormals(),a}var __={name:"TIRShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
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
    }`},qc=class{constructor(e="medium"){this.q=e,this.scene=new Cn,this.scene.background=new ee("#07090b"),this.scene.fog=new Xr("#07090b",9,20),this.camera=new Ut(45,1,.1,100),this.yaw=0,this.pitch=.06,this.dist=5.6,this.target=new b(0,-.1,0),this.fovK=1,this.baseFov=45,this.warmed=!1,this.fishKey="",this.decor=new Map,this.decorKey="",this.fish=[],this.time=0,this.tankBox=new En(new b(-_t/2,Rt,-St/2),new b(_t/2,tn,St/2)),vs.uAquaSurf.value=tn,this.build()}build(){let e=this.scene,t=this.q==="low";e.add(new mi("#c8d8e0","#1a1410",.35));let n=new jn("#f2fbff",3.4);n.position.set(.35,6,.6),n.castShadow=!0,n.shadow.mapSize.set(t?512:1024,t?512:1024);let s=n.shadow.camera;s.left=-2.4,s.right=2.4,s.top=1.4,s.bottom=-1.4,s.near=3,s.far=9,n.shadow.bias=-6e-4,n.shadow.normalBias=.02,e.add(n),this.led=n;let r=this.spill=new gi("#7fd6ff",5,9,1.6);r.position.set(0,tn-.3,.4),e.add(r);let a=new gi("#ffb070",14,14,1.8);a.position.set(-4.5,2.4,3.5),e.add(a);let o=new U(new qt(30,12),new me({map:p_(),roughness:.95}));o.position.set(0,ao+6,-St/2-.45),o.receiveShadow=!0,e.add(o);let c=Yi(nd(!1,!0,3),[3,3]),l=new U(new qt(30,30),new me({map:c,roughness:.42,metalness:0}));l.rotation.x=-Math.PI/2,l.position.y=ao,e.add(l);let h=Yi(nd(!0,!1,7),[1,1]),u=nd(!0,!1,9),d=u.getContext("2d");d.fillStyle="rgba(0,0,0,0.85)",d.fillRect(u.width/2-3,0,6,u.height),d.strokeStyle="rgba(0,0,0,0.5)",d.lineWidth=6,d.strokeRect(14,14,u.width/2-28,u.height-28),d.strokeRect(u.width/2+14,14,u.width/2-28,u.height-28);let f=Yi(u),g=new me({map:h,roughness:.5}),y=new me({map:f,roughness:.45}),p=Rt-.06-ao,m=new U(new $e(_t+.5,p,St+.45),[g,g,g,g,y,g]);m.position.y=ao+p/2,m.receiveShadow=!0,e.add(m);let x=new me({color:"#b8b2a6",roughness:.25,metalness:1});for(let pe of[-.18,.18]){let k=new U(new wi(.018,.26,4,8),x);k.position.set(pe,ao+p*.62,(St+.45)/2+.035),e.add(k)}let M=new U(new $e(_t+.08,.03,St+.08),new me({color:"#0c0c0c",roughness:.9}));M.position.y=Rt-.045,e.add(M);let v=new U(new qt(_t,ei),fn(new me({map:m_(),roughness:.9})));this.backMat=v.material,this.backMap=v.material.map,v.position.z=-St/2+.005,v.receiveShadow=!0,e.add(v);let A=d_(),S=fn(new me({map:A.map,normalMap:A.normal,roughness:.95})),R=new qt(_t-.01,St-.01,90,44);R.rotateX(-Math.PI/2);let C=R.attributes.position;for(let pe=0;pe<C.count;pe++)C.setY(pe,Ln(C.getX(pe),C.getZ(pe)));R.computeVertexNormals(),this.sandMat=S;let w=new U(R,S);w.receiveShadow=!0,e.add(w);let _=this.skirtMat=fn(new me({map:A.map,roughness:1,color:"#a89880"})),I=(pe,k,ce,Y)=>{let de=[],ge=[],We=[];for(let dt=0;dt<=60;dt++){let pn=dt/60,kn=pe+(ce-pe)*pn,hr=k+(Y-k)*pn;if(de.push(kn,Rt,hr,kn,Ln(kn,hr),hr),ge.push(pn*3,0,pn*3,.35),dt<60){let Di=dt*2;We.push(Di,Di+2,Di+1,Di+1,Di+2,Di+3)}}let At=new Be;At.setAttribute("position",new Te(de,3)),At.setAttribute("uv",new Te(ge,2)),At.setIndex(We),At.computeVertexNormals();let an=new U(At,_);an.material.side=Xe,e.add(an)},z=_t/2-.004,B=St/2-.004;I(-z,B,z,B),I(-z,-B,-z,B),I(z,B,z,-B);let O=f_(),J=fn(new me({vertexColors:!0,map:O.map,normalMap:O.normal,normalScale:new re(1.4,1.4),roughness:.9}));[[-1.45,-.5,.42,"#7b766c"],[-1,-.7,.26,"#6f6a62"],[-1.75,.05,.2,"#837c70"],[1.3,-.5,.5,"#76726a"],[.75,-.72,.24,"#6a665e"],[1.8,.2,.18,"#8a8378"],[.25,.35,.12,"#7e786e"]].forEach(([pe,k,ce,Y],Q)=>{let de=new U(M_(ce,100+Q,new ee(Y)),J);de.position.set(pe,Ln(pe,k)-ce*.08,k),de.rotation.y=Q*1.7,de.castShadow=!0,de.receiveShadow=!0,e.add(de)});let se=fn(new me({map:g_(),roughness:.92,color:"#b59a84"})),W=[Xc([new b(-.9,Ln(-.9,-.3),-.3),new b(-.3,0+Rt+.5,-.55),new b(.3,Rt+1.05,-.7),new b(.6,Rt+1.5,-.82)],.1,.03),Xc([new b(-.3,Rt+.5,-.55),new b(-.55,Rt+.95,-.65),new b(-.5,Rt+1.35,-.8)],.05,.015),Xc([new b(.1,Rt+.85,-.65),new b(.45,Rt+.95,-.45),new b(.7,Rt+1.15,-.4)],.04,.012),Xc([new b(-.2,Ln(-.2,.1),.1),new b(.3,Rt+.36,-.1),new b(.7,Rt+.55,-.35)],.06,.02)];this.decorCtx={sandY:Ln,rockMap:O.map,rockNormal:O.normal,barkMap:se.map};let j=new U(Qt(W),se);j.castShadow=!0,j.receiveShadow=!0,e.add(j);let te=Ks(77),le=j0({sandY:Ln,SURF:tn,BOT:Rt,TW:_t,TD:St,lite:t,anubiasSpots:[[-1.45,Ln(-1.45,-.5)+.3,-.32,7],[1.3,Ln(1.3,-.5)+.36,-.28,9],[.75,Ln(.75,-.72)+.16,-.6,4]],fernSpots:[[-.3,Rt+.52,-.52,8],[.12,Rt+.88,-.64,6],[.62,Rt+.56,-.36,5]],carpetPatches:[[-.35,.5,.65],[.85,.55,.5],[-1.5,.6,.4],[1.75,.62,.32],[.25,.68,.4]]});e.add(le.group),this.floaters=le.floaters;let we=t?160:420,Ie=new dn(new Si(.03,1),fn(new me({roughness:.6})),we),q=new Ue,ie=new ft,ve=new b,ue=new b,Se=new ee,Ne=["#d8d0c0","#8a8278","#5d554c","#b49a78","#e8e4da","#6e5a48"];for(let pe=0;pe<we;pe++){let k=(te()-.5)*(_t-.1),ce=St/2-.05-te()*te()*1.2,Y=.4+te()*1.2;ie.setFromEuler(new Lt(te()*3,te()*6,te()*3)),q.compose(ue.set(k,Ln(k,ce),ce),ie,ve.set(Y,Y*.6,Y*.85)),Ie.setMatrixAt(pe,q),Ie.setColorAt(pe,Se.set(Ne[Math.floor(te()*Ne.length)]))}Ie.receiveShadow=!0,e.add(Ie);let Ve=new Qn({color:"#e8f6f8",roughness:.05,metalness:0,transparent:!0,opacity:.25,clearcoat:1}),ht=fn(new me({color:"#141716",roughness:.5})),Oe=new Ee,Nt=new U(new ze(.045,.045,1.25,16),Ve),H=new U(new ze(.025,.025,1.05,12),fn(new me({color:"#6a4a30",roughness:.6}))),rn=new U(new ze(.05,.05,.14,16),ht);rn.position.y=.68;let je=new U(new ze(.01,.01,.5,6),ht);je.position.y=.98,Oe.add(Nt,H,rn,je),Oe.position.set(1.88,tn-.6,-St/2+.09),Oe.rotation.z=.06,e.add(Oe);let Ze=new Ee,De=new U(new ze(.03,.03,ei,12),ht);De.position.y=.25;let bt=new U(new ze(.055,.055,.32,16),fn(new me({color:"#2b2f2c",roughness:.6})));bt.position.y=-ei/2+.55,Ze.add(De,bt),Ze.position.set(-1.92,0,-St/2+.1),e.add(Ze);let ke=$s(Xi(256,17,4,4),3);ke.repeat.set(3,1.5),this.ripple=ke;let P=new U(new qt(_t-.01,St-.01),new Qn({color:"#a9dce4",roughness:.03,metalness:0,transparent:!0,opacity:.35,normalMap:ke,normalScale:new re(.35,.35),side:Xe,depthWrite:!1,ior:1.33,specularIntensity:1}));P.rotation.x=-Math.PI/2,P.position.y=tn,P.renderOrder=6,e.add(P),this.surfTop=P,t||(this.tir=new ro(new qt(_t-.01,St-.01),{textureWidth:512,textureHeight:512,clipBias:.003,shader:__}),this.tir.material.transparent=!0,this.tir.material.depthWrite=!1,this.tir.rotation.x=Math.PI/2,this.tir.position.y=tn,this.tir.renderOrder=6,e.add(this.tir));let E=new Jt({color:"#dff6ff",transparent:!0,opacity:.35,depthWrite:!1});for(let[pe,k,ce,Y]of[[_t,0,St/2-.003,0],[_t,0,-St/2+.003,0],[St,-_t/2+.003,0,Math.PI/2],[St,_t/2-.003,0,Math.PI/2]]){let Q=new U(new qt(pe,.018),E);Q.position.set(k,tn-.005,ce),Q.rotation.y=Y,Q.renderOrder=7,e.add(Q)}this.rayMat=new Ht({uniforms:{uTime:vs.uAquaTime},transparent:!0,depthWrite:!1,blending:yn,side:Xe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec2 vUv;
        void main(){
          float edge = pow(sin(3.14159 * vUv.x), 2.0);
          float fall = pow(vUv.y, 1.6);
          float flick = 0.55 + 0.45 * sin(uTime * 0.6 + vUv.x * 7.0 + vUv.y * 2.0) * sin(uTime * 0.37 + vUv.x * 13.0);
          gl_FragColor = vec4(vec3(0.75, 0.95, 1.0) * edge * fall * flick * 0.075, 1.0);
        }`}),this.rays=new Ee;for(let pe=0;pe<9;pe++){let k=.18+te()*.45,ce=new U(new qt(k,tn-Rt-.15),this.rayMat);ce.position.set(-_t/2+.4+pe/8*(_t-.8)+(te()-.5)*.2,(tn+Rt)/2+.05,(te()-.5)*(St-.6)),ce.rotation.z=.12+(te()-.5)*.08,ce.renderOrder=8,this.rays.add(ce)}e.add(this.rays);let V=new U(new $e(_t+.04,ei+.04,St+.04),new Qn({color:"#eaf8f6",roughness:0,metalness:0,transparent:!0,opacity:.08,clearcoat:1,clearcoatRoughness:0,depthWrite:!1}));V.renderOrder=10,e.add(V);let ne=new Qn({color:"#7ec4ae",roughness:.05,transparent:!0,opacity:.55,depthWrite:!1}),ae=new me({color:"#0d0f0e",roughness:.6,transparent:!0,opacity:.85}),K=_t/2+.02,Re=ei/2+.02,fe=St/2+.02,xe=.035,st=(pe,k,ce,Y,Q,de,ge)=>{let We=new U(new $e(pe,k,ce),ge);We.position.set(Y,Q,de),We.renderOrder=11,e.add(We)};for(let pe of[-K,K])for(let k of[-fe,fe])st(xe,ei+.04,xe,pe,0,k,ne),st(.02,ei-.05,.02,pe-Math.sign(pe)*.03,0,k-Math.sign(k)*.03,ae);for(let pe of[-Re,Re]){for(let k of[-fe,fe])st(_t+.07,xe,xe,0,pe,k,ne);for(let k of[-K,K])st(xe,xe,St+.07,k,pe,0,ne)}for(let pe of[-fe+.03,fe-.03])st(_t-.02,.02,.02,0,Rt+.01,pe,ae);let oe=new me({color:"#1a1c1e",roughness:.35,metalness:.6}),be=new U(new $e(_t-.3,.05,.32),oe);be.position.set(0,ei/2+.3,.1),e.add(be);for(let pe of[-(_t-.3)/2,(_t-.3)/2]){let k=new U(new $e(.04,.28,.3),oe);k.position.set(pe+Math.sign(pe)*.15,ei/2+.16,.1),e.add(k)}let Fe=new U(new qt(_t-.4,.22),new Jt({color:"#ffffff"}));Fe.rotation.x=Math.PI/2,Fe.position.set(0,ei/2+.272,.1),e.add(Fe),this.bubbleN=70,this.bubblePos=new Float32Array(this.bubbleN*3),this.bubbleSize=new Float32Array(this.bubbleN),this.bubbleSeed=new Float32Array(this.bubbleN);for(let pe=0;pe<this.bubbleN;pe++)this.bubbleSeed[pe]=Math.random()*100,this.resetBubble(pe,!0);let Ge=new Be;Ge.setAttribute("position",new rt(this.bubblePos,3)),Ge.setAttribute("aSize",new rt(this.bubbleSize,1)),this.bubbleU={map:{value:v_()},uScale:{value:400}},this.bubbles=new On(Ge,new Ht({uniforms:this.bubbleU,transparent:!0,depthWrite:!1,vertexShader:`attribute float aSize; uniform float uScale;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map;
        void main(){ vec4 c = texture2D(map, gl_PointCoord); gl_FragColor = c; }`})),this.bubbles.renderOrder=9,this.bubbles.frustumCulled=!1,e.add(this.bubbles),this.dbN=160,this.dbPos=new Float32Array(this.dbN*3).fill(-50),this.dbSize=new Float32Array(this.dbN),this.dbSeed=new Float32Array(this.dbN).map(()=>Math.random()*100),this.dbNext=0;let _e=new Be;_e.setAttribute("position",new rt(this.dbPos,3)),_e.setAttribute("aSize",new rt(this.dbSize,1)),this.decorBubbles=new On(_e,this.bubbles.material),this.decorBubbles.renderOrder=9,this.decorBubbles.frustumCulled=!1,e.add(this.decorBubbles);let ot=t?120:300;this.speckPos=new Float32Array(ot*3);for(let pe=0;pe<ot;pe++)this.speckPos[pe*3]=(Math.random()-.5)*(_t-.1),this.speckPos[pe*3+1]=Rt+.3+Math.random()*(tn-Rt-.35),this.speckPos[pe*3+2]=(Math.random()-.5)*(St-.1);let Je=new Be;Je.setAttribute("position",new rt(this.speckPos,3)),this.specks=new On(Je,new Zn({size:.012,map:x_(),transparent:!0,opacity:.45,depthWrite:!1,color:"#e6f2e8"})),this.specks.frustumCulled=!1,e.add(this.specks)}emit(e,t=1,n=.03){for(let s=0;s<t;s++){let r=this.dbNext;this.dbNext=(this.dbNext+1)%this.dbN,this.dbPos[r*3]=e.x+(Math.random()-.5)*n*2,this.dbPos[r*3+1]=e.y+Math.random()*n,this.dbPos[r*3+2]=e.z+(Math.random()-.5)*n*2,this.dbSize[r]=.01+Math.random()*Math.random()*.03}}setDecor(e){let t=e.slice().sort().join("|");if(t===this.decorKey)return;this.decorKey=t;let n=new Set(e);for(let[o,c]of this.decor)n.has(o)||(this.scene.remove(c),c.traverse(l=>{l.isMesh&&(l.geometry.dispose(),l.material.dispose())}),this.decor.delete(o));for(let o of n){if(this.decor.has(o))continue;let c=tp(o,this.decorCtx);c&&(this.scene.add(c),this.decor.set(o,c))}let s=n.has("led_moon");this.led.color.set(s?"#9cc0ff":"#f2fbff"),this.led.intensity=s?2.6:3.4,this.spill.color.set(s?"#4f7cff":"#7fd6ff"),vs.uAquaColor.value.set(s?"#163a63":"#1f5f66");let r=n.has("sand_black");this.sandMat.color.set(r?"#3b3a3a":"#ffffff"),this.skirtMat.color.set(r?"#323030":"#a89880");let a=n.has("bg_ocean");a&&!this.oceanMap&&(this.oceanMap=y_()),this.backMat.map=a?this.oceanMap:this.backMap,this.backMat.needsUpdate=!0}resetBubble(e,t){let n=e%4!==3,s=n?-1.62:1.6,r=n?-.72:-.8;this.bubblePos[e*3]=s+(Math.random()-.5)*.06,this.bubblePos[e*3+1]=t?Rt+Math.random()*(tn-Rt):n?Ln(s,r)+.05:tn-.35-Math.random()*.1,this.bubblePos[e*3+2]=r+(Math.random()-.5)*.06,this.bubbleSize[e]=.012+Math.random()*Math.random()*.035}setFish(e){let t=e.map(n=>n.sp.id+":"+n.len.toFixed(1)).join("|");if(t!==this.fishKey){this.fishKey=t;for(let n of this.fish)this.scene.remove(n.group),yi(n);this.fish=e.map((n,s)=>{let r=Ai(n.sp,n.len);r.uniforms.uTintOn.value=2;let a=Math.min(1.35,Math.max(.3,.32+r.lenM*.45));return r.group.scale.setScalar(a),r.dispLen=a,r.index=s,r.flat=!!n.sp.shape.flat,r.group.position.copy(this.randomPoint(a,r.flat)),r.data={heading:Math.random()*6.28,target:this.randomPoint(a,r.flat),speed:.25+Math.random()*.2,pause:0},r.group.traverse(o=>{o.userData.fishIndex=s,o.isMesh&&(o.castShadow=!0)}),this.scene.add(r.group),r})}}randomPoint(e,t=!1){let n=(Math.random()-.5)*(_t-e-.4),s=(Math.random()-.5)*(St-.7),r=Ln(n,s)+.12+e*.08;return new b(n,t?r+Math.random()*.15:r+.1+Math.random()*(tn-.35-r),s)}resize(e,t){this.camera.aspect=e/t,this.baseFov=e/t<1.3?60:45,this.camera.fov=this.baseFov*this.fovK,this.camera.updateProjectionMatrix()}rotate(e,t){this.yaw=Math.max(-.9,Math.min(.9,this.yaw-e*.005)),this.pitch=Math.max(-.15,Math.min(.5,this.pitch+t*.004))}zoom(e,t,n){let s=Math.max(.5,Math.min(1.6,1+e));if(s<1&&t!==void 0){let r=new Qa;r.setFromCamera(new re(t,n),this.camera);let a=new b;this.camera.getWorldDirection(a);let o=new _n().setFromNormalAndCoplanarPoint(a,this.target),c=r.ray.intersectPlane(o,new b);c&&this.target.lerp(c,1-s)}if(s<1){let r=this.dist*s;r<this.minDist?(this.fovK=Math.max(.5,this.fovK*(r/this.minDist)**.8),this.dist=this.minDist):this.dist=r}else this.fovK<1?this.fovK=Math.min(1,this.fovK*s):this.dist=Math.min(9,this.dist*s),this.dist>4.6&&this.target.lerp(new b(0,-.1,0),Math.min(1,(s-1)*2.5));this.clampTarget()}pan(e,t,n){let s=2*this.dist*Math.tan(this.camera.fov*Math.PI/360)/n,r=new b().setFromMatrixColumn(this.camera.matrixWorld,0),a=new b().setFromMatrixColumn(this.camera.matrixWorld,1);this.target.addScaledVector(r,-e*s).addScaledVector(a,t*s),this.clampTarget()}resetView(){this.target.set(0,-.1,0),this.dist=5.6,this.fovK=1,this.yaw=0,this.pitch=.06}get zoomLevel(){return 5.6/this.dist/this.fovK}clampTarget(){let e=this.target;e.x=Math.max(-_t/2+.2,Math.min(_t/2-.2,e.x)),e.y=Math.max(Rt+.2,Math.min(tn-.1,e.y)),e.z=Math.max(-St/2+.2,Math.min(St/2-.2,e.z))}get minDist(){return 1.25}ensureEnv(e){if(this.envRT)return;let t=new ms(e);this.envRT=t.fromScene(new Vc,.04),t.dispose(),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.35}async precompile(e){this.ensureEnv(e),this.update(.016);try{await e.compileAsync(this.scene,this.camera)}catch{}}pick(e,t){let n=new Qa;n.setFromCamera(new re(e,t),this.camera);let s=n.intersectObjects(this.fish.map(r=>r.group),!0);return s.length?s[0].object.userData.fishIndex:-1}update(e){this.time+=e,vs.uAquaTime.value=this.time,this.ripple.offset.set(this.time*.02,this.time*.013),ep(this.floaters,this.time,tn,_t,St);for(let c of this.fish){let l=c.data,h=c.group.position,u=l.target;l.pause>0&&(l.pause-=e);let d=u.x-h.x,f=u.y-h.y,g=u.z-h.z,y=Math.hypot(d,g),m=Math.atan2(-g,d)-l.heading;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;l.heading+=Math.max(-1.2*e,Math.min(1.2*e,m));let x=l.pause>0?.03:l.speed*(.4+Math.min(1,y));h.x+=Math.cos(l.heading)*x*e,h.z-=Math.sin(l.heading)*x*e,h.y+=Math.max(-.15,Math.min(.15,f))*e;let M=_t/2-c.dispLen*.5-.1,v=St/2-c.dispLen*.3-.1;h.x=Math.max(-M,Math.min(M,h.x)),h.z=Math.max(-v,Math.min(v,h.z)),h.y=Math.max(Ln(h.x,h.z)+.1+c.dispLen*.06,Math.min(tn-.25,h.y)),c.group.rotation.y=l.heading,c.uniforms.uBend.value+=(Math.max(-.12,Math.min(.12,-m*.25))-c.uniforms.uBend.value)*Math.min(1,e*3),c.uniforms.uFreq.value=1,c.uniforms.uTime.value+=e*(l.pause>0?3:7),c.uniforms.uAmp.value=l.pause>0?.025:.055,y<.25&&(l.target=this.randomPoint(c.dispLen,c.flat),Math.random()<.3&&(l.pause=1+Math.random()*2))}for(let c=0;c<this.bubbleN;c++){let l=this.bubbleSize[c];this.bubblePos[c*3+1]+=e*(.3+l*14),this.bubblePos[c*3]+=Math.sin(this.time*6+this.bubbleSeed[c])*e*.06,this.bubblePos[c*3+2]+=Math.cos(this.time*5+this.bubbleSeed[c])*e*.04,this.bubblePos[c*3+1]>tn-.01&&this.resetBubble(c,!1)}this.bubbles.geometry.attributes.position.needsUpdate=!0;for(let c of this.decor.values())c.userData.update&&c.userData.update(e,this);for(let c=0;c<this.dbN;c++){if(this.dbPos[c*3+1]<-20)continue;let l=this.dbSize[c];this.dbPos[c*3+1]+=e*(.3+l*14),this.dbPos[c*3]+=Math.sin(this.time*6+this.dbSeed[c])*e*.06,this.dbPos[c*3+2]+=Math.cos(this.time*5+this.dbSeed[c])*e*.04,this.dbPos[c*3+1]>tn-.01&&(this.dbPos[c*3+1]=-50)}this.decorBubbles.geometry.attributes.position.needsUpdate=!0;for(let c=0;c<this.speckPos.length;c+=3)this.speckPos[c]+=Math.sin(this.time*.3+c)*e*.01,this.speckPos[c+1]+=Math.sin(this.time*.21+c*.7)*e*.008;this.specks.geometry.attributes.position.needsUpdate=!0;let t=this.camera,n=this.target,s=c=>t.position.set(n.x+Math.sin(this.yaw)*c*Math.cos(this.pitch),n.y+.25+Math.sin(this.pitch)*c,n.z+Math.cos(this.yaw)*c*Math.cos(this.pitch)),r=this.dist;s(r);let a=this.tankBox.clone().expandByScalar(.22);for(let c=0;c<60&&a.containsPoint(t.position);c++)s(r+=.05);t.lookAt(n);let o=this.baseFov*this.fovK;Math.abs(t.fov-o)>.01&&(t.fov=o,t.updateProjectionMatrix());for(let c of this.rays.children)c.rotation.y=this.yaw;if(vs.uAquaStart.value=this.tankBox.distanceToPoint(t.position),this.tir){let c=t.position.y<tn;this.tir.visible=c,this.surfTop.visible=!c,this.tir.material.uniforms.uTime.value=this.time}}render(e){this.ensureEnv(e),this.warmed=!0;let t=e.getDrawingBufferSize(this._sz||(this._sz=new re));if(this.tir){let n=Math.max(256,Math.floor(t.x*.5)),s=Math.max(128,Math.floor(t.y*.5)),r=this.tir.getRenderTarget();(r.width!==n||r.height!==s)&&r.setSize(n,s)}this.bubbleU.uScale.value=t.y/(2*Math.tan(this.camera.fov*Math.PI/360)),e.render(this.scene,this.camera)}};var Xn=()=>new b,$c=class{constructor(e){this.scene=e,this.segs=24,this.radial=8,this.length=2.5;let t=(this.segs+1)*(this.radial+1),n=new Float32Array(t*3),s=[],r=this.radial+1;for(let d=0;d<this.segs;d++)for(let f=0;f<this.radial;f++){let g=d*r+f,y=g+r;s.push(g,y,g+1,y,y+1,g+1)}this.geo=new Be,this.geo.setAttribute("position",new rt(n,3)),this.geo.setAttribute("normal",new rt(new Float32Array(t*3),3)),this.geo.setIndex(s),this.blankMat=new me({color:"#c8a45a",roughness:.35,metalness:.25}),this.blank=new U(this.geo,this.blankMat),this.blank.frustumCulled=!1,e.add(this.blank),this.handle=new U(new ze(.03,.026,.55,12),new me({color:"#a8835a",roughness:.95})),e.add(this.handle),this.reel=new Ee;let a=new U(new ze(.055,.055,.05,20),new me({color:"#30343a",metalness:.8,roughness:.3}));a.rotation.z=Math.PI/2,this.reel.add(a);let o=new U(new Sn(.056,.006,6,20),new me({color:"#c0c4c8",metalness:.9,roughness:.2}));o.rotation.y=Math.PI/2,o.position.x=.027,this.reel.add(o),this.crank=new Ee;let c=new U(new $e(.008,.075,.012),new me({color:"#b8bcc0",metalness:.9,roughness:.25}));c.position.y=.035;let l=new U(new ze(.012,.012,.03,10),new me({color:"#202020",roughness:.6}));l.rotation.z=Math.PI/2,l.position.set(.018,.07,0),this.crank.add(c,l),this.crank.position.x=.04,this.reel.add(this.crank);let h=new U(new $e(.012,.05,.02),new me({color:"#30343a",metalness:.7,roughness:.3}));h.position.y=.05,this.reel.add(h),e.add(this.reel),this.linePts=40;let u=new Float32Array(this.linePts*3);this.lineGeo=new Be,this.lineGeo.setAttribute("position",new rt(u,3)),this.lineMat=new zs({color:"#f4f4f0",transparent:!0,opacity:.85}),this.line=new $r(this.lineGeo,this.lineMat),this.line.frustumCulled=!1,e.add(this.line),this.tip=Xn(),this.base=Xn(),this.crankAngle=0}setColor(e){this.blankMat.color.set(e)}update(e,t,n,s,r){let a=this.length;this.base.copy(e);let o=Xn().subVectors(s,e),c=o.dot(t),l=o.sub(Xn().copy(t).multiplyScalar(c)).normalize(),h=[];for(let S=0;S<=this.segs;S++){let R=S/this.segs,C=Xn().copy(e).addScaledVector(t,a*R*(1-r*.18*R*R));C.addScaledVector(l,a*r*.55*R*R*R),h.push(C)}this.tip.copy(h[this.segs]);let u=this.geo.attributes.position.array,d=this.geo.attributes.normal.array,f=Xn(),g=Xn(),y=Xn(),p=Xn(),m=0;for(let S=0;S<=this.segs;S++){let R=S/this.segs,C=h[Math.max(0,S-1)],w=h[Math.min(this.segs,S+1)];f.subVectors(w,C).normalize(),g.crossVectors(f,n).normalize(),y.crossVectors(g,f).normalize();let _=.017*(1-R)+.0035*R;for(let I=0;I<=this.radial;I++){let z=I/this.radial*Math.PI*2;p.copy(g).multiplyScalar(Math.cos(z)).addScaledVector(y,Math.sin(z)),u[m]=h[S].x+p.x*_,d[m++]=p.x,u[m]=h[S].y+p.y*_,d[m++]=p.y,u[m]=h[S].z+p.z*_,d[m++]=p.z}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0;let x=new ft().setFromUnitVectors(new b(0,1,0),t);this.handle.quaternion.copy(x),this.handle.position.copy(e).addScaledVector(t,-.18);let M=Xn().crossVectors(t,n).normalize(),v=Xn().crossVectors(M,t).normalize().negate();this.reel.position.copy(e).addScaledVector(t,.05).addScaledVector(v,.085);let A=new Ue().makeBasis(M,Xn().copy(v).negate(),Xn().copy(t).negate());this.reel.quaternion.setFromRotationMatrix(A),this.crank.rotation.x=this.crankAngle}updateLine(e,t,n=!0){if(this.line.visible=n,!n)return;let s=this.tip,r=s.distanceTo(e),a=Math.max(0,1-t)*(.15+r*.045),o=this.lineGeo.attributes.position.array;for(let c=0;c<this.linePts;c++){let l=c/(this.linePts-1);o[c*3]=s.x+(e.x-s.x)*l,o[c*3+1]=s.y+(e.y-s.y)*l-a*4*l*(1-l),o[c*3+2]=s.z+(e.z-s.z)*l}this.lineGeo.attributes.position.needsUpdate=!0}},Yc=class{constructor(e){this.group=new Ee;let t=new U(new vt(.06,16,8,0,Math.PI*2,0,Math.PI/2),new me({color:"#f4f4f4",roughness:.3})),n=new U(new vt(.06,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new me({color:"#e0281e",roughness:.3})),s=new U(new ze(.008,.008,.16,6),new me({color:"#f4f4f4"}));s.position.y=.1;let r=new me({color:"#ff8a00",emissive:"#ff6a00",emissiveIntensity:.6}),a=new U(new vt(.018,8,6),r);a.position.y=.18,this.tipMat=r,this.group.add(t,n,s,a),e.add(this.group),this.group.visible=!1}},Zc=class{constructor(e){this.scene=e,this.max=400,this.pos=new Float32Array(this.max*3),this.col=new Float32Array(this.max*3),this.vel=new Float32Array(this.max*3),this.life=new Float32Array(this.max),this.maxLife=new Float32Array(this.max);let t=new Be;t.setAttribute("position",new rt(this.pos,3)),t.setAttribute("color",new rt(this.col,3)),this.points=new On(t,new Zn({size:.14,map:Hc(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:yn,sizeAttenuation:!0})),this.points.frustumCulled=!1,this.points.renderOrder=8,e.add(this.points),this.next=0,this.rings=[];let n=new bc(.85,1,40);n.rotateX(-Math.PI/2);for(let s=0;s<16;s++){let r=new U(n,new Jt({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}));r.visible=!1,r.renderOrder=7,r.userData={t:0,dur:1,size:1},e.add(r),this.rings.push(r)}this.ringIdx=0}splash(e,t=1,n=40){for(let s=0;s<n;s++){let r=this.next;this.next=(this.next+1)%this.max;let a=Math.random()*Math.PI*2,o=Math.random()*.15*t;this.pos[r*3]=e.x+Math.cos(a)*o,this.pos[r*3+1]=e.y+.02,this.pos[r*3+2]=e.z+Math.sin(a)*o;let c=(.5+Math.random()*1.6)*t;this.vel[r*3]=Math.cos(a)*c*.6,this.vel[r*3+1]=(1.5+Math.random()*2.5)*Math.sqrt(t),this.vel[r*3+2]=Math.sin(a)*c*.6,this.life[r]=this.maxLife[r]=.5+Math.random()*.6}this.ripple(e,t*1.4,1.4),this.ripple(e,t*.8,1)}ripple(e,t=1,n=1.6){let s=this.rings[this.ringIdx];this.ringIdx=(this.ringIdx+1)%this.rings.length,s.position.set(e.x,.04,e.z),s.userData.t=0,s.userData.dur=n,s.userData.size=t,s.visible=!0}update(e,t){for(let n=0;n<this.max;n++){if(this.life[n]<=0){this.col[n*3]=this.col[n*3+1]=this.col[n*3+2]=0;continue}this.life[n]-=e,this.vel[n*3+1]-=9.8*e,this.pos[n*3]+=this.vel[n*3]*e,this.pos[n*3+1]+=this.vel[n*3+1]*e,this.pos[n*3+2]+=this.vel[n*3+2]*e,this.pos[n*3+1]<-.05&&(this.life[n]=0);let s=Math.max(0,this.life[n]/this.maxLife[n])*.75;this.col[n*3]=s*.95,this.col[n*3+1]=s*.98,this.col[n*3+2]=s}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0;for(let n of this.rings){if(!n.visible)continue;let s=n.userData;s.t+=e;let r=s.t/s.dur;if(r>=1){n.visible=!1;continue}let a=.1+r*s.size;n.scale.set(a,1,a),n.position.y=t.waterHeight(n.position.x,n.position.z)+.02,n.material.opacity=(1-r)*.5}}};var oo=Math.PI/180,Jc=class{constructor(){this.native=typeof window.FishingNative!="undefined"?window.FishingNative:null,this.mode=this.native?"native":"none",this.grav=[0,9.81,0],this.gyro=[0,0,0],this.hasGyro=!1,this.sensorFresh=!1,this.lastMotion=0,this.sensitivity=1,this.useSensors=!0,this.pitch=0,this.roll=0,this.calibPitch=35,this.calibRoll=0,this.steer=0,this.raise=0,this.gyroMag=0,this.keySteer=0,this.keys={},this.pointerSteer=0,this.pointerSteerActive=!1,this.swingQueue=[],this.capturing=!1,this.peak=0,this.capT=0,this.cooldown=0,this.swingThreshold=3.6,this._onMotion=this._onMotion.bind(this),window.addEventListener("keydown",e=>{this.keys[e.code]=!0,e.code==="Space"&&this.swingQueue.push(9)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1})}async enableBrowserMotion(){if(this.native)return!0;try{return typeof DeviceMotionEvent!="undefined"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(window.addEventListener("devicemotion",this._onMotion),!0)}catch{return!1}}_screenAngle(){return screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:typeof window.orientation=="number"?(window.orientation+360)%360:0}_remap(e,t,n,s){switch(this._screenAngle()){case 90:s[0]=-t,s[1]=e;break;case 180:s[0]=-e,s[1]=-t;break;case 270:s[0]=t,s[1]=-e;break;default:s[0]=e,s[1]=t}s[2]=n}_onMotion(e){let t=e.accelerationIncludingGravity;if(!t||t.x===null)return;let n=[0,0,0];this._remap(t.x,t.y,t.z,n);for(let r=0;r<3;r++)this.grav[r]+=(n[r]-this.grav[r])*.25;let s=e.rotationRate;if(s&&s.alpha!==null){let r=[0,0,0];this._remap((s.beta||0)*oo,(s.gamma||0)*oo,(s.alpha||0)*oo,r),this.gyro=r,this.hasGyro=!0}this.mode="motion",this.lastMotion=performance.now()}sensorsAvailable(){return this.useSensors?this.mode==="native"?this.sensorFresh:this.mode==="motion"?performance.now()-this.lastMotion<1500:!1:!1}calibrate(){this.calibPitch=this.pitch,this.calibRoll=this.roll}update(e){if(this.native)try{let l=this.native.getSensors().split(",").map(Number);this.grav[0]=l[0],this.grav[1]=l[1],this.grav[2]=l[2],this.gyro[0]=l[3],this.gyro[1]=l[4],this.gyro[2]=l[5],this.hasGyro=l[6]===1,this.sensorFresh=l[7]===1}catch{this.sensorFresh=!1}let[t,n,s]=this.grav;this.pitch=Math.atan2(s,Math.max(Math.abs(n),.001)*Math.sign(n||1))/oo,this.roll=Math.atan2(-t,n)/oo,this.keySteer=(this.keys.ArrowRight||this.keys.KeyD?1:0)-(this.keys.ArrowLeft||this.keys.KeyA?1:0);let r=(this.keys.ArrowUp||this.keys.KeyW?1:0)-(this.keys.ArrowDown||this.keys.KeyS?1:0);if(this.sensorsAvailable()){let l=this.roll-this.calibRoll;this.steer=np(l/28,-1,1),this.raise=np((this.calibPitch-this.pitch)/25,-1,1),this.keySteer&&(this.steer=this.keySteer)}else{let l=this.keySteer||(this.pointerSteerActive?this.pointerSteer:0);this.steer+=(l-this.steer)*Math.min(1,e*8),this.raise+=(r*.8-this.raise)*Math.min(1,e*5)}let[a,o,c]=this.gyro;this.gyroMag=Math.sqrt(a*a+o*o+c*c)*this.sensitivity,(!this.useSensors||!this.hasGyro)&&(this.gyroMag=0),this.cooldown>0&&(this.cooldown-=e),!this.capturing&&this.cooldown<=0&&this.gyroMag>this.swingThreshold&&(this.capturing=!0,this.peak=0,this.capT=0),this.capturing&&(this.peak=Math.max(this.peak,this.gyroMag),this.capT+=e,this.capT>.16&&(this.capturing=!1,this.cooldown=.45,this.swingQueue.push(this.peak)))}popSwing(){if(!this.swingQueue.length)return 0;let e=Math.max(...this.swingQueue);return this.swingQueue.length=0,e}clearSwings(){this.swingQueue.length=0}};function np(i,e,t){return i<e?e:i>t?t:i}var Ci=typeof window.FishingNative!="undefined"?window.FishingNative:null,it={enabled:!0,strength:1,_lastRumble:0,available(){if(Ci)try{return Ci.hasVibrator()}catch{return!1}return typeof navigator.vibrate=="function"},buzz(i,e=255){if(this.enabled&&(e=Math.round(Math.min(255,e*this.strength)),!(e<=0))){if(Ci){try{Ci.vibrate(Math.round(i),e)}catch{}return}navigator.vibrate&&navigator.vibrate(Math.max(5,Math.round(i*Math.max(.3,e/255))))}},pattern(i){if(!this.enabled)return;if(Ci){try{Ci.pattern(i.map(n=>Math.round(n[0])).join(","),i.map(n=>Math.round(Math.min(255,n[1]*this.strength))).join(","))}catch{}return}if(!navigator.vibrate)return;let e=[],t=!0;for(let[n,s]of i){let r=s>0;e.length===0&&!r&&(e.push(0),t=!1),r===t?(e.push(n),t=!t):e[e.length-1]+=n}navigator.vibrate(e)},rumble(i,e){if(!this.enabled||i<=.02)return;let t=Ci?95:140;e-this._lastRumble<t||(this._lastRumble=e,Ci?this.buzz(t+15,25+i*230):navigator.vibrate&&navigator.vibrate(Math.round(10+i*90)))},stop(){if(Ci)try{Ci.cancelVibration()}catch{}else navigator.vibrate&&navigator.vibrate(0)},nibble(){this.buzz(28,90)},bite(){this.pattern([[140,255],[70,0],[220,255],[60,0],[90,200]])},cast(){this.pattern([[18,120],[40,0],[30,200]])},land(){this.buzz(25,70)},hookSet(){this.pattern([[60,255],[30,0],[40,180]])},jump(){this.pattern([[80,255],[40,0],[120,220]])},snap(){this.pattern([[350,255],[60,0],[80,120]])},catch(){this.pattern([[60,180],[60,0],[60,220],[60,0],[200,255]])},tick(){this.buzz(12,60)}};var ip=new b(0,-1,0),b_=new b,Qs=new b,sp=new b,id=new b,sd=new b,rp=new ft;function ia(i,e,t,n=10){let s=[];for(let a=0;a<=6;a++){let o=a/6*Math.PI/2;s.push(new re(Math.sin(o)*e,Math.cos(o)*e))}for(let a=0;a<=6;a++){let o=Math.PI/2+a/6*Math.PI/2;s.push(new re(Math.sin(o)*t,-i+Math.cos(o)*t))}return s.reverse(),new Bs(s,n)}var Kc=class{constructor(e){this.root=new Ee;let t=(g,y=.85,p={})=>new me({color:g,roughness:y,...p}),n={skin:t("#c99475",.6),shirt:t("#8a6f55",.9),vest:t("#5a6638",.9),pocket:t("#4a5530",.95),waders:t("#3b4334",.55),boot:t("#2a221c",.6),hat:t("#bfae86",.95),band:t("#6b4b2e",.8),glove:t("#3a3a36",.7)};this.hiddenMat=new Jt({colorWrite:!1,depthWrite:!1}),this.meshes=[];let s=(g,y,p,m=0,x=0,M=0)=>{let v=new U(y,p);return v.position.set(m,x,M),v.castShadow=!0,v.userData.mat=p,v.frustumCulled=!1,g.add(v),this.meshes.push(v),v},r=this.pelvis=new Ee;r.position.y=.93,this.root.add(r),s(r,new vt(.17,14,10),n.waders,0,.02,0).scale.set(1.08,.75,.78),this.legs=[-1,1].map(g=>{let y=new Ee;y.position.set(g*.095,-.02,0),r.add(y),s(y,ia(.42,.085,.062),n.waders);let p=new Ee;return p.position.y=-.43,y.add(p),s(p,ia(.4,.062,.05),n.waders),s(p,new $e(.1,.09,.25),n.boot,0,-.43,-.045).geometry.translate(0,0,0),{thigh:y,shin:p}});let o=this.torso=new Ee;o.position.y=.04,r.add(o),s(o,ia(.5,.15,.16,14),n.shirt,0,.53,0).scale.set(1.12,1,.72),s(o,ia(.36,.163,.172,14),n.vest,0,.5,0).scale.set(1.13,1,.76);for(let[g,y]of[[-.08,.3],[.08,.3],[-.085,.42],[.085,.42]])s(o,new $e(.085,.075,.03),n.pocket,g,y,-.128);let h=s(o,new $e(.24,.2,.05),n.waders,0,.12,-.1);h.rotation.x=.05;let u=this.head=new Ee;u.position.y=.6,o.add(u),s(u,new ze(.05,.055,.1,10),n.skin,0,.02,0),s(u,new vt(.105,16,12),n.skin,0,.14,0).scale.set(.92,1.1,1),s(u,new vt(.02,8,6),n.skin,0,.13,-.1),s(u,new ze(.1,.112,.1,16),n.hat,0,.24,.005),s(u,new ze(.104,.104,.025,16),n.band,0,.205,.005);let f=s(u,new ze(.175,.19,.012,20,1,!0),n.hat,0,.19,.005);f.material=f.userData.mat=n.hat.clone(),f.material.side=Xe,this.arms=[-1,1].map(g=>{let y=new Ee;y.position.set(g*.2,.49,0),o.add(y),s(y,new vt(.06,10,8),n.vest);let p=new Ee;y.add(p),s(p,ia(.29,.055,.045),n.shirt);let m=new Ee;return m.position.y=-.29,p.add(m),s(m,ia(.25,.045,.036),n.shirt),s(m,new vt(.045,10,8),n.glove,0,-.27,0).scale.set(.8,1.15,.65),{shoulder:y,upper:p,fore:m,s:g}}),this.walkAmp=0,this.root.visible=!0,this.setReflect(!1),e.add(this.root)}setReflect(e){for(let t of this.meshes)t.material=e?t.userData.mat:this.hiddenMat}reach(e,t,n){this.torso.updateWorldMatrix(!0,!1);let a=b_.copy(t);this.torso.worldToLocal(a);let o=e.shoulder.position;Qs.copy(a).sub(o);let c=Math.min(Math.max(Qs.length(),.08),.29+.27-.005);Qs.normalize();let l=(.29*.29+c*c-.27*.27)/(2*.29*c),h=Math.acos(Math.min(1,Math.max(-1,l)));sp.copy(n).addScaledVector(Qs,-n.dot(Qs)).normalize(),id.copy(Qs).multiplyScalar(Math.cos(h)).addScaledVector(sp,Math.sin(h)).normalize(),e.upper.quaternion.setFromUnitVectors(ip,id),sd.copy(Qs).multiplyScalar(c).sub(id.clone().multiplyScalar(.29)).normalize(),rp.copy(e.upper.quaternion).invert(),sd.applyQuaternion(rp),e.fore.quaternion.setFromUnitVectors(ip,sd)}update(e,t){let n=-Math.sin(t.yaw),s=-Math.cos(t.yaw);this.root.position.set(t.eye.x-n*.07,t.eye.y-t.eyeH,t.eye.z-s*.07),this.root.rotation.set(t.pitch||0,t.yaw,t.roll||0,"YXZ"),this.walkAmp+=((t.walking||0)-this.walkAmp)*Math.min(1,e*6);let r=this.walkAmp,a=t.walkPhase||0;if(t.seated){this.pelvis.position.y=.33;for(let h of this.legs)h.thigh.rotation.set(1.45,0,h===this.legs[0]?.08:-.08),h.shin.rotation.x=-1.5;this.torso.rotation.x=-.12}else this.pelvis.position.y=.93-r*.015,this.legs.forEach((h,u)=>{let d=a+(u?Math.PI:0);h.thigh.rotation.set(Math.sin(d)*.42*r,0,0),h.shin.rotation.x=-(.08+Math.max(0,-Math.cos(d))*.62)*r-.04}),this.torso.rotation.x=-.05*r;let o=t.lean||0;this.torso.rotation.x-=o*1,this.root.position.x+=Math.sin(t.yaw)*o*.6,this.root.position.z+=Math.cos(t.yaw)*o*.6,this.root.position.y+=o*.24,this.torso.rotation.y=0,this.head.rotation.set(Math.max(-.9,Math.min(.7,t.headPitch||0)),Math.max(-1.2,Math.min(1.2,t.headYaw||0)),0,"YXZ");let[c,l]=this.arms;t.grip&&this.reach(l,t.grip,new b(.6,-.6,.5)),t.grip2?this.reach(c,t.grip2,new b(-.6,-.7,.4)):(c.upper.quaternion.setFromEuler(new Lt(-Math.sin(a)*.35*r+.05,0,-.1)),c.fore.quaternion.setFromEuler(new Lt(.25+.2*r,0,0)))}};function ap(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,230,160,.8)"),t.addColorStop(1,"rgba(255,160,40,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Bt(i)}var w_=`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
  void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp; }`,E_=`uniform float uTime; uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
  float h(float n){ return fract(sin(n) * 43758.5453); }
  void main(){
    float edge = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.6);
    float core = 1.0 - edge;
    float fadeY = smoothstep(0.0, 0.04, vUv.y) * pow(1.0 - vUv.y, 1.4);
    // streaks rushing upward
    float a = vUv.x * 40.0;
    float st = 0.55 + 0.45 * sin(a + h(floor(a)) * 6.0) * sin(vUv.y * 9.0 - uTime * 6.0 + h(floor(a) + 3.0) * 6.0);
    float alpha = (core * 0.75 + 0.25) * fadeY * st * uOpacity;
    gl_FragColor = vec4(uColor * (1.2 + core), alpha);
  }`,Qc=class{constructor(e){this.scene=e,this.group=new Ee,this.group.visible=!1,e.add(this.group);let t=(r,a,o,c,l)=>{let h=new ze(a,r,o,40,1,!0);h.translate(0,o/2,0);let u={uTime:{value:0},uOpacity:{value:0},uColor:{value:new ee(c)}},d=new U(h,new Ht({uniforms:u,vertexShader:w_,fragmentShader:E_,transparent:!0,depthWrite:!1,blending:yn,side:Xe}));return d.renderOrder=12,d.frustumCulled=!1,d.userData.k=l,this.group.add(d),d};this.beams=[t(.9,2.6,60,"#ffb347",.9),t(.35,.9,60,"#fff2c0",1)];let n=new U(new Ei(3.5,40),new Jt({map:ap(),color:"#ffc861",transparent:!0,depthWrite:!1,blending:yn,opacity:0}));n.rotation.x=-Math.PI/2,n.position.y=.06,n.renderOrder=11,this.group.add(n),this.disc=n,this.light=new gi("#ffbe5c",0,40,1.4),this.light.position.y=3,this.group.add(this.light),this.N=260,this.pos=new Float32Array(this.N*3),this.col=new Float32Array(this.N*3),this.p=Array.from({length:this.N},()=>({a:0,r:0,y:0,vy:0,life:0,max:1,mode:0}));let s=new Be;s.setAttribute("position",new rt(this.pos,3)),s.setAttribute("color",new rt(this.col,3)),this.motes=new On(s,new Zn({size:.22,map:ap(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:yn})),this.motes.frustumCulled=!1,this.motes.renderOrder=13,e.add(this.motes),this.center=new b,this.aura=null,this.time=0,this.strength=0,this.spawnRate=0}start(e){this.center.set(e.x,0,e.z),this.group.position.copy(this.center),this.group.visible=!0,this.strength=0,this.aura=null}set(e,t){this.strength=e,this.spawnRate=t}stop(){this.strength=0,this.spawnRate=0,this.aura=null}update(e,t){this.time+=e;let n=this.strength;for(let a of this.beams)a.material.uniforms.uTime.value=this.time,a.material.uniforms.uOpacity.value+=(n*a.userData.k-a.material.uniforms.uOpacity.value)*Math.min(1,e*3);this.disc.material.opacity+=(n*.9-this.disc.material.opacity)*Math.min(1,e*3),this.disc.rotation.z+=e*.3,this.light.intensity+=(n*60-this.light.intensity)*Math.min(1,e*3),this.group.visible&&n===0&&this.disc.material.opacity<.01&&(this.group.visible=!1);let s=this.spawnRate*e;for(let a=0;a<this.N&&s>0;a++){let o=this.p[a];if(!(o.life>0)){if(s<1&&Math.random()>s)break;s-=1,o.mode=this.aura?1:0,o.a=Math.random()*Math.PI*2,o.r=o.mode?.3+Math.random()*.5:.4+Math.random()*2.2,o.y=o.mode?-.3+Math.random()*.4:Math.random()*.5,o.vy=o.mode?.15+Math.random()*.3:1.5+Math.random()*3.5,o.max=o.life=o.mode?1.2+Math.random()*1.2:1.5+Math.random()*2.5,o.w=(Math.random()<.5?-1:1)*(.8+Math.random()*1.5)}}let r=this.aura?this.aura.getWorldPosition(new b):null;for(let a=0;a<this.N;a++){let o=this.p[a];if(o.life<=0){this.col[a*3]=this.col[a*3+1]=this.col[a*3+2]=0;continue}o.life-=e,o.a+=o.w*e,o.y+=o.vy*e;let c=o.mode&&r?r:this.center,l=o.mode?o.r:o.r*(1+o.y*.03);this.pos[a*3]=c.x+Math.cos(o.a)*l,this.pos[a*3+1]=c.y+o.y,this.pos[a*3+2]=c.z+Math.sin(o.a)*l;let h=Math.sin(Math.PI*(o.life/o.max)),u=.7+.3*Math.sin(this.time*20+a);this.col[a*3]=h*u,this.col[a*3+1]=h*.78*u,this.col[a*3+2]=h*.35*u}this.motes.material.size=this.aura?.06:.22,this.motes.geometry.attributes.position.needsUpdate=!0,this.motes.geometry.attributes.color.needsUpdate=!0}};var op=new Set(["crucian","carp","gengoro","mirror_carp","grass_carp","koi","silver_carp","steed","bitterling","moroko","gudgeon","stone_gudgeon"]),S_=new Set(["masu","trout","lenok","char","brown_trout","char_dolly","grayling","taimen","lake_trout","whitefish","sweetfish","kumgang","shiri","dark_chub","pale_chub","minnow","amur_minnow","cg_chub","skygazer","bluegill","stickleback"]),T_=new Set(["pike","catfish","snakehead","eel","salmon","trout","masu","lenok","char","taimen","lake_trout","brown_trout","tuna","yellowtail","spanish_mackerel","cutlass","culter","skygazer","burbot","yj_catfish","bass","mandarin","gold_mandarin","seabass","grouper","croaker","char_dolly","perch","rockfish","darkbanded_rf","aucha","snakehead","swamp_eel","sturgeon","flounder","bagrid"]),cp=new Set(["catfish","yj_catfish","eel","swamp_eel","bagrid","burbot","sturgeon","loach","torrent_cat","freckled_cat","lamprey"]),jc=i=>i.locs.includes("sea"),co=i=>T_.has(i.id),lp=i=>i.len[1]<=25,sa=[{id:"worm",name:"\uC9C0\uB801\uC774",icon:"\u{1FAB1}",price:0,pack:1/0,color:"#c0706a",desc:"\uAE30\uBCF8 \uBBF8\uB07C. \uBB34\uC5C7\uC774\uB4E0 \uC870\uAE08\uC529 \uBB38\uB2E4. \uBB34\uB8CC\xB7\uBB34\uC81C\uD55C.",good:"\uBAA8\uB4E0 \uC5B4\uC885",factor:()=>1,size:1,speed:1},{id:"paste",name:"\uC5B4\uBD84 \uB5A1\uBC25",icon:"\u{1F359}",price:200,pack:20,color:"#b08a50",desc:"\uBB3C\uC5D0 \uD480\uB9AC\uBA70 \uB0C4\uC0C8\uB85C \uACE0\uAE30\uB97C \uBAA8\uC740\uB2E4. \uC785\uC9C8\uC774 \uBE60\uB974\uB2E4.",good:"\uBD95\uC5B4\xB7\uC789\uC5B4 \uB4F1 \uC7A1\uC2DD\uC131, \uC791\uC740 \uBB3C\uACE0\uAE30",factor:i=>(op.has(i.id)?3:1)*(lp(i)?1.4:1)*(co(i)?.35:1)*(jc(i)?.5:1),size:1,speed:.7},{id:"corn",name:"\uC625\uC218\uC218",icon:"\u{1F33D}",price:250,pack:25,color:"#f0c840",desc:"\uB2E8\uB2E8\uD574\uC11C \uC794\uCC59\uC774\uAC00 \uBABB \uB72F\uC5B4\uBA39\uB294\uB2E4. \uD070 \uC789\uC5B4\uACFC\uB97C \uB178\uB9B4 \uB54C.",good:"\uC789\uC5B4\xB7\uD5A5\uC5B4\xB7\uCD08\uC5B4 \uAC19\uC740 \uD070 \uC789\uC5B4\uACFC",factor:i=>op.has(i.id)?i.len[1]>=40?5:.5:.3,size:1.25,speed:1.1},{id:"krill",name:"\uD06C\uB9B4\uC0C8\uC6B0",icon:"\u{1F990}",price:300,pack:25,color:"#f08a7a",desc:"\uBC14\uB2E4\uB09A\uC2DC\uC758 \uAE30\uBCF8 \uBBF8\uB07C. \uAC2F\uBC14\uC704 \uACE0\uAE30\uB4E4\uC774 \uD658\uC7A5\uD55C\uB2E4.",good:"\uB3D4\xB7\uBCFC\uB77D\xB7\uC804\uAC31\uC774 \uB4F1 \uBC14\uB2E4 \uBB3C\uACE0\uAE30",factor:i=>jc(i)?co(i)?1.5:2.4:.5,size:1,speed:.8},{id:"fly",name:"\uB0A0\uB3C4\uB798 \uD50C\uB77C\uC774",icon:"\u{1FAB0}",price:400,pack:20,color:"#8a6a3a",desc:"\uBB3C\uC5D0 \uB5A8\uC5B4\uC9C4 \uBC8C\uB808\uB97C \uD749\uB0B4 \uB0B8 \uAE43\uD138 \uBBF8\uB07C.",good:"\uC1A1\uC5B4\xB7\uC0B0\uCC9C\uC5B4\xB7\uC740\uC5B4 \uB4F1 \uACC4\uACE1\xB7\uB0C9\uC218\uC131 \uC5B4\uC885",factor:i=>S_.has(i.id)?3:jc(i)?.2:.35,size:1.05,speed:1},{id:"live",name:"\uC0B4\uC544\uC788\uB294 \uBBF8\uAFB8\uB77C\uC9C0",icon:"\u{1F41F}",price:700,pack:12,color:"#8a7a4a",desc:"\uAFC8\uD2C0\uB300\uB294 \uC0DD\uBBF8\uB07C. \uD3EC\uC2DD\uC790\uB4E4\uC758 \uC0AC\uB0E5 \uBCF8\uB2A5\uC744 \uAE68\uC6B4\uB2E4.",good:"\uBA54\uAE30\xB7\uAC00\uBB3C\uCE58\xB7\uC3D8\uAC00\uB9AC\xB7\uAC15\uAF2C\uCE58 \uB4F1 \uD3EC\uC2DD\uC790 \uB300\uBB3C",factor:i=>(co(i)?4:.25)*(i.len[1]>=70?1.3:1)*(lp(i)?.3:1),size:1.3,speed:1.15},{id:"squid",name:"\uC624\uC9D5\uC5B4 \uC0B4",icon:"\u{1F991}",price:700,pack:15,color:"#f4ece0",desc:"\uC9C8\uACA8\uC11C \uC624\uB798 \uBC84\uD2F0\uB294 \uBC14\uB2E4 \uBBF8\uB07C. \uBC14\uB2E5 \uB300\uBB3C\uACFC \uBC24\uB09A\uC2DC\uC5D0 \uAC15\uD558\uB2E4.",good:"\uAC08\uCE58\xB7\uBBFC\uC5B4\xB7\uBD89\uBC14\uB9AC\xB7\uAD11\uC5B4, \uBBFC\uBB3C\uC5D0\uC11C\uB294 \uBA54\uAE30\xB7\uC7A5\uC5B4",factor:i=>jc(i)?co(i)?2.6:.8:cp.has(i.id)?1.8:.3,size:1.2,speed:1},{id:"spoon",name:"\uC2A4\uD47C \uB8E8\uC5B4",icon:"\u{1F944}",price:2500,pack:0,color:"#d8dce0",desc:"\uBC18\uC9DD\uC774\uBA70 \uD754\uB4E4\uB9AC\uB294 \uAE08\uC18D \uB8E8\uC5B4. \uD55C \uBC88 \uC0AC\uBA74 \uACC4\uC18D \uC4F4\uB2E4.",good:"\uBC30\uC2A4\xB7\uB18D\uC5B4\xB7\uC0BC\uCE58\xB7\uC5F0\uC5B4 \uB4F1 \uBE60\uB978 \uD3EC\uC2DD\uC790",factor:i=>co(i)?4*(cp.has(i.id)?.4:1):.08,size:1.15,speed:1.15,reusable:!0},{id:"golden",name:"\uD669\uAE08 \uBBF8\uB07C",icon:"\u2728",price:3e3,pack:5,color:"#ffd24a",desc:"\uC804\uC124\uC758 \uB09A\uC2DC\uAFBC\uC774 \uC4F0\uB358 \uBE44\uBC00 \uBC30\uD569. \uADC0\uD55C \uBB3C\uACE0\uAE30\uB9CC \uACE8\uB77C \uBD80\uB978\uB2E4.",good:"\uD76C\uADC0\xB7\uC804\uC124 \uB4F1\uAE09",factor:i=>i.rarity>=3?3:.6,size:1.25,speed:.9}];function hp(i){return sa.find(e=>e.id===i)||sa[0]}function js(i){let e=null,t=1.2;for(let n of sa){if(n.id==="worm"||n.id==="golden")continue;let s=n.factor(i);s>t&&(t=s,e=n)}return e}var R_=2.2;function nn(i,e={}){return new me({color:i,roughness:.55,...e})}function el(i,e,t,n=24,s=!1){let r=new fi(i.map(a=>new b(...a)));return new U(new Kn(r,n,e,8,s),t)}function up(){let i=new Ee,e=[];for(let n=0;n<=14;n++){let s=n/14;e.push([Math.sin(s*7.5)*.009,-s*.05+Math.sin(s*3)*.004,Math.cos(s*7.5)*.006])}e.push([.004,-.062,.002],[.01,-.074,-.002],[.006,-.086,0]);let t=(()=>{let n=document.createElement("canvas");n.width=128,n.height=8;let s=n.getContext("2d");s.fillStyle="#c4626a",s.fillRect(0,0,128,8);for(let a=0;a<128;a+=3)s.fillStyle="rgba(90,20,30,.35)",s.fillRect(a,0,1,8);s.fillStyle="#e09a8a",s.fillRect(30,0,12,8);let r=new Bt(n);return r.colorSpace=It,r})();return i.add(el(e,.0028,nn("#ffffff",{map:t,roughness:.35}),60)),i.userData.wiggle=1,i}function A_(){let i=new Si(.012,3),e=i.attributes.position;for(let s=0;s<e.count;s++){let r=new b().fromBufferAttribute(e,s),a=1+.12*Math.sin(r.x*900)*Math.sin(r.y*700+1)*Math.sin(r.z*800+2);r.multiplyScalar(a),e.setXYZ(s,r.x,r.y,r.z)}i.computeVertexNormals();let t=new U(i,nn("#b58c56",{roughness:.95}));t.position.y=-.012;let n=new Ee;n.add(t);for(let s=0;s<6;s++){let r=new U(new vt(.0025,5,4),nn("#9a7444",{roughness:1})),a=s*1.1;r.position.set(Math.cos(a)*.012,-.012+Math.sin(a*1.7)*.01,Math.sin(a)*.012),n.add(r)}return n}function C_(){let i=new Ee,e=nn("#f2c230",{roughness:.35,emissive:"#3a2a00",emissiveIntensity:.25}),t=nn("#f8e6a0",{roughness:.5});for(let n=0;n<2;n++){let s=new Ee,r=new U(new vt(.0065,12,8),e);r.scale.set(1,.8,.62);let a=new U(new vt(.0035,8,6),t);a.position.set(-.0055,0,0),s.add(r,a),s.position.set(.002*(n?1:-1),-.008-n*.011,0),s.rotation.z=n?.5:-.4,i.add(s)}return i}function P_(){let i=new Ee,e=[];for(let s=0;s<=10;s++){let r=-.3+s*.25;e.push([Math.cos(r)*.012,-.004-Math.sin(r)*.014-s*.0012,0])}let t=el(e,.0032,nn("#f29a7e",{roughness:.25,transparent:!0,opacity:.88,emissive:"#5a1a10",emissiveIntensity:.2}),30);i.add(t);let n=new U(new Vn(.0045,.006,6),nn("#f4b4a0",{transparent:!0,opacity:.8}));n.position.set(e[10][0]-.002,e[10][1]-.002,0),n.rotation.z=2.6,i.add(n);for(let s of[-.0022,.0022]){let r=new U(new vt(.0013,6,5),nn("#080808",{roughness:.2}));r.position.set(e[0][0]+.002,e[0][1]+.001,s),i.add(r),i.add(el([[e[0][0]+.002,e[0][1],s],[.02,.004,s*3],[.03,-.002,s*5]],3e-4,nn("#e8a088"),8))}return i}function I_(){let i=new Ee,e=new U(new ze(.0022,.0032,.016,8),nn("#7a5a34",{roughness:1}));e.rotation.z=Math.PI/2,e.position.set(0,-.014,0),i.add(e);let t=nn("#b89a70",{roughness:1,side:Xe});for(let s=0;s<14;s++){let r=new U(new ze(2e-4,3e-4,.012,3),t),a=s/14*Math.PI*2;r.position.set(.006,-.014+Math.cos(a)*.006,Math.sin(a)*.006),r.rotation.x=a,i.add(r)}let n=nn("#d8d4cc",{roughness:.6,transparent:!0,opacity:.85,side:Xe});for(let s of[-.003,.003]){let r=new U(new Ei(.006,10),n);r.scale.set(.6,1.4,1),r.position.set(.004,-.004,s),r.rotation.y=s*60,i.add(r)}return i.add(el([[-.008,-.014,0],[-.016,-.012,.001],[-.022,-.011,0]],5e-4,nn("#8a6a40"),6)),i}function L_(){let i=document.createElement("canvas");i.width=32,i.height=64;let e=i.getContext("2d");e.fillStyle="#f4eee4",e.fillRect(0,0,32,64);for(let o=0;o<60;o++)e.fillStyle=`rgba(${180+Math.random()*40},80,90,${.2+Math.random()*.4})`,e.beginPath(),e.arc(Math.random()*32,Math.random()*64,.6+Math.random()*1.2,0,7),e.fill();let t=new Bt(i);t.colorSpace=It;let n=new qt(.012,.05,2,10),s=n.attributes.position;for(let o=0;o<s.count;o++){let c=s.getY(o);s.setZ(o,Math.sin((c+.025)*40)*.004)}n.computeVertexNormals();let r=new U(n,nn("#ffffff",{map:t,roughness:.3,side:Xe,transparent:!0,opacity:.95}));r.position.y=-.026;let a=new Ee;return a.add(r),a.userData.wiggle=.6,a}function D_(){let i=new Ee,e=new vt(.02,20,10,0,Math.PI*2,0,Math.PI*.32),t=new U(e,nn("#e4e8ec",{metalness:1,roughness:.15,side:Xe}));t.scale.set(.55,1,1.5),t.rotation.x=Math.PI/2,t.position.y=-.024;let n=new U(new qt(.004,.03),nn("#d02a20",{roughness:.4,side:Xe}));n.position.set(0,-.024,.0035);let s=new U(new Sn(.0025,5e-4,6,12),nn("#c0c4c8",{metalness:1,roughness:.2}));s.position.y=-.002,i.add(t,n,s);let r=nn("#9aa0a6",{metalness:1,roughness:.3});for(let a=0;a<3;a++){let o=new U(new Sn(.004,6e-4,5,10,Math.PI*1.2),r);o.position.y=-.056,o.rotation.y=a/3*Math.PI*2,o.rotation.z=Math.PI*.9,i.add(o)}return i.add(new U(new ze(6e-4,6e-4,.012,5),r).translateY(-.05)),i.userData.noHook=!0,i.userData.flutter=!0,i}function k_(){let i=new Ee,e=new U(new Si(.011,2),nn("#ffd24a",{metalness:1,roughness:.18,emissive:"#c88a10",emissiveIntensity:.9}));e.position.y=-.012,i.add(e);let t=new Jt({color:"#fff4b0",transparent:!0,opacity:.9,blending:yn,depthWrite:!1});for(let n=0;n<8;n++){let s=new U(new _c(.0022,0),t);s.userData.a=n/8*Math.PI*2,i.add(s)}return i.userData.sparkle=!0,i}var lo=class{constructor(e,t,n=R_){this.root=new Ee,e.add(this.root),this.makeLive=t,this.leaderGeo=new Be().setFromPoints([new b,new b]),this.leader=new $r(this.leaderGeo,new zs({color:"#e8e8e0",transparent:!0,opacity:.7})),this.leader.frustumCulled=!1,e.add(this.leader),this.hook=new Ee;let s=nn("#a0a6ac",{metalness:1,roughness:.25}),r=new U(new Sn(.002,6e-4,6,10),s),a=new U(new ze(7e-4,7e-4,.022,6),s);a.position.y=-.012;let o=new U(new Sn(.0055,7e-4,6,14,Math.PI*1.15),s);o.position.set(.0055,-.023,0),o.rotation.z=Math.PI;let c=new U(new Vn(9e-4,.004,5),s);c.position.set(.011,-.019,0),this.hook.add(r,a,o,c),this.hook.scale.setScalar(n),this.root.add(this.hook),this.bait=null,this.id=null,this.t=0}setBait(e){if(e===this.id)return;this.bait&&(this.hook.remove(this.bait),this.bait.traverse(n=>{n.geometry&&n.geometry.dispose()}),this.live&&(this.live=null)),this.id=e;let t={worm:up,paste:A_,corn:C_,krill:P_,fly:I_,squid:L_,spoon:D_,golden:k_}[e];if(e==="live"&&this.makeLive){let n=this.makeLive();n.group.rotation.z=Math.PI/2,n.group.position.y=-n.lenM*.5-.003,this.live=n,this.bait=new Ee,this.bait.add(n.group)}else this.bait=t?t():up();this.hook.add(this.bait),this.hook.children.slice(0,4).forEach(n=>{n.visible=!this.bait.userData.noHook})}update(e,t,n){var u;if(this.root.visible=this.leader.visible=n,!n)return;this.t+=t;let s=this.t,r=this.len||.3,a=(u=this.sway)!=null?u:1,o=Math.sin(s*1.3)*.018*a,c=Math.cos(s*1.1)*.012*a;this.root.position.set(e.x+o,e.y-r,e.z+c),this.root.rotation.set(c*2,a<1?Math.sin(s*.7)*.45:s*.4,-o*2);let l=this.leaderGeo.attributes.position;l.setXYZ(0,e.x,e.y,e.z),l.setXYZ(1,this.root.position.x,this.root.position.y,this.root.position.z),l.needsUpdate=!0;let h=this.bait;h&&(h.userData.wiggle&&(h.rotation.x=Math.sin(s*5)*.25*h.userData.wiggle,h.rotation.z=Math.sin(s*3.3)*.2*h.userData.wiggle),h.userData.flutter&&(h.rotation.y=s*3),h.userData.sparkle&&h.children.forEach((d,f)=>{if(!d.userData.a&&d.userData.a!==0)return;let g=d.userData.a+s*1.6;d.position.set(Math.cos(g)*.02,-.012+Math.sin(g*2+f)*.008,Math.sin(g)*.02),d.scale.setScalar(.6+.5*Math.sin(s*6+f*1.7))}),this.live&&(this.live.uniforms.uTime.value+=t*9,this.live.uniforms.uAmp.value=.09,this.live.uniforms.uFreq.value=1))}},tl=class{constructor(e){this.scene=new Cn,this.scene.add(new mi("#ffffff","#40506a",1.6));let t=new jn("#ffffff",2.4);t.position.set(.6,1,1.2),this.scene.add(t),this.rig=new lo(this.scene,e,1),this.rig.len=.07,this.rig.sway=.25,this.cam=new Ut(32,1,.01,5),this.cam.position.set(.02,-.035,.21),this.cam.lookAt(.004,-.045,0),this.top=new b(0,.07,0)}render(e,t,n,s){if(this.rig.id!==s&&(this.rig.setBait(s),this.fitId=null),this.rig.update(this.top,n,!0),this.fitId!==s){this.fitId=s,this.rig.root.updateMatrixWorld(!0);let u=new En().setFromObject(this.rig.hook),d=u.getCenter(new b),f=u.getSize(new b),y=Math.max(f.y,f.x*1.1,.03)*.62/Math.tan(Ac.degToRad(16))*1.1;this.cam.position.set(d.x+y*.18,d.y+y*.08,d.z+y),this.cam.lookAt(d)}let r=e.domElement.getBoundingClientRect(),a=t.left-r.left,o=r.bottom-t.bottom,c=t.width,l=t.height;if(c<4||l<4)return;this.cam.aspect=c/l,this.cam.updateProjectionMatrix();let h=e.autoClear;e.setScissorTest(!0),e.setScissor(a,o,c,l),e.setViewport(a,o,c,l),e.autoClear=!1,e.setClearColor("#17324a",1),e.clear(!0,!0,!1),e.render(this.scene,this.cam),e.autoClear=h,e.setScissorTest(!1),e.setViewport(0,0,r.width,r.height)}};var nl=class{constructor(){this.ctx=null,this.enabled=!0,this.master=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination);let t=this.ctx.sampleRate*2;this.noise=this.ctx.createBuffer(1,t,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;this._ambient()}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.enabled&&this.ctx.resume()}setEnabled(e){this.enabled=e,this.ctx&&(e?this.ctx.resume():this.ctx.suspend())}_noiseSrc(){let e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=!0,e}_ambient(){let e=this._noiseSrc(),t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=420;let n=this.ctx.createGain();n.gain.value=.05;let s=this.ctx.createOscillator();s.frequency.value=.18;let r=this.ctx.createGain();r.gain.value=.03,s.connect(r).connect(n.gain),e.connect(t).connect(n).connect(this.master),e.start(),s.start(),this.ambientGain=n}splash(e=1){if(!this.ctx)return;let t=this.ctx.currentTime,n=this._noiseSrc(),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1800/Math.sqrt(e),t),s.frequency.exponentialRampToValueAtTime(400,t+.4*e),s.Q.value=.8;let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.5*Math.min(1.5,e),t+.02),r.gain.exponentialRampToValueAtTime(1e-4,t+.5*e+.1),n.connect(s).connect(r).connect(this.master),n.start(t,Math.random()),n.stop(t+.7*e+.2),this.plop(.6)}step(e="earth"){if(!this.ctx)return;let t=this.ctx.currentTime,n=this._noiseSrc(),s=this.ctx.createBiquadFilter(),r={wood:[520,2.2,.16,.09],earth:[900,.7,.07,.07],snow:[2600,.6,.09,.12],stone:[1500,1.2,.08,.05],water:[700,.9,.1,.18]}[e]||[900,.7,.07,.07];s.type="bandpass",s.frequency.value=r[0]*(.85+Math.random()*.3),s.Q.value=r[1];let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(r[2],t+.01),a.gain.exponentialRampToValueAtTime(1e-4,t+r[3]),n.connect(s).connect(a).connect(this.master),n.start(t,Math.random()),n.stop(t+r[3]+.05),e==="wood"&&this.tone(110+Math.random()*30,0,.07,"sine",.12)}plop(e=1){if(!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(140,t+.12);let s=this.ctx.createGain();s.gain.setValueAtTime(.25*e,t),s.gain.exponentialRampToValueAtTime(1e-4,t+.15),n.connect(s).connect(this.master),n.start(t),n.stop(t+.16)}whoosh(){if(!this.ctx)return;let e=this.ctx.currentTime,t=this._noiseSrc(),n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(400,e),n.frequency.exponentialRampToValueAtTime(2500,e+.25),n.Q.value=2;let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.35,e+.1),s.gain.exponentialRampToValueAtTime(1e-4,e+.35),t.connect(n).connect(s).connect(this.master),t.start(e),t.stop(e+.4);let r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(60,e),r.frequency.linearRampToValueAtTime(30,e+.8);let a=this.ctx.createGain();a.gain.setValueAtTime(.04,e),a.gain.exponentialRampToValueAtTime(1e-4,e+.9),r.connect(a).connect(this.master),r.start(e),r.stop(e+.9)}click(e=.12,t=2400){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="square",s.frequency.value=t;let r=this.ctx.createGain();r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.02),s.connect(r).connect(this.master),s.start(n),s.stop(n+.03)}drag(e){this.click(.05+e*.08,900+Math.random()*300)}snap(){if(!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="triangle",t.frequency.setValueAtTime(1400,e),t.frequency.exponentialRampToValueAtTime(90,e+.35);let n=this.ctx.createGain();n.gain.setValueAtTime(.35,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.4),t.connect(n).connect(this.master),t.start(e),t.stop(e+.42)}tone(e,t,n,s="triangle",r=.18){let a=this.ctx.currentTime+t,o=this.ctx.createOscillator();o.type=s,o.frequency.value=e;let c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(r,a+.02),c.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(c).connect(this.master),o.start(a),o.stop(a+n+.05)}fanfare(e=1){if(!this.ctx)return;[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.tone(n,s*.09,.35)),e>=3&&[1174.66,1318.5,1567.98].forEach((n,s)=>this.tone(n,.4+s*.08,.5,"sine",.14)),e>=5&&[783.99,987.77,1174.66,1567.98].forEach(n=>this.tone(n,.75,1.2,"sine",.08))}legend(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type="sine",n.frequency.setValueAtTime(95,t),n.frequency.exponentialRampToValueAtTime(32,t+1.4);let s=e.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.9,t+.03),s.gain.exponentialRampToValueAtTime(1e-4,t+1.8),n.connect(s).connect(this.master),n.start(t),n.stop(t+1.9),this.splash(2.2);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(300,t+.2),r.frequency.exponentialRampToValueAtTime(3200,t+3),r.Q.value=2;let a=e.createGain();a.gain.setValueAtTime(1e-4,t+.2),a.gain.exponentialRampToValueAtTime(.16,t+2.6),a.gain.setValueAtTime(.16,t+3.6),a.gain.exponentialRampToValueAtTime(1e-4,t+6.5),r.connect(a).connect(this.master);for(let o of[220,277.18,329.63,440,554.37])for(let c of[-7,7]){let l=e.createOscillator();l.type="sawtooth",l.frequency.value=o,l.detune.value=c,l.connect(r),l.start(t+.2),l.stop(t+6.6)}}legendTitle(){this.ctx&&([880,1108.73,1318.51,1760,2217.46].forEach((e,t)=>this.tone(e,t*.11,1.6,"sine",.12)),[440,554.37,659.25].forEach(e=>this.tone(e,0,2.4,"triangle",.07)))}fail(){this.ctx&&[392,329.63,261.63].forEach((e,t)=>this.tone(e,t*.14,.3,"triangle",.14))}coin(){this.ctx&&(this.tone(987.77,0,.08,"square",.06),this.tone(1318.5,.07,.25,"square",.06))}};var G=i=>document.getElementById(i),ii=(i,e)=>i+Math.random()*(e-i),Ot=(i,e,t)=>i<e?e:i>t?t:i,ir=(i,e,t)=>i+(e-i)*t,Vt=()=>new b,U_=45,bd="nakssiwang-gogo-v1",Mp=2e5;function fp(){return{coins:Mp,rod:0,owned:[0],log:{},hour:6.2,total:0,loc:"lake",unlocked:["lake"],tanks:[[]],tankIdx:0,spot:{},spotsOwned:[],walkPos:{},decorOwned:[],tankDecor:[[]],bait:"worm",baits:{},char:Qu(),settings:{vib:!0,vibStrength:1,sound:!0,sensors:!0,sens:1,quality:"medium"}}}function H_(){try{let i=JSON.parse(localStorage.getItem(bd));if(i){let e=fp();return{...e,...i,settings:{...e.settings,...i.settings||{}}}}}catch{}return{...fp(),testBonus:1}}var D=H_();Array.isArray(D.tank)&&((!D.tanks||!D.tanks.some(i=>i.length))&&(D.tanks=[D.tank]),delete D.tank);(!Array.isArray(D.tanks)||!D.tanks.length)&&(D.tanks=[[]]);D.tankIdx<D.tanks.length||(D.tankIdx=0);Object.defineProperty(D,"tank",{get:()=>D.tanks[D.tankIdx],enumerable:!1,configurable:!0});Array.isArray(D.decorOn)&&((!D.tankDecor||!D.tankDecor.some(i=>i.length))&&(D.tankDecor=[D.decorOn]),delete D.decorOn);Array.isArray(D.tankDecor)||(D.tankDecor=[[]]);for(;D.tankDecor.length<D.tanks.length;)D.tankDecor.push([]);Object.defineProperty(D,"decorOn",{get:()=>D.tankDecor[D.tankIdx],set:i=>{D.tankDecor[D.tankIdx]=i},enumerable:!1,configurable:!0});if(!D.char||!D.char.stats){D.char=Qu();let i=0;for(let[e,t]of Object.entries(D.log||{})){let n=$t.find(r=>r.id===e);if(!n||!t.n)continue;let s={len:(n.len[0]+n.len[1])/2};i+=Fc(n,s,!0)+Fc(n,s,!1)*(t.n-1)}i&&zc(D.char,i)}var vi=i=>D.char.stats[i]||0,oa=i=>D.char.level<Tn(i);function N_(){let i=_s[D.rod];return{...i,power:i.power*(1+.03*vi("str")),reel:i.reel*(1+.03*vi("str")),tolerance:i.tolerance*(1+.025*vi("dex"))}}var pp=()=>D.tanks.reduce((i,e)=>i+e.length,0);function rd(){return D.tank.length<ji?D.tankIdx:D.tanks.findIndex(e=>e.length<ji)}var Dt={pos:null,acc:0,status:"idle",here:null,announced:null};D.testBonus||(D.testBonus=1,D.coins+=Mp);function Qi(){return hp(D.bait)}function wd(i){return i.pack===1/0||i.reusable?1/0:D.baits[i.id]||0}function rl(i){return i.id==="worm"||(i.reusable?D.baits[i.id]>0:(D.baits[i.id]||0)>0)}function ut(){D.hour=lt.hour;try{localStorage.setItem(bd,JSON.stringify(D))}catch{}}var la=G("scene"),Rn=new Wr({canvas:la,antialias:!0,powerPreference:"high-performance"}),rr=no[D.settings.quality]?D.settings.quality:"medium",_p=no[rr];Rn.setPixelRatio(Math.min(window.devicePixelRatio||1,_p.pixelRatio));Rn.toneMapping=ja;Rn.toneMappingExposure=.95;Rn.shadowMap.enabled=_p.shadows;Rn.shadowMap.type=Su;var sn=new Cn,Mt=new Ut(60,1,.05,1200);Mt.rotation.order="YXZ";function bp(){let i=window.innerWidth,e=window.innerHeight;Rn.setSize(i,e,!1),Mt.aspect=i/e,Mt.fov=i/e<1.2?75:60,Mt.updateProjectionMatrix()}window.addEventListener("resize",()=>{bp(),typeof gt!="undefined"&&gt.resize(window.innerWidth,window.innerHeight)});bp();var ji=8,Ki=[0,3e3,8e3,2e4,5e4],lt=new io(sn,Wn(D.loc),Rn,rr),Qe=null,Ed=i=>Math.atan2(Math.sin(i),Math.cos(i));function ha(i){let e=i-Qe.yaw;return[Math.sin(e),-Math.cos(e)]}function Sd(i){let e=D.walkPos&&D.walkPos[D.loc];i==="free"&&e&&sr(e.x,e.z)!==null?(Qe=wp(e.x,e.z,e.yaw),He.set(e.x,Qe.ground+ml,e.z),D.spot[D.loc]="free"):(Qe=lt.spotById(i==="free"?"pier":i),He.copy(Qe.pos),D.spot[D.loc]=Qe.def.id),at.tYaw=at.yaw=0,at.tPitch=at.pitch=0,Ke.yaw=Ke.tYaw=0}var ml=1.65,F_={id:"free",kind:"walk",name:"\uC790\uC720 \uD3EC\uC778\uD2B8",icon:"\u{1F6B6}",bonus:{}};function sr(i,e){if(Wn(D.loc).pier==="concrete"){if(Math.abs(i)<1.2&&e>-10&&e<14)return .62}else if(Math.abs(i)<1.2&&e>-8.1&&e<6.1)return .62;for(let s of lt.spots)if(s.def.kind==="rock"&&(i-s.base.x)**2+(e-s.base.z)**2<1.35*1.35)return s.ground;let n=jt(i,e);return n<-.55||Ku(i,e)>1.55?null:n}function z_(i,e){let t=Wn(D.loc);if(sr(i,e)===.62&&Math.abs(i)<1.3)return t.pier==="concrete"?"stone":"wood";if(jt(i,e)<.02)return"water";for(let n of lt.spots)if(n.def.kind==="rock"&&(i-n.base.x)**2+(e-n.base.z)**2<2)return"stone";return D.loc==="glacier"?"snow":"earth"}function Td(i,e){for(let t of lt.spots){if(t.def.kind==="boat"||t.def.kind==="ice")continue;let n=t.def.kind==="pier"?t.pos:t.base,s=t.def.kind==="pier"?3.2:t.def.kind==="rock"?1.8:4.5;if((i-n.x)**2+(e-n.z)**2<s*s)return t.def}return F_}function wp(i,e,t){var s;let n=(s=sr(i,e))!=null?s:0;return{def:Td(i,e),pos:new b(i,n+ml,e),yaw:t,ground:n,base:new b(i,n,e),free:!0}}var mt={keys:{f:0,b:0,l:0,r:0,tl:0,tr:0,run:0},speed:0,phase:0,holdT:0,defT:0};function B_(i){for(let e=7;e<48;e+=.8){let t=He.x+Math.sin(-i)*e,n=He.z-Math.cos(i)*e;if(jt(t,n)<-.8)return!0}return!1}function Rd(){if(L.state==="ready"){if(Qe.def.kind==="boat"||Qe.def.kind==="ice"){Pt("\uC5EC\uAE30\uC11C\uB294 \uAC78\uC744 \uC218 \uC5C6\uC5B4\uC694 \xB7 \u{1F4CD}\uB85C \uBB3C\uAC00\uB85C \uB3CC\uC544\uAC00\uC138\uC694",2,"bad");return}Qe.free||(Qe=wp(He.x,He.z,Qe.yaw)),mt.speed=0,Yt("walk"),it.tick()}}function Ad(){if(L.state!=="walk")return;if(Ep(),!B_(Qe.yaw)){Pt("\uC55E\uCABD\uC5D0 \uBB3C\uC774 \uC5C6\uC5B4\uC694 \xB7 \uBB3C\uC744 \uBC14\uB77C\uBCF4\uACE0 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694",2,"bad");return}let i=Td(He.x,He.z);Qe.def=i,D.walkPos[D.loc]={x:He.x,z:He.z,yaw:Qe.yaw},D.spot[D.loc]="free",ut();for(let e in mt.keys)mt.keys[e]=0;Yt("ready"),vn(!0),Pt(`${i.icon} ${i.name}\uC5D0\uC11C \uB09A\uC2DC \uC2DC\uC791`,1.6)}function Ep(){let i=at.yaw;Qe.yaw=Ed(Qe.yaw+i),at.yaw-=i,at.tYaw-=i}var mp=0;function O_(){performance.now()-mp<600||(mp=performance.now(),it.tick(),qe.step("earth"))}function V_(i){var h,u;let e=mt.keys,t=e.tr-e.tl;t&&(at.tYaw-=t*1.3*i),Ep();let n=e.f-e.b,s=e.r-e.l,r=n||s;mt.holdT=r?mt.holdT+i:0;let a=e.run||mt.holdT>2.2,o=r?a?3.4:1.6:0;if(mt.speed+=(o-mt.speed)*Math.min(1,i*(r?4:8)),mt.speed>.02&&(r||mt.lastDir)){if(r){let I=Math.hypot(n,s);mt.lastDir=[n/I,s/I]}let[d,f]=mt.lastDir,g=Qe.yaw,y=-Math.sin(g),p=-Math.cos(g),m=Math.cos(g),x=-Math.sin(g),M=jt(He.x,He.z)<-.05?.6:1,v=mt.speed*i*M,A=(y*d+m*f)*v,S=(p*d+x*f)*v,R=(h=sr(He.x,He.z))!=null?h:Qe.ground,C=(I,z)=>{let B=sr(I,z);if(B===null)return!1;let O=B-R,J=Math.hypot(I-He.x,z-He.z)||1e-4;return O<.9||O/J<1.1||Math.abs(O)<.08},w=(I,z)=>{let[B,O,J]=lt.resolveCollision(I,z,.42);return!C(B,O)||(J&&O_(),J&&Math.hypot(B-He.x,O-He.z)<v*.15)?!1:(He.x=B,He.z=O,!0)};!w(He.x+A,He.z+S)&&!w(He.x+A,He.z)&&!w(He.x,He.z+S)&&(mt.speed*=.5);let _=mt.phase;mt.phase+=v*4.4,Math.floor(_/Math.PI)!==Math.floor(mt.phase/Math.PI)&&mt.speed>.6&&qe.step(z_(He.x,He.z))}else r||(mt.lastDir=null);let c=(u=sr(He.x,He.z))!=null?u:Qe.ground;Qe.ground+=(c-Qe.ground)*Math.min(1,i*10);let l=Math.min(1,mt.speed/1.6)*(mt.speed>2?.05:.032);if(He.y=Qe.ground+ml+Math.abs(Math.sin(mt.phase))*l-l*.5,Qe.pos.copy(He),Qe.base.set(He.x,Qe.ground,He.z),mt.defT-=i,mt.defT<=0){mt.defT=.3;let d=Td(He.x,He.z);d!==Qe.def&&(Qe.def=d,vn(!0))}}var ra=new jn(16777215,.5);sn.add(ra,ra.target);lt.setHour(D.hour);var Ii=new $c(sn),Cd=new Kc(sn),er=new Yc(sn),gp=new lo(sn,()=>Ai($t.find(i=>i.id==="loach"),8)),G_=new tl(()=>Ai($t.find(i=>i.id==="loach"),8)),Dn=new Zc(sn),Ts=new Qc(sn),Gt=new Jc,qe=new nl;function es(){let i=D.settings;it.enabled=i.vib,it.strength=i.vibStrength,qe.setEnabled(i.sound),Gt.useSensors=i.sensors,Gt.sensitivity=i.sens,Ii.setColor(_s[D.rod].color)}es();var Ke={yaw:0,pitch:-.1,tYaw:0,tPitch:-.1,shake:0},at={yaw:0,pitch:0,tYaw:0,tPitch:0,drag:null,lastTap:0},uo=new Set(["ready","walk","waiting","approach","retrieve"]),Pd=new ft,yp=new Lt(0,0,0,"YXZ");function W_(i,e){Ke.yaw+=(Ke.tYaw-Ke.yaw)*Math.min(1,i*2.2),Ke.pitch+=(Ke.tPitch-Ke.pitch)*Math.min(1,i*2.2),Ke.shake=Math.max(0,Ke.shake-i*2);let t=Math.sin(e*.6)*.008+(Math.random()-.5)*Ke.shake*.02,n=Math.sin(e*.83)*.01+(Math.random()-.5)*Ke.shake*.02,s=lt.spotBob(Qe),r=Ot(-(Ke.pitch+at.pitch)-.45,0,.7),a=Qe.yaw+Ke.yaw+at.yaw;Mt.position.set(He.x+t-Math.sin(a)*r*.6,He.y+n+s.y-r*.24,He.z-Math.cos(a)*r*.6),L.lean=r,document.body.classList.toggle("peer",r>.25&&uo.has(L.state)),!uo.has(L.state)&&!at.drag&&(at.tYaw=0,at.tPitch=0);let o=Math.min(1,i*(at.drag?14:uo.has(L.state)?6:3.5));at.yaw+=(at.tYaw-at.yaw)*o,at.pitch+=(at.tPitch-at.pitch)*o,yp.set(Ke.pitch+n*.2+s.pitch*.6,Qe.yaw+Ke.yaw+t*.2,s.roll*.6),Pd.setFromEuler(yp),Mt.rotation.set(Ot(Ke.pitch+at.pitch+n*.2+s.pitch*.6,-1.45,1.2),Qe.yaw+Ke.yaw+at.yaw+t*.2,s.roll*.6),Mt.updateMatrixWorld(),G("btnRecenter").classList.toggle("show",uo.has(L.state)&&L.state!=="walk"&&(Math.abs(at.tYaw)>.25||Math.abs(at.tPitch)>.2)),ra.position.copy(Mt.position).add(Vt().set(.6,1.2,.8).applyQuaternion(Mt.quaternion)),ra.target.position.copy(Mt.position).add(Vt().set(0,0,-3).applyQuaternion(Mt.quaternion));let c=L.state==="landing"||L.state==="legendLanding"||L.state==="showcase";ra.intensity+=((c?2.2:.45+lt.night*.3)-ra.intensity)*Math.min(1,i*3)}function dd(i=-1.8){for(let n=0;n<60;n++){let[s,r]=ha((Math.random()-.5)*1.8),a=8+Math.random()*75,o=He.x+s*a,c=He.z+r*a;if(jt(o,c)<i)return new b(o,0,c)}let[e,t]=ha(0);return new b(He.x+e*30,0,He.z+t*30)}function Sp(i,e){let t=0,n=i.map(r=>{let a=e(r);return t+=a,a}),s=Math.random()*t;for(let r=0;r<i.length;r++)if(s-=n[r],s<=0)return i[r];return i[i.length-1]}function Tp(i,e=1.7){return i.len[0]+(i.len[1]-i.len[0])*Math.pow(Math.random(),e)}function Rp(){return $t.filter(i=>i.locs.includes(D.loc))}var ar=[];function gl(){let i=Sp(Rp(),n=>(bs.has(n.id)&&!(dl()&&dl().fish===n.id)?0:1)*Math.pow(Pn[n.rarity].weight,.75)*(ju(n,lt.hour)?1:.3)),e=Ai(i,Tp(i)),t=dd(-2.2);e.group.position.set(t.x,i.shape.flat?-2:ii(-1.4,-.6),t.z),e.data={target:dd(-2.2),speed:ii(.35,.9)*(.6+i.speed*.4),heading:Math.random()*6.28,depth:e.group.position.y},sn.add(e.group),ar.push(e)}Sd(D.spot[D.loc]||"pier");for(let i=0;i<7;i++)gl();var ad=30;function Ap(i,e,t,n,s=1.4){let r=i.group.position,a=e.x-r.x,o=e.z-r.z,l=Math.atan2(-o,a)-i.data.heading;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;let h=Ot(l,-s*n,s*n);return i.data.heading+=h,r.x+=Math.cos(i.data.heading)*t*n,r.z-=Math.sin(i.data.heading)*t*n,i.group.rotation.y=i.data.heading,i.uniforms.uBend.value+=(Ot(-l*.25,-.12,.12)-i.uniforms.uBend.value)*Math.min(1,n*3),Math.hypot(a,o)}function Li(i,e,t,n=.06){let s=5+t*9/Math.max(.3,i.lenM);i.uniforms.uFreq.value=1,i.uniforms.uTime.value+=e*Math.min(s,18),i.uniforms.uAmp.value+=(n-i.uniforms.uAmp.value)*Math.min(1,e*4)}function X_(i){for(let e of ar){Ap(e,e.data.target,e.data.speed,i,.9)<2&&(e.data.target=dd(-2.2));let n=e.group.position,s=jt(n.x,n.z)+.35;n.y+=(Math.min(-.45,Math.max(e.data.depth,s))-n.y)*Math.min(1,i),Li(e,i,e.data.speed,.05)}if(ad-=i,ad<0){ad=ii(25,45);let e=ar.shift();sn.remove(e.group),yi(e),gl()}}var al=[];function Id(i){i&&(i.data=i.data||{},i.data.fleeT=0,al.push(i))}function q_(i){for(let e=al.length-1;e>=0;e--){let t=al[e];t.data.fleeT+=i;let n=t.group.rotation.y;t.group.position.x+=Math.cos(n)*3*i,t.group.position.z-=Math.sin(n)*3*i,t.group.position.y-=.8*i,t.inner.rotation.z=Math.max(t.inner.rotation.z-i*2,-.4),Li(t,i,3,.12),t.data.fleeT>2.5&&(sn.remove(t.group),yi(t),al.splice(e,1))}}var L={state:"title",t:0,aim:0,power:0,target:Vt(),castDist:0,zone:"near",bobberPos:Vt(),bobberDip:0,bobberDipTarget:0,flightStart:Vt(),flightDur:1,released:!1,waitT:0,fish:null,nibbles:0,nibbleT:0,biteWindow:1,rodElev:.75,rodElevT:.75,reelHeld:!1,fight:null,landing:null,catchInfo:null,retrieveStart:Vt(),panel:null};window.__game=L;function Yt(i){var e;if(i!=="fight"&&G("dirHint").classList.remove("show"),L.state=i,L.t=0,document.body.dataset.state=i,ab(),["ready","walk"].includes(i)||(e=G("baitDrawer"))==null||e.classList.remove("show"),i==="ready"&&L.baitOut){let t=L.baitOut;L.baitOut=null,setTimeout(()=>Pt(`${t.icon} ${t.name}\uC744(\uB97C) \uB2E4 \uC37C\uC5B4\uC694 \xB7 \u{1FAB1} \uC9C0\uB801\uC774\uB85C \uBC14\uAFE8\uC5B4\uC694 (\u{1F6D2} \uC0C1\uC810\uC5D0\uC11C \uB2E4\uC2DC \uC0B4 \uC218 \uC788\uC5B4\uC694)`,3,"warn"),900)}}function $_(i){return i<18?"near":i<32?"mid":"far"}var fd={near:"\uAC00\uAE4C\uC6B4 \uBB3C\uAC00",mid:"\uD638\uC218 \uC911\uAC04",far:"\uBA3C \uAE4A\uC740 \uACF3"},ol=0;function Pt(i,e=2.2,t=""){let n=G("toast");n.textContent=i,n.className="show "+t,ol=e}function ti(i){G("prompt").innerHTML=i}function yl(){return Gt.sensorsAvailable()&&Gt.hasGyro}function Y_(){Yt("charging"),L.power=0}function Ld(i){i=Ot(i,.08,1),L.aim=Ot(Gt.steer*.45,-.5,.5);let e=7+i*41,t=He.x,n=He.z;for(;e>5;e-=.8){let[a,o]=ha(L.aim),c=t+a*e,l=n+o*e;if(jt(c,l)<-.8){L.target.set(c,0,l);break}}L.castDist=e,L.zone=$_(e);let s=Qe.def.bonus&&Qe.def.bonus.zoneShift||0,r=["near","mid","far"];L.fishZone=r[Ot(r.indexOf(L.zone)+s,0,2)],L.released=!1,L.flightDur=.55+e*.02,Yt("casting"),it.cast(),qe.whoosh(),Gt.clearSwings()}function Cp(){let i=lt.hour;return Sp(Rp(),e=>{let t=Pn[e.rarity].weight;t*=ju(e,i)?1:.1,t*=e.zone===(L.fishZone||L.zone)?1.9:.65;let n=Qe.def.bonus||{};if(n.rare&&e.rarity>=3&&(t*=n.rare),bs.has(e.id)){let s=dl();if(!s||s.fish!==e.id)return 0;t*=e.rarity>=5?10:5}return D.rod<e.minRod&&(t*=.45),t*=Qi().factor(e),oa(e)?0:(e.rarity>=3&&(t*=1+.05*vi("luk")),t)})}function Z_(){let i=Cp();ll&&(i=ll,ll=null);let e=Qe.def.bonus||{},t=Qi(),n=Tp(i,1.7/((e.size||1)*(t.factor(i)>=1?t.size:1)*(1+.012*vi("luk")))),s=Ai(i,n),r=null;for(let a=0;a<12;a++){let o=Math.random()*Math.PI*2,c=L.target.x+Math.cos(o)*7,l=L.target.z+Math.sin(o)*7;if(jt(c,l)<-1.4){r=new b(c,-1.4,l);break}}if(!r){let[a,o]=ha(L.aim);r=new b(L.target.x+a*5,-1.2,L.target.z+o*5)}s.group.position.copy(r),s.data={heading:Math.atan2(-(L.target.z-r.z),L.target.x-r.x),speed:.9},s.group.rotation.y=s.data.heading,sn.add(s.group),L.fish=s,Yt("approach")}function J_(i){let e=i.data.heading;return new b(L.target.x-Math.cos(e)*i.lenM*.5,-.35-i.lenM*.1,L.target.z+Math.sin(e)*i.lenM*.5)}function Pp(i){let e=L.fish,t=e.sp,n=(e.lengthCm-t.len[0])/(t.len[1]-t.len[0]),s=L.target.x-He.x,r=L.target.z-He.z;L.fight={dist:Math.hypot(s,r),ang:Ed(Math.atan2(s,-r)+Qe.yaw),stamina:1,tension:.45,lateral:0,lateralT:0,runAway:1,runT:1,burst:0,modeT:.4,snapT:0,slackT:0,jumpT:-1,jumpDur:1,jumpH:.8,pump:0,sizeF:n,depth:-.4,dragAcc:0,reelAcc:0,wake:0,maxDist:0},L.fight.maxDist=L.fight.dist+25,it.hookSet(),qe.splash(.8),Dn.splash(L.bobberPos,.8,50),Ke.shake=.6,Yt("fight");let a=Pn[t.rarity];Pt(i>=7?"\uC644\uBCBD\uD55C \uCC54\uC9C8!":"\uAC78\uB838\uB2E4!",1.4,"good"),G("fishHint").textContent=t.rarity>=4?"\uC5C4\uCCAD\uB09C \uD798\uC774\uB2E4\u2026! \uB300\uBB3C\uC774\uB2E4!":t.rarity>=3?"\uBB35\uC9C1\uD55C \uC190\uB9DB! \uBC94\uC0C1\uCE58 \uC54A\uB2E4":"\uBB34\uC5B8\uAC00 \uAC78\uB838\uB2E4!",G("fishHint").style.color=t.rarity>=4?a.color:""}function nr(i,e=!0){Pt(i,2.6,"bad"),qe.fail(),L.fish&&(Id(L.fish),L.fish=null),L.fight=null,e?Ip():Yt("ready")}function Ip(){L.retrieveStart.copy(L.bobberPos),Yt("retrieve")}function K_(i,e){return i.k*e*e*e}function Lp(){let i=L.fish,e=i.sp,t=i.lengthCm,n=K_(e,t),{affixes:s,ancient:r}=Z0(e),a={id:e.id,len:t,affixes:s,ancient:r,loc:D.loc,hour:lt.hour,t:Date.now()},o=Bc(a,e),c=D.log[e.id],l=!c,h=!!c&&t>c.maxLen;D.log[e.id]={n:(c?c.n:0)+1,maxLen:Math.max(c?c.maxLen:0,t),maxW:Math.max(c?c.maxW:0,n),best:!c||h||!c.best?a:c.best},D.total++;let u=Fc(e,a,l),d=D.char.level,f=zc(D.char,u);ut(),L.catchInfo={sp:e,rec:a,value:o.value,isNew:l,isRecord:h,xp:u,ups:f,lvBefore:d};let g=i.group.position.clone(),y=i.group.quaternion.clone();if(L.landing={start:g,startQ:y,startScale:i.group.scale.x},bs.has(e.id)){Q_(g,a);return}Dn.splash(g,1.2,70),qe.splash(1.4),it.catch(),Yt("landing")}var Es={LEAP:2.8,TO_SHOW:4,CARD:4.7};function Q_(i,e){let t=dl(),n=t?t.name:Wn(D.loc).name;e.legendPlace=n,D.legendCaught=D.legendCaught||{},D.legendCaught[e.id]||(D.legendCaught[e.id]={t:e.t,place:n,len:e.len}),ut(),L.legend={apex:null,titled:!1,drop:0,place:n},L.timeScale=.25,Ts.start(i),Ts.set(1,110),Dn.splash(i,2.6,160),Dn.ripple(i,6,2.6),Dn.ripple(i,10,3.4),Ke.shake=1.4,qe.legend(),it.pattern([[90,255],[40,0],[500,140],[120,0],[260,220]]);let s=L.fish.sp;G("legendTitle").innerHTML=`<div class="ltRays"></div><div class="ltSmall">\u269C LEGENDARY CATCH \u269C</div>
    <div class="ltBig">\uC804\uC124 \uD3EC\uD68D</div><div class="ltName" style="color:${Pn[s.rarity].color}">${s.name}</div>
    <div class="ltSub">${e.len.toFixed(1)}cm \xB7 ${n} \xB7 ${new Date(e.t).toLocaleDateString("ko-KR")}</div>`,document.body.classList.add("cine"),G("cineFlash").classList.remove("go"),G("cineFlash").offsetWidth,G("cineFlash").classList.add("go"),Yt("legendLanding")}function j_(i){let e=L.fish,t=L.landing,n=L.legend,s=L.t;if(s<Es.LEAP){let r=s/Es.LEAP,a=1-(1-r)*(1-r),o=Vt().copy(Mt.position).sub(t.start).setY(0).normalize();e.group.position.copy(t.start).addScaledVector(o,a*2.2),e.group.position.y=t.start.y+a*3.6;let c=new ft().setFromAxisAngle(Vt().set(0,1,0),r*2.4),l=new ft().setFromAxisAngle(Vt().set(0,0,1),Math.sin(r*Math.PI)*.6);e.group.quaternion.copy(t.startQ).premultiply(c).multiply(l),e.group.scale.setScalar(t.startScale*(1+a*.25)),Li(e,i*.35,3,.22),n.drop-=i,n.drop<=0&&r<.85&&(n.drop=.07,Dn.splash(e.group.position,.25,5));let h=e.group.position.x-Mt.position.x,u=e.group.position.z-Mt.position.z;Ke.tYaw=Ed(Math.atan2(-h,-u)-Qe.yaw),Ke.tPitch=Ot(Math.atan2(e.group.position.y-Mt.position.y,Math.hypot(h,u)),-.3,.55),n.apex={pos:e.group.position.clone(),quat:e.group.quaternion.clone(),scale:e.group.scale.x}}else{n.titled||(n.titled=!0,L.timeScale=1,Ts.set(.55,35),G("legendTitle").classList.add("show"),qe.legendTitle(),it.pattern([[70,255],[50,0],[70,255],[50,0],[220,255]]),Ke.shake=.5);let r=Ot((s-Es.LEAP)/(Es.TO_SHOW-Es.LEAP),0,1),a=r*r*(3-2*r);Ke.tYaw=Ke.tYaw*(1-a),Ke.tPitch=ir(Ke.tPitch,-.08,a);let o=pd({});e.group.position.lerpVectors(n.apex.pos,o.pos,a),e.group.quaternion.slerpQuaternions(n.apex.quat,o.quat,a),e.group.scale.setScalar(ir(n.apex.scale,o.scale,a)),e.inner.rotation.x=ir(e.restRotX,e.showRotX,a),Li(e,i,2.5,.12),s>=Es.CARD&&(G("legendTitle").classList.remove("show"),G("legendTitle").classList.add("away"),document.body.classList.remove("cine"),Ts.set(0,0),Ts.aura=e.group,Ts.spawnRate=45,Yt("showcase"),Dp(),setTimeout(()=>G("legendTitle").classList.remove("away"),900))}L.rodElevT=.6,ti("")}function eb(){L.state==="legendLanding"&&L.t<Es.LEAP-.05&&(L.t=Es.LEAP-.05)}function pd(i){let e=Vt().set(1,0,0).applyQuaternion(Mt.quaternion),t=Vt().set(0,1,0).applyQuaternion(Mt.quaternion),n=Vt().set(0,0,-1).applyQuaternion(Mt.quaternion);i.pos=Vt().copy(Mt.position).addScaledVector(n,1.45).addScaledVector(e,.42).addScaledVector(t,.06);let s=new Ue().makeBasis(Vt().copy(e).negate(),t,n);return i.quat=new ft().setFromRotationMatrix(s),i.scale=Ot(.75+L.fish.lenM*.45,.85,1.45),i}function Dp(){let i=L.catchInfo,e=!!i.rec.legendPlace,t=e?`\u{1F4CD} \uC804\uC124 \uD3EC\uD68D \xB7 ${i.rec.legendPlace}`:i.rec.ancient?"\u269C \uACE0\uB300 \uAC1C\uCCB4 \uBC1C\uACAC!":i.isNew?"\u{1F195} \uC0C8\uB85C\uC6B4 \uC5B4\uC885!":i.isRecord?"\u{1F3C6} \uCD5C\uACE0 \uAE30\uB85D \uAC31\uC2E0!":"";G("card").classList.toggle("legendCard",e);let n=rd(),s=n<0,r=Ki[D.tanks.length];G("card").innerHTML=Oc(i.rec,i.sp,{badge:t,img:Ud(i.sp)})+`<div class="xpStrip">\u2728 \uACBD\uD5D8\uCE58 <b>+${i.xp}</b>${i.ups?` \xB7 <em>\uB808\uBCA8 \uC5C5! Lv.${D.char.level}</em>`:` \xB7 Lv.${D.char.level} (${Math.round(D.char.xp/Zs(D.char.level)*100)}%)`}</div><div class="d4btns">
      <button id="cardSell" class="d4btn gold">\uD310\uB9E4 <b>+${i.value.toLocaleString()}</b></button>
      <button id="cardKeep" class="d4btn" ${s&&!(r&&D.coins>=r)?"disabled":""}>${s?r?`\u{1F420} \uC5B4\uD56D \uAC00\uB4DD \xB7 \uC0C8 \uC5B4\uD56D \uC0AC\uC11C \uB123\uAE30 <small>\u{1F4B0} ${r.toLocaleString()}</small>`:"\u{1F420} \uC5B4\uD56D\uC774 \uBAA8\uB450 \uAC00\uB4DD \uCC3C\uC5B4\uC694":`\u{1F420} \uC5B4\uD56D${D.tanks.length>1?" "+(n+1):""}\uC5D0 \uB123\uAE30 <small>${D.tanks[n].length}/${ji}</small>`}</button>
    </div>`,G("cardSell").onclick=()=>{D.coins+=i.value,ut(),qe.coin(),Pt(`+${i.value.toLocaleString()} \uCF54\uC778`,1.4,"good"),md()},G("cardKeep").onclick=()=>{let a=rd();a<0&&(Hd(),a=rd()),!(a<0)&&(D.tanks[a].push(i.rec),setTimeout(fo,4e3),ut(),qe.plop(1),Pt(`\uC5B4\uD56D${D.tanks.length>1?" "+(a+1):""}\uC5D0 \uB123\uC5C8\uC5B4\uC694 (${D.tanks[a].length}/${ji})${D.tanks[a].length>=ji?" \xB7 \uAC00\uB4DD \uCC3C\uC5B4\uC694":""}`,1.8,"good"),md())},G("card").classList.add("show"),qe.fanfare(i.sp.rarity+(i.rec.ancient?2:0)),(i.sp.rarity>=4||i.rec.ancient)&&it.pattern([[80,255],[60,0],[80,255],[60,0],[300,255]]),vn(!0)}function md(){let i=L.catchInfo&&L.catchInfo.ups;G("card").classList.remove("show"),i&&setTimeout(()=>ob(i),300),Ts.stop(),L.fish&&(sn.remove(L.fish.group),yi(L.fish),L.fish=null),L.catchInfo=null,Yt("ready"),vn(!0)}var gd=Vt();function tb(i){L.t+=i;let e=Gt.popSwing(),t=yl();switch(L.state){case"title":Ke.tYaw=Math.sin(lt.time*.07)*.35,Ke.tPitch=-.05;break;case"ready":{Ke.tYaw=-Gt.steer*.25,Ke.tPitch=-.1,L.rodElevT=.8+Gt.raise*.2,ti(t?"\u{1F4F1} \uD3F0\uC744 <b>\uB4A4\uB85C \uC816\uD614\uB2E4\uAC00 \uC55E\uC73C\uB85C \uD718\uB458\uB7EC</b> \uCE90\uC2A4\uD305!<br><small>\uC138\uAC8C \uD718\uB450\uB97C\uC218\uB85D \uBA40\uB9AC \xB7 \uC88C\uC6B0\uB85C \uAE30\uC6B8\uC5EC \uBC29\uD5A5 \uC870\uC808</small>":"\u{1F3A3} <b>\uB358\uC9C0\uAE30</b> \uBC84\uD2BC\uC744 \uAE38\uAC8C \uB20C\uB7EC \uD798\uC744 \uBAA8\uC558\uB2E4\uAC00 \uB5BC\uC138\uC694<br><small>\uD654\uBA74\uC744 \uB4DC\uB798\uADF8\uD558\uBA74 \uC8FC\uBCC0 \uD48D\uACBD\uC744 \uB458\uB7EC\uBCFC \uC218 \uC788\uC5B4\uC694</small>"),e>0&&L.t>.4&&Ld(Ot((e-3)/9,.12,1));break}case"walk":{Ke.tYaw=0,Ke.tPitch=-.06,L.rodElevT=.55,V_(i),ti("\u{1F6B6} <b>\u25B2\u25BC</b> \uC55E\uB4A4 \xB7 <b>\u25C0\u25B6</b> \uC606\uAC78\uC74C \xB7 <b>\u21BA\u21BB</b> \uB3CC\uAE30 \xB7 \uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30<br><small>\uACC4\uC18D \uB204\uB974\uBA74 \uB6F0\uC5B4\uC694 \xB7 \uBB3C\uAC00\uC5D0\uC11C \uBC1C\uBC11\uC744 \uB0B4\uB824\uB2E4\uBCF4\uBA74 \uBB3C\uC5D0 \uBE44\uCE5C \uB0B4 \uBAA8\uC2B5 \xB7 \uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uACF3\uC5D0\uC11C <b>\uC5EC\uAE30\uC11C \uB09A\uC2DC</b></small>");break}case"charging":{L.power=.5-.5*Math.cos(L.t*Math.PI*1.4),G("powerFill").style.width=(L.power*100).toFixed(0)+"%",L.rodElevT=.8+L.power*.5,Ke.tYaw=-Gt.steer*.25,ti("\uC190\uC744 \uB5BC\uBA74 \uB358\uC9D1\uB2C8\uB2E4!");break}case"casting":{let n=L.t;if(n<.16?L.rodElevT=1.35:n<.38?L.rodElevT=.25:L.rodElevT=.55,Ke.tYaw=-L.aim*.6,!L.released&&n>.28&&(L.released=!0,L.flightStart.copy(Ii.tip),L.flightT0=n),L.released){let s=Ot((n-L.flightT0)/L.flightDur,0,1);L.bobberPos.lerpVectors(L.flightStart,L.target,s),L.bobberPos.y=ir(L.flightStart.y,0,s)+Math.sin(Math.PI*s)*(1.5+L.castDist*.16),s>=1&&(L.bobberPos.copy(L.target),Dn.splash(L.target,.5,30),qe.splash(.5),it.land(),L.waitT=ii(2.5,7.5)*(.85+Math.random()*.3)*Qi().speed/(1+.03*vi("sen")),L.bobberDip=0,Yt("waiting"),Pt(`${L.castDist.toFixed(1)}m \xB7 ${fd[L.zone]} \xB7 ${Qi().icon} ${Qi().name}`,1.6))}break}case"waiting":case"approach":case"nibble":{if(Ke.tYaw=-L.aim*.6,Ke.tPitch=-.12,L.rodElevT=.55+Gt.raise*.15,L.state==="waiting")ti("\uCC0C\uB97C \uC9C0\uCF1C\uBCF4\uC138\uC694\u2026 \u{1F390}<br><small>\uC785\uC9C8(\uC9C4\uB3D9)\uC774 \uC624\uBA74 \uCC38\uC558\uB2E4\uAC00, \uCC0C\uAC00 \uC465 \uB4E4\uC5B4\uAC08 \uB54C \uCC54\uC9C8! \xB7 \uB4DC\uB798\uADF8\uB85C \uD48D\uACBD \uAC10\uC0C1</small>"),L.waitT-=i,L.waitT<=0&&Z_();else if(L.state==="approach"){let n=L.fish,s=J_(n),r=Ap(n,s,Math.max(.25,Math.min(1,L.fish.data.speed*.8)),i,1.8);n.group.position.y+=(s.y-n.group.position.y)*Math.min(1,i*.8),Li(n,i,.6,.05),(r<.35||L.t>9)&&(L.nibbles=1+Math.floor(Math.random()*3),L.nibbleT=ii(.5,1.2),Yt("nibble"))}else{let n=L.fish;Li(n,i,.3,.035),L.nibbleT-=i,L.nibbleT<=0&&(L.nibbles>0?(L.nibbles--,L.bobberDip=-.07,it.nibble(),qe.plop(.25),Dn.ripple(L.bobberPos,.6,.9),L.nibbleT=ii(.7,1.6),n.group.position.x+=Math.cos(n.data.heading)*.06,n.group.position.z-=Math.sin(n.data.heading)*.06):(L.biteWindow=(.5+.75*(1-n.sp.wary)+(t?0:.35))*(1+.04*vi("sen")),it.bite(),qe.splash(.35),Dn.ripple(L.bobberPos,1,1.2),Op(),Yt("bite"))),ti("\uD1A1\u2026 \uD1A1\u2026 \uC785\uC9C8\uC774 \uC628\uB2E4! <b>\uC544\uC9C1 \uAE30\uB2E4\uB9AC\uC138\uC694</b>")}e>0&&(L.state==="nibble"||L.state==="approach")&&(nr("\uB108\uBB34 \uC131\uAE09\uD588\uC5B4\uC694! \uBB3C\uACE0\uAE30\uAC00 \uB180\uB77C \uB3C4\uB9DD\uAC14\uB2E4",!1),L.waitT=ii(3,6),Yt("waiting"));break}case"bite":{ti(t?"\u26A1 \uC9C0\uAE08! <b>\uD3F0\uC744 \uC704\uB85C \uD655 \uCC44\uC138\uC694!</b>":"\u26A1 \uC9C0\uAE08! <b>\uCC54\uC9C8!</b> \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694");let n=L.fish;if(Li(n,i,1.4,.09),n.group.position.y+=(-.7-n.group.position.y)*Math.min(1,i*3),e>0){Pp(e);break}L.t>L.biteWindow&&nr("\uBBF8\uB07C\uB9CC \uBA39\uACE0 \uB3C4\uB9DD\uAC14\uB2E4\u2026 \uD0C0\uC774\uBC0D\uC744 \uB178\uB9AC\uC138\uC694");break}case"fight":ib(i,e);break;case"landing":{let n=L.fish,s=L.landing,r=Ot(L.t/1.3,0,1),a=r*r*(3-2*r),o=pd({});n.group.position.lerpVectors(s.start,o.pos,a),n.group.position.y+=Math.sin(Math.PI*a)*.8,n.group.quaternion.slerpQuaternions(s.startQ,o.quat,a),n.group.scale.setScalar(ir(s.startScale,o.scale,a)),n.inner.rotation.z=0,n.inner.rotation.x=ir(n.restRotX,n.showRotX,a),Li(n,i,2.5,.12),Ke.tYaw=0,Ke.tPitch=-.08,L.rodElevT=.6,r>=1&&(Yt("showcase"),Dp());break}case"legendLanding":j_(i);break;case"showcase":{let n=L.fish,s=pd({});n.group.position.copy(s.pos),n.group.position.y+=Math.sin(L.t*1.5)*.02;let r=new ft().setFromAxisAngle(new b(0,1,0),Math.sin(L.t*.6)*.5);n.group.quaternion.copy(r.multiply(s.quat)),n.group.scale.setScalar(s.scale),n.inner.rotation.x=n.showRotX;let a=Math.max(0,Math.sin(L.t*2.3))>.97?.16:.04;Li(n,i,2,a),L.rodElevT=.6,ti("");break}case"retrieve":{let n=Ot(L.t/.9,0,1),s=Vt().copy(Ii.tip).add(gd.set(0,-.55,0));L.bobberPos.lerpVectors(L.retrieveStart,s,n),L.bobberPos.y+=Math.sin(Math.PI*n)*.8,L.rodElevT=.95,L.t>.15&&L.t<.8&&Math.random()<i*25&&qe.click(.06),n>=1&&Yt("ready");break}default:break}L.state!=="fight"&&(it._lastRumble=it._lastRumble||0)}function nb(i,e){let t=Math.random(),n=1-i.stamina;t<.18+n*.35?(i.runT=.1,i.lateralT=0,i.modeT=ii(1,2),i.mode="rest"):t<.5?(i.runT=1,i.lateralT=(Math.random()<.5?-1:1)*ii(.2,.6),i.modeT=ii(1.2,2.4),i.mode="run"):t<.85?(i.runT=.45,i.lateralT=Math.random()<.5?-1:1,i.modeT=ii(1.4,2.6),i.mode="side"):(i.runT=1,i.lateralT=(Math.random()-.5)*1.2,i.modeT=ii(.7,1.1),i.burst=i.modeT,i.mode="burst",it.pattern([[110,255],[40,0],[160,255]]),Ke.shake=.8,qe.drag(1)),e.jump&&i.jumpT<0&&i.dist>7&&Math.random()<e.jump&&(i.jumpT=0,i.jumpDur=.9+i.sizeF*.3,i.jumpH=.5+i.sizeF*.7,i.jumpReeled=!1)}function ib(i,e){let t=L.fight,n=L.fish,s=n.sp,r=N_();t.modeT-=i,t.modeT<=0&&nb(t,s),t.burst=Math.max(0,t.burst-i),t.lateral+=(t.lateralT-t.lateral)*Math.min(1,i*2.2),t.runAway+=(t.runT-t.runAway)*Math.min(1,i*2.5);let a=Gt.steer,o=Gt.raise,c=L.reelHeld,l=s.power*(.6+.6*t.sizeF)*(.3+.7*t.stamina)*(t.burst>0?1.7:1)/r.power,h=Ot(-t.lateral*a,-1,1);e>0&&t.jumpT<0&&(t.pump=.32,t.dist=Math.max(0,t.dist-(.8+r.power*.35)),t.stamina-=.035/s.stamina,it.pattern([[50,220],[30,0],[30,120]]),qe.click(.1,1600),Pt("\uD38C\uD551!",.6,"good")),t.pump=Math.max(0,t.pump-i*.9);let u=1-.38*h,d=l*.55*(.55+.6*t.runAway)*u+(c?.26+.22*l:-.14)-.06*o+t.pump;d=Ot(d,0,1.45),t.tension+=(d-t.tension)*Math.min(1,i*(d>t.tension?4:2.2));let f=l*s.speed*1.5*t.runAway*(c?.3:1)*i;t.tension>.95&&(f+=(t.tension-.95)*4*i);let g=c?r.reel*(1-Math.min(.85,l*.55*t.runAway))*i:0;t.dist=Ot(t.dist+f-g,0,75),t.ang+=t.lateral*.2*s.speed*i*(1-.6*Math.max(h,0)),h>0&&(t.ang-=Math.sign(t.ang)*.04*h*i),t.ang=Ot(t.ang,-.8,.8);let[y,p]=ha(t.ang),m=He.x+y*t.dist,x=He.z+p*t.dist;jt(m,x)>-.4&&t.dist>4&&(t.ang*=.98,t.lateralT=-Math.sign(t.ang)*.5),t.stamina-=i*(.022+.05*t.tension+.05*Math.max(h,0)+.02*Math.max(o,0))/s.stamina,t.stamina=Math.max(0,t.stamina);let M=0;if(t.jumpT>=0){t.jumpT===0&&(Dn.splash(n.group.position,1,60),qe.splash(1.1),it.jump(),Pt("\uC810\uD504! \uB9B4\uC744 \uBA48\uCD94\uC138\uC694!",1,"warn")),t.jumpT+=i;let le=t.jumpT/t.jumpDur;if(M=Math.sin(Math.PI*Math.min(le,1))*t.jumpH,c&&le>.15&&le<.85&&(t.jumpReeled=!0),le>=1&&(t.jumpT=-1,Dn.splash(n.group.position,.9,50),qe.splash(.9),t.jumpReeled&&Math.random()<.45)){nr("\uBC14\uB298\uC774 \uD138\uB838\uB2E4! \uC810\uD504 \uB54C\uB294 \uB9B4\uC744 \uBA48\uCDB0\uC57C \uD574\uC694");return}}if(t.tension>1?t.snapT+=i:t.snapT=Math.max(0,t.snapT-i*.6),t.snapT>r.tolerance){it.snap(),qe.snap(),Ke.shake=1,nr(D.rod<s.minRod?"\uC904\uC774 \uB04A\uC5B4\uC84C\uB2E4! \uB354 \uD2BC\uD2BC\uD55C \uB09A\uC2EF\uB300\uAC00 \uD544\uC694\uD574\uC694":"\uC904\uC774 \uB04A\uC5B4\uC84C\uB2E4! \uC7A5\uB825\uC744 \uC870\uC808\uD558\uC138\uC694");return}if(t.tension<.1?t.slackT+=i:t.slackT=Math.max(0,t.slackT-i),t.slackT>2.8){nr("\uC904\uC774 \uB290\uC2A8\uD574\uC838 \uBB3C\uACE0\uAE30\uAC00 \uBE60\uC838\uB098\uAC14\uB2E4");return}if(t.dist>t.maxDist+15){nr("\uC904\uC774 \uB2E4 \uD480\uB824\uBC84\uB838\uB2E4\u2026");return}if(t.dist<3){Lp();return}t.depth+=((t.mode==="rest"?-.25:-.45-t.runAway*.25)-t.depth)*Math.min(1,i*1.5);let v=n.group.position,[A,S]=ha(t.ang),R=He.x+A*t.dist,C=He.z+S*t.dist,w=R-v.x,_=C-v.z;v.x=R,v.z=C,v.y=M>0?M:t.depth;let I=A,z=S,B=-S,O=A,J=I*(.4+t.runAway)+B*t.lateral*1.2+w*2,Z=z*(.4+t.runAway)+O*t.lateral*1.2+_*2,W=Math.atan2(-Z,J)-n.group.rotation.y;for(;W>Math.PI;)W-=Math.PI*2;for(;W<-Math.PI;)W+=Math.PI*2;n.group.rotation.y+=W*Math.min(1,i*4),n.uniforms.uBend.value=Ot(-W*.2,-.15,.15),n.inner.rotation.z=t.jumpT>=0?ir(.7,-.7,t.jumpT/t.jumpDur):0,Li(n,i,1+t.runAway*2+(t.burst>0?2:0),.07+t.runAway*.04+(t.burst>0?.04:0)),t.wake-=i,t.wake<0&&M<=0&&(t.wake=.35,Dn.ripple(v,.6+n.lenM,1.2),t.runAway>.7&&Math.random()<.3&&Dn.splash(v,.3,8)),L.bobberPos.set(v.x-I*.5,0,v.z-z*.5),Ke.tYaw=-t.ang*.65,Ke.tPitch=-.12,L.rodElevT=.7+o*.35-t.tension*.12,it.rumble(Ot(t.tension,0,1)*.9+(t.burst>0?.1:0),performance.now()),t.dragAcc+=f*6,t.dragAcc>1&&(t.dragAcc=0,qe.drag(t.tension)),c&&(t.reelAcc+=i*14,t.reelAcc>1&&(t.reelAcc=0,qe.click(.05,2600)),Ii.crankAngle+=i*14);let j=Ot(t.tension/1.1,0,1);G("tensionFill").style.height=(j*100).toFixed(1)+"%",G("tensionFill").style.background=t.tension>1?"#ff2b2b":t.tension>.78?"#ffb020":t.tension<.15?"#7fb8ff":"#4cd964",G("tensionWrap").classList.toggle("danger",t.tension>1),G("tensionWrap").classList.toggle("slack",t.tension<.12),G("staminaFill").style.width=(t.stamina*100).toFixed(1)+"%",G("distText").textContent=t.dist.toFixed(1)+" m";let te=G("dirHint");if(Math.abs(t.lateral)>.45&&t.jumpT<0){let le=t.lateral<0;te.innerHTML=le?'<span class="arrow">\u25C0</span> \uC67C\uCABD\uC73C\uB85C \uB3C4\uB9DD! <b>\uD3F0\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uC138\uC694 \u25B6</b>':'<b>\u25C0 \uD3F0\uC744 \uC67C\uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uC138\uC694</b> \uC624\uB978\uCABD\uC73C\uB85C \uB3C4\uB9DD! <span class="arrow">\u25B6</span>',te.classList.add("show"),te.classList.toggle("good",h>.25)}else te.classList.remove("show");G("steerThumb").style.left=(50+a*45).toFixed(1)+"%",t.tension>1?ti('<span class="warnText">\u26A0 \uC904\uC774 \uB04A\uC5B4\uC9C0\uB824 \uD574\uC694! \uB9B4\uC744 \uBA48\uCD94\uC138\uC694!</span>'):t.tension<.15?ti("\uC904\uC774 \uB290\uC2A8\uD574\uC694! <b>\uB9B4\uC744 \uAC10\uC73C\uC138\uC694</b>"):t.mode==="rest"?ti("\uBB3C\uACE0\uAE30\uAC00 \uC9C0\uCCE4\uB2E4! <b>\uC9C0\uAE08 \uAC10\uC544\uC694!</b>"):ti(yl()?"\uB9B4\uC744 \uAC10\uACE0 \xB7 \uBC18\uB300\uB85C \uAE30\uC6B8\uC774\uACE0 \xB7 <b>\uD3F0\uC744 \uC704\uB85C \uCC44\uC11C \uD38C\uD551</b>":"\uB9B4 \uBC84\uD2BC\uC744 \uB20C\uB7EC \uAC10\uC73C\uC138\uC694 \xB7 \uC7A5\uB825\uC744 \uCD08\uB85D\uC0C9\uC73C\uB85C \uC720\uC9C0")}var Pi={elev:.8,yaw:0};function sb(i){Pi.elev+=(L.rodElevT-Pi.elev)*Math.min(1,i*(L.state==="casting"?14:5));let e=L.state==="walk"?Mt.quaternion:Pd,t=Vt().set(1,0,0).applyQuaternion(e),n=Vt().set(0,1,0).applyQuaternion(e),s=Vt().set(0,0,-1).applyQuaternion(e),r=Vt().copy(Mt.position).addScaledVector(t,.34).addScaledVector(n,-.38).addScaledVector(s,.4);Pi.base=r;let a=.04;L.state==="fight"&&(a+=-Gt.steer*.25),(L.state==="showcase"||L.state==="landing"||L.state==="legendLanding")&&(a=.55),Pi.yaw+=(a-Pi.yaw)*Math.min(1,i*5);let o=Vt().copy(s).multiplyScalar(Math.cos(Pi.elev)).addScaledVector(n,Math.sin(Pi.elev)).addScaledVector(t,Pi.yaw).normalize(),c,l=.1,h=.03,u=L.state;if(u==="ready"||u==="walk"||u==="charging"||u==="title"||u==="casting"&&!L.released?(L.bobberPos.copy(Ii.tip).add(gd.set(0,-.55,0)),c=L.bobberPos):u==="fight"||u==="landing"||u==="legendLanding"||u==="showcase"?(c=L.fish.group.localToWorld(Vt().set(.5,0,0)),l=u==="fight"?L.fight.tension:.9,h=u==="fight"?.12+Ot(L.fight.tension,0,1.2)*.5:.25):(c=L.bobberPos,u==="bite"&&(h=.15,l=.6)),["waiting","approach","nibble","bite","fight"].includes(u)){L.bobberDip+=((u==="bite"?-.4:0)-L.bobberDip)*Math.min(1,i*(u==="bite"?10:6));let y=lt.waterHeight(L.bobberPos.x,L.bobberPos.z);L.bobberPos.y=y-.03+L.bobberDip+Math.sin(lt.time*2.1)*.006,u==="bite"&&(L.bobberPos.x+=Math.sin(L.t*9)*.002)}er.group.visible=u!=="title"&&u!=="landing"&&u!=="legendLanding"&&u!=="showcase",er.group.position.copy(L.bobberPos);let d=L.bobberPos.distanceTo(Mt.position);er.group.scale.setScalar(1+Math.max(0,d-3)*.15),er.group.rotation.z=Math.sin(lt.time*1.7)*.08,er.tipMat.emissiveIntensity=.5+lt.night*2.5,gp.setBait(D.bait),gp.update(Vt().copy(L.bobberPos).add(gd.set(0,-.06*er.group.scale.x,0)),i,["ready","walk","charging","casting","retrieve"].includes(u)&&er.group.visible&&!(u==="casting"&&L.bobberPos.y<.05));let f=c,g=u!=="showcase";Ii.blank.visible=Ii.handle.visible=Ii.reel.visible=g,Ii.update(r,o,new b(0,1,0),f,h),Ii.updateLine(u==="fight"||u==="landing"||u==="legendLanding"?c:L.bobberPos,l,u!=="title"&&u!=="showcase"),rb(i,o,g)}var ho=new Lt(0,0,0,"YXZ");function rb(i,e,t){let n=Qe.def.kind==="boat",s=lt.spotBob(Qe);ho.setFromQuaternion(Pd),Cd.update(i,{eye:Mt.position,yaw:ho.y,headYaw:Mt.rotation.y-ho.y,headPitch:Mt.rotation.x+(L.lean||0)*1,lean:L.lean||0,eyeH:n?1.05:ml,seated:n,walkPhase:mt.phase,walking:L.state==="walk"?Math.min(1,mt.speed/1.6):0,roll:s.roll*.6,pitch:s.pitch*.6,grip:t?Vt().copy(Pi.base).addScaledVector(e,.1):null,grip2:t&&L.state!=="walk"?Vt().copy(Pi.base).addScaledVector(e,.42):null}),lt.followShadow(Mt.position.x+Math.sin(-ho.y)*12,Mt.position.z-Math.cos(ho.y)*12)}var vp=G("sensorDot"),od=0;function kp(i){return i>=4.5&&i<7?"\uC0C8\uBCBD":i>=7&&i<11?"\uC544\uCE68":i>=11&&i<16?"\uB0AE":i>=16&&i<19.5?"\uC800\uB141":"\uBC24"}function vn(i){if(od-=1,!i&&od>0)return;od=10;let e=lt.hour,t=Math.floor(e),n=Math.floor((e-t)*60);G("clock").textContent=`${kp(e)} ${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`,G("coins").textContent=D.coins.toLocaleString(),G("rodName").textContent=_s[D.rod].name,ul();let s=Wn(D.loc);G("locName").textContent=`${s.icon} ${s.name} \xB7 ${Qe.def.icon} ${Qe.def.name}`,G("tankBadge").textContent=pp()?pp():"";let r=yl();vp.classList.toggle("on",r),vp.title=r?"\uBAA8\uC158 \uC13C\uC11C \uC0AC\uC6A9 \uC911":"\uC13C\uC11C \uC5C6\uC74C - \uD130\uCE58 \uC870\uC791",document.body.classList.toggle("touchMode",!r)}function ab(){let i=G("actionBtn"),e=L.state;i.className="";let t="";e==="ready"?t="\uB358\uC9C0\uAE30":e==="walk"?(t="\uC5EC\uAE30\uC11C<br>\uB09A\uC2DC",i.className="walk"):e==="charging"?t="\uB193\uAE30!":e==="waiting"||e==="approach"||e==="nibble"?t="\uD68C\uC218":e==="bite"?(t="\uCC54\uC9C8!",i.className="hot"):e==="fight"?(t="\uB9B4 \uAC10\uAE30",i.className="reel"):i.className="hidden",i.innerHTML=t}var hl=G("actionBtn");hl.addEventListener("pointerdown",i=>{i.preventDefault(),hl.setPointerCapture(i.pointerId);let e=L.state;if(e==="ready")Y_();else if(e==="walk")Ad();else if(e==="waiting"||e==="approach"||e==="nibble"){if(e!=="waiting"){nr("\uBB3C\uACE0\uAE30\uAC00 \uB180\uB77C \uB3C4\uB9DD\uAC14\uB2E4");return}Ip()}else e==="bite"?Pp(5):e==="fight"&&(L.reelHeld=!0)});var Up=()=>{L.state==="charging"&&Ld(L.power),L.reelHeld=!1};hl.addEventListener("pointerup",Up);hl.addEventListener("pointercancel",Up);var Hp={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",KeyD:"r",ArrowLeft:"tl",KeyQ:"tl",ArrowRight:"tr",KeyE:"tr",ShiftLeft:"run",ShiftRight:"run"};window.addEventListener("keydown",i=>{(i.code==="KeyR"||i.code==="Enter")&&(L.reelHeld=!0);let e=Hp[i.code];e&&L.panel===null&&(L.state==="ready"&&e!=="run"&&Rd(),L.state==="walk"&&(mt.keys[e]=1,i.preventDefault())),i.code==="KeyF"&&L.state==="walk"&&Ad()});window.addEventListener("keyup",i=>{(i.code==="KeyR"||i.code==="Enter")&&(L.reelHeld=!1);let e=Hp[i.code];e&&(mt.keys[e]=0)});G("btnWalk").addEventListener("click",()=>Rd());for(let i of document.querySelectorAll("#walkPad [data-k]")){let e=i.dataset.k,t=s=>{s.preventDefault(),i.setPointerCapture(s.pointerId),mt.keys[e]=1,i.classList.add("on"),it.tick()},n=()=>{mt.keys[e]=0,i.classList.remove("on")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("lostpointercapture",n)}function Np(){at.tYaw=0,at.tPitch=0}la.addEventListener("pointerdown",i=>{if(L.state==="legendLanding"){eb();return}if(L.panel!==null||!uo.has(L.state))return;let e=performance.now();if(e-at.lastTap<300){Np(),at.lastTap=0;return}at.lastTap=e,at.drag={id:i.pointerId,x:i.clientX,y:i.clientY},la.setPointerCapture(i.pointerId)});la.addEventListener("pointermove",i=>{let e=at.drag;if(!e||e.id!==i.pointerId)return;let t=Mt.fov*Math.PI/180/window.innerHeight;at.tYaw=Ot(at.tYaw+(i.clientX-e.x)*t*1.1,-2.5,2.5),at.tPitch=Ot(at.tPitch+(i.clientY-e.y)*t*1.1,-1.3,.85),e.x=i.clientX,e.y=i.clientY});var Fp=i=>{at.drag&&at.drag.id===i.pointerId&&(at.drag=null)};la.addEventListener("pointerup",Fp);la.addEventListener("pointercancel",Fp);G("btnRecenter").addEventListener("click",()=>{Np(),it.tick()});var ua=G("tiltPad");function zp(i){let e=ua.getBoundingClientRect();Gt.pointerSteer=Ot((i.clientX-e.left)/e.width*2-1,-1,1)}ua.addEventListener("pointerdown",i=>{ua.setPointerCapture(i.pointerId),Gt.pointerSteerActive=!0,zp(i)});ua.addEventListener("pointermove",i=>{Gt.pointerSteerActive&&zp(i)});var Bp=()=>{Gt.pointerSteerActive=!1};ua.addEventListener("pointerup",Bp);ua.addEventListener("pointercancel",Bp);G("startBtn").addEventListener("click",async()=>{qe.init(),es(),await Gt.enableBrowserMotion();try{!window.FishingNative&&document.documentElement.requestFullscreen&&matchMedia("(pointer: coarse)").matches&&(await document.documentElement.requestFullscreen(),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape").catch(()=>{}))}catch{}G("title").classList.add("hide"),xl(),setTimeout(()=>{Gt.calibrate(),Yt("ready"),it.buzz(40,120)},300)});function ri(i){cr(),L.panel=i,G(i).classList.add("show"),i==="panelDex"&&db(),i==="panelShop"&&Ji(),i==="panelSettings"&&Jp(),i==="panelMap"&&fb(),i==="panelLegend"&&da(),i==="panelSpot"&&gb(),i==="panelChar"&&cl(),qe.click(.08,1800)}function cr(){L.panel&&(G(L.panel).classList.remove("show"),L.panel=null,document.body.classList.remove("aquaOpen"))}G("btnDex").addEventListener("click",()=>ri("panelDex"));G("btnShop").addEventListener("click",()=>ri("panelShop"));function ul(){let i=D.char;G("lvNum").textContent=i.level;let e=Zs(i.level);G("xpFill").style.width=(i.level>=60?100:Math.min(100,i.xp/e*100))+"%",G("lvChip").classList.toggle("hasPts",i.points>0),G("lvPts").textContent=i.points>0?`+${i.points}`:""}G("lvChip").addEventListener("click",()=>ri("panelChar"));function cl(){let i=D.char,e=Zs(i.level),t=i.level>=60?100:Math.min(100,i.xp/e*100),n=$t.filter(l=>Tn(l)>i.level).sort((l,h)=>Tn(l)-Tn(h)),s=n.length?Tn(n[0]):null,r=n.filter(l=>Tn(l)===s),a=`<div class="chTop">
      <div class="chLv"><small>\uB09A\uC2DC\uAFBC \uB808\uBCA8</small><b>Lv.${i.level}</b></div>
      <div class="chXp"><div class="chXpBar"><i style="width:${t}%"></i></div>
        <small>${i.level>=60?"\uCD5C\uACE0 \uB808\uBCA8!":`\uACBD\uD5D8\uCE58 ${i.xp.toLocaleString()} / ${e.toLocaleString()} \xB7 \uB2E4\uC74C \uB808\uBCA8\uAE4C\uC9C0 ${(e-i.xp).toLocaleString()}`}</small></div>
      <div class="chPts ${i.points?"on":""}"><small>\uB0A8\uC740 \uC2A4\uD0EF \uD3EC\uC778\uD2B8</small><b>${i.points}</b></div>
    </div>
    <div class="chStats">`;for(let l of Nc){let h=vi(l.id);a+=`<div class="chStat"><div class="si1">${l.icon}</div>
      <div class="si2"><b>${l.name}</b> <span class="sv">${h}</span><small>${l.desc}</small><small class="eff">\uC9C0\uAE08: ${l.short(h)}</small></div>
      <button class="plus" data-st="${l.id}" ${i.points>0&&h<50?"":"disabled"}>\uFF0B</button></div>`}a+="</div>",r.length&&(a+=`<div class="chNext">\u{1F512} <b>Lv.${s}</b>\uC774 \uB418\uBA74 \uC0C8\uB85C \uB09A\uC744 \uC218 \uC788\uC5B4\uC694: ${r.map(l=>D.log[l.id]?l.name:"???").join(", ")} <small>(\uB808\uBCA8 \uC81C\uD55C \uC5B4\uC885 ${n.length}\uC885 \uB0A8\uC74C)</small></div>`);let o=Nc.reduce((l,h)=>l+vi(h.id),0);a+=`<div class="chFoot"><button id="chReset" class="mini" ${o?"":"disabled"}>\uC2A4\uD0EF \uCD08\uAE30\uD654 (\u{1F4B0} 1,000)</button>
    <span class="grow"></span><button id="chDevUp" class="devBtn">\u{1F6E0} \uAC1C\uBC1C\uC6A9: \uB808\uBCA8 +1</button><button id="chDevUp5" class="devBtn">\u{1F6E0} +5</button></div>`,G("charBody").innerHTML=a,G("charBody").querySelectorAll(".plus").forEach(l=>l.onclick=()=>{let h=l.dataset.st;D.char.points<=0||vi(h)>=50||(D.char.points--,D.char.stats[h]=vi(h)+1,ut(),qe.click(),it.tick(),cl(),ul())}),G("chReset").onclick=()=>{if(D.coins<1e3){Pt("\uCF54\uC778\uC774 \uBD80\uC871\uD574\uC694",1.6,"bad");return}D.coins-=1e3,D.char.points+=o;for(let l of Nc)D.char.stats[l.id]=0;ut(),qe.coin(),cl(),vn(!0),Pt(`\uC2A4\uD0EF \uD3EC\uC778\uD2B8 ${o}\uC810\uC744 \uB3CC\uB824\uBC1B\uC558\uC5B4\uC694`,1.8,"good")};let c=l=>{let h=0;for(let u=0;u<l;u++)h+=zc(D.char,Zs(D.char.level)-D.char.xp);ut(),cl(),ul(),h&&Pt(`\u{1F6E0} Lv.${D.char.level} (\uC2A4\uD0EF \uD3EC\uC778\uD2B8 +${h*3})`,1.6)};G("chDevUp").onclick=()=>c(1),G("chDevUp5").onclick=()=>c(5)}function ob(i){let e=D.char,t=$t.filter(n=>{let s=Tn(n);return s>e.level-i&&s<=e.level});G("lvUpLevel").textContent=`Lv.${e.level}`,G("lvUpSub").innerHTML=`\uC2A4\uD0EF \uD3EC\uC778\uD2B8 <b>+${i*3}</b>${t.length?`<br>\uC0C8\uB85C \uB09A\uC744 \uC218 \uC788\uB294 \uC5B4\uC885 <b>${t.length}</b>\uC885\uC774 \uC0DD\uACBC\uC5B4\uC694!`:""}`,G("lvUp").classList.add("show"),qe.fanfare(4),it.pattern([[60,200],[50,0],[60,230],[50,0],[220,255]]),ul()}G("lvUpGo").addEventListener("click",()=>{G("lvUp").classList.remove("show"),ri("panelChar")});G("lvUpOk").addEventListener("click",()=>G("lvUp").classList.remove("show"));function Dd(){return["ready","walk","title"].includes(L.state)}function kd(i){if(D.bait===i)return;if(!Dd()){Pt("\uCC0C\uB97C \uAC70\uB454 \uB4A4\uC5D0 \uBBF8\uB07C\uB97C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694",1.8,"warn");return}D.bait=i,ut(),qe.click(),it.tick&&it.tick();let e=Qi();Pt(`${e.icon} ${e.name}(\uC73C)\uB85C \uBC14\uAFE8\uC5B4\uC694 \xB7 ${e.good}`,2),vl(),Vp(),L.panel==="panelShop"&&Ji()}function Op(){let i=Qi();i.id==="worm"||i.reusable||(D.baits[i.id]=Math.max(0,(D.baits[i.id]||0)-1),D.baits[i.id]||(D.bait="worm",L.baitOut=i),vl())}function vl(){let i=Qi();G("baitIcon").textContent=i.icon,G("baitName").textContent=i.name;let e=wd(i);G("baitCount").textContent=e===1/0?"":e}function Vp(){let i=G("baitList");i.innerHTML="";for(let t of sa){if(!rl(t))continue;let n=wd(t),s=document.createElement("button");s.className="baitItem"+(D.bait===t.id?" on":""),s.innerHTML=`<span class="bi">${t.icon}</span><span class="bn"><b>${t.name}</b><small>${n===1/0?t.reusable?"\uC601\uAD6C":"\uBB34\uC81C\uD55C":n+"\uAC1C"} \xB7 ${t.good}</small></span>`,s.onclick=()=>{kd(t.id),G("baitDrawer").classList.remove("show")},i.appendChild(s)}let e=document.createElement("button");e.className="baitItem shopLink",e.innerHTML='<span class="bi">\u{1F6D2}</span><span class="bn"><b>\uC0C1\uC810\uC5D0\uC11C \uBBF8\uB07C \uC0AC\uAE30</b><small>\uB5A1\uBC25\xB7\uC625\uC218\uC218\xB7\uD06C\uB9B4\xB7\uD50C\uB77C\uC774\xB7\uC0DD\uBBF8\uB07C\xB7\uB8E8\uC5B4\u2026</small></span>',e.onclick=()=>{G("baitDrawer").classList.remove("show"),ri("panelShop"),setTimeout(()=>{var t;return(t=document.querySelectorAll("#shopList .shopHead")[0])==null?void 0:t.scrollIntoView({block:"start"})},50)},i.appendChild(e)}G("baitBtn").addEventListener("click",i=>{i.stopPropagation();let e=G("baitDrawer");if(e.classList.contains("show")){e.classList.remove("show");return}if(!Dd()){Pt("\uCC0C\uB97C \uAC70\uB454 \uB4A4\uC5D0 \uBBF8\uB07C\uB97C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694",1.8,"warn");return}Vp(),e.classList.add("show"),qe.click()});document.addEventListener("pointerdown",i=>{let e=G("baitDrawer");e.classList.contains("show")&&!e.contains(i.target)&&i.target.id!=="baitBtn"&&!G("baitBtn").contains(i.target)&&e.classList.remove("show")});vl();G("btnSettings").addEventListener("click",()=>ri("panelSettings"));G("btnMap").addEventListener("click",()=>ri("panelMap"));function yd(){return D.devLoc?{lat:D.devLoc.lat,lon:D.devLoc.lon}:Dt.pos}function dl(){return Dt.here}function xl(){Dt.status==="on"||Dt.status==="asking"||(Dt.status="asking",window.FishingNative&&window.FishingNative.startLocation?window.FishingNative.startLocation():navigator.geolocation?navigator.geolocation.watchPosition(i=>window.onNativeLocation(i.coords.latitude,i.coords.longitude,i.coords.accuracy),i=>window.onNativeLocationStatus(i.code===1?"denied":"off"),{enableHighAccuracy:!0,maximumAge:3e4,timeout:3e4}):Dt.status="unavailable")}window.onNativeLocationStatus=i=>{Dt.status=i,L.panel==="panelLegend"&&da()};window.onNativeLocation=(i,e,t)=>{Dt.pos={lat:i,lon:e},Dt.acc=t,Dt.status="on",po()};function po(){let i=yd(),e=null;if(i){for(let n of Js)if(so(i,n)<=n.r){e=n;break}}Dt.here=e;let t=G("legendChip");t.classList.toggle("show",!!e),e&&(t.textContent=`\u{1F4CD} ${e.name}${D.devLoc?" \u{1F6E0}":""}`),e&&Dt.announced!==e.id?(Dt.announced=e.id,cb(e)):e||(Dt.announced=null),L.panel==="panelLegend"&&da()}function cb(i){let e=$t.find(r=>r.id===i.fish),t=Wn(i.loc),n=!!D.log[e.id],s=G("legendBanner");s.innerHTML=`<div class="lbT">\u{1F4CD} \uC804\uC124\uC758 \uB545\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694</div>
    <div class="lbN">${i.name}</div>
    <div class="lbS">\uC774\uACF3\uC5D0\uC11C\uB294 <b style="color:${Pn[e.rarity].color}">${n?e.name:"\uC804\uC124\uC758 \uBB3C\uACE0\uAE30"}</b>(${Pn[e.rarity].name})\uB97C \uB09A\uC744 \uC218 \uC788\uC5B4\uC694!<br>
    <small>${i.story}</small><br>${D.loc===i.loc?`<b>\uC9C0\uAE08 \uC5EC\uAE30 ${t.icon} ${t.name}\uC5D0\uC11C \uBC14\uB85C \uB178\uB824\uBCF4\uC138\uC694</b>`:`<b>\u{1F5FA}\uFE0F ${t.icon} ${t.name}(\uC73C)\uB85C \uAC00\uC11C \uB09A\uC2DC\uD558\uC138\uC694</b>`}</div>
    <button id="lbOk" class="d4btn gold">\uC88B\uC544\uC694</button>`,s.classList.add("show"),G("lbOk").onclick=()=>s.classList.remove("show"),setTimeout(()=>s.classList.remove("show"),12e3),it.pattern([[60,180],[80,0],[60,180],[80,0],[160,255]]),qe.fanfare(5)}function da(){let i=yd();G("legendMap").innerHTML=q0(i,Dt.here,300);let e=D.devLoc?`\u{1F6E0} \uAC1C\uBC1C\uC6A9 \uAC15\uC81C \uC704\uCE58 \uC0AC\uC6A9 \uC911 (${D.devLoc.name})`:Dt.status==="on"?`\u{1F6F0}\uFE0F GPS \uC5F0\uACB0\uB428 \xB7 \uC815\uD655\uB3C4 \uC57D ${Math.round(Dt.acc)}m`:Dt.status==="denied"?"\u26A0 \uC704\uCE58 \uAD8C\uD55C\uC774 \uAC70\uBD80\uB410\uC5B4\uC694. \uD734\uB300\uD3F0 \uC124\uC815 > \uC571 > \uB09A\uC2DC\uC655\uACE0\uACE0 > \uAD8C\uD55C\uC5D0\uC11C \uC704\uCE58\uB97C \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694":Dt.status==="off"?"\u26A0 \uD734\uB300\uD3F0\uC758 \uC704\uCE58(GPS)\uAC00 \uAEBC\uC838 \uC788\uC5B4\uC694":Dt.status==="unavailable"?"\u26A0 \uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 \uC704\uCE58\uB97C \uC54C \uC218 \uC5C6\uC5B4\uC694":"\u{1F6F0}\uFE0F \uC704\uCE58\uB97C \uCC3E\uB294 \uC911\u2026";G("legendStatus").innerHTML=e+(Dt.status!=="on"&&!D.devLoc?' <button id="lgRetry" class="mini">\uB2E4\uC2DC \uC2DC\uB3C4</button>':"");let t=G("lgRetry");t&&(t.onclick=()=>{Dt.status="idle",xl(),da()});let n=G("legendList");n.innerHTML="";let s=yd(),r=s?[...Js].sort((o,c)=>so(s,o)-so(s,c)):Js;for(let o of r){let c=$t.find(y=>y.id===o.fish),l=Wn(o.loc),h=i?so(i,o):null,u=Dt.here&&Dt.here.id===o.id,d=!!D.log[c.id],f=document.createElement("div");f.className="lgItem"+(u?" inside":""),f.innerHTML=`<div class="lgName">${u?"\u2705 ":""}${o.name}</div>
      <div class="lgFish" style="color:${Pn[c.rarity].color}">${d?c.name:"???"} \xB7 ${Pn[c.rarity].name} \xB7 ${l.icon} ${l.name} \xB7 <span class="lvTag ${oa(c)?"locked":""}">${oa(c)?"\u{1F512}":"\u2714"} Lv.${Tn(c)}</span></div>
      ${D.legendCaught&&D.legendCaught[o.fish]?`<div class="lgCaught">\u{1F3C6} \uD3EC\uD68D \uC644\uB8CC \xB7 ${new Date(D.legendCaught[o.fish].t).toLocaleDateString("ko-KR")} \xB7 ${D.legendCaught[o.fish].len.toFixed(1)}cm</div>`:""}
      <div class="lgDist">${u?"<b>\uC9C0\uAE08 \uC774 \uC9C0\uC5ED \uC548\uC5D0 \uC788\uC5B4\uC694!</b>":h===null?"\uAC70\uB9AC \uC54C \uC218 \uC5C6\uC74C":`${h<10?h.toFixed(1):Math.round(h).toLocaleString()}km \xB7 ${X0(i,o)}\uCABD (\uBC18\uACBD ${o.r}km \uC548\uC5D0\uC11C \uCD9C\uD604)`}</div>`;let g=document.createElement("button");g.className="devBtn",g.textContent="\u{1F6E0} \uC5EC\uAE30\uB85C \uAC15\uC81C \uC774\uB3D9",g.onclick=()=>{D.devLoc={lat:o.lat,lon:o.lon,name:o.name},ut(),Dt.announced=null,po(),da()},f.appendChild(g),n.appendChild(f)}let a=G("devReal");a.style.display=D.devLoc?"":"none"}G("devReal").addEventListener("click",()=>{delete D.devLoc,ut(),Dt.announced=null,po(),da(),xl()});G("btnLegend").addEventListener("click",()=>{xl(),ri("panelLegend")});G("legendChip").addEventListener("click",()=>ri("panelLegend"));G("btnAqua").addEventListener("click",()=>Xp());document.querySelectorAll(".panel .close").forEach(i=>i.addEventListener("click",cr));window.onAndroidBack=()=>G("ttModal").classList.contains("show")?(fl(),!0):L.panel?(cr(),!0):L.state==="showcase"?(md(),!0):!1;window.onNativePause=()=>{qe.suspend(),it.stop(),ut()};window.onNativeResume=()=>{D.settings.sound&&qe.resume()};document.addEventListener("visibilitychange",()=>{document.hidden&&(ut(),it.stop())});var Gp="nakssiwang-thumbs-v2-"+$t.length,ca=(()=>{try{return JSON.parse(localStorage.getItem(Gp))||{}}catch{return{}}})(),aa={r:null,s:null,cm:null,c:null,t:0,failed:!1};function vd(){return $t.filter(i=>!ca[i.id])}function lb(i){let e=i?[i]:vd();if(!e.length||aa.failed)return!1;let t=aa;if(!t.r){t.c=document.createElement("canvas"),t.c.width=240,t.c.height=120;try{t.r=new Wr({canvas:t.c,alpha:!0,antialias:!0,preserveDrawingBuffer:!0})}catch{return t.failed=!0,!1}t.r.toneMapping=ja,t.r.setClearColor(0,0),t.s=new Cn,t.s.add(new mi(16777215,4478310,1.4));let a=new jn(16777215,2.2);a.position.set(.4,1,1),t.s.add(a),t.cm=new Ut(30,2,.1,10),t.cm.position.set(0,.05,2.1),t.cm.lookAt(0,0,0)}let n=e[0],s=Ai(n,100);s.group.scale.setScalar(1.05),s.group.rotation.y=Math.PI,s.group.rotation.x=.12,s.inner.rotation.x=s.showRotX,s.uniforms.uAmp.value=.03,t.s.add(s.group),t.r.render(t.s,t.cm),ca[n.id]=t.c.toDataURL("image/webp",.85),t.s.remove(s.group),yi(s);let r=document.querySelector(`#dexGrid img[data-sp="${n.id}"]`);if(r&&(r.src=ca[n.id]),!vd().length){try{localStorage.setItem(Gp,JSON.stringify(ca))}catch{}t.r.dispose(),t.r.forceContextLoss(),t.r=null}return!0}var il={};function Ud(i){if(il[i.id])return il[i.id];try{let e=document.createElement("canvas");e.width=800,e.height=428;let t=new Wr({canvas:e,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.toneMapping=ja,t.setClearColor(0,0);let n=new Cn;n.add(new mi(16777215,4478310,1.4));let s=new jn(16777215,2.2);s.position.set(.4,1,1),n.add(s);let r=Ai(i,100);r.group.rotation.y=Math.PI,r.group.rotation.x=.12,r.inner.rotation.x=r.showRotX,r.uniforms.uAmp.value=.03,n.add(r.group),r.group.updateMatrixWorld(!0);let a=new En().setFromObject(r.group),o=a.getCenter(new b),c=a.getSize(new b),l=new Ut(30,e.width/e.height,.01,50),h=Math.tan(Ac.degToRad(15)),u=Math.max(c.x/(2*h*l.aspect),c.y/(2*h))/.9+c.z/2;l.position.set(o.x,o.y+u*.03,o.z+u),l.lookAt(o),t.render(n,l),il[i.id]=e.toDataURL("image/webp",.9),n.remove(r.group),yi(r),t.dispose(),t.forceContextLoss()}catch{return ca[i.id]||""}return il[i.id]}function hb(i){if(aa.failed||!vd().length)return;aa.t-=i;let e=["fight","bite","charging","casting","landing","legendLanding"].includes(L.state)||L.panel==="panelAqua";aa.t>0||e||(lb(),aa.t=L.panel==="panelDex"?0:.35)}var ub="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><path d="M40 60 Q90 22 150 50 L190 30 L182 60 L190 90 L150 70 Q90 98 40 60Z" fill="rgba(255,255,255,.18)"/></svg>');function db(){let i=G("dexGrid");i.innerHTML="";let e=$t.filter(t=>D.log[t.id]).length;G("dexCount").textContent=`${e} / ${$t.length}`;for(let t of ea){let n=$t.filter(a=>a.locs[0]===t.id||a.locs.includes(t.id)&&!ea.some(o=>o.id===a.locs[0])),s=$t.filter(a=>a.locs.includes(t.id)),r=document.createElement("div");r.className="dexHead",r.innerHTML=`${t.icon} ${t.name} <small>${s.filter(a=>D.log[a.id]).length} / ${s.length}</small>`,i.appendChild(r);for(let a of n){let o=D.log[a.id],c=Pn[a.rarity],l=document.createElement("div");l.className="dexItem"+(o?"":" unknown"),l.style.setProperty("--rc",c.color),l.innerHTML=`<img data-sp="${a.id}" src="${ca[a.id]||ub}" alt="">
        <div class="dn" style="${o?`color:${c.color}`:""}">${o?a.name:"???"}</div>
        <div class="ds" style="color:${c.color}">${c.name}</div>
        <div class="dl">${o?`\uCD5C\uB300 ${o.maxLen.toFixed(1)}cm \xB7 ${o.n}\uB9C8\uB9AC`:"\uBBF8\uBC1C\uACAC"}</div>
        ${Tn(a)>1?`<div class="lvReq ${oa(a)?"locked":""}">${oa(a)?"\u{1F512}":"\u2714"} Lv.${Tn(a)}</div>`:""}`,l.addEventListener("click",()=>{let h=a.hours.map(([d,f])=>`${d}~${f}\uC2DC`).join(", "),u=a.locs.map(d=>Wn(d).name).join(", ");if(o&&o.best)Wp(Oc(o.best,a,{img:Ud(a),badge:"\u{1F3C6} \uCD5C\uACE0 \uAE30\uB85D",footer:`<div class="d4note">\uD65C\uB3D9 \uC2DC\uAC04 ${h} \xB7 ${fd[a.zone]} \xB7 \uCD1D ${o.n}\uB9C8\uB9AC${js(a)?` \xB7 \uC88B\uC544\uD558\uB294 \uBBF8\uB07C ${js(a).icon} ${js(a).name}`:""}</div>`}));else if(o)G("dexDetail").innerHTML=`<b style="color:${c.color}">${a.name}</b> \xB7 ${a.desc}<br><small>${u} \xB7 ${h} \xB7 \uCD5C\uB300 ${o.maxLen.toFixed(1)}cm</small>`;else{let d=Js.find(f=>f.fish===a.id);G("dexDetail").innerHTML=`<b>???</b> \xB7 <span style="color:${c.color}">${c.name}</span><br><small>\uD78C\uD2B8: ${u}\uC758 ${fd[a.zone]}, ${h}\uC5D0 \uD65C\uBC1C\uD558\uB2E4\uACE0 \uD55C\uB2E4.${a.minRod>0?` (${_s[a.minRod].name} \uC774\uC0C1 \uAD8C\uC7A5)`:""}${js(a)?` \xB7 ${js(a).icon} ${js(a).name}\uC744(\uB97C) \uC88B\uC544\uD55C\uB2E4\uACE0 \uD55C\uB2E4.`:""}${d?`<br>\u{1F4CD} \uC2E4\uC81C <b>${d.name}</b> \uADFC\uCC98\uC5D0 \uAC00\uC57C\uB9CC \uB098\uD0C0\uB09C\uB2E4. (\u{1F9ED} \uC804\uC124 \uC9C0\uB3C4)`:""}${oa(a)?`<br>\u{1F512} <b>Lv.${Tn(a)}</b> \uC774\uC0C1\uC774 \uB418\uC5B4\uC57C \uC785\uC9C8\uD55C\uB2E4. (\uC9C0\uAE08 Lv.${D.char.level})`:""}</small>`}}),i.appendChild(l)}}G("dexDetail").innerHTML=`<small>\uCD1D ${D.total}\uB9C8\uB9AC\uB97C \uB09A\uC558\uC5B4\uC694. \uC7A1\uC740 \uBB3C\uACE0\uAE30\uB97C \uB204\uB974\uBA74 \uCD5C\uACE0 \uAE30\uB85D \uC815\uBCF4\uB97C \uBCFC \uC218 \uC788\uC5B4\uC694.</small>`}function Wp(i,e){let t=G("ttModal");t.innerHTML=`<div class="ttWrap">${i}${e||""}</div>`,t.classList.add("show"),t.onclick=n=>{n.target===t&&fl()}}function fl(){G("ttModal").classList.remove("show")}function fb(){let i=G("mapList");i.innerHTML="",G("mapCoins").textContent=D.coins.toLocaleString();for(let e of ea){let t=$t.filter(l=>l.locs.includes(e.id)),n=t.filter(l=>D.log[l.id]).length,s=D.unlocked.includes(e.id),r=D.loc===e.id,a=document.createElement("div");a.className="mapItem"+(r?" here":"")+(s?"":" locked"),a.style.background=e.card;let o=t.reduce((l,h)=>h.rarity>l.rarity?h:l,t[0]);a.innerHTML=`<div class="mi">${e.icon}</div>
      <div class="mt"><b>${e.name}</b>${r?' <span class="tag">\uD604\uC7AC \uC704\uCE58</span>':""}<br><small>${e.desc}</small>
      <div class="mf">\u{1F41F} ${n} / ${t.length}\uC885 \xB7 \uB300\uD45C \uC5B4\uC885: <span style="color:${Pn[o.rarity].color}">${D.log[o.id]?o.name:"???"}</span></div></div>`;let c=document.createElement("button");r?(c.textContent="\uB09A\uC2DC \uC911",c.disabled=!0):s?(c.textContent="\uC774\uB3D9",c.onclick=()=>Md(e.id)):(c.textContent=`\u{1F513} ${e.price.toLocaleString()}`,c.disabled=D.coins<e.price,c.onclick=()=>{D.coins<e.price||(D.coins-=e.price,D.unlocked.push(e.id),ut(),qe.coin(),Md(e.id))}),a.appendChild(c),i.appendChild(a)}}var pb=(i={})=>[i.zoneShift>0?"\u{1F30A} \uAE4A\uC740 \uBB3C \uC5B4\uC885 \u2191":i.zoneShift<0?"\u{1F33F} \uC595\uC740 \uBB3C \uC5B4\uC885 \u2191":"",i.rare?`\u2728 \uD76C\uADC0 \uC5B4\uC885 \xD7${i.rare}`:"",i.size?"\u{1F4CF} \uB300\uBB3C \uD655\uB960 \u2191":""].filter(Boolean).join(" \xB7 ")||"\uAE30\uBCF8 \uD3EC\uC778\uD2B8";function mb(i){return!i.price||D.spotsOwned.includes(D.loc+":"+i.id)}function gb(){let i=Wn(D.loc);G("spotTitle").textContent=`${i.icon} ${i.name}`,G("spotCoins").textContent=D.coins.toLocaleString();let e=G("spotList");e.innerHTML="";for(let t of lt.spots){let n=t.def,s=Qe.def.id===n.id,r=mb(n),a=document.createElement("div");a.className="mapItem spotItem"+(s?" here":"")+(r?"":" locked"),a.style.background=i.card,a.innerHTML=`<div class="mi">${n.icon}</div>
      <div class="mt"><b>${n.name}</b>${s?' <span class="tag">\uC5EC\uAE30\uC11C \uB09A\uC2DC \uC911</span>':""}<br><small>${n.desc||""}</small>
      <div class="mf">${pb(n.bonus)}</div></div>`;let o=document.createElement("button");s?(o.textContent="\uD604\uC7AC",o.disabled=!0):r?(o.textContent="\uC774\uB3D9",o.onclick=()=>xd(n.id)):(o.textContent=`${n.kind==="boat"?"\u{1F6A3} \uB300\uC5EC":"\u{1F513}"} ${n.price.toLocaleString()}`,o.disabled=D.coins<n.price,o.onclick=()=>{D.coins<n.price||(D.coins-=n.price,D.spotsOwned.push(D.loc+":"+n.id),qe.coin(),xd(n.id))}),a.appendChild(o),e.appendChild(a)}}function xd(i){if(!["ready","walk","title","waiting"].includes(L.state)){Pt("\uC9C0\uAE08\uC740 \uC774\uB3D9\uD560 \uC218 \uC5C6\uC5B4\uC694",1.4,"bad");return}cr();let e=lt.spotById(i),t=G("fade");G("fadeText").textContent=`${e.def.icon} ${e.def.name}${e.def.kind==="boat"?"(\uC73C)\uB85C \uB178 \uC800\uC5B4 \uAC00\uB294 \uC911\u2026":"(\uC73C)\uB85C \uC774\uB3D9 \uC911\u2026"}`,t.classList.add("show"),setTimeout(()=>{L.fish&&(Id(L.fish),L.fish=null),Sd(i);for(let n of ar)sn.remove(n.group),yi(n);ar.length=0;for(let n=0;n<7;n++)gl();Yt("ready"),ut(),vn(!0),setTimeout(()=>{t.classList.remove("show"),Pt(`${e.def.icon} ${e.def.name}`,2)},250)},650)}G("btnSpot").addEventListener("click",()=>ri("panelSpot"));G("locChip").addEventListener("click",()=>ri("panelSpot"));function Md(i){if(!["ready","walk","title","waiting"].includes(L.state)){Pt("\uC9C0\uAE08\uC740 \uC774\uB3D9\uD560 \uC218 \uC5C6\uC5B4\uC694",1.4,"bad");return}cr();let e=G("fade"),t=Wn(i);G("fadeText").textContent=`${t.icon} ${t.name}`,e.classList.add("show"),setTimeout(()=>{let n=lt.hour;lt.dispose(),D.loc=i,lt=new io(sn,t,Rn,rr),lt.setHour(n),Sd(D.spot[i]||"pier"),window.__debug.world=lt;for(let s of ar)sn.remove(s.group),yi(s);ar.length=0;for(let s=0;s<7;s++)gl();L.fish&&(Id(L.fish),L.fish=null),Yt("ready"),ut(),vn(!0),setTimeout(()=>{e.classList.remove("show"),Pt(`\u{1F4CD} ${t.name}`,2)},250)},650)}var gt=new qc(rr),si=null;function Xp(){cr(),L.panel="panelAqua",G("panelAqua").classList.add("show"),document.body.classList.add("aquaOpen"),gt.setFish(D.tank.map(i=>({sp:$t.find(e=>e.id===i.id),len:i.len}))),gt.setDecor(D.decorOn),gt.resize(window.innerWidth,window.innerHeight),qp(),Ml(),lr(),qe.plop(.6),gt.warmed||(G("aquaLoading").classList.add("show"),_d=2)}var _d=0,Ss={state:"idle",key:""};function fo(){if(Ss.state==="busy"||L.panel==="panelAqua")return;gt.setFish(D.tank.map(e=>({sp:$t.find(t=>t.id===e.id),len:e.len}))),gt.setDecor(D.decorOn);let i=gt.fishKey+"#"+gt.decorKey;Ss.key===i&&Ss.state==="done"||(Ss.state="busy",gt.resize(window.innerWidth,window.innerHeight),gt.precompile(Rn).then(()=>{Ss.state="draw",Ss.key=i}))}function Ml(){let i=G("decorList");i.innerHTML="";let e=td.filter(n=>D.decorOwned.includes(n.id));if(!e.length){i.innerHTML='<div class="decorEmpty">\u{1F6D2} \uC0C1\uC810\uC758 <b>\uC5B4\uD56D \uAFB8\uBBF8\uAE30</b>\uC5D0\uC11C \uC6A9\uD488\uC744 \uC0AC\uBA74 \uC5EC\uAE30\uC11C \uBC30\uCE58\uD560 \uC218 \uC788\uC5B4\uC694</div>';return}let t=document.createElement("div");t.className="decorEmpty",t.innerHTML=`<b>\uC5B4\uD56D ${D.tankIdx+1}</b> \uAFB8\uBBF8\uAE30 \xB7 \uC5B4\uD56D\uB9C8\uB2E4 \uB530\uB85C \uBC30\uCE58\uB3FC\uC694`,i.appendChild(t);for(let n of e){let s=D.decorOn.includes(n.id),r=document.createElement("button");r.className="decorChip"+(s?" on":""),r.innerHTML=`<span>${n.icon}</span>${n.name}`,r.onclick=()=>{D.decorOn=s?D.decorOn.filter(a=>a!==n.id):[...D.decorOn,n.id],gt.setDecor(D.decorOn),ut(),Ml(),qe.plop(.5),it.tick()},i.appendChild(r)}}G("btnDecor").addEventListener("click",()=>{G("decorDrawer").classList.toggle("show"),Ml()});function qp(){G("aquaCount").textContent="";let i=G("aquaTabs");if(i.innerHTML="",D.tanks.forEach((t,n)=>{let s=document.createElement("button");s.className="aquaTab"+(n===D.tankIdx?" on":"")+(t.length>=ji?" full":""),s.innerHTML=`\uC5B4\uD56D ${n+1} <small>${t.length}/${ji}</small>`,s.onclick=()=>{n!==D.tankIdx&&(D.tankIdx=n,ut(),qe.plop(.5),pl())},i.appendChild(s)}),D.tanks.length<Ki.length){let t=document.createElement("button");t.className="aquaTab add",t.innerHTML=`\uFF0B \uC5B4\uD56D \uCD94\uAC00 <small>\u{1F4B0} ${Ki[D.tanks.length].toLocaleString()}</small>`,t.onclick=()=>Hd(),i.appendChild(t)}let e=G("aquaList");e.innerHTML=D.tank.length?"":'<div class="aquaEmpty">\uC544\uC9C1 \uC5B4\uD56D\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC694. \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC73C\uBA74 "\uC5B4\uD56D\uC5D0 \uB123\uAE30"\uB97C \uB20C\uB7EC\uBCF4\uC138\uC694!</div>',D.tank.forEach((t,n)=>{let s=$t.find(a=>a.id===t.id),r=document.createElement("button");r.className="aquaChip",r.style.setProperty("--rc",Pn[s.rarity].color),r.innerHTML=`${t.ancient?"\u269C ":""}${s.name} <small>${t.len.toFixed(0)}cm</small>`,r.onclick=()=>$p(n),e.appendChild(r)})}function $p(i){let e=D.tank[i];if(!e)return;let t=$t.find(s=>s.id===e.id),n=Bc(e,t);Wp(Oc(e,t,{img:Ud(t)}),`<div class="d4btns">
    <button class="d4btn gold" id="tankSell">\uD310\uB9E4 <b>+${n.value.toLocaleString()}</b></button>
    <button class="d4btn" id="tankRelease">\u{1F30A} \uBC29\uC0DD\uD558\uAE30</button></div>`),G("tankSell").onclick=()=>{D.tank.splice(i,1),D.coins+=n.value,ut(),qe.coin(),fl(),pl(),vn(!0)},G("tankRelease").onclick=()=>{D.tank.splice(i,1),ut(),qe.splash(.5),fl(),pl(),Pt(`${t.name}\uC744(\uB97C) \uB193\uC544\uC8FC\uC5C8\uC5B4\uC694`,1.6)}}function Hd(){let i=D.tanks.length;if(i>=Ki.length)return;let e=Ki[i];if(D.coins<e){Pt(`\uCF54\uC778\uC774 \uBD80\uC871\uD574\uC694 (\u{1F4B0} ${e.toLocaleString()} \uD544\uC694)`,1.8,"bad");return}D.coins-=e,D.tanks.push([]),D.tankDecor.push([]),L.panel==="panelAqua"&&(D.tankIdx=i),ut(),qe.coin(),it.catch(),vn(!0),Pt(`\u{1F420} \uC5B4\uD56D ${i+1}\uC744(\uB97C) \uC0C0\uC5B4\uC694! \uBB3C\uACE0\uAE30 ${ji}\uB9C8\uB9AC\uB97C \uB354 \uD0A4\uC6B8 \uC218 \uC788\uC5B4\uC694`,2.2,"good"),L.panel==="panelAqua"&&pl(),L.panel==="panelShop"&&Ji()}function pl(){gt.setFish(D.tank.map(i=>({sp:$t.find(e=>e.id===i.id),len:i.len}))),gt.setDecor(D.decorOn),qp(),Ml()}var or=G("aquaView"),ni=new Map,tr=null,_l=(i,e)=>[i/window.innerWidth*2-1,-(e/window.innerHeight)*2+1];function Yp(){let[i,e]=[...ni.values()];return{d:Math.hypot(i.x-e.x,i.y-e.y),cx:(i.x+e.x)/2,cy:(i.y+e.y)/2}}function lr(){G("aquaZoomVal").textContent="\xD7"+gt.zoomLevel.toFixed(1)}or.addEventListener("pointerdown",i=>{or.setPointerCapture(i.pointerId),ni.set(i.pointerId,{x:i.clientX,y:i.clientY}),ni.size===2?(tr=Yp(),si=null):ni.size===1&&(si={x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY,t:performance.now()})});or.addEventListener("pointermove",i=>{let e=ni.get(i.pointerId);if(e){if(e.x=i.clientX,e.y=i.clientY,tr&&ni.size>=2){let t=Yp(),[n,s]=_l(t.cx,t.cy);gt.zoom(tr.d/Math.max(20,t.d)-1,n,s),gt.pan(t.cx-tr.cx,t.cy-tr.cy,window.innerHeight),tr=t,lr();return}si&&(gt.rotate((i.clientX-si.x)/Math.sqrt(gt.zoomLevel),(i.clientY-si.y)/Math.sqrt(gt.zoomLevel)),si.x=i.clientX,si.y=i.clientY)}});var Zp=i=>{if(si&&ni.size===1&&Math.hypot(i.clientX-si.sx,i.clientY-si.sy)<8){let e=gt.pick(..._l(i.clientX,i.clientY));e>=0&&$p(e)}if(ni.delete(i.pointerId),ni.size<2&&(tr=null),ni.size===0)si=null;else if(ni.size===1){let e=[...ni.values()][0];si={x:e.x,y:e.y,sx:-999,sy:-999}}};or.addEventListener("pointerup",Zp);or.addEventListener("pointercancel",Zp);or.addEventListener("wheel",i=>{gt.zoom(i.deltaY*.001,..._l(i.clientX,i.clientY)),lr(),i.preventDefault()},{passive:!1});or.addEventListener("dblclick",i=>{gt.zoomLevel>2.2?gt.resetView():gt.zoom(-.5,..._l(i.clientX,i.clientY)),lr()});G("aquaZoomIn").addEventListener("click",()=>{gt.zoom(-.25),lr()});G("aquaZoomOut").addEventListener("click",()=>{gt.zoom(.3),lr()});G("aquaZoomReset").addEventListener("click",()=>{gt.resetView(),lr()});function Ji(){let i=G("shopList");i.innerHTML="",G("shopCoins").textContent=D.coins.toLocaleString();for(let s of _s){let r=D.owned.includes(s.id),a=D.rod===s.id,o=document.createElement("div");o.className="shopItem"+(a?" equipped":""),o.innerHTML=`<div class="rodSwatch" style="background:${s.color}"></div>
      <div class="si"><b>${s.name}</b><br><small>${s.desc}</small><br>
      <small>\uD798 ${"\u25A0".repeat(Math.round(s.power*1.4))} \xB7 \uB9B4 \uC18D\uB3C4 ${s.reel.toFixed(1)} \xB7 \uB0B4\uAD6C ${"\u25A0".repeat(Math.round(s.tolerance*5))}</small></div>`;let c=document.createElement("button");a?(c.textContent="\uC7A5\uCC29 \uC911",c.disabled=!0):r?(c.textContent="\uC7A5\uCC29",c.onclick=()=>{D.rod=s.id,es(),ut(),Ji(),vn(!0),qe.click()}):(c.textContent=`\u{1F4B0} ${s.price.toLocaleString()}`,c.disabled=D.coins<s.price,c.onclick=()=>{D.coins<s.price||(D.coins-=s.price,D.owned.push(s.id),D.rod=s.id,es(),ut(),Ji(),vn(!0),qe.coin(),it.catch())}),o.appendChild(c),i.appendChild(o)}let e=document.createElement("h3");e.className="shopHead",e.textContent="\u{1FAB1} \uBBF8\uB07C",i.appendChild(e);for(let s of sa){let r=D.bait===s.id,a=wd(s),o=document.createElement("div");o.className="shopItem decorItem"+(r?" equipped":""),o.innerHTML=`<div class="decorIcon">${s.icon}</div>
      <div class="si"><b>${s.name}</b> <small class="tag">${s.id==="worm"?"\uBB34\uC81C\uD55C":s.reusable?rl(s)?"\uBCF4\uC720":"\uC601\uAD6C":`\uBCF4\uC720 ${a}\uAC1C`}</small><br><small>${s.desc}</small><br><small class="good">\uC798 \uBB34\uB294 \uC5B4\uC885: ${s.good}</small></div>`;let c=document.createElement("div");if(c.className="btnCol",s.price&&!(s.reusable&&rl(s))){let l=document.createElement("button");l.textContent=`\u{1F4B0} ${s.price.toLocaleString()}${s.reusable?"":` \xB7 ${s.pack}\uAC1C`}`,l.disabled=D.coins<s.price,l.onclick=()=>{D.coins<s.price||(D.coins-=s.price,D.baits[s.id]=(D.baits[s.id]||0)+(s.reusable?1:s.pack),Dd()&&(D.bait=s.id),ut(),Ji(),vn(!0),vl(),qe.coin(),it.catch(),Pt(`${s.icon} ${s.name}${s.reusable?"":` ${s.pack}\uAC1C`}\uB97C \uC0C0\uC5B4\uC694${D.bait===s.id?" \xB7 \uBC14\uB85C \uB07C\uC6E0\uC5B4\uC694":""}`,2,"good"))},c.appendChild(l)}if(rl(s)){let l=document.createElement("button");l.textContent=r?"\uC0AC\uC6A9 \uC911":"\uB07C\uC6B0\uAE30",l.disabled=r,l.onclick=()=>kd(s.id),c.appendChild(l)}o.appendChild(c),i.appendChild(o)}let t=document.createElement("h3");t.className="shopHead",t.textContent="\u{1F420} \uC5B4\uD56D",i.appendChild(t);{let s=D.tanks.length,r=s>=Ki.length,a=document.createElement("div");a.className="shopItem decorItem",a.innerHTML=`<div class="decorIcon">\u{1F420}</div>
      <div class="si"><b>\uC5B4\uD56D \uCD94\uAC00</b> <small class="tag">\uBCF4\uC720 ${s}\uAC1C</small><br><small>\uC5B4\uD56D \uD558\uB098\uC5D0 \uBB3C\uACE0\uAE30 ${ji}\uB9C8\uB9AC\uAE4C\uC9C0 \uB123\uC744 \uC218 \uC788\uC5B4\uC694. \uC5B4\uD56D \uD654\uBA74 \uC704\uCABD \uD0ED\uC73C\uB85C \uBC14\uAFD4 \uBCFC \uC218 \uC788\uC5B4\uC694. (\uCD5C\uB300 ${Ki.length}\uAC1C)</small></div>`;let o=document.createElement("button");o.textContent=r?"\uCD5C\uB300 \uBCF4\uC720":`\u{1F4B0} ${Ki[s].toLocaleString()}`,o.disabled=r||D.coins<Ki[s],o.onclick=()=>Hd(),a.appendChild(o),i.appendChild(a)}let n=document.createElement("h3");if(n.className="shopHead",n.textContent="\u{1F3A8} \uC5B4\uD56D \uAFB8\uBBF8\uAE30",i.appendChild(n),D.tanks.length>1){let s=document.createElement("div");s.className="tankPick",s.innerHTML="<span>\uAFB8\uBC00 \uC5B4\uD56D:</span>",D.tanks.forEach((r,a)=>{let o=document.createElement("button");o.className="aquaTab"+(a===D.tankIdx?" on":""),o.innerHTML=`\uC5B4\uD56D ${a+1} <small>${D.tankDecor[a].length}\uAC1C \uBC30\uCE58</small>`,o.onclick=()=>{D.tankIdx=a,ut(),qe.click(),Ji(),setTimeout(fo,300)},s.appendChild(o)}),i.appendChild(s)}for(let s of td){let r=D.decorOwned.includes(s.id),a=document.createElement("div");a.className="shopItem decorItem"+(r?" equipped":""),a.innerHTML=`<div class="decorIcon">${s.icon}</div>
      <div class="si"><b>${s.name}</b>${s.theme?' <small class="tag">\uD14C\uB9C8</small>':""}<br><small>${s.desc}</small></div>`;let o=document.createElement("button");if(r){let c=D.decorOn.includes(s.id),l=D.tanks.length>1?` ${D.tankIdx+1}`:"";o.textContent=c?`\uC5B4\uD56D${l}\uC5D0 \uBC30\uCE58\uB428`:`\uC5B4\uD56D${l}\uC5D0 \uB193\uAE30`,o.onclick=()=>{D.decorOn=c?D.decorOn.filter(h=>h!==s.id):[...D.decorOn,s.id],ut(),Ji(),qe.click(),setTimeout(fo,300)}}else o.textContent=`\u{1F4B0} ${s.price.toLocaleString()}`,o.disabled=D.coins<s.price,o.onclick=()=>{D.coins<s.price||(D.coins-=s.price,D.decorOwned.push(s.id),D.decorOn.push(s.id),ut(),Ji(),vn(!0),qe.coin(),it.catch(),Pt(`${s.icon} ${s.name}\uC744(\uB97C) \uC5B4\uD56D${D.tanks.length>1?" "+(D.tankIdx+1):""}\uC5D0 \uB193\uC558\uC5B4\uC694 \xB7 \u{1F420} \uC5B4\uD56D\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694`,2.2,"good"),setTimeout(fo,300))};a.appendChild(o),i.appendChild(a)}}function Jp(){let i=D.settings;G("setVib").checked=i.vib,G("setVibStr").value=i.vibStrength,G("setSound").checked=i.sound,G("setSensors").checked=i.sensors,G("setSens").value=i.sens,G("setQuality").value=rr;let e=yl();G("sensorStatus").textContent=e?`\u2705 \uBAA8\uC158 \uC13C\uC11C \uAC10\uC9C0\uB428 (${Gt.mode==="native"?"\uC548\uB4DC\uB85C\uC774\uB4DC \uB124\uC774\uD2F0\uBE0C":"\uBE0C\uB77C\uC6B0\uC800"})`:"\u26A0 \uBAA8\uC158 \uC13C\uC11C\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC5B4 \uD130\uCE58 \uC870\uC791\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4"}G("setVib").addEventListener("change",i=>{D.settings.vib=i.target.checked,es(),ut(),i.target.checked&&it.bite()});G("setVibStr").addEventListener("input",i=>{D.settings.vibStrength=+i.target.value,es()});G("setVibStr").addEventListener("change",()=>{ut(),it.buzz(120,255)});G("setSound").addEventListener("change",i=>{D.settings.sound=i.target.checked,es(),ut()});G("setSensors").addEventListener("change",i=>{D.settings.sensors=i.target.checked,es(),ut(),Jp()});G("setSens").addEventListener("input",i=>{D.settings.sens=+i.target.value,es(),ut()});G("setQuality").addEventListener("change",i=>{D.settings.quality=i.target.value,ut(),location.reload()});G("btnCalib").addEventListener("click",()=>{Gt.calibrate(),Pt("\uD604\uC7AC \uC790\uC138\uB97C \uAE30\uC900\uC73C\uB85C \uBCF4\uC815\uD588\uC5B4\uC694",1.6,"good"),it.tick()});G("btnRest").addEventListener("click",()=>{lt.setHour(lt.hour+3),ut(),vn(!0),Pt(`3\uC2DC\uAC04 \uD734\uC2DD\u2026 ${kp(lt.hour)}\uC774 \uB418\uC5C8\uC5B4\uC694`,2),cr()});G("btnTestVib").addEventListener("click",()=>it.bite());G("btnReset").addEventListener("click",()=>{confirm("\uBAA8\uB4E0 \uAE30\uB85D\uACFC \uCF54\uC778\uC744 \uCD08\uAE30\uD654\uD560\uAE4C\uC694?")&&(localStorage.removeItem(bd),location.reload())});var xp=performance.now(),cd=0;function Kp(i){var r;requestAnimationFrame(Kp);let e=Math.min(.05,(i-xp)/1e3);xp=i,L.timeScale=(r=L.timeScale)!=null?r:1;let t=e*L.timeScale;Gt.update(t);let n=L.panel!==null,s=L.state==="title"||n?0:t/U_;lt.update(t,s),n||tb(L.state==="legendLanding"?e:t),W_(e,lt.time),X_(t),q_(t),sb(t),hb(t),Dn.update(t,lt),Ts.update(t,Mt.position),ol>0&&(ol-=t,ol<=0&&(G("toast").className="")),vn(!1),cd+=t,cd>20&&(cd=0,ut()),L.panel==="panelAqua"?(gt.update(t),_d>0?_d--:(gt.render(Rn),G("aquaLoading").classList.remove("show"))):(Ss.state==="draw"&&!["fight","bite","charging","casting"].includes(L.state)&&(gt.render(Rn),Ss.state="done"),lt.prerender(Rn,Mt,a=>Cd.setReflect(a)),Rn.render(sn,Mt),["ready","walk","waiting"].includes(L.state)&&!document.body.classList.contains("cine")&&G_.render(Rn,G("baitView").getBoundingClientRect(),t,D.bait)),yb(t)}var sl=0,ld=0,hd=0;function yb(i){if(L.panel!==null||document.hidden||(sl+=i,ld++,sl<4))return;let e=ld/sl;sl=0,ld=0,hd=e<26?hd+1:0,hd>=2&&["title","ready","walk","waiting"].includes(L.state)&&rr!=="low"&&!D.settings.qualityLocked&&!window.__debug.noAutoQuality&&(D.settings.quality=rr==="high"?"medium":"low",D.settings.qualityLocked=!0,ut(),location.reload())}Yt("title");vn(!0);setTimeout(fo,2500);D.devLoc&&setTimeout(po,1500);requestAnimationFrame(Kp);var ll=null;window.__debug={curBait:Qi,useBait:Op,setBait:kd,setState:i=>Yt(i),look:at,moveSpot:i=>xd(i),get spot(){return Qe},walk:mt,startWalk:Rd,stopWalk:Ad,walkGround:sr,teleport:(i,e)=>{He.x=i,He.z=e},avatar:Cd,renderer:Rn,scene:sn,camera:Mt,colliders:()=>[...lt.colGrid.values()].flat(),G:L,input:Gt,world:lt,save:D,cast:(i=.6)=>Ld(i),swing:(i=8)=>Gt.swingQueue.push(i),reel:i=>{L.reelHeld=i},bite:()=>{L.state==="waiting"&&(L.waitT=0)},setHour:i=>lt.setHour(i),start:()=>G("startBtn").click(),catchNow:(i,e)=>{let t=$t.find(n=>n.id===i);L.fish&&(sn.remove(L.fish.group),yi(L.fish)),L.fish=Ai(t,e||(t.len[0]+t.len[1])/2),L.fish.group.position.set(0,-.4,-12),sn.add(L.fish.group),Lp()},travel:i=>{D.unlocked.includes(i)||D.unlocked.push(i),Md(i)},aqua:()=>Xp(),legend:()=>ri("panelLegend"),checkLegend:po,geo:Dt,pickSpecies:()=>Cp(),aquarium:gt,forceSpecies:i=>{ll=$t.find(t=>t.id===i)}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
