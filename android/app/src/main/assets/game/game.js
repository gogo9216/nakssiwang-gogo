(()=>{var Ru="170";var lm=0,$d=1,cm=2;var u0=1,Au=2,Oi=3,ps=0,Zt=1,$e=2,ds=0,Dr=1,Mn=2,Yd=3,Zd=4,hm=5,Us=100,um=101,dm=102,fm=103,pm=104,mm=200,gm=201,ym=202,vm=203,oh=204,lh=205,xm=206,Mm=207,bm=208,_m=209,wm=210,Em=211,Sm=212,Tm=213,Rm=214,ch=0,hh=1,uh=2,Fr=3,dh=4,fh=5,ph=6,mh=7,Cu=0,Am=1,Cm=2,fs=0,Pm=1,Im=2,Lm=3,eo=4,km=5,Dm=6,Um=7;var d0=300,zr=301,Br=302,gh=303,yh=304,Al=306,fi=1e3,Vi=1001,vh=1002,Sn=1003,Hm=1004;var xo=1005;var Bn=1006,Tc=1007;var Ns=1008;var Kn=1009,f0=1010,p0=1011,Ua=1012,Pu=1013,Fs=1014,wi=1015,Ai=1016,Iu=1017,Lu=1018,Or=1020,m0=35902,g0=1021,y0=1022,On=1023,v0=1024,x0=1025,Ur=1026,Vr=1027,ku=1028,Du=1029,M0=1030,Uu=1031;var Hu=1033,Qo=33776,jo=33777,el=33778,tl=33779,xh=35840,Mh=35841,bh=35842,_h=35843,wh=36196,Eh=37492,Sh=37496,Th=37808,Rh=37809,Ah=37810,Ch=37811,Ph=37812,Ih=37813,Lh=37814,kh=37815,Dh=37816,Uh=37817,Hh=37818,Nh=37819,Fh=37820,zh=37821,nl=36492,Bh=36494,Oh=36495,b0=36283,Vh=36284,Gh=36285,Wh=36286;var il=2300,Xh=2301,Rc=2302,Jd=2400,Kd=2401,Qd=2402;var Nm=3200,Fm=3201;var Nu=0,zm=1,hs="",It="srgb",Qr="srgb-linear",Cl="linear",Pt="srgb";var fr=7680;var jd=519,Bm=512,Om=513,Vm=514,_0=515,Gm=516,Wm=517,Xm=518,qm=519,qh=35044;var ef="300 es",Gi=2e3,sl=2001,ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=1234567,Ca=Math.PI/180,Ha=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function hn(i,e,t){return Math.max(e,Math.min(t,i))}function Fu(i,e){return(i%e+e)%e}function $m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ym(i,e,t){return i!==e?(t-i)/(e-i):0}function Pa(i,e,t){return(1-t)*i+t*e}function Zm(i,e,t,n){return Pa(i,e,1-Math.exp(-t*n))}function Jm(i,e=1){return e-Math.abs(Fu(i,e*2)-e)}function Km(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eg(i,e){return i+Math.random()*(e-i)}function tg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(tf=i);let e=tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(i){return i*Ca}function sg(i){return i*Ha}function rg(i){return(i&i-1)===0&&i!==0}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function og(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pl={DEG2RAD:Ca,RAD2DEG:Ha,generateUUID:Ei,clamp:hn,euclideanModulo:Fu,mapLinear:$m,inverseLerp:Ym,lerp:Pa,damp:Zm,pingpong:Jm,smoothstep:Km,smootherstep:Qm,randInt:jm,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:ag,floorPowerOfTwo:og,setQuaternionFromProperEuler:lg,normalize:Rt,denormalize:di},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],x=s[1],M=s[4],v=s[7],A=s[2],S=s[5],R=s[8];return r[0]=a*y+o*x+l*A,r[3]=a*p+o*M+l*S,r[6]=a*m+o*v+l*R,r[1]=c*y+h*x+u*A,r[4]=c*p+h*M+u*S,r[7]=c*m+h*v+u*R,r[2]=d*y+f*x+g*A,r[5]=d*p+f*M+g*S,r[8]=d*m+f*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new nt;function w0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cg(){let i=rl("canvas");return i.style.display="block",i}var nf={};function Ra(i){i in nf||(nf[i]=!0,console.warn(i))}function hg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ug(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var pt={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Pt&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Pt&&(i.r=Hr(i.r),i.g=Hr(i.g),i.b=Hr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hs?Cl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sf=[.64,.33,.3,.6,.15,.06],rf=[.2126,.7152,.0722],af=[.3127,.329],of=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[Qr]:{primaries:sf,whitePoint:af,transfer:Cl,toXYZ:of,fromXYZ:lf,luminanceCoefficients:rf,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:sf,whitePoint:af,transfer:Pt,toXYZ:of,fromXYZ:lf,luminanceCoefficients:rf,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});var pr,$h=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pr===void 0&&(pr=rl("canvas")),pr.width=e.width,pr.height=e.height;let n=pr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=pr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=rl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fg=0,al=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cc(s[a].image)):r.push(Cc(s[a]))}else r=Cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?$h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pg=0,Tn=class i extends ms{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=Bn,a=Ns,o=On,l=Kn,c=i.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ei(),this.name="",this.source=new al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==d0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case vh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case vh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=d0;Tn.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,A=(m+1)/2,S=(h+d)/4,R=(u+y)/4,C=(g+p)/4;return M>v&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=R/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=C/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yh=class extends ms{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new al(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Yh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ol=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zh=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==d||c!==f||h!==g){let p=1-o,m=l*d+c*f+h*g+u*y,x=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let A=Math.sqrt(M),S=Math.atan2(A,m*x);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A}let v=o*x;if(l=l*p+d*v,c=c*p+f*v,h=h*p+g*v,u=u*p+y*v,p===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new _,cf=new ft,Rn=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),bo.subVectors(this.max,ga),mr.subVectors(e.a,ga),gr.subVectors(e.b,ga),yr.subVectors(e.c,ga),ss.subVectors(gr,mr),rs.subVectors(yr,gr),As.subVectors(mr,yr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-As.z,As.y,ss.z,0,-ss.x,rs.z,0,-rs.x,As.z,0,-As.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-As.y,As.x,0];return!Ic(t,mr,gr,yr,bo)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,mr,gr,yr,bo))?!1:(_o.crossVectors(ss,rs),t=[_o.x,_o.y,_o.z],Ic(t,mr,gr,yr,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hi=[new _,new _,new _,new _,new _,new _,new _,new _],ci=new _,Mo=new Rn,mr=new _,gr=new _,yr=new _,ss=new _,rs=new _,As=new _,ga=new _,bo=new _,_o=new _,Cs=new _;function Ic(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mg=new Rn,ya=new _,Lc=new _,Xi=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(Lc)),this.expandByPoint(ya.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ni=new _,kc=new _,wo=new _,as=new _,Dc=new _,Eo=new _,Uc=new _,Gr=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),as.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=as.dot(this.direction),l=-as.dot(wo),c=as.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(wo,d),f}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){Dc.subVectors(t,e),Eo.subVectors(n,e),Uc.crossVectors(Dc,Eo);let a=this.direction.dot(Uc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;as.subVectors(this.origin,e);let l=o*this.direction.dot(Eo.crossVectors(as,Eo));if(l<0)return null;let c=o*this.direction.dot(Dc.cross(as));if(c<0||l+c>a)return null;let h=-o*as.dot(Uc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,y,p)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,yg)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),os.crossVectors(n,Fn),os.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),os.crossVectors(n,Fn)),os.normalize(),So.crossVectors(Fn,os),s[0]=os.x,s[4]=So.x,s[8]=Fn.x,s[1]=os.y,s[5]=So.y,s[9]=Fn.y,s[2]=os.z,s[6]=So.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],x=n[3],M=n[7],v=n[11],A=n[15],S=s[0],R=s[4],C=s[8],w=s[12],b=s[1],k=s[5],B=s[9],O=s[13],V=s[2],J=s[6],Z=s[10],ie=s[14],$=s[3],j=s[7],se=s[11],ce=s[15];return r[0]=a*S+o*b+l*V+c*$,r[4]=a*R+o*k+l*J+c*j,r[8]=a*C+o*B+l*Z+c*se,r[12]=a*w+o*O+l*ie+c*ce,r[1]=h*S+u*b+d*V+f*$,r[5]=h*R+u*k+d*J+f*j,r[9]=h*C+u*B+d*Z+f*se,r[13]=h*w+u*O+d*ie+f*ce,r[2]=g*S+y*b+p*V+m*$,r[6]=g*R+y*k+p*J+m*j,r[10]=g*C+y*B+p*Z+m*se,r[14]=g*w+y*O+p*ie+m*ce,r[3]=x*S+M*b+v*V+A*$,r[7]=x*R+M*k+v*J+A*j,r[11]=x*C+M*B+v*Z+A*se,r[15]=x*w+M*O+v*ie+A*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+y*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+p*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],x=u*p*c-y*d*c+y*l*f-o*p*f-u*l*m+o*d*m,M=g*d*c-h*p*c-g*l*f+a*p*f+h*l*m-a*d*m,v=h*y*c-g*u*c+g*o*f-a*y*f-h*o*m+a*u*m,A=g*u*l-h*y*l-g*o*d+a*y*d+h*o*p-a*u*p,S=t*x+n*M+s*v+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=x*R,e[1]=(y*d*r-u*p*r-y*s*f+n*p*f+u*s*m-n*d*m)*R,e[2]=(o*p*r-y*l*r+y*s*c-n*p*c-o*s*m+n*l*m)*R,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*R,e[4]=M*R,e[5]=(h*p*r-g*d*r+g*s*f-t*p*f-h*s*m+t*d*m)*R,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*R,e[8]=v*R,e[9]=(g*u*r-h*y*r-g*n*f+t*y*f+h*n*m-t*u*m)*R,e[10]=(a*y*r-g*o*r+g*n*c-t*y*c-a*n*m+t*o*m)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*R,e[12]=A*R,e[13]=(h*y*s-g*u*s+g*n*d-t*y*d-h*n*p+t*u*p)*R,e[14]=(g*o*s-a*y*s-g*n*l+t*y*l+a*n*p-t*o*p)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,y=a*h,p=a*u,m=o*u,x=l*c,M=l*h,v=l*u,A=n.x,S=n.y,R=n.z;return s[0]=(1-(y+m))*A,s[1]=(f+v)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+M)*R,s[9]=(p-x)*R,s[10]=(1-(d+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),o=vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hi.copy(this);let c=1/r,h=1/a,u=1/o;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Gi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(o===Gi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===sl)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,f=(n+s)*h,g,y;if(o===Gi)g=(a+r)*u,y=-2*u;else if(o===sl)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new _,hi=new He,gg=new _(0,0,0),yg=new _(1,1,1),os=new _,So=new _,Fn=new _,hf=new He,uf=new ft,Lt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lt.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vg=0,df=new _,xr=new ft,Fi=new He,To=new _,va=new _,xg=new _,Mg=new ft,ff=new _(1,0,0),pf=new _(0,1,0),mf=new _(0,0,1),gf={type:"added"},bg={type:"removed"},Mr={type:"childadded",child:null},Hc={type:"childremoved",child:null},pn=class i extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new _,t=new Lt,n=new ft,s=new _(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new nt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ff,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ff,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(va,To,this.up):Fi.lookAt(To,va,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Fi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,Mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new _(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new _,zi=new _,Nc=new _,Bi=new _,br=new _,_r=new _,yf=new _,Fc=new _,zc=new _,Bc=new _,Oc=new lt,Vc=new lt,Gc=new lt,us=class i{constructor(e=new _,t=new _,n=new _){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),zi.subVectors(n,t),Nc.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(zi),l=ui.dot(Nc),c=zi.dot(zi),h=zi.dot(Nc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oc.setScalar(0),Vc.setScalar(0),Gc.setScalar(0),Oc.fromBufferAttribute(e,t),Vc.fromBufferAttribute(e,n),Gc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(Vc,r.y),a.addScaledVector(Gc,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),zi.subVectors(e,t),ui.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),_r.subVectors(r,n),Fc.subVectors(e,n);let l=br.dot(Fc),c=_r.dot(Fc);if(l<=0&&c<=0)return t.copy(n);zc.subVectors(e,s);let h=br.dot(zc),u=_r.dot(zc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(br,a);Bc.subVectors(e,r);let f=br.dot(Bc),g=_r.dot(Bc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(_r,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return yf.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(yf,o);let m=1/(p+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(br,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Fu(e,1),t=hn(t,0,1),n=hn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wc(a,r,e+1/3),this.g=Wc(a,r,e),this.b=Wc(a,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=E0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return pt.fromWorkingColorSpace(xn.copy(this),e),Math.round(hn(xn.r*255,0,255))*65536+Math.round(hn(xn.g*255,0,255))*256+Math.round(hn(xn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=It){pt.fromWorkingColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Ro);let n=Pa(ls.h,Ro.h,t),s=Pa(ls.s,Ro.s,t),r=Pa(ls.l,Ro.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ee;ee.NAMES=E0;var _g=0,pi=class extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Ei(),this.name="",this.blending=Dr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oh&&(n.blendSrc=this.blendSrc),this.blendDst!==lh&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jt=class extends pi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new _,Ao=new re,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qh&&(e.usage=this.usage),e}};var ll=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cl=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wg=0,Jn=new He,Xc=new pn,wr=new _,zn=new Rn,xa=new Rn,fn=new _,Oe=class i extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?cl:ll)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Xc.lookAt(e),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(zn.min,xa.min),zn.expandByPoint(fn),fn.addVectors(zn.max,xa.max),zn.expandByPoint(fn)):(zn.expandByPoint(xa.min),zn.expandByPoint(xa.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(e,c),fn.add(wr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new _,l[C]=new _;let c=new _,h=new _,u=new _,d=new re,f=new re,g=new re,y=new _,p=new _;function m(C,w,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let k=1/(f.x*g.y-g.x*f.y);isFinite(k)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(k),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(k),o[C].add(y),o[w].add(y),o[b].add(y),l[C].add(p),l[w].add(p),l[b].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,w=x.length;C<w;++C){let b=x[C],k=b.start,B=b.count;for(let O=k,V=k+B;O<V;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new _,v=new _,A=new _,S=new _;function R(C){A.fromBufferAttribute(s,C),S.copy(A);let w=o[C];M.copy(w),M.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(S,w);let k=v.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,k)}for(let C=0,w=x.length;C<w;++C){let b=x[C],k=b.start,B=b.count;for(let O=k,V=k+B;O<V;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new _,r=new _,a=new _,o=new _,l=new _,c=new _,h=new _,u=new _;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vf=new He,Ps=new Gr,Co=new Xi,xf=new _,Po=new _,Io=new _,Lo=new _,qc=new _,ko=new _,Mf=new _,Do=new _,U=class extends pn{constructor(e=new Oe,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(qc.fromBufferAttribute(u,e),a?ko.addScaledVector(qc,h):ko.addScaledVector(qc.sub(t),h))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(Co.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Co,xf)===null||Ps.origin.distanceToSquared(xf)>(e.far-e.near)**2))&&(vf.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(vf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,A=M;v<A;v+=3){let S=o.getX(v),R=o.getX(v+1),C=o.getX(v+2);s=Uo(this,m,e,n,c,h,u,S,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=o.getX(p),M=o.getX(p+1),v=o.getX(p+2);s=Uo(this,a,e,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,A=M;v<A;v+=3){let S=v,R=v+1,C=v+2;s=Uo(this,m,e,n,c,h,u,S,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=p,M=p+1,v=p+2;s=Uo(this,a,e,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Eg(i,e,t,n,s,r,a,o){let l;if(e.side===Zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ps,o),l===null)return null;Do.copy(o),Do.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:i}}function Uo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Po),i.getVertexPosition(l,Io),i.getVertexPosition(c,Lo);let h=Eg(i,e,t,n,Po,Io,Lo,Mf);if(h){let u=new _;us.getBarycoord(Mf,Po,Io,Lo,u),s&&(h.uv=us.getInterpolatedAttribute(s,o,l,c,u,new re)),r&&(h.uv1=us.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(h.normal=us.getInterpolatedAttribute(a,o,l,c,u,new _),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new _,materialIndex:0};us.getNormal(Po,Io,Lo,d.normal),h.face=d,h.barycoord=u}return h}var Ze=class i extends Oe{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2));function g(y,p,m,x,M,v,A,S,R,C,w){let b=v/R,k=A/C,B=v/2,O=A/2,V=S/2,J=R+1,Z=C+1,ie=0,$=0,j=new _;for(let se=0;se<Z;se++){let ce=se*k-O;for(let be=0;be<J;be++){let Se=be*b-B;j[y]=Se*x,j[p]=ce*M,j[m]=V,c.push(j.x,j.y,j.z),j[y]=0,j[p]=0,j[m]=S>0?1:-1,h.push(j.x,j.y,j.z),u.push(be/R),u.push(1-se/C),ie+=1}}for(let se=0;se<C;se++)for(let ce=0;ce<R;ce++){let be=d+ce+J*se,Se=d+ce+J*(se+1),W=d+(ce+1)+J*(se+1),ne=d+(ce+1)+J*se;l.push(be,Se,ne),l.push(Se,W,ne),$+=6}o.addGroup(f,$,w),f+=$,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Wr(i[t]);for(let s in n)e[s]=n[s]}return e}function Sg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function S0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Xs={clone:Wr,merge:wn},Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends pi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hl=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new _,bf=new re,_f=new re,Ut=class extends hl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,bf,_f),t.subVectors(_f,bf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,Sr=1,Fa=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(Er,Sr,e,t);s.layers=this.layers,this.add(s);let r=new Ut(Er,Sr,e,t);r.layers=this.layers,this.add(r);let a=new Ut(Er,Sr,e,t);a.layers=this.layers,this.add(a);let o=new Ut(Er,Sr,e,t);o.layers=this.layers,this.add(o);let l=new Ut(Er,Sr,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Er,Sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ul=class extends Tn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:zr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ul(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:ds});r.uniforms.tEquirect.value=t;let a=new U(s,r),o=t.minFilter;return t.minFilter===Ns&&(t.minFilter=Bn),new Fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$c=new _,Ag=new _,Cg=new nt,En=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$c.subVectors(n,t).cross(Ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($c),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cg.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new Xi,Ho=new _,Ba=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],p=s[11],m=s[12],x=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,p-f,v-m).normalize(),n[1].setComponents(l+r,d+c,p+f,v+m).normalize(),n[2].setComponents(l+a,d+h,p+g,v+x).normalize(),n[3].setComponents(l-a,d-h,p-g,v-x).normalize(),n[4].setComponents(l-o,d-u,p-y,v-M).normalize(),t===Gi)n[5].setComponents(l+o,d+u,p+y,v+M).normalize();else if(t===sl)n[5].setComponents(o,u,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function T0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qt=class i extends Oe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let x=m*d-a;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-x,0),y.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let M=x+c*m,v=x+c*(m+1),A=x+1+c*(m+1),S=x+1+c*m;f.push(M,v,S),f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ey=`#define PI 3.141592653589793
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
} // validated`,ty=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ny=`vec3 transformedNormal = objectNormal;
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
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ly=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,my=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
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
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_y=`uniform bool receiveShadow;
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
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ay=`PhysicalMaterial material;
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
#endif`,Cy=`struct PhysicalMaterial {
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
}`,Py=`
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ky=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,By=`#if defined( USE_POINTS_UV )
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
#endif`,Oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`#ifdef USE_MORPHTARGETS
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
#endif`,$y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jy=`#ifdef USE_NORMALMAP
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
#endif`,ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mv=`float getShadowMask() {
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,Mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
}`,Fv=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#define LAMBERT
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
}`,$v=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Zv=`#define MATCAP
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
}`,Jv=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,Qv=`#define PHONG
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
}`,jv=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,sx=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,ox=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Ig,alphahash_pars_fragment:Lg,alphamap_fragment:kg,alphamap_pars_fragment:Dg,alphatest_fragment:Ug,alphatest_pars_fragment:Hg,aomap_fragment:Ng,aomap_pars_fragment:Fg,batching_pars_vertex:zg,batching_vertex:Bg,begin_vertex:Og,beginnormal_vertex:Vg,bsdfs:Gg,iridescence_fragment:Wg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:Zg,color_fragment:Jg,color_pars_fragment:Kg,color_pars_vertex:Qg,color_vertex:jg,common:ey,cube_uv_reflection_fragment:ty,defaultnormal_vertex:ny,displacementmap_pars_vertex:iy,displacementmap_vertex:sy,emissivemap_fragment:ry,emissivemap_pars_fragment:ay,colorspace_fragment:oy,colorspace_pars_fragment:ly,envmap_fragment:cy,envmap_common_pars_fragment:hy,envmap_pars_fragment:uy,envmap_pars_vertex:dy,envmap_physical_pars_fragment:wy,envmap_vertex:fy,fog_vertex:py,fog_pars_vertex:my,fog_fragment:gy,fog_pars_fragment:yy,gradientmap_pars_fragment:vy,lightmap_pars_fragment:xy,lights_lambert_fragment:My,lights_lambert_pars_fragment:by,lights_pars_begin:_y,lights_toon_fragment:Ey,lights_toon_pars_fragment:Sy,lights_phong_fragment:Ty,lights_phong_pars_fragment:Ry,lights_physical_fragment:Ay,lights_physical_pars_fragment:Cy,lights_fragment_begin:Py,lights_fragment_maps:Iy,lights_fragment_end:Ly,logdepthbuf_fragment:ky,logdepthbuf_pars_fragment:Dy,logdepthbuf_pars_vertex:Uy,logdepthbuf_vertex:Hy,map_fragment:Ny,map_pars_fragment:Fy,map_particle_fragment:zy,map_particle_pars_fragment:By,metalnessmap_fragment:Oy,metalnessmap_pars_fragment:Vy,morphinstance_vertex:Gy,morphcolor_vertex:Wy,morphnormal_vertex:Xy,morphtarget_pars_vertex:qy,morphtarget_vertex:$y,normal_fragment_begin:Yy,normal_fragment_maps:Zy,normal_pars_fragment:Jy,normal_pars_vertex:Ky,normal_vertex:Qy,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:ev,clearcoat_normal_fragment_maps:tv,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:sv,packing:rv,premultiplied_alpha_fragment:av,project_vertex:ov,dithering_fragment:lv,dithering_pars_fragment:cv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:dv,shadowmap_pars_vertex:fv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:yv,skinning_vertex:vv,skinnormal_vertex:xv,specularmap_fragment:Mv,specularmap_pars_fragment:bv,tonemapping_fragment:_v,tonemapping_pars_fragment:wv,transmission_fragment:Ev,transmission_pars_fragment:Sv,uv_pars_fragment:Tv,uv_pars_vertex:Rv,uv_vertex:Av,worldpos_vertex:Cv,background_vert:Pv,background_frag:Iv,backgroundCube_vert:Lv,backgroundCube_frag:kv,cube_vert:Dv,cube_frag:Uv,depth_vert:Hv,depth_frag:Nv,distanceRGBA_vert:Fv,distanceRGBA_frag:zv,equirect_vert:Bv,equirect_frag:Ov,linedashed_vert:Vv,linedashed_frag:Gv,meshbasic_vert:Wv,meshbasic_frag:Xv,meshlambert_vert:qv,meshlambert_frag:$v,meshmatcap_vert:Yv,meshmatcap_frag:Zv,meshnormal_vert:Jv,meshnormal_frag:Kv,meshphong_vert:Qv,meshphong_frag:jv,meshphysical_vert:ex,meshphysical_frag:tx,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ax,shadow_frag:ox,sprite_vert:lx,sprite_frag:cx},ye={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},_i={basic:{uniforms:wn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:wn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ee(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:wn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:wn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:wn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ee(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:wn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:wn([ye.points,ye.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:wn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:wn([ye.common,ye.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:wn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:wn([ye.sprite,ye.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:wn([ye.common,ye.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:wn([ye.lights,ye.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};_i.physical={uniforms:wn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var No={r:0,b:0,g:0},Ls=new Lt,hx=new He;function ux(i,e,t,n,s,r,a){let o=new ee(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function y(x){let M=!1,v=g(x);v===null?m(o,l):v&&v.isColor&&(m(v,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===Al)?(h===void 0&&(h=new U(new Ze(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Wr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ls.copy(M.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(Ls)),h.material.toneMapped=pt.getTransfer(v.colorSpace)!==Pt,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new U(new qt(2,2),new Ht({name:"BackgroundMaterial",uniforms:Wr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=pt.getTransfer(v.colorSpace)!==Pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,M){x.getRGB(No,S0(i)),n.buffers.color.setClear(No.r,No.g,No.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:y,addToRenderList:p}}function dx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,k,B,O,V){let J=!1,Z=u(O,B,k);r!==Z&&(r=Z,c(r.object)),J=f(b,O,B,V),J&&g(b,O,B,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(b,k,B,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,k,B){let O=B.wireframe===!0,V=n[b.id];V===void 0&&(V={},n[b.id]=V);let J=V[k.id];J===void 0&&(J={},V[k.id]=J);let Z=J[O];return Z===void 0&&(Z=d(l()),J[O]=Z),Z}function d(b){let k=[],B=[],O=[];for(let V=0;V<t;V++)k[V]=0,B[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:O,object:b,attributes:{},index:null}}function f(b,k,B,O){let V=r.attributes,J=k.attributes,Z=0,ie=B.getAttributes();for(let $ in ie)if(ie[$].location>=0){let se=V[$],ce=J[$];if(ce===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),se===void 0||se.attribute!==ce||ce&&se.data!==ce.data)return!0;Z++}return r.attributesNum!==Z||r.index!==O}function g(b,k,B,O){let V={},J=k.attributes,Z=0,ie=B.getAttributes();for(let $ in ie)if(ie[$].location>=0){let se=J[$];se===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let ce={};ce.attribute=se,se&&se.data&&(ce.data=se.data),V[$]=ce,Z++}r.attributes=V,r.attributesNum=Z,r.index=O}function y(){let b=r.newAttributes;for(let k=0,B=b.length;k<B;k++)b[k]=0}function p(b){m(b,0)}function m(b,k){let B=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;B[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),V[b]!==k&&(i.vertexAttribDivisor(b,k),V[b]=k)}function x(){let b=r.newAttributes,k=r.enabledAttributes;for(let B=0,O=k.length;B<O;B++)k[B]!==b[B]&&(i.disableVertexAttribArray(B),k[B]=0)}function M(b,k,B,O,V,J,Z){Z===!0?i.vertexAttribIPointer(b,k,B,V,J):i.vertexAttribPointer(b,k,B,O,V,J)}function v(b,k,B,O){y();let V=O.attributes,J=B.getAttributes(),Z=k.defaultAttributeValues;for(let ie in J){let $=J[ie];if($.location>=0){let j=V[ie];if(j===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){let se=j.normalized,ce=j.itemSize,be=e.get(j);if(be===void 0)continue;let Se=be.buffer,W=be.type,ne=be.bytesPerElement,ve=W===i.INT||W===i.UNSIGNED_INT||j.gpuType===Pu;if(j.isInterleavedBufferAttribute){let ue=j.data,Te=ue.stride,Fe=j.offset;if(ue.isInstancedInterleavedBuffer){for(let We=0;We<$.locationSize;We++)m($.location+We,ue.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let We=0;We<$.locationSize;We++)p($.location+We);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let We=0;We<$.locationSize;We++)M($.location+We,ce/$.locationSize,W,se,Te*ne,(Fe+ce/$.locationSize*We)*ne,ve)}else{if(j.isInstancedBufferAttribute){for(let ue=0;ue<$.locationSize;ue++)m($.location+ue,j.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ue=0;ue<$.locationSize;ue++)p($.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let ue=0;ue<$.locationSize;ue++)M($.location+ue,ce/$.locationSize,W,se,ce*ne,ce/$.locationSize*ue*ne,ve)}}else if(Z!==void 0){let se=Z[ie];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv($.location,se);break;case 3:i.vertexAttrib3fv($.location,se);break;case 4:i.vertexAttrib4fv($.location,se);break;default:i.vertexAttrib1fv($.location,se)}}}}x()}function A(){C();for(let b in n){let k=n[b];for(let B in k){let O=k[B];for(let V in O)h(O[V].object),delete O[V];delete k[B]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let k=n[b.id];for(let B in k){let O=k[B];for(let V in O)h(O[V].object),delete O[V];delete k[B]}delete n[b.id]}function R(b){for(let k in n){let B=n[k];if(B[b.id]===void 0)continue;let O=B[b.id];for(let V in O)h(O[V].object),delete O[V];delete B[b.id]}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function fx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function px(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==On&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let C=R===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Kn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==wi&&!C)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:S}}function mx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,M=x*4,v=m.clippingState||null;l.value=v,v=h(g,d,M,f);for(let A=0;A!==M;++A)v[A]=t[A];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=f;M!==y;++M,v+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function gx(i){let e=new WeakMap;function t(a,o){return o===gh?a.mapping=zr:o===yh&&(a.mapping=Br),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===gh||o===yh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new za(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var dl=class extends hl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lr=4,wf=[.125,.215,.35,.446,.526,.582],Hs=20,Yc=new dl,Ef=new ee,Zc=null,Jc=0,Kc=0,Qc=!1,Ds=(1+Math.sqrt(5))/2,Tr=1/Ds,Sf=[new _(-Ds,Tr,0),new _(Ds,Tr,0),new _(-Tr,0,Ds),new _(Tr,0,Ds),new _(0,Ds,-Tr),new _(0,Ds,Tr),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],gs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zc,Jc,Kc),this._renderer.xr.enabled=Qc,e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zr||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Ai,format:On,colorSpace:Qr,depthBuffer:!1},s=Tf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(r)),this._blurMaterial=vx(r,e,t)}return s}_compileMaterial(e){let t=new U(this._lodPlanes[0],e);this._renderer.compile(t,Yc)}_sceneToCubeUV(e,t,n,s){let o=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ef),h.toneMapping=fs,h.autoClear=!1;let f=new Jt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new U(new Ze,f),y=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,y=!0):(f.color.copy(Ef),y=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):x===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let M=this._cubeSize;Fo(s,x*M,m>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===zr||e.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new U(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Fo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Yc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sf[(s-r-1)%Sf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new U(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hs-1),y=r/g,p=isFinite(r)?1+Math.floor(h*y):Hs;p>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hs}`);let m=[],x=0;for(let R=0;R<Hs;++R){let C=R/y,w=Math.exp(-C*C/2);m.push(w),R===0?x+=w:R<p&&(x+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let v=this._sizeLods[s],A=3*v*(s>M-Lr?s-M+Lr:0),S=4*(this._cubeSize-v);Fo(t,A,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Yc)}};function yx(i){let e=[],t=[],n=[],s=i,r=i-Lr+1+wf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Lr?l=wf[a-i+Lr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,p=2,m=1,x=new Float32Array(y*g*f),M=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let S=0;S<f;S++){let R=S%3*2/3-1,C=S>2?0:-1,w=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];x.set(w,y*g*S),M.set(d,p*g*S);let b=[S,S,S,S,S,S];v.set(b,m*g*S)}let A=new Oe;A.setAttribute("position",new rt(x,y)),A.setAttribute("uv",new rt(M,p)),A.setAttribute("faceIndex",new rt(v,m)),e.push(A),s>Lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tf(i,e,t){let n=new Vn(i,e,t);return n.texture.mapping=Al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vx(i,e,t){let n=new Float32Array(Hs),s=new _(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zu(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Rf(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Af(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function xx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===gh||l===yh,h=l===zr||l===Br;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new gs(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new gs(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ra("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bx(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)e.remove(y[p])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let y=f[g];for(let p=0,m=y.length;p<m;p++)e.update(y[p],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let M=0,v=x.length;M<v;M+=3){let A=x[M+0],S=x[M+1],R=x[M+2];d.push(A,S,S,R,R,A)}}else if(g!==void 0){let x=g.array;y=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){let A=M+0,S=M+1,R=M+2;d.push(A,S,S,R,R,A)}}else return;let p=new(w0(d)?cl:ll)(d,1);p.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function _x(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,y){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*y[x];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,e,t){let n=new WeakMap,s=new lt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*A*4*u),R=new ol(S,v,A,u);R.type=wi,R.needsUpdate=!0;let C=M*4;for(let b=0;b<u;b++){let k=p[b],B=m[b],O=x[b],V=v*A*4*b;for(let J=0;J<k.count;J++){let Z=J*C;f===!0&&(s.fromBufferAttribute(k,J),S[V+Z+0]=s.x,S[V+Z+1]=s.y,S[V+Z+2]=s.z,S[V+Z+3]=0),g===!0&&(s.fromBufferAttribute(B,J),S[V+Z+4]=s.x,S[V+Z+5]=s.y,S[V+Z+6]=s.z,S[V+Z+7]=0),y===!0&&(s.fromBufferAttribute(O,J),S[V+Z+8]=s.x,S[V+Z+9]=s.y,S[V+Z+10]=s.z,S[V+Z+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new re(v,A)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Sx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var fl=class extends Tn{constructor(e,t,n,s,r,a,o,l,c,h=Ur){if(h!==Ur&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ur&&(n=Fs),n===void 0&&h===Vr&&(n=Or),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},R0=new Tn,Cf=new fl(1,1),A0=new ol,C0=new Zh,P0=new ul,Pf=[],If=[],Lf=new Float32Array(16),kf=new Float32Array(9),Df=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Il(i,e){let t=If[e];t===void 0&&(t=new Int32Array(e),If[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;Df.set(n),i.uniformMatrix2fv(this.addr,!1,Df),dn(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),dn(t,n)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),dn(t,n)}}function kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cf.compareFunction=_0,r=Cf):r=R0,t.setTexture2D(e||r,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||C0,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||P0,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||A0,s)}function Xx(i){switch(i){case 5126:return Tx;case 35664:return Rx;case 35665:return Ax;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return kx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ux;case 35669:case 35673:return Hx;case 5125:return Nx;case 36294:return Fx;case 36295:return zx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}function qx(i,e){i.uniform1fv(this.addr,e)}function $x(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yx(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zx(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function Jx(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kx(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qx(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jx(i,e){i.uniform1iv(this.addr,e)}function e1(i,e){i.uniform2iv(this.addr,e)}function t1(i,e){i.uniform3iv(this.addr,e)}function n1(i,e){i.uniform4iv(this.addr,e)}function i1(i,e){i.uniform1uiv(this.addr,e)}function s1(i,e){i.uniform2uiv(this.addr,e)}function r1(i,e){i.uniform3uiv(this.addr,e)}function a1(i,e){i.uniform4uiv(this.addr,e)}function o1(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||R0,r[a])}function l1(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||C0,r[a])}function c1(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||P0,r[a])}function h1(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||A0,r[a])}function u1(i){switch(i){case 5126:return qx;case 35664:return $x;case 35665:return Yx;case 35666:return Zx;case 35674:return Jx;case 35675:return Kx;case 35676:return Qx;case 5124:case 35670:return jx;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}var Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xx(t.type)}},Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;function Uf(i,e){i.seq.push(e),i.map[e.id]=e}function d1(i,e,t){let n=i.name,s=n.length;for(jc.lastIndex=0;;){let r=jc.exec(n),a=jc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uf(t,c===void 0?new Jh(o,i,e):new Kh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Qh(o),Uf(t,u)),t=u}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);d1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var f1=37297,p1=0;function m1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nf=new nt;function g1(i){pt._getMatrix(Nf,pt.workingColorSpace,i);let e=`mat3( ${Nf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Cl:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ff(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+m1(i.getShaderSource(e),a)}else return s}function y1(i,e){let t=g1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v1(i,e){let t;switch(e){case Pm:t="Linear";break;case Im:t="Reinhard";break;case Lm:t="Cineon";break;case eo:t="ACESFilmic";break;case Dm:t="AgX";break;case Um:t="Neutral";break;case km:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zo=new _;function x1(){pt.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),e=zo.y.toFixed(4),t=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function b1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Aa(i){return i!==""}function zf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(w1,S1)}var E1=new Map;function S1(i,e){let t=it[e];if(t===void 0){let n=E1.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jh(t)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(i){return i.replace(T1,R1)}function R1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function A1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===u0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function C1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zr:case Br:e="ENVMAP_TYPE_CUBE";break;case Al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Br:e="ENVMAP_MODE_REFRACTION";break}return e}function I1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cu:e="ENVMAP_BLENDING_MULTIPLY";break;case Am:e="ENVMAP_BLENDING_MIX";break;case Cm:e="ENVMAP_BLENDING_ADD";break}return e}function L1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function k1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=A1(t),c=C1(t),h=P1(t),u=I1(t),d=L1(t),f=M1(t),g=b1(r),y=s.createProgram(),p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),m.length>0&&(m+=`
`)):(p=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),m=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fs?"#define TONE_MAPPING":"",t.toneMapping!==fs?it.tonemapping_pars_fragment:"",t.toneMapping!==fs?v1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,y1("linearToOutputTexel",t.outputColorSpace),x1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),a=jh(a),a=zf(a,t),a=Bf(a,t),o=jh(o),o=zf(o,t),o=Bf(o,t),a=Of(a),o=Of(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+p+a,v=x+m+o,A=Hf(s,s.VERTEX_SHADER,M),S=Hf(s,s.FRAGMENT_SHADER,v);s.attachShader(y,A),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(k){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(y).trim(),O=s.getShaderInfoLog(A).trim(),V=s.getShaderInfoLog(S).trim(),J=!0,Z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,S);else{let ie=Ff(s,A,"vertex"),$=Ff(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+B+`
`+ie+`
`+$)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||V==="")&&(Z=!1);Z&&(k.diagnostics={runnable:J,programLog:B,vertexShader:{log:O,prefix:p},fragmentShader:{log:V,prefix:m}})}s.deleteShader(A),s.deleteShader(S),C=new Nr(s,y),w=_1(s,y)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,f1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=S,this}var D1=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=D1++,this.code=e,this.usedTimes=0}};function U1(i,e,t,n,s,r,a){let o=new Na,l=new eu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,b,k,B,O){let V=B.fog,J=O.geometry,Z=w.isMeshStandardMaterial?B.environment:null,ie=(w.isMeshStandardMaterial?t:e).get(w.envMap||Z),$=ie&&ie.mapping===Al?ie.image.height:null,j=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let se=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ce=se!==void 0?se.length:0,be=0;J.morphAttributes.position!==void 0&&(be=1),J.morphAttributes.normal!==void 0&&(be=2),J.morphAttributes.color!==void 0&&(be=3);let Se,W,ne,ve;if(j){let dt=_i[j];Se=dt.vertexShader,W=dt.fragmentShader}else Se=w.vertexShader,W=w.fragmentShader,l.update(w),ne=l.getVertexShaderID(w),ve=l.getFragmentShaderID(w);let ue=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Fe=O.isInstancedMesh===!0,We=O.isBatchedMesh===!0,ht=!!w.map,Ge=!!w.matcap,Ft=!!ie,H=!!w.aoMap,ln=!!w.lightMap,et=!!w.bumpMap,Ke=!!w.normalMap,De=!!w.displacementMap,wt=!!w.emissiveMap,Ue=!!w.metalnessMap,L=!!w.roughnessMap,E=w.anisotropy>0,G=w.clearcoat>0,te=w.dispersion>0,ae=w.iridescence>0,K=w.sheen>0,Ae=w.transmission>0,fe=E&&!!w.anisotropyMap,xe=G&&!!w.clearcoatMap,st=G&&!!w.clearcoatNormalMap,oe=G&&!!w.clearcoatRoughnessMap,we=ae&&!!w.iridescenceMap,ze=ae&&!!w.iridescenceThicknessMap,Xe=K&&!!w.sheenColorMap,_e=K&&!!w.sheenRoughnessMap,ot=!!w.specularMap,Qe=!!w.specularColorMap,pe=!!w.specularIntensityMap,D=Ae&&!!w.transmissionMap,le=Ae&&!!w.thicknessMap,Y=!!w.gradientMap,Q=!!w.alphaMap,de=w.alphaTest>0,ge=!!w.alphaHash,qe=!!w.extensions,Ct=fs;w.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let cn={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:Se,fragmentShader:W,defines:w.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:We,batchingColor:We&&O._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&O.instanceColor!==null,instancingMorph:Fe&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Qr,alphaToCoverage:!!w.alphaToCoverage,map:ht,matcap:Ge,envMap:Ft,envMapMode:Ft&&ie.mapping,envMapCubeUVHeight:$,aoMap:H,lightMap:ln,bumpMap:et,normalMap:Ke,displacementMap:d&&De,emissiveMap:wt,normalMapObjectSpace:Ke&&w.normalMapType===zm,normalMapTangentSpace:Ke&&w.normalMapType===Nu,metalnessMap:Ue,roughnessMap:L,anisotropy:E,anisotropyMap:fe,clearcoat:G,clearcoatMap:xe,clearcoatNormalMap:st,clearcoatRoughnessMap:oe,dispersion:te,iridescence:ae,iridescenceMap:we,iridescenceThicknessMap:ze,sheen:K,sheenColorMap:Xe,sheenRoughnessMap:_e,specularMap:ot,specularColorMap:Qe,specularIntensityMap:pe,transmission:Ae,transmissionMap:D,thicknessMap:le,gradientMap:Y,opaque:w.transparent===!1&&w.blending===Dr&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:de,alphaHash:ge,combine:w.combine,mapUv:ht&&y(w.map.channel),aoMapUv:H&&y(w.aoMap.channel),lightMapUv:ln&&y(w.lightMap.channel),bumpMapUv:et&&y(w.bumpMap.channel),normalMapUv:Ke&&y(w.normalMap.channel),displacementMapUv:De&&y(w.displacementMap.channel),emissiveMapUv:wt&&y(w.emissiveMap.channel),metalnessMapUv:Ue&&y(w.metalnessMap.channel),roughnessMapUv:L&&y(w.roughnessMap.channel),anisotropyMapUv:fe&&y(w.anisotropyMap.channel),clearcoatMapUv:xe&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:st&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:_e&&y(w.sheenRoughnessMap.channel),specularMapUv:ot&&y(w.specularMap.channel),specularColorMapUv:Qe&&y(w.specularColorMap.channel),specularIntensityMapUv:pe&&y(w.specularIntensityMap.channel),transmissionMapUv:D&&y(w.transmissionMap.channel),thicknessMapUv:le&&y(w.thicknessMap.channel),alphaMapUv:Q&&y(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ke||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&(ht||Q),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Te,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:ht&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===Pt,decodeVideoTextureEmissive:wt&&w.emissiveMap.isVideoTexture===!0&&pt.getTransfer(w.emissiveMap.colorSpace)===Pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===$e,flipSided:w.side===Zt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&w.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return cn.vertexUv1s=c.has(1),cn.vertexUv2s=c.has(2),cn.vertexUv3s=c.has(3),c.clear(),cn}function m(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let k in w.defines)b.push(k),b.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(x(b,w),M(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function x(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let b=g[w.type],k;if(b){let B=_i[b];k=Xs.clone(B.uniforms)}else k=w.uniforms;return k}function A(w,b){let k;for(let B=0,O=h.length;B<O;B++){let V=h[B];if(V.cacheKey===b){k=V,++k.usedTimes;break}}return k===void 0&&(k=new k1(i,b,w,r),h.push(k)),k}function S(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:C}}function H1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,y,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=p),e++,m}function o(u,d,f,g,y,p){let m=a(u,d,f,g,y,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,g,y,p){let m=a(u,d,f,g,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||N1),n.length>1&&n.sort(d||Gf),s.length>1&&s.sort(d||Gf)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function F1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wf,i.set(n,[a])):s>=r.length?(a=new Wf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new _,color:new ee};break;case"SpotLight":t={position:new _,direction:new _,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new _,color:new ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new _,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":t={color:new ee,position:new _,halfWidth:new _,halfHeight:new _};break}return i[e.id]=t,t}}}function B1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O1=0;function V1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G1(i){let e=new z1,t=B1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new _);let s=new _,r=new He,a=new He;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,x=0,M=0,v=0,A=0,S=0,R=0;c.sort(V1);for(let w=0,b=c.length;w<b;w++){let k=c[w],B=k.color,O=k.intensity,V=k.distance,J=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=B.r*O,u+=B.g*O,d+=B.b*O;else if(k.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(k.sh.coefficients[Z],O);R++}else if(k.isDirectionalLight){let Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ie=k.shadow,$=t.get(k);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=k.shadow.matrix,x++}n.directional[f]=Z,f++}else if(k.isSpotLight){let Z=e.get(k);Z.position.setFromMatrixPosition(k.matrixWorld),Z.color.copy(B).multiplyScalar(O),Z.distance=V,Z.coneCos=Math.cos(k.angle),Z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Z.decay=k.decay,n.spot[y]=Z;let ie=k.shadow;if(k.map&&(n.spotLightMap[A]=k.map,A++,ie.updateMatrices(k),k.castShadow&&S++),n.spotLightMatrix[y]=ie.matrix,k.castShadow){let $=t.get(k);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=J,v++}y++}else if(k.isRectAreaLight){let Z=e.get(k);Z.color.copy(B).multiplyScalar(O),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),n.rectArea[p]=Z,p++}else if(k.isPointLight){let Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),Z.distance=k.distance,Z.decay=k.decay,k.castShadow){let ie=k.shadow,$=t.get(k);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,$.shadowCameraNear=ie.camera.near,$.shadowCameraFar=ie.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=k.shadow.matrix,M++}n.point[g]=Z,g++}else if(k.isHemisphereLight){let Z=e.get(k);Z.skyColor.copy(k.color).multiplyScalar(O),Z.groundColor.copy(k.groundColor).multiplyScalar(O),n.hemi[m]=Z,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==A||C.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,C.directionalLength=f,C.pointLength=g,C.spotLength=y,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=A,C.numLightProbes=R,n.version=O1++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,p=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let M=c[m];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),y++}}}return{setup:o,setupView:l,state:n}}function Xf(i){let e=new G1(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function W1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xf(i),e.set(s,[o])):r>=a.length?(o=new Xf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var nu=class extends pi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},iu=class extends pi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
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
}`;function $1(i,e,t){let n=new Ba,s=new re,r=new re,a=new lt,o=new nu({depthPacking:Fm}),l=new iu,c={},h=t.maxTextureSize,u={[ps]:Zt,[Zt]:ps,[$e]:$e},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:X1,fragmentShader:q1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new U(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=u0;let m=this.type;this.render=function(S,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ds),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=m!==Oi&&this.type===Oi,V=m===Oi&&this.type!==Oi;for(let J=0,Z=S.length;J<Z;J++){let ie=S[J],$=ie.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let j=$.getFrameExtents();if(s.multiply(j),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,$.mapSize.y=r.y)),$.map===null||O===!0||V===!0){let ce=this.type!==Oi?{minFilter:Sn,magFilter:Sn}:{};$.map!==null&&$.map.dispose(),$.map=new Vn(s.x,s.y,ce),$.map.texture.name=ie.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let se=$.getViewportCount();for(let ce=0;ce<se;ce++){let be=$.getViewport(ce);a.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),B.viewport(a),$.updateMatrices(ie,ce),n=$.getFrustum(),v(R,C,$.camera,ie,this.type)}$.isPointLightShadow!==!0&&this.type===Oi&&x($,C),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,b,k)};function x(S,R){let C=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Vn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,C,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,C,f,y,null)}function M(S,R,C,w){let b=null,k=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)b=k;else if(b=C.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=b.uuid,O=R.uuid,V=c[B];V===void 0&&(V={},c[B]=V);let J=V[O];J===void 0&&(J=b.clone(),V[O]=J,R.addEventListener("dispose",A)),b=J}if(b.visible=R.visible,b.wireframe=R.wireframe,w===Oi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=i.properties.get(b);B.light=C}return b}function v(S,R,C,w,b){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Oi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let O=e.update(S),V=S.material;if(Array.isArray(V)){let J=O.groups;for(let Z=0,ie=J.length;Z<ie;Z++){let $=J[Z],j=V[$.materialIndex];if(j&&j.visible){let se=M(S,j,w,b);S.onBeforeShadow(i,S,R,C,O,se,$),i.renderBufferDirect(C,null,O,se,S,$),S.onAfterShadow(i,S,R,C,O,se,$)}}}else if(V.visible){let J=M(S,V,w,b);S.onBeforeShadow(i,S,R,C,O,J,null),i.renderBufferDirect(C,null,O,J,S,null),S.onAfterShadow(i,S,R,C,O,J,null)}}let B=S.children;for(let O=0,V=B.length;O<V;O++)v(B[O],R,C,w,b)}function A(S){S.target.removeEventListener("dispose",A);for(let C in c){let w=c[C],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Y1={[ch]:hh,[uh]:ph,[dh]:mh,[Fr]:fh,[hh]:ch,[ph]:uh,[mh]:dh,[fh]:Fr};function Z1(i,e){function t(){let D=!1,le=new lt,Y=null,Q=new lt(0,0,0,0);return{setMask:function(de){Y!==de&&!D&&(i.colorMask(de,de,de,de),Y=de)},setLocked:function(de){D=de},setClear:function(de,ge,qe,Ct,cn){cn===!0&&(de*=Ct,ge*=Ct,qe*=Ct),le.set(de,ge,qe,Ct),Q.equals(le)===!1&&(i.clearColor(de,ge,qe,Ct),Q.copy(le))},reset:function(){D=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let D=!1,le=!1,Y=null,Q=null,de=null;return{setReversed:function(ge){if(le!==ge){let qe=e.get("EXT_clip_control");le?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let Ct=de;de=null,this.setClear(Ct)}le=ge},getReversed:function(){return le},setTest:function(ge){ge?ue(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ge){Y!==ge&&!D&&(i.depthMask(ge),Y=ge)},setFunc:function(ge){if(le&&(ge=Y1[ge]),Q!==ge){switch(ge){case ch:i.depthFunc(i.NEVER);break;case hh:i.depthFunc(i.ALWAYS);break;case uh:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case dh:i.depthFunc(i.EQUAL);break;case fh:i.depthFunc(i.GEQUAL);break;case ph:i.depthFunc(i.GREATER);break;case mh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ge}},setLocked:function(ge){D=ge},setClear:function(ge){de!==ge&&(le&&(ge=1-ge),i.clearDepth(ge),de=ge)},reset:function(){D=!1,Y=null,Q=null,de=null,le=!1}}}function s(){let D=!1,le=null,Y=null,Q=null,de=null,ge=null,qe=null,Ct=null,cn=null;return{setTest:function(dt){D||(dt?ue(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(dt){le!==dt&&!D&&(i.stencilMask(dt),le=dt)},setFunc:function(dt,yn,Hn){(Y!==dt||Q!==yn||de!==Hn)&&(i.stencilFunc(dt,yn,Hn),Y=dt,Q=yn,de=Hn)},setOp:function(dt,yn,Hn){(ge!==dt||qe!==yn||Ct!==Hn)&&(i.stencilOp(dt,yn,Hn),ge=dt,qe=yn,Ct=Hn)},setLocked:function(dt){D=dt},setClear:function(dt){cn!==dt&&(i.clearStencil(dt),cn=dt)},reset:function(){D=!1,le=null,Y=null,Q=null,de=null,ge=null,qe=null,Ct=null,cn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,x=null,M=null,v=null,A=null,S=null,R=new ee(0,0,0),C=0,w=!1,b=null,k=null,B=null,O=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ie=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),Z=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Z=ie>=2);let j=null,se={},ce=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Se=new lt().fromArray(ce),W=new lt().fromArray(be);function ne(D,le,Y,Q){let de=new Uint8Array(4),ge=i.createTexture();i.bindTexture(D,ge),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<Y;qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(le+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ge}let ve={};ve[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Fr),et(!1),Ke($d),ue(i.CULL_FACE),H(ds);function ue(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Te(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Fe(D,le){return u[D]!==le?(i.bindFramebuffer(D,le),u[D]=le,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function We(D,le){let Y=f,Q=!1;if(D){Y=d.get(le),Y===void 0&&(Y=[],d.set(le,Y));let de=D.textures;if(Y.length!==de.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,qe=de.length;ge<qe;ge++)Y[ge]=i.COLOR_ATTACHMENT0+ge;Y.length=de.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function ht(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let Ge={[Us]:i.FUNC_ADD,[um]:i.FUNC_SUBTRACT,[dm]:i.FUNC_REVERSE_SUBTRACT};Ge[fm]=i.MIN,Ge[pm]=i.MAX;let Ft={[mm]:i.ZERO,[gm]:i.ONE,[ym]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[wm]:i.SRC_ALPHA_SATURATE,[bm]:i.DST_COLOR,[xm]:i.DST_ALPHA,[vm]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[_m]:i.ONE_MINUS_DST_COLOR,[Mm]:i.ONE_MINUS_DST_ALPHA,[Em]:i.CONSTANT_COLOR,[Sm]:i.ONE_MINUS_CONSTANT_COLOR,[Tm]:i.CONSTANT_ALPHA,[Rm]:i.ONE_MINUS_CONSTANT_ALPHA};function H(D,le,Y,Q,de,ge,qe,Ct,cn,dt){if(D===ds){y===!0&&(Te(i.BLEND),y=!1);return}if(y===!1&&(ue(i.BLEND),y=!0),D!==hm){if(D!==p||dt!==w){if((m!==Us||v!==Us)&&(i.blendEquation(i.FUNC_ADD),m=Us,v=Us),dt)switch(D){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case Yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,M=null,A=null,S=null,R.set(0,0,0),C=0,p=D,w=dt}return}de=de||le,ge=ge||Y,qe=qe||Q,(le!==m||de!==v)&&(i.blendEquationSeparate(Ge[le],Ge[de]),m=le,v=de),(Y!==x||Q!==M||ge!==A||qe!==S)&&(i.blendFuncSeparate(Ft[Y],Ft[Q],Ft[ge],Ft[qe]),x=Y,M=Q,A=ge,S=qe),(Ct.equals(R)===!1||cn!==C)&&(i.blendColor(Ct.r,Ct.g,Ct.b,cn),R.copy(Ct),C=cn),p=D,w=!1}function ln(D,le){D.side===$e?Te(i.CULL_FACE):ue(i.CULL_FACE);let Y=D.side===Zt;le&&(Y=!Y),et(Y),D.blending===Dr&&D.transparent===!1?H(ds):H(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Q=D.stencilWrite;o.setTest(Q),Q&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),wt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function Ke(D){D!==lm?(ue(i.CULL_FACE),D!==k&&(D===$d?i.cullFace(i.BACK):D===cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),k=D}function De(D){D!==B&&(Z&&i.lineWidth(D),B=D)}function wt(D,le,Y){D?(ue(i.POLYGON_OFFSET_FILL),(O!==le||V!==Y)&&(i.polygonOffset(le,Y),O=le,V=Y)):Te(i.POLYGON_OFFSET_FILL)}function Ue(D){D?ue(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function L(D){D===void 0&&(D=i.TEXTURE0+J-1),j!==D&&(i.activeTexture(D),j=D)}function E(D,le,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+J-1:Y=j);let Q=se[Y];Q===void 0&&(Q={type:void 0,texture:void 0},se[Y]=Q),(Q.type!==D||Q.texture!==le)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(D,le||ve[D]),Q.type=D,Q.texture=le)}function G(){let D=se[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ze(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(D){Se.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Se.copy(D))}function _e(D){W.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),W.copy(D))}function ot(D,le){let Y=c.get(le);Y===void 0&&(Y=new WeakMap,c.set(le,Y));let Q=Y.get(D);Q===void 0&&(Q=i.getUniformBlockIndex(le,D.name),Y.set(D,Q))}function Qe(D,le){let Q=c.get(le).get(D);l.get(le)!==Q&&(i.uniformBlockBinding(le,Q,D.__bindingPointIndex),l.set(le,Q))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,se={},u={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,x=null,M=null,v=null,A=null,S=null,R=new ee(0,0,0),C=0,w=!1,b=null,k=null,B=null,O=null,V=null,Se.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Te,bindFramebuffer:Fe,drawBuffers:We,useProgram:ht,setBlending:H,setMaterial:ln,setFlipSided:et,setCullFace:Ke,setLineWidth:De,setPolygonOffset:wt,setScissorTest:Ue,activeTexture:L,bindTexture:E,unbindTexture:G,compressedTexImage2D:te,compressedTexImage3D:ae,texImage2D:we,texImage3D:ze,updateUBOMapping:ot,uniformBlockBinding:Qe,texStorage2D:st,texStorage3D:oe,texSubImage2D:K,texSubImage3D:Ae,compressedTexSubImage2D:fe,compressedTexSubImage3D:xe,scissor:Xe,viewport:_e,reset:pe}}function qf(i,e,t,n){let s=J1(n);switch(t){case g0:return i*e;case v0:return i*e;case x0:return i*e*2;case ku:return i*e/s.components*s.byteLength;case Du:return i*e/s.components*s.byteLength;case M0:return i*e*2/s.components*s.byteLength;case Uu:return i*e*2/s.components*s.byteLength;case y0:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case Hu:return i*e*4/s.components*s.byteLength;case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mh:case _h:return Math.max(i,16)*Math.max(e,8)/4;case xh:case bh:return Math.max(i,8)*Math.max(e,8)/2;case wh:case Eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nl:case Bh:case Oh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case b0:case Vh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function J1(i){switch(i){case Kn:case f0:return{byteLength:1,components:1};case Ua:case p0:case Ai:return{byteLength:2,components:1};case Iu:case Lu:return{byteLength:2,components:4};case Fs:case Pu:case wi:return{byteLength:4,components:1};case m0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function K1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return f?new OffscreenCanvas(L,E):rl("canvas")}function y(L,E,G){let te=1,ae=Ue(L);if((ae.width>G||ae.height>G)&&(te=G/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let K=Math.floor(te*ae.width),Ae=Math.floor(te*ae.height);u===void 0&&(u=g(K,Ae));let fe=E?g(K,Ae):u;return fe.width=K,fe.height=Ae,fe.getContext("2d").drawImage(L,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+K+"x"+Ae+")."),fe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,E,G,te,ae=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=E;if(E===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),E===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),E===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),E===i.RGBA){let Ae=ae?Cl:pt.getTransfer(te);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Ae===Pt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(L,E){let G;return L?E===null||E===Fs||E===Or?G=i.DEPTH24_STENCIL8:E===wi?G=i.DEPTH32F_STENCIL8:E===Ua&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fs||E===Or?G=i.DEPTH_COMPONENT24:E===wi?G=i.DEPTH_COMPONENT32F:E===Ua&&(G=i.DEPTH_COMPONENT16),G}function A(L,E){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==Bn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function S(L){let E=L.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function R(L){let E=L.target;E.removeEventListener("dispose",R),b(E)}function C(L){let E=n.get(L);if(E.__webglInit===void 0)return;let G=L.source,te=d.get(G);if(te){let ae=te[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&w(L),Object.keys(te).length===0&&d.delete(G)}n.remove(L)}function w(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let G=L.source,te=d.get(G);delete te[E.__cacheKey],a.memory.textures--}function b(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let ae=0;ae<E.__webglFramebuffer[te].length;ae++)i.deleteFramebuffer(E.__webglFramebuffer[te][ae]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=L.textures;for(let te=0,ae=G.length;te<ae;te++){let K=n.get(G[te]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(G[te])}n.remove(L)}let k=0;function B(){k=0}function O(){let L=k;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),k+=1,L}function V(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function J(L,E){let G=n.get(L);if(L.isVideoTexture&&De(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){let te=L.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,L,E);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function Z(L,E){let G=n.get(L);if(L.version>0&&G.__version!==L.version){W(G,L,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function ie(L,E){let G=n.get(L);if(L.version>0&&G.__version!==L.version){W(G,L,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function $(L,E){let G=n.get(L);if(L.version>0&&G.__version!==L.version){ne(G,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let j={[fi]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[vh]:i.MIRRORED_REPEAT},se={[Sn]:i.NEAREST,[Hm]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Tc]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},ce={[Bm]:i.NEVER,[qm]:i.ALWAYS,[Om]:i.LESS,[_0]:i.LEQUAL,[Vm]:i.EQUAL,[Xm]:i.GEQUAL,[Gm]:i.GREATER,[Wm]:i.NOTEQUAL};function be(L,E){if(E.type===wi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Bn||E.magFilter===Tc||E.magFilter===xo||E.magFilter===Ns||E.minFilter===Bn||E.minFilter===Tc||E.minFilter===xo||E.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,j[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,j[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,j[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,se[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==xo&&E.minFilter!==Ns||E.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Se(L,E){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",S));let te=E.source,ae=d.get(te);ae===void 0&&(ae={},d.set(te,ae));let K=V(E);if(K!==L.__cacheKey){ae[K]===void 0&&(ae[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ae[K].usedTimes++;let Ae=ae[L.__cacheKey];Ae!==void 0&&(ae[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&w(E)),L.__cacheKey=K,L.__webglTexture=ae[K].texture}return G}function W(L,E,G){let te=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=i.TEXTURE_3D);let ae=Se(L,E),K=E.source;t.bindTexture(te,L.__webglTexture,i.TEXTURE0+G);let Ae=n.get(K);if(K.version!==Ae.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);let fe=pt.getPrimaries(pt.workingColorSpace),xe=E.colorSpace===hs?null:pt.getPrimaries(E.colorSpace),st=E.colorSpace===hs||fe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let oe=y(E.image,!1,s.maxTextureSize);oe=wt(E,oe);let we=r.convert(E.format,E.colorSpace),ze=r.convert(E.type),Xe=M(E.internalFormat,we,ze,E.colorSpace,E.isVideoTexture);be(te,E);let _e,ot=E.mipmaps,Qe=E.isVideoTexture!==!0,pe=Ae.__version===void 0||ae===!0,D=K.dataReady,le=A(E,oe);if(E.isDepthTexture)Xe=v(E.format===Vr,E.type),pe&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,Xe,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Xe,oe.width,oe.height,0,we,ze,null));else if(E.isDataTexture)if(ot.length>0){Qe&&pe&&t.texStorage2D(i.TEXTURE_2D,le,Xe,ot[0].width,ot[0].height);for(let Y=0,Q=ot.length;Y<Q;Y++)_e=ot[Y],Qe?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,_e.width,_e.height,we,ze,_e.data):t.texImage2D(i.TEXTURE_2D,Y,Xe,_e.width,_e.height,0,we,ze,_e.data);E.generateMipmaps=!1}else Qe?(pe&&t.texStorage2D(i.TEXTURE_2D,le,Xe,oe.width,oe.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,we,ze,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,oe.width,oe.height,0,we,ze,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Qe&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Xe,ot[0].width,ot[0].height,oe.depth);for(let Y=0,Q=ot.length;Y<Q;Y++)if(_e=ot[Y],E.format!==On)if(we!==null)if(Qe){if(D)if(E.layerUpdates.size>0){let de=qf(_e.width,_e.height,E.format,E.type);for(let ge of E.layerUpdates){let qe=_e.data.subarray(ge*de/_e.data.BYTES_PER_ELEMENT,(ge+1)*de/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ge,_e.width,_e.height,1,we,qe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_e.width,_e.height,oe.depth,we,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Xe,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_e.width,_e.height,oe.depth,we,ze,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Xe,_e.width,_e.height,oe.depth,0,we,ze,_e.data)}else{Qe&&pe&&t.texStorage2D(i.TEXTURE_2D,le,Xe,ot[0].width,ot[0].height);for(let Y=0,Q=ot.length;Y<Q;Y++)_e=ot[Y],E.format!==On?we!==null?Qe?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,_e.width,_e.height,we,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Xe,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,_e.width,_e.height,we,ze,_e.data):t.texImage2D(i.TEXTURE_2D,Y,Xe,_e.width,_e.height,0,we,ze,_e.data)}else if(E.isDataArrayTexture)if(Qe){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Xe,oe.width,oe.height,oe.depth),D)if(E.layerUpdates.size>0){let Y=qf(oe.width,oe.height,E.format,E.type);for(let Q of E.layerUpdates){let de=oe.data.subarray(Q*Y/oe.data.BYTES_PER_ELEMENT,(Q+1)*Y/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,we,ze,de)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,ze,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,oe.width,oe.height,oe.depth,0,we,ze,oe.data);else if(E.isData3DTexture)Qe?(pe&&t.texStorage3D(i.TEXTURE_3D,le,Xe,oe.width,oe.height,oe.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,ze,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,oe.width,oe.height,oe.depth,0,we,ze,oe.data);else if(E.isFramebufferTexture){if(pe)if(Qe)t.texStorage2D(i.TEXTURE_2D,le,Xe,oe.width,oe.height);else{let Y=oe.width,Q=oe.height;for(let de=0;de<le;de++)t.texImage2D(i.TEXTURE_2D,de,Xe,Y,Q,0,we,ze,null),Y>>=1,Q>>=1}}else if(ot.length>0){if(Qe&&pe){let Y=Ue(ot[0]);t.texStorage2D(i.TEXTURE_2D,le,Xe,Y.width,Y.height)}for(let Y=0,Q=ot.length;Y<Q;Y++)_e=ot[Y],Qe?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,we,ze,_e):t.texImage2D(i.TEXTURE_2D,Y,Xe,we,ze,_e);E.generateMipmaps=!1}else if(Qe){if(pe){let Y=Ue(oe);t.texStorage2D(i.TEXTURE_2D,le,Xe,Y.width,Y.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,ze,oe)}else t.texImage2D(i.TEXTURE_2D,0,Xe,we,ze,oe);p(E)&&m(te),Ae.__version=K.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ne(L,E,G){if(E.image.length!==6)return;let te=Se(L,E),ae=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+G);let K=n.get(ae);if(ae.version!==K.__version||te===!0){t.activeTexture(i.TEXTURE0+G);let Ae=pt.getPrimaries(pt.workingColorSpace),fe=E.colorSpace===hs?null:pt.getPrimaries(E.colorSpace),xe=E.colorSpace===hs||Ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let st=E.isCompressedTexture||E.image[0].isCompressedTexture,oe=E.image[0]&&E.image[0].isDataTexture,we=[];for(let Q=0;Q<6;Q++)!st&&!oe?we[Q]=y(E.image[Q],!0,s.maxCubemapSize):we[Q]=oe?E.image[Q].image:E.image[Q],we[Q]=wt(E,we[Q]);let ze=we[0],Xe=r.convert(E.format,E.colorSpace),_e=r.convert(E.type),ot=M(E.internalFormat,Xe,_e,E.colorSpace),Qe=E.isVideoTexture!==!0,pe=K.__version===void 0||te===!0,D=ae.dataReady,le=A(E,ze);be(i.TEXTURE_CUBE_MAP,E);let Y;if(st){Qe&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,ot,ze.width,ze.height);for(let Q=0;Q<6;Q++){Y=we[Q].mipmaps;for(let de=0;de<Y.length;de++){let ge=Y[de];E.format!==On?Xe!==null?Qe?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,ge.width,ge.height,Xe,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,ot,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,ge.width,ge.height,Xe,_e,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,ot,ge.width,ge.height,0,Xe,_e,ge.data)}}}else{if(Y=E.mipmaps,Qe&&pe){Y.length>0&&le++;let Q=Ue(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,ot,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){Qe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,we[Q].width,we[Q].height,Xe,_e,we[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ot,we[Q].width,we[Q].height,0,Xe,_e,we[Q].data);for(let de=0;de<Y.length;de++){let qe=Y[de].image[Q].image;Qe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,qe.width,qe.height,Xe,_e,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,ot,qe.width,qe.height,0,Xe,_e,qe.data)}}else{Qe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Xe,_e,we[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ot,Xe,_e,we[Q]);for(let de=0;de<Y.length;de++){let ge=Y[de];Qe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,Xe,_e,ge.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,ot,Xe,_e,ge.image[Q])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),K.__version=ae.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ve(L,E,G,te,ae,K){let Ae=r.convert(G.format,G.colorSpace),fe=r.convert(G.type),xe=M(G.internalFormat,Ae,fe,G.colorSpace),st=n.get(E),oe=n.get(G);if(oe.__renderTarget=E,!st.__hasExternalTextures){let we=Math.max(1,E.width>>K),ze=Math.max(1,E.height>>K);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,K,xe,we,ze,E.depth,0,Ae,fe,null):t.texImage2D(ae,K,xe,we,ze,0,Ae,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ke(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ae,oe.__webglTexture,0,et(E)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ae,oe.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(L,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let te=E.depthTexture,ae=te&&te.isDepthTexture?te.type:null,K=v(E.stencilBuffer,ae),Ae=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=et(E);Ke(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,K,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,L)}else{let te=E.textures;for(let ae=0;ae<te.length;ae++){let K=te[ae],Ae=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),xe=M(K.internalFormat,Ae,fe,K.colorSpace),st=et(E);G&&Ke(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,xe,E.width,E.height):Ke(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,xe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(E.depthTexture);te.__renderTarget=E,(!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J(E.depthTexture,0);let ae=te.__webglTexture,K=et(E);if(E.depthTexture.format===Ur)Ke(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(E.depthTexture.format===Vr)Ke(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Fe(L){let E=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let te=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){let ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=te}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Te(E.__webglFramebuffer,L)}else if(G){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=i.createRenderbuffer(),ue(E.__webglDepthbuffer[te],L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ue(E.__webglDepthbuffer,L,!1);else{let te=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(L,E,G){let te=n.get(L);E!==void 0&&ve(te.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Fe(L)}function ht(L){let E=L.texture,G=n.get(L),te=n.get(E);L.addEventListener("dispose",R);let ae=L.textures,K=L.isWebGLCubeRenderTarget===!0,Ae=ae.length>1;if(Ae||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=E.version,a.memory.textures++),K){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let xe=0;xe<E.mipmaps.length;xe++)G.__webglFramebuffer[fe][xe]=i.createFramebuffer()}else G.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<E.mipmaps.length;fe++)G.__webglFramebuffer[fe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let fe=0,xe=ae.length;fe<xe;fe++){let st=n.get(ae[fe]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ke(L)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<ae.length;fe++){let xe=ae[fe];G.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);let st=r.convert(xe.format,xe.colorSpace),oe=r.convert(xe.type),we=M(xe.internalFormat,st,oe,xe.colorSpace,L.isXRRenderTarget===!0),ze=et(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,we,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),be(i.TEXTURE_CUBE_MAP,E);for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)ve(G.__webglFramebuffer[fe][xe],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else ve(G.__webglFramebuffer[fe],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(E)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let fe=0,xe=ae.length;fe<xe;fe++){let st=ae[fe],oe=n.get(st);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),be(i.TEXTURE_2D,st),ve(G.__webglFramebuffer,L,st,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),p(st)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,te.__webglTexture),be(fe,E),E.mipmaps&&E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)ve(G.__webglFramebuffer[xe],L,E,i.COLOR_ATTACHMENT0,fe,xe);else ve(G.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,fe,0);p(E)&&m(fe),t.unbindTexture()}L.depthBuffer&&Fe(L)}function Ge(L){let E=L.textures;for(let G=0,te=E.length;G<te;G++){let ae=E[G];if(p(ae)){let K=x(L),Ae=n.get(ae).__webglTexture;t.bindTexture(K,Ae),m(K),t.unbindTexture()}}}let Ft=[],H=[];function ln(L){if(L.samples>0){if(Ke(L)===!1){let E=L.textures,G=L.width,te=L.height,ae=i.COLOR_BUFFER_BIT,K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(L),fe=E.length>1;if(fe)for(let xe=0;xe<E.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[xe]);let st=n.get(E[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,G,te,0,0,G,te,ae,i.NEAREST),l===!0&&(Ft.length=0,H.length=0,Ft.push(i.COLOR_ATTACHMENT0+xe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ft.push(K),H.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let xe=0;xe<E.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[xe]);let st=n.get(E[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function et(L){return Math.min(s.maxSamples,L.samples)}function Ke(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function De(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function wt(L,E){let G=L.colorSpace,te=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Qr&&G!==hs&&(pt.getTransfer(G)===Pt?(te!==On||ae!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Ue(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=J,this.setTexture2DArray=Z,this.setTexture3D=ie,this.setTextureCube=$,this.rebindTextures=We,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ke}function Q1(i,e){function t(n,s=hs){let r,a=pt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Iu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===m0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===f0)return i.BYTE;if(n===p0)return i.SHORT;if(n===Ua)return i.UNSIGNED_SHORT;if(n===Pu)return i.INT;if(n===Fs)return i.UNSIGNED_INT;if(n===wi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===g0)return i.ALPHA;if(n===y0)return i.RGB;if(n===On)return i.RGBA;if(n===v0)return i.LUMINANCE;if(n===x0)return i.LUMINANCE_ALPHA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===Vr)return i.DEPTH_STENCIL;if(n===ku)return i.RED;if(n===Du)return i.RED_INTEGER;if(n===M0)return i.RG;if(n===Uu)return i.RG_INTEGER;if(n===Hu)return i.RGBA_INTEGER;if(n===Qo||n===jo||n===el||n===tl)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===Mh||n===bh||n===_h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wh||n===Eh||n===Sh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wh||n===Eh)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Th||n===Rh||n===Ah||n===Ch||n===Ph||n===Ih||n===Lh||n===kh||n===Dh||n===Uh||n===Hh||n===Nh||n===Fh||n===zh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Th)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ah)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ph)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ih)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===Bh||n===Oh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===b0||n===Vh||n===Gh||n===Wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var su=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ee=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},j1={type:"move"},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},eM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tM=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:eM,fragmentShader:tM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends ms{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=new ru,p=t.getContextAttributes(),m=null,x=null,M=[],v=[],A=new re,S=null,R=new Ut;R.viewport=new lt;let C=new Ut;C.viewport=new lt;let w=[R,C],b=new su,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ne=M[W];return ne===void 0&&(ne=new Ia,M[W]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(W){let ne=M[W];return ne===void 0&&(ne=new Ia,M[W]=ne),ne.getGripSpace()},this.getHand=function(W){let ne=M[W];return ne===void 0&&(ne=new Ia,M[W]=ne),ne.getHandSpace()};function O(W){let ne=v.indexOf(W.inputSource);if(ne===-1)return;let ve=M[ne];ve!==void 0&&(ve.update(W.inputSource,W.frame,c||a),ve.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let W=0;W<M.length;W++){let ne=v[W];ne!==null&&(v[W]=null,M[W].disconnect(ne))}k=null,B=null,y.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,x=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Vn(f.framebufferWidth,f.framebufferHeight,{format:On,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ne=null,ve=null,ue=null;p.depth&&(ue=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?Vr:Ur,ve=p.stencil?Or:Fs);let Te={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Vn(d.textureWidth,d.textureHeight,{format:On,type:Kn,depthTexture:new fl(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(W){for(let ne=0;ne<W.removed.length;ne++){let ve=W.removed[ne],ue=v.indexOf(ve);ue>=0&&(v[ue]=null,M[ue].disconnect(ve))}for(let ne=0;ne<W.added.length;ne++){let ve=W.added[ne],ue=v.indexOf(ve);if(ue===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=v.length){v.push(ve),ue=Fe;break}else if(v[Fe]===null){v[Fe]=ve,ue=Fe;break}if(ue===-1)break}let Te=M[ue];Te&&Te.connect(ve)}}let Z=new _,ie=new _;function $(W,ne,ve){Z.setFromMatrixPosition(ne.matrixWorld),ie.setFromMatrixPosition(ve.matrixWorld);let ue=Z.distanceTo(ie),Te=ne.projectionMatrix.elements,Fe=ve.projectionMatrix.elements,We=Te[14]/(Te[10]-1),ht=Te[14]/(Te[10]+1),Ge=(Te[9]+1)/Te[5],Ft=(Te[9]-1)/Te[5],H=(Te[8]-1)/Te[0],ln=(Fe[8]+1)/Fe[0],et=We*H,Ke=We*ln,De=ue/(-H+ln),wt=De*-H;if(ne.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(wt),W.translateZ(De),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Te[10]===-1)W.projectionMatrix.copy(ne.projectionMatrix),W.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ue=We+De,L=ht+De,E=et-wt,G=Ke+(ue-wt),te=Ge*ht/L*Ue,ae=Ft*ht/L*Ue;W.projectionMatrix.makePerspective(E,G,te,ae,Ue,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function j(W,ne){ne===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ne.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ne=W.near,ve=W.far;y.texture!==null&&(y.depthNear>0&&(ne=y.depthNear),y.depthFar>0&&(ve=y.depthFar)),b.near=C.near=R.near=ne,b.far=C.far=R.far=ve,(k!==b.near||B!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),k=b.near,B=b.far),R.layers.mask=W.layers.mask|2,C.layers.mask=W.layers.mask|4,b.layers.mask=R.layers.mask|C.layers.mask;let ue=W.parent,Te=b.cameras;j(b,ue);for(let Fe=0;Fe<Te.length;Fe++)j(Te[Fe],ue);Te.length===2?$(b,R,C):b.projectionMatrix.copy(R.projectionMatrix),se(W,b,ue)};function se(W,ne,ve){ve===null?W.matrix.copy(ne.matrixWorld):(W.matrix.copy(ve.matrixWorld),W.matrix.invert(),W.matrix.multiply(ne.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ne.projectionMatrix),W.projectionMatrixInverse.copy(ne.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ha*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let ce=null;function be(W,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ue=!1;ve.length!==b.cameras.length&&(b.cameras.length=0,ue=!0);for(let Fe=0;Fe<ve.length;Fe++){let We=ve[Fe],ht=null;if(f!==null)ht=f.getViewport(We);else{let Ft=u.getViewSubImage(d,We);ht=Ft.viewport,Fe===0&&(e.setRenderTargetTextures(x,Ft.colorTexture,d.ignoreDepthValues?void 0:Ft.depthStencilTexture),e.setRenderTarget(x))}let Ge=w[Fe];Ge===void 0&&(Ge=new Ut,Ge.layers.enable(Fe),Ge.viewport=new lt,w[Fe]=Ge),Ge.matrix.fromArray(We.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(We.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(ht.x,ht.y,ht.width,ht.height),Fe===0&&(b.matrix.copy(Ge.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ue===!0&&b.cameras.push(Ge)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let Fe=u.getDepthInformation(ve[0]);Fe&&Fe.isValid&&Fe.texture&&y.init(e,Fe,s.renderState)}}for(let ve=0;ve<M.length;ve++){let ue=v[ve],Te=M[ve];ue!==null&&Te!==void 0&&Te.update(ue,ne,c||a)}ce&&ce(W,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Se=new T0;Se.setAnimationLoop(be),this.setAnimationLoop=function(W){ce=W},this.dispose=function(){}}},ks=new Lt,nM=new He;function iM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,S0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),M=x.envMap,v=x.envMapRotation;M&&(p.envMap.value=M,ks.copy(v),ks.x*=-1,ks.y*=-1,ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),p.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(ks)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){let v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",p));let A=M.program;n.updateUBOMapping(x,A);let S=e.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function h(x){let M=u();x.__bindingPointIndex=M;let v=i.createBuffer(),A=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let M=s[x.id],v=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,R=v.length;S<R;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,b=C.length;w<b;w++){let k=C[w];if(f(k,S,w,A)===!0){let B=k.__offset,O=Array.isArray(k.value)?k.value:[k.value],V=0;for(let J=0;J<O.length;J++){let Z=O[J],ie=y(Z);typeof Z=="number"||typeof Z=="boolean"?(k.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,B+V,k.__data)):Z.isMatrix3?(k.__data[0]=Z.elements[0],k.__data[1]=Z.elements[1],k.__data[2]=Z.elements[2],k.__data[3]=0,k.__data[4]=Z.elements[3],k.__data[5]=Z.elements[4],k.__data[6]=Z.elements[5],k.__data[7]=0,k.__data[8]=Z.elements[6],k.__data[9]=Z.elements[7],k.__data[10]=Z.elements[8],k.__data[11]=0):(Z.toArray(k.__data,V),V+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,v,A){let S=x.value,R=M+"_"+v;if(A[R]===void 0)return typeof S=="number"||typeof S=="boolean"?A[R]=S:A[R]=S.clone(),!0;{let C=A[R];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return A[R]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(x){let M=x.uniforms,v=0,A=16;for(let R=0,C=M.length;R<C;R++){let w=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,k=w.length;b<k;b++){let B=w[b],O=Array.isArray(B.value)?B.value:[B.value];for(let V=0,J=O.length;V<J;V++){let Z=O[V],ie=y(Z),$=v%A,j=$%ie.boundary,se=$+j;v+=j,se!==0&&A-se<ie.storage&&(v+=A-se),B.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=ie.storage}}}let S=v%A;return S>0&&(v+=A-S),x.__size=v,x.__cache={},this}function y(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){let M=x.target;M.removeEventListener("dispose",p);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Xr=class{constructor(e={}){let{canvas:t=cg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),y=new Int32Array(4),p=null,m=null,x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=fs,this.toneMappingExposure=1;let v=this,A=!1,S=0,R=0,C=null,w=-1,b=null,k=new lt,B=new lt,O=null,V=new ee(0),J=0,Z=t.width,ie=t.height,$=1,j=null,se=null,ce=new lt(0,0,Z,ie),be=new lt(0,0,Z,ie),Se=!1,W=new Ba,ne=!1,ve=!1,ue=new He,Te=new He,Fe=new _,We=new lt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Ft(){return C===null?$:1}let H=n;function ln(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ru}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ge,!1),H===null){let N="webgl2";if(H=ln(N,T),H===null)throw ln(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let et,Ke,De,wt,Ue,L,E,G,te,ae,K,Ae,fe,xe,st,oe,we,ze,Xe,_e,ot,Qe,pe,D;function le(){et=new Mx(H),et.init(),Qe=new Q1(H,et),Ke=new px(H,et,e,Qe),De=new Z1(H,et),Ke.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),wt=new wx(H),Ue=new H1,L=new K1(H,et,De,Ue,Ke,Qe,wt),E=new gx(v),G=new xx(v),te=new Pg(H),pe=new dx(H,te),ae=new bx(H,te,wt,pe),K=new Sx(H,ae,te,wt),Xe=new Ex(H,Ke,L),oe=new mx(Ue),Ae=new U1(v,E,G,et,Ke,pe,oe),fe=new iM(v,Ue),xe=new F1,st=new W1(et),ze=new ux(v,E,G,De,K,f,l),we=new $1(v,K,Ke),D=new sM(H,wt,Ke,De),_e=new fx(H,et,wt),ot=new _x(H,et,wt),wt.programs=Ae.programs,v.capabilities=Ke,v.extensions=et,v.properties=Ue,v.renderLists=xe,v.shadowMap=we,v.state=De,v.info=wt}le();let Y=new au(v,H);this.xr=Y,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(Z,ie,!1))},this.getSize=function(T){return T.set(Z,ie)},this.setSize=function(T,N,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,ie=N,t.width=Math.floor(T*$),t.height=Math.floor(N*$),X===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Z*$,ie*$).floor()},this.setDrawingBufferSize=function(T,N,X){Z=T,ie=N,$=X,t.width=Math.floor(T*X),t.height=Math.floor(N*X),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(ce)},this.setViewport=function(T,N,X,q){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,N,X,q),De.viewport(k.copy(ce).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,N,X,q){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,N,X,q),De.scissor(B.copy(be).multiplyScalar($).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(T){De.setScissorTest(Se=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){se=T},this.getClearColor=function(T){return T.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(T=!0,N=!0,X=!0){let q=0;if(T){let F=!1;if(C!==null){let he=C.texture.format;F=he===Hu||he===Uu||he===Du}if(F){let he=C.texture.type,Me=he===Kn||he===Fs||he===Ua||he===Or||he===Iu||he===Lu,Pe=ze.getClearColor(),Ie=ze.getClearAlpha(),Je=Pe.r,tt=Pe.g,Le=Pe.b;Me?(g[0]=Je,g[1]=tt,g[2]=Le,g[3]=Ie,H.clearBufferuiv(H.COLOR,0,g)):(y[0]=Je,y[1]=tt,y[2]=Le,y[3]=Ie,H.clearBufferiv(H.COLOR,0,y))}else q|=H.COLOR_BUFFER_BIT}N&&(q|=H.DEPTH_BUFFER_BIT),X&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),xe.dispose(),st.dispose(),Ue.dispose(),E.dispose(),G.dispose(),K.dispose(),pe.dispose(),D.dispose(),Ae.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ur),Y.removeEventListener("sessionend",Di),Rs.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=wt.autoReset,N=we.enabled,X=we.autoUpdate,q=we.needsUpdate,F=we.type;le(),wt.autoReset=T,we.enabled=N,we.autoUpdate=X,we.needsUpdate=q,we.type=F}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qe(T){let N=T.target;N.removeEventListener("dispose",qe),Ct(N)}function Ct(T){cn(T),Ue.remove(T)}function cn(T){let N=Ue.get(T).programs;N!==void 0&&(N.forEach(function(X){Ae.releaseProgram(X)}),T.isShaderMaterial&&Ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,X,q,F,he){N===null&&(N=ht);let Me=F.isMesh&&F.matrixWorld.determinant()<0,Pe=rm(T,N,X,q,F);De.setMaterial(q,Me);let Ie=X.index,Je=1;if(q.wireframe===!0){if(Ie=ae.getWireframeAttribute(X),Ie===void 0)return;Je=2}let tt=X.drawRange,Le=X.attributes.position,vt=tt.start*Je,Dt=(tt.start+tt.count)*Je;he!==null&&(vt=Math.max(vt,he.start*Je),Dt=Math.min(Dt,(he.start+he.count)*Je)),Ie!==null?(vt=Math.max(vt,0),Dt=Math.min(Dt,Ie.count)):Le!=null&&(vt=Math.max(vt,0),Dt=Math.min(Dt,Le.count));let zt=Dt-vt;if(zt<0||zt===1/0)return;pe.setup(F,q,Pe,X,Ie);let In,Et=_e;if(Ie!==null&&(In=te.get(Ie),Et=ot,Et.setIndex(In)),F.isMesh)q.wireframe===!0?(De.setLineWidth(q.wireframeLinewidth*Ft()),Et.setMode(H.LINES)):Et.setMode(H.TRIANGLES);else if(F.isLine){let ke=q.linewidth;ke===void 0&&(ke=1),De.setLineWidth(ke*Ft()),F.isLineSegments?Et.setMode(H.LINES):F.isLineLoop?Et.setMode(H.LINE_LOOP):Et.setMode(H.LINE_STRIP)}else F.isPoints?Et.setMode(H.POINTS):F.isSprite&&Et.setMode(H.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let ke=F._multiDrawStarts,Ui=F._multiDrawCounts,St=F._multiDrawCount,li=Ie?te.get(Ie).bytesPerElement:1,dr=Ue.get(q).currentProgram.getUniforms();for(let Nn=0;Nn<St;Nn++)dr.setValue(H,"_gl_DrawID",Nn),Et.render(ke[Nn]/li,Ui[Nn])}else if(F.isInstancedMesh)Et.renderInstances(vt,zt,F.count);else if(X.isInstancedBufferGeometry){let ke=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ui=Math.min(X.instanceCount,ke);Et.renderInstances(vt,zt,Ui)}else Et.render(vt,zt)};function dt(T,N,X){T.transparent===!0&&T.side===$e&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,vo(T,N,X),T.side=ps,T.needsUpdate=!0,vo(T,N,X),T.side=$e):vo(T,N,X)}this.compile=function(T,N,X=null){X===null&&(X=T),m=st.get(X),m.init(N),M.push(m),X.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),T!==X&&T.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let q=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let he=F.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){let Pe=he[Me];dt(Pe,X,F),q.add(Pe)}else dt(he,X,F),q.add(he)}),M.pop(),m=null,q},this.compileAsync=function(T,N,X=null){let q=this.compile(T,N,X);return new Promise(F=>{function he(){if(q.forEach(function(Me){Ue.get(Me).currentProgram.isReady()&&q.delete(Me)}),q.size===0){F(T);return}setTimeout(he,10)}et.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let yn=null;function Hn(T){yn&&yn(T)}function ur(){Rs.stop()}function Di(){Rs.start()}let Rs=new T0;Rs.setAnimationLoop(Hn),typeof self!="undefined"&&Rs.setContext(self),this.setAnimationLoop=function(T){yn=T,Y.setAnimationLoop(T),T===null?Rs.stop():Rs.start()},Y.addEventListener("sessionstart",ur),Y.addEventListener("sessionend",Di),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,C),m=st.get(T,M.length),m.init(N),M.push(m),Te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),W.setFromProjectionMatrix(Te),ve=this.localClippingEnabled,ne=oe.init(this.clippingPlanes,ve),p=xe.get(T,x.length),p.init(),x.push(p),Y.enabled===!0&&Y.isPresenting===!0){let he=v.xr.getDepthSensingMesh();he!==null&&Sc(he,N,-1/0,v.sortObjects)}Sc(T,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(j,se),Ge=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ge&&ze.addToRenderList(p,T),this.info.render.frame++,ne===!0&&oe.beginShadows();let X=m.state.shadowsArray;we.render(X,T,N),ne===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,F=p.transmissive;if(m.setupLights(),N.isArrayCamera){let he=N.cameras;if(F.length>0)for(let Me=0,Pe=he.length;Me<Pe;Me++){let Ie=he[Me];Vd(q,F,T,Ie)}Ge&&ze.render(T);for(let Me=0,Pe=he.length;Me<Pe;Me++){let Ie=he[Me];Od(p,T,Ie,Ie.viewport)}}else F.length>0&&Vd(q,F,T,N),Ge&&ze.render(T),Od(p,T,N);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,N),pe.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],ne===!0&&oe.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Sc(T,N,X,q){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){q&&We.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let Me=K.update(T),Pe=T.material;Pe.visible&&p.push(T,Me,Pe,X,We.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){let Me=K.update(T),Pe=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),We.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),We.copy(Me.boundingSphere.center)),We.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(Pe)){let Ie=Me.groups;for(let Je=0,tt=Ie.length;Je<tt;Je++){let Le=Ie[Je],vt=Pe[Le.materialIndex];vt&&vt.visible&&p.push(T,Me,vt,X,We.z,Le)}}else Pe.visible&&p.push(T,Me,Pe,X,We.z,null)}}let he=T.children;for(let Me=0,Pe=he.length;Me<Pe;Me++)Sc(he[Me],N,X,q)}function Od(T,N,X,q){let F=T.opaque,he=T.transmissive,Me=T.transparent;m.setupLightsView(X),ne===!0&&oe.setGlobalState(v.clippingPlanes,X),q&&De.viewport(k.copy(q)),F.length>0&&yo(F,N,X),he.length>0&&yo(he,N,X),Me.length>0&&yo(Me,N,X),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Vd(T,N,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Vn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Ai:Kn,minFilter:Ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let he=m.state.transmissionRenderTarget[q.id],Me=q.viewport||k;he.setSize(Me.z,Me.w);let Pe=v.getRenderTarget();v.setRenderTarget(he),v.getClearColor(V),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),Ge&&ze.render(X);let Ie=v.toneMapping;v.toneMapping=fs;let Je=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),ne===!0&&oe.setGlobalState(v.clippingPlanes,q),yo(T,X,q),L.updateMultisampleRenderTarget(he),L.updateRenderTargetMipmap(he),et.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Le=0,vt=N.length;Le<vt;Le++){let Dt=N[Le],zt=Dt.object,In=Dt.geometry,Et=Dt.material,ke=Dt.group;if(Et.side===$e&&zt.layers.test(q.layers)){let Ui=Et.side;Et.side=Zt,Et.needsUpdate=!0,Gd(zt,X,q,In,Et,ke),Et.side=Ui,Et.needsUpdate=!0,tt=!0}}tt===!0&&(L.updateMultisampleRenderTarget(he),L.updateRenderTargetMipmap(he))}v.setRenderTarget(Pe),v.setClearColor(V,J),Je!==void 0&&(q.viewport=Je),v.toneMapping=Ie}function yo(T,N,X){let q=N.isScene===!0?N.overrideMaterial:null;for(let F=0,he=T.length;F<he;F++){let Me=T[F],Pe=Me.object,Ie=Me.geometry,Je=q===null?Me.material:q,tt=Me.group;Pe.layers.test(X.layers)&&Gd(Pe,N,X,Ie,Je,tt)}}function Gd(T,N,X,q,F,he){T.onBeforeRender(v,N,X,q,F,he),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(v,N,X,q,T,he),F.transparent===!0&&F.side===$e&&F.forceSinglePass===!1?(F.side=Zt,F.needsUpdate=!0,v.renderBufferDirect(X,N,q,F,T,he),F.side=ps,F.needsUpdate=!0,v.renderBufferDirect(X,N,q,F,T,he),F.side=$e):v.renderBufferDirect(X,N,q,F,T,he),T.onAfterRender(v,N,X,q,F,he)}function vo(T,N,X){N.isScene!==!0&&(N=ht);let q=Ue.get(T),F=m.state.lights,he=m.state.shadowsArray,Me=F.state.version,Pe=Ae.getParameters(T,F.state,he,N,X),Ie=Ae.getProgramCacheKey(Pe),Je=q.programs;q.environment=T.isMeshStandardMaterial?N.environment:null,q.fog=N.fog,q.envMap=(T.isMeshStandardMaterial?G:E).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Je===void 0&&(T.addEventListener("dispose",qe),Je=new Map,q.programs=Je);let tt=Je.get(Ie);if(tt!==void 0){if(q.currentProgram===tt&&q.lightsStateVersion===Me)return Xd(T,Pe),tt}else Pe.uniforms=Ae.getUniforms(T),T.onBeforeCompile(Pe,v),tt=Ae.acquireProgram(Pe,Ie),Je.set(Ie,tt),q.uniforms=Pe.uniforms;let Le=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=oe.uniform),Xd(T,Pe),q.needsLights=om(T),q.lightsStateVersion=Me,q.needsLights&&(Le.ambientLightColor.value=F.state.ambient,Le.lightProbe.value=F.state.probe,Le.directionalLights.value=F.state.directional,Le.directionalLightShadows.value=F.state.directionalShadow,Le.spotLights.value=F.state.spot,Le.spotLightShadows.value=F.state.spotShadow,Le.rectAreaLights.value=F.state.rectArea,Le.ltc_1.value=F.state.rectAreaLTC1,Le.ltc_2.value=F.state.rectAreaLTC2,Le.pointLights.value=F.state.point,Le.pointLightShadows.value=F.state.pointShadow,Le.hemisphereLights.value=F.state.hemi,Le.directionalShadowMap.value=F.state.directionalShadowMap,Le.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Le.spotShadowMap.value=F.state.spotShadowMap,Le.spotLightMatrix.value=F.state.spotLightMatrix,Le.spotLightMap.value=F.state.spotLightMap,Le.pointShadowMap.value=F.state.pointShadowMap,Le.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=tt,q.uniformsList=null,tt}function Wd(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Nr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Xd(T,N){let X=Ue.get(T);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function rm(T,N,X,q,F){N.isScene!==!0&&(N=ht),L.resetTextureUnits();let he=N.fog,Me=q.isMeshStandardMaterial?N.environment:null,Pe=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Qr,Ie=(q.isMeshStandardMaterial?G:E).get(q.envMap||Me),Je=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!X.morphAttributes.position,vt=!!X.morphAttributes.normal,Dt=!!X.morphAttributes.color,zt=fs;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(zt=v.toneMapping);let In=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=In!==void 0?In.length:0,ke=Ue.get(q),Ui=m.state.lights;if(ne===!0&&(ve===!0||T!==b)){let Zn=T===b&&q.id===w;oe.setState(q,T,Zn)}let St=!1;q.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ui.state.version||ke.outputColorSpace!==Pe||F.isBatchedMesh&&ke.batching===!1||!F.isBatchedMesh&&ke.batching===!0||F.isBatchedMesh&&ke.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&ke.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&ke.instancing===!1||!F.isInstancedMesh&&ke.instancing===!0||F.isSkinnedMesh&&ke.skinning===!1||!F.isSkinnedMesh&&ke.skinning===!0||F.isInstancedMesh&&ke.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&ke.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&ke.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&ke.instancingMorph===!1&&F.morphTexture!==null||ke.envMap!==Ie||q.fog===!0&&ke.fog!==he||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==oe.numPlanes||ke.numIntersection!==oe.numIntersection)||ke.vertexAlphas!==Je||ke.vertexTangents!==tt||ke.morphTargets!==Le||ke.morphNormals!==vt||ke.morphColors!==Dt||ke.toneMapping!==zt||ke.morphTargetsCount!==Et)&&(St=!0):(St=!0,ke.__version=q.version);let li=ke.currentProgram;St===!0&&(li=vo(q,N,F));let dr=!1,Nn=!1,pa=!1,Bt=li.getUniforms(),bi=ke.uniforms;if(De.useProgram(li.program)&&(dr=!0,Nn=!0,pa=!0),q.id!==w&&(w=q.id,Nn=!0),dr||b!==T){De.buffers.depth.getReversed()?(ue.copy(T.projectionMatrix),ug(ue),dg(ue),Bt.setValue(H,"projectionMatrix",ue)):Bt.setValue(H,"projectionMatrix",T.projectionMatrix),Bt.setValue(H,"viewMatrix",T.matrixWorldInverse);let ns=Bt.map.cameraPosition;ns!==void 0&&ns.setValue(H,Fe.setFromMatrixPosition(T.matrixWorld)),Ke.logarithmicDepthBuffer&&Bt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Bt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Nn=!0,pa=!0)}if(F.isSkinnedMesh){Bt.setOptional(H,F,"bindMatrix"),Bt.setOptional(H,F,"bindMatrixInverse");let Zn=F.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),Bt.setValue(H,"boneTexture",Zn.boneTexture,L))}F.isBatchedMesh&&(Bt.setOptional(H,F,"batchingTexture"),Bt.setValue(H,"batchingTexture",F._matricesTexture,L),Bt.setOptional(H,F,"batchingIdTexture"),Bt.setValue(H,"batchingIdTexture",F._indirectTexture,L),Bt.setOptional(H,F,"batchingColorTexture"),F._colorsTexture!==null&&Bt.setValue(H,"batchingColorTexture",F._colorsTexture,L));let ma=X.morphAttributes;if((ma.position!==void 0||ma.normal!==void 0||ma.color!==void 0)&&Xe.update(F,X,li),(Nn||ke.receiveShadow!==F.receiveShadow)&&(ke.receiveShadow=F.receiveShadow,Bt.setValue(H,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(bi.envMap.value=Ie,bi.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&N.environment!==null&&(bi.envMapIntensity.value=N.environmentIntensity),Nn&&(Bt.setValue(H,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&am(bi,pa),he&&q.fog===!0&&fe.refreshFogUniforms(bi,he),fe.refreshMaterialUniforms(bi,q,$,ie,m.state.transmissionRenderTarget[T.id]),Nr.upload(H,Wd(ke),bi,L)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Nr.upload(H,Wd(ke),bi,L),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Bt.setValue(H,"center",F.center),Bt.setValue(H,"modelViewMatrix",F.modelViewMatrix),Bt.setValue(H,"normalMatrix",F.normalMatrix),Bt.setValue(H,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Zn=q.uniformsGroups;for(let ns=0,is=Zn.length;ns<is;ns++){let qd=Zn[ns];D.update(qd,li),D.bind(qd,li)}}return li}function am(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function om(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,N,X){Ue.get(T.texture).__webglTexture=N,Ue.get(T.depthTexture).__webglTexture=X;let q=Ue.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let X=Ue.get(T);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,X=0){C=T,S=N,R=X;let q=!0,F=null,he=!1,Me=!1;if(T){let Ie=Ue.get(T);if(Ie.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(H.FRAMEBUFFER,null),q=!1;else if(Ie.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(Ie.__hasExternalTextures)L.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(Ie.__boundDepthTexture!==Le){if(Le!==null&&Ue.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}let Je=T.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Me=!0);let tt=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[N])?F=tt[N][X]:F=tt[N],he=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?F=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?F=tt[X]:F=tt,k.copy(T.viewport),B.copy(T.scissor),O=T.scissorTest}else k.copy(ce).multiplyScalar($).floor(),B.copy(be).multiplyScalar($).floor(),O=Se;if(De.bindFramebuffer(H.FRAMEBUFFER,F)&&q&&De.drawBuffers(T,F),De.viewport(k),De.scissor(B),De.setScissorTest(O),he){let Ie=Ue.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ie.__webglTexture,X)}else if(Me){let Ie=Ue.get(T.texture),Je=N||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.__webglTexture,X||0,Je)}w=-1},this.readRenderTargetPixels=function(T,N,X,q,F,he,Me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){De.bindFramebuffer(H.FRAMEBUFFER,Pe);try{let Ie=T.texture,Je=Ie.format,tt=Ie.type;if(!Ke.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-q&&X>=0&&X<=T.height-F&&H.readPixels(N,X,q,F,Qe.convert(Je),Qe.convert(tt),he)}finally{let Ie=C!==null?Ue.get(C).__webglFramebuffer:null;De.bindFramebuffer(H.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,N,X,q,F,he,Me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){let Ie=T.texture,Je=Ie.format,tt=Ie.type;if(!Ke.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-q&&X>=0&&X<=T.height-F){De.bindFramebuffer(H.FRAMEBUFFER,Pe);let Le=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Le),H.bufferData(H.PIXEL_PACK_BUFFER,he.byteLength,H.STREAM_READ),H.readPixels(N,X,q,F,Qe.convert(Je),Qe.convert(tt),0);let vt=C!==null?Ue.get(C).__webglFramebuffer:null;De.bindFramebuffer(H.FRAMEBUFFER,vt);let Dt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await hg(H,Dt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Le),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,he),H.deleteBuffer(Le),H.deleteSync(Dt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,X=0){T.isTexture!==!0&&(Ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);let q=Math.pow(2,-X),F=Math.floor(T.image.width*q),he=Math.floor(T.image.height*q),Me=N!==null?N.x:0,Pe=N!==null?N.y:0;L.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,X,0,0,Me,Pe,F,he),De.unbindTexture()},this.copyTextureToTexture=function(T,N,X=null,q=null,F=0){T.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],N=arguments[2],F=arguments[3]||0,X=null);let he,Me,Pe,Ie,Je,tt,Le,vt,Dt,zt=T.isCompressedTexture?T.mipmaps[F]:T.image;X!==null?(he=X.max.x-X.min.x,Me=X.max.y-X.min.y,Pe=X.isBox3?X.max.z-X.min.z:1,Ie=X.min.x,Je=X.min.y,tt=X.isBox3?X.min.z:0):(he=zt.width,Me=zt.height,Pe=zt.depth||1,Ie=0,Je=0,tt=0),q!==null?(Le=q.x,vt=q.y,Dt=q.z):(Le=0,vt=0,Dt=0);let In=Qe.convert(N.format),Et=Qe.convert(N.type),ke;N.isData3DTexture?(L.setTexture3D(N,0),ke=H.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(L.setTexture2DArray(N,0),ke=H.TEXTURE_2D_ARRAY):(L.setTexture2D(N,0),ke=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,N.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,N.unpackAlignment);let Ui=H.getParameter(H.UNPACK_ROW_LENGTH),St=H.getParameter(H.UNPACK_IMAGE_HEIGHT),li=H.getParameter(H.UNPACK_SKIP_PIXELS),dr=H.getParameter(H.UNPACK_SKIP_ROWS),Nn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,zt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,zt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ie),H.pixelStorei(H.UNPACK_SKIP_ROWS,Je),H.pixelStorei(H.UNPACK_SKIP_IMAGES,tt);let pa=T.isDataArrayTexture||T.isData3DTexture,Bt=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let bi=Ue.get(T),ma=Ue.get(N),Zn=Ue.get(bi.__renderTarget),ns=Ue.get(ma.__renderTarget);De.bindFramebuffer(H.READ_FRAMEBUFFER,Zn.__webglFramebuffer),De.bindFramebuffer(H.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let is=0;is<Pe;is++)pa&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,F,tt+is),T.isDepthTexture?(Bt&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,F,Dt+is),H.blitFramebuffer(Ie,Je,he,Me,Le,vt,he,Me,H.DEPTH_BUFFER_BIT,H.NEAREST)):Bt?H.copyTexSubImage3D(ke,F,Le,vt,Dt+is,Ie,Je,he,Me):H.copyTexSubImage2D(ke,F,Le,vt,Dt+is,Ie,Je,he,Me);De.bindFramebuffer(H.READ_FRAMEBUFFER,null),De.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Bt?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(ke,F,Le,vt,Dt,he,Me,Pe,In,Et,zt.data):N.isCompressedArrayTexture?H.compressedTexSubImage3D(ke,F,Le,vt,Dt,he,Me,Pe,In,zt.data):H.texSubImage3D(ke,F,Le,vt,Dt,he,Me,Pe,In,Et,zt):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,F,Le,vt,he,Me,In,Et,zt.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,F,Le,vt,zt.width,zt.height,In,zt.data):H.texSubImage2D(H.TEXTURE_2D,F,Le,vt,he,Me,In,Et,zt);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ui),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,St),H.pixelStorei(H.UNPACK_SKIP_PIXELS,li),H.pixelStorei(H.UNPACK_SKIP_ROWS,dr),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Nn),F===0&&N.generateMipmaps&&H.generateMipmap(ke),De.unbindTexture()},this.copyTextureToTexture3D=function(T,N,X=null,q=null,F=0){return T.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,T=arguments[2],N=arguments[3],F=arguments[4]||0),Ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,X,q,F)},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),De.unbindTexture()},this.resetState=function(){S=0,R=0,C=null,De.reset(),pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var qr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ln=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lt,this.environmentIntensity=1,this.environmentRotation=new Lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new _,ys=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oa=class extends pi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rr,Ma=new _,Ar=new _,Cr=new _,Pr=new re,ba=new re,I0=new He,Bo=new _,_a=new _,Oo=new _,$f=new re,eh=new re,Yf=new re,pl=class extends pn{constructor(e=new Oa){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new Oe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $r(t,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new ys(n,3,0,!1)),Rr.setAttribute("uv",new ys(n,2,3,!1))}this.geometry=Rr,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),I0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Vo(Bo.set(-.5,-.5,0),Cr,a,Ar,s,r),Vo(_a.set(.5,-.5,0),Cr,a,Ar,s,r),Vo(Oo.set(.5,.5,0),Cr,a,Ar,s,r),$f.set(0,0),eh.set(1,0),Yf.set(1,1);let o=e.ray.intersectTriangle(Bo,_a,Oo,!1,Ma);if(o===null&&(Vo(_a.set(-.5,.5,0),Cr,a,Ar,s,r),eh.set(0,1),o=e.ray.intersectTriangle(Bo,Oo,_a,!1,Ma),o===null))return;let l=e.ray.origin.distanceTo(Ma);l<e.near||l>e.far||t.push({distance:l,point:Ma.clone(),uv:us.getInterpolation(Ma,Bo,_a,Oo,$f,eh,Yf,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Vo(i,e,t,n,s,r){Pr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ba.x=r*Pr.x-s*Pr.y,ba.y=s*Pr.x+r*Pr.y):ba.copy(Pr),i.copy(e),i.x+=ba.x,i.y+=ba.y,i.applyMatrix4(I0)}var Va=class extends Tn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Sn,h=Sn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ga=class extends rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new He,Zf=new He,Go=[],Jf=new Rn,rM=new He,wa=new U,Ea=new Xi,mn=class extends U{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ga(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),Jf.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),Ea.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),e.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Zf.multiplyMatrices(n,Ir),wa.matrixWorld=Zf,wa.raycast(e,Go);for(let a=0,o=Go.length;a<o;a++){let l=Go[a];l.instanceId=r,l.object=this,t.push(l)}Go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Va(new Float32Array(s*this.count),s,this.count,ku,wi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zs=class extends pi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ml=new _,gl=new _,Kf=new He,Sa=new Gr,Wo=new Xi,th=new _,Qf=new _,Yr=class extends pn{constructor(e=new Oe,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ml.fromBufferAttribute(t,s-1),gl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;Kf.copy(s).invert(),Sa.copy(e.ray).applyMatrix4(Kf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=h.getX(y),x=h.getX(y+1),M=Xo(this,e,Sa,l,m,x);M&&t.push(M)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=Xo(this,e,Sa,l,y,p);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=Xo(this,e,Sa,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Xo(this,e,Sa,l,g-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xo(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ml.fromBufferAttribute(a,s),gl.fromBufferAttribute(a,r),t.distanceSqToSegment(ml,gl,th,Qf)>n)return;th.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(th);if(!(l<e.near||l>e.far))return{distance:l,point:Qf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Qn=class extends pi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jf=new He,ou=new Gr,qo=new Xi,$o=new _,Gn=class extends pn{constructor(e=new Oe,t=new Qn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;jf.copy(s).invert(),ou.copy(e.ray).applyMatrix4(jf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,y=f;g<y;g++){let p=c.getX(g);$o.fromBufferAttribute(u,p),e0($o,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,y=f;g<y;g++)$o.fromBufferAttribute(u,g),e0($o,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function e0(i,e,t,n,s,r,a){let o=ou.distanceSqToPoint(i);if(o<t){let l=new _;ou.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wa=class extends Tn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Sn,this.minFilter=Sn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ot=class extends Tn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new _);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new _,s=[],r=[],a=[],o=new _,l=new He;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new _)}r[0]=new _,a[0]=new _;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(hn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(hn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xa=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lu=class extends Xa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Yo=new _,nh=new Bu,ih=new Bu,sh=new Bu,mi=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new _){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Yo.subVectors(s[0],s[1]).add(s[0]),c=Yo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),nh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,p),ih.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,p),sh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ih.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(nh.calc(l),ih.calc(l),sh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function t0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function aM(i,e){let t=1-i;return t*t*e}function oM(i,e){return 2*(1-i)*i*e}function lM(i,e){return i*i*e}function La(i,e,t,n){return aM(i,e)+oM(i,t)+lM(i,n)}function cM(i,e){let t=1-i;return t*t*t*e}function hM(i,e){let t=1-i;return 3*t*t*i*e}function uM(i,e){return 3*(1-i)*i*i*e}function dM(i,e){return i*i*i*e}function ka(i,e,t,n,s){return cM(i,e)+hM(i,t)+uM(i,n)+dM(i,s)}var yl=class extends jn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,s.x,r.x,a.x,o.x),ka(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends jn{constructor(e=new _,t=new _,n=new _,s=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,s.x,r.x,a.x,o.x),ka(e,s.y,r.y,a.y,o.y),ka(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends jn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends jn{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends jn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(La(e,s.x,r.x,a.x),La(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends jn{constructor(e=new _,t=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(La(e,s.x,r.x,a.x),La(e,s.y,r.y,a.y),La(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(t0(o,l.x,c.x,h.x,u.x),t0(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},hu=Object.freeze({__proto__:null,ArcCurve:lu,CatmullRomCurve3:mi,CubicBezierCurve:yl,CubicBezierCurve3:qa,EllipseCurve:Xa,LineCurve:vl,LineCurve3:cu,QuadraticBezierCurve:xl,QuadraticBezierCurve3:Ml,SplineCurve:bl}),uu=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hu[s.type]().fromJSON(s))}return this}},$a=class extends uu{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vl(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xl(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new yl(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Xa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bs=class i extends Oe{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=hn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new _,d=new re,f=new _,g=new _,y=new _,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let x=0;x<=t;x++){let M=n+x*h*s,v=Math.sin(M),A=Math.cos(M);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*A,a.push(u.x,u.y,u.z),d.x=x/t,d.y=S/(e.length-1),o.push(d.x,d.y);let R=l[3*S+0]*v,C=l[3*S+1],w=l[3*S+0]*A;c.push(R,C,w)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let v=M+x*e.length,A=v,S=v+e.length,R=v+e.length+1,C=v+1;r.push(A,S,C),r.push(R,C,S)}this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Si=class i extends Bs{constructor(e=1,t=1,n=4,s=8){let r=new $a;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ti=class i extends Oe{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new _,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Be=class i extends Oe{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],p=n/2,m=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(f,2));function x(){let v=new _,A=new _,S=0,R=(t-e)/n;for(let C=0;C<=r;C++){let w=[],b=C/r,k=b*(t-e)+e;for(let B=0;B<=s;B++){let O=B/s,V=O*l+o,J=Math.sin(V),Z=Math.cos(V);A.x=k*J,A.y=-b*n+p,A.z=k*Z,u.push(A.x,A.y,A.z),v.set(J,R,Z).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-b),w.push(g++)}y.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let b=y[w][C],k=y[w+1][C],B=y[w+1][C+1],O=y[w][C+1];(e>0||w!==0)&&(h.push(b,k,O),S+=3),(t>0||w!==r-1)&&(h.push(k,B,O),S+=3)}c.addGroup(m,S,0),m+=S}function M(v){let A=g,S=new re,R=new _,C=0,w=v===!0?e:t,b=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),g++;let k=g;for(let B=0;B<=s;B++){let V=B/s*l+o,J=Math.cos(V),Z=Math.sin(V);R.x=w*Z,R.y=p*b,R.z=w*J,u.push(R.x,R.y,R.z),d.push(0,b,0),S.x=J*.5+.5,S.y=Z*.5*b+.5,f.push(S.x,S.y),g++}for(let B=0;B<s;B++){let O=A+B,V=k+B;v===!0?h.push(V,V+1,O):h.push(V+1,V,O),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wn=class i extends Be{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ya=class i extends Oe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new _,v=new _,A=new _;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],v),f(t[S+2],A),l(M,v,A,x)}function l(x,M,v,A){let S=A+1,R=[];for(let C=0;C<=S;C++){R[C]=[];let w=x.clone().lerp(v,C/S),b=M.clone().lerp(v,C/S),k=S-C;for(let B=0;B<=k;B++)B===0&&C===S?R[C][B]=w:R[C][B]=w.clone().lerp(b,B/k)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){let b=Math.floor(w/2);w%2===0?(d(R[C][b+1]),d(R[C+1][b]),d(R[C][b])):(d(R[C][b+1]),d(R[C+1][b+1]),d(R[C+1][b]))}}function c(x){let M=new _;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let x=new _;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let v=p(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(v,1-A)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let M=a[x+0],v=a[x+2],A=a[x+4],S=Math.max(M,v,A),R=Math.min(M,v,A);S>.9&&R<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,M){let v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let x=new _,M=new _,v=new _,A=new _,S=new re,R=new re,C=new re;for(let w=0,b=0;w<r.length;w+=9,b+=6){x.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),S.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),A.copy(x).add(M).add(v).divideScalar(3);let k=p(A);y(S,b+0,x,k),y(R,b+2,M,k),y(C,b+4,v,k)}}function y(x,M,v,A){A<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},_l=class i extends Ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Os=class extends $a{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $a().fromJSON(s))}return this}},fM={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=L0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=vM(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Za(r,a,t,o,l,f,0),a}};function L0(i,e,t,n,s){let r,a;if(s===CM(i,e,t,n)>0)for(r=e;r<t;r+=n)a=n0(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=n0(r,i[r],i[r+1],a);return a&&Ll(a,a.next)&&(Ka(a),a=a.next),a}function Vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ll(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Za(i,e,t,n,s,r,a){if(!i)return;!a&&r&&wM(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?mM(i,n,s,r):pM(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ka(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=gM(Vs(i),e,t),Za(i,e,t,n,s,r,2)):a===2&&yM(i,e,t,n,s,r):Za(Vs(i),e,t,n,s,r,1);break}}}function pM(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&kr(s,o,r,l,a,c,g.x,g.y)&&Xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mM(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Xt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,y=o>l?o>c?o:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,m=du(f,g,e,t,n),x=du(y,p,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=x;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&kr(o,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&kr(o,h,l,u,c,d,v.x,v.y)&&Xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&kr(o,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&kr(o,h,l,u,c,d,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gM(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ll(s,r)&&k0(s,n,n.next,r)&&Ja(s,r)&&Ja(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ka(n),Ka(n.next),n=i=r),n=n.next}while(n!==i);return Vs(n)}function yM(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&TM(a,o)){let l=D0(a,o);a=Vs(a,a.next),l=Vs(l,l.next),Za(a,e,t,n,s,r,0),Za(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function vM(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=L0(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(SM(c));for(s.sort(xM),r=0;r<s.length;r++)t=MM(s[r],t);return t}function xM(i,e){return i.x-e.x}function MM(i,e){let t=bM(i,e);if(!t)return e;let n=D0(t,i);return Vs(n,n.next),Vs(t,t.next)}function bM(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&kr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Ja(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&_M(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function _M(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function wM(i,e,t,n){let s=i;do s.z===0&&(s.z=du(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,EM(s)}function EM(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function du(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function SM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function TM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!RM(i,e)&&(Ja(i,e)&&Ja(e,i)&&AM(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||Ll(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ll(i,e){return i.x===e.x&&i.y===e.y}function k0(i,e,t,n){let s=Jo(Xt(i,e,t)),r=Jo(Xt(i,e,n)),a=Jo(Xt(t,n,i)),o=Jo(Xt(t,n,e));return!!(s!==r&&a!==o||s===0&&Zo(i,t,e)||r===0&&Zo(i,n,e)||a===0&&Zo(t,i,n)||o===0&&Zo(t,e,n))}function Zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function RM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&k0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ja(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function AM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function D0(i,e){let t=new fu(i.i,i.x,i.y),n=new fu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function n0(i,e,t,n){let s=new fu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function CM(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Da=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];i0(e),s0(n,e);let a=e.length;t.forEach(i0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,s0(n,t[l]);let o=fM.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function i0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function s0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ri=class i extends Ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wl=class i extends Ya{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},El=class i extends Oe{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new _,g=new re;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let x=m+p,M=x,v=x+n+1,A=x+n+2,S=x+1;o.push(M,v,S),o.push(v,A,S)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zr=class i extends Oe{constructor(e=new Os([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Da.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Da.isClockWise(x)===!0&&(g[p]=x.reverse())}let y=Da.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,m=y.length;p<m;p++){let x=y[p],M=x[0]+u,v=x[1]+u,A=x[2]+u;n.push(M,v,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return PM(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function PM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var xt=class i extends Oe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new _,d=new _,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let x=[],M=m/n,v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+S*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(S+v,1-M),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let M=h[m][x+1],v=h[m][x],A=h[m+1][x],S=h[m+1][x+1];(m!==0||a>0)&&f.push(M,v,S),(m!==n-1||l<Math.PI)&&f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var An=class i extends Oe{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new _,u=new _,d=new _;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(y),u.y=(e+t*Math.cos(p))*Math.sin(y),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(y,p,x),a.push(p,m,x)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ei=class i extends Oe{constructor(e=new Ml(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new _,l=new _,c=new re,h=new _,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(f,2));function y(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),x(),m()}function p(M){h=e.getPointAt(M/t,h);let v=a.normals[M],A=a.binormals[M];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,C=Math.sin(R),w=-Math.cos(R);l.x=w*v.x+C*A.x,l.y=w*v.y+C*A.y,l.z=w*v.z+C*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let A=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),R=(s+1)*M+v,C=(s+1)*(M-1)+v;g.push(A,S,C),g.push(S,R,C)}}function x(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Jr=class extends Ht{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},me=class extends pi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ti=class extends me{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return hn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vs=class extends pi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ko(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function IM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Kr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pu=class extends Kr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jd,endingEnd:Jd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kd:r=e,o=2*t-n;break;case Qd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kd:a=e,l=2*n-t;break;case Qd:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*y+.5*g,v=f*p-f*y;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+x*a[c+A]+M*a[l+A]+v*a[u+A];return r}},mu=class extends Kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},gu=class extends Kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ko(t,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ko(e.times,Array),values:Ko(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case il:t=this.InterpolantFactoryMethodDiscrete;break;case Xh:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return il;case this.InterpolantFactoryMethodLinear:return Xh;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&IM(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Xh;var Gs=class extends gi{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=il;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends gi{};yu.prototype.ValueTypeName="color";var vu=class extends gi{};vu.prototype.ValueTypeName="number";var xu=class extends Kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ft.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sl=class extends gi{InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends gi{constructor(e,t,n){super(e,t,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=il;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Mu=class extends gi{};Mu.prototype.ValueTypeName="vector";var bu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},LM=new bu,_u=class{constructor(e){this.manager=e!==void 0?e:LM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_u.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yi=class extends Qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rh=new He,r0=new _,a0=new _,Tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;r0.setFromMatrixPosition(e.matrixWorld),t.position.copy(r0),a0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(a0),t.updateMatrixWorld(),rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var o0=new He,Ta=new _,ah=new _,wu=class extends Tl{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ta.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ta),ah.copy(n.position),ah.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ah),n.updateMatrixWorld(),s.makeTranslation(-Ta.x,-Ta.y,-Ta.z),o0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(o0)}},vi=class extends Qa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Eu=class extends Tl{constructor(){super(new dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ni=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Eu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ou="\\[\\]\\.:\\/",kM=new RegExp("["+Ou+"]","g"),Vu="[^"+Ou+"]",DM="[^"+Ou.replace("\\.","")+"]",UM=/((?:WC+[\/:])*)/.source.replace("WC",Vu),HM=/(WCOD+)?/.source.replace("WCOD",DM),NM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),FM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),zM=new RegExp("^"+UM+HM+NM+FM+"$"),BM=["material","materials","bones","map"],Su=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kM,"")}static parseTrackName(e){let t=zM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);BM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Su;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1);var l0=new He,ja=class{constructor(e,t,n=0,s=1/0){this.ray=new Gr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return l0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(l0),this}intersectObject(e,t=!0,n=[]){return Tu(e,this,n,t),n.sort(c0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Tu(e[s],this,n,t);return n.sort(c0),n}};function c0(i,e){return i.distance-e.distance}function Tu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Tu(r[a],e,t,!0)}}var h0=new re,Rl=class{constructor(e=new re(1/0,1/0),t=new re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=h0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,h0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ru}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ru);function jt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Oe,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=U0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let g=U0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function U0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new rt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let y=h.getComponent(d,g);o.setComponent(d+u,g,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var to=class i extends U{constructor(){let e=i.SkyShader,t=new Ht({name:e.name,uniforms:Xs.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Zt,depthWrite:!1});super(new Ze(1,1,1),t),this.isSky=!0}};to.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new _},up:{value:new _(0,1,0)}},vertexShader:`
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

		}`};var no=class i extends U{constructor(){super(i.Geometry,new Jt({opacity:0,transparent:!0})),this.isLensflare=!0,this.type="Lensflare",this.frustumCulled=!1,this.renderOrder=1/0;let e=new _,t=new _,n=new Wa(16,16),s=new Wa(16,16),r=Kn,a=i.Geometry,o=new Jr({uniforms:{scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

				}`,depthTest:!0,depthWrite:!1,transparent:!1}),l=new Jr({uniforms:{map:{value:n},scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

				}`,depthTest:!1,depthWrite:!1,transparent:!1}),c=new U(a,o),h=[],u=Ci.Shader,d=new Jr({name:u.name,uniforms:{map:{value:null},occlusionMap:{value:s},color:{value:new ee(16777215)},scale:{value:new re},screenPosition:{value:new _}},vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Mn,transparent:!0,depthWrite:!1}),f=new U(a,d);this.addElement=function(x){h.push(x)};let g=new re,y=new re,p=new Rl,m=new lt;this.onBeforeRender=function(x,M,v){x.getCurrentViewport(m);let A=x.getRenderTarget(),S=A!==null?A.texture.type:Kn;r!==S&&(n.dispose(),s.dispose(),n.type=s.type=S,r=S);let R=m.w/m.z,C=m.z/2,w=m.w/2,b=16/m.w;if(g.set(b*R,b),p.min.set(m.x,m.y),p.max.set(m.x+(m.z-16),m.y+(m.w-16)),t.setFromMatrixPosition(this.matrixWorld),t.applyMatrix4(v.matrixWorldInverse),!(t.z>0)&&(e.copy(t).applyMatrix4(v.projectionMatrix),y.x=m.x+e.x*C+C-8,y.y=m.y+e.y*w+w-8,p.containsPoint(y))){x.copyFramebufferToTexture(n,y);let k=o.uniforms;k.scale.value=g,k.screenPosition.value=e,x.renderBufferDirect(v,null,a,o,c,null),x.copyFramebufferToTexture(s,y),k=l.uniforms,k.scale.value=g,k.screenPosition.value=e,x.renderBufferDirect(v,null,a,l,c,null);let B=-e.x*2,O=-e.y*2;for(let V=0,J=h.length;V<J;V++){let Z=h[V],ie=d.uniforms;ie.color.value.copy(Z.color),ie.map.value=Z.texture,ie.screenPosition.value.x=e.x+B*Z.distance,ie.screenPosition.value.y=e.y+O*Z.distance,b=Z.size/m.w;let $=m.w/m.z;ie.scale.value.set(b*$,b),d.uniformsNeedUpdate=!0,x.renderBufferDirect(v,null,a,d,f,null)}}},this.dispose=function(){o.dispose(),l.dispose(),d.dispose(),n.dispose(),s.dispose();for(let x=0,M=h.length;x<M;x++)h[x].texture.dispose()}}},Ci=class{constructor(e,t=1,n=0,s=new ee(16777215)){this.texture=e,this.size=t,this.distance=n,this.color=s}};Ci.Shader={name:"LensflareElementShader",uniforms:{map:{value:null},occlusionMap:{value:null},color:{value:null},scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

		}`};no.Geometry=function(){let i=new Oe,e=new Float32Array([-1,-1,0,0,0,1,-1,0,1,0,1,1,0,1,1,-1,1,0,0,1]),t=new $r(e,5);return i.setIndex([0,1,2,0,2,3]),i.setAttribute("position",new ys(t,3,0,!1)),i.setAttribute("uv",new ys(t,2,3,!1)),i}();function kl(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function qs(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function qi(i=256,e=1,t=5,n=4){let s=kl(e),r=qs(i,i),a=r.getContext("2d"),o=a.createImageData(i,i),l=new Float32Array(i*i),c=1,h=0;for(let u=0;u<t;u++){let d=n<<u,f=new Float32Array(d*d);for(let g=0;g<f.length;g++)f[g]=s();for(let g=0;g<i;g++){let y=g/i*d,p=Math.floor(y),m=y-p,x=m*m*(3-2*m);for(let M=0;M<i;M++){let v=M/i*d,A=Math.floor(v),S=v-A,R=S*S*(3-2*S),C=f[p%d*d+A%d],w=f[p%d*d+(A+1)%d],b=f[(p+1)%d*d+A%d],k=f[(p+1)%d*d+(A+1)%d];l[g*i+M]+=c*(C+(w-C)*R+(b-C)*x+(C-w-b+k)*R*x)}}h+=c,c*=.5}for(let u=0;u<l.length;u++){let d=Math.round(l[u]/h*255);o.data[u*4]=o.data[u*4+1]=o.data[u*4+2]=d,o.data[u*4+3]=255}return a.putImageData(o,0,0),r}function $s(i,e=2,t=!0){let n=i.width,s=i.height,r=i.getContext("2d").getImageData(0,0,n,s).data,a=qs(n,s),o=a.getContext("2d"),l=o.createImageData(n,s),c=(u,d)=>(t?(u=(u+n)%n,d=(d+s)%s):(u=Math.min(n-1,Math.max(0,u)),d=Math.min(s-1,Math.max(0,d))),r[(d*n+u)*4]/255);for(let u=0;u<s;u++)for(let d=0;d<n;d++){let f=(c(d+1,u)-c(d-1,u))*e,g=(c(d,u+1)-c(d,u-1))*e,y=Math.hypot(f,g,1),p=(u*n+d)*4;l.data[p]=(-f/y*.5+.5)*255,l.data[p+1]=(g/y*.5+.5)*255,l.data[p+2]=(1/y*.5+.5)*255,l.data[p+3]=255}o.putImageData(l,0,0);let h=new Ot(a);return h.wrapS=h.wrapT=t?fi:Vi,h}function N0(i=7){let t=qi(512,i,6,8),n=t.getContext("2d"),s=kl(i+3);for(let c=0;c<5e3;c++){let h=s()*512,u=s()*512,d=2+s()*6,f=Math.round(90+s()*165);n.strokeStyle=`rgba(${f},${f},${f},0.35)`,n.lineWidth=1,n.beginPath(),n.moveTo(h,u),n.lineTo(h+(s()-.5)*2,u-d),n.stroke()}for(let c=0;c<260;c++){let h=s()*512,u=s()*512,d=1+s()*3,f=Math.round(60+s()*150);n.fillStyle=`rgba(${f},${f},${f},0.6)`,n.beginPath(),n.ellipse(h,u,d,d*.7,s()*3,0,Math.PI*2),n.fill()}let r=qs(512,512);r.getContext("2d").drawImage(t,0,0);let a=n.getImageData(0,0,512,512);for(let c=0;c<a.data.length;c+=4){let h=150+a.data[c]*.42;a.data[c]=a.data[c+1]=a.data[c+2]=h}n.putImageData(a,0,0);let o=new Ot(t);o.colorSpace=It,o.wrapS=o.wrapT=fi,o.anisotropy=8;let l=$s(r,3.5);return{map:o,normal:l}}function H0(i,e,t,n,s,r,a,o){let c=t,h=n;for(let u=0;u<10;u++){let d=(u+1)/10,f=t+r*s*d,g=n+a*s*d*d;i.strokeStyle="rgba(60,45,30,0.9)",i.lineWidth=Math.max(.6,2.4*(1-d)),i.beginPath(),i.moveTo(c,h),i.lineTo(f,g),i.stroke();let y=7;for(let p=0;p<y;p++){let m=o[Math.floor(e()*o.length)];i.strokeStyle=m,i.lineWidth=1.1;let x=(e()-.5)*2.6+(a>0?.6:0),M=4+e()*9*(1-d*.4),v=c+(f-c)*e(),A=h+(g-h)*e();i.beginPath(),i.moveTo(v,A),i.lineTo(v+Math.cos(x)*M*r,A+Math.sin(x)*M),i.stroke()}c=f,h=g}}function F0(i=3,e=!1){let s=qs(256,512),r=s.getContext("2d"),a=kl(i);r.fillStyle="#4a3624",r.fillRect(256/2-5,512*.1,10,512*.9);let o=e?["#16261c","#1f3324","#2a4030","#dfe8ee","#f2f6f8"]:["#0f2214","#152b19","#1b3420","#243f27","#2f4b2e","#121f12"],l=30;for(let h=0;h<l;h++){let u=h/l,d=512*(.92-u*.86),f=256*.48*Math.pow(1-u,.9)*(.75+a()*.35)+6;for(let g of[-1,1])H0(r,a,256/2,d+(a()-.5)*6,f,g,.25+a()*.2,o);a()<.6&&H0(r,a,256/2+(a()-.5)*10,d,f*.4,a()<.5?-1:1,.6,o)}r.strokeStyle=o[2],r.lineWidth=2,r.beginPath(),r.moveTo(256/2,512*.06),r.lineTo(256/2,512*.14),r.stroke();let c=new Ot(s);return c.colorSpace=It,c.anisotropy=4,c}function z0(i=5){let n=qs(512,512),s=n.getContext("2d"),r=kl(i);s.strokeStyle="#4a3828",s.lineCap="round";let a=(c,h,u,d,f,g)=>{let y=c+Math.cos(u)*d,p=h+Math.sin(u)*d;s.lineWidth=f,s.beginPath(),s.moveTo(c,h),s.lineTo(y,p),s.stroke(),g>0&&(a(y,p,u-.35-r()*.3,d*.72,f*.65,g-1),a(y,p,u+.35+r()*.3,d*.72,f*.65,g-1))};a(512/2,512,-Math.PI/2,512*.3,18,4);let o=[];for(let c=0;c<9;c++){let h=r()*Math.PI*2,u=Math.sqrt(r())*.6;o.push([512/2+Math.cos(h)*u*512*.32,512*.38+Math.sin(h)*u*512*.26,512*(.12+r()*.1)])}o.sort((c,h)=>h[1]-c[1]);for(let[c,h,u]of o)for(let d=0;d<1500;d++){let f=r()*Math.PI*2,g=Math.pow(r(),.6),y=c+Math.cos(f)*g*u*1.15,p=h+Math.sin(f)*g*u*.9,m=-Math.cos(f)*.4-Math.sin(f)*.6,x=.35+.65*Math.max(0,m)*g+(r()-.5)*.25,M=Math.max(.07,Math.min(.48,.1+x*.36));s.fillStyle=`hsl(${78+r()*30}, ${28+r()*22}%, ${M*100}%)`,s.beginPath(),s.ellipse(y,p,1.4+r()*2.4,.9+r()*1.4,r()*3,0,Math.PI*2),s.fill()}let l=new Ot(n);return l.colorSpace=It,l.anisotropy=4,l}function Gu(i,e,t=3,n=1){let s=[],r=[],a=[],o=[];for(let c=0;c<t;c++){let h=c/t*Math.PI,u=Math.cos(h),d=Math.sin(h),f=s.length/3,g=4;for(let y=0;y<=g;y++){let p=y/g,m=1+(n-1)*Math.pow(p,1.15);for(let x=0;x<=1;x++){let M=(x*2-1)*m,v=M*i/2*u,A=M*i/2*d,S=p*e;s.push(v,S,A),r.push(.5+M*.5,p);let R=new _(v,(p-.35)*i*.6,A).normalize();a.push(R.x,R.y,R.z)}}for(let y=0;y<g;y++){let p=f+y*2;o.push(p,p+1,p+2,p+1,p+3,p+2)}}let l=new Oe;return l.setAttribute("position",new Re(s,3)),l.setAttribute("uv",new Re(r,2)),l.setAttribute("normal",new Re(a,3)),l.setIndex(o),l}function Dl(i){let t=qs(128,128),n=t.getContext("2d"),s=n.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i==="core"?(s.addColorStop(0,"rgba(255,255,245,1)"),s.addColorStop(.15,"rgba(255,240,200,0.8)"),s.addColorStop(.5,"rgba(255,200,140,0.12)"),s.addColorStop(1,"rgba(255,180,120,0)")):i==="ring"?(s.addColorStop(0,"rgba(120,200,255,0)"),s.addColorStop(.7,"rgba(140,210,255,0.0)"),s.addColorStop(.85,"rgba(160,220,255,0.35)"),s.addColorStop(1,"rgba(160,220,255,0)")):(s.addColorStop(0,"rgba(255,230,190,0.35)"),s.addColorStop(.6,"rgba(255,200,160,0.15)"),s.addColorStop(1,"rgba(255,200,160,0)")),n.fillStyle=s,n.fillRect(0,0,128,128),new Ot(t)}function B0(i=1){let n=qs(512,256),s=n.getContext("2d");if(s.fillStyle="#808080",s.fillRect(0,0,512,256),i<=0){let a=qi(128,9,3,8);return s.globalAlpha=.25,s.drawImage(a,0,0,512,256),s.globalAlpha=1,n}let r=6+i*6;for(let a=-r;a<256+r;a+=r*.62){let o=Math.round(a/(r*.62))%2*r*.5;for(let l=512+r;l>512*.12;l-=r){let c=s.createRadialGradient(l-r*.15,a,0,l,a,r*.62);c.addColorStop(0,"#b8b8b8"),c.addColorStop(.75,"#8a8a8a"),c.addColorStop(1,"#505050"),s.fillStyle=c,s.beginPath(),s.arc(l+o,a,r*.62,Math.PI*.5,Math.PI*1.5,!0),s.fill()}}return n}var xs={uAquaTime:{value:0},uAquaStart:{value:4},uAquaColor:{value:new ee("#1f5f66")},uAquaSurf:{value:1}},Wu=`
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
}`,Xu=`
{
  vec3 wn = inverseTransformDirection(normal, viewMatrix);
  float up = clamp(wn.y * 0.6 + 0.5, 0.0, 1.0);
  float dd = max(uAquaSurf - vAquaW.y, 0.0);
  totalEmissiveRadiance += diffuseColor.rgb * aquaCaus(vAquaW) * 1.6 * up * exp(-dd * 0.3);
}`,qu=`
{
  float d = max(length(vAquaW - cameraPosition) - uAquaStart, 0.0);
  float dd = clamp((uAquaSurf - vAquaW.y) / 2.4, 0.0, 1.0);
  gl_FragColor.rgb *= mix(1.0, 0.72, dd);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uAquaColor * mix(1.0, 0.55, dd), (1.0 - exp(-d * 0.42)) * 0.6);
}`;function $u(i){for(let e in xs)i.uniforms[e]=xs[e]}function gn(i,e={}){return i.onBeforeCompile=t=>{$u(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
varying vec3 vAquaW;`+Wu.replace("uniform float uAquaTime;","uniform float uAquaTime;")).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>"+Xu+(e.glow?`
totalEmissiveRadiance += diffuseColor.rgb * ${e.glow.toFixed(2)} * (0.3 + 0.7 * clamp((vAquaW.y - uAquaSurf + 2.2) / 2.2, 0.0, 1.0));`:"")).replace("#include <dithering_fragment>","#include <dithering_fragment>"+qu)},i.customProgramCacheKey=()=>"aqua"+(e.sway?"s":"")+(e.glow||0),i}function OM(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function VM(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}var GM=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function WM(i){let e=i.shape,t=e.tf,n=e.h,s=e.w,r=u=>{let d=Math.min(Math.max(u,0),1);return Math.pow(Math.max(Math.sin(Math.PI*Math.pow(d,e.a)),0),e.b)*(1-e.ped)+e.ped*GM(0,.14,d)};return{prof:r,xOf:u=>.5-u*(1-t),tOf:u=>(.5-u)/(1-t),top:u=>n/2*r(u)*(1+Math.max(e.asym,0)),bot:u=>n/2*r(u)*(1-Math.abs(e.asym)),wid:u=>{let d=s/2*r(u);return e.flatHead&&(d*=1+.55*Math.pow(Math.max(0,1-u*2.2),1.5)),d},tf:t,H:n,W:s}}function XM(i,e){let s=[],r=[],a=[];for(let h=0;h<=40;h++){let u=Math.pow(h/40,1.25),d=e.xOf(u),f=e.top(u),g=e.bot(u),y=e.wid(u);for(let p=0;p<=20;p++){let m=p/20*Math.PI*2,x=Math.sin(m),M=Math.cos(m),v=x*(x>0?f:g),A=Math.sign(M)*Math.pow(Math.abs(M),.85)*y;s.push(d,v,A),r.push(u,i.shape.flat?.5+.5*M:.5+.5*x)}}let o=21;for(let h=0;h<40;h++)for(let u=0;u<20;u++){let d=h*o+u,f=d+o,g=f+1,y=d+1;a.push(d,f,y,f,g,y)}let l=new Oe;l.setAttribute("position",new Re(s,3)),l.setAttribute("uv",new Re(r,2)),l.setIndex(a),l.computeVertexNormals();let c=l.attributes.normal;for(let h=0;h<=40;h++){let u=h*o,d=h*o+20,f=c.getX(u)+c.getX(d),g=c.getY(u)+c.getY(d),y=c.getZ(u)+c.getZ(d),p=Math.hypot(f,g,y)||1;c.setXYZ(u,f/p,g/p,y/p),c.setXYZ(d,f/p,g/p,y/p)}return l}function qM(i){let e=new Os;e.moveTo(i[0][0],i[0][1]);for(let t=1;t<i.length;t++)e.lineTo(i[t][0],i[t][1]);return e.closePath(),new Zr(e,6)}function Yu(i,e,t){let[n,s,r,a,o]=e,l=i.H,c=r*Math.max(l,.12)*2.2*(t?1:.9),h=p=>t?i.top(p)*.88:-i.bot(p)*.88,u=t?1:-1,d=[],f=i.xOf(n),g=i.xOf(Math.min(s,.999));d.push([f,h(n)]),d.push([f-a-c*.25,h(n)+u*c]);let y=8;for(let p=1;p<=y;p++){let m=p/y,x=n+(s-n)*m,M=c*(1-m*(1-o))*(.92+.08*Math.sin(m*Math.PI));d.push([i.xOf(Math.min(x,.999))-a-c*.25*(1-m),h(Math.min(x,.999))+u*M])}d.push([g,h(Math.min(s,.999))]);for(let p=y-1;p>=1;p--){let m=n+(s-n)*(p/y);d.push([i.xOf(m),h(m)-u*.004])}return t||d.reverse(),qM(d)}function $M(i,e){let t=i.shape.tail;if(t==="none")return null;let n=e.xOf(1)+.012,s=Math.max(e.tf,.1),r=e.top(1)*.95+.004,a=e.bot(1)*.95+.004,o=Math.max(e.H,.14)*.46,l=new Os;return t==="fork"?(l.moveTo(n,r),l.quadraticCurveTo(n-s*.5,o*.55,-.5-.01,o),l.quadraticCurveTo(n-s*.65,o*.25,n-s*.5,0),l.quadraticCurveTo(n-s*.65,-o*.25,-.5-.01,-o),l.quadraticCurveTo(n-s*.5,-o*.55,n,-a)):t==="round"?(l.moveTo(n,r),l.quadraticCurveTo(n-s*.4,o*.8,n-s*.85,o*.8),l.quadraticCurveTo(-.5-s*.2,0,n-s*.85,-o*.8),l.quadraticCurveTo(n-s*.4,-o*.8,n,-a)):t==="hetero"&&(l.moveTo(n+.02,r),l.lineTo(-.5-.02,o*.85),l.quadraticCurveTo(n-s*.55,o*.1,n-s*.55,-o*.25),l.quadraticCurveTo(n-s*.45,-o*.75,n-s*.25,-o*.65),l.lineTo(n,-a)),l.closePath(),new Zr(l,8)}function Zu(i,e,t,n,s,r,a){let o=new Os,l=t;o.moveTo(0,0),o.quadraticCurveTo(-l*.45,l*.32,-l,l*.12),o.quadraticCurveTo(-l*.7,-l*.2,0,-l*.12),o.closePath();let c=new Zr(o,5),h=i.xOf(e),u=n>0?i.top(e)*n:i.bot(e)*n,d=i.wid(e)*.9*s,f=new He,g=new ft().setFromEuler(new Lt(Math.PI/2-a*s,r*s,0,"XYZ")),y=new He().makeRotationFromQuaternion(g);return f.makeTranslation(h,u,d).multiply(y),c.applyMatrix4(f),c}function YM(i,e){let t=OM(e),n=512,s=256,r=document.createElement("canvas");r.width=n,r.height=s;let a=r.getContext("2d"),o=i.colors,l=i.pattern,c=a.createLinearGradient(0,0,0,s);c.addColorStop(0,o.back),c.addColorStop(.28,o.back),c.addColorStop(.46,o.side),c.addColorStop(.62,o.side),c.addColorStop(.78,o.belly),c.addColorStop(1,o.belly),a.fillStyle=c,a.fillRect(0,0,n,s);let h=a.createLinearGradient(0,0,n,0);h.addColorStop(0,"rgba(0,0,0,0.18)"),h.addColorStop(.25,"rgba(0,0,0,0)"),h.addColorStop(.85,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,0.15)"),a.fillStyle=h,a.fillRect(0,0,n,s);let u=(p,m,x,M,v,A,S=0)=>{a.save(),a.globalAlpha=A,a.fillStyle=v,a.translate(p,m),a.rotate(S),a.beginPath();let R=9;for(let C=0;C<=R;C++){let w=C/R*Math.PI*2,b=.75+t()*.45,k=Math.cos(w)*x*b,B=Math.sin(w)*M*b;C===0?a.moveTo(k,B):a.quadraticCurveTo(Math.cos(w-.35)*x*1.1,Math.sin(w-.35)*M*1.1,k,B)}a.closePath(),a.fill(),a.restore()};if(l.tint){let p=a.createLinearGradient(0,s*.45,0,s*.8);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.5,l.tint),p.addColorStop(1,"rgba(0,0,0,0)"),a.globalAlpha=.45,a.fillStyle=p,a.fillRect(n*.15,s*.45,n*.8,s*.35),a.globalAlpha=1}switch(l.type){case"bars":{let p=l.count||7;for(let m=0;m<p;m++){let x=n*(.22+.7*(m+.5)/p);a.save(),a.globalAlpha=l.alpha,a.fillStyle=l.color,a.beginPath();let M=n*.55/p*(.6+t()*.3);l.wavy?(a.moveTo(x-M/2,s*.05),a.bezierCurveTo(x+M,s*.25,x-M,s*.45,x,s*.66),a.lineTo(x+M*.6,s*.66),a.bezierCurveTo(x,s*.45,x+M*1.6,s*.25,x+M/2,s*.05)):a.ellipse(x,s*.32,M/2,s*.34,0,0,Math.PI*2),a.fill(),a.restore()}break}case"stripe":{for(let p=n*.12;p<n*.98;p+=9)u(p,s*(.47+(t()-.5)*.04),10+t()*8,s*(.05+t()*.05),l.color,l.alpha*(.6+t()*.4));for(let p=0;p<25;p++)u(n*(.15+t()*.8),s*(.2+t()*.22),6,5,l.color,.25);break}case"spots":{if(l.band){let m=a.createLinearGradient(0,s*.36,0,s*.62);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(.5,l.band),m.addColorStop(1,"rgba(0,0,0,0)"),a.globalAlpha=.8,a.fillStyle=m,a.fillRect(n*.06,s*.36,n*.94,s*.26),a.globalAlpha=1}let p=220*(l.density||1);for(let m=0;m<p;m++){let x=s*Math.pow(t(),1.4)*.62,M=1.6+t()*2.6;a.globalAlpha=.85,a.fillStyle=l.color,a.beginPath(),a.arc(n*(.08+t()*.92),x,M,0,Math.PI*2),a.fill()}a.globalAlpha=1;break}case"parr":{for(let p=0;p<9;p++){let m=n*(.2+p*.085);u(m,s*.5,n*.022,s*.1,l.color,l.alpha)}for(let p=0;p<70;p++)a.globalAlpha=.7,a.fillStyle=l.spots,a.beginPath(),a.arc(n*(.15+t()*.8),s*(.08+t()*.3),1.5+t()*1.5,0,Math.PI*2),a.fill();a.globalAlpha=1;break}case"leopard":{for(let p=0;p<70;p++){let m=n*(.12+t()*.86),x=s*(.06+t()*.66),M=6+t()*12;u(m,x,M,M*(.7+t()*.5),l.color,l.alpha*(.5+t()*.5),t()*3)}a.globalAlpha=.7,a.strokeStyle=l.color,a.lineWidth=7,a.beginPath(),a.moveTo(0,s*.55),a.lineTo(n*.16,s*.32),a.stroke(),a.globalAlpha=1;break}case"mottle":{for(let p=0;p<90;p++)u(n*t(),s*(t()*.65),8+t()*20,6+t()*12,l.color,l.alpha*t());break}case"blotch":{for(let p=0;p<2;p++)for(let m=0;m<10;m++){let x=n*(.18+m*.08+t()*.02),M=s*(p?.62:.4);u(x,M,n*.028,s*(p?.07:.1),l.color,l.alpha,(t()-.5)*.8)}a.globalAlpha=.6,a.strokeStyle=l.color,a.lineWidth=5,a.beginPath(),a.moveTo(n*.02,s*.5),a.lineTo(n*.15,s*.48),a.stroke(),a.globalAlpha=1;break}case"mackerel":{a.save(),a.globalAlpha=l.alpha,a.strokeStyle=l.color,a.lineWidth=3;for(let p=0;p<26;p++){let m=n*(.15+p*.032);a.beginPath(),a.moveTo(m,0);for(let x=0;x<s*.4;x+=8)a.lineTo(m+Math.sin(x*.12+p)*7+x*.12,x);a.stroke()}a.restore();break}case"koi":{for(let p=0;p<6;p++)u(n*(.12+t()*.75),s*(.1+t()*.35),n*(.05+t()*.07),s*(.12+t()*.15),l.color,l.alpha,t()*2);u(n*.05,s*.2,n*.05,s*.2,l.color,.9);break}default:break}l.gillSpot&&u(n*.2,s*.42,n*.022,s*.08,l.gillSpot,.95);let d=l.scales!==void 0?l.scales:.8;if(d>0){let p=9*d+3;a.lineWidth=1;for(let m=0;m<s*.85;m+=p*.7){let x=Math.round(m/(p*.7))%2*p*.5;for(let M=n*.18+x;M<n;M+=p)a.strokeStyle="rgba(0,0,0,0.16)",a.beginPath(),a.arc(M,m,p*.55,Math.PI*.6,Math.PI*1.4),a.stroke(),a.strokeStyle="rgba(255,255,255,0.10)",a.beginPath(),a.arc(M-1.2,m,p*.55,Math.PI*.65,Math.PI*1.05),a.stroke()}}if(i.shape.tail!=="none"&&(a.strokeStyle="rgba(30,30,30,0.35)",a.lineWidth=1.5,a.beginPath(),a.moveTo(n*.2,s*.4),a.quadraticCurveTo(n*.5,s*.44,n,s*.5),a.stroke()),i.shape.tail!=="none"&&(a.strokeStyle="rgba(0,0,0,0.38)",a.lineWidth=3,a.beginPath(),a.ellipse(n*.04,s*.5,n*.13,s*.42,0,-Math.PI*.42,Math.PI*.42),a.stroke()),a.strokeStyle="rgba(20,10,10,0.75)",a.lineWidth=2.5,a.beginPath(),a.moveTo(0,s*.53),a.lineTo(n*(i.bigMouth?.11:.04),s*(i.bigMouth?.6:.56)),a.stroke(),i.scutes)for(let p=n*.12;p<n;p+=16)for(let m of[s*.06,s*.42,s*.86])a.fillStyle="rgba(230,230,215,0.55)",a.beginPath(),a.moveTo(p,m-5),a.lineTo(p+6,m),a.lineTo(p,m+5),a.lineTo(p-6,m),a.fill();let f=a.getImageData(0,0,n,s),g=f.data;for(let p=0;p<g.length;p+=4){let m=(t()-.5)*14;g[p]+=m,g[p+1]+=m,g[p+2]+=m}a.putImageData(f,0,0);let y=new Ot(r);return y.colorSpace=It,y.anisotropy=4,y}var Ul={value:new ee("#2e5a5c")};function Ju(i,e){i.onBeforeCompile=t=>{t.uniforms.uWaterTint=Ul,t.uniforms.uTintOn=e.uTintOn,$u(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;`).replace("#include <project_vertex>",`#include <project_vertex>
vAquaW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAquaW;
uniform vec3 uWaterTint;
uniform float uTintOn;`+Wu).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (uTintOn > 1.5)`+Xu).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if (uTintOn > 0.5 && uTintOn < 1.5 && vAquaW.y < -0.02) {
          float k = 1.0 - exp(-(-vAquaW.y) * 1.1);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uWaterTint * 0.7, k * 0.85);
        }
        if (uTintOn > 1.5)`+qu),t.uniforms.uTime=e.uTime,t.uniforms.uAmp=e.uAmp,t.uniforms.uFreq=e.uFreq,t.uniforms.uEel=e.uEel,t.uniforms.uBend=e.uBend,t.vertexShader=`uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uEel;
uniform float uBend;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
        float sw = clamp(0.5 - position.x, 0.0, 1.15);
        float ww = mix(sw * sw * 0.9 + 0.06 * sw, 0.12 + sw * 0.75, uEel);
        float kk = mix(5.2, 11.0, uEel);
        transformed.z += sin(uTime * uFreq - sw * kk) * uAmp * ww + uBend * sw * sw;
        transformed.x -= abs(uBend) * sw * sw * 0.15;`)},i.customProgramCacheKey=()=>"swim3"}var Ku=new Map;function ZM(i){if(Ku.has(i.id))return Ku.get(i.id);let e=WM(i),t=XM(i,e),n=[],s=$M(i,e);s&&n.push(s);for(let S of i.fins.dorsal||[])n.push(Yu(e,S,!0));for(let S of i.fins.anal||[])n.push(Yu(e,S,!1));if(i.fins.adipose&&n.push(Yu(e,[.8,.86,.05,.01,.4],!0)),!i.shape.flat)if(i.shape.tail!=="none"){let S=Math.max(e.H,.12)*.55;for(let R of[1,-1])n.push(Zu(e,i.shape.flatHead?.2:.24,S,-.45,R,.55,.35)),n.push(Zu(e,.5,S*.75,-.85,R,.35,.6))}else for(let S of[1,-1])n.push(Zu(e,.12,.035,0,S,.6,.2));let r=jt(n.map(S=>S.toNonIndexed?S.toNonIndexed():S),!1);r.computeVertexNormals();let a=i.shape.tail==="none"?.035:i.shape.snout?.16:.085,o=Math.min(Math.max(e.H*.12,.012),.032)*(i.shape.flatHead?.6:1),l=e.xOf(a),c=e.top(a)*(i.shape.flatHead?.55:.28),h=e.wid(a)*.82,u=[],d=[],f=i.shape.flat?[[l,e.top(a)*.35,1],[l-.035,-e.bot(a)*.05,1]]:[[l,c,1],[l,c,-1]];for(let[S,R,C]of f){let w=i.shape.flat?e.wid(a)*.6+o*.3:h,b=new xt(o,14,10);b.scale(1,1,.55),b.translate(S,R,w*C),u.push(b);let k=new xt(o*.58,12,8);k.scale(1,1,.5),k.translate(S,R,(w+o*.35)*C),d.push(k)}let g=jt(u),y=jt(d),p=null;if(i.barbels){let S=[],R=i.barbels.n,C=i.barbels.len;for(let w=0;w<R;w++){let b=w%2?1:-1,k=Math.floor(w/2),B,O,V,J;if(i.barbels.under){let ie=.44-k*.02;B=new _(ie,-e.bot(.05)*.8,b*.01),O=new _(ie-.005,B.y-C*.4,b*.012),V=new _(ie-.01,B.y-C*.8,b*.014),J=new _(ie-.012,B.y-C,b*.015)}else{let $=-e.bot(.02)*.3+k*.01;B=new _(.49,$,b*e.wid(.03)*.8),O=new _(.49+C*.15,$-C*.05,b*(e.wid(.03)+C*.3)),V=new _(.49-C*.25,$-C*.25,b*(e.wid(.03)+C*.6)),J=new _(.49-C*.7,$-C*.35-k*C*.1,b*(e.wid(.03)+C*.55))}let Z=new qa(B,O,V,J);S.push(new ei(Z,12,Math.max(.0025,C*.025),5,!1))}p=jt(S)}let m=null;if(i.scutes){let S=[];for(let R=.12;R<.95;R+=.045){let C=e.xOf(R),w=[[0,e.top(R)*.98,0,0],[e.wid(R)*.92,e.top(R)*.05,1,1],[-e.wid(R)*.92,e.top(R)*.05,-1,1]];for(let[b,k,B,O]of w){let V=new Wn(.008,.016,4);O&&V.rotateX(B*Math.PI/2),V.translate(C,k,b),S.push(V)}}m=jt(S)}let x=YM(i,VM(i.id)),M=i.pattern.scales!==void 0?i.pattern.scales:.8,v=$s(B0(M),2.2,!1),A={P:e,body:t,fins:r,eyes:g,pupils:y,barbels:p,scutes:m,skin:x,scaleNormal:v};return Ku.set(i.id,A),A}function Pi(i,e){let t=ZM(i),n={uTime:{value:Math.random()*10},uAmp:{value:.05},uFreq:{value:7},uEel:{value:i.swimEel||0},uBend:{value:0},uTintOn:{value:1}},s=new ti({map:t.skin,normalMap:t.scaleNormal,normalScale:new re(.55,.55),roughness:i.metallic?.32:.5,metalness:i.metallic?.5:.08,clearcoat:.85,clearcoatRoughness:.12,iridescence:i.metallic?.55:.12,iridescenceIOR:1.6,iridescenceThicknessRange:[180,520],sheen:.2,sheenColor:new ee(i.colors.belly),side:$e}),r=new ti({color:i.colors.fin,clearcoat:.5,clearcoatRoughness:.2,roughness:.45,metalness:0,transparent:!0,opacity:.82,side:$e,depthWrite:!0}),a=new ti({color:i.id==="koi"?"#f8e0a0":"#d8b84a",roughness:.15,metalness:.35,clearcoat:1,clearcoatRoughness:.02}),o=new ti({color:"#030303",roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:0});for(let g of[s,r,a,o])Ju(g,n);let l=new Ee,c=new Ee;l.add(c);let h=new U(t.body,s);if(h.castShadow=!0,c.add(h),c.add(new U(t.fins,r)),c.add(new U(t.eyes,a)),c.add(new U(t.pupils,o)),t.barbels){let g=new me({color:i.colors.fin,roughness:.7});Ju(g,n),c.add(new U(t.barbels,g))}if(t.scutes){let g=new me({color:"#cfcab6",roughness:.5});Ju(g,n),c.add(new U(t.scutes,g))}let u=e/100;l.scale.setScalar(u),l.userData={sp:i,lengthCm:e,uniforms:n};let d=i.shape.flat?-Math.PI/2:0,f=i.shape.flat?Math.PI:0;return c.rotation.x=d,{group:l,inner:c,uniforms:n,sp:i,lengthCm:e,lenM:u,restRotX:d,showRotX:f}}function xi(i){i.group.traverse(e=>{e.material&&e.material.dispose()})}var $i=new _(0,2.25,-6.6);function O0(i){return(i.spots||[{id:"pier",kind:"pier",name:"\uC794\uAD50",icon:"\u{1FAB5}"}]).map(e=>{if(e.kind==="pier")return{def:e,pos:$i.clone(),yaw:0,ground:$i.y-1.65};let t=e.ang,n=h=>new _(Mt.cx+Math.cos(t)*Mt.rx*h,0,Mt.cz+Math.sin(t)*Mt.rz*h),s,r=0;if(e.kind==="boat"||e.kind==="ice")s=n(e.e),r=e.kind==="ice"?.16:.25;else{let h=.55;for(;h<1.6&&en(n(h).x,n(h).z)<.2;)h+=.004;s=n(h);let u=new _(Math.cos(t)*Mt.rx,0,Math.sin(t)*Mt.rz).normalize();s.addScaledVector(u,e.kind==="rock"?.4:1.1),r=Math.max(en(s.x,s.z),.25)+(e.kind==="rock"?.75:0)}let a=Mt.cx-s.x,o=Mt.cz-s.z,l=Math.atan2(-a,-o)+(e.turn||0),c=e.kind==="boat"?1.05:1.65;return{def:e,pos:new _(s.x,r+c,s.z),yaw:l,ground:r,base:s}})}function JM(i){let e=new Be(1.5,2.1,1.6,11,3),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),a=t.getZ(n),o=Math.sin(s*2.3+a*1.7)*.18+Math.sin(a*3.1-s)*.12+Math.sin(r*4+s*2)*.08;t.setXYZ(n,s*(1+o),r>.7?.8+o*.12:r,a*(1+o*.8))}return e.computeVertexNormals(),new U(e,new me({color:i,roughness:.95,flatShading:!0}))}function KM(i){let s=M=>.68*Math.pow(Math.sin(Math.PI*Math.min(.98,Math.max(.02,M))),.55),r=M=>.42+.12*Math.cos(Math.PI*(M-.5)*2)*-.5,a=[],o=[],l=[];for(let M=0;M<=22;M++){let v=M/22,A=(v-.5)*3.4,S=.12*Math.pow(Math.abs(v-.5)*2,2);for(let R=0;R<=12;R++){let C=R/12,w=Math.PI*C,b=Math.cos(w)*s(v),k=-Math.sin(w)*r(v)*(.35+.65*Math.pow(Math.sin(w),.5))+S;a.push(b,k,A),o.push(C*2,v*4)}}for(let M=0;M<22;M++)for(let v=0;v<12;v++){let A=M*13+v,S=A+12+1;l.push(A,S,A+1,S,S+1,A+1)}let c=new Oe;c.setAttribute("position",new Re(a,3)),c.setAttribute("uv",new Re(o,2)),c.setIndex(l),c.computeVertexNormals();let h=new me({map:i,color:"#c49a72",roughness:.8,side:$e}),u=new me({color:"#2f5a6a",roughness:.6,side:$e}),d=new Ee,f=new U(c,u),g=new U(c,h);g.scale.set(.96,.96,.985),g.position.y=.01,d.add(f,g);let y=new ei(new mi(Array.from({length:13},(M,v)=>{let A=.03+v/12*.94;return new _(s(A),.12*Math.pow(Math.abs(A-.5)*2,2)+.01,(A-.5)*3.4)})),40,.035,6),p=new me({map:i,color:"#8a6040",roughness:.7}),m=new U(y,p),x=new U(y,p);x.scale.x=-1,d.add(m,x);for(let[M,v]of[[.85,1.1],[-.35,1.25],[-1.15,.85]]){let A=new U(new Ze(v,.05,.26),p);A.position.set(0,-.12,M),d.add(A)}for(let M of[-1,1]){let v=new Ee,A=new U(new Be(.025,.025,2.3,8),p);A.rotation.x=Math.PI/2;let S=new U(new Ze(.16,.02,.55),p);S.position.z=-1.35,v.add(A,S),v.position.set(M*.5,.06,.15),v.rotation.y=M*.08,d.add(v)}return d.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),d}function QM(){let i=new Be(2.4,2.6,.5,9,1),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getZ(n),a=1+Math.sin(Math.atan2(r,s)*3+1)*.15;e.setX(n,s*a),e.setZ(n,r*a*.85)}i.computeVertexNormals();let t=new U(i,new me({color:"#e4f2fa",roughness:.3,metalness:.02,flatShading:!0}));return t.receiveShadow=!0,t}function V0(i,e,t){let n=i.loc.palette.rock;for(let s of e){let r=s.def.kind;if(r==="rock"){let a=JM(n);a.position.set(s.base.x,s.ground-.8,s.base.z),a.rotation.y=s.yaw,a.castShadow=!0,a.receiveShadow=!0,i.scene.add(a)}else if(r==="boat"){let a=KM(t);a.position.copy(s.base),a.rotation.order="YXZ",a.rotation.y=s.yaw,i.scene.add(a),s.prop=a;let o=new _(-Math.sin(s.yaw),0,-Math.cos(s.yaw));s.boatCenter=s.base.clone().addScaledVector(o,1.05),a.position.copy(s.boatCenter),s.pos.x=s.base.x,s.pos.z=s.base.z}else if(r==="ice"){let a=QM();a.position.set(s.base.x,-.09,s.base.z),a.rotation.y=s.yaw,i.scene.add(a),s.prop=a}}i.animated.push((s,r)=>{for(let a of e){if(!a.prop)continue;let o=a.def.kind==="boat"?a.boatCenter:a.base,l=Qu(i,a,r);a.prop.position.y=(a.def.kind==="boat"?.02:-.09)+l.y,a.def.kind==="boat"&&(a.prop.rotation.x=l.pitch,a.prop.rotation.z=l.roll),a.prop.position.x=o.x,a.prop.position.z=o.z}})}function Qu(i,e,t){if(e.def.kind!=="boat"&&e.def.kind!=="ice")return{y:0,roll:0,pitch:0};let n=e.def.kind==="boat"?e.boatCenter:e.base,s=i.calm,r=Ys(n.x,n.z,t,s),a=e.def.kind==="boat"?1:.25;return{y:r*a,roll:(Ys(n.x+.6,n.z,t,s)-Ys(n.x-.6,n.z,t,s))*.9*a+Math.sin(t*.9)*.012*a,pitch:(Ys(n.x,n.z-1.2,t,s)-Ys(n.x,n.z+1.2,t,s))*.4*a}}var io={high:{shadows:!0,shadowSize:2048,refl:.5,trees:1,flare:!0,pixelRatio:1.6},medium:{shadows:!0,shadowSize:1024,refl:.33,trees:.7,flare:!0,pixelRatio:1.25},low:{shadows:!1,shadowSize:512,refl:0,trees:.45,flare:!1,pixelRatio:1}},G0={};function Hl(i,e){return G0[i]||(G0[i]=e())}function Nl(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function jM(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Nl(t,n),c=Nl(t+1,n),h=Nl(t,n+1),u=Nl(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}function ea(i,e,t=4){let n=0,s=.5,r=1;for(let a=0;a<t;a++)n+=s*jM(i*r,e*r),r*=2.03,s*=.5;return n}var Mt={cx:0,cz:-52,rx:72,rz:52,depth:6.8,shoreRise:16,mtn:70,mtnStart:.45,noise:.16,cliff:!1};function eb(i){Object.assign(Mt,{cliff:!1},i)}var Ne=new _(0,2.25,-6.6);function ed(i,e){let t=(i-Mt.cx)/Mt.rx,n=(e-Mt.cz)/Mt.rz;return Math.sqrt(t*t+n*n)+(ea(i*.025+3,e*.025+7,3)-.5)*Mt.noise}function en(i,e){let t=ed(i,e);if(t<1){let l=1-t*t;return-.35-Mt.depth*Math.pow(l,.65)+(ea(i*.08,e*.08,2)-.5)*.6}let n=t-1,s=-.35+Math.min(n*Mt.shoreRise,2.6)+ea(i*.02,e*.02,4)*5*Math.min(n*3,1),r=Math.max(n-Mt.mtnStart,0),a=1-Math.exp(-Math.pow(r,1.6)*.9);if(s+=a*Mt.mtn*1.35*(.3+ea(i*.008+11,e*.008+5,5))*(.85+.3*ea(i*.03+3,e*.03-7,3)),Mt.cliff){let l=Mt.cz-Mt.rz;s+=20*bs(l+1,l-6,e)*(1-bs(6,22,Math.abs(i)))}let o=Math.max(0,1-Math.abs(i)/4)*bs(-2,6,e)*(1-bs(14,26,e));return s=s*(1-o)+.5*o,s}function bs(i,e,t){let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)}var Y0=[{d:[.96,.28],a:.055,k:.42,w:1.05},{d:[-.37,.93],a:.04,k:.73,w:1.45},{d:[.71,-.71],a:.022,k:1.37,w:2.1},{d:[.2,.98],a:.012,k:2.6,w:3.1}];function Ys(i,e,t,n=1){let s=0;for(let r of Y0)s+=r.a*Math.sin(r.k*(r.d[0]*i+r.d[1]*e)+r.w*t);return s*n}var W0=(()=>{let i=`float waveH(vec2 p, float t){ float h = 0.0;
`,e=`vec2 waveG(vec2 p, float t){ vec2 g = vec2(0.0);
`;for(let t of Y0){let n=`vec2(${t.d[0].toFixed(3)}, ${t.d[1].toFixed(3)})`;i+=`  h += ${t.a.toFixed(4)} * sin(${t.k.toFixed(3)} * dot(${n}, p) + ${t.w.toFixed(3)} * t);
`,e+=`  g += ${(t.a*t.k).toFixed(5)} * ${n} * cos(${t.k.toFixed(3)} * dot(${n}, p) + ${t.w.toFixed(3)} * t);
`}return i+`  return h * uCalm; }
`+e+`  return g * uCalm; }
`})(),ju=[{h:0,top:"#060b1e",hor:"#18223e",sun:"#7d8cc0",si:.32,amb:.32,fog:"#141a30",deep:"#03080f",shal:"#0a1a24"},{h:4.3,top:"#0e1636",hor:"#2c3456",sun:"#8a90b8",si:.3,amb:.34,fog:"#262c44",deep:"#050c16",shal:"#0e2028"},{h:5.5,top:"#2d3f72",hor:"#f0a070",sun:"#ff9858",si:.75,amb:.5,fog:"#a89098",deep:"#0b2232",shal:"#1d4048"},{h:7,top:"#4d8ad6",hor:"#f3d2a8",sun:"#ffd9a8",si:1.9,amb:.85,fog:"#c4d0dc",deep:"#0c3346",shal:"#2c6468"},{h:12,top:"#2f74d8",hor:"#b9d9f2",sun:"#fff7ea",si:2.8,amb:1.05,fog:"#b6cee4",deep:"#0b3a52",shal:"#2f7a7e"},{h:16.5,top:"#3f74c6",hor:"#f2cf98",sun:"#ffc678",si:2.1,amb:.85,fog:"#d4c6ac",deep:"#0c3448",shal:"#2e6868"},{h:18.6,top:"#383c80",hor:"#f47a48",sun:"#ff6a2c",si:1,amb:.55,fog:"#a8766e",deep:"#122634",shal:"#3a4a4c"},{h:20,top:"#151c44",hor:"#4a3a5a",sun:"#8a86b8",si:.4,amb:.36,fog:"#2c2c46",deep:"#060e18",shal:"#121e28"},{h:24,top:"#060b1e",hor:"#18223e",sun:"#7d8cc0",si:.32,amb:.32,fog:"#141a30",deep:"#03080f",shal:"#0a1a24"}],X0=new ee,q0=new ee;function Ms(i,e,t){for(let n=0;n<ju.length-1;n++){let s=ju[n],r=ju[n+1];if(i>=s.h&&i<=r.h){let a=(i-s.h)/(r.h-s.h);return typeof s[e]=="number"?s[e]+(r[e]-s[e])*a:(X0.set(s[e]),q0.set(r[e]),t.copy(X0).lerp(q0,a))}}return t}function Fl(i=64){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,i,i),new Ot(e)}function $0(){let i=document.createElement("canvas");i.width=128,i.height=512;let e=i.getContext("2d");e.fillStyle="#8a6a48",e.fillRect(0,0,128,512);for(let n=0;n<70;n++){let s=Math.random()*128;e.strokeStyle=`rgba(${60+Math.random()*40},${40+Math.random()*25},${20+Math.random()*20},${.2+Math.random()*.35})`,e.lineWidth=1+Math.random()*2.5,e.beginPath(),e.moveTo(s,0),e.bezierCurveTo(s+(Math.random()-.5)*12,170,s+(Math.random()-.5)*12,340,s+(Math.random()-.5)*8,512),e.stroke()}for(let n=0;n<4;n++){let s=Math.random()*128,r=Math.random()*512;e.fillStyle="rgba(50,30,15,0.5)",e.beginPath(),e.ellipse(s,r,5,9,0,0,Math.PI*2),e.fill()}let t=new Ot(i);return t.colorSpace=It,t.wrapS=t.wrapT=fi,t}var so=class{constructor(e,t,n,s="high"){this.loc=t,this.renderer=n,this.Q=io[s]||io.high;let r=this.Q.trees;if(eb(t.basin),this.spots=O0(t),this.colGrid=new Map,this.root=new Ee,e.add(this.root),this.scene=this.root,this.realScene=e,this.animated=[],this.quality=r,this.time=0,this.hour=6.5,this.calm=t.calm,this.night=0,this.sunDir=new _(0,1,0),this.tmpColor=new ee,this.fogColor=new ee,this.skyTop=new ee,this.skyHor=new ee,this.sunColor=new ee,e.fog=new qr(11980516,t.fog[0],t.fog[1]),this.hemi=new yi(12572927,4866096,1),this.root.add(this.hemi),this.sun=new ni(16777215,2.5),this.root.add(this.sun),this.root.add(this.sun.target),this.sun.target.position.set(0,0,-24),this.Q.shadows){let o=this.sun.shadow;this.sun.castShadow=!0,o.mapSize.set(this.Q.shadowSize,this.Q.shadowSize),o.camera.left=-42,o.camera.right=42,o.camera.top=42,o.camera.bottom=-42,o.camera.near=1,o.camera.far=320,o.bias=-8e-4,o.normalBias=.09,o.radius=3}this.buildSky(),this.buildTerrain(),this.buildWater(),this.buildTrees(),t.reeds?this.buildReeds():this.reedUniforms={uTime:{value:0}},t.lilies&&this.buildLilies(),this.buildPier(),V0(this,this.spots,$0()),this.buildClouds(),this.Q.flare&&this.buildFlare();let a=t.extras;if(a.includes("rocks")&&this.buildRocks(),a.includes("waterfall")&&this.buildWaterfall(),a.includes("tetrapods")&&this.buildTetrapods(),a.includes("lighthouse")&&this.buildLighthouse(),a.includes("birds")&&this.buildBirds(),a.includes("ice")&&this.buildIce(),a.includes("snow")&&this.buildSnow(),this.Q.shadows){let o=new Set([this.water,this.terrain,this.sky,this.physSky]);this.root.traverse(l=>{if(!l.isMesh||o.has(l)||l.isInstancedMesh)return;let c=Array.isArray(l.material)?l.material[0]:l.material;!c||c.transparent||c.isShaderMaterial||c.isMeshBasicMaterial||(l.castShadow=!0,l.receiveShadow=!0)})}this.setHour(this.hour)}nearSpot(e,t,n){for(let s of this.spots){if(s.def.kind==="pier")continue;let r=s.base;if((e-r.x)**2+(t-r.z)**2<n*n)return!0}return!1}followShadow(e,t){if(!this.Q.shadows||!this.lightDir)return;let n=Math.round(e/8)*8,s=Math.round(t/8)*8,r=this.sun.target.position;r.x===n&&r.z===s||(r.set(n,0,s),this.sun.position.copy(r).addScaledVector(this.lightDir,160))}addCollider(e,t,n){let s=Math.floor(e/8)*4096+Math.floor(t/8),r=this.colGrid.get(s);r||this.colGrid.set(s,r=[]),r.push({x:e,z:t,r:n})}resolveCollision(e,t,n=.3){let s=!1;for(let r=0;r<3;r++){let a=!1,o=Math.floor(e/8),l=Math.floor(t/8);for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=this.colGrid.get((o+c)*4096+l+h);if(u)for(let d of u){let f=e-d.x,g=t-d.z,y=d.r+n,p=f*f+g*g;if(p>=y*y)continue;let m=Math.sqrt(p)||1e-4;e=d.x+f/m*y,t=d.z+g/m*y,s=a=!0}}if(!a)break}return[e,t,s]}spotById(e){return this.spots.find(t=>t.def.id===e)||this.spots[0]}spotBob(e){return Qu(this,e,this.time)}dispose(){this.realScene.remove(this.root),this.realScene.environment=null,this.realScene.background=null,this.cubeRT&&this.cubeRT.dispose(),this.envRT&&this.envRT.dispose(),this.pmrem&&this.pmrem.dispose(),this.reflRT&&this.reflRT.dispose(),this.depthTex&&this.depthTex.dispose(),this.root.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){let t=Array.isArray(e.material)?e.material:[e.material];for(let n of t)n.dispose()}})}buildSky(){let e=to.SkyShader;this.skyGain={value:1},this.physSkyMat=new Ht({name:"PhysSky",uniforms:{...Xs.clone(e.uniforms),uGain:this.skyGain},vertexShader:e.vertexShader,fragmentShader:e.fragmentShader.replace("uniform vec3 up;",`uniform vec3 up;
uniform float uGain;`).replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * uGain, 1.0 );"),side:Zt,depthWrite:!1});let t={lake:2.1,valley:4,sea:2,glacier:1.6}[this.loc.id]||2.5,n=this.physSkyMat.uniforms;n.turbidity.value=t,n.rayleigh.value=this.loc.id==="glacier"?1.4:1.1,n.mieCoefficient.value=.004,n.mieDirectionalG.value=.82;let s=new Ze(1,1,1);this.physSky=new U(s,this.physSkyMat),this.physSky.scale.setScalar(1e3),this.physSky.renderOrder=-11,this.physSky.frustumCulled=!1;let r=new xt(450,32,16);this.skyUniforms={uTop:{value:new ee},uHor:{value:new ee},uSunDir:{value:new _(0,1,0)},uSunColor:{value:new ee},uMoonDir:{value:new _(0,1,0)},uNight:{value:0}},this.nightMat=new Ht({uniforms:this.skyUniforms,side:Zt,depthWrite:!1,transparent:!0,fog:!1,vertexShader:`varying vec3 vDir;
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
        }`}),this.sky=new U(r,this.nightMat),this.sky.renderOrder=-10;let a=1500,o=new Float32Array(a*3);for(let u=0;u<a;u++){let d=Math.random(),f=Math.random()*.95+.05,g=d*Math.PI*2,y=Math.acos(f);o[u*3]=Math.sin(y)*Math.cos(g)*420,o[u*3+1]=Math.cos(y)*420,o[u*3+2]=Math.sin(y)*Math.sin(g)*420}let l=new Oe;l.setAttribute("position",new rt(o,3)),this.starMat=new Qn({color:16777215,size:1.5,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.stars=new Gn(l,this.starMat),this.stars.renderOrder=-9,this.root.add(this.stars),this.envScene=new Ln;let c=new U(s,this.physSkyMat);c.scale.setScalar(1e3),this.envScene.add(c);let h=new U(r,this.nightMat);this.envScene.add(h),this.pmrem=new gs(this.renderer),this.envHour=-99}updateEnv(){if(Math.abs(this.hour-this.envHour)<.2&&this.envRT)return;this.envHour=this.hour,this.cubeRT||(this.cubeRT=new za(this.Q.refl>0?256:128,{type:Ai}),this.cubeCam=new Fa(1,2e3,this.cubeRT)),this.cubeCam.update(this.renderer,this.envScene),this.realScene.background=this.cubeRT.texture;let e=this.envRT;this.envRT=this.pmrem.fromCubemap(this.cubeRT.texture),this.realScene.environment=this.envRT.texture,e&&e.dispose()}buildFlare(){let e=Dl("core"),t=Dl("ring"),n=Dl("ghost");this.flare=new no,this.flare.addElement(new Ci(e,420,0,new ee(1,.95,.85))),this.flare.addElement(new Ci(n,70,.45,new ee(.7,.85,1))),this.flare.addElement(new Ci(t,120,.65,new ee(.8,.9,1))),this.flare.addElement(new Ci(n,50,.85,new ee(1,.8,.6))),this.flare.addElement(new Ci(t,200,1.05,new ee(.6,.8,1))),this.root.add(this.flare)}prerender(e,t,n){if(this.updateEnv(),this.flare&&(this.flare.position.copy(t.position).addScaledVector(this.sunDir,900),this.flare.visible=this.sunDir.y>.03&&this.night<.5),!this.reflRT)return;let s=e.getDrawingBufferSize(this._sz||(this._sz=new re)),r=Math.max(64,Math.floor(s.x*this.Q.refl)),a=Math.max(64,Math.floor(s.y*this.Q.refl));(this.reflRT.width!==r||this.reflRT.height!==a)&&this.reflRT.setSize(r,a);let o=this.mirrorCam,l=new _(0,1,0),c=new _().setFromMatrixPosition(t.matrixWorld);if(c.y<=.05)return;let h=new He().extractRotation(t.matrixWorld),u=new _(0,0,-1).applyMatrix4(h).add(c);o.position.set(c.x,-c.y,c.z),o.up.set(0,1,0).applyMatrix4(h).reflect(l),o.lookAt(u.x,-u.y,u.z),o.far=t.far,o.updateMatrixWorld(),o.projectionMatrix.copy(t.projectionMatrix);let d=this.waterUniforms.uTexMat.value;d.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d.multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let f=new En().setFromNormalAndCoplanarPoint(l,new _(0,.02,0));f.applyMatrix4(o.matrixWorldInverse);let g=new lt(f.normal.x,f.normal.y,f.normal.z,f.constant),y=o.projectionMatrix.elements,p=new lt((Math.sign(g.x)+y[8])/y[0],(Math.sign(g.y)+y[9])/y[5],-1,(1+y[10])/y[14]);g.multiplyScalar(2/g.dot(p)),y[2]=g.x,y[6]=g.y,y[10]=g.z+1,y[14]=g.w;let m=[this.water,this.flare,this.stars].filter(Boolean),x=m.map(v=>v.visible);m.forEach(v=>{v.visible=!1});let M=e.getRenderTarget();e.setRenderTarget(this.reflRT),e.clear(),n&&n(!0),e.render(this.realScene,o),n&&n(!1),e.setRenderTarget(M),m.forEach((v,A)=>{v.visible=x[A]})}buildTerrain(){let e=this.quality>.7?230:170,t=new qt(760,760,e,e);t.rotateX(-Math.PI/2),t.translate(0,0,-60);let n=t.attributes.position,s=new Float32Array(n.count*3),r=new ee,a=this.loc.palette,o=new ee(a.mud),l=new ee(a.sand),c=new ee(a.grass),h=new ee(a.grass2),u=new ee(a.rock),d=new ee(a.snow),f=new ee(a.deep),g=a.snowLine;for(let x=0;x<n.count;x++){let M=n.getX(x),v=n.getZ(x),A=en(M,v);n.setY(x,A);let S=ea(M*.05,v*.05,3);A<-2.5?r.copy(f):A<-.15?r.copy(f).lerp(o,(A+2.5)/2.35):A<.55?r.copy(l).lerp(o,.25*S):A<Math.min(16,g)?r.copy(c).lerp(h,S*.9):A<g?r.copy(c).lerp(u,Math.min(1,(A-16)/12)):r.copy(g<16?c:u).lerp(d,Math.min(1,(A-g)/10));let R=.85+S*.3;s[x*3]=r.r*R,s[x*3+1]=r.g*R,s[x*3+2]=r.b*R}t.setAttribute("color",new rt(s,3));let y=t.attributes.uv;for(let x=0;x<n.count;x++)y.setXY(x,n.getX(x)/6,n.getZ(x)/6);t.computeVertexNormals();let p=Hl("ground",()=>N0(11)),m=this.Q.refl<.5?new vs({vertexColors:!0,map:p.map,normalMap:this.Q.refl>0?p.normal:null,normalScale:new re(.9,.9)}):new me({vertexColors:!0,map:p.map,normalMap:p.normal,normalScale:new re(.9,.9),roughness:.93,metalness:0});this.causticU={uTime:{value:0},uSunI:{value:1}},this.Q.refl>0&&(m.onBeforeCompile=x=>{x.uniforms.uTime=this.causticU.uTime,x.uniforms.uSunI=this.causticU.uSunI,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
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
          }`)}),this.terrain=new U(t,m),this.terrain.receiveShadow=!0,this.scene.add(this.terrain)}buildWater(){let e=this.loc.waterSize||520,t=new qt(e,e,160,160);t.rotateX(-Math.PI/2),t.translate(0,0,-e/2+200);let n=256,s=300,r=0,a=-130,o=new Uint8Array(n*n*4);for(let c=0;c<n;c++)for(let h=0;h<n;h++){let u=r+(h/(n-1)-.5)*s,d=a+(c/(n-1)-.5)*s,f=Math.min(12,Math.max(0,-en(u,d)))/12,g=(c*n+h)*4;o[g]=Math.round(f*255),o[g+3]=255}this.depthTex=new Va(o,n,n,On),this.depthTex.magFilter=Bn,this.depthTex.minFilter=Bn,this.depthTex.needsUpdate=!0,this.Q.refl>0&&(this.reflRT=new Vn(256,256,{type:Ai}),this.mirrorCam=new Ut),this.waterUniforms={uTime:{value:0},uCalm:{value:1},uSunDir:{value:new _(0,1,0)},uSunColor:{value:new ee},uTop:{value:new ee},uHor:{value:new ee},uDeep:{value:new ee},uShallow:{value:new ee},uFogColor:{value:new ee},uFogNear:{value:this.loc.fog[0]},uFogFar:{value:this.loc.fog[1]},uSpec:{value:1},uDay:{value:1},uDepthTex:{value:this.depthTex},uDepthRect:{value:new lt(r-s/2,a-s/2,s,s)},tReflect:{value:this.reflRT?this.reflRT.texture:null},uUseRefl:{value:this.reflRT?1:0},uTexMat:{value:new He}};let l=new Ht({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime; uniform float uCalm; uniform mat4 uTexMat;
        varying vec3 vWorld; varying vec4 vMirror;
        ${W0}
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
        ${W0}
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
        }`});this.water=new U(t,l),this.water.renderOrder=5,this.scene.add(this.water)}buildTrees(){let e=this.loc.trees,t=Math.round(e.count*this.quality),n=Hl(e.snowy?"pineSnow":"pine",()=>F0(3,e.snowy)),s=Hl("leaf",()=>z0(5)),r=this.Q.refl===0,a=v=>this.Q.refl<.5?new vs({map:v,alphaTest:.45,side:$e}):new me({map:v,alphaTest:.45,side:$e,roughness:.85,metalness:0}),o=a(n),l=a(s);for(let v of[o,l])v.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_begin>",`float faceDirection = gl_FrontFacing ? 1.0 : -1.0;
vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},v.customProgramCacheKey=()=>"treeNoFlip";o.shadowSide=l.shadowSide=$e;let c=r?2:3,h=new mn(Gu(6,11,c,.12),o,t),u=new mn(Gu(9,9,c,.72),l,t),d=0,f=0,g=new He,y=new ft,p=new _,m=new _,x=new ee,M=0;for(;d+f<t&&M<t*20;){M++;let v=Math.random()*Math.PI*2,A=14+Math.pow(Math.random(),.8)*280,S=$i.x+Math.cos(v)*A*1.2,R=$i.z-50+Math.sin(v)*A,C=en(S,R);if(C<.9||C>34||Math.abs(S)<7&&R>-8&&R<30||Math.hypot(S-$i.x,R-$i.z)<14||this.nearSpot(S,R,7))continue;let w=.7+Math.random()*.9;if(y.setFromAxisAngle(m.set(0,1,0),Math.random()*6.28),p.set(w,w*(.85+Math.random()*.4),w),g.compose(m.set(S,C-.3,R),y,p),this.addCollider(S,R,.28+w*.22),Math.random()<e.pine){h.setMatrixAt(d,g);let b=.75+Math.random()*.3;x.setRGB(b*(.9+Math.random()*.1),b,b*(.88+Math.random()*.12)),h.setColorAt(d++,x)}else{u.setMatrixAt(f,g);let b=.8+Math.random()*.25;x.setRGB(b*(.85+Math.random()*.2),b,b*.85),Math.random()<e.autumn&&x.setRGB(2.1,1+Math.random()*.35,.3),u.setColorAt(f++,x)}}h.count=d,u.count=f;for(let v of[h,u])v.frustumCulled=!1,v.castShadow=!0,v.receiveShadow=!0,this.scene.add(v)}buildReeds(){let e=new Oe,t=[],n=4;for(let m=0;m<n;m++){let x=m/n,M=(m+1)/n,v=.035*(1-x),A=.035*(1-M),S=x*x*.25,R=M*M*.25;t.push(-v,x,S,v,x,S,-A,M,R,v,x,S,A,M,R,-A,M,R)}e.setAttribute("position",new Re(t,3)),e.computeVertexNormals();let s=Math.round(2600*this.quality);this.reedUniforms={uTime:{value:0}};let r=new vs({color:"#ffffff",side:$e});r.onBeforeCompile=m=>{m.uniforms.uTime=this.reedUniforms.uTime,m.vertexShader=`uniform float uTime;
`+m.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         vec4 wpos = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
         float sway = sin(uTime * 1.6 + wpos.x * 0.4 + wpos.z * 0.3) * 0.12 * position.y * position.y;
         transformed.x += sway; transformed.z += sway * 0.5;`)};let a=new mn(e,r,s),o=new He,l=new ft,c=new _,h=new _,u=new ee,d=0,f=0,g=0,y=0,p=0;for(;d<s&&f<s*40;){if(f++,p<=0){let A=Math.random()*Math.PI*2;g=Mt.cx+Math.cos(A)*Mt.rx*(.93+Math.random()*.1),y=Mt.cz+Math.sin(A)*Mt.rz*(.93+Math.random()*.1),p=30+Math.random()*60}let m=g+(Math.random()-.5)*7,x=y+(Math.random()-.5)*7;p--;let M=en(m,x);if(M<-.9||M>.5||Math.abs(m)<6&&x>-12&&x<8||this.nearSpot(m,x,3.2))continue;let v=1.2+Math.random()*1.3;l.setFromAxisAngle(h.set(0,1,0),Math.random()*6.28),c.set(1,v,1),o.compose(h.set(m,M,x),l,c),a.setMatrixAt(d,o),u.setHSL(.17+Math.random()*.08,.45,.28+Math.random()*.15),a.setColorAt(d,u),d++}a.count=d,a.frustumCulled=!1,this.scene.add(a)}buildLilies(){let e=new Ti(.45,14,.35,Math.PI*2-.35);e.rotateX(-Math.PI/2);let t=140,n=new mn(e,new vs({color:"#ffffff",side:$e}),t),s=jt([new Wn(.12,.14,8,1,!0).rotateX(Math.PI).translate(0,.08,0),new xt(.04,6,4).translate(0,.06,0)]),r=new mn(s,new vs({color:"#ffffff",side:$e}),40),a=new He,o=new ft,l=new _,c=new _,h=new ee,u=0,d=0,f=0;for(;u<t&&f<5e3;){f++;let g=Math.random()*Math.PI*2,y=.72+Math.random()*.24,p=Mt.cx+Math.cos(g)*Mt.rx*y,m=Mt.cz+Math.sin(g)*Mt.rz*y,x=en(p,m);if(!(x>-.5||x<-2.5)&&!(Math.abs(p)<5&&m>-16)&&!this.nearSpot(p,m,4))for(let M=0;M<4&&u<t;M++){let v=p+(Math.random()-.5)*3,A=m+(Math.random()-.5)*3,S=.6+Math.random()*.8;o.setFromAxisAngle(c.set(0,1,0),Math.random()*6.28),a.compose(c.set(v,.03,A),o,l.set(S,1,S)),n.setMatrixAt(u,a),h.setHSL(.28+Math.random()*.05,.55,.22+Math.random()*.1),n.setColorAt(u++,h),d<40&&Math.random()<.25&&(a.compose(c.set(v+.1,.03,A),o,l.set(1,1,1)),r.setMatrixAt(d,a),h.set(Math.random()<.5?"#f7c6d6":"#fbfbf4"),r.setColorAt(d++,h))}}n.count=u,r.count=d,this.lilies=n,this.scene.add(n,r)}buildPier(){let e=$0(),t=new Ee,n=.62,s=[];for(let y=6;y>-8.2;y-=.32){let p=new Ze(2.6+(Math.random()-.5)*.06,.07,.28);p.translate((Math.random()-.5)*.04,n+(Math.random()-.5)*.015,y),p.rotateY((Math.random()-.5)*.008),s.push(p)}let r=jt(s),a=this.loc.pier;if(a==="concrete"){this.buildBreakwater();return}let o=new me({map:e,color:a==="snowwood"?"#e4e8ec":"#b89270",roughness:.9});t.add(new U(r,o));let l=[];for(let y=6;y>=-8.2;y-=3.5)for(let p of[-1.25,1.25]){let m=new Be(.11,.12,4.2,8);m.translate(p,n-2.15,y),l.push(m)}let c=[];for(let y of[-1.15,1.15]){let p=new Ze(.12,.16,14.4);p.translate(y,n-.1,-1.1),c.push(p)}let h=new me({map:e,color:"#6e563e",roughness:.95});t.add(new U(jt(l),h)),t.add(new U(jt(c),h));let u=new U(new Ze(.5,.26,.3),new me({color:"#2f6e3a",roughness:.5}));u.position.set(-.8,n+.16,-6.2),u.rotation.y=.3,t.add(u);let d=new U(new Be(.18,.15,.32,16,1,!0),new me({color:"#c0c4c8",roughness:.35,metalness:.6,side:$e}));d.position.set(.85,n+.19,-5.6),t.add(d);let f=new U(new Be(.04,.05,1.6,6),h);f.position.set(-1.25,n+.8+.45,-4.5),t.add(f),this.lanternMat=new me({color:"#ffd28a",emissive:"#ffb050",emissiveIntensity:0});let g=new U(new xt(.1,12,8),this.lanternMat);g.position.set(-1.25,n+2.1,-4.5),t.add(g),this.lantern=new vi("#ffb862",0,14,1.6),this.lantern.position.copy(g.position),t.add(this.lantern),this.scene.add(t)}buildRocks(){let e=new _l(1,0),t=260,n=new mn(e,new me({color:"#ffffff",roughness:.95,flatShading:!0}),t),s=new He,r=new ft,a=new _,o=new _,l=new ee,c=0,h=0,u=new ee(this.loc.palette.rock);for(;c<t&&h<2e4;){h++;let d=$i.x+(Math.random()-.5)*260,f=$i.z-Math.random()*230+20,g=en(d,f);if(g<-1.6||g>9||this.nearSpot(d,f,9)||Math.abs(d)<6&&f>-14&&f<12)continue;let y=.5+Math.pow(Math.random(),2)*3.2;r.setFromEuler(new Lt(Math.random()*3,Math.random()*3,Math.random()*3));let p=y*(.6+Math.random()*.5);s.compose(o.set(d,g+y*.2,f),r,a.set(y,p,y)),n.setMatrixAt(c,s),y*.2+p*.8>.45&&this.addCollider(d,f,y*1.02),l.copy(u).multiplyScalar(.75+Math.random()*.5),this.loc.trees.snowy&&Math.random()<.5&&l.set("#e8eef4"),n.setColorAt(c++,l)}n.count=c,n.frustumCulled=!1,this.scene.add(n)}buildWaterfall(){let e=Mt.cz-Mt.rz,t=19,n=new qt(9,t+1,1,1),s={uTime:{value:0}},r=new Ht({uniforms:s,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec2 vUv;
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
        }`}),a=new U(n,r);a.position.set(0,t/2-.3,e-1.5),a.renderOrder=6,this.scene.add(a);let o=Fl(),l=[];for(let c=0;c<10;c++){let h=new pl(new Oa({map:o,color:"#ffffff",transparent:!0,depthWrite:!1,opacity:.5}));h.position.set((Math.random()-.5)*8,.6,e+.5+Math.random()*2),h.userData.phase=Math.random()*6.28,l.push(h),this.scene.add(h)}this.animated.push((c,h)=>{s.uTime.value=h;for(let u of l){let d=(h*.8+u.userData.phase)%1,f=2+d*4;u.scale.set(f,f*.6,1),u.position.y=.4+d*1.5,u.material.opacity=(1-d)*.55}})}buildBreakwater(){let t=new me({color:"#a8a8a2",roughness:.95}),n=new U(new Ze(3.4,5,24),t);n.position.set(0,.62-2.5,2),this.scene.add(n);let s=new U(new Ze(.3,.5,24),new me({color:"#c4c4be",roughness:.9}));s.position.set(-1.55,.62+.25,2),this.scene.add(s);let r=new me({color:"#2a2a2a",roughness:.6,metalness:.3});for(let l of[-8.6,-3]){let c=new U(new Be(.14,.18,.4,12),r);c.position.set(1.3,.62+.2,l),this.scene.add(c)}let a=new U(new Ze(.55,.36,.34),new me({color:"#2a6ab0",roughness:.4}));a.position.set(-.8,.62+.18,-6),a.rotation.y=.3,this.scene.add(a);let o=new U(new Ze(.57,.06,.36),new me({color:"#f0f0f0",roughness:.4}));o.position.set(-.8,.62+.39,-6),o.rotation.y=.3,this.scene.add(o)}buildTetrapods(){let t=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].map(d=>{let f=new _(...d).normalize(),g=new Be(.22,.42,1.3,8);return g.translate(0,.65,0),g.applyQuaternion(new ft().setFromUnitVectors(new _(0,1,0),f)),g}),n=jt(t),s=90,r=new mn(n,new me({color:"#ffffff",roughness:.95}),s),a=new He,o=new ft,l=new _,c=new _,h=new ee,u=0;for(let d of[-1,1])for(let f=0;f<s/2;f++){let g=12-Math.random()*22,y=d*(2.1+Math.random()*3.2),p=-1.6+Math.random()*1.6-Math.abs(y)*.15;o.setFromEuler(new Lt(Math.random()*6,Math.random()*6,Math.random()*6));let m=.9+Math.random()*.4;a.compose(c.set(y,p,g),o,l.set(m,m,m)),r.setMatrixAt(u,a),h.setHSL(.1,.05,.55+Math.random()*.15),r.setColorAt(u++,h)}r.count=u,this.scene.add(r)}buildLighthouse(){let e=new Ee,t=new me({color:"#f2f2ee",roughness:.6}),n=new me({color:"#c8281e",roughness:.6}),s=new U(new Be(4,5,4,10),new me({color:"#7a7670",roughness:1,flatShading:!0}));s.position.y=0,e.add(s);for(let c=0;c<4;c++){let h=new U(new Be(1.35-(c+1)*.1,1.35-c*.1,3,16),c%2?n:t);h.position.y=3.5+c*3,e.add(h)}this.beaconMat=new me({color:"#fff2b0",emissive:"#ffd36a",emissiveIntensity:1});let r=new U(new Be(.8,.8,1.2,12),this.beaconMat);r.position.y=15.6,e.add(r);let a=new U(new Wn(1.1,1.2,12),n);a.position.y=16.8,e.add(a),this.beamMat=new Jt({color:"#fff4c0",transparent:!0,opacity:0,blending:Mn,depthWrite:!1,side:$e,fog:!1});let o=new Wn(6,70,16,1,!0);o.translate(0,-35,0),o.rotateZ(Math.PI/2);let l=new U(o,this.beamMat);l.position.y=15.6,e.add(l),e.position.set(-42,0,-70),this.scene.add(e),this.animated.push(c=>{l.rotation.y+=c*.8})}buildBirds(){let e=new Oe;e.setAttribute("position",new Re([0,0,-.12,0,0,.12,.9,0,.05],3)),e.computeVertexNormals();let t=new Jt({color:"#f4f4f4",side:$e}),n=[];for(let s=0;s<7;s++){let r=new Ee,a=new U(e,t),o=new U(e,t);o.scale.x=-1;let l=new U(new Si(.08,.35,3,6),t);l.rotation.z=Math.PI/2,l.rotation.y=Math.PI/2,r.add(a,o,l),r.userData={l:a,r:o,a:Math.random()*6.28,rad:15+Math.random()*25,cx:(Math.random()-.5)*50,cz:-30-Math.random()*40,y:9+Math.random()*10,sp:.2+Math.random()*.2,ph:Math.random()*6},r.scale.setScalar(1.4),n.push(r),this.scene.add(r)}this.animated.push((s,r)=>{for(let a of n){let o=a.userData;o.a+=o.sp*s,a.position.set(o.cx+Math.cos(o.a)*o.rad,o.y+Math.sin(r+o.ph)*.8,o.cz+Math.sin(o.a)*o.rad),a.rotation.y=-o.a;let l=Math.sin(r*7+o.ph)*.55;o.l.rotation.z=l,o.r.rotation.z=-l}})}buildIce(){let e=new Be(1,1,.25,7),t=70,n=new mn(e,new me({color:"#ffffff",roughness:.35,metalness:.05}),t),s=new He,r=new ft,a=new _,o=new _,l=new ee,c=0,h=0;for(;c<t&&h<5e3;){h++;let u=(Math.random()-.5)*120,d=-10-Math.random()*100;en(u,d)>-.6||Math.abs(u)<10&&d>-45||this.nearSpot(u,d,6)||(r.setFromAxisAngle(o.set(0,1,0),Math.random()*6.28),s.compose(o.set(u,.04,d),r,a.set(1+Math.random()*3.5,1,.8+Math.random()*2.5)),n.setMatrixAt(c,s),l.setHSL(.54,.35,.85+Math.random()*.12),n.setColorAt(c++,l))}n.count=c,this.scene.add(n)}buildSnow(){let t=new Float32Array(4200),n={x:60,y:30,z:70};for(let o=0;o<1400;o++)t[o*3]=(Math.random()-.5)*n.x,t[o*3+1]=Math.random()*n.y,t[o*3+2]=-Math.random()*n.z+5;let s=new Oe;s.setAttribute("position",new rt(t,3));let r=new Qn({color:"#ffffff",size:.12,map:Fl(),transparent:!0,depthWrite:!1,opacity:.9}),a=new Gn(s,r);a.frustumCulled=!1,this.scene.add(a),this.animated.push((o,l)=>{for(let c=0;c<1400;c++)t[c*3+1]-=o*(.8+c%7*.12),t[c*3]+=Math.sin(l*.7+c)*o*.3,t[c*3+1]<-.2&&(t[c*3+1]=n.y);s.attributes.position.needsUpdate=!0})}buildClouds(){var s;let e=Hl("cloudNoise",()=>{let r=new Ot(qi(256,71,6,4));return r.wrapS=r.wrapT=fi,r}),t=(s={lake:.47,valley:.44,sea:.5,glacier:.46}[this.loc.id])!=null?s:.47;this.cloudU={uNoise:{value:e},uTime:{value:0},uCov:{value:t},uCov0:t,uOff:{value:new re(Math.random()*10,Math.random()*10)},uSunDir:{value:new _(0,1,0)},uSunCol:{value:new ee},uHor:{value:new ee},uTop:{value:new ee},uNight:{value:0}};let n=new Ht({uniforms:this.cloudU,side:Zt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vW;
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
        }`});this.cloudDome=new U(new xt(800,48,24,0,Math.PI*2,0,Math.PI*.5),n),this.cloudDome.renderOrder=-8,this.cloudDome.frustumCulled=!1,this.scene.add(this.cloudDome)}setHour(e){this.hour=(e%24+24)%24;let t=this.hour;if(this.night=Math.min(1,Math.max(0,1-bs(4.8,6.2,t)+bs(19.2,20.8,t))),Ms(t,"top",this.skyTop),Ms(t,"hor",this.skyHor),Ms(t,"sun",this.sunColor),Ms(t,"fog",this.fogColor),this.loc.skyTint){let d=new ee(this.loc.skyTint).multiplyScalar(Math.max(.15,1-this.night*.85));this.skyHor.lerp(d,.35),this.fogColor.lerp(d,.35)}let n=Ms(t,"si"),s=Ms(t,"amb"),r=(t-6)/12*Math.PI;this.sunDir.set(Math.cos(r)*.75,Math.sin(r),-.62).normalize();let a=(t-18)/12*Math.PI,o=new _(Math.cos(a)*.6,Math.max(Math.sin(a),.15),-.75).normalize(),l=1-bs(4.8,6.2,t)+bs(19.2,20.8,t);this.night=Math.min(1,Math.max(0,l));let c=this.sunDir.y>.02?this.sunDir:o;this.lightDir=c.clone(),this.sun.position.copy(this.sun.target.position).addScaledVector(c,160),this.physSkyMat.uniforms.sunPosition.value.copy(this.sunDir),this.skyGain.value=.42*(1-this.night*.6),this.realScene.environmentIntensity=.3+(1-this.night)*1.1,this.causticU.uSunI.value=Math.max(0,this.sunDir.y)*(1-this.night),Ul.value.copy(this.waterUniforms?this.waterUniforms.uShallow.value:this.fogColor),this.sun.color.copy(this.sunColor),this.sun.intensity=n,this.hemi.intensity=s*(this.Q.refl>=.5?.5:.95),this.hemi.color.copy(this.skyTop).lerp(new ee("#ffffff"),.45),this.hemi.groundColor.set(this.night>.5?"#141822":"#5a4c38"),this.realScene.fog.color.copy(this.fogColor),this.skyUniforms.uTop.value.copy(this.skyTop),this.skyUniforms.uHor.value.copy(this.skyHor),this.skyUniforms.uSunDir.value.copy(this.sunDir),this.skyUniforms.uSunColor.value.copy(this.sunColor),this.skyUniforms.uMoonDir.value.copy(o),this.skyUniforms.uNight.value=this.night,this.starMat.opacity=this.night*.9;let h=this.waterUniforms;if(h.uSunDir.value.copy(c),h.uSunColor.value.copy(this.sunColor).multiplyScalar(this.sunDir.y>.02?1:.35),h.uTop.value.copy(this.skyTop),h.uHor.value.copy(this.skyHor),Ms(t,"deep",h.uDeep.value),Ms(t,"shal",h.uShallow.value),this.loc.waterTint){let d=Math.min(1,Math.max(.12,n/2.8));h.uDeep.value.lerp(this.tmpColor.set(this.loc.waterTint.deep).multiplyScalar(d),.6),h.uShallow.value.lerp(this.tmpColor.set(this.loc.waterTint.shal).multiplyScalar(d),.6)}h.uFogColor.value.copy(this.fogColor),h.uDay.value=Math.min(1,n/2.2),Ul.value.copy(h.uDeep.value).lerp(h.uShallow.value,.5);let u=this.cloudU;u.uSunDir.value.copy(this.sunDir.y>-.05?this.sunDir:o),u.uSunCol.value.copy(this.sunColor),u.uHor.value.copy(this.skyHor),u.uTop.value.copy(this.skyTop),u.uNight.value=this.night,this.lantern&&(this.lantern.intensity=this.night*3.2,this.lanternMat.emissiveIntensity=this.night*2.5),this.beaconMat&&(this.beaconMat.emissiveIntensity=.3+this.night*3,this.beamMat.opacity=this.night*.22)}update(e,t){this.time+=e,this.waterUniforms.uTime.value=this.time,this.waterUniforms.uCalm.value=this.calm,this.reedUniforms.uTime.value=this.time,this.causticU.uTime.value=this.time,t&&this.setHour(this.hour+t);for(let n of this.animated)n(e,this.time);this.cloudU.uTime.value=this.time,this.cloudU.uCov.value=this.cloudU.uCov0+Math.sin(this.time*.004+this.cloudU.uOff.value.x)*.07}waterHeight(e,t){return Ys(e,t,this.time,this.calm)}};var ta=[{id:"lake",name:"\uACE0\uC694\uD55C \uD638\uC218",icon:"\u{1F3DE}\uFE0F",price:0,water:"fresh",desc:"\uC5F0\uC78E\uACFC \uAC08\uB300\uAC00 \uC6B0\uAC70\uC9C4 \uD3C9\uD654\uB85C\uC6B4 \uD638\uC218. \uBD95\uC5B4\xB7\uC789\uC5B4\uBD80\uD130 \uC804\uC124\uC758 \uD669\uAE08 \uBE44\uB2E8\uC789\uC5B4\uAE4C\uC9C0.",card:"linear-gradient(160deg,#2f6f4a,#1c4a6a 60%,#0e2a3a)",basin:{cx:0,cz:-52,rx:72,rz:52,depth:6.8,shoreRise:16,mtn:70,mtnStart:.45,noise:.16},palette:{deep:"#22301e",mud:"#3d3a26",sand:"#b9a57a",grass:"#4f7a32",grass2:"#7a8c3a",rock:"#77726a",snow:"#eef2f6",snowLine:38},trees:{count:900,pine:.62,autumn:.12,snowy:!1},reeds:!0,lilies:!0,pier:"wood",waterTint:null,calm:1,fog:[60,760],spots:[{id:"pier",kind:"pier",name:"\uB098\uBB34 \uC794\uAD50",icon:"\u{1FAB5}",desc:"\uD638\uC218 \uB0A8\uCABD\uC758 \uB09A\uC2DC \uC794\uAD50. \uC774\uAC83\uC800\uAC83 \uACE0\uB974\uAC8C \uB09A\uC778\uB2E4."},{id:"reeds",kind:"shore",name:"\uAC08\uB300 \uBB3C\uAC00",icon:"\u{1F33E}",ang:Math.PI/2+1.05,desc:"\uAC08\uB300\uC640 \uC5F0\uC78E \uC0AC\uC774\uC758 \uC595\uC740 \uBB3C\uAC00. \uD53C\uB77C\uBBF8\xB7\uBD95\uC5B4 \uAC19\uC740 \uC595\uC740 \uBB3C \uC5B4\uC885\uC774 \uC798 \uBB38\uB2E4.",bonus:{zoneShift:-1}},{id:"rock",kind:"rock",name:"\uB3D9\uCABD \uBC14\uC704 \uACF6",icon:"\u{1FAA8}",ang:.3,desc:"\uD638\uC218\uB85C \uD280\uC5B4\uB098\uC628 \uBC14\uC704 \uB05D. \uBC1C\uBC11\uBD80\uD130 \uAE4A\uC5B4\uC11C \uBC30\uC2A4\xB7\uBA54\uAE30\uAC00 \uC228\uC5B4 \uC788\uB2E4.",bonus:{zoneShift:1,rare:1.15}},{id:"boat",kind:"boat",name:"\uD638\uC218 \uD55C\uAC00\uC6B4\uB370 \uBCF4\uD2B8",icon:"\u{1F6A3}",ang:Math.PI/2,e:.32,price:150,desc:"\uB178\uB97C \uC800\uC5B4 \uD638\uC218 \uC911\uC2EC\uC73C\uB85C. \uAE4A\uC740 \uACF3\uC758 \uD070 \uBB3C\uACE0\uAE30\uB97C \uB178\uB9B0\uB2E4.",bonus:{zoneShift:1,size:1.35,rare:1.25}}],extras:[]},{id:"valley",name:"\uC548\uAC1C \uACC4\uACE1",icon:"\u{1F3D4}\uFE0F",price:200,water:"fresh",desc:"\uD3ED\uD3EC\uAC00 \uC3DF\uC544\uC9C0\uB294 \uAE4A\uC740 \uD611\uACE1\uC758 \uC5D0\uBA54\uB784\uB4DC\uBE5B \uC18C(\u6CBC). \uC0B0\uCC9C\uC5B4\uC640 \uADC0\uD55C \uC5F4\uBAA9\uC5B4\uAC00 \uC0B0\uB2E4.",card:"linear-gradient(160deg,#4a6a5a,#1f6a62 55%,#0c2a2a)",basin:{cx:0,cz:-72,rx:30,rz:70,depth:5.5,shoreRise:30,mtn:120,mtnStart:.22,noise:.1,cliff:!0},palette:{deep:"#18281e",mud:"#3a3a30",sand:"#8a8478",grass:"#3f6a2c",grass2:"#56702e",rock:"#6a6862",snow:"#eef2f6",snowLine:60},trees:{count:1100,pine:.85,autumn:.05,snowy:!1},reeds:!1,lilies:!1,pier:"wood",waterTint:{deep:"#0b3a36",shal:"#2f8a76"},calm:.55,fog:[40,560],spots:[{id:"pier",kind:"pier",name:"\uACC4\uACE1 \uC785\uAD6C \uC794\uAD50",icon:"\u{1FAB5}",desc:"\uACC4\uACE1 \uB0A8\uCABD \uB05D\uC758 \uC791\uC740 \uC794\uAD50."},{id:"rock",kind:"rock",name:"\uC808\uBCBD \uC544\uB798 \uB108\uB7ED\uBC14\uC704",icon:"\u{1FAA8}",ang:.15,desc:"\uD611\uACE1 \uBCBD \uC544\uB798 \uD3C9\uD3C9\uD55C \uBC14\uC704. \uB9DE\uC740\uD3B8 \uBB3C\uC0B4 \uC18D\uC5D0 \uC0B0\uCC9C\uC5B4\uAC00 \uB178\uB2CC\uB2E4.",bonus:{zoneShift:1,rare:1.1}},{id:"falls",kind:"rock",name:"\uD3ED\uD3EC \uC18C(\u6CBC)",icon:"\u{1F4A6}",ang:Math.PI+.75,turn:-.35,desc:"\uD3ED\uD3EC\uAC00 \uB5A8\uC5B4\uC9C0\uB294 \uAE4A\uC740 \uC18C. \uADC0\uD55C \uC5F4\uBAA9\uC5B4\uAC00 \uC228\uC5B4 \uC788\uB2E4.",bonus:{zoneShift:1,rare:1.35,size:1.15}}],extras:["rocks","waterfall"]},{id:"sea",name:"\uD478\uB978 \uBC14\uB2E4 \uBC29\uD30C\uC81C",icon:"\u{1F30A}",price:600,water:"sea",desc:"\uC218\uD3C9\uC120\uC774 \uD3BC\uCCD0\uC9C4 \uBC29\uD30C\uC81C. \uACE0\uB4F1\uC5B4\xB7\uC6B0\uB7ED\uBD80\uD130 \uBC14\uB2E4\uC758 \uD0C4\uD658 \uCC38\uB2E4\uB791\uC5B4\uAE4C\uC9C0 \uB178\uB9B4 \uC218 \uC788\uB2E4.",card:"linear-gradient(160deg,#4aa0d0,#1a5a9a 55%,#0a2448)",basin:{cx:0,cz:-520,rx:520,rz:520,depth:14,shoreRise:90,mtn:400,mtnStart:.12,noise:.006},palette:{deep:"#1e2a2a",mud:"#5a5440",sand:"#d2c29a",grass:"#5a7a38",grass2:"#7a8a40",rock:"#7a7670",snow:"#eef2f6",snowLine:60},trees:{count:260,pine:.75,autumn:0,snowy:!1},reeds:!1,lilies:!1,pier:"concrete",waterTint:{deep:"#0a3a6e",shal:"#1d7aa0"},calm:1.7,fog:[140,950],waterSize:1500,spots:[{id:"pier",kind:"pier",name:"\uBC29\uD30C\uC81C \uB05D",icon:"\u{1F9F1}",desc:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC\uAC00 \uC313\uC778 \uBC29\uD30C\uC81C \uB05D."},{id:"rock",kind:"rock",name:"\uAC2F\uBC14\uC704",icon:"\u{1FAA8}",ang:Math.PI/2+.14,desc:"\uD30C\uB3C4\uAC00 \uBD80\uC11C\uC9C0\uB294 \uAC2F\uBC14\uC704. \uC6B0\uB7ED\xB7\uAC10\uC131\uB3D4 \uAC19\uC740 \uBC14\uC704 \uC5B4\uC885\uC774 \uC798 \uB09A\uC778\uB2E4.",bonus:{rare:1.2}},{id:"boat",kind:"boat",name:"\uBA3C\uBC14\uB2E4 \uB09A\uC2EF\uBC30",icon:"\u{1F6A4}",ang:Math.PI/2,e:.88,price:400,desc:"\uBC30\uB97C \uD0C0\uACE0 \uBA3C\uBC14\uB2E4\uB85C. \uCC38\uB3D4\xB7\uB2E4\uB791\uC5B4 \uAC19\uC740 \uB300\uBB3C\uC744 \uB178\uB9B0\uB2E4.",bonus:{zoneShift:1,size:1.4,rare:1.35}}],extras:["tetrapods","lighthouse","birds"]},{id:"glacier",name:"\uC124\uC0B0 \uBE59\uD558\uD638",icon:"\u2744\uFE0F",price:1500,water:"fresh",desc:"\uB208 \uB36E\uC778 \uBD09\uC6B0\uB9AC\uC5D0 \uB458\uB7EC\uC2F8\uC778 \uC5BC\uC74C \uD638\uC218. \uBE59\uC5B4\uC640 \uACE4\uB4E4\uB9E4\uAE30, \uADF8\uB9AC\uACE0 \uACE0\uB300\uC758 \uCCA0\uAC11\uC0C1\uC5B4\uAC00 \uC7A0\uB4E4\uC5B4 \uC788\uB2E4.",card:"linear-gradient(160deg,#c8dcec,#4a8aa8 55%,#12304a)",basin:{cx:0,cz:-50,rx:62,rz:48,depth:7.5,shoreRise:20,mtn:110,mtnStart:.3,noise:.14},palette:{deep:"#1a2a30",mud:"#3a4a50",sand:"#a4aeb4",grass:"#e6edf3",grass2:"#c9d6e0",rock:"#6d7880",snow:"#f4f8fb",snowLine:6},trees:{count:650,pine:1,autumn:0,snowy:!0},reeds:!1,lilies:!1,pier:"snowwood",waterTint:{deep:"#0a3550",shal:"#3a90a8"},calm:.45,fog:[60,700],skyTint:"#d0e0f0",spots:[{id:"pier",kind:"pier",name:"\uB208 \uB36E\uC778 \uC794\uAD50",icon:"\u{1FAB5}",desc:"\uD638\uC22B\uAC00\uC758 \uB208 \uB36E\uC778 \uC794\uAD50."},{id:"ice",kind:"ice",name:"\uC5BC\uC74C \uC704",icon:"\u{1F9CA}",ang:Math.PI/2-.9,e:.74,price:200,desc:"\uD638\uC218\uC5D0 \uB72C \uB450\uAEBC\uC6B4 \uC5BC\uC74C\uD310 \uC704. \uBE59\uC5B4 \uB5BC\uAC00 \uBAB0\uB824\uB4E0\uB2E4.",bonus:{rare:1.15,zoneShift:1}},{id:"rock",kind:"rock",name:"\uC11C\uCABD \uBE59\uD1F4\uC11D",icon:"\u{1FAA8}",ang:Math.PI+.2,desc:"\uBE59\uD558\uAC00 \uB0A8\uAE34 \uBC14\uC704 \uB354\uBBF8. \uCC28\uAC00\uC6B4 \uAE4A\uC740 \uBB3C\uC758 \uACE4\uB4E4\uB9E4\uAE30\uB97C \uB178\uB9B0\uB2E4.",bonus:{zoneShift:1,size:1.2}}],extras:["ice","snow","rocks"]}];function qn(i){return ta.find(e=>e.id===i)||ta[0]}var zl=[{id:"str",name:"\uD798",icon:"\u{1F4AA}",desc:"\uB09A\uC2EF\uB300 \uD798\xB7\uB9B4 \uAC10\uB294 \uC18D\uB3C4 +3% / \uD3EC\uC778\uD2B8",short:i=>`\uB09A\uC2EF\uB300 \uD798\xB7\uB9B4 \uC18D\uB3C4 +${i*3}%`},{id:"dex",name:"\uC190\uAE30\uC220",icon:"\u{1F3AF}",desc:"\uC904\uC774 \uBC84\uD2F0\uB294 \uC7A5\uB825 +2.5% / \uD3EC\uC778\uD2B8",short:i=>`\uC904 \uB0B4\uAD6C +${(i*2.5).toFixed(1)}%`},{id:"luk",name:"\uD589\uC6B4",icon:"\u{1F340}",desc:"\uD76C\uADC0 \uC774\uC0C1 \uC5B4\uC885 \uD655\uB960 +5%, \uD070 \uAC1C\uCCB4 \uD655\uB960\u2191 / \uD3EC\uC778\uD2B8",short:i=>`\uD76C\uADC0 \uC5B4\uC885 +${i*5}% \xB7 \uB300\uBB3C\u2191`},{id:"sen",name:"\uAC10\uAC01",icon:"\u{1F441}\uFE0F",desc:"\uC785\uC9C8\uC774 \uBE68\uB9AC \uC634 +3%, \uCC54\uC9C8 \uC2DC\uAC04 +4% / \uD3EC\uC778\uD2B8",short:i=>`\uC785\uC9C8 \uC18D\uB3C4 +${i*3}% \xB7 \uCC54\uC9C8 \uC5EC\uC720 +${i*4}%`}];function Zs(i){return Math.round(20*Math.pow(i,1.5))}var tb=[0,12,30,80,250,500];function Bl(i,e,t){let n=Math.max(0,Math.min(1,(e.len-i.len[0])/(i.len[1]-i.len[0]))),s=tb[i.rarity]*(.8+n*.6);return e.ancient&&(s*=2),t&&(s*=1.5),Math.max(1,Math.round(s))}function Cn(i){if(i.minLevel)return i.minLevel;switch(i.rarity){case 1:return 1;case 2:return 2+Math.round(i.power*3);case 3:return 6+Math.round(i.power*5);case 4:return 15;default:return 20}}function td(){return{level:1,xp:0,points:0,stats:{str:0,dex:0,luk:0,sen:0}}}function Ol(i,e){let t=0;for(i.xp+=e;i.level<60&&i.xp>=Zs(i.level);)i.xp-=Zs(i.level),i.level++,i.points+=3,t++;return i.level>=60&&(i.xp=0),t}var kn=[null,{name:"\uC77C\uBC18",color:"#d4d4d4",stars:1,weight:100},{name:"\uB9C8\uBC95",color:"#7f8fff",stars:2,weight:42},{name:"\uD76C\uADC0",color:"#ffd94a",stars:3,weight:16},{name:"\uC804\uC124",color:"#ff8a1e",stars:4,weight:5},{name:"\uACE0\uC720",color:"#c9ad78",stars:5,weight:1.4}],$t=[{id:"pale_chub",locs:["lake","valley"],name:"\uD53C\uB77C\uBBF8",en:"Pale chub",rarity:1,len:[8,16],k:.01,power:.18,speed:1.4,stamina:.5,wary:.6,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"\uB9D1\uC740 \uD558\uCC9C\uACFC \uD638\uC218 \uAC00\uC7A5\uC790\uB9AC\uC5D0 \uBB34\uB9AC\uC9C0\uC5B4 \uC0AC\uB294 \uC791\uC740 \uBB3C\uACE0\uAE30. \uBC88\uC2DD\uAE30 \uC218\uCEF7\uC740 \uD654\uB824\uD55C \uD63C\uC778\uC0C9\uC744 \uB764\uB2E4.",shape:{h:.22,w:.11,a:.75,b:.65,ped:.22,tf:.2,asym:.05,tail:"fork"},colors:{back:"#6f8a8c",side:"#c9d6d8",belly:"#f4f1ee",fin:"#d98a7a"},pattern:{type:"bars",color:"#4f7fa8",count:9,alpha:.5,tint:"#e58c8c"},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.6,.8,.1,.04,.3]]}},{id:"bluegill",locs:["lake"],name:"\uBE14\uB8E8\uAE38",en:"Bluegill",rarity:1,len:[10,24],k:.026,power:.3,speed:1,stamina:.7,wary:.3,hours:[[6,21]],zone:"near",minRod:0,price:5,desc:"\uB465\uAE00\uB113\uC801\uD55C \uBAB8\uC5D0 \uC544\uAC00\uBBF8 \uB69C\uAED1 \uB05D\uC758 \uAC80\uD478\uB978 \uBC18\uC810\uC774 \uD2B9\uC9D5. \uBA39\uC131\uC774 \uC88B\uC544 \uC27D\uAC8C \uB09A\uC778\uB2E4.",shape:{h:.5,w:.13,a:.85,b:.55,ped:.2,tf:.17,asym:0,tail:"round"},colors:{back:"#3c5a4a",side:"#7d8f6a",belly:"#e9b65a",fin:"#5d6b52"},pattern:{type:"bars",color:"#2c3b33",count:7,alpha:.45,gillSpot:"#122040"},fins:{dorsal:[[.3,.82,.16,.02,.9]],anal:[[.55,.85,.13,.02,.8]]}},{id:"crucian",locs:["lake"],name:"\uBD95\uC5B4",en:"Crucian carp",rarity:1,len:[15,42],k:.021,power:.45,speed:.9,stamina:.9,wary:.45,hours:[[4,9],[16,23]],zone:"mid",minRod:0,price:6,desc:"\uD55C\uAD6D \uBBFC\uBB3C\uB09A\uC2DC\uC758 \uB300\uD45C \uC5B4\uC885. \uD669\uAE08\uBE5B \uBE44\uB298\uC774 \uCD18\uCD18\uD558\uACE0, \uC774\uB978 \uC544\uCE68\uACFC \uD574\uC9C8\uB158\uC5D0 \uC785\uC9C8\uC774 \uC7A6\uB2E4.",shape:{h:.4,w:.15,a:.8,b:.55,ped:.24,tf:.18,asym:.08,tail:"fork"},colors:{back:"#5a5a30",side:"#b59a4a",belly:"#efe0a8",fin:"#7a6a3a"},pattern:{type:"none",scales:1},fins:{dorsal:[[.3,.7,.13,.02,.45]],anal:[[.62,.78,.1,.03,.4]]}},{id:"carp",locs:["lake"],name:"\uC789\uC5B4",en:"Common carp",rarity:2,len:[40,95],k:.016,power:1.05,speed:.9,stamina:1.4,wary:.5,hours:[[0,24]],zone:"mid",minRod:1,price:4,desc:"\uB450 \uC30D\uC758 \uC218\uC5FC\uACFC \uD07C\uC9C1\uD55C \uBE44\uB298\uC744 \uAC00\uC9C4 \uD638\uC218\uC758 \uD130\uC90F\uB300\uAC10. \uD798\uC774 \uC138\uC11C \uC624\uB798 \uBC84\uD2F4\uB2E4.",shape:{h:.3,w:.15,a:.85,b:.6,ped:.22,tf:.18,asym:.1,tail:"fork"},colors:{back:"#4a4228",side:"#a8863e",belly:"#e8d39a",fin:"#8a5a2e"},pattern:{type:"none",scales:1.4},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.06}},{id:"bass",locs:["lake"],name:"\uBC30\uC2A4",en:"Largemouth bass",rarity:2,len:[25,62],k:.015,power:.85,speed:1.3,stamina:1,wary:.25,hours:[[5,11],[15,21]],zone:"near",minRod:0,price:6,jump:.5,desc:"\uD070 \uC785\uC73C\uB85C \uBB34\uC5C7\uC774\uB4E0 \uC0BC\uD0A4\uB294 \uD3EC\uC2DD\uC790. \uAC78\uB9AC\uBA74 \uC218\uBA74 \uC704\uB85C \uD280\uC5B4\uC624\uB974\uBA70 \uBC14\uB298\uC744 \uD138\uC5B4\uB0B4\uB824 \uD55C\uB2E4.",shape:{h:.27,w:.14,a:.8,b:.6,ped:.24,tf:.17,asym:.05,tail:"round"},colors:{back:"#344a24",side:"#7d9150",belly:"#eef0d8",fin:"#5f6e3a"},pattern:{type:"stripe",color:"#22301a",alpha:.75},fins:{dorsal:[[.3,.5,.13,.02,.4],[.52,.75,.12,.01,.6]],anal:[[.62,.8,.1,.02,.6]]},bigMouth:!0},{id:"masu",locs:["valley","glacier"],name:"\uC0B0\uCC9C\uC5B4",en:"Cherry salmon",rarity:2,len:[20,38],k:.011,power:.55,speed:1.6,stamina:.8,wary:.7,hours:[[4,10],[16,20]],zone:"far",minRod:0,price:14,desc:"\uCC28\uAC00\uC6B4 \uACC4\uACE1\uBB3C\uC5D0 \uC0AC\uB294 \uC1A1\uC5B4\uB958. \uC606\uAD6C\uB9AC\uC758 \uD0C0\uC6D0\uD615 \uD30C \uB9C8\uD06C(parr mark)\uAC00 \uC544\uB984\uB2F5\uB2E4.",shape:{h:.22,w:.12,a:.8,b:.6,ped:.2,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a5a52",side:"#b9c3b4",belly:"#f3f0ea",fin:"#8c9488"},pattern:{type:"parr",color:"#3a4a5a",alpha:.6,spots:"#2b2b2b"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"trout",locs:["valley","glacier"],name:"\uBB34\uC9C0\uAC1C\uC1A1\uC5B4",en:"Rainbow trout",rarity:2,len:[30,72],k:.012,power:.9,speed:1.7,stamina:1,wary:.5,hours:[[4,12],[15,20]],zone:"far",minRod:1,price:9,jump:.35,desc:"\uC606\uAD6C\uB9AC\uC5D0 \uBD84\uD64D\uBE5B \uBB34\uC9C0\uAC1C \uB760\uC640 \uAC80\uC740 \uC810\uC774 \uD769\uBFCC\uB824\uC838 \uC788\uB2E4. \uBE60\uB974\uACE0 \uB0A0\uB835\uD55C \uD30C\uC774\uD130.",shape:{h:.23,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#3e5640",side:"#c0c6b0",belly:"#f2efe8",fin:"#8a8f78"},pattern:{type:"spots",color:"#1e1e1e",band:"#e0708a",density:1},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"mandarin",locs:["lake","valley"],name:"\uC3D8\uAC00\uB9AC",en:"Mandarin fish",rarity:3,len:[20,52],k:.016,power:.95,speed:1.2,stamina:1.1,wary:.85,hours:[[18,24],[0,6]],zone:"mid",minRod:1,price:30,desc:"\uD45C\uBC94\uCC98\uB7FC \uC5BC\uB8E9\uC9C4 \uBB34\uB2AC\uB97C \uAC00\uC9C4 '\uBBFC\uBB3C\uC758 \uC81C\uC655'. \uACBD\uACC4\uC2EC\uC774 \uAC15\uD574 \uCC54\uC9C8 \uD0C0\uC774\uBC0D\uC774 \uB9E4\uC6B0 \uC9E7\uB2E4.",shape:{h:.3,w:.14,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#6a5a28",side:"#cdb062",belly:"#f2e6bc",fin:"#a08a40"},pattern:{type:"leopard",color:"#2a2212",alpha:.85},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0},{id:"catfish",locs:["lake"],name:"\uBA54\uAE30",en:"Far Eastern catfish",rarity:3,len:[40,105],k:.008,power:1.25,speed:.8,stamina:1.6,wary:.2,hours:[[19,24],[0,5]],zone:"mid",minRod:1,price:10,desc:"\uB113\uC801\uD55C \uBA38\uB9AC\uC640 \uAE34 \uC218\uC5FC\uC744 \uAC00\uC9C4 \uC57C\uD589\uC131 \uD3EC\uC2DD\uC790. \uBB35\uC9C1\uD558\uAC8C \uBC14\uB2E5\uC73C\uB85C \uD30C\uACE0\uB4E0\uB2E4.",shape:{h:.17,w:.17,a:.55,b:.5,ped:.15,tf:.12,asym:-.25,tail:"round",flatHead:!0},colors:{back:"#2e3028",side:"#5b5c4c",belly:"#d8d4c4",fin:"#3a3a32"},pattern:{type:"mottle",color:"#1f2018",alpha:.5,scales:0},fins:{dorsal:[[.25,.3,.06,.01,.5]],anal:[[.4,.98,.06,0,1]]},barbels:{n:4,len:.28},swimEel:.35},{id:"snakehead",locs:["lake"],name:"\uAC00\uBB3C\uCE58",en:"Snakehead",rarity:3,len:[50,95],k:.01,power:1.35,speed:1.2,stamina:1.4,wary:.4,hours:[[0,24]],zone:"near",minRod:2,price:12,jump:.2,desc:"\uBC40\uCC98\uB7FC \uAE34 \uBAB8\uACFC \uC5BC\uB8E9\uBB34\uB2AC\uB97C \uAC00\uC9C4 \uACF5\uACA9\uC801\uC778 \uD3EC\uC2DD\uC790. \uC5C4\uCCAD\uB09C \uC21C\uAC04 \uD798\uC744 \uB0B8\uB2E4.",shape:{h:.17,w:.13,a:.6,b:.45,ped:.3,tf:.12,asym:0,tail:"round"},colors:{back:"#2c3326",side:"#7c7e60",belly:"#dcd8c0",fin:"#45483a"},pattern:{type:"blotch",color:"#181a12",alpha:.8},fins:{dorsal:[[.28,.98,.07,0,1]],anal:[[.5,.98,.06,0,1]]},swimEel:.4},{id:"eel",locs:["lake","valley"],name:"\uBC40\uC7A5\uC5B4",en:"Japanese eel",rarity:3,len:[50,105],k:.0035,power:.9,speed:1.1,stamina:1.3,wary:.5,hours:[[20,24],[0,4]],zone:"far",minRod:1,price:40,desc:"\uAE4A\uC740 \uBC14\uB2E4\uC5D0\uC11C \uD0DC\uC5B4\uB098 \uAC15\uC744 \uAC70\uC2AC\uB7EC \uC624\uB974\uB294 \uC2E0\uBE44\uD55C \uBB3C\uACE0\uAE30. \uAFC8\uD2C0\uB300\uBA70 \uC904\uC744 \uAC10\uB294\uB2E4.",shape:{h:.075,w:.07,a:.45,b:.25,ped:.35,tf:0,asym:0,tail:"none"},colors:{back:"#232a20",side:"#4b5534",belly:"#e8e2c0",fin:"#3e4a30"},pattern:{type:"none",scales:0},fins:{dorsal:[[.35,1,.035,0,1]],anal:[[.48,1,.03,0,1]]},swimEel:1},{id:"salmon",locs:["sea"],aspect:"\uADC0\uD5A5\uC758 \uBCF8\uB2A5: \uD0DC\uC5B4\uB09C \uAC15\uC758 \uB0C4\uC0C8\uB97C \uAE30\uC5B5\uD574 \uC218\uCC9C km\uB97C \uD5E4\uC5C4\uCCD0 \uB3CC\uC544\uC628\uB2E4.",name:"\uC5F0\uC5B4",en:"Chum salmon",rarity:4,len:[60,100],k:.011,power:1.6,speed:1.8,stamina:1.5,wary:.5,hours:[[4,10],[16,19]],zone:"far",minRod:2,price:16,jump:.3,desc:"\uACE0\uD5A5\uC758 \uAC15\uC73C\uB85C \uB3CC\uC544\uC628 \uC740\uBE5B \uC5EC\uD589\uC790. \uD3ED\uBC1C\uC801\uC778 \uC9C8\uC8FC\uB85C \uC904\uC744 \uD480\uC5B4\uB0B8\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"fork"},colors:{back:"#334a5a",side:"#b7c2c8",belly:"#f6f6f4",fin:"#5c6c74"},pattern:{type:"bars",color:"#7a4a5a",count:6,alpha:.3,wavy:!0},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"sturgeon",locs:["glacier"],aspect:"\uACE0\uB300\uC758 \uAC11\uC8FC: 1\uC5B5 \uB144 \uB3D9\uC548 \uBCC0\uD558\uC9C0 \uC54A\uC740 \uBF08\uD310\uC774 \uBAA8\uB4E0 \uBC14\uB298\uC744 \uD295\uACA8\uB0B8\uB2E4.",name:"\uCCA0\uAC11\uC0C1\uC5B4",en:"Sturgeon",rarity:5,len:[100,240],k:.0065,power:2.6,speed:.9,stamina:2.4,wary:.35,hours:[[0,24]],zone:"far",minRod:3,price:20,desc:"\uACF5\uB8E1 \uC2DC\uB300\uBD80\uD130 \uC0B4\uC544\uC628 \uAC11\uC637 \uBB3C\uACE0\uAE30. \uB4F1\uACFC \uC606\uAD6C\uB9AC\uC5D0 \uBF08\uD310\uC774 \uC904\uC9C0\uC5B4 \uC788\uB2E4. \uCD5C\uACE0\uAE09 \uB09A\uC2EF\uB300\uAC00 \uD544\uC694\uD558\uB2E4.",shape:{h:.13,w:.13,a:1.15,b:.7,ped:.18,tf:.16,asym:-.15,tail:"hetero",snout:!0},colors:{back:"#3e4850",side:"#7a8890",belly:"#e4e6e2",fin:"#4e5a62"},pattern:{type:"none",scales:0},fins:{dorsal:[[.72,.84,.09,.03,.5]],anal:[[.74,.84,.07,.03,.5]]},barbels:{n:4,len:.05,under:!0},scutes:!0},{id:"koi",locs:["lake"],aspect:"\uD669\uAE08\uC758 \uCD95\uBCF5: \uC774 \uBB3C\uACE0\uAE30\uB97C \uBCF8 \uB09A\uC2DC\uAFBC\uC5D0\uAC8C\uB294 \uC77C \uB144 \uB0B4\uB0B4 \uD589\uC6B4\uC774 \uB530\uB978\uB2E4\uACE0 \uC804\uD574\uC9C4\uB2E4.",name:"\uD669\uAE08 \uBE44\uB2E8\uC789\uC5B4",en:"Golden koi",rarity:5,len:[50,92],k:.016,power:1.4,speed:.9,stamina:1.6,wary:.6,hours:[[5,8],[17,20]],zone:"mid",minRod:2,price:120,desc:"\uD574\uB730\uB158\uACFC \uD574\uC9C8\uB158\uC5D0\uB9CC \uBAA8\uC2B5\uC744 \uB4DC\uB7EC\uB0B8\uB2E4\uB294 \uD638\uC218\uC758 \uC804\uC124. \uAE08\uBE5B \uBE44\uB298\uC774 \uD587\uBE5B\uC5D0 \uBC18\uC9DD\uC778\uB2E4.",shape:{h:.29,w:.15,a:.85,b:.6,ped:.22,tf:.2,asym:.1,tail:"fork"},colors:{back:"#f0a020",side:"#ffd24a",belly:"#fff4cc",fin:"#ffcf6a"},pattern:{type:"koi",color:"#e0401c",alpha:.95,scales:1.2},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.05},metallic:!0},{id:"minnow",name:"\uBC84\uB4E4\uCE58",en:"Chinese minnow",rarity:1,locs:["valley"],len:[6,14],k:.01,power:.15,speed:1.3,stamina:.5,wary:.5,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"1\uAE09\uC218 \uACC4\uACE1\uC758 \uD130\uC90F\uB300\uAC10. \uBC14\uC704 \uD2C8\uC744 \uC7AC\uBE60\uB974\uAC8C \uC624\uAC00\uBA70 \uBB34\uC5C7\uC774\uB4E0 \uCABC\uC544 \uBA39\uB294\uB2E4.",shape:{h:.2,w:.12,a:.75,b:.65,ped:.25,tf:.18,asym:.03,tail:"fork"},colors:{back:"#5a5a40",side:"#a39a72",belly:"#e8e2cc",fin:"#8a8460"},pattern:{type:"mottle",color:"#2e2a1c",alpha:.45,scales:.5},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]}},{id:"aucha",name:"\uAEBD\uC9C0",en:"Korean aucha perch",rarity:1,locs:["valley"],len:[10,22],k:.02,power:.35,speed:1.1,stamina:.8,wary:.4,hours:[[5,10],[16,22]],zone:"near",minRod:0,price:7,desc:"\uD55C\uAD6D\uC5D0\uB9CC \uC0AC\uB294 \uACE0\uC720\uC885. \uC544\uAC00\uBBF8 \uB69C\uAED1\uC758 \uD478\uB978 \uD14C\uB450\uB9AC \uBC18\uC810\uC774 \uB208\uCC98\uB7FC \uBCF4\uC778\uB2E4.",shape:{h:.32,w:.13,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#4a4030",side:"#8a7a58",belly:"#d8ccaa",fin:"#6a5a3e"},pattern:{type:"bars",color:"#2a2418",count:8,alpha:.5,gillSpot:"#1e3a5a"},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0},{id:"lenok",name:"\uC5F4\uBAA9\uC5B4",en:"Manchurian trout",rarity:4,locs:["valley"],len:[30,72],k:.011,power:1.15,speed:1.6,stamina:1.3,wary:.65,hours:[[4,10],[16,20]],zone:"far",minRod:1,price:26,desc:"\uB208\uC5D0 \uC5F4\uC774 \uB9CE\uC544 \uCC28\uAC00\uC6B4 \uBB3C\uC744 \uCC3E\uC544 \uB2E4\uB2CC\uB2E4\uB294 \uACC4\uACE1\uC758 \uC740\uC790. \uAE4A\uC740 \uC18C(\u6CBC)\uC5D0\uB9CC \uBAA8\uC2B5\uC744 \uB4DC\uB7EC\uB0B8\uB2E4.",aspect:"\uB0C9\uB958\uC758 \uC218\uD638\uC790: \uC218\uC628\uC774 20\uB3C4\uB97C \uB118\uB294 \uBB3C\uC5D0\uB294 \uACB0\uCF54 \uBA38\uBB34\uB974\uC9C0 \uC54A\uB294\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a3a2e",side:"#b08a6a",belly:"#efe4d4",fin:"#9a6a4e"},pattern:{type:"spots",color:"#1a1410",density:.6,band:"#c06a5a"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"mackerel",name:"\uACE0\uB4F1\uC5B4",en:"Chub mackerel",rarity:1,locs:["sea"],len:[20,45],k:.009,power:.45,speed:1.9,stamina:.7,wary:.3,hours:[[4,11],[15,21]],zone:"mid",minRod:0,price:6,desc:"\uB4F1\uC758 \uD478\uB978 \uBB3C\uACB0\uBB34\uB2AC\uAC00 \uD2B9\uC9D5\uC778 \uAD6D\uBBFC \uC0DD\uC120. \uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uBE60\uB974\uAC8C \uD68C\uC720\uD55C\uB2E4.",shape:{h:.2,w:.13,a:.8,b:.6,ped:.14,tf:.2,asym:.03,tail:"fork"},colors:{back:"#1f5a6a",side:"#9ab8c0",belly:"#f4f6f6",fin:"#4a6a70"},pattern:{type:"mackerel",color:"#0e2a30",alpha:.85,scales:0},fins:{dorsal:[[.3,.45,.1,.02,.4],[.58,.68,.08,.02,.5]],anal:[[.6,.7,.07,.02,.5]]},metallic:!0},{id:"rockfish",name:"\uC6B0\uB7ED",en:"Korean rockfish",rarity:1,locs:["sea"],len:[18,45],k:.022,power:.55,speed:.8,stamina:.9,wary:.2,hours:[[0,24]],zone:"near",minRod:0,price:8,desc:"\uBC29\uD30C\uC81C \uD14C\uD2B8\uB77C\uD3EC\uB4DC \uC0AC\uC774\uC5D0 \uC228\uC5B4 \uC0AC\uB294 \uC870\uD53C\uBCFC\uB77D. \uD070 \uC785\uC73C\uB85C \uBBF8\uB07C\uB97C \uB365\uC11D \uBB38\uB2E4.",shape:{h:.32,w:.16,a:.8,b:.55,ped:.25,tf:.16,asym:.05,tail:"round"},colors:{back:"#3a3530",side:"#6a625a",belly:"#cfc6ba",fin:"#4a4440"},pattern:{type:"mottle",color:"#1e1a16",alpha:.6},fins:{dorsal:[[.2,.55,.14,.01,.6],[.56,.78,.12,.01,.6]],anal:[[.62,.8,.11,.02,.6]]},bigMouth:!0},{id:"blackbream",name:"\uAC10\uC131\uB3D4",en:"Black seabream",rarity:2,locs:["sea"],len:[25,55],k:.02,power:.85,speed:1.1,stamina:1.2,wary:.75,hours:[[4,9],[16,21]],zone:"mid",minRod:1,price:14,desc:"\uAC2F\uBC14\uC704 \uB09A\uC2DC\uAFBC\uB4E4\uC758 \uB85C\uB9DD. \uC608\uBBFC\uD574\uC11C \uCC0C\uB97C \uC0B4\uC9DD \uAC74\uB4DC\uB9AC\uACE0 \uC0AC\uB77C\uC9C0\uAE30 \uC77C\uC464\uB2E4.",shape:{h:.38,w:.14,a:.8,b:.55,ped:.2,tf:.17,asym:.05,tail:"fork"},colors:{back:"#3a4048",side:"#8a929a",belly:"#d8dce0",fin:"#2e3238"},pattern:{type:"bars",color:"#2a3038",count:6,alpha:.25,scales:1.1},fins:{dorsal:[[.25,.75,.13,.01,.6]],anal:[[.62,.8,.1,.02,.5]]}},{id:"seabass",name:"\uB18D\uC5B4",en:"Japanese seabass",rarity:2,locs:["sea"],len:[40,100],k:.01,power:1,speed:1.5,stamina:1.1,wary:.45,hours:[[17,24],[0,6]],zone:"near",minRod:1,price:10,jump:.45,desc:"\uBC24\uC758 \uBC29\uD30C\uC81C\uB97C \uC9C0\uBC30\uD558\uB294 \uC740\uBE5B \uD3EC\uC2DD\uC790. \uAC78\uB9AC\uBA74 \uC218\uBA74\uC744 \uBC15\uCC28\uACE0 \uBC14\uB298\uD138\uC774\uB97C \uD55C\uB2E4.",shape:{h:.22,w:.12,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"fork"},colors:{back:"#4a5a60",side:"#c4ccd0",belly:"#f4f4f2",fin:"#6a7478"},pattern:{type:"spots",color:"#2a3034",density:.2},fins:{dorsal:[[.3,.5,.12,.02,.4],[.52,.72,.1,.01,.6]],anal:[[.62,.78,.09,.02,.6]]},bigMouth:!0,metallic:!0},{id:"redbream",name:"\uCC38\uB3D4",en:"Red seabream",rarity:3,locs:["sea"],len:[30,90],k:.02,power:1.3,speed:1.3,stamina:1.4,wary:.5,hours:[[5,11],[15,19]],zone:"far",minRod:2,price:22,desc:"\uBC14\uB2E4\uC758 \uC5EC\uC655. \uBD89\uC740 \uBE44\uB2E8 \uAC19\uC740 \uBAB8\uC5D0 \uC0AC\uD30C\uC774\uC5B4\uBE5B \uC810\uC774 \uD769\uBFCC\uB824\uC838 \uC788\uB2E4.",shape:{h:.4,w:.14,a:.85,b:.55,ped:.2,tf:.17,asym:.08,tail:"fork"},colors:{back:"#c8505a",side:"#f09090",belly:"#f8e0e0",fin:"#e07a80"},pattern:{type:"spots",color:"#5ab0e8",density:.35},fins:{dorsal:[[.25,.75,.13,.01,.6]],anal:[[.62,.8,.1,.02,.5]]},metallic:!0},{id:"flounder",name:"\uAD11\uC5B4",en:"Olive flounder",rarity:3,locs:["sea"],len:[35,90],k:.013,power:1.1,speed:.9,stamina:1.3,wary:.55,hours:[[0,24]],zone:"mid",minRod:1,price:24,desc:"\uBAA8\uB798 \uBC14\uB2E5\uC5D0 \uB0A9\uC791 \uC5CE\uB4DC\uB824 \uBA39\uC774\uB97C \uAE30\uB2E4\uB9AC\uB294 \uB119\uCE58. \uB450 \uB208\uC774 \uBAB8 \uD55C\uCABD\uC5D0 \uBAB0\uB824 \uC788\uB2E4.",shape:{h:.5,w:.06,a:.9,b:.5,ped:.15,tf:.12,asym:0,tail:"round",flat:!0},colors:{back:"#6a5a42",side:"#7a6a50",belly:"#f2f0ea",fin:"#6a5a42"},pattern:{type:"mottle",color:"#3a2e20",alpha:.6,scales:0},fins:{dorsal:[[.08,.97,.06,0,1]],anal:[[.3,.97,.06,0,1]]}},{id:"tuna",name:"\uCC38\uB2E4\uB791\uC5B4",en:"Pacific bluefin tuna",rarity:5,locs:["sea"],len:[120,280],k:.015,power:3.2,speed:2.2,stamina:2.6,wary:.4,hours:[[5,10],[16,19]],zone:"far",minRod:3,price:40,desc:"\uC2DC\uC18D 70km\uB85C \uBC14\uB2E4\uB97C \uAC00\uB974\uB294 \uC0B4\uC544\uC788\uB294 \uD0C4\uD658. \uBAA8\uB4E0 \uBC14\uB2E4 \uB09A\uC2DC\uAFBC\uC758 \uCD5C\uC885 \uBAA9\uD45C.",aspect:"\uC2EC\uD574\uC758 \uD3ED\uAD70: \uAC78\uB9B0 \uC21C\uAC04\uBD80\uD130 \uC904\uC774 \uBE44\uBA85\uC744 \uC9C0\uB974\uBA70 \uD480\uB824 \uB098\uAC04\uB2E4.",shape:{h:.27,w:.2,a:.9,b:.55,ped:.1,tf:.2,asym:.05,tail:"fork"},colors:{back:"#16224a",side:"#7c8aa0",belly:"#eef0f4",fin:"#2a3a5a"},pattern:{type:"none",scales:0},fins:{dorsal:[[.32,.45,.12,.03,.3],[.55,.62,.12,.04,.2]],anal:[[.58,.64,.11,.04,.2]]},metallic:!0},{id:"smelt",name:"\uBE59\uC5B4",en:"Pond smelt",rarity:1,locs:["glacier"],len:[6,15],k:.006,power:.12,speed:1.4,stamina:.4,wary:.3,hours:[[0,24]],zone:"near",minRod:0,price:5,desc:"\uC5BC\uC74C \uBC11 \uCC28\uAC00\uC6B4 \uBB3C\uC744 \uBB34\uB9AC\uC9C0\uC5B4 \uB2E4\uB2C8\uB294 \uD22C\uBA85\uD55C \uC740\uBE5B \uBB3C\uACE0\uAE30.",shape:{h:.17,w:.1,a:.75,b:.65,ped:.2,tf:.18,asym:.02,tail:"fork"},colors:{back:"#9ab0b0",side:"#dfe8e8",belly:"#f8fafa",fin:"#c8d4d4"},pattern:{type:"spots",color:"#556066",density:.05,band:"#b8d8e8",scales:.4},fins:{dorsal:[[.42,.54,.1,.03,.35]],anal:[[.62,.78,.08,.03,.35]],adipose:!0},metallic:!0},{id:"char",name:"\uACE4\uB4E4\uB9E4\uAE30",en:"Arctic char",rarity:3,locs:["glacier"],len:[25,62],k:.011,power:.95,speed:1.4,stamina:1.2,wary:.6,hours:[[18,24],[0,8]],zone:"far",minRod:1,price:28,desc:"\uBE59\uD558\uAE30\uBD80\uD130 \uC0B4\uC544\uB0A8\uC740 \uB0C9\uC218\uC131 \uC5F0\uC5B4\uACFC. \uB178\uC744\uCC98\uB7FC \uBD89\uC740 \uBC30\uAC00 \uC5BC\uC74C\uBB3C \uC18D\uC5D0\uC11C \uBE5B\uB09C\uB2E4.",shape:{h:.23,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#3a4a44",side:"#8a9a8e",belly:"#f0a070",fin:"#e07a4a"},pattern:{type:"spots",color:"#f0d0a0",density:.6},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"cg_chub",locs:["valley"],name:"\uCCAD\uACC4 \uC740\uD558\uD53C\uB77C\uBBF8",en:"Cheonggye galaxy chub",rarity:4,aspect:"\uB3C4\uC2EC\uC758 \uBCC4\uBE5B: \uB124\uC628\uACFC \uB2EC\uBE5B\uC744 \uBE44\uB298\uC5D0 \uBAA8\uC544 \uBC24\uC758 \uBB3C\uAE38\uC744 \uC740\uD558\uC218\uCC98\uB7FC \uBC1D\uD78C\uB2E4.",len:[18,32],k:.01,power:.9,speed:2,stamina:1.1,wary:.75,hours:[[0,24]],zone:"near",minRod:0,price:30,jump:.4,desc:"\uBCF5\uC6D0\uB41C \uCCAD\uACC4\uCC9C\uC5D0\uC11C\uB9CC \uBAA9\uACA9\uB41C\uB2E4\uB294 \uD53C\uB77C\uBBF8\uC758 \uC655. \uD63C\uC778\uC0C9\uC774 \uBCC4\uBE5B\uCC98\uB7FC \uBC18\uC9DD\uC778\uB2E4.",shape:{h:.23,w:.11,a:.75,b:.65,ped:.2,tf:.21,asym:.05,tail:"fork"},colors:{back:"#2a4a8a",side:"#c8d8f0",belly:"#fbf6f4",fin:"#f07a8a"},pattern:{type:"bars",color:"#3a6ad8",count:9,alpha:.6,tint:"#ff8aa0"},fins:{dorsal:[[.4,.56,.16,.04,.4]],anal:[[.58,.84,.15,.05,.35]]},metallic:!0},{id:"yj_catfish",locs:["lake"],name:"\uC591\uC7AC \uB300\uC655\uBA54\uAE30",en:"Yangjae king catfish",rarity:5,aspect:"\uB454\uCE58\uC758 \uC218\uD638\uC2E0: \uD070\uBE44\uAC00 \uC624\uAE30 \uC804\uB0A0\uC774\uBA74 \uC218\uBA74 \uC704\uB85C \uAC70\uB300\uD55C \uC218\uC5FC\uC744 \uB4DC\uB7EC\uB0B8\uB2E4.",len:[90,160],k:.008,power:2.2,speed:.9,stamina:2.3,wary:.3,hours:[[0,24]],zone:"mid",minRod:2,price:30,desc:"\uC591\uC7AC\uCC9C \uAE4A\uC740 \uC6C5\uB369\uC774\uC5D0 \uC218\uC2ED \uB144\uC9F8 \uC0B0\uB2E4\uB294 \uAC70\uB300 \uBA54\uAE30. \uB4F1\uC5D0 \uC624\uB798\uB41C \uBC14\uB298 \uC790\uAD6D\uC774 \uB0A8\uC544 \uC788\uB2E4.",shape:{h:.18,w:.18,a:.55,b:.5,ped:.15,tf:.12,asym:-.25,tail:"round",flatHead:!0},colors:{back:"#1e2418",side:"#4a5236",belly:"#d8d2b0",fin:"#2a3020"},pattern:{type:"mottle",color:"#a89a50",alpha:.4,scales:0},fins:{dorsal:[[.25,.3,.06,.01,.5]],anal:[[.4,.98,.07,0,1]]},barbels:{n:4,len:.34},swimEel:.35},{id:"steed",locs:["lake","valley"],name:"\uB204\uCE58",en:"Steed barbel",rarity:1,len:[20,55],k:.011,power:.5,speed:1,stamina:.9,wary:.4,hours:[[5,19]],zone:"mid",minRod:0,price:5,desc:"\uBAA8\uB798 \uBC14\uB2E5\uC744 \uC785\uC73C\uB85C \uB4A4\uC9C0\uBA70 \uBA39\uC774\uB97C \uCC3E\uB294 \uC740\uBE5B \uC789\uC5B4\uACFC \uBB3C\uACE0\uAE30. \uB369\uCE58\uC5D0 \uBE44\uD574 \uC21C\uD558\uB2E4.",shape:{h:.21,w:.12,a:.8,b:.62,ped:.2,tf:.18,asym:.08,tail:"fork"},colors:{back:"#5c6266",side:"#b8bcbc",belly:"#f2f0ea",fin:"#9aa0a0"},pattern:{type:"spots",color:"#4a5054",density:.08,scales:1.1},fins:{dorsal:[[.36,.48,.13,.03,.4]],anal:[[.64,.76,.09,.03,.4]]},barbels:{n:2,len:.03},metallic:!0},{id:"bitterling",locs:["lake"],name:"\uB0A9\uC790\uB8E8",en:"Bitterling",rarity:1,len:[5,10],k:.02,power:.1,speed:1.1,stamina:.4,wary:.5,hours:[[6,18]],zone:"near",minRod:0,price:4,desc:"\uC870\uAC1C \uC18D\uC5D0 \uC54C\uC744 \uB0B3\uB294 \uC791\uC740 \uBB3C\uACE0\uAE30. \uBC88\uC2DD\uAE30 \uC218\uCEF7\uC740 \uBB34\uC9C0\uAC2F\uBE5B \uD63C\uC778\uC0C9\uC73C\uB85C \uBC18\uC9DD\uC778\uB2E4.",shape:{h:.36,w:.1,a:.82,b:.55,ped:.2,tf:.18,asym:.03,tail:"fork"},colors:{back:"#5a6a72",side:"#b4c0c8",belly:"#f0dcd8",fin:"#d0806a"},pattern:{type:"stripe",color:"#3a6a9a",alpha:.55,tint:"#e0909a",scales:.6},fins:{dorsal:[[.38,.62,.12,.02,.6]],anal:[[.6,.8,.1,.02,.6]]},metallic:!0},{id:"moroko",locs:["lake"],name:"\uCC38\uBD95\uC5B4",en:"Stone moroko",rarity:1,len:[5,12],k:.012,power:.1,speed:1.2,stamina:.4,wary:.4,hours:[[5,20]],zone:"near",minRod:0,price:3,desc:"\uC774\uB984\uACFC \uB2EC\uB9AC \uBD95\uC5B4\uAC00 \uC544\uB2CC \uC791\uC740 \uC789\uC5B4\uACFC. \uBAB8 \uAC00\uC6B4\uB370\uB85C \uAC80\uC740 \uC904\uC774 \uD76C\uBBF8\uD558\uAC8C \uC9C0\uB09C\uB2E4.",shape:{h:.22,w:.12,a:.78,b:.65,ped:.24,tf:.18,asym:.03,tail:"fork"},colors:{back:"#6a6a4a",side:"#b8b498",belly:"#efece0",fin:"#a09a7a"},pattern:{type:"stripe",color:"#3a3a2a",alpha:.45,scales:1},fins:{dorsal:[[.42,.55,.11,.03,.35]],anal:[[.62,.75,.08,.03,.35]]}},{id:"gengoro",locs:["lake"],name:"\uB5A1\uBD95\uC5B4",en:"Japanese white crucian",rarity:1,len:[20,48],k:.022,power:.5,speed:.85,stamina:1,wary:.5,hours:[[4,10],[15,22]],zone:"mid",minRod:0,price:6,desc:"\uBD95\uC5B4\uBCF4\uB2E4 \uCCB4\uACE0\uAC00 \uB192\uACE0 \uC740\uBE5B\uC774 \uAC15\uD558\uB2E4. \uC911\uCE35\uC5D0 \uB5A0\uC11C \uD50C\uB791\uD06C\uD1A4\uC744 \uBA39\uB294\uB2E4.",shape:{h:.44,w:.14,a:.82,b:.55,ped:.22,tf:.18,asym:.1,tail:"fork"},colors:{back:"#5e6258",side:"#c2c4b4",belly:"#f4f2e8",fin:"#8a8c7c"},pattern:{type:"none",scales:1.2},fins:{dorsal:[[.3,.7,.13,.02,.45]],anal:[[.62,.78,.1,.03,.4]]},metallic:!0},{id:"loach",locs:["lake"],name:"\uBBF8\uAFB8\uB77C\uC9C0",en:"Pond loach",rarity:1,len:[8,20],k:.006,power:.15,speed:.9,stamina:.6,wary:.2,hours:[[0,24]],zone:"near",minRod:0,price:5,desc:"\uC9C4\uD759 \uC18D\uC744 \uD30C\uACE0\uB4DC\uB294 \uBBF8\uB048\uD55C \uBB3C\uACE0\uAE30. \uC785\uAC00\uC758 \uC218\uC5FC \uB2E4\uC12F \uC30D\uC73C\uB85C \uBA39\uC774\uB97C \uB354\uB4EC\uB294\uB2E4.",shape:{h:.12,w:.1,a:.55,b:.4,ped:.4,tf:.12,asym:0,tail:"round"},colors:{back:"#5a5034",side:"#8a7c54",belly:"#e0d6b0",fin:"#7a6c48"},pattern:{type:"spots",color:"#2e2818",density:.7,scales:0},fins:{dorsal:[[.48,.58,.07,.02,.6]],anal:[[.68,.78,.05,.02,.6]]},barbels:{n:4,len:.08},swimEel:.6},{id:"skygazer",locs:["lake"],name:"\uB044\uB9AC",en:"Korean piscivorous chub",rarity:2,len:[20,40],k:.009,power:.6,speed:1.6,stamina:.8,wary:.35,hours:[[5,11],[15,20]],zone:"mid",minRod:0,price:9,jump:.3,desc:"\uC785\uC774 W\uC790\uB85C \uD718\uC5B4\uC9C4 \uC0AC\uB0E5\uAFBC. \uC218\uBA74 \uAC00\uAE4C\uC774\uC5D0\uC11C \uC791\uC740 \uBB3C\uACE0\uAE30 \uB5BC\uB97C \uC2B5\uACA9\uD55C\uB2E4.",shape:{h:.23,w:.11,a:.78,b:.62,ped:.18,tf:.2,asym:.02,tail:"fork"},colors:{back:"#3e5a6a",side:"#b0c4cc",belly:"#f6f4f0",fin:"#c07060"},pattern:{type:"bars",color:"#3a5a7a",count:10,alpha:.35,tint:"#e09a90"},fins:{dorsal:[[.44,.56,.12,.03,.35]],anal:[[.6,.82,.1,.03,.35]]},bigMouth:!0,metallic:!0},{id:"culter",locs:["lake"],name:"\uAC15\uC900\uCE58",en:"Redfin culter",rarity:2,len:[40,100],k:.006,power:.95,speed:1.6,stamina:1,wary:.4,hours:[[4,10],[16,22]],zone:"far",minRod:1,price:7,jump:.35,desc:"\uC704\uB85C \uB4E4\uB9B0 \uC785\uC744 \uAC00\uC9C4 \uAE38\uCB49\uD55C \uC740\uBE5B \uD3EC\uC2DD\uC790. \uC218\uBA74\uC744 \uAC00\uB974\uBA70 \uC0AC\uB0E5\uD558\uB294 \uBAA8\uC2B5\uC774 \uC7A5\uAD00\uC774\uB2E4.",shape:{h:.2,w:.09,a:.75,b:.6,ped:.16,tf:.2,asym:.12,tail:"fork"},colors:{back:"#4a5a5a",side:"#c8d0d0",belly:"#f8f8f6",fin:"#b0a090"},pattern:{type:"none",scales:.7},fins:{dorsal:[[.48,.56,.12,.04,.3]],anal:[[.55,.85,.08,.02,.4]]},bigMouth:!0,metallic:!0},{id:"bagrid",locs:["lake","valley"],name:"\uB3D9\uC790\uAC1C",en:"Korean bullhead",rarity:2,len:[15,32],k:.011,power:.55,speed:.9,stamina:1,wary:.3,hours:[[18,24],[0,6]],zone:"mid",minRod:0,price:11,desc:'"\uBE60\uAC00\uBE60\uAC00" \uC18C\uB9AC\uB97C \uB0B8\uB2E4 \uD574\uC11C \uBE60\uAC00\uC0AC\uB9AC. \uB178\uB780 \uBAB8\uC5D0 \uAC80\uC740 \uC5BC\uB8E9, \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8\uC5D0 \uAC00\uC2DC\uAC00 \uC788\uB2E4.',shape:{h:.19,w:.15,a:.6,b:.5,ped:.22,tf:.15,asym:-.15,tail:"fork",flatHead:!0},colors:{back:"#5a4a1e",side:"#c8a440",belly:"#f2e2a0",fin:"#8a7030"},pattern:{type:"blotch",color:"#2a2210",alpha:.7,scales:0},fins:{dorsal:[[.25,.32,.12,.02,.4]],anal:[[.6,.85,.07,.01,.8]],adipose:!0},barbels:{n:4,len:.12}},{id:"mirror_carp",locs:["lake"],name:"\uD5A5\uC5B4",en:"Mirror carp",rarity:2,len:[35,85],k:.018,power:1,speed:.8,stamina:1.5,wary:.45,hours:[[0,24]],zone:"mid",minRod:1,price:6,desc:"\uBE44\uB298\uC774 \uBA87 \uC7A5 \uB4EC\uC131\uB4EC\uC131 \uB0A8\uC740 \uAC1C\uB7C9 \uC789\uC5B4. \uAC70\uC6B8\uCC98\uB7FC \uBC88\uCA4D\uC774\uB294 \uD070 \uBE44\uB298\uC774 \uD2B9\uC9D5\uC774\uB2E4.",shape:{h:.32,w:.16,a:.85,b:.58,ped:.22,tf:.17,asym:.12,tail:"fork"},colors:{back:"#4a4a3a",side:"#9a9070",belly:"#e8dcb8",fin:"#7a6a48"},pattern:{type:"mottle",color:"#c8b88a",alpha:.6,scales:.2},fins:{dorsal:[[.33,.72,.11,.02,.35]],anal:[[.65,.78,.1,.03,.4]]},barbels:{n:2,len:.06}},{id:"grass_carp",locs:["lake"],name:"\uCD08\uC5B4",en:"Grass carp",rarity:2,len:[50,120],k:.012,power:1.2,speed:1,stamina:1.6,wary:.55,hours:[[6,19]],zone:"near",minRod:1,price:5,desc:"\uC218\uCD08\uB97C \uBA39\uC5B4 \uCE58\uC6B0\uB294 \uC6D0\uD1B5\uD615 \uB300\uD615 \uC789\uC5B4\uACFC. \uAC08\uB300\uBC2D \uADFC\uCC98\uC5D0\uC11C \uC6B0\uC801\uC6B0\uC801 \uD480\uC744 \uB72F\uB294\uB2E4.",shape:{h:.21,w:.15,a:.8,b:.6,ped:.24,tf:.16,asym:.05,tail:"fork"},colors:{back:"#3e4a30",side:"#98a078",belly:"#ece8d0",fin:"#5e6448"},pattern:{type:"none",scales:1.5},fins:{dorsal:[[.36,.48,.11,.03,.4]],anal:[[.66,.78,.09,.03,.4]]}},{id:"swamp_eel",locs:["lake"],name:"\uB4DC\uB801\uD5C8\uB9AC",en:"Asian swamp eel",rarity:3,len:[30,70],k:.003,power:.75,speed:.9,stamina:1.3,wary:.6,hours:[[19,24],[0,5]],zone:"near",minRod:0,price:26,desc:"\uB17C\uB450\uB801\uC5D0 \uAD6C\uBA4D\uC744 \uB6AB\uACE0 \uC0AC\uB294 \uC9C0\uB290\uB7EC\uBBF8 \uC5C6\uB294 \uBB3C\uACE0\uAE30. \uACF5\uAE30 \uD638\uD761\uB3C4 \uD560 \uC218 \uC788\uB2E4.",shape:{h:.07,w:.07,a:.45,b:.25,ped:.4,tf:0,asym:0,tail:"none"},colors:{back:"#4a3a1e",side:"#8a6a34",belly:"#d8b870",fin:"#6a5228"},pattern:{type:"spots",color:"#2a1e0e",density:.5,scales:0},fins:{dorsal:[[.8,1,.02,0,1]],anal:[[.85,1,.02,0,1]]},swimEel:1},{id:"gold_mandarin",locs:["lake","valley"],name:"\uD669\uC3D8\uAC00\uB9AC",en:"Golden mandarin fish",rarity:3,len:[20,48],k:.016,power:.95,speed:1.2,stamina:1.1,wary:.9,hours:[[19,24],[0,4]],zone:"far",minRod:1,price:55,desc:"\uBB34\uB2AC \uC5C6\uC774 \uC628\uBAB8\uC774 \uD669\uAE08\uBE5B\uC778 \uC3D8\uAC00\uB9AC\uC758 \uBCC0\uC774 \uAC1C\uCCB4. \uD3C9\uC0DD \uD55C \uBC88 \uBCF4\uAE30\uB3C4 \uC5B4\uB835\uB2E4.",shape:{h:.3,w:.14,a:.85,b:.6,ped:.25,tf:.16,asym:.03,tail:"round"},colors:{back:"#d09020",side:"#f4c440",belly:"#fff0b8",fin:"#e8b040"},pattern:{type:"leopard",color:"#c07a10",alpha:.25},fins:{dorsal:[[.25,.55,.14,.01,.5],[.56,.78,.13,.01,.6]],anal:[[.6,.82,.11,.02,.6]]},bigMouth:!0,metallic:!0},{id:"silver_carp",locs:["lake"],name:"\uBC31\uB828\uC5B4",en:"Silver carp",rarity:3,len:[60,110],k:.012,power:1.4,speed:1.3,stamina:1.4,wary:.6,hours:[[7,17]],zone:"far",minRod:2,price:9,jump:.7,desc:"\uBC30 \uC18C\uB9AC\uC5D0 \uB180\uB77C \uC218\uBA74 \uC704\uB85C \uD384\uCA4D\uD384\uCA4D \uB6F0\uC5B4\uC624\uB974\uB294 \uAC70\uB300\uD55C \uC740\uBE5B \uBB3C\uACE0\uAE30.",shape:{h:.27,w:.14,a:.82,b:.6,ped:.2,tf:.17,asym:.15,tail:"fork"},colors:{back:"#5a6a6e",side:"#d0d8da",belly:"#fafaf8",fin:"#9aa4a6"},pattern:{type:"none",scales:.5},fins:{dorsal:[[.46,.56,.11,.03,.3]],anal:[[.62,.8,.09,.02,.4]]},metallic:!0},{id:"pike",locs:["lake","glacier"],name:"\uAC15\uAF2C\uCE58\uACE0\uAE30",en:"Northern pike",rarity:3,len:[45,120],k:.0075,power:1.35,speed:1.6,stamina:1.2,wary:.35,hours:[[5,11],[15,20]],zone:"near",minRod:2,price:16,jump:.25,desc:"\uC624\uB9AC \uC8FC\uB465\uC774 \uAC19\uC740 \uC785\uC5D0 \uB0A0\uCE74\uB85C\uC6B4 \uC774\uBE68\uC774 \uAC00\uB4DD\uD55C \uB9E4\uBCF5 \uC0AC\uB0E5\uAFBC. \uC218\uCD08 \uADF8\uB298\uC5D0\uC11C \uBC88\uAC1C\uCC98\uB7FC \uD280\uC5B4\uB098\uC628\uB2E4.",shape:{h:.15,w:.11,a:.7,b:.55,ped:.22,tf:.15,asym:0,tail:"fork"},colors:{back:"#2e4028",side:"#7e9258",belly:"#eeead0",fin:"#7a6a3a"},pattern:{type:"spots",color:"#e4e2b0",density:.55},fins:{dorsal:[[.7,.84,.1,.02,.5]],anal:[[.72,.84,.08,.02,.5]]},bigMouth:!0},{id:"shiri",locs:["valley"],name:"\uC26C\uB9AC",en:"Korean splendid dace",rarity:1,len:[8,14],k:.009,power:.12,speed:1.6,stamina:.4,wary:.6,hours:[[6,18]],zone:"near",minRod:0,price:7,desc:"\uD55C\uAD6D \uACE0\uC720\uC885. \uBA38\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uB178\uB791\xB7\uC8FC\uD669\xB7\uAC80\uC815 \uB760\uAC00 \uC120\uBA85\uD55C \uC5EC\uC6B8\uC758 \uBCF4\uC11D.",shape:{h:.18,w:.11,a:.76,b:.64,ped:.22,tf:.18,asym:.03,tail:"fork"},colors:{back:"#3e4a3a",side:"#e0b050",belly:"#f2eee0",fin:"#c09050"},pattern:{type:"stripe",color:"#1c2430",alpha:.8,tint:"#f08a3a",scales:.5},fins:{dorsal:[[.42,.54,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]}},{id:"dark_chub",locs:["valley"],name:"\uAC08\uACA8\uB2C8",en:"Dark chub",rarity:1,len:[10,20],k:.01,power:.2,speed:1.4,stamina:.5,wary:.5,hours:[[5,20]],zone:"near",minRod:0,price:4,desc:"\uD070 \uB208\uACFC \uBAB8 \uC606\uC758 \uAD75\uC740 \uAC80\uC740 \uB760\uAC00 \uD2B9\uC9D5. \uD53C\uB77C\uBBF8\uC640 \uD568\uAED8 \uACC4\uACE1 \uC5EC\uC6B8\uC744 \uB204\uBE48\uB2E4.",shape:{h:.23,w:.11,a:.76,b:.64,ped:.22,tf:.2,asym:.04,tail:"fork"},colors:{back:"#4e5a52",side:"#b8c0b4",belly:"#f2f0e8",fin:"#d0a050"},pattern:{type:"stripe",color:"#22302a",alpha:.7,tint:"#e07a6a"},fins:{dorsal:[[.44,.56,.12,.03,.35]],anal:[[.6,.8,.1,.03,.35]]}},{id:"gudgeon",locs:["valley","lake"],name:"\uBAA8\uB798\uBB34\uC9C0",en:"Sand gudgeon",rarity:1,len:[10,25],k:.01,power:.2,speed:.9,stamina:.6,wary:.3,hours:[[6,19]],zone:"mid",minRod:0,price:5,desc:"\uBAA8\uB798 \uC18D\uC5D0 \uBAB8\uC744 \uBB3B\uACE0 \uB208\uB9CC \uB0B4\uB193\uB294 \uBC14\uB2E5 \uBB3C\uACE0\uAE30. \uBAA8\uB798\uB97C \uBA38\uAE08\uC5C8\uB2E4\uAC00 \uC544\uAC00\uBBF8\uB85C \uBC49\uB294\uB2E4.",shape:{h:.17,w:.13,a:.7,b:.62,ped:.24,tf:.17,asym:-.12,tail:"fork",flatHead:!0},colors:{back:"#8a7a5a",side:"#c8b894",belly:"#f4eee0",fin:"#a89874"},pattern:{type:"blotch",color:"#4a3e2a",alpha:.55,scales:.8},fins:{dorsal:[[.36,.48,.12,.03,.4]],anal:[[.66,.78,.08,.03,.4]]},barbels:{n:2,len:.03}},{id:"stone_gudgeon",locs:["valley"],name:"\uB3CC\uACE0\uAE30",en:"Striped shiner",rarity:1,len:[8,16],k:.012,power:.15,speed:1.1,stamina:.5,wary:.4,hours:[[5,19]],zone:"near",minRod:0,price:4,desc:"\uB3CC \uD2C8\uC5D0 \uBD99\uC5B4 \uC0AC\uB294 \uD1B5\uD1B5\uD55C \uBB3C\uACE0\uAE30. \uC8FC\uB465\uC774\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uAC80\uC740 \uB760\uAC00 \uD55C \uC904 \uC9C0\uB09C\uB2E4.",shape:{h:.22,w:.13,a:.78,b:.62,ped:.26,tf:.17,asym:.03,tail:"fork"},colors:{back:"#5a5042",side:"#a8987c",belly:"#eee4d0",fin:"#8a7a60"},pattern:{type:"stripe",color:"#1e1a14",alpha:.85},fins:{dorsal:[[.4,.54,.12,.03,.35]],anal:[[.63,.76,.08,.03,.35]]}},{id:"sleeper",locs:["valley","lake"],name:"\uB3D9\uC0AC\uB9AC",en:"Dark sleeper",rarity:1,len:[8,20],k:.013,power:.2,speed:.7,stamina:.6,wary:.2,hours:[[18,24],[0,6]],zone:"near",minRod:0,price:6,desc:"\uBC14\uC704 \uBC11\uC5D0 \uAF3C\uC9DD \uC54A\uACE0 \uC228\uC5B4 \uC788\uB2E4\uAC00 \uC9C0\uB098\uAC00\uB294 \uBA39\uC774\uB97C \uB365\uC11D \uBB34\uB294 \uD55C\uAD6D \uACE0\uC720\uC885.",shape:{h:.2,w:.15,a:.62,b:.5,ped:.26,tf:.15,asym:-.1,tail:"round",flatHead:!0},colors:{back:"#3a3428",side:"#6e6248",belly:"#c8bc9e",fin:"#5a503a"},pattern:{type:"blotch",color:"#1a160e",alpha:.7,scales:.4},fins:{dorsal:[[.3,.42,.1,.02,.5],[.48,.7,.1,.01,.6]],anal:[[.55,.75,.08,.02,.6]]},bigMouth:!0},{id:"sweetfish",locs:["valley"],name:"\uC740\uC5B4",en:"Sweetfish",rarity:2,len:[15,28],k:.009,power:.4,speed:1.7,stamina:.7,wary:.6,hours:[[6,18]],zone:"mid",minRod:0,price:16,desc:"\uB3CC\uC5D0 \uBD99\uC740 \uC774\uB07C\uB97C \uAE01\uC5B4 \uBA39\uB294 1\uAE09\uC218\uC758 \uADC0\uACF5\uC790. \uC0B4\uC5D0\uC11C \uC218\uBC15 \uD5A5\uC774 \uB09C\uB2E4.",shape:{h:.2,w:.11,a:.78,b:.62,ped:.18,tf:.19,asym:.03,tail:"fork"},colors:{back:"#5a6a4a",side:"#c4ccb4",belly:"#f6f4ea",fin:"#d8c070"},pattern:{type:"spots",color:"#e8c050",density:.04,band:"#e8d080",scales:.3},fins:{dorsal:[[.38,.52,.13,.03,.4]],anal:[[.62,.8,.09,.03,.4]],adipose:!0},metallic:!0},{id:"barbel_chub",locs:["valley"],name:"\uCC38\uB9C8\uC790",en:"Long-nosed barbel",rarity:2,len:[15,28],k:.01,power:.4,speed:1.2,stamina:.7,wary:.45,hours:[[5,19]],zone:"mid",minRod:0,price:10,desc:"\uC606\uAD6C\uB9AC\uC5D0 \uC791\uC740 \uAC80\uC740 \uC810\uC774 \uC5EC\uB7EC \uC904\uB85C \uB298\uC5B4\uC120 \uC5EC\uC6B8\uC758 \uBB3C\uACE0\uAE30. \uC8FC\uB465\uC774\uAC00 \uAE38\uCB49\uD558\uB2E4.",shape:{h:.19,w:.12,a:.72,b:.62,ped:.22,tf:.18,asym:0,tail:"fork"},colors:{back:"#6a6a54",side:"#c0bea6",belly:"#f2f0e6",fin:"#9a987e"},pattern:{type:"spots",color:"#2a2a1e",density:.45,scales:.9},fins:{dorsal:[[.38,.5,.12,.03,.4]],anal:[[.64,.76,.08,.03,.4]]},barbels:{n:2,len:.03}},{id:"torrent_cat",locs:["valley"],name:"\uD241\uAC00\uB9AC",en:"Korean torrent catfish",rarity:2,len:[7,15],k:.01,power:.3,speed:.9,stamina:.9,wary:.3,hours:[[19,24],[0,5]],zone:"near",minRod:0,price:14,desc:"\uB3CC \uBC11\uC5D0 \uC228\uC5B4 \uC0AC\uB294 \uC791\uC740 \uBA54\uAE30. \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8 \uAC00\uC2DC\uC5D0 \uB3C5\uC774 \uC788\uC5B4 \uC3D8\uC774\uBA74 \uD241\uD241 \uBD93\uB294\uB2E4.",shape:{h:.16,w:.15,a:.58,b:.5,ped:.24,tf:.15,asym:-.2,tail:"round",flatHead:!0},colors:{back:"#6a4a2a",side:"#a8784a",belly:"#e8d0a8",fin:"#8a6038"},pattern:{type:"none",scales:0},fins:{dorsal:[[.25,.32,.1,.02,.4]],anal:[[.6,.85,.06,.01,.8]],adipose:!0},barbels:{n:4,len:.15}},{id:"freckled_cat",locs:["valley"],name:"\uC790\uAC00\uC0AC\uB9AC",en:"Freckled torrent catfish",rarity:2,len:[6,13],k:.01,power:.25,speed:.9,stamina:.8,wary:.3,hours:[[19,24],[0,5]],zone:"near",minRod:0,price:12,desc:"\uD241\uAC00\uB9AC\uB97C \uB2EE\uC558\uC9C0\uB9CC \uBAB8\uBE5B\uC774 \uB354 \uB178\uB797\uB2E4. \uBC24\uC774 \uB418\uBA74 \uBC14\uC704 \uBC11\uC5D0\uC11C \uB098\uC640 \uACE4\uCDA9\uC744 \uC0AC\uB0E5\uD55C\uB2E4.",shape:{h:.15,w:.14,a:.58,b:.5,ped:.24,tf:.15,asym:-.2,tail:"round",flatHead:!0},colors:{back:"#8a6a30",side:"#c89a4a",belly:"#f0dca8",fin:"#a87e3a"},pattern:{type:"mottle",color:"#5a4020",alpha:.4,scales:0},fins:{dorsal:[[.25,.32,.1,.02,.4]],anal:[[.6,.85,.06,.01,.8]],adipose:!0},barbels:{n:4,len:.12}},{id:"brown_trout",locs:["valley","glacier"],name:"\uBE0C\uB77C\uC6B4\uC1A1\uC5B4",en:"Brown trout",rarity:3,len:[30,80],k:.012,power:1.05,speed:1.6,stamina:1.2,wary:.75,hours:[[18,24],[0,7]],zone:"far",minRod:1,price:24,jump:.3,desc:"\uBD89\uC740 \uC810\uACFC \uAC80\uC740 \uC810\uC774 \uD769\uBFCC\uB824\uC9C4 \uD669\uAC08\uC0C9 \uC1A1\uC5B4. \uC601\uB9AC\uD574\uC11C \uD50C\uB77C\uC774 \uB09A\uC2DC\uAFBC\uB4E4\uC758 \uC219\uC801\uC774\uB2E4.",shape:{h:.24,w:.13,a:.8,b:.6,ped:.24,tf:.16,asym:.04,tail:"round"},colors:{back:"#5a4a24",side:"#c4a464",belly:"#f2e6c0",fin:"#9a7a40"},pattern:{type:"spots",color:"#2a1a10",density:.7,band:"#c8704a"},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"redfin",locs:["valley","sea"],name:"\uD669\uC5B4",en:"Pacific redfin",rarity:3,len:[25,45],k:.011,power:.8,speed:1.4,stamina:1,wary:.55,hours:[[5,12],[15,19]],zone:"mid",minRod:1,price:20,jump:.2,desc:"\uBD04\uC774\uBA74 \uBC14\uB2E4\uC5D0\uC11C \uAC15\uC73C\uB85C \uC62C\uB77C\uC640 \uBAB8\uC5D0 \uBD89\uC740 \uD63C\uC778\uC0C9 \uB760\uB97C \uB450\uB978\uB2E4.",shape:{h:.23,w:.12,a:.8,b:.6,ped:.2,tf:.18,asym:.04,tail:"fork"},colors:{back:"#3a3a30",side:"#9a9480",belly:"#f0e6d8",fin:"#d0503a"},pattern:{type:"stripe",color:"#d04a30",alpha:.6,tint:"#e05a3a",scales:1},fins:{dorsal:[[.4,.52,.12,.03,.4]],anal:[[.63,.76,.09,.03,.4]]}},{id:"sculpin",locs:["valley"],name:"\uB451\uC911\uAC1C",en:"Torrent sculpin",rarity:3,len:[8,17],k:.015,power:.3,speed:.8,stamina:.9,wary:.65,hours:[[17,24],[0,7]],zone:"near",minRod:0,price:34,desc:"\uBA38\uB9AC\uAC00 \uD06C\uACE0 \uB113\uC801\uD55C \uB0C9\uC218\uC131 \uBB3C\uACE0\uAE30. \uB3CC\uACFC \uB611\uAC19\uC740 \uC5BC\uB8E9\uBB34\uB2AC\uB85C \uAC10\uCABD\uAC19\uC774 \uC228\uB294\uB2E4.",shape:{h:.18,w:.18,a:.5,b:.55,ped:.24,tf:.15,asym:-.25,tail:"round",flatHead:!0},colors:{back:"#4a4232",side:"#80745a",belly:"#d4ccb4",fin:"#6a604a"},pattern:{type:"mottle",color:"#1e1a12",alpha:.75,scales:0},fins:{dorsal:[[.25,.4,.1,.02,.6],[.42,.75,.1,.01,.8]],anal:[[.5,.78,.08,.01,.8]]},bigMouth:!0},{id:"kumgang",locs:["valley","glacier"],name:"\uAE08\uAC15\uBAA8\uCE58",en:"Kumgang fat minnow",rarity:3,len:[6,11],k:.01,power:.12,speed:1.6,stamina:.4,wary:.8,hours:[[6,17]],zone:"near",minRod:0,price:38,desc:"\uD574\uBC1C \uB192\uC740 \uACC4\uACE1 \uCD5C\uC0C1\uB958\uC5D0\uB9CC \uC0AC\uB294 \uC791\uC740 \uBCF4\uC11D. \uC606\uAD6C\uB9AC\uC758 \uC8FC\uD669 \uB760 \uB450 \uC904\uC774 \uC601\uB871\uD558\uB2E4.",shape:{h:.2,w:.11,a:.76,b:.64,ped:.24,tf:.18,asym:.03,tail:"fork"},colors:{back:"#4a4a3a",side:"#b0a888",belly:"#f2ece0",fin:"#d08a40"},pattern:{type:"spots",color:"#2a2a20",density:.3,band:"#f08a30",scales:.6},fins:{dorsal:[[.42,.54,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]},metallic:!0},{id:"horse_mackerel",locs:["sea"],name:"\uC804\uAC31\uC774",en:"Japanese jack mackerel",rarity:1,len:[15,40],k:.011,power:.4,speed:1.8,stamina:.7,wary:.3,hours:[[17,24],[0,7]],zone:"mid",minRod:0,price:6,desc:"\uC606\uC904\uC744 \uB530\uB77C \uBC29\uD328 \uBAA8\uC591 \uBE44\uB298(\uBAA8\uBE44\uB298)\uC774 \uC904\uC9C0\uC5B4 \uC788\uB294 \uD68C\uC720\uC5B4. \uBC24 \uBC29\uD30C\uC81C\uC758 \uB2E8\uACE8\uC190\uB2D8.",shape:{h:.24,w:.12,a:.8,b:.6,ped:.12,tf:.2,asym:.04,tail:"fork"},colors:{back:"#3a5a5a",side:"#b8c8c4",belly:"#f6f6f0",fin:"#c8b868"},pattern:{type:"stripe",color:"#8a9a90",alpha:.5,band:"#e8d880",scales:.3},fins:{dorsal:[[.3,.42,.1,.02,.4],[.45,.85,.07,.01,.8]],anal:[[.55,.85,.06,.01,.8]]},metallic:!0},{id:"darkbanded_rf",locs:["sea"],name:"\uBCFC\uB77D",en:"Darkbanded rockfish",rarity:1,len:[12,30],k:.02,power:.35,speed:1,stamina:.8,wary:.35,hours:[[18,24],[0,5]],zone:"near",minRod:0,price:9,desc:"\uB208\uC774 \uCEE4\uB2E4\uB780 \uBC24\uC758 \uBB3C\uACE0\uAE30. \uB2EC \uBC1D\uC740 \uBC24\uC774\uBA74 \uC218\uBA74 \uAC00\uAE4C\uC774 \uB5A0\uC62C\uB77C \uBA39\uC774\uB97C \uCAD3\uB294\uB2E4.",shape:{h:.32,w:.14,a:.8,b:.55,ped:.24,tf:.16,asym:.04,tail:"round"},colors:{back:"#4a4038",side:"#8a7a6a",belly:"#d8ccc0",fin:"#5a4c42"},pattern:{type:"bars",color:"#2a221c",count:5,alpha:.5},fins:{dorsal:[[.2,.55,.14,.01,.6],[.56,.78,.12,.01,.6]],anal:[[.62,.8,.11,.02,.6]]},bigMouth:!0},{id:"greenling",locs:["sea"],name:"\uB178\uB798\uBBF8",en:"Fat greenling",rarity:1,len:[15,35],k:.012,power:.4,speed:1,stamina:.8,wary:.3,hours:[[5,19]],zone:"near",minRod:0,price:7,desc:"\uD574\uC870\uB958 \uC232 \uC0AC\uC774\uB97C \uC5B4\uC2AC\uB801\uAC70\uB9AC\uB294 \uAC08\uC0C9 \uBB3C\uACE0\uAE30. \uBAB8\uBE5B\uC774 \uC0AC\uB294 \uACF3\uC5D0 \uB530\uB77C \uC81C\uAC01\uAC01\uC774\uB2E4.",shape:{h:.22,w:.12,a:.75,b:.6,ped:.24,tf:.15,asym:.03,tail:"round"},colors:{back:"#5a4228",side:"#9a7a50",belly:"#e0ccaa",fin:"#7a5c38"},pattern:{type:"mottle",color:"#3a2616",alpha:.6,scales:.5},fins:{dorsal:[[.15,.95,.09,0,.9]],anal:[[.5,.95,.07,0,.9]]}},{id:"halfbeak",locs:["sea"],name:"\uD559\uACF5\uCE58",en:"Japanese halfbeak",rarity:1,len:[20,40],k:.003,power:.3,speed:1.9,stamina:.5,wary:.4,hours:[[6,17]],zone:"near",minRod:0,price:8,jump:.3,desc:"\uC544\uB798\uD131\uC774 \uBC14\uB298\uCC98\uB7FC \uAE38\uAC8C \uD280\uC5B4\uB098\uC628 \uAC00\uB290\uB2E4\uB780 \uBB3C\uACE0\uAE30. \uC218\uBA74 \uBC14\uB85C \uC544\uB798\uB97C \uB5BC\uC9C0\uC5B4 \uB2E4\uB2CC\uB2E4.",shape:{h:.09,w:.07,a:.7,b:.6,ped:.2,tf:.15,asym:0,tail:"fork",snout:!0},colors:{back:"#2e5a5a",side:"#c4d4d0",belly:"#f8faf8",fin:"#8aa4a0"},pattern:{type:"stripe",color:"#4a7a8a",alpha:.6,scales:0},fins:{dorsal:[[.72,.84,.06,.02,.6]],anal:[[.7,.84,.05,.02,.6]]},metallic:!0},{id:"goby",locs:["sea"],name:"\uBB38\uC808\uB9DD\uB451",en:"Yellowfin goby",rarity:1,len:[10,25],k:.01,power:.2,speed:.9,stamina:.5,wary:.1,hours:[[0,24]],zone:"near",minRod:0,price:4,desc:'"\uB9DD\uB465\uC5B4\uAC00 \uB6F0\uB2C8 \uAF34\uB69C\uAE30\uB3C4 \uB6F4\uB2E4"\uC758 \uADF8 \uB9DD\uB465\uC5B4. \uC544\uBB34 \uBBF8\uB07C\uB098 \uB365\uC11D \uBB34\uB294 \uCD08\uBCF4\uC758 \uCE5C\uAD6C.',shape:{h:.17,w:.14,a:.6,b:.55,ped:.28,tf:.16,asym:-.1,tail:"round",flatHead:!0},colors:{back:"#7a6a4a",side:"#b8a888",belly:"#f0e8d8",fin:"#a8986e"},pattern:{type:"blotch",color:"#4a3e28",alpha:.5,scales:.5},fins:{dorsal:[[.3,.42,.1,.02,.5],[.48,.72,.09,.01,.6]],anal:[[.55,.75,.07,.02,.6]]},bigMouth:!0},{id:"filefish",locs:["sea"],name:"\uC950\uCE58",en:"Thread-sail filefish",rarity:1,len:[12,28],k:.022,power:.3,speed:.8,stamina:.7,wary:.45,hours:[[6,18]],zone:"mid",minRod:0,price:7,desc:"\uC791\uC740 \uC785\uC73C\uB85C \uBBF8\uB07C\uB9CC \uC3D9\uC3D9 \uBE7C\uBA39\uB294 \uBBF8\uB07C \uB3C4\uB451. \uAC00\uC8FD\uC774 \uC0AC\uD3EC\uCC98\uB7FC \uAE4C\uB04C\uAE4C\uB04C\uD558\uB2E4.",shape:{h:.48,w:.09,a:.75,b:.55,ped:.18,tf:.16,asym:0,tail:"round"},colors:{back:"#6a5a40",side:"#a89474",belly:"#e0d4c0",fin:"#c0a870"},pattern:{type:"mottle",color:"#4a3a24",alpha:.5,scales:0},fins:{dorsal:[[.22,.27,.16,.03,.3],[.5,.82,.1,0,.8]],anal:[[.5,.82,.09,0,.8]]}},{id:"mullet",locs:["sea"],name:"\uC22D\uC5B4",en:"Flathead grey mullet",rarity:2,len:[30,75],k:.011,power:.85,speed:1.4,stamina:1.1,wary:.6,hours:[[5,18]],zone:"near",minRod:0,price:7,jump:.55,desc:'"\uC22D\uC5B4\uAC00 \uB6F0\uB2C8 \uB9DD\uB465\uC5B4\uB3C4 \uB6F4\uB2E4". \uC218\uBA74 \uC704\uB85C \uD798\uCC28\uAC8C \uB6F0\uC5B4\uC624\uB974\uB294 \uC740\uD68C\uC0C9 \uBB3C\uACE0\uAE30.',shape:{h:.21,w:.14,a:.78,b:.62,ped:.22,tf:.17,asym:0,tail:"fork",flatHead:!0},colors:{back:"#3e4a52",side:"#a8b2b6",belly:"#f2f2ee",fin:"#6a767c"},pattern:{type:"stripe",color:"#5a6a74",alpha:.45,scales:1.2},fins:{dorsal:[[.36,.44,.1,.03,.3],[.6,.7,.09,.03,.3]],anal:[[.62,.74,.08,.03,.4]]}},{id:"spanish_mackerel",locs:["sea"],name:"\uC0BC\uCE58",en:"Japanese Spanish mackerel",rarity:2,len:[50,100],k:.006,power:1,speed:2,stamina:.9,wary:.35,hours:[[5,11],[15,19]],zone:"far",minRod:1,price:9,desc:"\uB0A0\uCE74\uB85C\uC6B4 \uC774\uBE68\uB85C \uC904\uC744 \uB04A\uC5B4 \uBA39\uB294 \uACE0\uC18D \uC0AC\uB0E5\uAFBC. \uC740\uBE5B \uC606\uAD6C\uB9AC\uC5D0 \uD68C\uC0C9 \uC810\uC774 \uC904\uC9C0\uC5B4 \uC788\uB2E4.",shape:{h:.16,w:.1,a:.78,b:.62,ped:.1,tf:.18,asym:0,tail:"fork"},colors:{back:"#2a4a6a",side:"#b8c4cc",belly:"#f6f6f4",fin:"#4a5a6a"},pattern:{type:"spots",color:"#5a6a7a",density:.35,scales:0},fins:{dorsal:[[.3,.5,.08,.01,.6],[.6,.68,.07,.02,.4]],anal:[[.6,.68,.06,.02,.4]]},bigMouth:!0,metallic:!0},{id:"cutlass",locs:["sea"],name:"\uAC08\uCE58",en:"Largehead hairtail",rarity:2,len:[60,140],k:8e-4,power:.7,speed:1.3,stamina:.9,wary:.4,hours:[[19,24],[0,4]],zone:"far",minRod:1,price:18,desc:"\uCE7C\uCC98\uB7FC \uB0A9\uC791\uD558\uACE0 \uAE34 \uC740\uBE5B \uBAB8. \uBC24\uBC14\uB2E4\uC5D0\uC11C \uBA38\uB9AC\uB97C \uC704\uB85C \uC138\uC6B4 \uCC44 \uC11C\uC11C \uD5E4\uC5C4\uCE5C\uB2E4.",shape:{h:.08,w:.035,a:.6,b:.3,ped:.5,tf:0,asym:0,tail:"none"},colors:{back:"#b8c4cc",side:"#e4ecf0",belly:"#f8fafc",fin:"#d8e0e4"},pattern:{type:"none",scales:0},fins:{dorsal:[[.1,1,.04,0,1]],anal:[[.4,1,.015,0,1]]},bigMouth:!0,metallic:!0,swimEel:.8},{id:"stone_flounder",locs:["sea"],name:"\uB3C4\uB2E4\uB9AC",en:"Marbled flounder",rarity:2,len:[20,45],k:.014,power:.6,speed:.8,stamina:1,wary:.5,hours:[[5,18]],zone:"mid",minRod:0,price:12,desc:'"\uBD04 \uB3C4\uB2E4\uB9AC, \uAC00\uC744 \uC804\uC5B4". \uAD11\uC5B4\uC640 \uBC18\uB300\uB85C \uB208\uC774 \uBAB8 \uC624\uB978\uCABD\uC5D0 \uBAB0\uB9B0 \uAC00\uC790\uBBF8\uB958.',shape:{h:.48,w:.06,a:.88,b:.5,ped:.18,tf:.13,asym:0,tail:"round",flat:!0},colors:{back:"#7a6a4a",side:"#8a7a58",belly:"#f4f2ec",fin:"#7a6a4a"},pattern:{type:"spots",color:"#e8dcc0",density:.3,scales:0},fins:{dorsal:[[.1,.96,.06,0,1]],anal:[[.32,.96,.06,0,1]]}},{id:"opaleye",locs:["sea"],name:"\uBCB5\uC5D0\uB3D4",en:"Largescale blackfish",rarity:2,len:[20,55],k:.022,power:.95,speed:1.2,stamina:1.3,wary:.8,hours:[[5,10],[16,20]],zone:"near",minRod:1,price:15,desc:"\uAC70\uCE5C \uD30C\uB3C4\uC758 \uAC2F\uBC14\uC704\uC5D0 \uC0AC\uB294 \uAC80\uD478\uB978 \uBB3C\uACE0\uAE30. \uC608\uBBFC\uD574\uC11C \uBC11\uBC25 \uC5C6\uC774\uB294 \uC5BC\uAD74\uB3C4 \uBCF4\uAE30 \uD798\uB4E4\uB2E4.",shape:{h:.38,w:.14,a:.85,b:.55,ped:.22,tf:.16,asym:.04,tail:"fork"},colors:{back:"#1e2a30",side:"#3a4a52",belly:"#7a8a90",fin:"#1a2228"},pattern:{type:"none",scales:1.3},fins:{dorsal:[[.25,.75,.12,.01,.6]],anal:[[.62,.8,.1,.02,.5]]},metallic:!0},{id:"yellowtail",locs:["sea"],name:"\uBC29\uC5B4",en:"Japanese amberjack",rarity:3,len:[50,110],k:.012,power:1.5,speed:1.9,stamina:1.5,wary:.35,hours:[[5,11],[14,18]],zone:"far",minRod:2,price:14,desc:"\uB178\uB780 \uC904\uC774 \uC606\uAD6C\uB9AC\uB97C \uAC00\uB85C\uC9C0\uB974\uB294 \uACA8\uC6B8 \uBC14\uB2E4\uC758 \uC655\uC790. \uC21C\uAC04 \uAC00\uC18D\uB825\uC774 \uC5C4\uCCAD\uB098\uB2E4.",shape:{h:.23,w:.14,a:.85,b:.58,ped:.12,tf:.2,asym:.04,tail:"fork"},colors:{back:"#2a4a62",side:"#b0bcc4",belly:"#f4f4f0",fin:"#c8b040"},pattern:{type:"spots",color:"#2a4a62",density:.02,band:"#f0d040",scales:.3},fins:{dorsal:[[.3,.38,.06,.02,.4],[.42,.85,.08,.01,.8]],anal:[[.6,.85,.07,.01,.8]]},metallic:!0},{id:"beakfish",locs:["sea"],name:"\uB3CC\uB3D4",en:"Striped beakfish",rarity:3,len:[25,65],k:.024,power:1.3,speed:1.1,stamina:1.5,wary:.7,hours:[[6,17]],zone:"near",minRod:2,price:28,desc:'\uC77C\uACF1 \uC904\uC758 \uAC80\uC740 \uB760\uB97C \uB450\uB978 "\uAC2F\uBC14\uC704\uC758 \uC81C\uC655". \uBD80\uB9AC \uAC19\uC740 \uC774\uBE68\uB85C \uC131\uAC8C\uB3C4 \uAE68 \uBA39\uB294\uB2E4.',shape:{h:.42,w:.14,a:.85,b:.55,ped:.22,tf:.16,asym:.05,tail:"round"},colors:{back:"#5a6470",side:"#d8dcd8",belly:"#f0f0ea",fin:"#3a3e44"},pattern:{type:"bars",color:"#1a1c20",count:7,alpha:.9},fins:{dorsal:[[.25,.8,.12,.01,.7]],anal:[[.62,.82,.1,.02,.6]]}},{id:"grouper",locs:["sea"],name:"\uBD89\uBC14\uB9AC",en:"Red spotted grouper",rarity:3,len:[25,60],k:.018,power:1.25,speed:1,stamina:1.4,wary:.6,hours:[[0,24]],zone:"far",minRod:2,price:48,desc:"\uBC14\uC704 \uAD74\uC5D0 \uC228\uC5B4 \uC0AC\uB294 \uADC0\uD55C \uBC14\uB9AC\uACFC \uBB3C\uACE0\uAE30. \uAC78\uB9AC\uBA74 \uAD74\uB85C \uD30C\uACE0\uB4E4\uC5B4 \uC904\uC744 \uB04A\uB294\uB2E4.",shape:{h:.3,w:.15,a:.82,b:.56,ped:.26,tf:.15,asym:.04,tail:"round"},colors:{back:"#9a5a3a",side:"#d0905a",belly:"#f2d4b0",fin:"#c07a4a"},pattern:{type:"spots",color:"#c0402a",density:.8},fins:{dorsal:[[.22,.8,.12,.01,.7]],anal:[[.62,.8,.1,.02,.6]]},bigMouth:!0},{id:"croaker",locs:["sea"],name:"\uBBFC\uC5B4",en:"Brown croaker",rarity:3,len:[50,110],k:.011,power:1.35,speed:1,stamina:1.5,wary:.5,hours:[[17,24],[0,5]],zone:"far",minRod:2,price:22,desc:'"\uBC31\uC131\uC758 \uBB3C\uACE0\uAE30"\uB77C \uBD88\uB9B0 \uC5EC\uB984 \uBCF4\uC591\uC2DD. \uBD80\uB808\uB85C "\uBD80\uC6B1\uBD80\uC6B1" \uC18C\uB9AC\uB97C \uB0B8\uB2E4.',shape:{h:.24,w:.14,a:.8,b:.6,ped:.2,tf:.16,asym:.04,tail:"round"},colors:{back:"#5a5448",side:"#a49c88",belly:"#ece4d0",fin:"#8a7e64"},pattern:{type:"none",scales:1.1},fins:{dorsal:[[.3,.45,.12,.02,.5],[.46,.85,.09,.01,.8]],anal:[[.66,.78,.08,.02,.5]]},bigMouth:!0,metallic:!0},{id:"stickleback",locs:["glacier"],name:"\uD070\uAC00\uC2DC\uACE0\uAE30",en:"Threespine stickleback",rarity:1,len:[5,10],k:.01,power:.08,speed:1.2,stamina:.3,wary:.3,hours:[[6,18]],zone:"near",minRod:0,price:5,desc:"\uB4F1\uC5D0 \uAC00\uC2DC \uC138 \uAC1C\uB97C \uC138\uC6B4 \uC791\uC740 \uBB3C\uACE0\uAE30. \uC218\uCEF7\uC774 \uC218\uCD08\uB85C \uB465\uC9C0\uB97C \uC9D3\uACE0 \uC54C\uC744 \uC9C0\uD0A8\uB2E4.",shape:{h:.24,w:.1,a:.76,b:.6,ped:.14,tf:.18,asym:.04,tail:"round"},colors:{back:"#3a5048",side:"#a8b8a8",belly:"#e08a6a",fin:"#8a9a8a"},pattern:{type:"bars",color:"#2a3a32",count:6,alpha:.3,scales:0},fins:{dorsal:[[.25,.28,.12,.03,.1],[.35,.38,.12,.03,.1],[.55,.75,.08,.01,.6]],anal:[[.58,.76,.07,.01,.6]]}},{id:"amur_minnow",locs:["glacier","valley"],name:"\uBC84\uB4E4\uAC1C",en:"Amur minnow",rarity:1,len:[8,15],k:.01,power:.14,speed:1.3,stamina:.5,wary:.5,hours:[[5,19]],zone:"near",minRod:0,price:5,desc:"\uBC84\uB4E4\uCE58\uB97C \uB2EE\uC558\uC9C0\uB9CC \uB354 \uCC28\uAC00\uC6B4 \uBB3C\uC5D0 \uC0B0\uB2E4. \uC606\uAD6C\uB9AC\uC758 \uAC80\uC740 \uC904\uACFC \uC794\uC810\uC774 \uD2B9\uC9D5.",shape:{h:.2,w:.12,a:.75,b:.65,ped:.25,tf:.18,asym:.03,tail:"fork"},colors:{back:"#4e5440",side:"#9ca084",belly:"#ece8d8",fin:"#80846a"},pattern:{type:"stripe",color:"#262a1c",alpha:.6,scales:.4},fins:{dorsal:[[.42,.56,.12,.03,.35]],anal:[[.62,.76,.09,.03,.35]]}},{id:"perch",locs:["glacier"],name:"\uC720\uB7FD\uD37C\uCE58",en:"European perch",rarity:1,len:[12,35],k:.015,power:.35,speed:1.1,stamina:.8,wary:.3,hours:[[6,19]],zone:"mid",minRod:0,price:7,desc:"\uCD08\uB85D \uBAB8\uC5D0 \uAC80\uC740 \uC138\uB85C\uB760, \uC8FC\uD669 \uBC30\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uC120\uBA85\uD55C \uBD81\uBC29\uC758 \uB18D\uC5B4. \uC5BC\uC74C \uBC11\uC5D0\uC11C\uB3C4 \uC798 \uBB38\uB2E4.",shape:{h:.3,w:.13,a:.82,b:.58,ped:.22,tf:.16,asym:.08,tail:"fork"},colors:{back:"#3a4a28",side:"#a0a860",belly:"#eee8c8",fin:"#e07030"},pattern:{type:"bars",color:"#1e2614",count:6,alpha:.75},fins:{dorsal:[[.25,.5,.14,.01,.5],[.52,.72,.11,.01,.6]],anal:[[.62,.78,.1,.02,.6]]}},{id:"whitefish",locs:["glacier"],name:"\uD770\uC1A1\uC5B4",en:"Lake whitefish",rarity:1,len:[25,55],k:.011,power:.5,speed:1.2,stamina:.9,wary:.5,hours:[[0,24]],zone:"far",minRod:0,price:9,desc:"\uC791\uC740 \uC785\uACFC \uC740\uBE5B \uD070 \uBE44\uB298\uC744 \uAC00\uC9C4 \uB0C9\uC218\uC131 \uC5F0\uC5B4\uACFC. \uC5BC\uC74C\uD638\uC218 \uAE4A\uC740 \uACF3\uC5D0 \uBB34\uB9AC\uB97C \uC9D3\uB294\uB2E4.",shape:{h:.24,w:.12,a:.8,b:.6,ped:.2,tf:.18,asym:.06,tail:"fork"},colors:{back:"#5a6a6a",side:"#d0d8d8",belly:"#fafaf8",fin:"#a8b4b4"},pattern:{type:"none",scales:1.2},fins:{dorsal:[[.38,.5,.13,.03,.4]],anal:[[.64,.76,.08,.03,.4]],adipose:!0},metallic:!0},{id:"lamprey",locs:["glacier","valley"],name:"\uCE60\uC131\uC7A5\uC5B4",en:"Arctic lamprey",rarity:2,len:[30,60],k:.002,power:.5,speed:.9,stamina:1,wary:.5,hours:[[20,24],[0,5]],zone:"far",minRod:0,price:18,desc:"\uD131 \uC5C6\uC774 \uBE68\uD310 \uC785\uC744 \uAC00\uC9C4 \uACE0\uB300 \uC5B4\uB958. \uB208 \uB4A4\uC758 \uC77C\uACF1 \uAC1C \uC544\uAC00\uBBF8\uAD6C\uBA4D\uC774 \uBCC4\uCC98\uB7FC \uBCF4\uC778\uB2E4.",shape:{h:.07,w:.07,a:.45,b:.25,ped:.35,tf:0,asym:0,tail:"none"},colors:{back:"#3a3a30",side:"#6a6a58",belly:"#d0ccb8",fin:"#5a5a48"},pattern:{type:"none",scales:0,gillSpot:"#d8d4c0"},fins:{dorsal:[[.6,.75,.04,0,.8],[.78,1,.04,0,1]],anal:[[.9,1,.02,0,1]]},swimEel:1},{id:"burbot",locs:["glacier"],name:"\uBAA8\uCE90",en:"Burbot",rarity:2,len:[30,80],k:.006,power:.8,speed:.8,stamina:1.2,wary:.3,hours:[[18,24],[0,7]],zone:"far",minRod:1,price:14,desc:"\uBBFC\uBB3C\uC5D0 \uC0AC\uB294 \uC720\uC77C\uD55C \uB300\uAD6C \uBB34\uB9AC. \uD55C\uACA8\uC6B8 \uC5BC\uC74C \uBC11\uC5D0\uC11C \uC54C\uC744 \uB0B3\uB294 \uCD94\uC704\uC758 \uBB3C\uACE0\uAE30.",shape:{h:.14,w:.13,a:.55,b:.45,ped:.3,tf:.12,asym:-.1,tail:"round",flatHead:!0},colors:{back:"#4a4a30",side:"#8a8456",belly:"#e0dcc0",fin:"#6a6440"},pattern:{type:"mottle",color:"#24220e",alpha:.7,scales:0},fins:{dorsal:[[.3,.42,.06,.01,.6],[.45,.98,.06,0,1]],anal:[[.5,.98,.05,0,1]]},barbels:{n:1,len:.06,under:!0},swimEel:.4},{id:"grayling",locs:["glacier","valley"],name:"\uC0AC\uB8E8\uAE30",en:"Arctic grayling",rarity:2,len:[25,50],k:.01,power:.6,speed:1.5,stamina:.9,wary:.6,hours:[[5,20]],zone:"mid",minRod:0,price:16,jump:.25,desc:"\uB3DB\uCC98\uB7FC \uCEE4\uB2E4\uB780 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uC5D0 \uBCF4\uB78F\uBE5B \uC810\uC774 \uBC15\uD78C \uBD81\uBC29 \uACC4\uACE1\uC758 \uADC0\uC871.",shape:{h:.22,w:.12,a:.78,b:.62,ped:.2,tf:.17,asym:.04,tail:"fork"},colors:{back:"#4a4a5a",side:"#b0b0bc",belly:"#f0eef0",fin:"#8a6a9a"},pattern:{type:"spots",color:"#2a2a3a",density:.15,band:"#c0a0d0",scales:1},fins:{dorsal:[[.25,.6,.22,.02,.7]],anal:[[.64,.76,.08,.03,.4]],adipose:!0},metallic:!0},{id:"taimen",locs:["glacier"],name:"\uC790\uCE58",en:"Siberian taimen",rarity:3,len:[60,150],k:.009,power:1.9,speed:1.6,stamina:1.8,wary:.55,hours:[[17,24],[0,8]],zone:"far",minRod:3,price:18,jump:.2,desc:"\uC138\uACC4\uC5D0\uC11C \uAC00\uC7A5 \uD070 \uC5F0\uC5B4\uACFC \uBB3C\uACE0\uAE30. \uBD89\uC740 \uAF2C\uB9AC\uB97C \uD718\uB450\uB974\uBA70 \uC950\uB3C4 \uD1B5\uC9F8\uB85C \uC0BC\uD0A8\uB2E4.",shape:{h:.19,w:.13,a:.78,b:.6,ped:.22,tf:.16,asym:.03,tail:"fork"},colors:{back:"#3a4038",side:"#8a8c78",belly:"#e8e2d0",fin:"#b0503a"},pattern:{type:"spots",color:"#1a1a14",density:.4,band:"#b8705a"},fins:{dorsal:[[.38,.5,.11,.03,.4]],anal:[[.63,.76,.09,.03,.4]],adipose:!0},bigMouth:!0},{id:"lake_trout",locs:["glacier"],name:"\uD638\uC218\uC1A1\uC5B4",en:"Lake trout",rarity:3,len:[40,100],k:.011,power:1.4,speed:1.3,stamina:1.6,wary:.5,hours:[[0,24]],zone:"far",minRod:2,price:20,desc:"\uC218\uC2EC \uAE4A\uC740 \uC5BC\uC74C\uD638\uC218\uC758 \uD130\uC90F\uB300\uAC10. \uD68C\uB179\uC0C9 \uBAB8\uC5D0 \uC5F0\uD55C \uBC18\uC810\uC774 \uB208\uC1A1\uC774\uCC98\uB7FC \uD769\uC5B4\uC838 \uC788\uB2E4.",shape:{h:.22,w:.13,a:.8,b:.6,ped:.2,tf:.17,asym:.04,tail:"fork"},colors:{back:"#2e3e3a",side:"#7a8a84",belly:"#ece8e0",fin:"#5a6a64"},pattern:{type:"spots",color:"#d8e0d4",density:.9},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}},{id:"ice_goby",locs:["glacier"],name:"\uC5BC\uC74C\uB9DD\uB451",en:"Ice goby",rarity:2,len:[6,14],k:.01,power:.12,speed:.9,stamina:.4,wary:.2,hours:[[0,24]],zone:"near",minRod:0,price:10,desc:"\uBAB8\uC774 \uAC70\uC758 \uD22C\uBA85\uD574 \uB0B4\uC7A5\uC774 \uBE44\uCCD0 \uBCF4\uC774\uB294 \uC791\uC740 \uB9DD\uB451\uC5B4. \uBD04\uC774\uBA74 \uC5BC\uC74C \uB179\uC740 \uAC1C\uC6B8\uB85C \uC62C\uB77C\uC628\uB2E4.",shape:{h:.15,w:.12,a:.65,b:.58,ped:.26,tf:.16,asym:-.05,tail:"round"},colors:{back:"#c8d0cc",side:"#e4ece8",belly:"#f8faf8",fin:"#dce4e0"},pattern:{type:"spots",color:"#8a9490",density:.15,scales:0},fins:{dorsal:[[.4,.52,.08,.02,.5],[.56,.74,.08,.01,.6]],anal:[[.58,.74,.06,.02,.6]]},metallic:!0},{id:"char_dolly",locs:["glacier","valley"],name:"\uD64D\uC1A1\uC5B4",en:"Dolly Varden",rarity:2,len:[20,50],k:.011,power:.65,speed:1.4,stamina:.9,wary:.55,hours:[[4,11],[15,21]],zone:"mid",minRod:0,price:15,desc:"\uBD84\uD64D\uBE5B \uC810\uC774 \uD769\uBFCC\uB824\uC9C4 \uACE4\uB4E4\uB9E4\uAE30\uC758 \uC0AC\uCD0C. \uC9C0\uB290\uB7EC\uBBF8 \uC55E \uAC00\uC7A5\uC790\uB9AC\uAC00 \uD558\uC597\uAC8C \uBE5B\uB09C\uB2E4.",shape:{h:.22,w:.13,a:.8,b:.6,ped:.22,tf:.17,asym:.04,tail:"fork"},colors:{back:"#40504a",side:"#98a49a",belly:"#f2e6dc",fin:"#c87a5a"},pattern:{type:"spots",color:"#f0a0a8",density:.55},fins:{dorsal:[[.38,.52,.12,.03,.4]],anal:[[.63,.77,.09,.03,.4]],adipose:!0}}],tn=[{id:0,tier:0,lv:1,len:2.4,name:"\uB300\uB098\uBB34 \uB09A\uC2EF\uB300",power:1,reel:2.4,tolerance:.55,price:0,color:"#c8a45a",desc:"\uAC00\uBCCD\uACE0 \uC190\uB9DB\uC774 \uC88B\uC740 \uC785\uBB38\uC6A9."},{id:1,tier:1,lv:1,len:2.5,name:"\uCE74\uBCF8 \uB09A\uC2EF\uB300",power:1.6,reel:3,tolerance:.7,price:250,color:"#2b2f36",desc:"\uC789\uC5B4\xB7\uC1A1\uC5B4\uB3C4 \uC0C1\uB300\uD560 \uC218 \uC788\uB294 \uD2BC\uD2BC\uD55C \uB09A\uC2EF\uB300.",skill:{id:"hold",name:"\uAC15\uCCA0 \uBC84\uD2F0\uAE30",icon:"\u{1F6E1}\uFE0F",color:"#7fc8ff",dur:4,cd:18,desc:"4\uCD08 \uB3D9\uC548 \uC904\uC774 \uC808\uB300 \uB04A\uC5B4\uC9C0\uC9C0 \uC54A\uACE0 \uC7A5\uB825\uC774 30% \uB0AE\uC544\uC9C4\uB2E4"}},{id:2,tier:2,lv:5,len:2.3,metal:.5,name:"\uD504\uB85C \uB8E8\uC5B4\uB300",power:2.4,reel:3.6,tolerance:.85,price:900,color:"#1f4fa0",desc:"\uB300\uBB3C \uC804\uC6A9. \uAC15\uD55C \uB4DC\uB799\uACFC \uBE60\uB978 \uB9B4.",skill:{id:"reel",name:"\uD30C\uC6CC \uB9B4\uB9C1",icon:"\u26A1",color:"#ffe066",dur:3,cd:16,desc:"3\uCD08 \uB3D9\uC548 \uB9B4\uC774 \uC800\uC808\uB85C 2.5\uBC30 \uBE60\uB974\uAC8C \uAC10\uAE30\uACE0 \uBB3C\uACE0\uAE30 \uD798\uC744 \uBE7C\uC557\uB294\uB2E4"}},{id:3,tier:3,lv:15,len:2.7,metal:.8,glow:"#a06a00",name:"\uC804\uC124\uC758 \uB09A\uC2EF\uB300",power:3.6,reel:4.2,tolerance:1,price:3e3,color:"#d4a017",desc:"\uCCA0\uAC11\uC0C1\uC5B4\uB3C4 \uB04C\uC5B4\uB0BC \uC218 \uC788\uB294 \uAFC8\uC758 \uC7A5\uBE44.",skill:{id:"dragon",name:"\uC6A9\uC758 \uC77C\uACA9",icon:"\u{1F409}",color:"#ff9a3a",dur:2.5,cd:24,desc:"\uBB3C\uACE0\uAE30 \uCCB4\uB825 35%\uB97C \uB2E8\uC228\uC5D0 \uBE7C\uC557\uACE0 8m \uB04C\uC5B4\uB2F9\uAE34\uB2E4. 2.5\uCD08 \uB3D9\uC548 \uBB3C\uACE0\uAE30\uAC00 \uAE30\uC808\uD55C\uB2E4"}}];tn.push({id:4,tier:0,lv:3,len:2.6,name:"\uC720\uB9AC\uC12C\uC720 \uB09A\uC2EF\uB300",power:1.25,reel:2.5,tolerance:.85,price:450,color:"#e8e2c8",desc:"\uC798 \uD718\uC5B4\uC11C \uC6EC\uB9CC\uD574\uC120 \uBD80\uB7EC\uC9C0\uC9C0 \uC54A\uB294 \uC9C8\uAE34 \uB09A\uC2EF\uB300. \uCD08\uBCF4\uC758 \uC2E4\uC218\uB97C \uBC1B\uC544 \uC900\uB2E4.",skill:{id:"heal",name:"\uC904 \uBCF5\uC6D0",icon:"\u{1FA79}",color:"#8fffb0",dur:.8,cd:14,desc:"\uC313\uC778 \uC904 \uC190\uC0C1\uC744 \uBAA8\uB450 \uC5C6\uC560\uACE0 \uC7A5\uB825\uC744 \uC548\uC804\uD55C \uCD08\uB85D\uC0C9\uC73C\uB85C \uB418\uB3CC\uB9B0\uB2E4"}},{id:5,tier:1,lv:6,len:2.8,name:"\uACC4\uB958 \uD50C\uB77C\uC774 \uB09A\uC2EF\uB300",power:1.4,reel:3.5,tolerance:.68,price:1200,color:"#5a7a4a",desc:"\uAC00\uB298\uACE0 \uAE34 \uACC4\uACE1\uC6A9 \uB09A\uC2EF\uB300. \uB9B4\uC774 \uBE60\uB974\uACE0 \uC190\uB9DB\uC774 \uC608\uBBFC\uD558\uB2E4.",skill:{id:"calm",name:"\uC794\uC794\uD55C \uBB3C\uACB0",icon:"\u{1F343}",color:"#9fe870",dur:4.5,cd:15,desc:"4.5\uCD08 \uB3D9\uC548 \uBB3C\uACE0\uAE30\uAC00 \uCC28\uBD84\uD574\uC838 \uB3C4\uB9DD\uCE58\uC9C0\uB3C4, \uC606\uC73C\uB85C \uAEBE\uC9C0\uB3C4 \uC54A\uB294\uB2E4"}},{id:6,tier:2,lv:10,len:3,name:"\uC6D0\uD22C \uC11C\uD504 \uB09A\uC2EF\uB300",power:2.1,reel:3.2,tolerance:.85,price:1800,color:"#d8452a",desc:"\uBA40\uB9AC \uB358\uC9C0\uB294 \uBC14\uB2E4\uC6A9 \uC7A5\uB300. \uAD75\uC740 \uC904\uB85C \uD798\uAECF \uB04C\uC5B4\uB0B8\uB2E4.",skill:{id:"magnet",name:"\uAC15\uC81C \uD68C\uC218",icon:"\u{1F9F2}",color:"#ff7a5a",dur:.6,cd:9,desc:"\uC904\uC744 \uD55C \uBC88\uC5D0 5m \uB04C\uC5B4\uB2F9\uAE34\uB2E4. \uC7AC\uC0AC\uC6A9\uC774 \uC9E7\uB2E4"}},{id:7,tier:2,lv:18,len:1.9,metal:.4,name:"\uC2EC\uD574 \uC9C0\uAE45 \uB09A\uC2EF\uB300",power:2.9,reel:3.4,tolerance:.92,price:4500,color:"#1a3a7a",desc:"\uC9E7\uACE0 \uAD75\uC740 \uBC30\uB09A\uC2DC\uC6A9. \uAE4A\uC740 \uACF3\uC758 \uB300\uBB3C\uC744 \uB4E4\uC5B4 \uC62C\uB9B0\uB2E4.",skill:{id:"tide",name:"\uBC00\uBB3C \uAC10\uAE30",icon:"\u{1F30A}",color:"#4ab0ff",dur:5,cd:22,desc:"5\uCD08 \uB3D9\uC548 \uB9B4\uC774 1.8\uBC30 \uBE68\uB77C\uC9C0\uACE0 \uBB3C\uACE0\uAE30\uAC00 \uCC28\uACE0 \uB098\uAC00\uB294 \uC904\uC774 \uC808\uBC18\uC73C\uB85C \uC900\uB2E4"}},{id:8,tier:3,lv:24,len:2.6,metal:.6,glow:"#3a7ab0",name:"\uBE59\uACB0\uC758 \uB09A\uC2EF\uB300",power:3,reel:3.8,tolerance:.95,price:6e3,color:"#bfe8ff",desc:"\uBE59\uD558 \uC18D\uC5D0\uC11C \uBC1C\uACAC\uB41C \uC5BC\uC74C\uBE5B \uB09A\uC2EF\uB300. \uC190\uC7A1\uC774\uAC00 \uB298 \uCC28\uAC11\uB2E4.",skill:{id:"freeze",name:"\uBE59\uACB0",icon:"\u2744\uFE0F",color:"#aee8ff",dur:3.5,cd:18,desc:"\uBB3C\uACE0\uAE30\uB97C 3.5\uCD08 \uB3D9\uC548 \uC5BC\uB824 \uAF3C\uC9DD \uBABB \uD558\uAC8C \uD558\uACE0 \uCCB4\uB825 12%\uB97C \uAE4E\uB294\uB2E4"}},{id:9,tier:3,lv:32,len:2.7,metal:.7,glow:"#5a40c0",name:"\uB1CC\uC2E0\uC758 \uB09A\uC2EF\uB300",power:3.8,reel:4.4,tolerance:1,price:12e3,color:"#6a4ad8",desc:"\uBC88\uAC1C\uB97C \uB9DE\uACE0\uB3C4 \uBA40\uCA61\uD588\uB2E4\uB294 \uBCF4\uB78F\uBE5B \uB09A\uC2EF\uB300. \uC904 \uB05D\uC774 \uCC0C\uB9BF\uD558\uB2E4.",skill:{id:"thunder",name:"\uCC9C\uB465 \uB099\uB8B0",icon:"\u{1F329}\uFE0F",color:"#c8a0ff",dur:1.2,cd:16,desc:"\uBC88\uAC1C\uB85C \uBB3C\uACE0\uAE30 \uCCB4\uB825 25%\uB97C \uAE4E\uACE0 \uC7A0\uAE50 \uAE30\uC808\uC2DC\uD0A8\uB2E4"}},{id:10,tier:3,lv:40,len:2.8,metal:.5,glow:"#c03a00",name:"\uBD88\uC0AC\uC870 \uB09A\uC2EF\uB300",power:4.2,reel:4.8,tolerance:1.1,price:25e3,color:"#ff6a2a",desc:"\uBD88\uAF43 \uAE43\uD138\uB85C \uAC10\uC2FC \uB09A\uC2EF\uB300. \uC904\uC774 \uB04A\uC5B4\uC838\uB3C4 \uB2E4\uC2DC \uC774\uC5B4\uC9C4\uB2E4\uB294 \uC804\uC124\uC774 \uC788\uB2E4.",skill:{id:"phoenix",name:"\uBD88\uC0AC\uC870\uC758 \uAC00\uD638",icon:"\u{1F525}",color:"#ff8a3a",dur:6,cd:28,desc:"6\uCD08 \uB3D9\uC548 \uC904\uC774 \uB04A\uC5B4\uC9C0\uC9C0 \uC54A\uACE0 \uC7A5\uB825\uC774 \uC800\uC808\uB85C \uCD08\uB85D\uC0C9\uC5D0 \uBA38\uBB3C\uBA70 \uB9B4\uC774 1.5\uBC30 \uBE68\uB77C\uC9C4\uB2E4"}},{id:11,tier:3,lv:50,len:3,metal:1,glow:"#b08000",name:"\uD669\uAE08 \uC655\uC758 \uB09A\uC2EF\uB300",power:5,reel:5.2,tolerance:1.2,price:6e4,color:"#ffd24a",desc:"\uC804\uC124\uC758 \uB09A\uC2DC\uC655\uC774 \uC4F0\uB358 \uC21C\uAE08 \uB09A\uC2EF\uB300. \uBAA8\uB4E0 \uBB3C\uACE0\uAE30\uAC00 \uACE0\uAC1C\uB97C \uC219\uC778\uB2E4.",skill:{id:"king",name:"\uC655\uC758 \uC704\uC5C4",icon:"\u{1F451}",color:"#ffe07a",dur:2.5,cd:30,desc:"\uBB3C\uACE0\uAE30 \uCCB4\uB825 50%\uB97C \uBE7C\uC557\uACE0 10m \uB04C\uC5B4\uB2F9\uAE34 \uB4A4 2.5\uCD08 \uB3D9\uC548 \uAE30\uC808\uC2DC\uD0A8\uB2E4"}});function nd(i){return tn[i]&&tn[i].tier||0}function id(i,e){return i.hours.some(([t,n])=>e>=t&&e<n)}var Js=[{id:"soyang",name:"\uCD98\uCC9C \uC18C\uC591\uD638",lat:37.946,lon:127.819,r:7,fish:"koi",loc:"lake",story:"\uB310 \uC544\uB798 \uAC00\uC7A5 \uAE4A\uC740 \uBB3C\uC18D\uC5D0 \uD669\uAE08\uBE5B \uBE44\uB298\uC774 \uBC88\uB729\uC778\uB2E4\uB294 \uC804\uC124\uC774 \uC788\uB2E4."},{id:"baekcheon",name:"\uBD09\uD654 \uBC31\uCC9C\uACC4\uACE1",lat:36.959,lon:128.948,r:7,fish:"lenok",loc:"valley",story:"\uCC9C\uC5F0\uAE30\uB150\uBB3C \uC5F4\uBAA9\uC5B4\uAC00 \uC0AC\uB294 \uAC00\uC7A5 \uB0A8\uCABD\uC758 \uCC28\uAC00\uC6B4 \uACC4\uACE1."},{id:"namdaecheon",name:"\uC591\uC591 \uB0A8\uB300\uCC9C",lat:38.071,lon:128.628,r:7,fish:"salmon",loc:"sea",story:"\uAC00\uC744\uC774\uBA74 \uD0DC\uC5B4\uB09C \uAC15\uC744 \uCC3E\uC544 \uC5F0\uC5B4 \uB5BC\uAC00 \uAC70\uC2AC\uB7EC \uC624\uB978\uB2E4."},{id:"seogwipo",name:"\uC81C\uC8FC \uC11C\uADC0\uD3EC \uC55E\uBC14\uB2E4",lat:33.239,lon:126.561,r:12,fish:"tuna",loc:"sea",story:"\uCFE0\uB85C\uC2DC\uC624 \uB09C\uB958\uB97C \uD0C0\uACE0 \uAC70\uB300\uD55C \uCC38\uB2E4\uB791\uC5B4\uAC00 \uC9C0\uB098\uAC04\uB2E4."},{id:"hwacheon",name:"\uD654\uCC9C \uC5BC\uC74C\uBC8C\uD310",lat:38.106,lon:127.708,r:7,fish:"sturgeon",loc:"glacier",story:"\uAF41\uAF41 \uC5B8 \uAC15 \uC544\uB798, 1\uC5B5 \uB144\uC744 \uC0B4\uC544\uC628 \uAC11\uC637 \uBB3C\uACE0\uAE30\uAC00 \uC7A0\uB4E4\uC5B4 \uC788\uB2E4."},{id:"cheonggye",name:"\uC11C\uC6B8 \uCCAD\uACC4\uCC9C",lat:37.5695,lon:127.005,r:3.5,fish:"cg_chub",loc:"valley",story:"\uBE4C\uB529 \uC232 \uC544\uB798 \uB418\uC0B4\uC544\uB09C \uBB3C\uAE38, \uB2EC \uBC1D\uC740 \uBC24\uC774\uBA74 \uC740\uBE5B \uC655\uD53C\uB77C\uBBF8\uAC00 \uC9D5\uAC80\uB2E4\uB9AC \uC0AC\uC774\uB97C \uC2A4\uCE5C\uB2E4."},{id:"yangjae",name:"\uC11C\uC6B8 \uC591\uC7AC\uCC9C",lat:37.4805,lon:127.048,r:3,fish:"yj_catfish",loc:"lake",story:"\uBC84\uB4DC\uB098\uBB34 \uB298\uC5B4\uC9C4 \uB454\uCE58 \uC544\uB798, \uC218\uC2ED \uB144 \uBB35\uC740 \uB300\uC655\uBA54\uAE30\uAC00 \uC0B0\uB2E4\uB294 \uC18C\uBB38\uC774 \uB3C8\uB2E4."}],_s=new Set(Js.map(i=>i.fish));function ro(i,e){let n=Math.PI/180,s=(e.lat-i.lat)*n,r=(e.lon-i.lon)*n,a=Math.sin(s/2)**2+Math.cos(i.lat*n)*Math.cos(e.lat*n)*Math.sin(r/2)**2;return 2*6371*Math.asin(Math.min(1,Math.sqrt(a)))}function Z0(i,e){let t=Math.PI/180,n=Math.sin((e.lon-i.lon)*t)*Math.cos(e.lat*t),s=Math.cos(i.lat*t)*Math.sin(e.lat*t)-Math.sin(i.lat*t)*Math.cos(e.lat*t)*Math.cos((e.lon-i.lon)*t),r=(Math.atan2(n,s)/t+360)%360;return["\uBD81","\uBD81\uB3D9","\uB3D9","\uB0A8\uB3D9","\uB0A8","\uB0A8\uC11C","\uC11C","\uBD81\uC11C"][Math.round(r/45)%8]}var nb=[[126.62,37.78],[126.9,37.95],[127.1,38.06],[127.4,38.3],[127.8,38.32],[128.1,38.33],[128.36,38.61],[128.47,38.38],[128.6,38.2],[128.66,38.06],[128.9,37.8],[129.1,37.5],[129.2,37.35],[129.42,36.98],[129.4,36.5],[129.45,36.05],[129.57,36.08],[129.47,35.8],[129.4,35.5],[129.25,35.3],[129.12,35.12],[128.95,35.05],[128.65,34.85],[128.4,34.82],[128.05,34.88],[127.9,34.75],[127.7,34.72],[127.5,34.6],[127.35,34.48],[127.1,34.5],[126.95,34.45],[126.72,34.33],[126.53,34.3],[126.4,34.55],[126.35,34.78],[126.42,35.05],[126.4,35.25],[126.5,35.55],[126.62,35.95],[126.55,36.12],[126.5,36.35],[126.35,36.5],[126.15,36.7],[126.35,36.9],[126.6,36.95],[126.85,37],[126.7,37.2],[126.6,37.45],[126.55,37.62]],Dn={lon0:125.7,lon1:131.2,lat0:32.9,lat1:38.8};function J0(i,e,t=300){let n=Math.cos(36*Math.PI/180),s=t/((Dn.lon1-Dn.lon0)*n),r=(Dn.lat1-Dn.lat0)*s,a=(y,p)=>[((y-Dn.lon0)*n*s).toFixed(1),((Dn.lat1-p)*s).toFixed(1)],o=nb.map(([y,p],m)=>(m?"L":"M")+a(y,p).join(",")).join("")+"Z",[l,c]=a(126.55,33.38),[h,u]=a(130.87,37.5),[d,f]=a(131.87,37.24),g=`<svg viewBox="0 0 ${t} ${r.toFixed(0)}" class="kmap" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="sea" cx="50%" cy="45%"><stop offset="0" stop-color="#1b4d6e"/><stop offset="1" stop-color="#0b2236"/></radialGradient></defs>
    <rect width="${t}" height="${r.toFixed(0)}" fill="url(#sea)" rx="12"/>
    <path d="${o}" fill="#3d5b3a" stroke="#a9c79a" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="${l}" cy="${c}" rx="${(.36*n*s).toFixed(1)}" ry="${(.17*s).toFixed(1)}" fill="#3d5b3a" stroke="#a9c79a" stroke-width="1.2"/>
    <circle cx="${h}" cy="${u}" r="2.5" fill="#3d5b3a" stroke="#a9c79a"/><circle cx="${d}" cy="${f}" r="1.4" fill="#a9c79a"/>`;for(let y of Js){let[p,m]=a(y.lon,y.lat),x=e&&e.id===y.id;g+=`<g class="lgPin${x?" on":""}"><circle cx="${p}" cy="${m}" r="${(y.r/111*s).toFixed(1)}" fill="rgba(255,138,30,.18)" stroke="rgba(255,170,60,.7)" stroke-dasharray="2 2"/>
      <circle cx="${p}" cy="${m}" r="4.5" fill="#ff8a1e" stroke="#fff" stroke-width="1.5"/></g>`}if(i){let y=i.lon>Dn.lon0&&i.lon<Dn.lon1&&i.lat>Dn.lat0&&i.lat<Dn.lat1,[p,m]=a(Math.min(Dn.lon1-.05,Math.max(Dn.lon0+.05,i.lon)),Math.min(Dn.lat1-.05,Math.max(Dn.lat0+.05,i.lat)));g+=`<g class="mePin"><circle cx="${p}" cy="${m}" r="10" fill="rgba(80,180,255,.25)"><animate attributeName="r" values="6;13;6" dur="2s" repeatCount="indefinite"/></circle>
      <circle cx="${p}" cy="${m}" r="5" fill="${y?"#4fb4ff":"#888"}" stroke="#fff" stroke-width="2"/></g>`}return g+"</svg>"}var K0=50,Q0=[{id:"value",w:10,range:[10,30],text:i=>`\uD310\uB9E4 \uAC00\uCE58 <em>+${i}%</em>`,mult:i=>1+i/100},{id:"shine",w:8,range:[5,25],text:i=>`\uBE44\uB298 \uAD11\uD0DD <em>+${i}%</em>`,mult:i=>1+i/100},{id:"fresh",w:8,range:[5,20],text:i=>`\uC120\uB3C4 <em>+${i}%</em>`,mult:i=>1+i/100},{id:"fat",w:6,range:[5,30],text:i=>`\uC9C0\uBC29 \uD568\uB7C9 <em>+${i}%</em>`,mult:i=>1+i/200},{id:"fight",w:8,range:[40,100],text:i=>`\uD22C\uC9C0 <em>${i}</em>`,mult:i=>1+(i-40)/400},{id:"age",w:7,range:[2,25],text:i=>`\uCD94\uC815 \uB098\uC774 <em>${i}\uB144</em>`,mult:i=>1+i/200},{id:"speed",w:6,range:[8,24],text:i=>`\uD5E4\uC5C4 \uC18D\uB3C4 <em>+${i}%</em>`,mult:()=>1.05},{id:"roe",w:3,range:null,text:()=>"\uC54C\uC744 \uBC34 \uAC1C\uCCB4 <em>(\uAC00\uCE58 +25%)</em>",mult:()=>1.25},{id:"scar",w:5,range:[5,15],bad:!0,text:i=>`\uC9C0\uB290\uB7EC\uBBF8 \uC190\uC0C1 <em>-${i}%</em>`,mult:i=>1-i/100}],ib=[0,1,2,3,3,4],sb=[0,1,1.6,2.5,4,7],rb=(i,e)=>Math.round(i+Math.random()*(e-i));function j0(i){let e=Math.random()<(i.rarity>=3?.05:.025),t=ib[i.rarity],n=Q0.slice(),s=[];for(let r=0;r<t&&n.length;r++){let a=n.reduce((d,f)=>d+f.w,0),o=Math.random()*a,l=0;for(;l<n.length-1&&(o-=n[l].w,!(o<=0));l++);let c=n.splice(l,1)[0],h=!c.bad&&c.range&&(e||Math.random()<.1),u=c.range?h?Math.round(c.range[1]*1.5):rb(c.range[0],c.range[1]):0;s.push({id:c.id,v:u,g:!!h})}return{affixes:s,ancient:e}}function ep(i){return Q0.find(e=>e.id===i)}function Vl(i,e){let t=Math.min(1,Math.max(0,(i.len-e.len[0])/(e.len[1]-e.len[0]))),n=e.price*(.7+1.3*t)*sb[e.rarity];for(let o of i.affixes){let l=ep(o.id);l&&(n*=l.mult(o.v))}i.ancient&&(n*=2),_s.has(e.id)&&(n*=K0);let s=Math.pow(t,1/1.7),r=Math.max(1,Math.round((1-s)*100)),a=Math.min(999,Math.round(100+e.rarity*120+t*200+(i.ancient?100:0)));return{value:Math.max(1,Math.round(n)),top:r,power:a,sizeF:t}}function ab(i){return i>=1e3?(i/1e3).toFixed(2)+" kg":Math.round(i)+" g"}function ob(i){let e=Math.floor(i),t=Math.floor((i-e)*60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function Gl(i,e,t={}){let n=kn[e.rarity],s=Vl(i,e),r=qn(i.loc),a=r.water==="sea"?"\uBC14\uB2E4 \uBB3C\uACE0\uAE30":"\uBBFC\uBB3C\uACE0\uAE30",o=e.k*i.len**3,l="\u25C6".repeat(Math.min(5,Math.max(1,Math.round(e.power*1.6)))).padEnd(5,"\u25C7"),c=i.affixes.map(g=>{let y=ep(g.id);if(!y)return"";let p=y.range&&!g.g?` <span class="rng">[${y.range[0]} - ${y.range[1]}]</span>`:"";return`<li class="${y.bad?"bad":""} ${g.g?"greater":""}"><i>${g.g?"\u272A":"\u25C6"}</i>${y.text(g.v)}${p}</li>`}).join(""),h=e.aspect?`<div class="aspect ${e.rarity===5?"unique":""}"><i>\u2726</i> ${e.aspect.replace(/^([^:]+):/,"<b>$1</b>:")}</div>`:"",u=t.badge?`<div class="badge">${t.badge}</div>`:"",d=_s.has(e.id)?"tier-legend":e.rarity>=3||i.ancient?"tier-gold":"tier-silver",f=t.img?`<div class="pic"><img src="${t.img}" alt=""><span>${i.len.toFixed(0)}cm</span></div>`:"";return`<div class="d4 ${d} ${i.ancient?"ancient":""} ${f?"hasPic":""}" style="--rc:${n.color}">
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
        <li><i>\u25C6</i>\uBB34\uAC8C <em>${ab(o)}</em></li>
        <li><i>\u25C6</i>\uD798 <em class="dots">${l}</em></li>
        <li><i>\u25C6</i>\uC11C\uC2DD\uC9C0 <em>${r.name}</em></li>
      </ul>
      ${c?`<div class="sep"></div><ul class="aff">${c}</ul>`:""}
      ${h}
      <div class="sep"></div>
      <div class="flavor">\u201C${e.desc}\u201D</div>
      <div class="ft">
        ${e.minRod>0?`<div class="req">\uD544\uC694 \uC7A5\uBE44: ${["","\uC911\uAE09","\uC0C1\uAE09","\uCD5C\uC0C1\uAE09"][e.minRod]} \uC774\uC0C1 \uB09A\uC2EF\uB300 <span style="opacity:.6">(${tn.filter(g=>g.tier===e.minRod).map(g=>g.name).join(", ")} \uB4F1)</span></div>`:""}
        ${Cn(e)>1?`<div class="req">\uD544\uC694 \uB808\uBCA8: Lv.${Cn(e)}</div>`:""}
        ${_s.has(e.id)?`<div class="row legendPrem"><span>\u{1F4CD} \uC804\uC124 \uD504\uB9AC\uBBF8\uC5C4</span><span class="gold">\xD7${K0}</span></div>`:""}
        <div class="row"><span>\uD310\uB9E4 \uAC00\uCE58</span><span class="gold">${s.value.toLocaleString()} <b class="coin"></b></span></div>
        <div class="row dim"><span>${e.en}</span><span>${i.hour!==void 0?ob(i.hour):""}</span></div>
      </div>
      ${t.footer||""}
    </div>
  </div>`}var Wl=class extends Ln{constructor(){super();let e=new Ze;e.deleteAttribute("uv");let t=new me({side:Zt}),n=new me,s=new vi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new U(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new U(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new U(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new U(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new U(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new U(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new U(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new U(e,na(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new U(e,na(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new U(e,na(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new U(e,na(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let p=new U(e,na(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new U(e,na(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function na(i){let e=new Jt;return e.color.setScalar(i),e}function np(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ws(i){let e=i.W||256,t=i.H||512,n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d"),r=np(i.seed||1),a=120,o=(d=1)=>{s.beginPath();for(let f=0;f<=a;f++){let g=f/a,y=i.wave?1+i.wave*Math.sin(g*(i.waveF||30)):1,p=i.width(g)*y*(e/2-2)*d,m=t-2-g*(t-4);f===0?s.moveTo(e/2-p,m):s.lineTo(e/2-p,m)}for(let f=a;f>=0;f--){let g=f/a,y=i.wave?1+i.wave*Math.sin(g*(i.waveF||30)+1.3):1,p=i.width(g)*y*(e/2-2)*d;s.lineTo(e/2+p,t-2-g*(t-4))}s.closePath()};s.save(),o(),s.clip();let l=s.createLinearGradient(0,t,0,0);l.addColorStop(0,i.cols[0]),l.addColorStop(.45,i.cols[1]),l.addColorStop(1,i.cols[2]),s.fillStyle=l,s.fillRect(0,0,e,t);let c=s.createLinearGradient(0,0,e,0);c.addColorStop(0,"rgba(0,0,0,0.38)"),c.addColorStop(.3,"rgba(0,0,0,0.05)"),c.addColorStop(.5,"rgba(255,255,220,0.10)"),c.addColorStop(.7,"rgba(0,0,0,0.05)"),c.addColorStop(1,"rgba(0,0,0,0.38)"),s.fillStyle=c,s.fillRect(0,0,e,t);for(let d=0;d<e*t/60;d++){let f=r()*e,g=r()*t;s.fillStyle=r()<.5?`rgba(0,0,0,${.03+r()*.05})`:`rgba(255,255,200,${.02+r()*.04})`,s.fillRect(f,g,1+r()*2,1+r()*3)}let h=i.veinCol||"rgba(225,240,170,0.45)";if(s.strokeStyle=h,s.lineCap="round",i.veins==="parallel"){for(let d=-3;d<=3;d++){s.lineWidth=d===0?1.6:.8,s.globalAlpha=d===0?.9:.5,s.beginPath();for(let f=0;f<=a;f++){let g=f/a,y=i.width(g)*(e/2-2),p=e/2+d/4*y,m=t-2-g*(t-4);f===0?s.moveTo(p,m):s.lineTo(p,m)}s.stroke()}s.globalAlpha=.25,s.lineWidth=.6;for(let d=4;d<t;d+=7+r()*6){let f=1-d/t,g=i.width(f)*(e/2-2);s.beginPath(),s.moveTo(e/2-g,d),s.lineTo(e/2+g,d+(r()-.5)*2),s.stroke()}}else{if(s.globalAlpha=.95,s.lineWidth=i.midrib||4,s.beginPath(),s.moveTo(e/2,t),s.lineTo(e/2,t*.02),s.stroke(),s.globalAlpha=.6,s.lineWidth=Math.max(1,(i.midrib||4)*.35),i.veins==="arcuate")for(let f of[.38,.7])for(let g of[-1,1]){s.beginPath();for(let y=0;y<=a;y++){let p=i.bladeStart+y/a*(1-i.bladeStart),m=i.width(p)*(e/2-2)*f,x=e/2+g*m,M=t-2-p*(t-4);y===0?s.moveTo(x,M):s.lineTo(x,M)}s.stroke()}s.lineWidth=Math.max(.8,(i.midrib||4)*.28),s.globalAlpha=i.veins==="arcuate"?.3:.55;let d=i.veinStep||18;for(let f=t*(1-(i.bladeStart||0))-6;f>t*.04;f-=d*(.8+r()*.4)){let g=1-f/t,y=i.width(g)*(e/2-2);for(let p of[-1,1])s.beginPath(),s.moveTo(e/2,f),s.quadraticCurveTo(e/2+p*y*.5,f-d*.4,e/2+p*y*.95,f-d*1.5),s.stroke()}}s.globalAlpha=1,s.lineWidth=3,s.strokeStyle="rgba(20,30,10,0.35)",o(),s.stroke();for(let d=0;d<(i.spots||0);d++)s.fillStyle=`rgba(${90+r()*40},${70+r()*30},20,${.25+r()*.3})`,s.beginPath(),s.ellipse(r()*e,r()*t,1+r()*4,1+r()*3,0,0,Math.PI*2),s.fill();s.restore();let u=new Ot(n);return u.colorSpace=It,u.anisotropy=8,u}var tp={val:()=>ws({W:64,H:512,seed:3,width:i=>i<.97?1:Math.sqrt(Math.max(0,1-((i-.97)/.03)**2)),cols:["#3d6a24","#5d9a34","#86b347"],veins:"parallel",spots:6,veinCol:"rgba(200,235,150,0.5)"}),sword:()=>ws({W:256,H:512,seed:5,bladeStart:.34,width:i=>i<.34?.07:.07+.93*Math.pow(Math.sin(Math.PI*Math.min(1,(i-.34)/.66)*.98),.8)*(1-Math.pow((i-.34)/.66,3)*.2),cols:["#5b7a2a","#3f7a2a","#5a9a38"],veins:"arcuate",midrib:5,veinStep:22,spots:4}),crypt:()=>ws({W:256,H:512,seed:7,bladeStart:.3,wave:.08,waveF:45,width:i=>i<.3?.06:.06+.94*Math.pow(Math.sin(Math.PI*Math.min(1,(i-.3)/.7)),.7),cols:["#5a4a2a","#4d5a2a","#6a6a30"],veins:"pinnate",midrib:4,veinStep:26,veinCol:"rgba(170,120,90,0.55)"}),anubias:()=>ws({W:256,H:384,seed:9,bladeStart:.28,width:i=>i<.28?.06:.06+.94*Math.pow(Math.sin(Math.PI*Math.min(1,(i-.28)/.72)),.55)*(1-.15*((i-.28)/.72)),cols:["#1f3a18","#244a1c","#2c5822"],veins:"pinnate",midrib:5,veinStep:16,veinCol:"rgba(120,170,90,0.4)",spots:3}),fern:()=>ws({W:128,H:512,seed:11,bladeStart:.06,wave:.06,waveF:60,width:i=>.1+.9*Math.pow(Math.sin(Math.PI*Math.min(1,i*1.05)),.6),cols:["#2e4e1e","#3a6626","#4c7a2e"],veins:"pinnate",midrib:3,veinStep:11,veinCol:"rgba(170,210,120,0.45)",spots:5}),stem:()=>ws({W:64,H:192,seed:13,width:i=>.12+.88*Math.pow(Math.sin(Math.PI*Math.min(1,i*1.02)),.7),cols:["#d0d8c0","#e0e6cc","#ecefdc"],veins:"pinnate",midrib:2,veinStep:14,veinCol:"rgba(255,255,240,0.5)"}),carpet:()=>ws({W:64,H:64,seed:15,width:i=>Math.sqrt(Math.max(0,1-((i-.5)/.5)**2))*.98,cols:["#4a8a2a","#5fa834","#79c046"],veins:"pinnate",midrib:1.5,veinStep:12}),float:()=>ws({W:64,H:64,seed:17,width:i=>Math.sqrt(Math.max(0,1-((i-.5)/.5)**2))*.98,cols:["#4f8a2e","#6aa63c","#7ab448"],veins:"pinnate",midrib:1.5,veinStep:10})};function ia({len:i,wid:e,segs:t=8,bend:n=.3,fold:s=.15,twist:r=0,taper:a=null}){let o=[],l=[],c=[];for(let u=0;u<=t;u++){let d=u/t,f=e*(a?a(d):1),g=r*d,y=n*d*1.6,p=i*d*(y>.001?Math.sin(y)/y:1),m=i*d*(y>.001?(1-Math.cos(y))/y:0);for(let x=0;x<3;x++){let v=(x-1)*f/2,A=x===1?-s*f:0;o.push(v*Math.cos(g)-A*Math.sin(g),p,m+v*Math.sin(g)+A*Math.cos(g)),l.push(x/2,d)}}for(let u=0;u<t;u++)for(let d=0;d<2;d++){let f=u*3+d;c.push(f,f+1,f+3,f+1,f+4,f+3)}let h=new Oe;return h.setAttribute("position",new Re(o,3)),h.setAttribute("uv",new Re(l,2)),h.setIndex(c),h.computeVertexNormals(),h}var Yi=class{constructor(){this.geos=[]}add(e,t,n,s){let r=e.attributes.position.count,a=new Float32Array(r*2),o=new Float32Array(r*3);for(let l=0;l<r;l++)a[l*2]=t,a[l*2+1]=n,o[l*3]=s.r,o[l*3+1]=s.g,o[l*3+2]=s.b;e.setAttribute("aSway",new rt(a,2)),e.setAttribute("color",new rt(o,3)),this.geos.push(e)}mesh(e,t={}){var r,a;if(!this.geos.length)return null;let n=gn(new me({map:e,vertexColors:!0,side:$e,alphaTest:.45,roughness:(r=t.roughness)!=null?r:.55,metalness:0}),{sway:!0,glow:(a=t.glow)!=null?a:.14});n.shadowSide=$e;let s=new U(jt(this.geos),n);return s.castShadow=!0,s.receiveShadow=!0,s}},sd=(i,e,t,n)=>Math.atan2(-i*.6,-e-.1)+(t()-.5)*n,Xl=(i,e=0,t=0)=>new ee().setHSL(.25+e+(i()-.5)*.03,.15,.5).lerp(new ee(1,1,1),.75).multiplyScalar(.85+i()*.3+t);function ip(i){let{sandY:e,SURF:t,lite:n}=i,s=np(2024),r=new Ee,a=n?.55:1,o=new Yi;for(let[j,se,ce]of[[-1.72,-.68,26],[-.85,-.82,18],[.15,-.86,20],[1.05,-.84,16],[1.86,-.66,22]])for(let be=0;be<Math.round(ce*a);be++){let Se=j+(s()-.5)*.4,W=se+(s()-.5)*.22,ne=e(Se,W)-.02,ve=t-ne-.05,ue=Math.min(ve*1.08,.8+s()*1.4),Te=ia({len:ue,wid:.03+s()*.018,segs:16,bend:.1+s()*.3+(ue>ve*.9?.45:0),fold:.12,twist:(s()-.5)*3});Te.rotateY(sd(Se,W,s,2.2)),Te.translate(Se,ne,W),o.add(Te,ne,.03+s()*.02,Xl(s,(s()-.5)*.04))}let l=new Yi,c=new Yi,h=(j,se,ce,be,Se,W,ne,ve,ue=0)=>{let Te=e(se,ce)-.02;for(let Fe=0;Fe<be;Fe++){let We=Fe/be,ht=Se[0]+s()*(Se[1]-Se[0])*(1-We*.4),Ge=ia({len:ht,wid:W*(.8+s()*.4),segs:10,bend:ne[0]+s()*(ne[1]-ne[0])+(1-We)*.3,fold:.2,twist:(s()-.5)*.5});Ge.rotateX(-ue*(1-We)),Ge.rotateY(Fe*2.399+s()*.3),Ge.translate(se+(s()-.5)*.03,Te,ce+(s()-.5)*.03),j.add(Ge,Te,ve,Xl(s,(s()-.5)*.03,-.1*We))}};h(l,-.72,-.32,Math.round(20*a)+4,[.45,.85],.17,[.5,.9],.02),h(l,1.5,-.2,Math.round(14*a)+4,[.35,.65],.14,[.6,1],.02);for(let[j,se]of[[.45,-.05],[-1.25,.15],[1.05,.2],[-.05,.15]])h(c,j,se,Math.round(9*a)+3,[.16,.3],.085,[.6,1.1],.015);let u=new Yi,d=new Yi;for(let[j,se,ce,be]of i.anubiasSpots)for(let Se=0;Se<Math.round(be*a)+2;Se++){let W=ia({len:.16+s()*.1,wid:.11+s()*.03,segs:6,bend:.5+s()*.6,fold:.12});W.rotateX(-.25),W.rotateY(s()*Math.PI*2),W.translate(j+(s()-.5)*.12,se,ce+(s()-.5)*.08),u.add(W,se,.008,Xl(s,0,-.05))}for(let[j,se,ce,be]of i.fernSpots)for(let Se=0;Se<Math.round(be*a)+2;Se++){let W=ia({len:.25+s()*.25,wid:.06+s()*.02,segs:9,bend:.5+s()*.7,fold:.18,twist:(s()-.5)*.6});W.rotateX(-.3+s()*.2),W.rotateY(sd(j,ce,s,3.5)),W.translate(j+(s()-.5)*.08,se,ce+(s()-.5)*.06),d.add(W,se,.02,Xl(s))}let f=new Yi,g=new Yi,y=[[-1.3,-.45,18],[1.9,-.25,10],[-.25,-.75,10]];for(let[j,se,ce]of y)for(let be=0;be<Math.round(ce*a)+2;be++){let Se=j+(s()-.5)*.32,W=se+(s()-.5)*.22,ne=e(Se,W)-.02,ve=Math.min(t-ne-.08,.6+s()*.9),ue=s()*.2,Te=ia({len:ve,wid:.008,segs:8,bend:ue,fold:0}),Fe=sd(Se,W,s,2.5);Te.rotateY(Fe),Te.translate(Se,ne,W),g.add(Te,ne,.03,new ee(.6,.45,.35));for(let We=.06;We<ve;We+=.04+s()*.012){let ht=We/ve,Ge=ue*ht*1.6,Ft=ve*ht*(Math.abs(Ge)>.001?Math.sin(Ge)/Ge:1),H=ve*ht*(Math.abs(Ge)>.001?(1-Math.cos(Ge))/Ge:0),ln=new _(0,Ft,H).applyAxisAngle(new _(0,1,0),Fe);for(let et=0;et<4;et++){let Ke=ia({len:.06+.03*Math.sin(Math.PI*Math.min(1,ht*1.3)),wid:.022,segs:3,bend:.4,fold:.1});Ke.rotateX(.75+(1-ht)*.35),Ke.rotateY(et*Math.PI/2+We*7),Ke.translate(Se+ln.x,ne+ln.y,W+ln.z);let De=Math.min(1,Math.max(0,(ht-.55)/.35)),wt=new ee(.36,.62,.2).lerp(new ee(.95,.32,.26),De).multiplyScalar(.85+s()*.3);f.add(Ke,ne,.03,wt)}}}let p={};for(let j in tp)p[j]=tp[j]();for(let[j,se,ce]of[[o,p.val,{glow:.2,roughness:.6}],[l,p.sword,{glow:.12,roughness:.45}],[c,p.crypt,{glow:.08,roughness:.5}],[u,p.anubias,{glow:.03,roughness:.3}],[d,p.fern,{glow:.08,roughness:.5}],[f,p.stem,{glow:.16,roughness:.55}],[g,p.stem,{glow:.05}]]){let be=j.mesh(se,ce);be&&r.add(be)}let m=n?2200:6e3,x=new qt(.042,.042);x.rotateX(-Math.PI/2);let M=gn(new me({map:p.carpet,alphaTest:.45,side:$e,roughness:.6}),{glow:.06}),v=new mn(x,M,m),A=new He,S=new ft,R=new _,C=new _,w=new Lt,b=new ee,k=i.carpetPatches;for(let j=0;j<m;j++){let se=k[j%k.length],ce=s()*Math.PI*2,be=Math.pow(s(),.7)*se[2],Se=se[0]+Math.cos(ce)*be,W=Math.min(i.TD/2-.03,se[1]+Math.sin(ce)*be*.55),ne=s()*s()*.035;w.set((s()-.5)*1.1,s()*6.28,(s()-.5)*1.1),S.setFromEuler(w);let ve=.7+s()*.7;A.compose(C.set(Se,e(Se,W)+.006+ne,W),S,R.set(ve,ve,ve)),v.setMatrixAt(j,A),v.setColorAt(j,b.setRGB(1,1,1).multiplyScalar(.55+ne*12+s()*.25))}v.receiveShadow=!0,r.add(v);let B=n?500:1400,O=new mn(new Ri(.03,1),gn(new me({roughness:1})),B);for(let j=0;j<B;j++){let se=k[j%k.length],ce=s()*Math.PI*2,be=Math.pow(s(),.8)*se[2]*.92,Se=se[0]+Math.cos(ce)*be,W=Math.min(i.TD/2-.04,se[1]+Math.sin(ce)*be*.55);w.set(0,s()*6.28,0),S.setFromEuler(w);let ne=.8+s()*.8;A.compose(C.set(Se,e(Se,W)+.004,W),S,R.set(ne*1.4,ne*.45,ne*1.4)),O.setMatrixAt(j,A),O.setColorAt(j,b.setHSL(.26+s()*.05,.55,.07+s()*.05))}O.receiveShadow=!0,r.add(O);let V=n?50:120,J=new Ti(.035,10);J.rotateX(-Math.PI/2);let Z=gn(new me({map:p.float,alphaTest:.45,side:$e,roughness:.4}),{glow:.1}),ie=new mn(J,Z,V),$=[];for(let j=0;j<V;j++){let se=j%3===0?[1.6,-.5]:[-1.55,-.55],ce=s()*6.28,be=Math.sqrt(s())*.42;$.push({x:se[0]+Math.cos(ce)*be,z:se[1]+Math.sin(ce)*be*.7,r:s()*6.28,k:.6+s()*.8,ph:s()*6.28}),ie.setColorAt(j,b.setRGB(1,1,1).multiplyScalar(.8+s()*.3))}return ie.castShadow=!0,ie.userData.leaves=$,r.add(ie),{group:r,floaters:ie}}function sp(i,e,t,n,s){let r=new He,a=new ft,o=new _,l=new _,c=new Lt;i.userData.leaves.forEach((h,u)=>{let d=Math.max(-n/2+.05,Math.min(n/2-.05,h.x+Math.sin(e*.1+h.ph)*.04)),f=Math.max(-s/2+.05,Math.min(s/2-.05,h.z+Math.cos(e*.08+h.ph)*.03));c.set(Math.sin(e*.7+h.ph)*.06,h.r+e*.02,Math.cos(e*.6+h.ph)*.06),a.setFromEuler(c),r.compose(l.set(d,t+.004,f),a,o.set(h.k,h.k,h.k)),i.setMatrixAt(u,r)}),i.instanceMatrix.needsUpdate=!0}var rd=[{id:"chest",icon:"\u{1F4B0}",name:"\uBCF4\uBB3C\uC0C1\uC790",price:800,desc:"\uAC00\uB054 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uBA70 \uACF5\uAE30\uBC29\uC6B8\uC774 \uBFDC\uC5B4\uC838 \uB098\uC640\uC694. \uC548\uC5D0\uB294 \uAE08\uD654\uAC00 \uBC18\uC9DD!"},{id:"castle",icon:"\u{1F3F0}",name:"\uBC14\uC704 \uC131",price:1200,desc:"\uD0D1 \uC138 \uAC1C\uC640 \uC131\uBB38\uC774 \uC788\uB294 \uB3CC \uC131. \uC791\uC740 \uBB3C\uACE0\uAE30\uAC00 \uC131\uBB38\uC744 \uB4DC\uB098\uB4E4\uC5B4\uC694"},{id:"wreck",icon:"\u26F5",name:"\uCE68\uBAB0\uC120",price:2500,desc:"\uC774\uB07C \uB080 \uB09C\uD30C\uC120. \uBD80\uB7EC\uC9C4 \uB3DB\uB300\uC640 \uB4DC\uB7EC\uB09C \uB291\uACE8"},{id:"amphora",icon:"\u{1F3FA}",name:"\uACE0\uB300 \uD56D\uC544\uB9AC",price:600,desc:"\uBC18\uCBE4 \uBAA8\uB798\uC5D0 \uBB3B\uD78C \uD14C\uB77C\uCF54\uD0C0 \uD56D\uC544\uB9AC"},{id:"diver",icon:"\u{1F93F}",name:"\uC7A0\uC218\uBD80 \uC778\uD615",price:1500,desc:"\uD669\uB3D9 \uD5EC\uBA67 \uC7A0\uC218\uBD80. \uD5EC\uBA67\uC5D0\uC11C \uC228\uC26C\uB4EF \uAE30\uD3EC\uAC00 \uC62C\uB77C\uC640\uC694"},{id:"coral",icon:"\u{1FAB8}",name:"\uC0B0\uD638\uC640 \uC870\uAC1C",price:900,desc:"\uAC00\uC9C0 \uC0B0\uD638, \uB1CC \uC0B0\uD638, \uAC00\uB9AC\uBE44 \uAECD\uB370\uAE30 \uC138\uD2B8"},{id:"arch",icon:"\u{1F309}",name:"\uB3CC \uC544\uCE58",price:700,desc:"\uBB3C\uACE0\uAE30\uAC00 \uC9C0\uB098\uB2E4\uB2C8\uB294 \uC790\uC5F0\uC11D \uC544\uCE58"},{id:"curtain",icon:"\u{1FAE7}",name:"\uAE30\uD3EC \uCEE4\uD2BC",price:500,desc:"\uB4A4\uCABD \uBC14\uB2E5\uC5D0\uC11C \uAE30\uD3EC\uAC00 \uCEE4\uD2BC\uCC98\uB7FC \uC62C\uB77C\uC640\uC694"},{id:"led_moon",icon:"\u{1F319}",name:"\uB2EC\uBE5B LED",price:1e3,theme:!0,desc:"\uC870\uBA85\uC744 \uD478\uB978 \uB2EC\uBE5B\uC73C\uB85C \uBC14\uAFD4\uC694"},{id:"sand_black",icon:"\u2B1B",name:"\uD751\uC0AC \uBC14\uB2E5\uC7AC",price:700,theme:!0,desc:"\uBC14\uB2E5 \uBAA8\uB798\uB97C \uAC80\uC740 \uD654\uC0B0\uC0AC\uB85C \uBC14\uAFD4\uC694. \uBB3C\uACE0\uAE30 \uC0C9\uC774 \uB354 \uB3CB\uBCF4\uC5EC\uC694"},{id:"bg_ocean",icon:"\u{1F30A}",name:"\uC2EC\uD574 \uBC30\uACBD \uD544\uB984",price:800,theme:!0,desc:"\uB4B7\uBA74\uC744 \uAE4A\uC740 \uBC14\uB2E4 \uADF8\uB9BC\uC73C\uB85C \uBC14\uAFD4\uC694"}];var nn=i=>gn(new me(i));function lb(i){return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i}function ql(i,e,t=1){let n=i.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),a=n.getY(s),o=n.getZ(s),l=Math.sin(r*37+t)*Math.sin(a*41+t*2)*Math.sin(o*29+t*3)+.5*Math.sin(r*83+a*61+o*47+t),c=1+l*e;n.setXYZ(s,r*c,a*(1+l*e*.5),o*c)}return i.computeVertexNormals(),i}function cb(i){let e=new Ee,t=nn({map:i.barkMap,color:"#8a5a34",roughness:.8}),n=nn({color:"#c9a24a",roughness:.35,metalness:.85}),s=nn({color:"#ffd35a",roughness:.25,metalness:1,emissive:"#6b4a00",emissiveIntensity:.35}),r=.26,a=.13,o=.17,l=new U(new Ze(r,a,o),t);l.position.y=a/2,e.add(l);for(let p of[-r/2+.03,0,r/2-.03]){let m=new U(new Ze(.018,a+.004,o+.006),n);m.position.set(p,a/2,0),e.add(m)}let c=[];for(let p=0;p<26;p++){let m=new Be(.016,.016,.004,12);m.rotateX((Math.random()-.5)*1.2),m.rotateZ((Math.random()-.5)*1.2),m.translate((Math.random()-.5)*(r-.05),a-.01+Math.random()*.025,(Math.random()-.5)*(o-.05)),c.push(m)}e.add(new U(jt(c),s));let h=new Ee;h.position.set(0,a,-o/2),e.add(h);let u=new Be(o/2,o/2,r,16,1,!1,0,Math.PI);u.rotateZ(Math.PI/2),u.rotateX(-Math.PI/2),u.translate(0,0,o/2);let d=new U(u,t);h.add(d);for(let p of[-r/2+.03,0,r/2-.03]){let m=new An(o/2+.003,.008,6,16,Math.PI);m.rotateY(Math.PI/2),m.translate(p,0,o/2),h.add(new U(m,n))}let f=new U(new Ze(.035,.04,.012),n);f.position.set(0,a-.01,o/2+.004),e.add(f);let g=Math.random()*6,y=!1;return e.userData.update=(p,m)=>{g+=p;let x=g%9,M=x<6?0:x<6.6?(x-6)/.6:x<8.2?1:1-(x-8.2)/.8;h.rotation.x=-M*1.05,M>.6&&!y&&(y=!0,m.emit(e.localToWorld(new _(0,a+.05,0)),26,.08)),M===0?y=!1:M>.9&&Math.random()<p*8&&m.emit(e.localToWorld(new _((Math.random()-.5)*.15,a+.04,0)),1,.05)},e}function hb(i){let e=new Ee,t=nn({map:i.rockMap,normalMap:i.rockNormal,color:"#b4ab9c",roughness:.95}),n=nn({color:"#7a3a2c",roughness:.8}),s=nn({color:"#0d0f10",roughness:1}),r=[],a=(c,h,u,d)=>{r.push(ql(new Be(u*.92,u,d,14,6),.03,c*10).translate(c,d/2,h));for(let g=0;g<8;g++){let y=g/8*Math.PI*2;r.push(new Ze(u*.32,u*.32,u*.3).rotateY(-y).translate(c+Math.cos(y)*u*.85,d+u*.14,h+Math.sin(y)*u*.85))}let f=new U(new Wn(u*1.1,u*2.2,14),n);f.position.set(c,d+u*1.4,h),e.add(f);for(let g=0;g<2;g++){let y=new U(new Ze(u*.22,u*.4,.02),s);y.position.set(c,d*(.45+g*.3),h+u*.95),e.add(y)}};a(-.17,-.02,.075,.42),a(.17,-.02,.075,.36),a(0,-.12,.09,.55),r.push(ql(new Ze(.32,.22,.12,8,6,3),.025,3).translate(0,.11,0));for(let c=0;c<6;c++)r.push(new Ze(.03,.03,.03).translate(-.135+c*.054,.235,.05));e.add(new U(jt(r),t));let o=new U(new Be(.045,.045,.02,14,1,!1,0,Math.PI),s);o.rotation.set(Math.PI/2,0,Math.PI/2),o.position.set(0,.06,.062),o.scale.set(1,1,1.4);let l=new U(new Ze(.09,.07,.02),s);return l.position.set(0,.035,.062),e.add(o,l),e}function ub(i){let e=new Ee,t=nn({map:i.barkMap,color:"#6e5a44",roughness:.9}),n=nn({map:i.barkMap,color:"#4f6a3a",roughness:1}),s=.95,r=20,a=10,o=[],l=[],c=[];for(let y=0;y<=r;y++){let p=y/r,m=Math.pow(Math.sin(Math.PI*Math.min(.97,Math.max(.03,p*.92+.04))),.6);for(let x=0;x<=a;x++){let M=Math.PI*(x/a),v=p>.82?Math.max(0,Math.sin(x*2.3)*.5+.2)*(p-.82)*4:0;o.push((p-.5)*s,-Math.sin(M)*.17*m+.17-v*.1,Math.cos(M)*.17*m),l.push(p*4,x/a)}}for(let y=0;y<r;y++)for(let p=0;p<a;p++){let m=y*(a+1)+p,x=m+a+1;c.push(m,x,m+1,x,x+1,m+1)}let h=new Oe;h.setAttribute("position",new Re(o,3)),h.setAttribute("uv",new Re(l,2)),h.setIndex(c),h.computeVertexNormals();let u=new U(h,nn({map:i.barkMap,color:"#6e5a44",roughness:.9,side:$e}));e.add(u);for(let y=0;y<4;y++){let p=new U(new An(.16,.012,5,12,Math.PI*(.8-y*.1)),t);p.rotation.set(Math.PI,Math.PI/2,0),p.position.set(s*.36+y*.05,.17,0),e.add(p)}for(let y=0;y<5;y++){let p=new U(new Ze(.03,.015,.3),t);p.position.set(-.32+y*.13,.16,0),e.add(p)}let d=new U(new Be(.018,.024,.5,8),t);d.position.set(-.08,.38,0),d.rotation.z=.35,e.add(d);let f=new U(new Be(.01,.01,.34,6),t);f.position.set(-.16,.52,0),f.rotation.set(.3,0,1.4),e.add(f);let g=new U(ql(new xt(.09,10,6,0,Math.PI*2,0,Math.PI/2),.25,4),n);return g.position.set(-.3,.17,.05),g.scale.set(1.6,.4,1.2),e.add(g),e.rotation.z=.14,e.userData.sink=.07,e}function db(){let i=new Ee,e=nn({color:"#b5663e",roughness:.85}),t=[],n=[[0,0],[.035,.005],[.07,.05],[.1,.14],[.105,.2],[.09,.27],[.05,.32],[.035,.36],[.034,.4],[.045,.41],[.04,.42],[.028,.415]];for(let[a,o]of n)t.push(new re(a,o));let s=new U(new Bs(t,24),e);s.material.side=$e,i.add(s);for(let a of[-1,1]){let o=new U(new An(.045,.01,6,12,Math.PI*1.1),e);o.position.set(a*.045,.33,0),o.rotation.z=a>0?-.6:Math.PI+.6,i.add(o)}let r=new Ee;return i.rotation.z=1.42,i.position.set(.2,.05,0),r.add(i),r.rotation.y=.5,r.userData.sink=.03,r}function fb(i){let e=new Ee,t=nn({color:"#c08a3e",roughness:.3,metalness:.9}),n=nn({map:i.barkMap,color:"#8d8a70",roughness:.9}),s=nn({color:"#10181c",roughness:.05,metalness:.2}),r=nn({color:"#2a2622",roughness:.6}),a=new U(new Si(.06,.11,4,12),n);a.position.y=.21,e.add(a);for(let u of[-1,1]){let d=new U(new Si(.03,.1,4,8),n);d.position.set(u*.032,.085,0);let f=new U(new Ze(.045,.03,.07),r);f.position.set(u*.032,.015,.01);let g=new U(new Si(.022,.1,4,8),n);g.position.set(u*.08,.22,.02),g.rotation.z=u*.35,g.rotation.x=-.4,e.add(d,f,g)}let o=new U(new Be(.07,.075,.03,16),t);o.position.y=.3;let l=new U(new xt(.07,18,14),t);l.position.y=.36,e.add(o,l);for(let[u,d,f]of[[0,.365,.066],[.06,.36,.03],[-.06,.36,.03]]){let g=new U(new Be(.022,.022,.012,14),s);g.position.set(u,d,f),g.lookAt(new _(u*2,d,f*2).add(new _(0,0,0))),g.rotateX(Math.PI/2);let y=new U(new An(.024,.005,6,14),t);y.position.copy(g.position),y.lookAt(u*3,d,f*3),e.add(g,y)}let c=new U(new ei(new mi([new _(0,.4,-.05),new _(0,.46,-.14),new _(.02,.3,-.24),new _(.05,.02,-.3)]),20,.008,6),nn({color:"#3a3a36",roughness:.7}));e.add(c);let h=Math.random()*3;return e.userData.update=(u,d)=>{h+=u,h%3.2<.5&&Math.random()<u*14&&d.emit(e.localToWorld(new _(0,.43,0)),1,.01)},e.rotation.y=-.4,e}function pb(){let i=new Ee,e=nn({color:"#e27b62",roughness:.75}),t=nn({color:"#8e5aa8",roughness:.8}),n=nn({color:"#eadcc6",roughness:.5}),s=[],r=(c,h,u,d,f)=>{let g=c.clone().addScaledVector(h,u),y=new Be(d*.75,d,u,7);y.translate(0,u/2,0),y.applyQuaternion(new ft().setFromUnitVectors(new _(0,1,0),h)),y.translate(c.x,c.y,c.z),s.push(y);let p=new xt(d*.78,7,5);if(p.translate(g.x,g.y,g.z),s.push(p),!(f<=0))for(let m=0;m<2;m++){let x=h.clone().add(new _((Math.random()-.5)*1.1,.35,(Math.random()-.5)*1.1)).normalize();r(g,x,u*.78,d*.72,f-1)}};r(new _(0,0,0),new _(0,1,0),.1,.022,3),r(new _(.05,0,.03),new _(.3,1,.1).normalize(),.07,.016,2),i.add(new U(jt(s),e));let a=new xt(.08,28,18,0,Math.PI*2,0,Math.PI/2),o=a.attributes.position;for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getY(c),d=o.getZ(c),f=1+.06*Math.sin(h*90+Math.sin(d*60)*2.5);o.setXYZ(c,h*f,u*f*.8,d*f)}a.computeVertexNormals();let l=new U(a,t);l.position.set(-.13,0,.04),i.add(l);for(let[c,h,u]of[[.12,.08,.5],[.02,.13,-.8]]){let d=new xt(.035,16,6,0,Math.PI,0,Math.PI/2),f=d.attributes.position;for(let y=0;y<f.count;y++){let p=f.getX(y),m=f.getZ(y),x=Math.atan2(m,p);f.setY(y,f.getY(y)*.4+Math.abs(Math.sin(x*9))*.003)}d.computeVertexNormals();let g=new U(d,n);g.position.set(c,.002,h),g.rotation.y=u,i.add(g)}return i}function mb(i){let e=nn({map:i.rockMap,normalMap:i.rockNormal,color:"#8f887c",roughness:.95}),t=ql(new An(.17,.055,10,22,Math.PI),.12,7);t.scale(1,1.15,.9);let n=new U(t,e);n.rotation.y=.25;let s=new Ee;return s.add(n),s.userData.sink=.03,s}function gb(){let i=new Ee,e=new U(new Be(.014,.014,1.1,8),nn({color:"#3d4240",roughness:.95}));return e.rotation.z=Math.PI/2,e.position.y=.012,i.add(e),i.userData.update=(t,n)=>{let s=Math.random()<t*60?1:0;for(let r=0;r<s;r++)n.emit(i.localToWorld(new _((Math.random()-.5)*1.05,.02,0)),1,.005)},i}var yb={chest:[-.48,.5,.35,1],castle:[-1.2,.3,.3,1],wreck:[1.05,.25,-.35,1],amphora:[.42,.56,0,1],diver:[1.75,.6,0,1],coral:[-1.8,.55,0,1],arch:[0,.66,0,1],curtain:[-.75,-.82,0,1]},vb={chest:cb,castle:hb,wreck:ub,amphora:db,diver:fb,coral:pb,arch:mb,curtain:gb};function rp(i,e){let t=vb[i];if(!t)return null;let n=lb(t(e)),[s,r,a,o]=yb[i],l=new Ee;return l.add(n),l.position.set(s,e.sandY(s,r)-(n.userData.sink||.01),r),l.rotation.y=a,l.scale.setScalar(o),l.userData.update=n.userData.update,l}var ao=class i extends U{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Ut;let n=this,s=t.color!==void 0?new ee(t.color):new ee(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new En,u=new _,d=new _,f=new _,g=new He,y=new _(0,0,-1),p=new lt,m=new _,x=new _,M=new lt,v=new He,A=this.camera,S=new Vn(r,a,{samples:c,type:Ai}),R=new Ht({name:l.name!==void 0?l.name:"unspecified",uniforms:Xs.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=S.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=v,this.material=R,this.onBeforeRender=function(C,w,b){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(d,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(d),g.extractRotation(b.matrixWorld),y.set(0,0,-1),y.applyMatrix4(g),y.add(f),x.subVectors(d,y),x.reflect(u).negate(),x.add(d),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(x),A.far=b.far,A.updateMatrixWorld(),A.projectionMatrix.copy(b.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let k=A.projectionMatrix;M.x=(Math.sign(p.x)+k.elements[8])/k.elements[0],M.y=(Math.sign(p.y)+k.elements[9])/k.elements[5],M.z=-1,M.w=(1+k.elements[10])/k.elements[14],p.multiplyScalar(2/p.dot(M)),k.elements[2]=p.x,k.elements[6]=p.y,k.elements[10]=p.z+1-o,k.elements[14]=p.w,n.visible=!1;let B=C.getRenderTarget(),O=C.xr.enabled,V=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(w,A),C.xr.enabled=O,C.shadowMap.autoUpdate=V,C.setRenderTarget(B);let J=b.viewport;J!==void 0&&C.state.viewport(J),n.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};ao.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var _t=4.2,ii=2.3,Tt=2,At=-ii/2,sn=ii/2-.14,oo=At-1.3;function Un(i,e){return At+.17+(.5-e/Tt)*.24+Math.sin(i*2.1)*.03+Math.cos(e*3+i*1.3)*.02+Math.exp(-((i+1.5)**2+(e+.5)**2)*4)*.12+Math.exp(-((i-1.3)**2+(e+.5)**2)*3)*.14}function Ji(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Zi(i,e=[1,1],t=!0){let n=new Ot(i);return t&&(n.colorSpace=It),n.wrapS=n.wrapT=fi,n.repeat.set(e[0],e[1]),n.anisotropy=8,n}function Ks(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function xb(){let e=Ks(21),t=Ji(512,512),n=t.getContext("2d"),s=Ji(512,512),r=s.getContext("2d");n.fillStyle="#b9a27c",n.fillRect(0,0,512,512),r.fillStyle="#606060",r.fillRect(0,0,512,512);let a=["#d8c6a2","#c9b089","#a88d66","#e9e0cc","#7d6a52","#5a5048","#cfa77a","#f2efe6","#8c7a66"];for(let o=0;o<26e3;o++){let l=e()*512,c=e()*512,h=.7+e()*e()*3.2;n.fillStyle=a[Math.floor(e()*a.length)],n.beginPath(),n.ellipse(l,c,h,h*(.6+e()*.4),e()*3,0,Math.PI*2),n.fill();let u=110+Math.round(h*30);r.fillStyle=`rgb(${u},${u},${u})`,r.beginPath(),r.ellipse(l,c,h,h*.8,0,0,Math.PI*2),r.fill()}for(let o=0;o<90;o++){let l=e()*512,c=e()*512,h=3+e()*5,u=30+e()*45;n.fillStyle=`hsl(${25+e()*20}, ${10+e()*20}%, ${u}%)`,n.beginPath(),n.ellipse(l,c,h,h*.7,e()*3,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.25)",n.beginPath(),n.ellipse(l-h*.3,c-h*.3,h*.35,h*.2,0,0,Math.PI*2),n.fill(),r.fillStyle="#e0e0e0",r.beginPath(),r.ellipse(l,c,h,h*.7,0,0,Math.PI*2),r.fill()}return{map:Zi(t,[3,1.5]),normal:(()=>{let o=$s(s,2.5);return o.repeat.set(3,1.5),o})()}}function ad(i,e,t){let r=Ks(t),a=Ji(1024,1024),o=a.getContext("2d"),l=e?8:1;for(let c=0;c<l;c++){let h=c*1024/l,u=1024/l,d=i?16+r()*8:24+r()*10;o.fillStyle=`hsl(${22+r()*8}, ${35+r()*15}%, ${d}%)`,o.fillRect(0,h,1024,u);for(let f=0;f<160;f++){let g=h+r()*u,y=2+r()*6,p=.004+r()*.01,m=r()*6;o.strokeStyle=`rgba(${r()<.5?"0,0,0":"255,220,170"},${.04+r()*.1})`,o.lineWidth=.6+r()*1.8,o.beginPath();for(let x=0;x<=1024;x+=16){let M=g+Math.sin(x*p+m)*y;x===0?o.moveTo(x,M):o.lineTo(x,M)}o.stroke()}for(let f=0;f<(e?1:3);f++){let g=r()*1024,y=h+u*(.2+r()*.6);for(let p=8;p>0;p--)o.strokeStyle=`rgba(30,15,5,${.08+p*.01})`,o.lineWidth=1.5,o.beginPath(),o.ellipse(g,y,p*5,p*1.8,0,0,Math.PI*2),o.stroke()}if(e){o.fillStyle="rgba(0,0,0,0.65)",o.fillRect(0,h,1024,2);let f=r()*1024;o.fillRect(f,h,2,u)}}return a}function Mb(){let e=Ks(31),t=qi(512,33,6,6),n=t.getContext("2d");for(let o=0;o<9e3;o++){let l=Math.round(e()<.5?40+e()*60:170+e()*80);n.fillStyle=`rgba(${l},${l},${l},${.2+e()*.4})`,n.fillRect(e()*512,e()*512,1+e()*2,1+e()*2)}n.lineCap="round";for(let o=0;o<40;o++){let l=e()*512,c=e()*512;n.strokeStyle=`rgba(20,20,20,${.25+e()*.35})`,n.lineWidth=.6+e()*1.4,n.beginPath(),n.moveTo(l,c);for(let h=0;h<8;h++)l+=(e()-.5)*30,c+=(e()-.5)*30,n.lineTo(l,c);n.stroke()}let s=Ji(512,512);s.getContext("2d").drawImage(t,0,0);let r=n.getImageData(0,0,512,512);for(let o=0;o<r.data.length;o+=4){let l=140+r.data[o]*.45;r.data[o]=l,r.data[o+1]=l*.98,r.data[o+2]=l*.94}n.putImageData(r,0,0);let a=$s(s,4);return a.repeat.set(2,2),{map:Zi(t,[2,2]),normal:a}}function bb(){let i=qi(256,41,6,4),e=i.getContext("2d"),t=e.getImageData(0,0,256,256);for(let n=0;n<t.data.length;n+=4){let s=t.data[n]/255;t.data[n]=52+s*22,t.data[n+1]=46+s*20,t.data[n+2]=42+s*18}return e.putImageData(t,0,0),Zi(i,[6,3])}function _b(){let t=Ks(5),n=Ji(512,256),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,"#2b6f86"),r.addColorStop(.45,"#123f55"),r.addColorStop(1,"#061520"),s.fillStyle=r,s.fillRect(0,0,512,256),s.filter="blur(6px)";for(let o=0;o<60;o++){let l=t()*512,c=256*(.25+t()*.5);s.strokeStyle=`rgba(20,60,40,${.15+t()*.2})`,s.lineWidth=3+t()*6,s.beginPath(),s.moveTo(l,256),s.quadraticCurveTo(l+(t()-.5)*60,256-c*.6,l+(t()-.5)*40,256-c),s.stroke()}s.filter="none";let a=qi(128,8,4,8);return s.globalAlpha=.12,s.globalCompositeOperation="overlay",s.drawImage(a,0,0,512,256),Zi(n)}function wb(){let t=Ks(13),n=Ji(512,256),s=n.getContext("2d");s.fillStyle="#4a3324",s.fillRect(0,0,512,256);for(let r=0;r<400;r++){let a=t()*256,o=40+t()*260,l=t()*512;s.strokeStyle=t()<.6?`rgba(20,10,4,${.25+t()*.4})`:`rgba(140,110,80,${.12+t()*.2})`,s.lineWidth=.8+t()*2.5,s.beginPath(),s.moveTo(l,a),s.bezierCurveTo(l+o*.3,a+(t()-.5)*8,l+o*.6,a+(t()-.5)*8,l+o,a+(t()-.5)*6),s.stroke()}return Zi(n,[3,1])}function Eb(){let i=Ji(1024,512),e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#2b8fc4"),t.addColorStop(.45,"#0f4f86"),t.addColorStop(1,"#04172e"),e.fillStyle=t,e.fillRect(0,0,1024,512),e.globalCompositeOperation="lighter";for(let n=0;n<9;n++){let s=80+n*110+Math.random()*40,r=e.createLinearGradient(s,0,s+120,512);r.addColorStop(0,"rgba(160,220,255,0.18)"),r.addColorStop(1,"rgba(160,220,255,0)"),e.fillStyle=r,e.beginPath(),e.moveTo(s,0),e.lineTo(s+30+Math.random()*30,0),e.lineTo(s+200,512),e.lineTo(s+90,512),e.fill()}e.globalCompositeOperation="source-over";for(let n=0;n<2;n++){e.fillStyle=n?"rgba(3,18,34,0.95)":"rgba(10,40,70,0.7)",e.beginPath(),e.moveTo(0,512);for(let s=0;s<=1024;s+=16)e.lineTo(s,400-n*30+Math.sin(s*.013+n*3)*30+Math.sin(s*.051)*12+Math.random()*8-n*-60);e.lineTo(1024,512),e.fill()}e.fillStyle="rgba(180,220,255,0.35)";for(let n=0;n<40;n++){let s=600+Math.random()*260,r=150+Math.random()*90;e.beginPath(),e.ellipse(s,r,7,2.5,.1,0,Math.PI*2),e.fill()}return Zi(i)}function Sb(){let e=Ji(64,64),t=e.getContext("2d"),n=t.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,0.05)"),n.addColorStop(.7,"rgba(220,245,255,0.18)"),n.addColorStop(.88,"rgba(255,255,255,0.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),t.fillStyle="rgba(255,255,255,0.95)",t.beginPath(),t.ellipse(64*.36,64*.33,64*.1,64*.06,-.6,0,Math.PI*2),t.fill(),new Ot(e)}function Tb(){let e=Ji(32,32),t=e.getContext("2d"),n=t.createRadialGradient(32/2,32/2,0,32/2,32/2,32/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,32,32),new Ot(e)}function Rb(i,e,t){let n=Ks(e),s=new Ri(i,5),r=s.attributes.position,a=[n()*9,n()*9,n()*9,n()*9],o=new Float32Array(r.count*3),l=new ee,c=new ee("#3f5a2a"),h=new ee("#2a2622"),u=new _;for(let d=0;d<r.count;d++){u.fromBufferAttribute(r,d).normalize();let f=Math.sin(u.x*3.1+a[0])*Math.sin(u.y*2.7+a[1])*Math.sin(u.z*3.3+a[2])*.22+Math.sin(u.x*9+u.z*7+a[3])*.04+Math.sin(u.y*13+u.x*11)*.025;f+=Math.round(u.y*5+Math.sin(u.x*4)*.4)*.012;let g=i*(1+f),y=u.x*g*1.15,p=Math.max(u.y*g*.8,-i*.25),m=u.z*g;r.setXYZ(d,y,p,m);let x=.5+.5*Math.sin(u.y*22+Math.sin(u.x*5)*2);l.copy(t).multiplyScalar(.75+x*.35+f*.8),l.lerp(h,Math.max(0,-f*2.5)),u.y>.55&&l.lerp(c,Math.min(.75,(u.y-.55)*2.2*(.5+.5*Math.sin(u.x*6+a[0])))),o[d*3]=l.r,o[d*3+1]=l.g,o[d*3+2]=l.b}return s.setAttribute("color",new rt(o,3)),s.computeVertexNormals(),s}function $l(i,e,t,n=8){let s=new mi(i),r=32,a=new ei(s,r,1,n,!1),o=a.attributes.position,l=new _,c=new _;for(let h=0;h<=r;h++){let u=h/r;s.getPointAt(u,l);let d=e+(t-e)*u;for(let f=0;f<=n;f++){let g=h*(n+1)+f;c.fromBufferAttribute(o,g).sub(l).multiplyScalar(d*(.85+.3*Math.sin(f*2.3+h*.7))),o.setXYZ(g,l.x+c.x,l.y+c.y,l.z+c.z)}}return a.computeVertexNormals(),a}var Ab={name:"TIRShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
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
    }`},Yl=class{constructor(e="medium"){this.q=e,this.scene=new Ln,this.scene.background=new ee("#07090b"),this.scene.fog=new qr("#07090b",9,20),this.camera=new Ut(45,1,.1,100),this.yaw=0,this.pitch=.06,this.dist=5.6,this.target=new _(0,-.1,0),this.fovK=1,this.baseFov=45,this.warmed=!1,this.fishKey="",this.decor=new Map,this.decorKey="",this.fish=[],this.time=0,this.tankBox=new Rn(new _(-_t/2,At,-Tt/2),new _(_t/2,sn,Tt/2)),xs.uAquaSurf.value=sn,this.build()}build(){let e=this.scene,t=this.q==="low";e.add(new yi("#c8d8e0","#1a1410",.35));let n=new ni("#f2fbff",3.4);n.position.set(.35,6,.6),n.castShadow=!0,n.shadow.mapSize.set(t?512:1024,t?512:1024);let s=n.shadow.camera;s.left=-2.4,s.right=2.4,s.top=1.4,s.bottom=-1.4,s.near=3,s.far=9,n.shadow.bias=-6e-4,n.shadow.normalBias=.02,e.add(n),this.led=n;let r=this.spill=new vi("#7fd6ff",5,9,1.6);r.position.set(0,sn-.3,.4),e.add(r);let a=new vi("#ffb070",14,14,1.8);a.position.set(-4.5,2.4,3.5),e.add(a);let o=new U(new qt(30,12),new me({map:bb(),roughness:.95}));o.position.set(0,oo+6,-Tt/2-.45),o.receiveShadow=!0,e.add(o);let l=Zi(ad(!1,!0,3),[3,3]),c=new U(new qt(30,30),new me({map:l,roughness:.42,metalness:0}));c.rotation.x=-Math.PI/2,c.position.y=oo,e.add(c);let h=Zi(ad(!0,!1,7),[1,1]),u=ad(!0,!1,9),d=u.getContext("2d");d.fillStyle="rgba(0,0,0,0.85)",d.fillRect(u.width/2-3,0,6,u.height),d.strokeStyle="rgba(0,0,0,0.5)",d.lineWidth=6,d.strokeRect(14,14,u.width/2-28,u.height-28),d.strokeRect(u.width/2+14,14,u.width/2-28,u.height-28);let f=Zi(u),g=new me({map:h,roughness:.5}),y=new me({map:f,roughness:.45}),p=At-.06-oo,m=new U(new Ze(_t+.5,p,Tt+.45),[g,g,g,g,y,g]);m.position.y=oo+p/2,m.receiveShadow=!0,e.add(m);let x=new me({color:"#b8b2a6",roughness:.25,metalness:1});for(let pe of[-.18,.18]){let D=new U(new Si(.018,.26,4,8),x);D.position.set(pe,oo+p*.62,(Tt+.45)/2+.035),e.add(D)}let M=new U(new Ze(_t+.08,.03,Tt+.08),new me({color:"#0c0c0c",roughness:.9}));M.position.y=At-.045,e.add(M);let v=new U(new qt(_t,ii),gn(new me({map:_b(),roughness:.9})));this.backMat=v.material,this.backMap=v.material.map,v.position.z=-Tt/2+.005,v.receiveShadow=!0,e.add(v);let A=xb(),S=gn(new me({map:A.map,normalMap:A.normal,roughness:.95})),R=new qt(_t-.01,Tt-.01,90,44);R.rotateX(-Math.PI/2);let C=R.attributes.position;for(let pe=0;pe<C.count;pe++)C.setY(pe,Un(C.getX(pe),C.getZ(pe)));R.computeVertexNormals(),this.sandMat=S;let w=new U(R,S);w.receiveShadow=!0,e.add(w);let b=this.skirtMat=gn(new me({map:A.map,roughness:1,color:"#a89880"})),k=(pe,D,le,Y)=>{let de=[],ge=[],qe=[];for(let dt=0;dt<=60;dt++){let yn=dt/60,Hn=pe+(le-pe)*yn,ur=D+(Y-D)*yn;if(de.push(Hn,At,ur,Hn,Un(Hn,ur),ur),ge.push(yn*3,0,yn*3,.35),dt<60){let Di=dt*2;qe.push(Di,Di+2,Di+1,Di+1,Di+2,Di+3)}}let Ct=new Oe;Ct.setAttribute("position",new Re(de,3)),Ct.setAttribute("uv",new Re(ge,2)),Ct.setIndex(qe),Ct.computeVertexNormals();let cn=new U(Ct,b);cn.material.side=$e,e.add(cn)},B=_t/2-.004,O=Tt/2-.004;k(-B,O,B,O),k(-B,-O,-B,O),k(B,O,B,-O);let V=Mb(),J=gn(new me({vertexColors:!0,map:V.map,normalMap:V.normal,normalScale:new re(1.4,1.4),roughness:.9}));[[-1.45,-.5,.42,"#7b766c"],[-1,-.7,.26,"#6f6a62"],[-1.75,.05,.2,"#837c70"],[1.3,-.5,.5,"#76726a"],[.75,-.72,.24,"#6a665e"],[1.8,.2,.18,"#8a8378"],[.25,.35,.12,"#7e786e"]].forEach(([pe,D,le,Y],Q)=>{let de=new U(Rb(le,100+Q,new ee(Y)),J);de.position.set(pe,Un(pe,D)-le*.08,D),de.rotation.y=Q*1.7,de.castShadow=!0,de.receiveShadow=!0,e.add(de)});let ie=gn(new me({map:wb(),roughness:.92,color:"#b59a84"})),$=[$l([new _(-.9,Un(-.9,-.3),-.3),new _(-.3,0+At+.5,-.55),new _(.3,At+1.05,-.7),new _(.6,At+1.5,-.82)],.1,.03),$l([new _(-.3,At+.5,-.55),new _(-.55,At+.95,-.65),new _(-.5,At+1.35,-.8)],.05,.015),$l([new _(.1,At+.85,-.65),new _(.45,At+.95,-.45),new _(.7,At+1.15,-.4)],.04,.012),$l([new _(-.2,Un(-.2,.1),.1),new _(.3,At+.36,-.1),new _(.7,At+.55,-.35)],.06,.02)];this.decorCtx={sandY:Un,rockMap:V.map,rockNormal:V.normal,barkMap:ie.map};let j=new U(jt($),ie);j.castShadow=!0,j.receiveShadow=!0,e.add(j);let se=Ks(77),ce=ip({sandY:Un,SURF:sn,BOT:At,TW:_t,TD:Tt,lite:t,anubiasSpots:[[-1.45,Un(-1.45,-.5)+.3,-.32,7],[1.3,Un(1.3,-.5)+.36,-.28,9],[.75,Un(.75,-.72)+.16,-.6,4]],fernSpots:[[-.3,At+.52,-.52,8],[.12,At+.88,-.64,6],[.62,At+.56,-.36,5]],carpetPatches:[[-.35,.5,.65],[.85,.55,.5],[-1.5,.6,.4],[1.75,.62,.32],[.25,.68,.4]]});e.add(ce.group),this.floaters=ce.floaters;let be=t?160:420,Se=new mn(new Ri(.03,1),gn(new me({roughness:.6})),be),W=new He,ne=new ft,ve=new _,ue=new _,Te=new ee,Fe=["#d8d0c0","#8a8278","#5d554c","#b49a78","#e8e4da","#6e5a48"];for(let pe=0;pe<be;pe++){let D=(se()-.5)*(_t-.1),le=Tt/2-.05-se()*se()*1.2,Y=.4+se()*1.2;ne.setFromEuler(new Lt(se()*3,se()*6,se()*3)),W.compose(ue.set(D,Un(D,le),le),ne,ve.set(Y,Y*.6,Y*.85)),Se.setMatrixAt(pe,W),Se.setColorAt(pe,Te.set(Fe[Math.floor(se()*Fe.length)]))}Se.receiveShadow=!0,e.add(Se);let We=new ti({color:"#e8f6f8",roughness:.05,metalness:0,transparent:!0,opacity:.25,clearcoat:1}),ht=gn(new me({color:"#141716",roughness:.5})),Ge=new Ee,Ft=new U(new Be(.045,.045,1.25,16),We),H=new U(new Be(.025,.025,1.05,12),gn(new me({color:"#6a4a30",roughness:.6}))),ln=new U(new Be(.05,.05,.14,16),ht);ln.position.y=.68;let et=new U(new Be(.01,.01,.5,6),ht);et.position.y=.98,Ge.add(Ft,H,ln,et),Ge.position.set(1.88,sn-.6,-Tt/2+.09),Ge.rotation.z=.06,e.add(Ge);let Ke=new Ee,De=new U(new Be(.03,.03,ii,12),ht);De.position.y=.25;let wt=new U(new Be(.055,.055,.32,16),gn(new me({color:"#2b2f2c",roughness:.6})));wt.position.y=-ii/2+.55,Ke.add(De,wt),Ke.position.set(-1.92,0,-Tt/2+.1),e.add(Ke);let Ue=$s(qi(256,17,4,4),3);Ue.repeat.set(3,1.5),this.ripple=Ue;let L=new U(new qt(_t-.01,Tt-.01),new ti({color:"#a9dce4",roughness:.03,metalness:0,transparent:!0,opacity:.35,normalMap:Ue,normalScale:new re(.35,.35),side:$e,depthWrite:!1,ior:1.33,specularIntensity:1}));L.rotation.x=-Math.PI/2,L.position.y=sn,L.renderOrder=6,e.add(L),this.surfTop=L,t||(this.tir=new ao(new qt(_t-.01,Tt-.01),{textureWidth:512,textureHeight:512,clipBias:.003,shader:Ab}),this.tir.material.transparent=!0,this.tir.material.depthWrite=!1,this.tir.rotation.x=Math.PI/2,this.tir.position.y=sn,this.tir.renderOrder=6,e.add(this.tir));let E=new Jt({color:"#dff6ff",transparent:!0,opacity:.35,depthWrite:!1});for(let[pe,D,le,Y]of[[_t,0,Tt/2-.003,0],[_t,0,-Tt/2+.003,0],[Tt,-_t/2+.003,0,Math.PI/2],[Tt,_t/2-.003,0,Math.PI/2]]){let Q=new U(new qt(pe,.018),E);Q.position.set(D,sn-.005,le),Q.rotation.y=Y,Q.renderOrder=7,e.add(Q)}this.rayMat=new Ht({uniforms:{uTime:xs.uAquaTime},transparent:!0,depthWrite:!1,blending:Mn,side:$e,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec2 vUv;
        void main(){
          float edge = pow(sin(3.14159 * vUv.x), 2.0);
          float fall = pow(vUv.y, 1.6);
          float flick = 0.55 + 0.45 * sin(uTime * 0.6 + vUv.x * 7.0 + vUv.y * 2.0) * sin(uTime * 0.37 + vUv.x * 13.0);
          gl_FragColor = vec4(vec3(0.75, 0.95, 1.0) * edge * fall * flick * 0.075, 1.0);
        }`}),this.rays=new Ee;for(let pe=0;pe<9;pe++){let D=.18+se()*.45,le=new U(new qt(D,sn-At-.15),this.rayMat);le.position.set(-_t/2+.4+pe/8*(_t-.8)+(se()-.5)*.2,(sn+At)/2+.05,(se()-.5)*(Tt-.6)),le.rotation.z=.12+(se()-.5)*.08,le.renderOrder=8,this.rays.add(le)}e.add(this.rays);let G=new U(new Ze(_t+.04,ii+.04,Tt+.04),new ti({color:"#eaf8f6",roughness:0,metalness:0,transparent:!0,opacity:.08,clearcoat:1,clearcoatRoughness:0,depthWrite:!1}));G.renderOrder=10,e.add(G);let te=new ti({color:"#7ec4ae",roughness:.05,transparent:!0,opacity:.55,depthWrite:!1}),ae=new me({color:"#0d0f0e",roughness:.6,transparent:!0,opacity:.85}),K=_t/2+.02,Ae=ii/2+.02,fe=Tt/2+.02,xe=.035,st=(pe,D,le,Y,Q,de,ge)=>{let qe=new U(new Ze(pe,D,le),ge);qe.position.set(Y,Q,de),qe.renderOrder=11,e.add(qe)};for(let pe of[-K,K])for(let D of[-fe,fe])st(xe,ii+.04,xe,pe,0,D,te),st(.02,ii-.05,.02,pe-Math.sign(pe)*.03,0,D-Math.sign(D)*.03,ae);for(let pe of[-Ae,Ae]){for(let D of[-fe,fe])st(_t+.07,xe,xe,0,pe,D,te);for(let D of[-K,K])st(xe,xe,Tt+.07,D,pe,0,te)}for(let pe of[-fe+.03,fe-.03])st(_t-.02,.02,.02,0,At+.01,pe,ae);let oe=new me({color:"#1a1c1e",roughness:.35,metalness:.6}),we=new U(new Ze(_t-.3,.05,.32),oe);we.position.set(0,ii/2+.3,.1),e.add(we);for(let pe of[-(_t-.3)/2,(_t-.3)/2]){let D=new U(new Ze(.04,.28,.3),oe);D.position.set(pe+Math.sign(pe)*.15,ii/2+.16,.1),e.add(D)}let ze=new U(new qt(_t-.4,.22),new Jt({color:"#ffffff"}));ze.rotation.x=Math.PI/2,ze.position.set(0,ii/2+.272,.1),e.add(ze),this.bubbleN=70,this.bubblePos=new Float32Array(this.bubbleN*3),this.bubbleSize=new Float32Array(this.bubbleN),this.bubbleSeed=new Float32Array(this.bubbleN);for(let pe=0;pe<this.bubbleN;pe++)this.bubbleSeed[pe]=Math.random()*100,this.resetBubble(pe,!0);let Xe=new Oe;Xe.setAttribute("position",new rt(this.bubblePos,3)),Xe.setAttribute("aSize",new rt(this.bubbleSize,1)),this.bubbleU={map:{value:Sb()},uScale:{value:400}},this.bubbles=new Gn(Xe,new Ht({uniforms:this.bubbleU,transparent:!0,depthWrite:!1,vertexShader:`attribute float aSize; uniform float uScale;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map;
        void main(){ vec4 c = texture2D(map, gl_PointCoord); gl_FragColor = c; }`})),this.bubbles.renderOrder=9,this.bubbles.frustumCulled=!1,e.add(this.bubbles),this.dbN=160,this.dbPos=new Float32Array(this.dbN*3).fill(-50),this.dbSize=new Float32Array(this.dbN),this.dbSeed=new Float32Array(this.dbN).map(()=>Math.random()*100),this.dbNext=0;let _e=new Oe;_e.setAttribute("position",new rt(this.dbPos,3)),_e.setAttribute("aSize",new rt(this.dbSize,1)),this.decorBubbles=new Gn(_e,this.bubbles.material),this.decorBubbles.renderOrder=9,this.decorBubbles.frustumCulled=!1,e.add(this.decorBubbles);let ot=t?120:300;this.speckPos=new Float32Array(ot*3);for(let pe=0;pe<ot;pe++)this.speckPos[pe*3]=(Math.random()-.5)*(_t-.1),this.speckPos[pe*3+1]=At+.3+Math.random()*(sn-At-.35),this.speckPos[pe*3+2]=(Math.random()-.5)*(Tt-.1);let Qe=new Oe;Qe.setAttribute("position",new rt(this.speckPos,3)),this.specks=new Gn(Qe,new Qn({size:.012,map:Tb(),transparent:!0,opacity:.45,depthWrite:!1,color:"#e6f2e8"})),this.specks.frustumCulled=!1,e.add(this.specks)}emit(e,t=1,n=.03){for(let s=0;s<t;s++){let r=this.dbNext;this.dbNext=(this.dbNext+1)%this.dbN,this.dbPos[r*3]=e.x+(Math.random()-.5)*n*2,this.dbPos[r*3+1]=e.y+Math.random()*n,this.dbPos[r*3+2]=e.z+(Math.random()-.5)*n*2,this.dbSize[r]=.01+Math.random()*Math.random()*.03}}setDecor(e){let t=e.slice().sort().join("|");if(t===this.decorKey)return;this.decorKey=t;let n=new Set(e);for(let[o,l]of this.decor)n.has(o)||(this.scene.remove(l),l.traverse(c=>{c.isMesh&&(c.geometry.dispose(),c.material.dispose())}),this.decor.delete(o));for(let o of n){if(this.decor.has(o))continue;let l=rp(o,this.decorCtx);l&&(this.scene.add(l),this.decor.set(o,l))}let s=n.has("led_moon");this.led.color.set(s?"#9cc0ff":"#f2fbff"),this.led.intensity=s?2.6:3.4,this.spill.color.set(s?"#4f7cff":"#7fd6ff"),xs.uAquaColor.value.set(s?"#163a63":"#1f5f66");let r=n.has("sand_black");this.sandMat.color.set(r?"#3b3a3a":"#ffffff"),this.skirtMat.color.set(r?"#323030":"#a89880");let a=n.has("bg_ocean");a&&!this.oceanMap&&(this.oceanMap=Eb()),this.backMat.map=a?this.oceanMap:this.backMap,this.backMat.needsUpdate=!0}resetBubble(e,t){let n=e%4!==3,s=n?-1.62:1.6,r=n?-.72:-.8;this.bubblePos[e*3]=s+(Math.random()-.5)*.06,this.bubblePos[e*3+1]=t?At+Math.random()*(sn-At):n?Un(s,r)+.05:sn-.35-Math.random()*.1,this.bubblePos[e*3+2]=r+(Math.random()-.5)*.06,this.bubbleSize[e]=.012+Math.random()*Math.random()*.035}setFish(e){let t=e.map(n=>n.sp.id+":"+n.len.toFixed(1)).join("|");if(t!==this.fishKey){this.fishKey=t;for(let n of this.fish)this.scene.remove(n.group),xi(n);this.fish=e.map((n,s)=>{let r=Pi(n.sp,n.len);r.uniforms.uTintOn.value=2;let a=Math.min(1.35,Math.max(.3,.32+r.lenM*.45));return r.group.scale.setScalar(a),r.dispLen=a,r.index=s,r.flat=!!n.sp.shape.flat,r.group.position.copy(this.randomPoint(a,r.flat)),r.data={heading:Math.random()*6.28,target:this.randomPoint(a,r.flat),speed:.25+Math.random()*.2,pause:0},r.group.traverse(o=>{o.userData.fishIndex=s,o.isMesh&&(o.castShadow=!0)}),this.scene.add(r.group),r})}}randomPoint(e,t=!1){let n=(Math.random()-.5)*(_t-e-.4),s=(Math.random()-.5)*(Tt-.7),r=Un(n,s)+.12+e*.08;return new _(n,t?r+Math.random()*.15:r+.1+Math.random()*(sn-.35-r),s)}resize(e,t){this.camera.aspect=e/t,this.baseFov=e/t<1.3?60:45,this.camera.fov=this.baseFov*this.fovK,this.camera.updateProjectionMatrix()}rotate(e,t){this.yaw=Math.max(-.9,Math.min(.9,this.yaw-e*.005)),this.pitch=Math.max(-.15,Math.min(.5,this.pitch+t*.004))}zoom(e,t,n){let s=Math.max(.5,Math.min(1.6,1+e));if(s<1&&t!==void 0){let r=new ja;r.setFromCamera(new re(t,n),this.camera);let a=new _;this.camera.getWorldDirection(a);let o=new En().setFromNormalAndCoplanarPoint(a,this.target),l=r.ray.intersectPlane(o,new _);l&&this.target.lerp(l,1-s)}if(s<1){let r=this.dist*s;r<this.minDist?(this.fovK=Math.max(.5,this.fovK*(r/this.minDist)**.8),this.dist=this.minDist):this.dist=r}else this.fovK<1?this.fovK=Math.min(1,this.fovK*s):this.dist=Math.min(9,this.dist*s),this.dist>4.6&&this.target.lerp(new _(0,-.1,0),Math.min(1,(s-1)*2.5));this.clampTarget()}pan(e,t,n){let s=2*this.dist*Math.tan(this.camera.fov*Math.PI/360)/n,r=new _().setFromMatrixColumn(this.camera.matrixWorld,0),a=new _().setFromMatrixColumn(this.camera.matrixWorld,1);this.target.addScaledVector(r,-e*s).addScaledVector(a,t*s),this.clampTarget()}resetView(){this.target.set(0,-.1,0),this.dist=5.6,this.fovK=1,this.yaw=0,this.pitch=.06}get zoomLevel(){return 5.6/this.dist/this.fovK}clampTarget(){let e=this.target;e.x=Math.max(-_t/2+.2,Math.min(_t/2-.2,e.x)),e.y=Math.max(At+.2,Math.min(sn-.1,e.y)),e.z=Math.max(-Tt/2+.2,Math.min(Tt/2-.2,e.z))}get minDist(){return 1.25}ensureEnv(e){if(this.envRT)return;let t=new gs(e);this.envRT=t.fromScene(new Wl,.04),t.dispose(),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.35}async precompile(e){this.ensureEnv(e),this.update(.016);try{await e.compileAsync(this.scene,this.camera)}catch{}}pick(e,t){let n=new ja;n.setFromCamera(new re(e,t),this.camera);let s=n.intersectObjects(this.fish.map(r=>r.group),!0);return s.length?s[0].object.userData.fishIndex:-1}update(e){this.time+=e,xs.uAquaTime.value=this.time,this.ripple.offset.set(this.time*.02,this.time*.013),sp(this.floaters,this.time,sn,_t,Tt);for(let l of this.fish){let c=l.data,h=l.group.position,u=c.target;c.pause>0&&(c.pause-=e);let d=u.x-h.x,f=u.y-h.y,g=u.z-h.z,y=Math.hypot(d,g),m=Math.atan2(-g,d)-c.heading;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;c.heading+=Math.max(-1.2*e,Math.min(1.2*e,m));let x=c.pause>0?.03:c.speed*(.4+Math.min(1,y));h.x+=Math.cos(c.heading)*x*e,h.z-=Math.sin(c.heading)*x*e,h.y+=Math.max(-.15,Math.min(.15,f))*e;let M=_t/2-l.dispLen*.5-.1,v=Tt/2-l.dispLen*.3-.1;h.x=Math.max(-M,Math.min(M,h.x)),h.z=Math.max(-v,Math.min(v,h.z)),h.y=Math.max(Un(h.x,h.z)+.1+l.dispLen*.06,Math.min(sn-.25,h.y)),l.group.rotation.y=c.heading,l.uniforms.uBend.value+=(Math.max(-.12,Math.min(.12,-m*.25))-l.uniforms.uBend.value)*Math.min(1,e*3),l.uniforms.uFreq.value=1,l.uniforms.uTime.value+=e*(c.pause>0?3:7),l.uniforms.uAmp.value=c.pause>0?.025:.055,y<.25&&(c.target=this.randomPoint(l.dispLen,l.flat),Math.random()<.3&&(c.pause=1+Math.random()*2))}for(let l=0;l<this.bubbleN;l++){let c=this.bubbleSize[l];this.bubblePos[l*3+1]+=e*(.3+c*14),this.bubblePos[l*3]+=Math.sin(this.time*6+this.bubbleSeed[l])*e*.06,this.bubblePos[l*3+2]+=Math.cos(this.time*5+this.bubbleSeed[l])*e*.04,this.bubblePos[l*3+1]>sn-.01&&this.resetBubble(l,!1)}this.bubbles.geometry.attributes.position.needsUpdate=!0;for(let l of this.decor.values())l.userData.update&&l.userData.update(e,this);for(let l=0;l<this.dbN;l++){if(this.dbPos[l*3+1]<-20)continue;let c=this.dbSize[l];this.dbPos[l*3+1]+=e*(.3+c*14),this.dbPos[l*3]+=Math.sin(this.time*6+this.dbSeed[l])*e*.06,this.dbPos[l*3+2]+=Math.cos(this.time*5+this.dbSeed[l])*e*.04,this.dbPos[l*3+1]>sn-.01&&(this.dbPos[l*3+1]=-50)}this.decorBubbles.geometry.attributes.position.needsUpdate=!0;for(let l=0;l<this.speckPos.length;l+=3)this.speckPos[l]+=Math.sin(this.time*.3+l)*e*.01,this.speckPos[l+1]+=Math.sin(this.time*.21+l*.7)*e*.008;this.specks.geometry.attributes.position.needsUpdate=!0;let t=this.camera,n=this.target,s=l=>t.position.set(n.x+Math.sin(this.yaw)*l*Math.cos(this.pitch),n.y+.25+Math.sin(this.pitch)*l,n.z+Math.cos(this.yaw)*l*Math.cos(this.pitch)),r=this.dist;s(r);let a=this.tankBox.clone().expandByScalar(.22);for(let l=0;l<60&&a.containsPoint(t.position);l++)s(r+=.05);t.lookAt(n);let o=this.baseFov*this.fovK;Math.abs(t.fov-o)>.01&&(t.fov=o,t.updateProjectionMatrix());for(let l of this.rays.children)l.rotation.y=this.yaw;if(xs.uAquaStart.value=this.tankBox.distanceToPoint(t.position),this.tir){let l=t.position.y<sn;this.tir.visible=l,this.surfTop.visible=!l,this.tir.material.uniforms.uTime.value=this.time}}render(e){this.ensureEnv(e),this.warmed=!0;let t=e.getDrawingBufferSize(this._sz||(this._sz=new re));if(this.tir){let n=Math.max(256,Math.floor(t.x*.5)),s=Math.max(128,Math.floor(t.y*.5)),r=this.tir.getRenderTarget();(r.width!==n||r.height!==s)&&r.setSize(n,s)}this.bubbleU.uScale.value=t.y/(2*Math.tan(this.camera.fov*Math.PI/360)),e.render(this.scene,this.camera)}};var $n=()=>new _,Zl=class{constructor(e){this.scene=e,this.segs=24,this.radial=8,this.length=2.5;let t=(this.segs+1)*(this.radial+1),n=new Float32Array(t*3),s=[],r=this.radial+1;for(let d=0;d<this.segs;d++)for(let f=0;f<this.radial;f++){let g=d*r+f,y=g+r;s.push(g,y,g+1,y,y+1,g+1)}this.geo=new Oe,this.geo.setAttribute("position",new rt(n,3)),this.geo.setAttribute("normal",new rt(new Float32Array(t*3),3)),this.geo.setIndex(s),this.blankMat=new me({color:"#c8a45a",roughness:.35,metalness:.25}),this.blank=new U(this.geo,this.blankMat),this.blank.frustumCulled=!1,e.add(this.blank),this.handle=new U(new Be(.03,.026,.55,12),new me({color:"#a8835a",roughness:.95})),e.add(this.handle),this.reel=new Ee;let a=new U(new Be(.055,.055,.05,20),new me({color:"#30343a",metalness:.8,roughness:.3}));a.rotation.z=Math.PI/2,this.reel.add(a);let o=new U(new An(.056,.006,6,20),new me({color:"#c0c4c8",metalness:.9,roughness:.2}));o.rotation.y=Math.PI/2,o.position.x=.027,this.reel.add(o),this.crank=new Ee;let l=new U(new Ze(.008,.075,.012),new me({color:"#b8bcc0",metalness:.9,roughness:.25}));l.position.y=.035;let c=new U(new Be(.012,.012,.03,10),new me({color:"#202020",roughness:.6}));c.rotation.z=Math.PI/2,c.position.set(.018,.07,0),this.crank.add(l,c),this.crank.position.x=.04,this.reel.add(this.crank);let h=new U(new Ze(.012,.05,.02),new me({color:"#30343a",metalness:.7,roughness:.3}));h.position.y=.05,this.reel.add(h),e.add(this.reel),this.linePts=40;let u=new Float32Array(this.linePts*3);this.lineGeo=new Oe,this.lineGeo.setAttribute("position",new rt(u,3)),this.lineMat=new zs({color:"#f4f4f0",transparent:!0,opacity:.85}),this.line=new Yr(this.lineGeo,this.lineMat),this.line.frustumCulled=!1,e.add(this.line),this.tip=$n(),this.base=$n(),this.crankAngle=0}setColor(e){this.blankMat.color.set(e)}setStyle(e){this.blankMat.color.set(e.color),this.length=e.len||2.5,this.blankMat.metalness=e.metal!=null?e.metal:.25,this.blankMat.roughness=e.metal?.22:.35,this.baseGlow=e.glow||null,this.blankMat.emissive.set(e.glow||"#000000"),this.blankMat.emissiveIntensity=e.glow?.35:0}update(e,t,n,s,r){let a=this.length;this.base.copy(e);let o=$n().subVectors(s,e),l=o.dot(t),c=o.sub($n().copy(t).multiplyScalar(l)).normalize(),h=[];for(let S=0;S<=this.segs;S++){let R=S/this.segs,C=$n().copy(e).addScaledVector(t,a*R*(1-r*.18*R*R));C.addScaledVector(c,a*r*.55*R*R*R),h.push(C)}this.tip.copy(h[this.segs]);let u=this.geo.attributes.position.array,d=this.geo.attributes.normal.array,f=$n(),g=$n(),y=$n(),p=$n(),m=0;for(let S=0;S<=this.segs;S++){let R=S/this.segs,C=h[Math.max(0,S-1)],w=h[Math.min(this.segs,S+1)];f.subVectors(w,C).normalize(),g.crossVectors(f,n).normalize(),y.crossVectors(g,f).normalize();let b=.017*(1-R)+.0035*R;for(let k=0;k<=this.radial;k++){let B=k/this.radial*Math.PI*2;p.copy(g).multiplyScalar(Math.cos(B)).addScaledVector(y,Math.sin(B)),u[m]=h[S].x+p.x*b,d[m++]=p.x,u[m]=h[S].y+p.y*b,d[m++]=p.y,u[m]=h[S].z+p.z*b,d[m++]=p.z}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0;let x=new ft().setFromUnitVectors(new _(0,1,0),t);this.handle.quaternion.copy(x),this.handle.position.copy(e).addScaledVector(t,-.18);let M=$n().crossVectors(t,n).normalize(),v=$n().crossVectors(M,t).normalize().negate();this.reel.position.copy(e).addScaledVector(t,.05).addScaledVector(v,.085);let A=new He().makeBasis(M,$n().copy(v).negate(),$n().copy(t).negate());this.reel.quaternion.setFromRotationMatrix(A),this.crank.rotation.x=this.crankAngle}updateLine(e,t,n=!0){if(this.line.visible=n,!n)return;let s=this.tip,r=s.distanceTo(e),a=Math.max(0,1-t)*(.15+r*.045),o=this.lineGeo.attributes.position.array;for(let l=0;l<this.linePts;l++){let c=l/(this.linePts-1);o[l*3]=s.x+(e.x-s.x)*c,o[l*3+1]=s.y+(e.y-s.y)*c-a*4*c*(1-c),o[l*3+2]=s.z+(e.z-s.z)*c}this.lineGeo.attributes.position.needsUpdate=!0}},Jl=class{constructor(e){this.group=new Ee;let t=new U(new xt(.06,16,8,0,Math.PI*2,0,Math.PI/2),new me({color:"#f4f4f4",roughness:.3})),n=new U(new xt(.06,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new me({color:"#e0281e",roughness:.3})),s=new U(new Be(.008,.008,.16,6),new me({color:"#f4f4f4"}));s.position.y=.1;let r=new me({color:"#ff8a00",emissive:"#ff6a00",emissiveIntensity:.6}),a=new U(new xt(.018,8,6),r);a.position.y=.18,this.tipMat=r,this.group.add(t,n,s,a),e.add(this.group),this.group.visible=!1}},Kl=class{constructor(e){this.scene=e,this.max=400,this.pos=new Float32Array(this.max*3),this.col=new Float32Array(this.max*3),this.vel=new Float32Array(this.max*3),this.life=new Float32Array(this.max),this.maxLife=new Float32Array(this.max);let t=new Oe;t.setAttribute("position",new rt(this.pos,3)),t.setAttribute("color",new rt(this.col,3)),this.points=new Gn(t,new Qn({size:.14,map:Fl(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Mn,sizeAttenuation:!0})),this.points.frustumCulled=!1,this.points.renderOrder=8,e.add(this.points),this.next=0,this.rings=[];let n=new El(.85,1,40);n.rotateX(-Math.PI/2);for(let s=0;s<16;s++){let r=new U(n,new Jt({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}));r.visible=!1,r.renderOrder=7,r.userData={t:0,dur:1,size:1},e.add(r),this.rings.push(r)}this.ringIdx=0}splash(e,t=1,n=40){for(let s=0;s<n;s++){let r=this.next;this.next=(this.next+1)%this.max;let a=Math.random()*Math.PI*2,o=Math.random()*.15*t;this.pos[r*3]=e.x+Math.cos(a)*o,this.pos[r*3+1]=e.y+.02,this.pos[r*3+2]=e.z+Math.sin(a)*o;let l=(.5+Math.random()*1.6)*t;this.vel[r*3]=Math.cos(a)*l*.6,this.vel[r*3+1]=(1.5+Math.random()*2.5)*Math.sqrt(t),this.vel[r*3+2]=Math.sin(a)*l*.6,this.life[r]=this.maxLife[r]=.5+Math.random()*.6}this.ripple(e,t*1.4,1.4),this.ripple(e,t*.8,1)}ripple(e,t=1,n=1.6){let s=this.rings[this.ringIdx];this.ringIdx=(this.ringIdx+1)%this.rings.length,s.position.set(e.x,.04,e.z),s.userData.t=0,s.userData.dur=n,s.userData.size=t,s.visible=!0}update(e,t){for(let n=0;n<this.max;n++){if(this.life[n]<=0){this.col[n*3]=this.col[n*3+1]=this.col[n*3+2]=0;continue}this.life[n]-=e,this.vel[n*3+1]-=9.8*e,this.pos[n*3]+=this.vel[n*3]*e,this.pos[n*3+1]+=this.vel[n*3+1]*e,this.pos[n*3+2]+=this.vel[n*3+2]*e,this.pos[n*3+1]<-.05&&(this.life[n]=0);let s=Math.max(0,this.life[n]/this.maxLife[n])*.75;this.col[n*3]=s*.95,this.col[n*3+1]=s*.98,this.col[n*3+2]=s}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0;for(let n of this.rings){if(!n.visible)continue;let s=n.userData;s.t+=e;let r=s.t/s.dur;if(r>=1){n.visible=!1;continue}let a=.1+r*s.size;n.scale.set(a,1,a),n.position.y=t.waterHeight(n.position.x,n.position.z)+.02,n.material.opacity=(1-r)*.5}}};var lo=Math.PI/180,Ql=class{constructor(){this.native=typeof window.FishingNative!="undefined"?window.FishingNative:null,this.mode=this.native?"native":"none",this.grav=[0,9.81,0],this.gyro=[0,0,0],this.hasGyro=!1,this.sensorFresh=!1,this.lastMotion=0,this.sensitivity=1,this.useSensors=!0,this.pitch=0,this.roll=0,this.calibPitch=35,this.calibRoll=0,this.steer=0,this.raise=0,this.gyroMag=0,this.keySteer=0,this.keys={},this.pointerSteer=0,this.pointerSteerActive=!1,this.swingQueue=[],this.capturing=!1,this.peak=0,this.capT=0,this.cooldown=0,this.swingThreshold=3.6,this._onMotion=this._onMotion.bind(this),window.addEventListener("keydown",e=>{this.keys[e.code]=!0,e.code==="Space"&&this.swingQueue.push(9)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1})}async enableBrowserMotion(){if(this.native)return!0;try{return typeof DeviceMotionEvent!="undefined"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(window.addEventListener("devicemotion",this._onMotion),!0)}catch{return!1}}_screenAngle(){return screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:typeof window.orientation=="number"?(window.orientation+360)%360:0}_remap(e,t,n,s){switch(this._screenAngle()){case 90:s[0]=-t,s[1]=e;break;case 180:s[0]=-e,s[1]=-t;break;case 270:s[0]=t,s[1]=-e;break;default:s[0]=e,s[1]=t}s[2]=n}_onMotion(e){let t=e.accelerationIncludingGravity;if(!t||t.x===null)return;let n=[0,0,0];this._remap(t.x,t.y,t.z,n);for(let r=0;r<3;r++)this.grav[r]+=(n[r]-this.grav[r])*.25;let s=e.rotationRate;if(s&&s.alpha!==null){let r=[0,0,0];this._remap((s.beta||0)*lo,(s.gamma||0)*lo,(s.alpha||0)*lo,r),this.gyro=r,this.hasGyro=!0}this.mode="motion",this.lastMotion=performance.now()}sensorsAvailable(){return this.useSensors?this.mode==="native"?this.sensorFresh:this.mode==="motion"?performance.now()-this.lastMotion<1500:!1:!1}calibrate(){this.calibPitch=this.pitch,this.calibRoll=this.roll}update(e){if(this.native)try{let c=this.native.getSensors().split(",").map(Number);this.grav[0]=c[0],this.grav[1]=c[1],this.grav[2]=c[2],this.gyro[0]=c[3],this.gyro[1]=c[4],this.gyro[2]=c[5],this.hasGyro=c[6]===1,this.sensorFresh=c[7]===1}catch{this.sensorFresh=!1}let[t,n,s]=this.grav;this.pitch=Math.atan2(s,Math.max(Math.abs(n),.001)*Math.sign(n||1))/lo,this.roll=Math.atan2(-t,n)/lo,this.keySteer=(this.keys.ArrowRight||this.keys.KeyD?1:0)-(this.keys.ArrowLeft||this.keys.KeyA?1:0);let r=(this.keys.ArrowUp||this.keys.KeyW?1:0)-(this.keys.ArrowDown||this.keys.KeyS?1:0);if(this.sensorsAvailable()){let c=this.roll-this.calibRoll;this.steer=ap(c/28,-1,1),this.raise=ap((this.calibPitch-this.pitch)/25,-1,1),this.keySteer&&(this.steer=this.keySteer)}else{let c=this.keySteer||(this.pointerSteerActive?this.pointerSteer:0);this.steer+=(c-this.steer)*Math.min(1,e*8),this.raise+=(r*.8-this.raise)*Math.min(1,e*5)}let[a,o,l]=this.gyro;this.gyroMag=Math.sqrt(a*a+o*o+l*l)*this.sensitivity,(!this.useSensors||!this.hasGyro)&&(this.gyroMag=0),this.cooldown>0&&(this.cooldown-=e),!this.capturing&&this.cooldown<=0&&this.gyroMag>this.swingThreshold&&(this.capturing=!0,this.peak=0,this.capT=0),this.capturing&&(this.peak=Math.max(this.peak,this.gyroMag),this.capT+=e,this.capT>.16&&(this.capturing=!1,this.cooldown=.45,this.swingQueue.push(this.peak)))}popSwing(){if(!this.swingQueue.length)return 0;let e=Math.max(...this.swingQueue);return this.swingQueue.length=0,e}clearSwings(){this.swingQueue.length=0}};function ap(i,e,t){return i<e?e:i>t?t:i}var Ii=typeof window.FishingNative!="undefined"?window.FishingNative:null,Ve={enabled:!0,strength:1,_lastRumble:0,available(){if(Ii)try{return Ii.hasVibrator()}catch{return!1}return typeof navigator.vibrate=="function"},buzz(i,e=255){if(this.enabled&&(e=Math.round(Math.min(255,e*this.strength)),!(e<=0))){if(Ii){try{Ii.vibrate(Math.round(i),e)}catch{}return}navigator.vibrate&&navigator.vibrate(Math.max(5,Math.round(i*Math.max(.3,e/255))))}},pattern(i){if(!this.enabled)return;if(Ii){try{Ii.pattern(i.map(n=>Math.round(n[0])).join(","),i.map(n=>Math.round(Math.min(255,n[1]*this.strength))).join(","))}catch{}return}if(!navigator.vibrate)return;let e=[],t=!0;for(let[n,s]of i){let r=s>0;e.length===0&&!r&&(e.push(0),t=!1),r===t?(e.push(n),t=!t):e[e.length-1]+=n}navigator.vibrate(e)},rumble(i,e){if(!this.enabled||i<=.02)return;let t=Ii?95:140;e-this._lastRumble<t||(this._lastRumble=e,Ii?this.buzz(t+15,25+i*230):navigator.vibrate&&navigator.vibrate(Math.round(10+i*90)))},stop(){if(Ii)try{Ii.cancelVibration()}catch{}else navigator.vibrate&&navigator.vibrate(0)},nibble(){this.buzz(28,90)},bite(){this.pattern([[140,255],[70,0],[220,255],[60,0],[90,200]])},cast(){this.pattern([[18,120],[40,0],[30,200]])},land(){this.buzz(25,70)},hookSet(){this.pattern([[60,255],[30,0],[40,180]])},jump(){this.pattern([[80,255],[40,0],[120,220]])},snap(){this.pattern([[350,255],[60,0],[80,120]])},catch(){this.pattern([[60,180],[60,0],[60,220],[60,0],[200,255]])},tick(){this.buzz(12,60)}};var op=new _(0,-1,0),Cb=new _,Qs=new _,lp=new _,od=new _,ld=new _,cp=new ft;function sa(i,e,t,n=10){let s=[];for(let a=0;a<=6;a++){let o=a/6*Math.PI/2;s.push(new re(Math.sin(o)*e,Math.cos(o)*e))}for(let a=0;a<=6;a++){let o=Math.PI/2+a/6*Math.PI/2;s.push(new re(Math.sin(o)*t,-i+Math.cos(o)*t))}return s.reverse(),new Bs(s,n)}var jl=class{constructor(e){this.root=new Ee;let t=(g,y=.85,p={})=>new me({color:g,roughness:y,...p}),n={skin:t("#c99475",.6),shirt:t("#8a6f55",.9),vest:t("#5a6638",.9),pocket:t("#4a5530",.95),waders:t("#3b4334",.55),boot:t("#2a221c",.6),hat:t("#bfae86",.95),band:t("#6b4b2e",.8),glove:t("#3a3a36",.7)};this.hiddenMat=new Jt({colorWrite:!1,depthWrite:!1}),this.meshes=[];let s=(g,y,p,m=0,x=0,M=0)=>{let v=new U(y,p);return v.position.set(m,x,M),v.castShadow=!0,v.userData.mat=p,v.frustumCulled=!1,g.add(v),this.meshes.push(v),v},r=this.pelvis=new Ee;r.position.y=.93,this.root.add(r),s(r,new xt(.17,14,10),n.waders,0,.02,0).scale.set(1.08,.75,.78),this.legs=[-1,1].map(g=>{let y=new Ee;y.position.set(g*.095,-.02,0),r.add(y),s(y,sa(.42,.085,.062),n.waders);let p=new Ee;return p.position.y=-.43,y.add(p),s(p,sa(.4,.062,.05),n.waders),s(p,new Ze(.1,.09,.25),n.boot,0,-.43,-.045).geometry.translate(0,0,0),{thigh:y,shin:p}});let o=this.torso=new Ee;o.position.y=.04,r.add(o),s(o,sa(.5,.15,.16,14),n.shirt,0,.53,0).scale.set(1.12,1,.72),s(o,sa(.36,.163,.172,14),n.vest,0,.5,0).scale.set(1.13,1,.76);for(let[g,y]of[[-.08,.3],[.08,.3],[-.085,.42],[.085,.42]])s(o,new Ze(.085,.075,.03),n.pocket,g,y,-.128);let h=s(o,new Ze(.24,.2,.05),n.waders,0,.12,-.1);h.rotation.x=.05;let u=this.head=new Ee;u.position.y=.6,o.add(u),s(u,new Be(.05,.055,.1,10),n.skin,0,.02,0),s(u,new xt(.105,16,12),n.skin,0,.14,0).scale.set(.92,1.1,1),s(u,new xt(.02,8,6),n.skin,0,.13,-.1),s(u,new Be(.1,.112,.1,16),n.hat,0,.24,.005),s(u,new Be(.104,.104,.025,16),n.band,0,.205,.005);let f=s(u,new Be(.175,.19,.012,20,1,!0),n.hat,0,.19,.005);f.material=f.userData.mat=n.hat.clone(),f.material.side=$e,this.arms=[-1,1].map(g=>{let y=new Ee;y.position.set(g*.2,.49,0),o.add(y),s(y,new xt(.06,10,8),n.vest);let p=new Ee;y.add(p),s(p,sa(.29,.055,.045),n.shirt);let m=new Ee;return m.position.y=-.29,p.add(m),s(m,sa(.25,.045,.036),n.shirt),s(m,new xt(.045,10,8),n.glove,0,-.27,0).scale.set(.8,1.15,.65),{shoulder:y,upper:p,fore:m,s:g}}),this.walkAmp=0,this.root.visible=!0,this.setReflect(!1),e.add(this.root)}setReflect(e){for(let t of this.meshes)t.material=e?t.userData.mat:this.hiddenMat}reach(e,t,n){this.torso.updateWorldMatrix(!0,!1);let a=Cb.copy(t);this.torso.worldToLocal(a);let o=e.shoulder.position;Qs.copy(a).sub(o);let l=Math.min(Math.max(Qs.length(),.08),.29+.27-.005);Qs.normalize();let c=(.29*.29+l*l-.27*.27)/(2*.29*l),h=Math.acos(Math.min(1,Math.max(-1,c)));lp.copy(n).addScaledVector(Qs,-n.dot(Qs)).normalize(),od.copy(Qs).multiplyScalar(Math.cos(h)).addScaledVector(lp,Math.sin(h)).normalize(),e.upper.quaternion.setFromUnitVectors(op,od),ld.copy(Qs).multiplyScalar(l).sub(od.clone().multiplyScalar(.29)).normalize(),cp.copy(e.upper.quaternion).invert(),ld.applyQuaternion(cp),e.fore.quaternion.setFromUnitVectors(op,ld)}update(e,t){let n=-Math.sin(t.yaw),s=-Math.cos(t.yaw);this.root.position.set(t.eye.x-n*.07,t.eye.y-t.eyeH,t.eye.z-s*.07),this.root.rotation.set(t.pitch||0,t.yaw,t.roll||0,"YXZ"),this.walkAmp+=((t.walking||0)-this.walkAmp)*Math.min(1,e*6);let r=this.walkAmp,a=t.walkPhase||0;if(t.seated){this.pelvis.position.y=.33;for(let h of this.legs)h.thigh.rotation.set(1.45,0,h===this.legs[0]?.08:-.08),h.shin.rotation.x=-1.5;this.torso.rotation.x=-.12}else this.pelvis.position.y=.93-r*.015,this.legs.forEach((h,u)=>{let d=a+(u?Math.PI:0);h.thigh.rotation.set(Math.sin(d)*.42*r,0,0),h.shin.rotation.x=-(.08+Math.max(0,-Math.cos(d))*.62)*r-.04}),this.torso.rotation.x=-.05*r;let o=t.lean||0;this.torso.rotation.x-=o*1,this.root.position.x+=Math.sin(t.yaw)*o*.6,this.root.position.z+=Math.cos(t.yaw)*o*.6,this.root.position.y+=o*.24,this.torso.rotation.y=0,this.head.rotation.set(Math.max(-.9,Math.min(.7,t.headPitch||0)),Math.max(-1.2,Math.min(1.2,t.headYaw||0)),0,"YXZ");let[l,c]=this.arms;t.grip&&this.reach(c,t.grip,new _(.6,-.6,.5)),t.grip2?this.reach(l,t.grip2,new _(-.6,-.7,.4)):(l.upper.quaternion.setFromEuler(new Lt(-Math.sin(a)*.35*r+.05,0,-.1)),l.fore.quaternion.setFromEuler(new Lt(.25+.2*r,0,0)))}};function hp(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,230,160,.8)"),t.addColorStop(1,"rgba(255,160,40,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ot(i)}var Pb=`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
  void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp; }`,Ib=`uniform float uTime; uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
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
  }`,ec=class{constructor(e){this.scene=e,this.group=new Ee,this.group.visible=!1,e.add(this.group);let t=(r,a,o,l,c)=>{let h=new Be(a,r,o,40,1,!0);h.translate(0,o/2,0);let u={uTime:{value:0},uOpacity:{value:0},uColor:{value:new ee(l)}},d=new U(h,new Ht({uniforms:u,vertexShader:Pb,fragmentShader:Ib,transparent:!0,depthWrite:!1,blending:Mn,side:$e}));return d.renderOrder=12,d.frustumCulled=!1,d.userData.k=c,this.group.add(d),d};this.beams=[t(.9,2.6,60,"#ffb347",.9),t(.35,.9,60,"#fff2c0",1)];let n=new U(new Ti(3.5,40),new Jt({map:hp(),color:"#ffc861",transparent:!0,depthWrite:!1,blending:Mn,opacity:0}));n.rotation.x=-Math.PI/2,n.position.y=.06,n.renderOrder=11,this.group.add(n),this.disc=n,this.light=new vi("#ffbe5c",0,40,1.4),this.light.position.y=3,this.group.add(this.light),this.N=260,this.pos=new Float32Array(this.N*3),this.col=new Float32Array(this.N*3),this.p=Array.from({length:this.N},()=>({a:0,r:0,y:0,vy:0,life:0,max:1,mode:0}));let s=new Oe;s.setAttribute("position",new rt(this.pos,3)),s.setAttribute("color",new rt(this.col,3)),this.motes=new Gn(s,new Qn({size:.22,map:hp(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Mn})),this.motes.frustumCulled=!1,this.motes.renderOrder=13,e.add(this.motes),this.center=new _,this.aura=null,this.time=0,this.strength=0,this.spawnRate=0}start(e){this.center.set(e.x,0,e.z),this.group.position.copy(this.center),this.group.visible=!0,this.strength=0,this.aura=null}set(e,t){this.strength=e,this.spawnRate=t}stop(){this.strength=0,this.spawnRate=0,this.aura=null}update(e,t){this.time+=e;let n=this.strength;for(let a of this.beams)a.material.uniforms.uTime.value=this.time,a.material.uniforms.uOpacity.value+=(n*a.userData.k-a.material.uniforms.uOpacity.value)*Math.min(1,e*3);this.disc.material.opacity+=(n*.9-this.disc.material.opacity)*Math.min(1,e*3),this.disc.rotation.z+=e*.3,this.light.intensity+=(n*60-this.light.intensity)*Math.min(1,e*3),this.group.visible&&n===0&&this.disc.material.opacity<.01&&(this.group.visible=!1);let s=this.spawnRate*e;for(let a=0;a<this.N&&s>0;a++){let o=this.p[a];if(!(o.life>0)){if(s<1&&Math.random()>s)break;s-=1,o.mode=this.aura?1:0,o.a=Math.random()*Math.PI*2,o.r=o.mode?.3+Math.random()*.5:.4+Math.random()*2.2,o.y=o.mode?-.3+Math.random()*.4:Math.random()*.5,o.vy=o.mode?.15+Math.random()*.3:1.5+Math.random()*3.5,o.max=o.life=o.mode?1.2+Math.random()*1.2:1.5+Math.random()*2.5,o.w=(Math.random()<.5?-1:1)*(.8+Math.random()*1.5)}}let r=this.aura?this.aura.getWorldPosition(new _):null;for(let a=0;a<this.N;a++){let o=this.p[a];if(o.life<=0){this.col[a*3]=this.col[a*3+1]=this.col[a*3+2]=0;continue}o.life-=e,o.a+=o.w*e,o.y+=o.vy*e;let l=o.mode&&r?r:this.center,c=o.mode?o.r:o.r*(1+o.y*.03);this.pos[a*3]=l.x+Math.cos(o.a)*c,this.pos[a*3+1]=l.y+o.y,this.pos[a*3+2]=l.z+Math.sin(o.a)*c;let h=Math.sin(Math.PI*(o.life/o.max)),u=.7+.3*Math.sin(this.time*20+a);this.col[a*3]=h*u,this.col[a*3+1]=h*.78*u,this.col[a*3+2]=h*.35*u}this.motes.material.size=this.aura?.06:.22,this.motes.geometry.attributes.position.needsUpdate=!0,this.motes.geometry.attributes.color.needsUpdate=!0}};var up=new Set(["crucian","carp","gengoro","mirror_carp","grass_carp","koi","silver_carp","steed","bitterling","moroko","gudgeon","stone_gudgeon"]),Lb=new Set(["masu","trout","lenok","char","brown_trout","char_dolly","grayling","taimen","lake_trout","whitefish","sweetfish","kumgang","shiri","dark_chub","pale_chub","minnow","amur_minnow","cg_chub","skygazer","bluegill","stickleback"]),kb=new Set(["pike","catfish","snakehead","eel","salmon","trout","masu","lenok","char","taimen","lake_trout","brown_trout","tuna","yellowtail","spanish_mackerel","cutlass","culter","skygazer","burbot","yj_catfish","bass","mandarin","gold_mandarin","seabass","grouper","croaker","char_dolly","perch","rockfish","darkbanded_rf","aucha","snakehead","swamp_eel","sturgeon","flounder","bagrid"]),dp=new Set(["catfish","yj_catfish","eel","swamp_eel","bagrid","burbot","sturgeon","loach","torrent_cat","freckled_cat","lamprey"]),tc=i=>i.locs.includes("sea"),co=i=>kb.has(i.id),fp=i=>i.len[1]<=25,js=[{id:"worm",name:"\uC9C0\uB801\uC774",icon:"\u{1FAB1}",price:0,pack:1/0,color:"#c0706a",desc:"\uAE30\uBCF8 \uBBF8\uB07C. \uBB34\uC5C7\uC774\uB4E0 \uC870\uAE08\uC529 \uBB38\uB2E4. \uBB34\uB8CC\xB7\uBB34\uC81C\uD55C.",good:"\uBAA8\uB4E0 \uC5B4\uC885",factor:()=>1,size:1,speed:1},{id:"paste",name:"\uC5B4\uBD84 \uB5A1\uBC25",icon:"\u{1F359}",price:200,pack:20,color:"#b08a50",desc:"\uBB3C\uC5D0 \uD480\uB9AC\uBA70 \uB0C4\uC0C8\uB85C \uACE0\uAE30\uB97C \uBAA8\uC740\uB2E4. \uC785\uC9C8\uC774 \uBE60\uB974\uB2E4.",good:"\uBD95\uC5B4\xB7\uC789\uC5B4 \uB4F1 \uC7A1\uC2DD\uC131, \uC791\uC740 \uBB3C\uACE0\uAE30",factor:i=>(up.has(i.id)?3:1)*(fp(i)?1.4:1)*(co(i)?.35:1)*(tc(i)?.5:1),size:1,speed:.7},{id:"corn",name:"\uC625\uC218\uC218",icon:"\u{1F33D}",price:250,pack:25,color:"#f0c840",desc:"\uB2E8\uB2E8\uD574\uC11C \uC794\uCC59\uC774\uAC00 \uBABB \uB72F\uC5B4\uBA39\uB294\uB2E4. \uD070 \uC789\uC5B4\uACFC\uB97C \uB178\uB9B4 \uB54C.",good:"\uC789\uC5B4\xB7\uD5A5\uC5B4\xB7\uCD08\uC5B4 \uAC19\uC740 \uD070 \uC789\uC5B4\uACFC",factor:i=>up.has(i.id)?i.len[1]>=40?5:.5:.3,size:1.25,speed:1.1},{id:"krill",name:"\uD06C\uB9B4\uC0C8\uC6B0",icon:"\u{1F990}",price:300,pack:25,color:"#f08a7a",desc:"\uBC14\uB2E4\uB09A\uC2DC\uC758 \uAE30\uBCF8 \uBBF8\uB07C. \uAC2F\uBC14\uC704 \uACE0\uAE30\uB4E4\uC774 \uD658\uC7A5\uD55C\uB2E4.",good:"\uB3D4\xB7\uBCFC\uB77D\xB7\uC804\uAC31\uC774 \uB4F1 \uBC14\uB2E4 \uBB3C\uACE0\uAE30",factor:i=>tc(i)?co(i)?1.5:2.4:.5,size:1,speed:.8},{id:"fly",name:"\uB0A0\uB3C4\uB798 \uD50C\uB77C\uC774",icon:"\u{1FAB0}",price:400,pack:20,color:"#8a6a3a",desc:"\uBB3C\uC5D0 \uB5A8\uC5B4\uC9C4 \uBC8C\uB808\uB97C \uD749\uB0B4 \uB0B8 \uAE43\uD138 \uBBF8\uB07C.",good:"\uC1A1\uC5B4\xB7\uC0B0\uCC9C\uC5B4\xB7\uC740\uC5B4 \uB4F1 \uACC4\uACE1\xB7\uB0C9\uC218\uC131 \uC5B4\uC885",factor:i=>Lb.has(i.id)?3:tc(i)?.2:.35,size:1.05,speed:1},{id:"live",name:"\uC0B4\uC544\uC788\uB294 \uBBF8\uAFB8\uB77C\uC9C0",icon:"\u{1F41F}",price:700,pack:12,color:"#8a7a4a",desc:"\uAFC8\uD2C0\uB300\uB294 \uC0DD\uBBF8\uB07C. \uD3EC\uC2DD\uC790\uB4E4\uC758 \uC0AC\uB0E5 \uBCF8\uB2A5\uC744 \uAE68\uC6B4\uB2E4.",good:"\uBA54\uAE30\xB7\uAC00\uBB3C\uCE58\xB7\uC3D8\uAC00\uB9AC\xB7\uAC15\uAF2C\uCE58 \uB4F1 \uD3EC\uC2DD\uC790 \uB300\uBB3C",factor:i=>(co(i)?4:.25)*(i.len[1]>=70?1.3:1)*(fp(i)?.3:1),size:1.3,speed:1.15},{id:"squid",name:"\uC624\uC9D5\uC5B4 \uC0B4",icon:"\u{1F991}",price:700,pack:15,color:"#f4ece0",desc:"\uC9C8\uACA8\uC11C \uC624\uB798 \uBC84\uD2F0\uB294 \uBC14\uB2E4 \uBBF8\uB07C. \uBC14\uB2E5 \uB300\uBB3C\uACFC \uBC24\uB09A\uC2DC\uC5D0 \uAC15\uD558\uB2E4.",good:"\uAC08\uCE58\xB7\uBBFC\uC5B4\xB7\uBD89\uBC14\uB9AC\xB7\uAD11\uC5B4, \uBBFC\uBB3C\uC5D0\uC11C\uB294 \uBA54\uAE30\xB7\uC7A5\uC5B4",factor:i=>tc(i)?co(i)?2.6:.8:dp.has(i.id)?1.8:.3,size:1.2,speed:1},{id:"spoon",name:"\uC2A4\uD47C \uB8E8\uC5B4",icon:"\u{1F944}",price:2500,pack:0,color:"#d8dce0",desc:"\uBC18\uC9DD\uC774\uBA70 \uD754\uB4E4\uB9AC\uB294 \uAE08\uC18D \uB8E8\uC5B4. \uD55C \uBC88 \uC0AC\uBA74 \uACC4\uC18D \uC4F4\uB2E4.",good:"\uBC30\uC2A4\xB7\uB18D\uC5B4\xB7\uC0BC\uCE58\xB7\uC5F0\uC5B4 \uB4F1 \uBE60\uB978 \uD3EC\uC2DD\uC790",factor:i=>co(i)?4*(dp.has(i.id)?.4:1):.08,size:1.15,speed:1.15,reusable:!0},{id:"golden",name:"\uD669\uAE08 \uBBF8\uB07C",icon:"\u2728",price:3e3,pack:5,color:"#ffd24a",desc:"\uC804\uC124\uC758 \uB09A\uC2DC\uAFBC\uC774 \uC4F0\uB358 \uBE44\uBC00 \uBC30\uD569. \uADC0\uD55C \uBB3C\uACE0\uAE30\uB9CC \uACE8\uB77C \uBD80\uB978\uB2E4.",good:"\uD76C\uADC0\xB7\uC804\uC124 \uB4F1\uAE09",factor:i=>i.rarity>=3?3:.6,size:1.25,speed:.9}];function pp(i){return js.find(e=>e.id===i)||js[0]}function er(i){let e=null,t=1.2;for(let n of js){if(n.id==="worm"||n.id==="golden")continue;let s=n.factor(i);s>t&&(t=s,e=n)}return e}var Db=2.2;function rn(i,e={}){return new me({color:i,roughness:.55,...e})}function nc(i,e,t,n=24,s=!1){let r=new mi(i.map(a=>new _(...a)));return new U(new ei(r,n,e,8,s),t)}function mp(){let i=new Ee,e=[];for(let n=0;n<=14;n++){let s=n/14;e.push([Math.sin(s*7.5)*.009,-s*.05+Math.sin(s*3)*.004,Math.cos(s*7.5)*.006])}e.push([.004,-.062,.002],[.01,-.074,-.002],[.006,-.086,0]);let t=(()=>{let n=document.createElement("canvas");n.width=128,n.height=8;let s=n.getContext("2d");s.fillStyle="#c4626a",s.fillRect(0,0,128,8);for(let a=0;a<128;a+=3)s.fillStyle="rgba(90,20,30,.35)",s.fillRect(a,0,1,8);s.fillStyle="#e09a8a",s.fillRect(30,0,12,8);let r=new Ot(n);return r.colorSpace=It,r})();return i.add(nc(e,.0028,rn("#ffffff",{map:t,roughness:.35}),60)),i.userData.wiggle=1,i}function Ub(){let i=new Ri(.012,3),e=i.attributes.position;for(let s=0;s<e.count;s++){let r=new _().fromBufferAttribute(e,s),a=1+.12*Math.sin(r.x*900)*Math.sin(r.y*700+1)*Math.sin(r.z*800+2);r.multiplyScalar(a),e.setXYZ(s,r.x,r.y,r.z)}i.computeVertexNormals();let t=new U(i,rn("#b58c56",{roughness:.95}));t.position.y=-.012;let n=new Ee;n.add(t);for(let s=0;s<6;s++){let r=new U(new xt(.0025,5,4),rn("#9a7444",{roughness:1})),a=s*1.1;r.position.set(Math.cos(a)*.012,-.012+Math.sin(a*1.7)*.01,Math.sin(a)*.012),n.add(r)}return n}function Hb(){let i=new Ee,e=rn("#f2c230",{roughness:.35,emissive:"#3a2a00",emissiveIntensity:.25}),t=rn("#f8e6a0",{roughness:.5});for(let n=0;n<2;n++){let s=new Ee,r=new U(new xt(.0065,12,8),e);r.scale.set(1,.8,.62);let a=new U(new xt(.0035,8,6),t);a.position.set(-.0055,0,0),s.add(r,a),s.position.set(.002*(n?1:-1),-.008-n*.011,0),s.rotation.z=n?.5:-.4,i.add(s)}return i}function Nb(){let i=new Ee,e=[];for(let s=0;s<=10;s++){let r=-.3+s*.25;e.push([Math.cos(r)*.012,-.004-Math.sin(r)*.014-s*.0012,0])}let t=nc(e,.0032,rn("#f29a7e",{roughness:.25,transparent:!0,opacity:.88,emissive:"#5a1a10",emissiveIntensity:.2}),30);i.add(t);let n=new U(new Wn(.0045,.006,6),rn("#f4b4a0",{transparent:!0,opacity:.8}));n.position.set(e[10][0]-.002,e[10][1]-.002,0),n.rotation.z=2.6,i.add(n);for(let s of[-.0022,.0022]){let r=new U(new xt(.0013,6,5),rn("#080808",{roughness:.2}));r.position.set(e[0][0]+.002,e[0][1]+.001,s),i.add(r),i.add(nc([[e[0][0]+.002,e[0][1],s],[.02,.004,s*3],[.03,-.002,s*5]],3e-4,rn("#e8a088"),8))}return i}function Fb(){let i=new Ee,e=new U(new Be(.0022,.0032,.016,8),rn("#7a5a34",{roughness:1}));e.rotation.z=Math.PI/2,e.position.set(0,-.014,0),i.add(e);let t=rn("#b89a70",{roughness:1,side:$e});for(let s=0;s<14;s++){let r=new U(new Be(2e-4,3e-4,.012,3),t),a=s/14*Math.PI*2;r.position.set(.006,-.014+Math.cos(a)*.006,Math.sin(a)*.006),r.rotation.x=a,i.add(r)}let n=rn("#d8d4cc",{roughness:.6,transparent:!0,opacity:.85,side:$e});for(let s of[-.003,.003]){let r=new U(new Ti(.006,10),n);r.scale.set(.6,1.4,1),r.position.set(.004,-.004,s),r.rotation.y=s*60,i.add(r)}return i.add(nc([[-.008,-.014,0],[-.016,-.012,.001],[-.022,-.011,0]],5e-4,rn("#8a6a40"),6)),i}function zb(){let i=document.createElement("canvas");i.width=32,i.height=64;let e=i.getContext("2d");e.fillStyle="#f4eee4",e.fillRect(0,0,32,64);for(let o=0;o<60;o++)e.fillStyle=`rgba(${180+Math.random()*40},80,90,${.2+Math.random()*.4})`,e.beginPath(),e.arc(Math.random()*32,Math.random()*64,.6+Math.random()*1.2,0,7),e.fill();let t=new Ot(i);t.colorSpace=It;let n=new qt(.012,.05,2,10),s=n.attributes.position;for(let o=0;o<s.count;o++){let l=s.getY(o);s.setZ(o,Math.sin((l+.025)*40)*.004)}n.computeVertexNormals();let r=new U(n,rn("#ffffff",{map:t,roughness:.3,side:$e,transparent:!0,opacity:.95}));r.position.y=-.026;let a=new Ee;return a.add(r),a.userData.wiggle=.6,a}function Bb(){let i=new Ee,e=new xt(.02,20,10,0,Math.PI*2,0,Math.PI*.32),t=new U(e,rn("#e4e8ec",{metalness:1,roughness:.15,side:$e}));t.scale.set(.55,1,1.5),t.rotation.x=Math.PI/2,t.position.y=-.024;let n=new U(new qt(.004,.03),rn("#d02a20",{roughness:.4,side:$e}));n.position.set(0,-.024,.0035);let s=new U(new An(.0025,5e-4,6,12),rn("#c0c4c8",{metalness:1,roughness:.2}));s.position.y=-.002,i.add(t,n,s);let r=rn("#9aa0a6",{metalness:1,roughness:.3});for(let a=0;a<3;a++){let o=new U(new An(.004,6e-4,5,10,Math.PI*1.2),r);o.position.y=-.056,o.rotation.y=a/3*Math.PI*2,o.rotation.z=Math.PI*.9,i.add(o)}return i.add(new U(new Be(6e-4,6e-4,.012,5),r).translateY(-.05)),i.userData.noHook=!0,i.userData.flutter=!0,i}function Ob(){let i=new Ee,e=new U(new Ri(.011,2),rn("#ffd24a",{metalness:1,roughness:.18,emissive:"#c88a10",emissiveIntensity:.9}));e.position.y=-.012,i.add(e);let t=new Jt({color:"#fff4b0",transparent:!0,opacity:.9,blending:Mn,depthWrite:!1});for(let n=0;n<8;n++){let s=new U(new wl(.0022,0),t);s.userData.a=n/8*Math.PI*2,i.add(s)}return i.userData.sparkle=!0,i}var ho=class{constructor(e,t,n=Db){this.root=new Ee,e.add(this.root),this.makeLive=t,this.leaderGeo=new Oe().setFromPoints([new _,new _]),this.leader=new Yr(this.leaderGeo,new zs({color:"#e8e8e0",transparent:!0,opacity:.7})),this.leader.frustumCulled=!1,e.add(this.leader),this.hook=new Ee;let s=rn("#a0a6ac",{metalness:1,roughness:.25}),r=new U(new An(.002,6e-4,6,10),s),a=new U(new Be(7e-4,7e-4,.022,6),s);a.position.y=-.012;let o=new U(new An(.0055,7e-4,6,14,Math.PI*1.15),s);o.position.set(.0055,-.023,0),o.rotation.z=Math.PI;let l=new U(new Wn(9e-4,.004,5),s);l.position.set(.011,-.019,0),this.hook.add(r,a,o,l),this.hook.scale.setScalar(n),this.root.add(this.hook),this.bait=null,this.id=null,this.t=0}setBait(e){if(e===this.id)return;this.bait&&(this.hook.remove(this.bait),this.bait.traverse(n=>{n.geometry&&n.geometry.dispose()}),this.live&&(this.live=null)),this.id=e;let t={worm:mp,paste:Ub,corn:Hb,krill:Nb,fly:Fb,squid:zb,spoon:Bb,golden:Ob}[e];if(e==="live"&&this.makeLive){let n=this.makeLive();n.group.rotation.z=Math.PI/2,n.group.position.y=-n.lenM*.5-.003,this.live=n,this.bait=new Ee,this.bait.add(n.group)}else this.bait=t?t():mp();this.hook.add(this.bait),this.hook.children.slice(0,4).forEach(n=>{n.visible=!this.bait.userData.noHook})}update(e,t,n){var u;if(this.root.visible=this.leader.visible=n,!n)return;this.t+=t;let s=this.t,r=this.len||.3,a=(u=this.sway)!=null?u:1,o=Math.sin(s*1.3)*.018*a,l=Math.cos(s*1.1)*.012*a;this.root.position.set(e.x+o,e.y-r,e.z+l),this.root.rotation.set(l*2,a<1?Math.sin(s*.7)*.45:s*.4,-o*2);let c=this.leaderGeo.attributes.position;c.setXYZ(0,e.x,e.y,e.z),c.setXYZ(1,this.root.position.x,this.root.position.y,this.root.position.z),c.needsUpdate=!0;let h=this.bait;h&&(h.userData.wiggle&&(h.rotation.x=Math.sin(s*5)*.25*h.userData.wiggle,h.rotation.z=Math.sin(s*3.3)*.2*h.userData.wiggle),h.userData.flutter&&(h.rotation.y=s*3),h.userData.sparkle&&h.children.forEach((d,f)=>{if(!d.userData.a&&d.userData.a!==0)return;let g=d.userData.a+s*1.6;d.position.set(Math.cos(g)*.02,-.012+Math.sin(g*2+f)*.008,Math.sin(g)*.02),d.scale.setScalar(.6+.5*Math.sin(s*6+f*1.7))}),this.live&&(this.live.uniforms.uTime.value+=t*9,this.live.uniforms.uAmp.value=.09,this.live.uniforms.uFreq.value=1))}},ic=class{constructor(e){this.scene=new Ln,this.scene.add(new yi("#ffffff","#40506a",1.6));let t=new ni("#ffffff",2.4);t.position.set(.6,1,1.2),this.scene.add(t),this.rig=new ho(this.scene,e,1),this.rig.len=.07,this.rig.sway=.25,this.cam=new Ut(32,1,.01,5),this.cam.position.set(.02,-.035,.21),this.cam.lookAt(.004,-.045,0),this.top=new _(0,.07,0)}render(e,t,n,s){if(this.rig.id!==s&&(this.rig.setBait(s),this.fitId=null),this.rig.update(this.top,n,!0),this.fitId!==s){this.fitId=s,this.rig.root.updateMatrixWorld(!0);let u=new Rn().setFromObject(this.rig.hook),d=u.getCenter(new _),f=u.getSize(new _),y=Math.max(f.y,f.x*1.1,.03)*.62/Math.tan(Pl.degToRad(16))*1.1;this.cam.position.set(d.x+y*.18,d.y+y*.08,d.z+y),this.cam.lookAt(d)}let r=e.domElement.getBoundingClientRect(),a=t.left-r.left,o=r.bottom-t.bottom,l=t.width,c=t.height;if(l<4||c<4)return;this.cam.aspect=l/c,this.cam.updateProjectionMatrix();let h=e.autoClear;e.setScissorTest(!0),e.setScissor(a,o,l,c),e.setViewport(a,o,l,c),e.autoClear=!1,e.setClearColor("#17324a",1),e.clear(!0,!0,!1),e.render(this.scene,this.cam),e.autoClear=h,e.setScissorTest(!1),e.setViewport(0,0,r.width,r.height)}};var sc=class{constructor(){this.ctx=null,this.enabled=!0,this.master=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination);let t=this.ctx.sampleRate*2;this.noise=this.ctx.createBuffer(1,t,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;this._ambient()}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.enabled&&this.ctx.resume()}setEnabled(e){this.enabled=e,this.ctx&&(e?this.ctx.resume():this.ctx.suspend())}_noiseSrc(){let e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=!0,e}_ambient(){let e=this._noiseSrc(),t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=420;let n=this.ctx.createGain();n.gain.value=.05;let s=this.ctx.createOscillator();s.frequency.value=.18;let r=this.ctx.createGain();r.gain.value=.03,s.connect(r).connect(n.gain),e.connect(t).connect(n).connect(this.master),e.start(),s.start(),this.ambientGain=n}splash(e=1){if(!this.ctx)return;let t=this.ctx.currentTime,n=this._noiseSrc(),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1800/Math.sqrt(e),t),s.frequency.exponentialRampToValueAtTime(400,t+.4*e),s.Q.value=.8;let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.5*Math.min(1.5,e),t+.02),r.gain.exponentialRampToValueAtTime(1e-4,t+.5*e+.1),n.connect(s).connect(r).connect(this.master),n.start(t,Math.random()),n.stop(t+.7*e+.2),this.plop(.6)}step(e="earth"){if(!this.ctx)return;let t=this.ctx.currentTime,n=this._noiseSrc(),s=this.ctx.createBiquadFilter(),r={wood:[520,2.2,.16,.09],earth:[900,.7,.07,.07],snow:[2600,.6,.09,.12],stone:[1500,1.2,.08,.05],water:[700,.9,.1,.18]}[e]||[900,.7,.07,.07];s.type="bandpass",s.frequency.value=r[0]*(.85+Math.random()*.3),s.Q.value=r[1];let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(r[2],t+.01),a.gain.exponentialRampToValueAtTime(1e-4,t+r[3]),n.connect(s).connect(a).connect(this.master),n.start(t,Math.random()),n.stop(t+r[3]+.05),e==="wood"&&this.tone(110+Math.random()*30,0,.07,"sine",.12)}plop(e=1){if(!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(140,t+.12);let s=this.ctx.createGain();s.gain.setValueAtTime(.25*e,t),s.gain.exponentialRampToValueAtTime(1e-4,t+.15),n.connect(s).connect(this.master),n.start(t),n.stop(t+.16)}whoosh(){if(!this.ctx)return;let e=this.ctx.currentTime,t=this._noiseSrc(),n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(400,e),n.frequency.exponentialRampToValueAtTime(2500,e+.25),n.Q.value=2;let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.35,e+.1),s.gain.exponentialRampToValueAtTime(1e-4,e+.35),t.connect(n).connect(s).connect(this.master),t.start(e),t.stop(e+.4);let r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(60,e),r.frequency.linearRampToValueAtTime(30,e+.8);let a=this.ctx.createGain();a.gain.setValueAtTime(.04,e),a.gain.exponentialRampToValueAtTime(1e-4,e+.9),r.connect(a).connect(this.master),r.start(e),r.stop(e+.9)}click(e=.12,t=2400){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="square",s.frequency.value=t;let r=this.ctx.createGain();r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.02),s.connect(r).connect(this.master),s.start(n),s.stop(n+.03)}drag(e){this.click(.05+e*.08,900+Math.random()*300)}snap(){if(!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="triangle",t.frequency.setValueAtTime(1400,e),t.frequency.exponentialRampToValueAtTime(90,e+.35);let n=this.ctx.createGain();n.gain.setValueAtTime(.35,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.4),t.connect(n).connect(this.master),t.start(e),t.stop(e+.42)}tone(e,t,n,s="triangle",r=.18){let a=this.ctx.currentTime+t,o=this.ctx.createOscillator();o.type=s,o.frequency.value=e;let l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(r,a+.02),l.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(l).connect(this.master),o.start(a),o.stop(a+n+.05)}fanfare(e=1){if(!this.ctx)return;[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.tone(n,s*.09,.35)),e>=3&&[1174.66,1318.5,1567.98].forEach((n,s)=>this.tone(n,.4+s*.08,.5,"sine",.14)),e>=5&&[783.99,987.77,1174.66,1567.98].forEach(n=>this.tone(n,.75,1.2,"sine",.08))}legend(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type="sine",n.frequency.setValueAtTime(95,t),n.frequency.exponentialRampToValueAtTime(32,t+1.4);let s=e.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.9,t+.03),s.gain.exponentialRampToValueAtTime(1e-4,t+1.8),n.connect(s).connect(this.master),n.start(t),n.stop(t+1.9),this.splash(2.2);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(300,t+.2),r.frequency.exponentialRampToValueAtTime(3200,t+3),r.Q.value=2;let a=e.createGain();a.gain.setValueAtTime(1e-4,t+.2),a.gain.exponentialRampToValueAtTime(.16,t+2.6),a.gain.setValueAtTime(.16,t+3.6),a.gain.exponentialRampToValueAtTime(1e-4,t+6.5),r.connect(a).connect(this.master);for(let o of[220,277.18,329.63,440,554.37])for(let l of[-7,7]){let c=e.createOscillator();c.type="sawtooth",c.frequency.value=o,c.detune.value=l,c.connect(r),c.start(t+.2),c.stop(t+6.6)}}legendTitle(){this.ctx&&([880,1108.73,1318.51,1760,2217.46].forEach((e,t)=>this.tone(e,t*.11,1.6,"sine",.12)),[440,554.37,659.25].forEach(e=>this.tone(e,0,2.4,"triangle",.07)))}fail(){this.ctx&&[392,329.63,261.63].forEach((e,t)=>this.tone(e,t*.14,.3,"triangle",.14))}coin(){this.ctx&&(this.tone(987.77,0,.08,"square",.06),this.tone(1318.5,.07,.25,"square",.06))}};var z=i=>document.getElementById(i),ai=(i,e)=>i+Math.random()*(e-i),Nt=(i,e,t)=>i<e?e:i>t?t:i,sr=(i,e,t)=>i+(e-i)*t,Vt=()=>new _,Vb=45,Td="nakssiwang-gogo-v1",Ep=2e5;function yp(){return{coins:Ep,rod:0,owned:[0],log:{},hour:6.2,total:0,loc:"lake",unlocked:["lake"],tanks:[[]],tankIdx:0,spot:{},spotsOwned:[],walkPos:{},decorOwned:[],tankDecor:[[]],bait:"worm",baits:{},char:td(),settings:{vib:!0,vibStrength:1,sound:!0,sensors:!0,sens:1,quality:"medium"}}}function Gb(){try{let i=JSON.parse(localStorage.getItem(Td));if(i){let e=yp();return{...e,...i,settings:{...e.settings,...i.settings||{}}}}}catch{}return{...yp(),testBonus:1}}var P=Gb();Array.isArray(P.tank)&&((!P.tanks||!P.tanks.some(i=>i.length))&&(P.tanks=[P.tank]),delete P.tank);(!Array.isArray(P.tanks)||!P.tanks.length)&&(P.tanks=[[]]);P.tankIdx<P.tanks.length||(P.tankIdx=0);Object.defineProperty(P,"tank",{get:()=>P.tanks[P.tankIdx],enumerable:!1,configurable:!0});Array.isArray(P.decorOn)&&((!P.tankDecor||!P.tankDecor.some(i=>i.length))&&(P.tankDecor=[P.decorOn]),delete P.decorOn);Array.isArray(P.tankDecor)||(P.tankDecor=[[]]);for(;P.tankDecor.length<P.tanks.length;)P.tankDecor.push([]);Object.defineProperty(P,"decorOn",{get:()=>P.tankDecor[P.tankIdx],set:i=>{P.tankDecor[P.tankIdx]=i},enumerable:!1,configurable:!0});if(!P.char||!P.char.stats){P.char=td();let i=0;for(let[e,t]of Object.entries(P.log||{})){let n=$t.find(r=>r.id===e);if(!n||!t.n)continue;let s={len:(n.len[0]+n.len[1])/2};i+=Bl(n,s,!0)+Bl(n,s,!1)*(t.n-1)}i&&Ol(P.char,i)}var Mi=i=>P.char.stats[i]||0,oa=i=>P.char.level<Cn(i);function Wb(){let i=tn[P.rod];return{...i,power:i.power*(1+.03*Mi("str")),reel:i.reel*(1+.03*Mi("str")),tolerance:i.tolerance*(1+.025*Mi("dex"))}}var vp=()=>P.tanks.reduce((i,e)=>i+e.length,0);function cd(){return P.tank.length<es?P.tankIdx:P.tanks.findIndex(e=>e.length<es)}var kt={pos:null,acc:0,status:"idle",here:null,announced:null};P.testBonus||(P.testBonus=1,P.coins+=Ep);function ji(){return pp(P.bait)}function gc(i){return i.pack===1/0||i.reusable?1/0:P.baits[i.id]||0}function po(i){return i.id==="worm"||(i.reusable?P.baits[i.id]>0:(P.baits[i.id]||0)>0)}function ut(){P.hour=ct.hour;try{localStorage.setItem(Td,JSON.stringify(P))}catch{}}var ca=z("scene"),Pn=new Xr({canvas:ca,antialias:!0,powerPreference:"high-performance"}),ar=io[P.settings.quality]?P.settings.quality:"medium",Sp=io[ar];Pn.setPixelRatio(Math.min(window.devicePixelRatio||1,Sp.pixelRatio));Pn.toneMapping=eo;Pn.toneMappingExposure=.95;Pn.shadowMap.enabled=Sp.shadows;Pn.shadowMap.type=Au;var on=new Ln,bt=new Ut(60,1,.05,1200);bt.rotation.order="YXZ";function Tp(){let i=window.innerWidth,e=window.innerHeight;Pn.setSize(i,e,!1),bt.aspect=i/e,bt.fov=i/e<1.2?75:60,bt.updateProjectionMatrix()}window.addEventListener("resize",()=>{Tp(),typeof gt!="undefined"&&gt.resize(window.innerWidth,window.innerHeight)});Tp();var es=8,Qi=[0,3e3,8e3,2e4,5e4],ct=new so(on,qn(P.loc),Pn,ar),je=null,Rd=i=>Math.atan2(Math.sin(i),Math.cos(i));function ha(i){let e=i-je.yaw;return[Math.sin(e),-Math.cos(e)]}function Ad(i){let e=P.walkPos&&P.walkPos[P.loc];i==="free"&&e&&rr(e.x,e.z)!==null?(je=Rp(e.x,e.z,e.yaw),Ne.set(e.x,je.ground+yc,e.z),P.spot[P.loc]="free"):(je=ct.spotById(i==="free"?"pier":i),Ne.copy(je.pos),P.spot[P.loc]=je.def.id),at.tYaw=at.yaw=0,at.tPitch=at.pitch=0,Ye.yaw=Ye.tYaw=0}var yc=1.65,Xb={id:"free",kind:"walk",name:"\uC790\uC720 \uD3EC\uC778\uD2B8",icon:"\u{1F6B6}",bonus:{}};function rr(i,e){if(qn(P.loc).pier==="concrete"){if(Math.abs(i)<1.2&&e>-10&&e<14)return .62}else if(Math.abs(i)<1.2&&e>-8.1&&e<6.1)return .62;for(let s of ct.spots)if(s.def.kind==="rock"&&(i-s.base.x)**2+(e-s.base.z)**2<1.35*1.35)return s.ground;let n=en(i,e);return n<-.55||ed(i,e)>1.55?null:n}function qb(i,e){let t=qn(P.loc);if(rr(i,e)===.62&&Math.abs(i)<1.3)return t.pier==="concrete"?"stone":"wood";if(en(i,e)<.02)return"water";for(let n of ct.spots)if(n.def.kind==="rock"&&(i-n.base.x)**2+(e-n.base.z)**2<2)return"stone";return P.loc==="glacier"?"snow":"earth"}function Cd(i,e){for(let t of ct.spots){if(t.def.kind==="boat"||t.def.kind==="ice")continue;let n=t.def.kind==="pier"?t.pos:t.base,s=t.def.kind==="pier"?3.2:t.def.kind==="rock"?1.8:4.5;if((i-n.x)**2+(e-n.z)**2<s*s)return t.def}return Xb}function Rp(i,e,t){var s;let n=(s=rr(i,e))!=null?s:0;return{def:Cd(i,e),pos:new _(i,n+yc,e),yaw:t,ground:n,base:new _(i,n,e),free:!0}}var mt={keys:{f:0,b:0,l:0,r:0,tl:0,tr:0,run:0},speed:0,phase:0,holdT:0,defT:0};function $b(i){for(let e=7;e<48;e+=.8){let t=Ne.x+Math.sin(-i)*e,n=Ne.z-Math.cos(i)*e;if(en(t,n)<-.8)return!0}return!1}function Pd(){if(I.state==="ready"){if(je.def.kind==="boat"||je.def.kind==="ice"){yt("\uC5EC\uAE30\uC11C\uB294 \uAC78\uC744 \uC218 \uC5C6\uC5B4\uC694 \xB7 \u{1F4CD}\uB85C \uBB3C\uAC00\uB85C \uB3CC\uC544\uAC00\uC138\uC694",2,"bad");return}je.free||(je=Rp(Ne.x,Ne.z,je.yaw)),mt.speed=0,Yt("walk"),Ve.tick()}}function Id(){if(I.state!=="walk")return;if(Ap(),!$b(je.yaw)){yt("\uC55E\uCABD\uC5D0 \uBB3C\uC774 \uC5C6\uC5B4\uC694 \xB7 \uBB3C\uC744 \uBC14\uB77C\uBCF4\uACE0 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694",2,"bad");return}let i=Cd(Ne.x,Ne.z);je.def=i,P.walkPos[P.loc]={x:Ne.x,z:Ne.z,yaw:je.yaw},P.spot[P.loc]="free",ut();for(let e in mt.keys)mt.keys[e]=0;Yt("ready"),bn(!0),yt(`${i.icon} ${i.name}\uC5D0\uC11C \uB09A\uC2DC \uC2DC\uC791`,1.6)}function Ap(){let i=at.yaw;je.yaw=Rd(je.yaw+i),at.yaw-=i,at.tYaw-=i}var xp=0;function Yb(){performance.now()-xp<600||(xp=performance.now(),Ve.tick(),Ce.step("earth"))}function Zb(i){var h,u;let e=mt.keys,t=e.tr-e.tl;t&&(at.tYaw-=t*1.3*i),Ap();let n=e.f-e.b,s=e.r-e.l,r=n||s;mt.holdT=r?mt.holdT+i:0;let a=e.run||mt.holdT>2.2,o=r?a?3.4:1.6:0;if(mt.speed+=(o-mt.speed)*Math.min(1,i*(r?4:8)),mt.speed>.02&&(r||mt.lastDir)){if(r){let k=Math.hypot(n,s);mt.lastDir=[n/k,s/k]}let[d,f]=mt.lastDir,g=je.yaw,y=-Math.sin(g),p=-Math.cos(g),m=Math.cos(g),x=-Math.sin(g),M=en(Ne.x,Ne.z)<-.05?.6:1,v=mt.speed*i*M,A=(y*d+m*f)*v,S=(p*d+x*f)*v,R=(h=rr(Ne.x,Ne.z))!=null?h:je.ground,C=(k,B)=>{let O=rr(k,B);if(O===null)return!1;let V=O-R,J=Math.hypot(k-Ne.x,B-Ne.z)||1e-4;return V<.9||V/J<1.1||Math.abs(V)<.08},w=(k,B)=>{let[O,V,J]=ct.resolveCollision(k,B,.42);return!C(O,V)||(J&&Yb(),J&&Math.hypot(O-Ne.x,V-Ne.z)<v*.15)?!1:(Ne.x=O,Ne.z=V,!0)};!w(Ne.x+A,Ne.z+S)&&!w(Ne.x+A,Ne.z)&&!w(Ne.x,Ne.z+S)&&(mt.speed*=.5);let b=mt.phase;mt.phase+=v*4.4,Math.floor(b/Math.PI)!==Math.floor(mt.phase/Math.PI)&&mt.speed>.6&&Ce.step(qb(Ne.x,Ne.z))}else r||(mt.lastDir=null);let l=(u=rr(Ne.x,Ne.z))!=null?u:je.ground;je.ground+=(l-je.ground)*Math.min(1,i*10);let c=Math.min(1,mt.speed/1.6)*(mt.speed>2?.05:.032);if(Ne.y=je.ground+yc+Math.abs(Math.sin(mt.phase))*c-c*.5,je.pos.copy(Ne),je.base.set(Ne.x,je.ground,Ne.z),mt.defT-=i,mt.defT<=0){mt.defT=.3;let d=Cd(Ne.x,Ne.z);d!==je.def&&(je.def=d,bn(!0))}}var ra=new ni(16777215,.5);on.add(ra,ra.target);ct.setHour(P.hour);var Kt=new Zl(on),Ld=new jl(on),tr=new Jl(on),Mp=new ho(on,()=>Pi($t.find(i=>i.id==="loach"),8)),Jb=new ic(()=>Pi($t.find(i=>i.id==="loach"),8)),an=new Kl(on),Ts=new ec(on),Gt=new Ql,Ce=new sc;function ts(){let i=P.settings;Ve.enabled=i.vib,Ve.strength=i.vibStrength,Ce.setEnabled(i.sound),Gt.useSensors=i.sensors,Gt.sensitivity=i.sens,Kt.setStyle(tn[P.rod])}ts();var Ye={yaw:0,pitch:-.1,tYaw:0,tPitch:-.1,shake:0},at={yaw:0,pitch:0,tYaw:0,tPitch:0,drag:null,lastTap:0},fo=new Set(["ready","walk","waiting","approach","retrieve"]),kd=new ft,bp=new Lt(0,0,0,"YXZ");function Kb(i,e){Ye.yaw+=(Ye.tYaw-Ye.yaw)*Math.min(1,i*2.2),Ye.pitch+=(Ye.tPitch-Ye.pitch)*Math.min(1,i*2.2),Ye.shake=Math.max(0,Ye.shake-i*2);let t=Math.sin(e*.6)*.008+(Math.random()-.5)*Ye.shake*.02,n=Math.sin(e*.83)*.01+(Math.random()-.5)*Ye.shake*.02,s=ct.spotBob(je),r=Nt(-(Ye.pitch+at.pitch)-.45,0,.7),a=je.yaw+Ye.yaw+at.yaw;bt.position.set(Ne.x+t-Math.sin(a)*r*.6,Ne.y+n+s.y-r*.24,Ne.z-Math.cos(a)*r*.6),I.lean=r,document.body.classList.toggle("peer",r>.25&&fo.has(I.state)),!fo.has(I.state)&&!at.drag&&(at.tYaw=0,at.tPitch=0);let o=Math.min(1,i*(at.drag?14:fo.has(I.state)?6:3.5));at.yaw+=(at.tYaw-at.yaw)*o,at.pitch+=(at.tPitch-at.pitch)*o,bp.set(Ye.pitch+n*.2+s.pitch*.6,je.yaw+Ye.yaw+t*.2,s.roll*.6),kd.setFromEuler(bp),bt.rotation.set(Nt(Ye.pitch+at.pitch+n*.2+s.pitch*.6,-1.45,1.2),je.yaw+Ye.yaw+at.yaw+t*.2,s.roll*.6),bt.updateMatrixWorld(),z("btnRecenter").classList.toggle("show",fo.has(I.state)&&I.state!=="walk"&&(Math.abs(at.tYaw)>.25||Math.abs(at.tPitch)>.2)),ra.position.copy(bt.position).add(Vt().set(.6,1.2,.8).applyQuaternion(bt.quaternion)),ra.target.position.copy(bt.position).add(Vt().set(0,0,-3).applyQuaternion(bt.quaternion));let l=I.state==="landing"||I.state==="legendLanding"||I.state==="showcase";ra.intensity+=((l?2.2:.45+ct.night*.3)-ra.intensity)*Math.min(1,i*3)}function gd(i=-1.8){for(let n=0;n<60;n++){let[s,r]=ha((Math.random()-.5)*1.8),a=8+Math.random()*75,o=Ne.x+s*a,l=Ne.z+r*a;if(en(o,l)<i)return new _(o,0,l)}let[e,t]=ha(0);return new _(Ne.x+e*30,0,Ne.z+t*30)}function Cp(i,e){let t=0,n=i.map(r=>{let a=e(r);return t+=a,a}),s=Math.random()*t;for(let r=0;r<i.length;r++)if(s-=n[r],s<=0)return i[r];return i[i.length-1]}function Pp(i,e=1.7){return i.len[0]+(i.len[1]-i.len[0])*Math.pow(Math.random(),e)}function Ip(){return $t.filter(i=>i.locs.includes(P.loc))}var or=[];function vc(){let i=Cp(Ip(),n=>(_s.has(n.id)&&!(fc()&&fc().fish===n.id)?0:1)*Math.pow(kn[n.rarity].weight,.75)*(id(n,ct.hour)?1:.3)),e=Pi(i,Pp(i)),t=gd(-2.2);e.group.position.set(t.x,i.shape.flat?-2:ai(-1.4,-.6),t.z),e.data={target:gd(-2.2),speed:ai(.35,.9)*(.6+i.speed*.4),heading:Math.random()*6.28,depth:e.group.position.y},on.add(e.group),or.push(e)}Ad(P.spot[P.loc]||"pier");for(let i=0;i<7;i++)vc();var hd=30;function Lp(i,e,t,n,s=1.4){let r=i.group.position,a=e.x-r.x,o=e.z-r.z,c=Math.atan2(-o,a)-i.data.heading;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;let h=Nt(c,-s*n,s*n);return i.data.heading+=h,r.x+=Math.cos(i.data.heading)*t*n,r.z-=Math.sin(i.data.heading)*t*n,i.group.rotation.y=i.data.heading,i.uniforms.uBend.value+=(Nt(-c*.25,-.12,.12)-i.uniforms.uBend.value)*Math.min(1,n*3),Math.hypot(a,o)}function ki(i,e,t,n=.06){let s=5+t*9/Math.max(.3,i.lenM);i.uniforms.uFreq.value=1,i.uniforms.uTime.value+=e*Math.min(s,18),i.uniforms.uAmp.value+=(n-i.uniforms.uAmp.value)*Math.min(1,e*4)}function Qb(i){for(let e of or){Lp(e,e.data.target,e.data.speed,i,.9)<2&&(e.data.target=gd(-2.2));let n=e.group.position,s=en(n.x,n.z)+.35;n.y+=(Math.min(-.45,Math.max(e.data.depth,s))-n.y)*Math.min(1,i),ki(e,i,e.data.speed,.05)}if(hd-=i,hd<0){hd=ai(25,45);let e=or.shift();on.remove(e.group),xi(e),vc()}}var oc=[];function Dd(i){i&&(i.data=i.data||{},i.data.fleeT=0,oc.push(i))}function jb(i){for(let e=oc.length-1;e>=0;e--){let t=oc[e];t.data.fleeT+=i;let n=t.group.rotation.y;t.group.position.x+=Math.cos(n)*3*i,t.group.position.z-=Math.sin(n)*3*i,t.group.position.y-=.8*i,t.inner.rotation.z=Math.max(t.inner.rotation.z-i*2,-.4),ki(t,i,3,.12),t.data.fleeT>2.5&&(on.remove(t.group),xi(t),oc.splice(e,1))}}var I={state:"title",t:0,aim:0,power:0,target:Vt(),castDist:0,zone:"near",bobberPos:Vt(),bobberDip:0,bobberDipTarget:0,flightStart:Vt(),flightDur:1,released:!1,waitT:0,fish:null,nibbles:0,nibbleT:0,biteWindow:1,rodElev:.75,rodElevT:.75,reelHeld:!1,fight:null,landing:null,catchInfo:null,retrieveStart:Vt(),panel:null};window.__game=I;function Yt(i){var e,t;if(i!=="fight"&&z("dirHint").classList.remove("show"),I.state=i,I.t=0,document.body.dataset.state=i,f_(),i==="fight"&&qp(),["ready","walk"].includes(i)||((e=z("baitDrawer"))==null||e.classList.remove("show"),(t=z("invDrawer"))==null||t.classList.remove("show")),i==="ready"&&I.baitOut){let n=I.baitOut;I.baitOut=null,setTimeout(()=>yt(`${n.icon} ${n.name}\uC744(\uB97C) \uB2E4 \uC37C\uC5B4\uC694 \xB7 \u{1FAB1} \uC9C0\uB801\uC774\uB85C \uBC14\uAFE8\uC5B4\uC694 (\u{1F6D2} \uC0C1\uC810\uC5D0\uC11C \uB2E4\uC2DC \uC0B4 \uC218 \uC788\uC5B4\uC694)`,3,"warn"),900)}}function e_(i){return i<18?"near":i<32?"mid":"far"}var yd={near:"\uAC00\uAE4C\uC6B4 \uBB3C\uAC00",mid:"\uD638\uC218 \uC911\uAC04",far:"\uBA3C \uAE4A\uC740 \uACF3"},lc=0;function yt(i,e=2.2,t=""){let n=z("toast");n.textContent=i,n.className="show "+t,lc=e}function si(i){z("prompt").innerHTML=i}function xc(){return Gt.sensorsAvailable()&&Gt.hasGyro}function t_(){Yt("charging"),I.power=0}function Ud(i){i=Nt(i,.08,1),I.aim=Nt(Gt.steer*.45,-.5,.5);let e=7+i*41,t=Ne.x,n=Ne.z;for(;e>5;e-=.8){let[a,o]=ha(I.aim),l=t+a*e,c=n+o*e;if(en(l,c)<-.8){I.target.set(l,0,c);break}}I.castDist=e,I.zone=e_(e);let s=je.def.bonus&&je.def.bonus.zoneShift||0,r=["near","mid","far"];I.fishZone=r[Nt(r.indexOf(I.zone)+s,0,2)],I.released=!1,I.flightDur=.55+e*.02,Yt("casting"),Ve.cast(),Ce.whoosh(),Gt.clearSwings()}function kp(){let i=ct.hour;return Cp(Ip(),e=>{let t=kn[e.rarity].weight;t*=id(e,i)?1:.1,t*=e.zone===(I.fishZone||I.zone)?1.9:.65;let n=je.def.bonus||{};if(n.rare&&e.rarity>=3&&(t*=n.rare),_s.has(e.id)){let s=fc();if(!s||s.fish!==e.id)return 0;t*=e.rarity>=5?10:5}return nd(P.rod)<e.minRod&&(t*=.45),t*=ji().factor(e),oa(e)?0:(e.rarity>=3&&(t*=1+.05*Mi("luk")),t)})}function n_(){let i=kp();hc&&(i=hc,hc=null);let e=je.def.bonus||{},t=ji(),n=Pp(i,1.7/((e.size||1)*(t.factor(i)>=1?t.size:1)*(1+.012*Mi("luk")))),s=Pi(i,n),r=null;for(let a=0;a<12;a++){let o=Math.random()*Math.PI*2,l=I.target.x+Math.cos(o)*7,c=I.target.z+Math.sin(o)*7;if(en(l,c)<-1.4){r=new _(l,-1.4,c);break}}if(!r){let[a,o]=ha(I.aim);r=new _(I.target.x+a*5,-1.2,I.target.z+o*5)}s.group.position.copy(r),s.data={heading:Math.atan2(-(I.target.z-r.z),I.target.x-r.x),speed:.9},s.group.rotation.y=s.data.heading,on.add(s.group),I.fish=s,Yt("approach")}function i_(i){let e=i.data.heading;return new _(I.target.x-Math.cos(e)*i.lenM*.5,-.35-i.lenM*.1,I.target.z+Math.sin(e)*i.lenM*.5)}function Dp(i){let e=I.fish,t=e.sp,n=(e.lengthCm-t.len[0])/(t.len[1]-t.len[0]),s=I.target.x-Ne.x,r=I.target.z-Ne.z;I.fight={dist:Math.hypot(s,r),ang:Rd(Math.atan2(s,-r)+je.yaw),stamina:1,tension:.45,lateral:0,lateralT:0,runAway:1,runT:1,burst:0,modeT:.4,snapT:0,slackT:0,jumpT:-1,jumpDur:1,jumpH:.8,pump:0,skillT:0,skillCd:0,stunT:0,sizeF:n,depth:-.4,dragAcc:0,reelAcc:0,wake:0,maxDist:0},I.fight.maxDist=I.fight.dist+25,Ve.hookSet(),Ce.splash(.8),an.splash(I.bobberPos,.8,50),Ye.shake=.6,Yt("fight");let a=kn[t.rarity];yt(i>=7?"\uC644\uBCBD\uD55C \uCC54\uC9C8!":"\uAC78\uB838\uB2E4!",1.4,"good"),z("fishHint").textContent=t.rarity>=4?"\uC5C4\uCCAD\uB09C \uD798\uC774\uB2E4\u2026! \uB300\uBB3C\uC774\uB2E4!":t.rarity>=3?"\uBB35\uC9C1\uD55C \uC190\uB9DB! \uBC94\uC0C1\uCE58 \uC54A\uB2E4":"\uBB34\uC5B8\uAC00 \uAC78\uB838\uB2E4!",z("fishHint").style.color=t.rarity>=4?a.color:""}function ir(i,e=!0){yt(i,2.6,"bad"),Ce.fail(),I.fish&&(Dd(I.fish),I.fish=null),I.fight=null,e?Up():Yt("ready")}function Up(){I.retrieveStart.copy(I.bobberPos),Yt("retrieve")}function s_(i,e){return i.k*e*e*e}function Hp(){let i=I.fish,e=i.sp,t=i.lengthCm,n=s_(e,t),{affixes:s,ancient:r}=j0(e),a={id:e.id,len:t,affixes:s,ancient:r,loc:P.loc,hour:ct.hour,t:Date.now()},o=Vl(a,e),l=P.log[e.id],c=!l,h=!!l&&t>l.maxLen;P.log[e.id]={n:(l?l.n:0)+1,maxLen:Math.max(l?l.maxLen:0,t),maxW:Math.max(l?l.maxW:0,n),best:!l||h||!l.best?a:l.best},P.total++;let u=Bl(e,a,c),d=P.char.level,f=Ol(P.char,u);ut(),I.catchInfo={sp:e,rec:a,value:o.value,isNew:c,isRecord:h,xp:u,ups:f,lvBefore:d};let g=i.group.position.clone(),y=i.group.quaternion.clone();if(I.landing={start:g,startQ:y,startScale:i.group.scale.x},_s.has(e.id)){r_(g,a);return}an.splash(g,1.2,70),Ce.splash(1.4),Ve.catch(),Yt("landing")}var Es={LEAP:2.8,TO_SHOW:4,CARD:4.7};function r_(i,e){let t=fc(),n=t?t.name:qn(P.loc).name;e.legendPlace=n,P.legendCaught=P.legendCaught||{},P.legendCaught[e.id]||(P.legendCaught[e.id]={t:e.t,place:n,len:e.len}),ut(),I.legend={apex:null,titled:!1,drop:0,place:n},I.timeScale=.25,Ts.start(i),Ts.set(1,110),an.splash(i,2.6,160),an.ripple(i,6,2.6),an.ripple(i,10,3.4),Ye.shake=1.4,Ce.legend(),Ve.pattern([[90,255],[40,0],[500,140],[120,0],[260,220]]);let s=I.fish.sp;z("legendTitle").innerHTML=`<div class="ltRays"></div><div class="ltSmall">\u269C LEGENDARY CATCH \u269C</div>
    <div class="ltBig">\uC804\uC124 \uD3EC\uD68D</div><div class="ltName" style="color:${kn[s.rarity].color}">${s.name}</div>
    <div class="ltSub">${e.len.toFixed(1)}cm \xB7 ${n} \xB7 ${new Date(e.t).toLocaleDateString("ko-KR")}</div>`,document.body.classList.add("cine"),z("cineFlash").classList.remove("go"),z("cineFlash").offsetWidth,z("cineFlash").classList.add("go"),Yt("legendLanding")}function a_(i){let e=I.fish,t=I.landing,n=I.legend,s=I.t;if(s<Es.LEAP){let r=s/Es.LEAP,a=1-(1-r)*(1-r),o=Vt().copy(bt.position).sub(t.start).setY(0).normalize();e.group.position.copy(t.start).addScaledVector(o,a*2.2),e.group.position.y=t.start.y+a*3.6;let l=new ft().setFromAxisAngle(Vt().set(0,1,0),r*2.4),c=new ft().setFromAxisAngle(Vt().set(0,0,1),Math.sin(r*Math.PI)*.6);e.group.quaternion.copy(t.startQ).premultiply(l).multiply(c),e.group.scale.setScalar(t.startScale*(1+a*.25)),ki(e,i*.35,3,.22),n.drop-=i,n.drop<=0&&r<.85&&(n.drop=.07,an.splash(e.group.position,.25,5));let h=e.group.position.x-bt.position.x,u=e.group.position.z-bt.position.z;Ye.tYaw=Rd(Math.atan2(-h,-u)-je.yaw),Ye.tPitch=Nt(Math.atan2(e.group.position.y-bt.position.y,Math.hypot(h,u)),-.3,.55),n.apex={pos:e.group.position.clone(),quat:e.group.quaternion.clone(),scale:e.group.scale.x}}else{n.titled||(n.titled=!0,I.timeScale=1,Ts.set(.55,35),z("legendTitle").classList.add("show"),Ce.legendTitle(),Ve.pattern([[70,255],[50,0],[70,255],[50,0],[220,255]]),Ye.shake=.5);let r=Nt((s-Es.LEAP)/(Es.TO_SHOW-Es.LEAP),0,1),a=r*r*(3-2*r);Ye.tYaw=Ye.tYaw*(1-a),Ye.tPitch=sr(Ye.tPitch,-.08,a);let o=vd({});e.group.position.lerpVectors(n.apex.pos,o.pos,a),e.group.quaternion.slerpQuaternions(n.apex.quat,o.quat,a),e.group.scale.setScalar(sr(n.apex.scale,o.scale,a)),e.inner.rotation.x=sr(e.restRotX,e.showRotX,a),ki(e,i,2.5,.12),s>=Es.CARD&&(z("legendTitle").classList.remove("show"),z("legendTitle").classList.add("away"),document.body.classList.remove("cine"),Ts.set(0,0),Ts.aura=e.group,Ts.spawnRate=45,Yt("showcase"),Np(),setTimeout(()=>z("legendTitle").classList.remove("away"),900))}I.rodElevT=.6,si("")}function o_(){I.state==="legendLanding"&&I.t<Es.LEAP-.05&&(I.t=Es.LEAP-.05)}function vd(i){let e=Vt().set(1,0,0).applyQuaternion(bt.quaternion),t=Vt().set(0,1,0).applyQuaternion(bt.quaternion),n=Vt().set(0,0,-1).applyQuaternion(bt.quaternion);i.pos=Vt().copy(bt.position).addScaledVector(n,1.45).addScaledVector(e,.42).addScaledVector(t,.06);let s=new He().makeBasis(Vt().copy(e).negate(),t,n);return i.quat=new ft().setFromRotationMatrix(s),i.scale=Nt(.75+I.fish.lenM*.45,.85,1.45),i}function Np(){let i=I.catchInfo,e=!!i.rec.legendPlace,t=e?`\u{1F4CD} \uC804\uC124 \uD3EC\uD68D \xB7 ${i.rec.legendPlace}`:i.rec.ancient?"\u269C \uACE0\uB300 \uAC1C\uCCB4 \uBC1C\uACAC!":i.isNew?"\u{1F195} \uC0C8\uB85C\uC6B4 \uC5B4\uC885!":i.isRecord?"\u{1F3C6} \uCD5C\uACE0 \uAE30\uB85D \uAC31\uC2E0!":"";z("card").classList.toggle("legendCard",e);let n=cd(),s=n<0,r=Qi[P.tanks.length];z("card").innerHTML=Gl(i.rec,i.sp,{badge:t,img:zd(i.sp)})+`<div class="xpStrip">\u2728 \uACBD\uD5D8\uCE58 <b>+${i.xp}</b>${i.ups?` \xB7 <em>\uB808\uBCA8 \uC5C5! Lv.${P.char.level}</em>`:` \xB7 Lv.${P.char.level} (${Math.round(P.char.xp/Zs(P.char.level)*100)}%)`}</div><div class="d4btns">
      <button id="cardSell" class="d4btn gold">\uD310\uB9E4 <b>+${i.value.toLocaleString()}</b></button>
      <button id="cardKeep" class="d4btn" ${s&&!(r&&P.coins>=r)?"disabled":""}>${s?r?`\u{1F420} \uC5B4\uD56D \uAC00\uB4DD \xB7 \uC0C8 \uC5B4\uD56D \uC0AC\uC11C \uB123\uAE30 <small>\u{1F4B0} ${r.toLocaleString()}</small>`:"\u{1F420} \uC5B4\uD56D\uC774 \uBAA8\uB450 \uAC00\uB4DD \uCC3C\uC5B4\uC694":`\u{1F420} \uC5B4\uD56D${P.tanks.length>1?" "+(n+1):""}\uC5D0 \uB123\uAE30 <small>${P.tanks[n].length}/${es}</small>`}</button>
    </div>`,z("cardSell").onclick=()=>{P.coins+=i.value,ut(),Ce.coin(),yt(`+${i.value.toLocaleString()} \uCF54\uC778`,1.4,"good"),xd()},z("cardKeep").onclick=()=>{let a=cd();a<0&&(Bd(),a=cd()),!(a<0)&&(P.tanks[a].push(i.rec),setTimeout(mo,4e3),ut(),Ce.plop(1),yt(`\uC5B4\uD56D${P.tanks.length>1?" "+(a+1):""}\uC5D0 \uB123\uC5C8\uC5B4\uC694 (${P.tanks[a].length}/${es})${P.tanks[a].length>=es?" \xB7 \uAC00\uB4DD \uCC3C\uC5B4\uC694":""}`,1.8,"good"),xd())},z("card").classList.add("show"),Ce.fanfare(i.sp.rarity+(i.rec.ancient?2:0)),(i.sp.rarity>=4||i.rec.ancient)&&Ve.pattern([[80,255],[60,0],[80,255],[60,0],[300,255]]),bn(!0)}function xd(){let i=I.catchInfo&&I.catchInfo.ups;z("card").classList.remove("show"),i&&setTimeout(()=>m_(i),300),Ts.stop(),I.fish&&(on.remove(I.fish.group),xi(I.fish),I.fish=null),I.catchInfo=null,Yt("ready"),bn(!0)}var Md=Vt();function l_(i){I.t+=i;let e=Gt.popSwing(),t=xc();switch(I.state){case"title":Ye.tYaw=Math.sin(ct.time*.07)*.35,Ye.tPitch=-.05;break;case"ready":{Ye.tYaw=-Gt.steer*.25,Ye.tPitch=-.1,I.rodElevT=.8+Gt.raise*.2,si(t?"\u{1F4F1} \uD3F0\uC744 <b>\uB4A4\uB85C \uC816\uD614\uB2E4\uAC00 \uC55E\uC73C\uB85C \uD718\uB458\uB7EC</b> \uCE90\uC2A4\uD305!<br><small>\uC138\uAC8C \uD718\uB450\uB97C\uC218\uB85D \uBA40\uB9AC \xB7 \uC88C\uC6B0\uB85C \uAE30\uC6B8\uC5EC \uBC29\uD5A5 \uC870\uC808</small>":"\u{1F3A3} <b>\uB358\uC9C0\uAE30</b> \uBC84\uD2BC\uC744 \uAE38\uAC8C \uB20C\uB7EC \uD798\uC744 \uBAA8\uC558\uB2E4\uAC00 \uB5BC\uC138\uC694<br><small>\uD654\uBA74\uC744 \uB4DC\uB798\uADF8\uD558\uBA74 \uC8FC\uBCC0 \uD48D\uACBD\uC744 \uB458\uB7EC\uBCFC \uC218 \uC788\uC5B4\uC694</small>"),e>0&&I.t>.4&&Ud(Nt((e-3)/9,.12,1));break}case"walk":{Ye.tYaw=0,Ye.tPitch=-.06,I.rodElevT=.55,Zb(i),si("\u{1F6B6} <b>\u25B2\u25BC</b> \uC55E\uB4A4 \xB7 <b>\u25C0\u25B6</b> \uC606\uAC78\uC74C \xB7 <b>\u21BA\u21BB</b> \uB3CC\uAE30 \xB7 \uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30<br><small>\uACC4\uC18D \uB204\uB974\uBA74 \uB6F0\uC5B4\uC694 \xB7 \uBB3C\uAC00\uC5D0\uC11C \uBC1C\uBC11\uC744 \uB0B4\uB824\uB2E4\uBCF4\uBA74 \uBB3C\uC5D0 \uBE44\uCE5C \uB0B4 \uBAA8\uC2B5 \xB7 \uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uACF3\uC5D0\uC11C <b>\uC5EC\uAE30\uC11C \uB09A\uC2DC</b></small>");break}case"charging":{I.power=.5-.5*Math.cos(I.t*Math.PI*1.4),z("powerFill").style.width=(I.power*100).toFixed(0)+"%",I.rodElevT=.8+I.power*.5,Ye.tYaw=-Gt.steer*.25,si("\uC190\uC744 \uB5BC\uBA74 \uB358\uC9D1\uB2C8\uB2E4!");break}case"casting":{let n=I.t;if(n<.16?I.rodElevT=1.35:n<.38?I.rodElevT=.25:I.rodElevT=.55,Ye.tYaw=-I.aim*.6,!I.released&&n>.28&&(I.released=!0,I.flightStart.copy(Kt.tip),I.flightT0=n),I.released){let s=Nt((n-I.flightT0)/I.flightDur,0,1);I.bobberPos.lerpVectors(I.flightStart,I.target,s),I.bobberPos.y=sr(I.flightStart.y,0,s)+Math.sin(Math.PI*s)*(1.5+I.castDist*.16),s>=1&&(I.bobberPos.copy(I.target),an.splash(I.target,.5,30),Ce.splash(.5),Ve.land(),I.waitT=ai(2.5,7.5)*(.85+Math.random()*.3)*ji().speed/(1+.03*Mi("sen")),I.bobberDip=0,Yt("waiting"),yt(`${I.castDist.toFixed(1)}m \xB7 ${yd[I.zone]} \xB7 ${ji().icon} ${ji().name}`,1.6))}break}case"waiting":case"approach":case"nibble":{if(Ye.tYaw=-I.aim*.6,Ye.tPitch=-.12,I.rodElevT=.55+Gt.raise*.15,I.state==="waiting")si("\uCC0C\uB97C \uC9C0\uCF1C\uBCF4\uC138\uC694\u2026 \u{1F390}<br><small>\uC785\uC9C8(\uC9C4\uB3D9)\uC774 \uC624\uBA74 \uCC38\uC558\uB2E4\uAC00, \uCC0C\uAC00 \uC465 \uB4E4\uC5B4\uAC08 \uB54C \uCC54\uC9C8! \xB7 \uB4DC\uB798\uADF8\uB85C \uD48D\uACBD \uAC10\uC0C1</small>"),I.waitT-=i,I.waitT<=0&&n_();else if(I.state==="approach"){let n=I.fish,s=i_(n),r=Lp(n,s,Math.max(.25,Math.min(1,I.fish.data.speed*.8)),i,1.8);n.group.position.y+=(s.y-n.group.position.y)*Math.min(1,i*.8),ki(n,i,.6,.05),(r<.35||I.t>9)&&(I.nibbles=1+Math.floor(Math.random()*3),I.nibbleT=ai(.5,1.2),Yt("nibble"))}else{let n=I.fish;ki(n,i,.3,.035),I.nibbleT-=i,I.nibbleT<=0&&(I.nibbles>0?(I.nibbles--,I.bobberDip=-.07,Ve.nibble(),Ce.plop(.25),an.ripple(I.bobberPos,.6,.9),I.nibbleT=ai(.7,1.6),n.group.position.x+=Math.cos(n.data.heading)*.06,n.group.position.z-=Math.sin(n.data.heading)*.06):(I.biteWindow=(.5+.75*(1-n.sp.wary)+(t?0:.35))*(1+.04*Mi("sen")),Ve.bite(),Ce.splash(.35),an.ripple(I.bobberPos,1,1.2),$p(),Yt("bite"))),si("\uD1A1\u2026 \uD1A1\u2026 \uC785\uC9C8\uC774 \uC628\uB2E4! <b>\uC544\uC9C1 \uAE30\uB2E4\uB9AC\uC138\uC694</b>")}e>0&&(I.state==="nibble"||I.state==="approach")&&(ir("\uB108\uBB34 \uC131\uAE09\uD588\uC5B4\uC694! \uBB3C\uACE0\uAE30\uAC00 \uB180\uB77C \uB3C4\uB9DD\uAC14\uB2E4",!1),I.waitT=ai(3,6),Yt("waiting"));break}case"bite":{si(t?"\u26A1 \uC9C0\uAE08! <b>\uD3F0\uC744 \uC704\uB85C \uD655 \uCC44\uC138\uC694!</b>":"\u26A1 \uC9C0\uAE08! <b>\uCC54\uC9C8!</b> \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694");let n=I.fish;if(ki(n,i,1.4,.09),n.group.position.y+=(-.7-n.group.position.y)*Math.min(1,i*3),e>0){Dp(e);break}I.t>I.biteWindow&&ir("\uBBF8\uB07C\uB9CC \uBA39\uACE0 \uB3C4\uB9DD\uAC14\uB2E4\u2026 \uD0C0\uC774\uBC0D\uC744 \uB178\uB9AC\uC138\uC694");break}case"fight":h_(i,e);break;case"landing":{let n=I.fish,s=I.landing,r=Nt(I.t/1.3,0,1),a=r*r*(3-2*r),o=vd({});n.group.position.lerpVectors(s.start,o.pos,a),n.group.position.y+=Math.sin(Math.PI*a)*.8,n.group.quaternion.slerpQuaternions(s.startQ,o.quat,a),n.group.scale.setScalar(sr(s.startScale,o.scale,a)),n.inner.rotation.z=0,n.inner.rotation.x=sr(n.restRotX,n.showRotX,a),ki(n,i,2.5,.12),Ye.tYaw=0,Ye.tPitch=-.08,I.rodElevT=.6,r>=1&&(Yt("showcase"),Np());break}case"legendLanding":a_(i);break;case"showcase":{let n=I.fish,s=vd({});n.group.position.copy(s.pos),n.group.position.y+=Math.sin(I.t*1.5)*.02;let r=new ft().setFromAxisAngle(new _(0,1,0),Math.sin(I.t*.6)*.5);n.group.quaternion.copy(r.multiply(s.quat)),n.group.scale.setScalar(s.scale),n.inner.rotation.x=n.showRotX;let a=Math.max(0,Math.sin(I.t*2.3))>.97?.16:.04;ki(n,i,2,a),I.rodElevT=.6,si("");break}case"retrieve":{let n=Nt(I.t/.9,0,1),s=Vt().copy(Kt.tip).add(Md.set(0,-.55,0));I.bobberPos.lerpVectors(I.retrieveStart,s,n),I.bobberPos.y+=Math.sin(Math.PI*n)*.8,I.rodElevT=.95,I.t>.15&&I.t<.8&&Math.random()<i*25&&Ce.click(.06),n>=1&&Yt("ready");break}default:break}I.state!=="fight"&&(Ve._lastRumble=Ve._lastRumble||0)}function c_(i,e){let t=Math.random(),n=1-i.stamina;t<.18+n*.35?(i.runT=.1,i.lateralT=0,i.modeT=ai(1,2),i.mode="rest"):t<.5?(i.runT=1,i.lateralT=(Math.random()<.5?-1:1)*ai(.2,.6),i.modeT=ai(1.2,2.4),i.mode="run"):t<.85?(i.runT=.45,i.lateralT=Math.random()<.5?-1:1,i.modeT=ai(1.4,2.6),i.mode="side"):(i.runT=1,i.lateralT=(Math.random()-.5)*1.2,i.modeT=ai(.7,1.1),i.burst=i.modeT,i.mode="burst",Ve.pattern([[110,255],[40,0],[160,255]]),Ye.shake=.8,Ce.drag(1)),e.jump&&i.jumpT<0&&i.dist>7&&Math.random()<e.jump&&(i.jumpT=0,i.jumpDur=.9+i.sizeF*.3,i.jumpH=.5+i.sizeF*.7,i.jumpReeled=!1)}function h_(i,e){let t=I.fight,n=I.fish,s=n.sp,r=Wb(),a=t.skillT>0?tn[P.rod].skill:null;t.skillT=Math.max(0,t.skillT-i),t.skillCd=Math.max(0,t.skillCd-i),t.stunT=Math.max(0,t.stunT-i),p_(t),t.skillT<=0&&Kt.skillGlow&&(Kt.blankMat.emissiveIntensity=Math.max(Kt.baseGlow?.35:0,Kt.blankMat.emissiveIntensity-i*2),Kt.blankMat.emissiveIntensity<=(Kt.baseGlow?.35:0)&&(Kt.skillGlow=!1,Kt.blankMat.emissive.set(Kt.baseGlow||"#000000"))),t.modeT-=i,t.stunT>0?(t.runT=0,t.lateralT=0):t.modeT<=0&&c_(t,s),t.burst=Math.max(0,t.burst-i),t.lateral+=(t.lateralT-t.lateral)*Math.min(1,i*2.2),t.runAway+=(t.runT-t.runAway)*Math.min(1,i*2.5);let o=Gt.steer,l=Gt.raise,c=I.reelHeld,h=s.power*(.6+.6*t.sizeF)*(.3+.7*t.stamina)*(t.burst>0?1.7:1)/r.power;t.stunT>0&&(h*=.15),a&&a.id==="reel"&&(h*=.6),a&&a.id==="calm"&&(h*=.5,t.runT=0,t.lateralT=0,t.burst=0);let u=Nt(-t.lateral*o,-1,1);e>0&&t.jumpT<0&&(t.pump=.32,t.dist=Math.max(0,t.dist-(.8+r.power*.35)),t.stamina-=.035/s.stamina,Ve.pattern([[50,220],[30,0],[30,120]]),Ce.click(.1,1600),yt("\uD38C\uD551!",.6,"good")),t.pump=Math.max(0,t.pump-i*.9);let d=1-.38*u,f=h*.55*(.55+.6*t.runAway)*d+(c?.26+.22*h:-.14)-.06*l+t.pump;a&&a.id==="hold"&&(f*=.7),a&&a.id==="phoenix"&&(f=Nt(f,.35,.75)),(t.stunT>0||a&&(a.id==="calm"||a.id==="tide"))&&(f=Math.max(f,.3)),a&&a.id==="reel"&&(f=Math.min(f+.25,.92)),f=Nt(f,0,1.45),t.tension+=(f-t.tension)*Math.min(1,i*(f>t.tension?4:2.2));let g=h*s.speed*1.5*t.runAway*(c?.3:1)*i;t.tension>.95&&(g+=(t.tension-.95)*4*i);let y=c?r.reel*(1-Math.min(.85,h*.55*t.runAway))*i:0;a&&a.id==="reel"&&(y=r.reel*2.5*i,g*=.2,t.stamina-=i*.12/s.stamina),a&&a.id==="tide"&&(y*=1.8,g*=.5),a&&a.id==="phoenix"&&(y*=1.5),t.dist=Nt(t.dist+g-y,0,75),t.ang+=t.lateral*.2*s.speed*i*(1-.6*Math.max(u,0)),u>0&&(t.ang-=Math.sign(t.ang)*.04*u*i),t.ang=Nt(t.ang,-.8,.8);let[p,m]=ha(t.ang),x=Ne.x+p*t.dist,M=Ne.z+m*t.dist;en(x,M)>-.4&&t.dist>4&&(t.ang*=.98,t.lateralT=-Math.sign(t.ang)*.5),t.stamina-=i*(.022+.05*t.tension+.05*Math.max(u,0)+.02*Math.max(l,0))/s.stamina,t.stamina=Math.max(0,t.stamina);let v=0;if(t.jumpT>=0){t.jumpT===0&&(an.splash(n.group.position,1,60),Ce.splash(1.1),Ve.jump(),yt("\uC810\uD504! \uB9B4\uC744 \uBA48\uCD94\uC138\uC694!",1,"warn")),t.jumpT+=i;let W=t.jumpT/t.jumpDur;if(v=Math.sin(Math.PI*Math.min(W,1))*t.jumpH,c&&W>.15&&W<.85&&(t.jumpReeled=!0),W>=1&&(t.jumpT=-1,an.splash(n.group.position,.9,50),Ce.splash(.9),t.jumpReeled&&Math.random()<.45)){ir("\uBC14\uB298\uC774 \uD138\uB838\uB2E4! \uC810\uD504 \uB54C\uB294 \uB9B4\uC744 \uBA48\uCDB0\uC57C \uD574\uC694");return}}let A=a&&(a.id==="hold"||a.id==="phoenix");if(t.tension>1&&!A?t.snapT+=i:t.snapT=Math.max(0,t.snapT-i*(A?2:.6)),t.snapT>r.tolerance){Ve.snap(),Ce.snap(),Ye.shake=1,ir(nd(P.rod)<s.minRod?"\uC904\uC774 \uB04A\uC5B4\uC84C\uB2E4! \uB354 \uD2BC\uD2BC\uD55C \uB09A\uC2EF\uB300\uAC00 \uD544\uC694\uD574\uC694":"\uC904\uC774 \uB04A\uC5B4\uC84C\uB2E4! \uC7A5\uB825\uC744 \uC870\uC808\uD558\uC138\uC694");return}let S=t.stunT>0||a&&(a.id==="calm"||a.id==="tide"||a.id==="phoenix");if(t.tension<.1&&!S?t.slackT+=i:t.slackT=Math.max(0,t.slackT-i*(S?3:1)),t.slackT>2.8){ir("\uC904\uC774 \uB290\uC2A8\uD574\uC838 \uBB3C\uACE0\uAE30\uAC00 \uBE60\uC838\uB098\uAC14\uB2E4");return}if(t.dist>t.maxDist+15){ir("\uC904\uC774 \uB2E4 \uD480\uB824\uBC84\uB838\uB2E4\u2026");return}if(t.dist<3){Hp();return}t.depth+=((t.mode==="rest"?-.25:-.45-t.runAway*.25)-t.depth)*Math.min(1,i*1.5);let R=n.group.position,[C,w]=ha(t.ang),b=Ne.x+C*t.dist,k=Ne.z+w*t.dist,B=b-R.x,O=k-R.z;R.x=b,R.z=k,R.y=v>0?v:t.depth;let V=C,J=w,Z=-w,ie=C,$=V*(.4+t.runAway)+Z*t.lateral*1.2+B*2,j=J*(.4+t.runAway)+ie*t.lateral*1.2+O*2,ce=Math.atan2(-j,$)-n.group.rotation.y;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;n.group.rotation.y+=ce*Math.min(1,i*4),n.uniforms.uBend.value=Nt(-ce*.2,-.15,.15),n.inner.rotation.z=t.jumpT>=0?sr(.7,-.7,t.jumpT/t.jumpDur):0,ki(n,i,1+t.runAway*2+(t.burst>0?2:0),.07+t.runAway*.04+(t.burst>0?.04:0)),t.wake-=i,t.wake<0&&v<=0&&(t.wake=.35,an.ripple(R,.6+n.lenM,1.2),t.runAway>.7&&Math.random()<.3&&an.splash(R,.3,8)),I.bobberPos.set(R.x-V*.5,0,R.z-J*.5),Ye.tYaw=-t.ang*.65,Ye.tPitch=-.12,I.rodElevT=.7+l*.35-t.tension*.12,Ve.rumble(Nt(t.tension,0,1)*.9+(t.burst>0?.1:0),performance.now()),t.dragAcc+=g*6,t.dragAcc>1&&(t.dragAcc=0,Ce.drag(t.tension)),c&&(t.reelAcc+=i*14,t.reelAcc>1&&(t.reelAcc=0,Ce.click(.05,2600)),Kt.crankAngle+=i*14);let be=Nt(t.tension/1.1,0,1);z("tensionFill").style.height=(be*100).toFixed(1)+"%",z("tensionFill").style.background=t.tension>1?"#ff2b2b":t.tension>.78?"#ffb020":t.tension<.15?"#7fb8ff":"#4cd964",z("tensionWrap").classList.toggle("danger",t.tension>1),z("tensionWrap").classList.toggle("slack",t.tension<.12),z("staminaFill").style.width=(t.stamina*100).toFixed(1)+"%",z("distText").textContent=t.dist.toFixed(1)+" m";let Se=z("dirHint");if(Math.abs(t.lateral)>.45&&t.jumpT<0){let W=t.lateral<0;Se.innerHTML=W?'<span class="arrow">\u25C0</span> \uC67C\uCABD\uC73C\uB85C \uB3C4\uB9DD! <b>\uD3F0\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uC138\uC694 \u25B6</b>':'<b>\u25C0 \uD3F0\uC744 \uC67C\uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uC138\uC694</b> \uC624\uB978\uCABD\uC73C\uB85C \uB3C4\uB9DD! <span class="arrow">\u25B6</span>',Se.classList.add("show"),Se.classList.toggle("good",u>.25)}else Se.classList.remove("show");z("steerThumb").style.left=(50+o*45).toFixed(1)+"%",t.tension>1?si('<span class="warnText">\u26A0 \uC904\uC774 \uB04A\uC5B4\uC9C0\uB824 \uD574\uC694! \uB9B4\uC744 \uBA48\uCD94\uC138\uC694!</span>'):t.tension<.15?si("\uC904\uC774 \uB290\uC2A8\uD574\uC694! <b>\uB9B4\uC744 \uAC10\uC73C\uC138\uC694</b>"):t.mode==="rest"?si("\uBB3C\uACE0\uAE30\uAC00 \uC9C0\uCCE4\uB2E4! <b>\uC9C0\uAE08 \uAC10\uC544\uC694!</b>"):si(xc()?"\uB9B4\uC744 \uAC10\uACE0 \xB7 \uBC18\uB300\uB85C \uAE30\uC6B8\uC774\uACE0 \xB7 <b>\uD3F0\uC744 \uC704\uB85C \uCC44\uC11C \uD38C\uD551</b>":"\uB9B4 \uBC84\uD2BC\uC744 \uB20C\uB7EC \uAC10\uC73C\uC138\uC694 \xB7 \uC7A5\uB825\uC744 \uCD08\uB85D\uC0C9\uC73C\uB85C \uC720\uC9C0")}var Li={elev:.8,yaw:0};function u_(i){Li.elev+=(I.rodElevT-Li.elev)*Math.min(1,i*(I.state==="casting"?14:5));let e=I.state==="walk"?bt.quaternion:kd,t=Vt().set(1,0,0).applyQuaternion(e),n=Vt().set(0,1,0).applyQuaternion(e),s=Vt().set(0,0,-1).applyQuaternion(e),r=Vt().copy(bt.position).addScaledVector(t,.34).addScaledVector(n,-.38).addScaledVector(s,.4);Li.base=r;let a=.04;I.state==="fight"&&(a+=-Gt.steer*.25),(I.state==="showcase"||I.state==="landing"||I.state==="legendLanding")&&(a=.55),Li.yaw+=(a-Li.yaw)*Math.min(1,i*5);let o=Vt().copy(s).multiplyScalar(Math.cos(Li.elev)).addScaledVector(n,Math.sin(Li.elev)).addScaledVector(t,Li.yaw).normalize(),l,c=.1,h=.03,u=I.state;if(u==="ready"||u==="walk"||u==="charging"||u==="title"||u==="casting"&&!I.released?(I.bobberPos.copy(Kt.tip).add(Md.set(0,-.55,0)),l=I.bobberPos):u==="fight"||u==="landing"||u==="legendLanding"||u==="showcase"?(l=I.fish.group.localToWorld(Vt().set(.5,0,0)),c=u==="fight"?I.fight.tension:.9,h=u==="fight"?.12+Nt(I.fight.tension,0,1.2)*.5:.25):(l=I.bobberPos,u==="bite"&&(h=.15,c=.6)),["waiting","approach","nibble","bite","fight"].includes(u)){I.bobberDip+=((u==="bite"?-.4:0)-I.bobberDip)*Math.min(1,i*(u==="bite"?10:6));let y=ct.waterHeight(I.bobberPos.x,I.bobberPos.z);I.bobberPos.y=y-.03+I.bobberDip+Math.sin(ct.time*2.1)*.006,u==="bite"&&(I.bobberPos.x+=Math.sin(I.t*9)*.002)}tr.group.visible=u!=="title"&&u!=="landing"&&u!=="legendLanding"&&u!=="showcase",tr.group.position.copy(I.bobberPos);let d=I.bobberPos.distanceTo(bt.position);tr.group.scale.setScalar(1+Math.max(0,d-3)*.15),tr.group.rotation.z=Math.sin(ct.time*1.7)*.08,tr.tipMat.emissiveIntensity=.5+ct.night*2.5,Mp.setBait(P.bait),Mp.update(Vt().copy(I.bobberPos).add(Md.set(0,-.06*tr.group.scale.x,0)),i,["ready","walk","charging","casting","retrieve"].includes(u)&&tr.group.visible&&!(u==="casting"&&I.bobberPos.y<.05));let f=l,g=u!=="showcase";Kt.blank.visible=Kt.handle.visible=Kt.reel.visible=g,Kt.update(r,o,new _(0,1,0),f,h),Kt.updateLine(u==="fight"||u==="landing"||u==="legendLanding"?l:I.bobberPos,c,u!=="title"&&u!=="showcase"),d_(i,o,g)}var uo=new Lt(0,0,0,"YXZ");function d_(i,e,t){let n=je.def.kind==="boat",s=ct.spotBob(je);uo.setFromQuaternion(kd),Ld.update(i,{eye:bt.position,yaw:uo.y,headYaw:bt.rotation.y-uo.y,headPitch:bt.rotation.x+(I.lean||0)*1,lean:I.lean||0,eyeH:n?1.05:yc,seated:n,walkPhase:mt.phase,walking:I.state==="walk"?Math.min(1,mt.speed/1.6):0,roll:s.roll*.6,pitch:s.pitch*.6,grip:t?Vt().copy(Li.base).addScaledVector(e,.1):null,grip2:t&&I.state!=="walk"?Vt().copy(Li.base).addScaledVector(e,.42):null}),ct.followShadow(bt.position.x+Math.sin(-uo.y)*12,bt.position.z-Math.cos(uo.y)*12)}var _p=z("sensorDot"),ud=0;function Fp(i){return i>=4.5&&i<7?"\uC0C8\uBCBD":i>=7&&i<11?"\uC544\uCE68":i>=11&&i<16?"\uB0AE":i>=16&&i<19.5?"\uC800\uB141":"\uBC24"}function bn(i){if(ud-=1,!i&&ud>0)return;ud=10;let e=ct.hour,t=Math.floor(e),n=Math.floor((e-t)*60);z("clock").textContent=`${Fp(e)} ${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`,z("coins").textContent=P.coins.toLocaleString(),z("rodName").textContent=tn[P.rod].name,dc();let s=qn(P.loc);z("locName").textContent=`${s.icon} ${s.name} \xB7 ${je.def.icon} ${je.def.name}`,z("tankBadge").textContent=vp()?vp():"";let r=xc();_p.classList.toggle("on",r),_p.title=r?"\uBAA8\uC158 \uC13C\uC11C \uC0AC\uC6A9 \uC911":"\uC13C\uC11C \uC5C6\uC74C - \uD130\uCE58 \uC870\uC791",document.body.classList.toggle("touchMode",!r)}function f_(){let i=z("actionBtn"),e=I.state;i.className="";let t="";e==="ready"?t="\uB358\uC9C0\uAE30":e==="walk"?(t="\uC5EC\uAE30\uC11C<br>\uB09A\uC2DC",i.className="walk"):e==="charging"?t="\uB193\uAE30!":e==="waiting"||e==="approach"||e==="nibble"?t="\uD68C\uC218":e==="bite"?(t="\uCC54\uC9C8!",i.className="hot"):e==="fight"?(t="\uB9B4 \uAC10\uAE30",i.className="reel"):i.className="hidden",i.innerHTML=t}var uc=z("actionBtn");uc.addEventListener("pointerdown",i=>{i.preventDefault(),uc.setPointerCapture(i.pointerId);let e=I.state;if(e==="ready")t_();else if(e==="walk")Id();else if(e==="waiting"||e==="approach"||e==="nibble"){if(e!=="waiting"){ir("\uBB3C\uACE0\uAE30\uAC00 \uB180\uB77C \uB3C4\uB9DD\uAC14\uB2E4");return}Up()}else e==="bite"?Dp(5):e==="fight"&&(I.reelHeld=!0)});var zp=()=>{I.state==="charging"&&Ud(I.power),I.reelHeld=!1};uc.addEventListener("pointerup",zp);uc.addEventListener("pointercancel",zp);var Bp={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",KeyD:"r",ArrowLeft:"tl",KeyQ:"tl",ArrowRight:"tr",KeyE:"tr",ShiftLeft:"run",ShiftRight:"run"};window.addEventListener("keydown",i=>{(i.code==="KeyR"||i.code==="Enter")&&(I.reelHeld=!0);let e=Bp[i.code];e&&I.panel===null&&(I.state==="ready"&&e!=="run"&&Pd(),I.state==="walk"&&(mt.keys[e]=1,i.preventDefault())),i.code==="KeyF"&&I.state==="walk"&&Id()});window.addEventListener("keyup",i=>{(i.code==="KeyR"||i.code==="Enter")&&(I.reelHeld=!1);let e=Bp[i.code];e&&(mt.keys[e]=0)});z("btnWalk").addEventListener("click",()=>Pd());for(let i of document.querySelectorAll("#walkPad [data-k]")){let e=i.dataset.k,t=s=>{s.preventDefault(),i.setPointerCapture(s.pointerId),mt.keys[e]=1,i.classList.add("on"),Ve.tick()},n=()=>{mt.keys[e]=0,i.classList.remove("on")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("lostpointercapture",n)}function Op(){at.tYaw=0,at.tPitch=0}ca.addEventListener("pointerdown",i=>{if(I.state==="legendLanding"){o_();return}if(I.panel!==null||!fo.has(I.state))return;let e=performance.now();if(e-at.lastTap<300){Op(),at.lastTap=0;return}at.lastTap=e,at.drag={id:i.pointerId,x:i.clientX,y:i.clientY},ca.setPointerCapture(i.pointerId)});ca.addEventListener("pointermove",i=>{let e=at.drag;if(!e||e.id!==i.pointerId)return;let t=bt.fov*Math.PI/180/window.innerHeight;at.tYaw=Nt(at.tYaw+(i.clientX-e.x)*t*1.1,-2.5,2.5),at.tPitch=Nt(at.tPitch+(i.clientY-e.y)*t*1.1,-1.3,.85),e.x=i.clientX,e.y=i.clientY});var Vp=i=>{at.drag&&at.drag.id===i.pointerId&&(at.drag=null)};ca.addEventListener("pointerup",Vp);ca.addEventListener("pointercancel",Vp);z("btnRecenter").addEventListener("click",()=>{Op(),Ve.tick()});var ua=z("tiltPad");function Gp(i){let e=ua.getBoundingClientRect();Gt.pointerSteer=Nt((i.clientX-e.left)/e.width*2-1,-1,1)}ua.addEventListener("pointerdown",i=>{ua.setPointerCapture(i.pointerId),Gt.pointerSteerActive=!0,Gp(i)});ua.addEventListener("pointermove",i=>{Gt.pointerSteerActive&&Gp(i)});var Wp=()=>{Gt.pointerSteerActive=!1};ua.addEventListener("pointerup",Wp);ua.addEventListener("pointercancel",Wp);z("startBtn").addEventListener("click",async()=>{Ce.init(),ts(),await Gt.enableBrowserMotion();try{!window.FishingNative&&document.documentElement.requestFullscreen&&matchMedia("(pointer: coarse)").matches&&(await document.documentElement.requestFullscreen(),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape").catch(()=>{}))}catch{}z("title").classList.add("hide"),_c(),setTimeout(()=>{Gt.calibrate(),Yt("ready"),Ve.buzz(40,120)},300)});function Yn(i){cr(),I.panel=i,z(i).classList.add("show"),i==="panelDex"&&b_(),i==="panelShop"&&Ki(),i==="panelSettings"&&im(),i==="panelMap"&&__(),i==="panelLegend"&&da(),i==="panelSpot"&&S_(),i==="panelChar"&&cc(),Ce.click(.08,1800)}function cr(){I.panel&&(z(I.panel).classList.remove("show"),I.panel=null,document.body.classList.remove("aquaOpen"))}z("btnDex").addEventListener("click",()=>Yn("panelDex"));z("btnShop").addEventListener("click",()=>Yn("panelShop"));function Xp(){let i=I.fight,e=tn[P.rod].skill;if(I.state!=="fight"||!i||!e)return;if(i.skillCd>0||i.skillT>0){yt(`${e.icon} ${e.name} \uC7AC\uC0AC\uC6A9\uAE4C\uC9C0 ${Math.ceil(i.skillCd)}\uCD08`,.9,"warn");return}i.skillT=e.dur,i.skillCd=e.cd+e.dur,Kt.blankMat.emissive.set(e.color),Kt.blankMat.emissiveIntensity=1.2,Kt.skillGlow=!0;let t=z("skillFlash");t.style.setProperty("--sc",e.color),t.classList.remove("go"),t.offsetWidth,t.classList.add("go"),z("skillName").textContent=`${e.icon} ${e.name}`,z("skillName").style.color=e.color,z("skillName").classList.remove("go"),z("skillName").offsetWidth,z("skillName").classList.add("go");let n=s=>{i.stunT=Math.max(i.stunT,s),i.runT=0,i.runAway=0,i.burst=0,i.jumpT=-1};e.id==="heal"?(i.snapT=0,i.tension=Math.min(i.tension,.55),i.slackT=0,Ce.plop(.6),Ve.pattern([[60,150],[40,0],[60,150]])):e.id==="magnet"?(i.dist=Math.max(3.2,i.dist-5),i.tension=Math.min(1,i.tension+.15),Ce.click(.25,900),Ve.pattern([[120,255]])):e.id==="calm"||e.id==="tide"||e.id==="phoenix"?(e.id==="phoenix"?(i.snapT=0,Ye.shake=.5,Ce.legendTitle()):Ce.plop(.7),Ve.pattern([[80,160],[60,0],[140,200]])):e.id==="freeze"?(i.stamina=Math.max(0,i.stamina-.12),n(e.dur),an.splash(I.fish.group.position,1,60),Ce.splash(.6),Ve.pattern([[40,120],[30,0],[40,160],[30,0],[200,220]])):e.id==="thunder"?(i.stamina=Math.max(0,i.stamina-.25),n(e.dur),an.splash(I.fish.group.position,1.4,90),Ye.shake=1.4,Ce.snap(),Ve.pattern([[30,255],[30,0],[30,255],[30,0],[250,255]])):e.id==="king"?(i.stamina=Math.max(0,i.stamina-.5),i.dist=Math.max(3.2,i.dist-10),n(e.dur),an.splash(I.fish.group.position,2.2,140),an.ripple(I.fish.group.position,6,2.4),Ye.shake=1.5,Ce.legendTitle(),Ce.coin(),Ve.pattern([[90,255],[40,0],[160,255],[40,0],[300,230]])):e.id==="dragon"?(i.stamina=Math.max(0,i.stamina-.35),i.dist=Math.max(3.2,i.dist-8),n(e.dur),an.splash(I.fish.group.position,1.8,110),an.ripple(I.fish.group.position,4,2),Ye.shake=1.2,Ce.legendTitle(),Ve.pattern([[90,255],[40,0],[160,255],[40,0],[260,200]])):e.id==="reel"?(Ce.click(.2,2400),Ve.pattern([[30,200],[20,0],[30,200],[20,0],[30,200],[20,0],[120,255]])):(i.snapT=0,Ce.plop(.8),Ve.pattern([[160,180],[60,0],[120,140]]))}function p_(i){let e=tn[P.rod].skill,t=z("skillBtn");if(!e)return;let n=i.skillCd<=0&&i.skillT<=0,s=i.skillT>0?1:1-i.skillCd/(e.cd+e.dur);t.style.setProperty("--p",(s*100).toFixed(1)),t.style.setProperty("--sc",e.color),t.classList.toggle("ready",n),t.classList.toggle("active",i.skillT>0),z("skillCd").textContent=n?"":i.skillT>0?"\uBC1C\uB3D9 \uC911":Math.ceil(i.skillCd)+"\uCD08"}function qp(){let i=tn[P.rod].skill;document.body.classList.toggle("hasSkill",!!i),i&&(z("skillIcon").textContent=i.icon,z("skillLabel").textContent=i.name)}z("skillBtn").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),Xp()});window.addEventListener("keydown",i=>{(i.key==="r"||i.key==="R")&&I.state==="fight"&&Xp()});qp();function dc(){let i=P.char;z("lvNum").textContent=i.level;let e=Zs(i.level);z("xpFill").style.width=(i.level>=60?100:Math.min(100,i.xp/e*100))+"%",z("lvChip").classList.toggle("hasPts",i.points>0),z("lvPts").textContent=i.points>0?`+${i.points}`:""}z("lvChip").addEventListener("click",()=>Yn("panelChar"));function cc(){let i=P.char,e=Zs(i.level),t=i.level>=60?100:Math.min(100,i.xp/e*100),n=$t.filter(c=>Cn(c)>i.level).sort((c,h)=>Cn(c)-Cn(h)),s=n.length?Cn(n[0]):null,r=n.filter(c=>Cn(c)===s),a=`<div class="chTop">
      <div class="chLv"><small>\uB09A\uC2DC\uAFBC \uB808\uBCA8</small><b>Lv.${i.level}</b></div>
      <div class="chXp"><div class="chXpBar"><i style="width:${t}%"></i></div>
        <small>${i.level>=60?"\uCD5C\uACE0 \uB808\uBCA8!":`\uACBD\uD5D8\uCE58 ${i.xp.toLocaleString()} / ${e.toLocaleString()} \xB7 \uB2E4\uC74C \uB808\uBCA8\uAE4C\uC9C0 ${(e-i.xp).toLocaleString()}`}</small></div>
      <div class="chPts ${i.points?"on":""}"><small>\uB0A8\uC740 \uC2A4\uD0EF \uD3EC\uC778\uD2B8</small><b>${i.points}</b></div>
    </div>
    <div class="chStats">`;for(let c of zl){let h=Mi(c.id);a+=`<div class="chStat"><div class="si1">${c.icon}</div>
      <div class="si2"><b>${c.name}</b> <span class="sv">${h}</span><small>${c.desc}</small><small class="eff">\uC9C0\uAE08: ${c.short(h)}</small></div>
      <button class="plus" data-st="${c.id}" ${i.points>0&&h<50?"":"disabled"}>\uFF0B</button></div>`}a+="</div>",r.length&&(a+=`<div class="chNext">\u{1F512} <b>Lv.${s}</b>\uC774 \uB418\uBA74 \uC0C8\uB85C \uB09A\uC744 \uC218 \uC788\uC5B4\uC694: ${r.map(c=>P.log[c.id]?c.name:"???").join(", ")} <small>(\uB808\uBCA8 \uC81C\uD55C \uC5B4\uC885 ${n.length}\uC885 \uB0A8\uC74C)</small></div>`);let o=zl.reduce((c,h)=>c+Mi(h.id),0);a+=`<div class="chFoot"><button id="chReset" class="mini" ${o?"":"disabled"}>\uC2A4\uD0EF \uCD08\uAE30\uD654 (\u{1F4B0} 1,000)</button>
    <span class="grow"></span><button id="chDevUp" class="devBtn">\u{1F6E0} \uAC1C\uBC1C\uC6A9: \uB808\uBCA8 +1</button><button id="chDevUp5" class="devBtn">\u{1F6E0} +5</button></div>`,z("charBody").innerHTML=a,z("charBody").querySelectorAll(".plus").forEach(c=>c.onclick=()=>{let h=c.dataset.st;P.char.points<=0||Mi(h)>=50||(P.char.points--,P.char.stats[h]=Mi(h)+1,ut(),Ce.click(),Ve.tick(),cc(),dc())}),z("chReset").onclick=()=>{if(P.coins<1e3){yt("\uCF54\uC778\uC774 \uBD80\uC871\uD574\uC694",1.6,"bad");return}P.coins-=1e3,P.char.points+=o;for(let c of zl)P.char.stats[c.id]=0;ut(),Ce.coin(),cc(),bn(!0),yt(`\uC2A4\uD0EF \uD3EC\uC778\uD2B8 ${o}\uC810\uC744 \uB3CC\uB824\uBC1B\uC558\uC5B4\uC694`,1.8,"good")};let l=c=>{let h=0;for(let u=0;u<c;u++)h+=Ol(P.char,Zs(P.char.level)-P.char.xp);ut(),cc(),dc(),h&&yt(`\u{1F6E0} Lv.${P.char.level} (\uC2A4\uD0EF \uD3EC\uC778\uD2B8 +${h*3})`,1.6)};z("chDevUp").onclick=()=>l(1),z("chDevUp5").onclick=()=>l(5)}function m_(i){let e=P.char,t=$t.filter(n=>{let s=Cn(n);return s>e.level-i&&s<=e.level});z("lvUpLevel").textContent=`Lv.${e.level}`,z("lvUpSub").innerHTML=`\uC2A4\uD0EF \uD3EC\uC778\uD2B8 <b>+${i*3}</b>${t.length?`<br>\uC0C8\uB85C \uB09A\uC744 \uC218 \uC788\uB294 \uC5B4\uC885 <b>${t.length}</b>\uC885\uC774 \uC0DD\uACBC\uC5B4\uC694!`:""}`,z("lvUp").classList.add("show"),Ce.fanfare(4),Ve.pattern([[60,200],[50,0],[60,230],[50,0],[220,255]]),dc()}z("lvUpGo").addEventListener("click",()=>{z("lvUp").classList.remove("show"),Yn("panelChar")});z("lvUpOk").addEventListener("click",()=>z("lvUp").classList.remove("show"));function fa(){return["ready","walk","title"].includes(I.state)}function Mc(i){if(P.bait===i)return;if(!fa()){yt("\uCC0C\uB97C \uAC70\uB454 \uB4A4\uC5D0 \uBBF8\uB07C\uB97C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694",1.8,"warn");return}P.bait=i,ut(),Ce.click(),Ve.tick&&Ve.tick();let e=ji();yt(`${e.icon} ${e.name}(\uC73C)\uB85C \uBC14\uAFE8\uC5B4\uC694 \xB7 ${e.good}`,2),bc(),Yp(),I.panel==="panelShop"&&Ki()}function $p(){let i=ji();i.id==="worm"||i.reusable||(P.baits[i.id]=Math.max(0,(P.baits[i.id]||0)-1),P.baits[i.id]||(P.bait="worm",I.baitOut=i),bc())}function bc(){let i=ji();z("baitIcon").textContent=i.icon,z("baitName").textContent=i.name;let e=gc(i);z("baitCount").textContent=e===1/0?"":e}function Yp(){let i=z("baitList");i.innerHTML="";for(let t of js){if(!po(t))continue;let n=gc(t),s=document.createElement("button");s.className="baitItem"+(P.bait===t.id?" on":""),s.innerHTML=`<span class="bi">${t.icon}</span><span class="bn"><b>${t.name}</b><small>${n===1/0?t.reusable?"\uC601\uAD6C":"\uBB34\uC81C\uD55C":n+"\uAC1C"} \xB7 ${t.good}</small></span>`,s.onclick=()=>{Mc(t.id),z("baitDrawer").classList.remove("show")},i.appendChild(s)}let e=document.createElement("button");e.className="baitItem shopLink",e.innerHTML='<span class="bi">\u{1F6D2}</span><span class="bn"><b>\uC0C1\uC810\uC5D0\uC11C \uBBF8\uB07C \uC0AC\uAE30</b><small>\uB5A1\uBC25\xB7\uC625\uC218\uC218\xB7\uD06C\uB9B4\xB7\uD50C\uB77C\uC774\xB7\uC0DD\uBBF8\uB07C\xB7\uB8E8\uC5B4\u2026</small></span>',e.onclick=()=>{z("baitDrawer").classList.remove("show"),Yn("panelShop"),setTimeout(()=>{var t;return(t=z("shopBaitHead"))==null?void 0:t.scrollIntoView({block:"start"})},50)},i.appendChild(e)}z("baitBtn").addEventListener("click",i=>{i.stopPropagation();let e=z("baitDrawer");if(e.classList.contains("show")){e.classList.remove("show");return}if(!fa()){yt("\uCC0C\uB97C \uAC70\uB454 \uB4A4\uC5D0 \uBBF8\uB07C\uB97C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694",1.8,"warn");return}z("invDrawer").classList.remove("show"),Yp(),e.classList.add("show"),Ce.click()});document.addEventListener("pointerdown",i=>{let e=z("baitDrawer");e.classList.contains("show")&&!e.contains(i.target)&&i.target.id!=="baitBtn"&&!z("baitBtn").contains(i.target)&&e.classList.remove("show")});bc();var g_=["\uC785\uBB38","\uC911\uAE09","\uC0C1\uAE09","\uCD5C\uC0C1\uAE09"];function Zp(i){if(P.rod===i||!P.owned.includes(i))return;if(!fa()){yt("\uCC0C\uB97C \uAC70\uB454 \uB4A4\uC5D0 \uB09A\uC2EF\uB300\uB97C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694",1.8,"warn");return}P.rod=i,ts(),ut(),bn(!0),Hd(),Ce.click(),Ve.tick&&Ve.tick();let e=tn[i];yt(`\u{1F3A3} ${e.name} \uC7A5\uCC29${e.skill?` \xB7 ${e.skill.icon} ${e.skill.name}`:""}`,2),z("invDrawer").classList.contains("show")&&Nd(),I.panel==="panelShop"&&Ki()}function Hd(){let i=tn[P.rod];z("invRodSw").style.background=i.color,z("invRodSw").style.boxShadow=i.glow?`0 0 8px ${i.glow}`:"",z("invCount").textContent=P.owned.length>1?P.owned.length:""}function Nd(){let i=z("invList");i.innerHTML="";let e=r=>{let a=document.createElement("div");a.className="invSec",a.textContent=r,i.appendChild(a)},t=tn.filter(r=>P.owned.includes(r.id)).sort((r,a)=>a.tier-r.tier||a.power-r.power);e(`\u{1F3A3} \uB09A\uC2EF\uB300 ${t.length}/${tn.length}`);for(let r of t){let a=document.createElement("button");a.className="baitItem invRod"+(P.rod===r.id?" on":""),a.innerHTML=`<span class="invSw" style="background:${r.color};${r.glow?`box-shadow:0 0 8px ${r.glow}`:""}"></span>
      <span class="bn"><b>${r.name} <em class="tierTag t${r.tier}">${g_[r.tier]}</em></b>
      <small>\uD798 ${r.power.toFixed(1)} \xB7 \uB9B4 ${r.reel.toFixed(1)} \xB7 \uB0B4\uAD6C ${r.tolerance.toFixed(2)}</small>
      <small class="sk" style="color:${r.skill?r.skill.color:"inherit"}">${r.skill?`${r.skill.icon} ${r.skill.name} \xB7 \uC7AC\uC0AC\uC6A9 ${r.skill.cd}\uCD08`:"\uACE0\uC720 \uAE30\uC220 \uC5C6\uC74C"}</small></span>
      <span class="eqMark">${P.rod===r.id?"\uC7A5\uCC29 \uC911":"\uC7A5\uCC29"}</span>`,a.onclick=()=>Zp(r.id),i.appendChild(a)}e("\u{1FAB1} \uBBF8\uB07C");for(let r of js){if(!po(r))continue;let a=gc(r),o=document.createElement("button");o.className="baitItem"+(P.bait===r.id?" on":""),o.innerHTML=`<span class="bi">${r.icon}</span><span class="bn"><b>${r.name}</b><small>${a===1/0?r.reusable?"\uC601\uAD6C":"\uBB34\uC81C\uD55C":a+"\uAC1C"} \xB7 ${r.good}</small></span>`,o.onclick=()=>{Mc(r.id),Nd()},i.appendChild(o)}let n=document.createElement("button");n.className="baitItem shopLink";let s=tn.filter(r=>!P.owned.includes(r.id)).sort((r,a)=>r.lv-a.lv)[0];n.innerHTML=`<span class="bi">\u{1F6D2}</span><span class="bn"><b>\uC0C1\uC810\uC5D0\uC11C \uB354 \uBCF4\uAE30</b><small>${s?`\uB2E4\uC74C \uB09A\uC2EF\uB300: ${s.name} (Lv.${s.lv} \xB7 \u{1F4B0}${s.price.toLocaleString()})`:"\uBAA8\uB4E0 \uB09A\uC2EF\uB300\uB97C \uBAA8\uC558\uC5B4\uC694!"}</small></span>`,n.onclick=()=>{z("invDrawer").classList.remove("show"),Yn("panelShop"),setTimeout(()=>{var r;return(r=z("shopRodHead"))==null?void 0:r.scrollIntoView({block:"start"})},50)},i.appendChild(n)}function Fd(){let i=z("invDrawer");if(i.classList.contains("show")){i.classList.remove("show");return}if(!fa()){yt("\uCC0C\uB97C \uAC70\uB454 \uB4A4\uC5D0 \uC7A5\uBE44\uB97C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694",1.8,"warn");return}z("baitDrawer").classList.remove("show"),Nd(),i.classList.add("show"),Ce.click()}z("invBtn").addEventListener("click",i=>{i.stopPropagation(),Fd()});z("rodChip").addEventListener("click",i=>{i.stopPropagation(),Fd()});window.addEventListener("keydown",i=>{(i.key==="i"||i.key==="I")&&fa()&&!I.panel&&Fd()});document.addEventListener("pointerdown",i=>{let e=z("invDrawer");e.classList.contains("show")&&!e.contains(i.target)&&!z("invBtn").contains(i.target)&&!z("rodChip").contains(i.target)&&e.classList.remove("show")});Hd();z("btnSettings").addEventListener("click",()=>Yn("panelSettings"));z("btnMap").addEventListener("click",()=>Yn("panelMap"));function bd(){return P.devLoc?{lat:P.devLoc.lat,lon:P.devLoc.lon}:kt.pos}function fc(){return kt.here}function _c(){kt.status==="on"||kt.status==="asking"||(kt.status="asking",window.FishingNative&&window.FishingNative.startLocation?window.FishingNative.startLocation():navigator.geolocation?navigator.geolocation.watchPosition(i=>window.onNativeLocation(i.coords.latitude,i.coords.longitude,i.coords.accuracy),i=>window.onNativeLocationStatus(i.code===1?"denied":"off"),{enableHighAccuracy:!0,maximumAge:3e4,timeout:3e4}):kt.status="unavailable")}window.onNativeLocationStatus=i=>{kt.status=i,I.panel==="panelLegend"&&da()};window.onNativeLocation=(i,e,t)=>{kt.pos={lat:i,lon:e},kt.acc=t,kt.status="on",go()};function go(){let i=bd(),e=null;if(i){for(let n of Js)if(ro(i,n)<=n.r){e=n;break}}kt.here=e;let t=z("legendChip");t.classList.toggle("show",!!e),e&&(t.textContent=`\u{1F4CD} ${e.name}${P.devLoc?" \u{1F6E0}":""}`),e&&kt.announced!==e.id?(kt.announced=e.id,y_(e)):e||(kt.announced=null),I.panel==="panelLegend"&&da()}function y_(i){let e=$t.find(r=>r.id===i.fish),t=qn(i.loc),n=!!P.log[e.id],s=z("legendBanner");s.innerHTML=`<div class="lbT">\u{1F4CD} \uC804\uC124\uC758 \uB545\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694</div>
    <div class="lbN">${i.name}</div>
    <div class="lbS">\uC774\uACF3\uC5D0\uC11C\uB294 <b style="color:${kn[e.rarity].color}">${n?e.name:"\uC804\uC124\uC758 \uBB3C\uACE0\uAE30"}</b>(${kn[e.rarity].name})\uB97C \uB09A\uC744 \uC218 \uC788\uC5B4\uC694!<br>
    <small>${i.story}</small><br>${P.loc===i.loc?`<b>\uC9C0\uAE08 \uC5EC\uAE30 ${t.icon} ${t.name}\uC5D0\uC11C \uBC14\uB85C \uB178\uB824\uBCF4\uC138\uC694</b>`:`<b>\u{1F5FA}\uFE0F ${t.icon} ${t.name}(\uC73C)\uB85C \uAC00\uC11C \uB09A\uC2DC\uD558\uC138\uC694</b>`}</div>
    <button id="lbOk" class="d4btn gold">\uC88B\uC544\uC694</button>`,s.classList.add("show"),z("lbOk").onclick=()=>s.classList.remove("show"),setTimeout(()=>s.classList.remove("show"),12e3),Ve.pattern([[60,180],[80,0],[60,180],[80,0],[160,255]]),Ce.fanfare(5)}function da(){let i=bd();z("legendMap").innerHTML=J0(i,kt.here,300);let e=P.devLoc?`\u{1F6E0} \uAC1C\uBC1C\uC6A9 \uAC15\uC81C \uC704\uCE58 \uC0AC\uC6A9 \uC911 (${P.devLoc.name})`:kt.status==="on"?`\u{1F6F0}\uFE0F GPS \uC5F0\uACB0\uB428 \xB7 \uC815\uD655\uB3C4 \uC57D ${Math.round(kt.acc)}m`:kt.status==="denied"?"\u26A0 \uC704\uCE58 \uAD8C\uD55C\uC774 \uAC70\uBD80\uB410\uC5B4\uC694. \uD734\uB300\uD3F0 \uC124\uC815 > \uC571 > \uB09A\uC2DC\uC655\uACE0\uACE0 > \uAD8C\uD55C\uC5D0\uC11C \uC704\uCE58\uB97C \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694":kt.status==="off"?"\u26A0 \uD734\uB300\uD3F0\uC758 \uC704\uCE58(GPS)\uAC00 \uAEBC\uC838 \uC788\uC5B4\uC694":kt.status==="unavailable"?"\u26A0 \uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 \uC704\uCE58\uB97C \uC54C \uC218 \uC5C6\uC5B4\uC694":"\u{1F6F0}\uFE0F \uC704\uCE58\uB97C \uCC3E\uB294 \uC911\u2026";z("legendStatus").innerHTML=e+(kt.status!=="on"&&!P.devLoc?' <button id="lgRetry" class="mini">\uB2E4\uC2DC \uC2DC\uB3C4</button>':"");let t=z("lgRetry");t&&(t.onclick=()=>{kt.status="idle",_c(),da()});let n=z("legendList");n.innerHTML="";let s=bd(),r=s?[...Js].sort((o,l)=>ro(s,o)-ro(s,l)):Js;for(let o of r){let l=$t.find(y=>y.id===o.fish),c=qn(o.loc),h=i?ro(i,o):null,u=kt.here&&kt.here.id===o.id,d=!!P.log[l.id],f=document.createElement("div");f.className="lgItem"+(u?" inside":""),f.innerHTML=`<div class="lgName">${u?"\u2705 ":""}${o.name}</div>
      <div class="lgFish" style="color:${kn[l.rarity].color}">${d?l.name:"???"} \xB7 ${kn[l.rarity].name} \xB7 ${c.icon} ${c.name} \xB7 <span class="lvTag ${oa(l)?"locked":""}">${oa(l)?"\u{1F512}":"\u2714"} Lv.${Cn(l)}</span></div>
      ${P.legendCaught&&P.legendCaught[o.fish]?`<div class="lgCaught">\u{1F3C6} \uD3EC\uD68D \uC644\uB8CC \xB7 ${new Date(P.legendCaught[o.fish].t).toLocaleDateString("ko-KR")} \xB7 ${P.legendCaught[o.fish].len.toFixed(1)}cm</div>`:""}
      <div class="lgDist">${u?"<b>\uC9C0\uAE08 \uC774 \uC9C0\uC5ED \uC548\uC5D0 \uC788\uC5B4\uC694!</b>":h===null?"\uAC70\uB9AC \uC54C \uC218 \uC5C6\uC74C":`${h<10?h.toFixed(1):Math.round(h).toLocaleString()}km \xB7 ${Z0(i,o)}\uCABD (\uBC18\uACBD ${o.r}km \uC548\uC5D0\uC11C \uCD9C\uD604)`}</div>`;let g=document.createElement("button");g.className="devBtn",g.textContent="\u{1F6E0} \uC5EC\uAE30\uB85C \uAC15\uC81C \uC774\uB3D9",g.onclick=()=>{P.devLoc={lat:o.lat,lon:o.lon,name:o.name},ut(),kt.announced=null,go(),da()},f.appendChild(g),n.appendChild(f)}let a=z("devReal");a.style.display=P.devLoc?"":"none"}z("devReal").addEventListener("click",()=>{delete P.devLoc,ut(),kt.announced=null,go(),da(),_c()});z("btnLegend").addEventListener("click",()=>{_c(),Yn("panelLegend")});z("legendChip").addEventListener("click",()=>Yn("panelLegend"));z("btnAqua").addEventListener("click",()=>Qp());document.querySelectorAll(".panel .close").forEach(i=>i.addEventListener("click",cr));window.onAndroidBack=()=>z("ttModal").classList.contains("show")?(pc(),!0):I.panel?(cr(),!0):I.state==="showcase"?(xd(),!0):!1;window.onNativePause=()=>{Ce.suspend(),Ve.stop(),ut()};window.onNativeResume=()=>{P.settings.sound&&Ce.resume()};document.addEventListener("visibilitychange",()=>{document.hidden&&(ut(),Ve.stop())});var Jp="nakssiwang-thumbs-v2-"+$t.length,la=(()=>{try{return JSON.parse(localStorage.getItem(Jp))||{}}catch{return{}}})(),aa={r:null,s:null,cm:null,c:null,t:0,failed:!1};function _d(){return $t.filter(i=>!la[i.id])}function v_(i){let e=i?[i]:_d();if(!e.length||aa.failed)return!1;let t=aa;if(!t.r){t.c=document.createElement("canvas"),t.c.width=240,t.c.height=120;try{t.r=new Xr({canvas:t.c,alpha:!0,antialias:!0,preserveDrawingBuffer:!0})}catch{return t.failed=!0,!1}t.r.toneMapping=eo,t.r.setClearColor(0,0),t.s=new Ln,t.s.add(new yi(16777215,4478310,1.4));let a=new ni(16777215,2.2);a.position.set(.4,1,1),t.s.add(a),t.cm=new Ut(30,2,.1,10),t.cm.position.set(0,.05,2.1),t.cm.lookAt(0,0,0)}let n=e[0],s=Pi(n,100);s.group.scale.setScalar(1.05),s.group.rotation.y=Math.PI,s.group.rotation.x=.12,s.inner.rotation.x=s.showRotX,s.uniforms.uAmp.value=.03,t.s.add(s.group),t.r.render(t.s,t.cm),la[n.id]=t.c.toDataURL("image/webp",.85),t.s.remove(s.group),xi(s);let r=document.querySelector(`#dexGrid img[data-sp="${n.id}"]`);if(r&&(r.src=la[n.id]),!_d().length){try{localStorage.setItem(Jp,JSON.stringify(la))}catch{}t.r.dispose(),t.r.forceContextLoss(),t.r=null}return!0}var rc={};function zd(i){if(rc[i.id])return rc[i.id];try{let e=document.createElement("canvas");e.width=800,e.height=428;let t=new Xr({canvas:e,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.toneMapping=eo,t.setClearColor(0,0);let n=new Ln;n.add(new yi(16777215,4478310,1.4));let s=new ni(16777215,2.2);s.position.set(.4,1,1),n.add(s);let r=Pi(i,100);r.group.rotation.y=Math.PI,r.group.rotation.x=.12,r.inner.rotation.x=r.showRotX,r.uniforms.uAmp.value=.03,n.add(r.group),r.group.updateMatrixWorld(!0);let a=new Rn().setFromObject(r.group),o=a.getCenter(new _),l=a.getSize(new _),c=new Ut(30,e.width/e.height,.01,50),h=Math.tan(Pl.degToRad(15)),u=Math.max(l.x/(2*h*c.aspect),l.y/(2*h))/.9+l.z/2;c.position.set(o.x,o.y+u*.03,o.z+u),c.lookAt(o),t.render(n,c),rc[i.id]=e.toDataURL("image/webp",.9),n.remove(r.group),xi(r),t.dispose(),t.forceContextLoss()}catch{return la[i.id]||""}return rc[i.id]}function x_(i){if(aa.failed||!_d().length)return;aa.t-=i;let e=["fight","bite","charging","casting","landing","legendLanding"].includes(I.state)||I.panel==="panelAqua";aa.t>0||e||(v_(),aa.t=I.panel==="panelDex"?0:.35)}var M_="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><path d="M40 60 Q90 22 150 50 L190 30 L182 60 L190 90 L150 70 Q90 98 40 60Z" fill="rgba(255,255,255,.18)"/></svg>');function b_(){let i=z("dexGrid");i.innerHTML="";let e=$t.filter(t=>P.log[t.id]).length;z("dexCount").textContent=`${e} / ${$t.length}`;for(let t of ta){let n=$t.filter(a=>a.locs[0]===t.id||a.locs.includes(t.id)&&!ta.some(o=>o.id===a.locs[0])),s=$t.filter(a=>a.locs.includes(t.id)),r=document.createElement("div");r.className="dexHead",r.innerHTML=`${t.icon} ${t.name} <small>${s.filter(a=>P.log[a.id]).length} / ${s.length}</small>`,i.appendChild(r);for(let a of n){let o=P.log[a.id],l=kn[a.rarity],c=document.createElement("div");c.className="dexItem"+(o?"":" unknown"),c.style.setProperty("--rc",l.color),c.innerHTML=`<img data-sp="${a.id}" src="${la[a.id]||M_}" alt="">
        <div class="dn" style="${o?`color:${l.color}`:""}">${o?a.name:"???"}</div>
        <div class="ds" style="color:${l.color}">${l.name}</div>
        <div class="dl">${o?`\uCD5C\uB300 ${o.maxLen.toFixed(1)}cm \xB7 ${o.n}\uB9C8\uB9AC`:"\uBBF8\uBC1C\uACAC"}</div>
        ${Cn(a)>1?`<div class="lvReq ${oa(a)?"locked":""}">${oa(a)?"\u{1F512}":"\u2714"} Lv.${Cn(a)}</div>`:""}`,c.addEventListener("click",()=>{let h=a.hours.map(([d,f])=>`${d}~${f}\uC2DC`).join(", "),u=a.locs.map(d=>qn(d).name).join(", ");if(o&&o.best)Kp(Gl(o.best,a,{img:zd(a),badge:"\u{1F3C6} \uCD5C\uACE0 \uAE30\uB85D",footer:`<div class="d4note">\uD65C\uB3D9 \uC2DC\uAC04 ${h} \xB7 ${yd[a.zone]} \xB7 \uCD1D ${o.n}\uB9C8\uB9AC${er(a)?` \xB7 \uC88B\uC544\uD558\uB294 \uBBF8\uB07C ${er(a).icon} ${er(a).name}`:""}</div>`}));else if(o)z("dexDetail").innerHTML=`<b style="color:${l.color}">${a.name}</b> \xB7 ${a.desc}<br><small>${u} \xB7 ${h} \xB7 \uCD5C\uB300 ${o.maxLen.toFixed(1)}cm</small>`;else{let d=Js.find(f=>f.fish===a.id);z("dexDetail").innerHTML=`<b>???</b> \xB7 <span style="color:${l.color}">${l.name}</span><br><small>\uD78C\uD2B8: ${u}\uC758 ${yd[a.zone]}, ${h}\uC5D0 \uD65C\uBC1C\uD558\uB2E4\uACE0 \uD55C\uB2E4.${a.minRod>0?` (${["","\uC911\uAE09","\uC0C1\uAE09","\uCD5C\uC0C1\uAE09"][a.minRod]} \uC774\uC0C1 \uB09A\uC2EF\uB300 \uAD8C\uC7A5)`:""}${er(a)?` \xB7 ${er(a).icon} ${er(a).name}\uC744(\uB97C) \uC88B\uC544\uD55C\uB2E4\uACE0 \uD55C\uB2E4.`:""}${d?`<br>\u{1F4CD} \uC2E4\uC81C <b>${d.name}</b> \uADFC\uCC98\uC5D0 \uAC00\uC57C\uB9CC \uB098\uD0C0\uB09C\uB2E4. (\u{1F9ED} \uC804\uC124 \uC9C0\uB3C4)`:""}${oa(a)?`<br>\u{1F512} <b>Lv.${Cn(a)}</b> \uC774\uC0C1\uC774 \uB418\uC5B4\uC57C \uC785\uC9C8\uD55C\uB2E4. (\uC9C0\uAE08 Lv.${P.char.level})`:""}</small>`}}),i.appendChild(c)}}z("dexDetail").innerHTML=`<small>\uCD1D ${P.total}\uB9C8\uB9AC\uB97C \uB09A\uC558\uC5B4\uC694. \uC7A1\uC740 \uBB3C\uACE0\uAE30\uB97C \uB204\uB974\uBA74 \uCD5C\uACE0 \uAE30\uB85D \uC815\uBCF4\uB97C \uBCFC \uC218 \uC788\uC5B4\uC694.</small>`}function Kp(i,e){let t=z("ttModal");t.innerHTML=`<div class="ttWrap">${i}${e||""}</div>`,t.classList.add("show"),t.onclick=n=>{n.target===t&&pc()}}function pc(){z("ttModal").classList.remove("show")}function __(){let i=z("mapList");i.innerHTML="",z("mapCoins").textContent=P.coins.toLocaleString();for(let e of ta){let t=$t.filter(c=>c.locs.includes(e.id)),n=t.filter(c=>P.log[c.id]).length,s=P.unlocked.includes(e.id),r=P.loc===e.id,a=document.createElement("div");a.className="mapItem"+(r?" here":"")+(s?"":" locked"),a.style.background=e.card;let o=t.reduce((c,h)=>h.rarity>c.rarity?h:c,t[0]);a.innerHTML=`<div class="mi">${e.icon}</div>
      <div class="mt"><b>${e.name}</b>${r?' <span class="tag">\uD604\uC7AC \uC704\uCE58</span>':""}<br><small>${e.desc}</small>
      <div class="mf">\u{1F41F} ${n} / ${t.length}\uC885 \xB7 \uB300\uD45C \uC5B4\uC885: <span style="color:${kn[o.rarity].color}">${P.log[o.id]?o.name:"???"}</span></div></div>`;let l=document.createElement("button");r?(l.textContent="\uB09A\uC2DC \uC911",l.disabled=!0):s?(l.textContent="\uC774\uB3D9",l.onclick=()=>Ed(e.id)):(l.textContent=`\u{1F513} ${e.price.toLocaleString()}`,l.disabled=P.coins<e.price,l.onclick=()=>{P.coins<e.price||(P.coins-=e.price,P.unlocked.push(e.id),ut(),Ce.coin(),Ed(e.id))}),a.appendChild(l),i.appendChild(a)}}var w_=(i={})=>[i.zoneShift>0?"\u{1F30A} \uAE4A\uC740 \uBB3C \uC5B4\uC885 \u2191":i.zoneShift<0?"\u{1F33F} \uC595\uC740 \uBB3C \uC5B4\uC885 \u2191":"",i.rare?`\u2728 \uD76C\uADC0 \uC5B4\uC885 \xD7${i.rare}`:"",i.size?"\u{1F4CF} \uB300\uBB3C \uD655\uB960 \u2191":""].filter(Boolean).join(" \xB7 ")||"\uAE30\uBCF8 \uD3EC\uC778\uD2B8";function E_(i){return!i.price||P.spotsOwned.includes(P.loc+":"+i.id)}function S_(){let i=qn(P.loc);z("spotTitle").textContent=`${i.icon} ${i.name}`,z("spotCoins").textContent=P.coins.toLocaleString();let e=z("spotList");e.innerHTML="";for(let t of ct.spots){let n=t.def,s=je.def.id===n.id,r=E_(n),a=document.createElement("div");a.className="mapItem spotItem"+(s?" here":"")+(r?"":" locked"),a.style.background=i.card,a.innerHTML=`<div class="mi">${n.icon}</div>
      <div class="mt"><b>${n.name}</b>${s?' <span class="tag">\uC5EC\uAE30\uC11C \uB09A\uC2DC \uC911</span>':""}<br><small>${n.desc||""}</small>
      <div class="mf">${w_(n.bonus)}</div></div>`;let o=document.createElement("button");s?(o.textContent="\uD604\uC7AC",o.disabled=!0):r?(o.textContent="\uC774\uB3D9",o.onclick=()=>wd(n.id)):(o.textContent=`${n.kind==="boat"?"\u{1F6A3} \uB300\uC5EC":"\u{1F513}"} ${n.price.toLocaleString()}`,o.disabled=P.coins<n.price,o.onclick=()=>{P.coins<n.price||(P.coins-=n.price,P.spotsOwned.push(P.loc+":"+n.id),Ce.coin(),wd(n.id))}),a.appendChild(o),e.appendChild(a)}}function wd(i){if(!["ready","walk","title","waiting"].includes(I.state)){yt("\uC9C0\uAE08\uC740 \uC774\uB3D9\uD560 \uC218 \uC5C6\uC5B4\uC694",1.4,"bad");return}cr();let e=ct.spotById(i),t=z("fade");z("fadeText").textContent=`${e.def.icon} ${e.def.name}${e.def.kind==="boat"?"(\uC73C)\uB85C \uB178 \uC800\uC5B4 \uAC00\uB294 \uC911\u2026":"(\uC73C)\uB85C \uC774\uB3D9 \uC911\u2026"}`,t.classList.add("show"),setTimeout(()=>{I.fish&&(Dd(I.fish),I.fish=null),Ad(i);for(let n of or)on.remove(n.group),xi(n);or.length=0;for(let n=0;n<7;n++)vc();Yt("ready"),ut(),bn(!0),setTimeout(()=>{t.classList.remove("show"),yt(`${e.def.icon} ${e.def.name}`,2)},250)},650)}z("btnSpot").addEventListener("click",()=>Yn("panelSpot"));z("locChip").addEventListener("click",()=>Yn("panelSpot"));function Ed(i){if(!["ready","walk","title","waiting"].includes(I.state)){yt("\uC9C0\uAE08\uC740 \uC774\uB3D9\uD560 \uC218 \uC5C6\uC5B4\uC694",1.4,"bad");return}cr();let e=z("fade"),t=qn(i);z("fadeText").textContent=`${t.icon} ${t.name}`,e.classList.add("show"),setTimeout(()=>{let n=ct.hour;ct.dispose(),P.loc=i,ct=new so(on,t,Pn,ar),ct.setHour(n),Ad(P.spot[i]||"pier"),window.__debug.world=ct;for(let s of or)on.remove(s.group),xi(s);or.length=0;for(let s=0;s<7;s++)vc();I.fish&&(Dd(I.fish),I.fish=null),Yt("ready"),ut(),bn(!0),setTimeout(()=>{e.classList.remove("show"),yt(`\u{1F4CD} ${t.name}`,2)},250)},650)}var gt=new Yl(ar),oi=null;function Qp(){cr(),I.panel="panelAqua",z("panelAqua").classList.add("show"),document.body.classList.add("aquaOpen"),gt.setFish(P.tank.map(i=>({sp:$t.find(e=>e.id===i.id),len:i.len}))),gt.setDecor(P.decorOn),gt.resize(window.innerWidth,window.innerHeight),jp(),wc(),hr(),Ce.plop(.6),gt.warmed||(z("aquaLoading").classList.add("show"),Sd=2)}var Sd=0,Ss={state:"idle",key:""};function mo(){if(Ss.state==="busy"||I.panel==="panelAqua")return;gt.setFish(P.tank.map(e=>({sp:$t.find(t=>t.id===e.id),len:e.len}))),gt.setDecor(P.decorOn);let i=gt.fishKey+"#"+gt.decorKey;Ss.key===i&&Ss.state==="done"||(Ss.state="busy",gt.resize(window.innerWidth,window.innerHeight),gt.precompile(Pn).then(()=>{Ss.state="draw",Ss.key=i}))}function wc(){let i=z("decorList");i.innerHTML="";let e=rd.filter(n=>P.decorOwned.includes(n.id));if(!e.length){i.innerHTML='<div class="decorEmpty">\u{1F6D2} \uC0C1\uC810\uC758 <b>\uC5B4\uD56D \uAFB8\uBBF8\uAE30</b>\uC5D0\uC11C \uC6A9\uD488\uC744 \uC0AC\uBA74 \uC5EC\uAE30\uC11C \uBC30\uCE58\uD560 \uC218 \uC788\uC5B4\uC694</div>';return}let t=document.createElement("div");t.className="decorEmpty",t.innerHTML=`<b>\uC5B4\uD56D ${P.tankIdx+1}</b> \uAFB8\uBBF8\uAE30 \xB7 \uC5B4\uD56D\uB9C8\uB2E4 \uB530\uB85C \uBC30\uCE58\uB3FC\uC694`,i.appendChild(t);for(let n of e){let s=P.decorOn.includes(n.id),r=document.createElement("button");r.className="decorChip"+(s?" on":""),r.innerHTML=`<span>${n.icon}</span>${n.name}`,r.onclick=()=>{P.decorOn=s?P.decorOn.filter(a=>a!==n.id):[...P.decorOn,n.id],gt.setDecor(P.decorOn),ut(),wc(),Ce.plop(.5),Ve.tick()},i.appendChild(r)}}z("btnDecor").addEventListener("click",()=>{z("decorDrawer").classList.toggle("show"),wc()});function jp(){z("aquaCount").textContent="";let i=z("aquaTabs");if(i.innerHTML="",P.tanks.forEach((t,n)=>{let s=document.createElement("button");s.className="aquaTab"+(n===P.tankIdx?" on":"")+(t.length>=es?" full":""),s.innerHTML=`\uC5B4\uD56D ${n+1} <small>${t.length}/${es}</small>`,s.onclick=()=>{n!==P.tankIdx&&(P.tankIdx=n,ut(),Ce.plop(.5),mc())},i.appendChild(s)}),P.tanks.length<Qi.length){let t=document.createElement("button");t.className="aquaTab add",t.innerHTML=`\uFF0B \uC5B4\uD56D \uCD94\uAC00 <small>\u{1F4B0} ${Qi[P.tanks.length].toLocaleString()}</small>`,t.onclick=()=>Bd(),i.appendChild(t)}let e=z("aquaList");e.innerHTML=P.tank.length?"":'<div class="aquaEmpty">\uC544\uC9C1 \uC5B4\uD56D\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC694. \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC73C\uBA74 "\uC5B4\uD56D\uC5D0 \uB123\uAE30"\uB97C \uB20C\uB7EC\uBCF4\uC138\uC694!</div>',P.tank.forEach((t,n)=>{let s=$t.find(a=>a.id===t.id),r=document.createElement("button");r.className="aquaChip",r.style.setProperty("--rc",kn[s.rarity].color),r.innerHTML=`${t.ancient?"\u269C ":""}${s.name} <small>${t.len.toFixed(0)}cm</small>`,r.onclick=()=>em(n),e.appendChild(r)})}function em(i){let e=P.tank[i];if(!e)return;let t=$t.find(s=>s.id===e.id),n=Vl(e,t);Kp(Gl(e,t,{img:zd(t)}),`<div class="d4btns">
    <button class="d4btn gold" id="tankSell">\uD310\uB9E4 <b>+${n.value.toLocaleString()}</b></button>
    <button class="d4btn" id="tankRelease">\u{1F30A} \uBC29\uC0DD\uD558\uAE30</button></div>`),z("tankSell").onclick=()=>{P.tank.splice(i,1),P.coins+=n.value,ut(),Ce.coin(),pc(),mc(),bn(!0)},z("tankRelease").onclick=()=>{P.tank.splice(i,1),ut(),Ce.splash(.5),pc(),mc(),yt(`${t.name}\uC744(\uB97C) \uB193\uC544\uC8FC\uC5C8\uC5B4\uC694`,1.6)}}function Bd(){let i=P.tanks.length;if(i>=Qi.length)return;let e=Qi[i];if(P.coins<e){yt(`\uCF54\uC778\uC774 \uBD80\uC871\uD574\uC694 (\u{1F4B0} ${e.toLocaleString()} \uD544\uC694)`,1.8,"bad");return}P.coins-=e,P.tanks.push([]),P.tankDecor.push([]),I.panel==="panelAqua"&&(P.tankIdx=i),ut(),Ce.coin(),Ve.catch(),bn(!0),yt(`\u{1F420} \uC5B4\uD56D ${i+1}\uC744(\uB97C) \uC0C0\uC5B4\uC694! \uBB3C\uACE0\uAE30 ${es}\uB9C8\uB9AC\uB97C \uB354 \uD0A4\uC6B8 \uC218 \uC788\uC5B4\uC694`,2.2,"good"),I.panel==="panelAqua"&&mc(),I.panel==="panelShop"&&Ki()}function mc(){gt.setFish(P.tank.map(i=>({sp:$t.find(e=>e.id===i.id),len:i.len}))),gt.setDecor(P.decorOn),jp(),wc()}var lr=z("aquaView"),ri=new Map,nr=null,Ec=(i,e)=>[i/window.innerWidth*2-1,-(e/window.innerHeight)*2+1];function tm(){let[i,e]=[...ri.values()];return{d:Math.hypot(i.x-e.x,i.y-e.y),cx:(i.x+e.x)/2,cy:(i.y+e.y)/2}}function hr(){z("aquaZoomVal").textContent="\xD7"+gt.zoomLevel.toFixed(1)}lr.addEventListener("pointerdown",i=>{lr.setPointerCapture(i.pointerId),ri.set(i.pointerId,{x:i.clientX,y:i.clientY}),ri.size===2?(nr=tm(),oi=null):ri.size===1&&(oi={x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY,t:performance.now()})});lr.addEventListener("pointermove",i=>{let e=ri.get(i.pointerId);if(e){if(e.x=i.clientX,e.y=i.clientY,nr&&ri.size>=2){let t=tm(),[n,s]=Ec(t.cx,t.cy);gt.zoom(nr.d/Math.max(20,t.d)-1,n,s),gt.pan(t.cx-nr.cx,t.cy-nr.cy,window.innerHeight),nr=t,hr();return}oi&&(gt.rotate((i.clientX-oi.x)/Math.sqrt(gt.zoomLevel),(i.clientY-oi.y)/Math.sqrt(gt.zoomLevel)),oi.x=i.clientX,oi.y=i.clientY)}});var nm=i=>{if(oi&&ri.size===1&&Math.hypot(i.clientX-oi.sx,i.clientY-oi.sy)<8){let e=gt.pick(...Ec(i.clientX,i.clientY));e>=0&&em(e)}if(ri.delete(i.pointerId),ri.size<2&&(nr=null),ri.size===0)oi=null;else if(ri.size===1){let e=[...ri.values()][0];oi={x:e.x,y:e.y,sx:-999,sy:-999}}};lr.addEventListener("pointerup",nm);lr.addEventListener("pointercancel",nm);lr.addEventListener("wheel",i=>{gt.zoom(i.deltaY*.001,...Ec(i.clientX,i.clientY)),hr(),i.preventDefault()},{passive:!1});lr.addEventListener("dblclick",i=>{gt.zoomLevel>2.2?gt.resetView():gt.zoom(-.5,...Ec(i.clientX,i.clientY)),hr()});z("aquaZoomIn").addEventListener("click",()=>{gt.zoom(-.25),hr()});z("aquaZoomOut").addEventListener("click",()=>{gt.zoom(.3),hr()});z("aquaZoomReset").addEventListener("click",()=>{gt.resetView(),hr()});function Ki(){let i=z("shopList");i.innerHTML="",z("shopCoins").textContent=P.coins.toLocaleString();let e=document.createElement("h3");e.className="shopHead",e.id="shopRodHead",e.textContent=`\u{1F3A3} \uB09A\uC2EF\uB300 (${tn.length}\uC885)`,i.appendChild(e);for(let r of[...tn].sort((a,o)=>a.lv-o.lv||a.price-o.price)){let a=P.owned.includes(r.id),o=P.char.level>=(r.lv||1),l=P.rod===r.id,c=document.createElement("div");c.className="shopItem"+(l?" equipped":""),c.innerHTML=`<div class="rodSwatch" style="background:${r.color};${r.glow?`box-shadow:0 0 10px ${r.glow}`:""}"></div>
      <div class="si"><b>${r.name}</b> <small class="tag ${o?"":"lvLock"}">${o?"":"\u{1F512} "}Lv.${r.lv||1}</small> <small class="tag tierTag">${["\uC785\uBB38","\uC911\uAE09","\uC0C1\uAE09","\uCD5C\uC0C1\uAE09"][r.tier]}</small><br><small>${r.desc}</small><br>
      <small>\uD798 ${"\u25A0".repeat(Math.round(r.power*1.4))} \xB7 \uB9B4 \uC18D\uB3C4 ${r.reel.toFixed(1)} \xB7 \uB0B4\uAD6C ${"\u25A0".repeat(Math.round(r.tolerance*5))}</small>
      ${r.skill?`<br><small class="rodSkill" style="--sc:${r.skill.color}">${r.skill.icon} \uACE0\uC720 \uAE30\uC220 <b>${r.skill.name}</b> \u2014 ${r.skill.desc} (\uC7AC\uC0AC\uC6A9 ${r.skill.cd}\uCD08)</small>`:'<br><small style="opacity:.6">\uACE0\uC720 \uAE30\uC220 \uC5C6\uC74C</small>'}</div>`;let h=document.createElement("button");l?(h.textContent="\uC7A5\uCC29 \uC911",h.disabled=!0):a?(h.textContent="\uC7A5\uCC29",h.onclick=()=>Zp(r.id)):(h.textContent=o?`\u{1F4B0} ${r.price.toLocaleString()}`:`\u{1F512} Lv.${r.lv} \uD544\uC694`,h.disabled=!o||P.coins<r.price,h.onclick=()=>{P.coins<r.price||!o||(P.coins-=r.price,P.owned.push(r.id),P.rod=r.id,ts(),ut(),Ki(),bn(!0),Hd(),Ce.coin(),Ve.catch(),yt(`\u{1F392} ${r.name}\uC744(\uB97C) \uC778\uBCA4\uD1A0\uB9AC\uC5D0 \uB123\uC5C8\uC5B4\uC694 \xB7 \u{1F392} \uBC84\uD2BC\uC73C\uB85C \uC5B8\uC81C\uB4E0 \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694`,2.6))}),c.appendChild(h),i.appendChild(c)}let t=document.createElement("h3");t.className="shopHead",t.id="shopBaitHead",t.textContent="\u{1FAB1} \uBBF8\uB07C",i.appendChild(t);for(let r of js){let a=P.bait===r.id,o=gc(r),l=document.createElement("div");l.className="shopItem decorItem"+(a?" equipped":""),l.innerHTML=`<div class="decorIcon">${r.icon}</div>
      <div class="si"><b>${r.name}</b> <small class="tag">${r.id==="worm"?"\uBB34\uC81C\uD55C":r.reusable?po(r)?"\uBCF4\uC720":"\uC601\uAD6C":`\uBCF4\uC720 ${o}\uAC1C`}</small><br><small>${r.desc}</small><br><small class="good">\uC798 \uBB34\uB294 \uC5B4\uC885: ${r.good}</small></div>`;let c=document.createElement("div");if(c.className="btnCol",r.price&&!(r.reusable&&po(r))){let h=document.createElement("button");h.textContent=`\u{1F4B0} ${r.price.toLocaleString()}${r.reusable?"":` \xB7 ${r.pack}\uAC1C`}`,h.disabled=P.coins<r.price,h.onclick=()=>{P.coins<r.price||(P.coins-=r.price,P.baits[r.id]=(P.baits[r.id]||0)+(r.reusable?1:r.pack),fa()&&(P.bait=r.id),ut(),Ki(),bn(!0),bc(),Ce.coin(),Ve.catch(),yt(`${r.icon} ${r.name}${r.reusable?"":` ${r.pack}\uAC1C`}\uB97C \uC0C0\uC5B4\uC694${P.bait===r.id?" \xB7 \uBC14\uB85C \uB07C\uC6E0\uC5B4\uC694":""}`,2,"good"))},c.appendChild(h)}if(po(r)){let h=document.createElement("button");h.textContent=a?"\uC0AC\uC6A9 \uC911":"\uB07C\uC6B0\uAE30",h.disabled=a,h.onclick=()=>Mc(r.id),c.appendChild(h)}l.appendChild(c),i.appendChild(l)}let n=document.createElement("h3");n.className="shopHead",n.textContent="\u{1F420} \uC5B4\uD56D",i.appendChild(n);{let r=P.tanks.length,a=r>=Qi.length,o=document.createElement("div");o.className="shopItem decorItem",o.innerHTML=`<div class="decorIcon">\u{1F420}</div>
      <div class="si"><b>\uC5B4\uD56D \uCD94\uAC00</b> <small class="tag">\uBCF4\uC720 ${r}\uAC1C</small><br><small>\uC5B4\uD56D \uD558\uB098\uC5D0 \uBB3C\uACE0\uAE30 ${es}\uB9C8\uB9AC\uAE4C\uC9C0 \uB123\uC744 \uC218 \uC788\uC5B4\uC694. \uC5B4\uD56D \uD654\uBA74 \uC704\uCABD \uD0ED\uC73C\uB85C \uBC14\uAFD4 \uBCFC \uC218 \uC788\uC5B4\uC694. (\uCD5C\uB300 ${Qi.length}\uAC1C)</small></div>`;let l=document.createElement("button");l.textContent=a?"\uCD5C\uB300 \uBCF4\uC720":`\u{1F4B0} ${Qi[r].toLocaleString()}`,l.disabled=a||P.coins<Qi[r],l.onclick=()=>Bd(),o.appendChild(l),i.appendChild(o)}let s=document.createElement("h3");if(s.className="shopHead",s.textContent="\u{1F3A8} \uC5B4\uD56D \uAFB8\uBBF8\uAE30",i.appendChild(s),P.tanks.length>1){let r=document.createElement("div");r.className="tankPick",r.innerHTML="<span>\uAFB8\uBC00 \uC5B4\uD56D:</span>",P.tanks.forEach((a,o)=>{let l=document.createElement("button");l.className="aquaTab"+(o===P.tankIdx?" on":""),l.innerHTML=`\uC5B4\uD56D ${o+1} <small>${P.tankDecor[o].length}\uAC1C \uBC30\uCE58</small>`,l.onclick=()=>{P.tankIdx=o,ut(),Ce.click(),Ki(),setTimeout(mo,300)},r.appendChild(l)}),i.appendChild(r)}for(let r of rd){let a=P.decorOwned.includes(r.id),o=document.createElement("div");o.className="shopItem decorItem"+(a?" equipped":""),o.innerHTML=`<div class="decorIcon">${r.icon}</div>
      <div class="si"><b>${r.name}</b>${r.theme?' <small class="tag">\uD14C\uB9C8</small>':""}<br><small>${r.desc}</small></div>`;let l=document.createElement("button");if(a){let c=P.decorOn.includes(r.id),h=P.tanks.length>1?` ${P.tankIdx+1}`:"";l.textContent=c?`\uC5B4\uD56D${h}\uC5D0 \uBC30\uCE58\uB428`:`\uC5B4\uD56D${h}\uC5D0 \uB193\uAE30`,l.onclick=()=>{P.decorOn=c?P.decorOn.filter(u=>u!==r.id):[...P.decorOn,r.id],ut(),Ki(),Ce.click(),setTimeout(mo,300)}}else l.textContent=`\u{1F4B0} ${r.price.toLocaleString()}`,l.disabled=P.coins<r.price,l.onclick=()=>{P.coins<r.price||(P.coins-=r.price,P.decorOwned.push(r.id),P.decorOn.push(r.id),ut(),Ki(),bn(!0),Ce.coin(),Ve.catch(),yt(`${r.icon} ${r.name}\uC744(\uB97C) \uC5B4\uD56D${P.tanks.length>1?" "+(P.tankIdx+1):""}\uC5D0 \uB193\uC558\uC5B4\uC694 \xB7 \u{1F420} \uC5B4\uD56D\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694`,2.2,"good"),setTimeout(mo,300))};o.appendChild(l),i.appendChild(o)}}function im(){let i=P.settings;z("setVib").checked=i.vib,z("setVibStr").value=i.vibStrength,z("setSound").checked=i.sound,z("setSensors").checked=i.sensors,z("setSens").value=i.sens,z("setQuality").value=ar;let e=xc();z("sensorStatus").textContent=e?`\u2705 \uBAA8\uC158 \uC13C\uC11C \uAC10\uC9C0\uB428 (${Gt.mode==="native"?"\uC548\uB4DC\uB85C\uC774\uB4DC \uB124\uC774\uD2F0\uBE0C":"\uBE0C\uB77C\uC6B0\uC800"})`:"\u26A0 \uBAA8\uC158 \uC13C\uC11C\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC5B4 \uD130\uCE58 \uC870\uC791\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4"}z("setVib").addEventListener("change",i=>{P.settings.vib=i.target.checked,ts(),ut(),i.target.checked&&Ve.bite()});z("setVibStr").addEventListener("input",i=>{P.settings.vibStrength=+i.target.value,ts()});z("setVibStr").addEventListener("change",()=>{ut(),Ve.buzz(120,255)});z("setSound").addEventListener("change",i=>{P.settings.sound=i.target.checked,ts(),ut()});z("setSensors").addEventListener("change",i=>{P.settings.sensors=i.target.checked,ts(),ut(),im()});z("setSens").addEventListener("input",i=>{P.settings.sens=+i.target.value,ts(),ut()});z("setQuality").addEventListener("change",i=>{P.settings.quality=i.target.value,ut(),location.reload()});z("btnCalib").addEventListener("click",()=>{Gt.calibrate(),yt("\uD604\uC7AC \uC790\uC138\uB97C \uAE30\uC900\uC73C\uB85C \uBCF4\uC815\uD588\uC5B4\uC694",1.6,"good"),Ve.tick()});z("btnRest").addEventListener("click",()=>{ct.setHour(ct.hour+3),ut(),bn(!0),yt(`3\uC2DC\uAC04 \uD734\uC2DD\u2026 ${Fp(ct.hour)}\uC774 \uB418\uC5C8\uC5B4\uC694`,2),cr()});z("btnTestVib").addEventListener("click",()=>Ve.bite());z("btnReset").addEventListener("click",()=>{confirm("\uBAA8\uB4E0 \uAE30\uB85D\uACFC \uCF54\uC778\uC744 \uCD08\uAE30\uD654\uD560\uAE4C\uC694?")&&(localStorage.removeItem(Td),location.reload())});var wp=performance.now(),dd=0;function sm(i){var r;requestAnimationFrame(sm);let e=Math.min(.05,(i-wp)/1e3);wp=i,I.timeScale=(r=I.timeScale)!=null?r:1;let t=e*I.timeScale;Gt.update(t);let n=I.panel!==null,s=I.state==="title"||n?0:t/Vb;ct.update(t,s),n||l_(I.state==="legendLanding"?e:t),Kb(e,ct.time),Qb(t),jb(t),u_(t),x_(t),an.update(t,ct),Ts.update(t,bt.position),lc>0&&(lc-=t,lc<=0&&(z("toast").className="")),bn(!1),dd+=t,dd>20&&(dd=0,ut()),I.panel==="panelAqua"?(gt.update(t),Sd>0?Sd--:(gt.render(Pn),z("aquaLoading").classList.remove("show"))):(Ss.state==="draw"&&!["fight","bite","charging","casting"].includes(I.state)&&(gt.render(Pn),Ss.state="done"),ct.prerender(Pn,bt,a=>Ld.setReflect(a)),Pn.render(on,bt),["ready","walk","waiting"].includes(I.state)&&!document.body.classList.contains("cine")&&Jb.render(Pn,z("baitView").getBoundingClientRect(),t,P.bait)),T_(t)}var ac=0,fd=0,pd=0;function T_(i){if(I.panel!==null||document.hidden||(ac+=i,fd++,ac<4))return;let e=fd/ac;ac=0,fd=0,pd=e<26?pd+1:0,pd>=2&&["title","ready","walk","waiting"].includes(I.state)&&ar!=="low"&&!P.settings.qualityLocked&&!window.__debug.noAutoQuality&&(P.settings.quality=ar==="high"?"medium":"low",P.settings.qualityLocked=!0,ut(),location.reload())}Yt("title");bn(!0);setTimeout(mo,2500);P.devLoc&&setTimeout(go,1500);requestAnimationFrame(sm);var hc=null;window.__debug={curBait:ji,useBait:$p,setBait:Mc,setState:i=>Yt(i),look:at,moveSpot:i=>wd(i),get spot(){return je},walk:mt,startWalk:Pd,stopWalk:Id,walkGround:rr,teleport:(i,e)=>{Ne.x=i,Ne.z=e},avatar:Ld,renderer:Pn,scene:on,camera:bt,colliders:()=>[...ct.colGrid.values()].flat(),G:I,input:Gt,world:ct,save:P,cast:(i=.6)=>Ud(i),swing:(i=8)=>Gt.swingQueue.push(i),reel:i=>{I.reelHeld=i},bite:()=>{I.state==="waiting"&&(I.waitT=0)},setHour:i=>ct.setHour(i),start:()=>z("startBtn").click(),catchNow:(i,e)=>{let t=$t.find(n=>n.id===i);I.fish&&(on.remove(I.fish.group),xi(I.fish)),I.fish=Pi(t,e||(t.len[0]+t.len[1])/2),I.fish.group.position.set(0,-.4,-12),on.add(I.fish.group),Hp()},travel:i=>{P.unlocked.includes(i)||P.unlocked.push(i),Ed(i)},aqua:()=>Qp(),legend:()=>Yn("panelLegend"),checkLegend:go,geo:kt,pickSpecies:()=>kp(),aquarium:gt,forceSpecies:i=>{hc=$t.find(t=>t.id===i)}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
