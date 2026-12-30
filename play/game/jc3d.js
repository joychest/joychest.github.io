var JC3D=(()=>{var Jo=Object.defineProperty;var Fu=Object.getOwnPropertyDescriptor;var Uu=Object.getOwnPropertyNames;var Nu=Object.prototype.hasOwnProperty;var wl=(i,t)=>{for(var e in t)Jo(i,e,{get:t[e],enumerable:!0})},Bu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Uu(t))!Nu.call(i,s)&&s!==e&&Jo(i,s,{get:()=>t[s],enumerable:!(n=Fu(t,s))||n.enumerable});return i};var Ou=i=>Bu(Jo({},"__esModule",{value:!0}),i);var Ux={};wl(Ux,{coco:()=>Iu,make:()=>Fx,supported:()=>lu,views:()=>Sl});var jc="170";var zu=0,Tl=1,ku=2;var Oo=1,Qc=2,ii=3,Ii=0,mn=1,Dn=2,Ti=0,Ai=1,Pi=2,Al=3,Rl=4,Hu=5,Yi=100,Vu=101,Gu=102,Wu=103,Xu=104,Yu=200,qu=201,Zu=202,Ju=203,Da=204,La=205,$u=206,Ku=207,ju=208,Qu=209,tf=210,ef=211,nf=212,sf=213,rf=214,Fa=0,Ua=1,Na=2,Ts=3,Ba=4,Oa=5,za=6,ka=7,Bh=0,of=1,af=2,Ri=0,tl=1,cf=2,lf=3,el=4,nl=5,hf=6,uf=7;var Oh=300,As=301,Rs=302,Ha=303,Va=304,zo=306,Di=1e3,Zi=1001,Ga=1002,Tn=1003,ff=1004;var Rr=1005;var Yn=1006,$o=1007;var Ji=1008;var ai=1009,zh=1010,kh=1011,ar=1012,il=1013,$i=1014,qn=1015,br=1016,sl=1017,rl=1018,Cs=1020,Hh=35902,Vh=1021,Gh=1022,kn=1023,Wh=1024,Xh=1025,bs=1026,Is=1027,ol=1028,al=1029,Yh=1030,cl=1031;var ll=1033,io=33776,so=33777,ro=33778,oo=33779,Wa=35840,Xa=35841,Ya=35842,qa=35843,Za=36196,Ja=37492,$a=37496,Ka=37808,ja=37809,Qa=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,cc=37819,lc=37820,hc=37821,ao=36492,uc=36494,fc=36495,qh=36283,dc=36284,pc=36285,mc=36286;var co=2300,gc=2301,Ko=2302,Cl=2400,Il=2401,Pl=2402;var df=3200,pf=3201;var Zh=0,mf=1,Si="",en="srgb",zs="srgb-linear",ko="linear",Ue="srgb";var ns=7680;var Dl=519,gf=512,xf=513,_f=514,Jh=515,yf=516,vf=517,Mf=518,Ef=519,xc=35044;var Ll="300 es",si=2e3,lo=2001,Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,_c=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function bf(i,t){return(i%t+t)%t}function Qo(i,t,e){return(1-e)*i+e*t}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],E=s[1],v=s[4],y=s[7],z=s[2],T=s[5],N=s[8];return r[0]=o*_+a*E+c*z,r[3]=o*m+a*v+c*T,r[6]=o*p+a*y+c*N,r[1]=l*_+h*E+f*z,r[4]=l*m+h*v+f*T,r[7]=l*p+h*y+f*N,r[2]=u*_+d*E+g*z,r[5]=u*m+d*v+g*T,r[8]=u*p+d*y+g*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ta.makeScale(t,e)),this}rotate(t){return this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ta=new Ee;function $h(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=ho("canvas");return i.style.display="block",i}var Fl={};function nr(i){i in Fl||(Fl[i]=!0,console.warn(i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Af(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Re={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?ko:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ul=[.64,.33,.3,.6,.15,.06],Nl=[.2126,.7152,.0722],Bl=[.3127,.329],Ol=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Re.define({[zs]:{primaries:Ul,whitePoint:Bl,transfer:ko,toXYZ:Ol,fromXYZ:zl,luminanceCoefficients:Nl,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:Ul,whitePoint:Bl,transfer:Ue,toXYZ:Ol,fromXYZ:zl,luminanceCoefficients:Nl,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var is,yc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=ho("canvas")),is.width=t.width,is.height=t.height;let n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rf=0,uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ea(s[o].image)):r.push(ea(s[o]))}else r=ea(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ea(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cf=0,vn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=Yn,o=Ji,a=kn,c=ai,l=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ri(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Oh;vn.DEFAULT_ANISOTROPY=1;var Be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(d+1)/2,z=(p+1)/2,T=(h+u)/4,N=(f+_)/4,B=(g+m)/4;return v>y&&v>z?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=N/n):y>z?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=B/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=N/r,s=B/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(f-_)/E,this.z=(u-h)/E,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==u||l!==d||h!==g){let m=1-a,p=c*u+l*d+h*g+f*_,E=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let z=Math.sqrt(v),T=Math.atan2(z,p*E);m=Math.sin(m*T)/z,a=Math.sin(a*T)/z}let y=a*E;if(c=c*m+u*y,l=l*m+d*y,h=h*m+g*y,f=f*m+_*y,m===1-a){let z=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=z,l*=z,h*=z,f*=z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return na.copy(this).projectOnVector(t),this.sub(na)}reflect(t){return this.sub(na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},na=new k,kl=new Zn,An=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Ir.subVectors(this.max,Ys),ss.subVectors(t.a,Ys),rs.subVectors(t.b,Ys),os.subVectors(t.c,Ys),_i.subVectors(rs,ss),yi.subVectors(os,rs),zi.subVectors(ss,os);let e=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-zi.z,zi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,zi.z,0,-zi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-zi.y,zi.x,0];return!ia(e,ss,rs,os,Ir)||(e=[1,0,0,0,1,0,0,0,1],!ia(e,ss,rs,os,Ir))?!1:(Pr.crossVectors(_i,yi),e=[Pr.x,Pr.y,Pr.z],ia(e,ss,rs,os,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},jn=[new k,new k,new k,new k,new k,new k,new k,new k],Nn=new k,Cr=new An,ss=new k,rs=new k,os=new k,_i=new k,yi=new k,zi=new k,Ys=new k,Ir=new k,Pr=new k,ki=new k;function ia(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ki.fromArray(i,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=t.dot(ki),l=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var If=new An,qs=new k,sa=new k,Ki=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):If.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(sa)),this.expandByPoint(qs.copy(t.center).sub(sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new k,ra=new k,Dr=new k,vi=new k,oa=new k,Lr=new k,aa=new k,po=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ra.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(ra);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dr),a=vi.dot(this.direction),c=-vi.dot(Dr),l=vi.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ra).addScaledVector(Dr,u),d}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){oa.subVectors(e,t),Lr.subVectors(n,t),aa.crossVectors(oa,Lr);let o=this.direction.dot(aa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let c=a*this.direction.dot(Lr.crossVectors(vi,Lr));if(c<0)return null;let l=a*this.direction.dot(oa.cross(vi));if(l<0||c+l>o)return null;let h=-a*vi.dot(aa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pf,t,Df)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Mi.crossVectors(n,bn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Mi.crossVectors(n,bn)),Mi.normalize(),Fr.crossVectors(bn,Mi),s[0]=Mi.x,s[4]=Fr.x,s[8]=bn.x,s[1]=Mi.y,s[5]=Fr.y,s[9]=bn.y,s[2]=Mi.z,s[6]=Fr.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],E=n[3],v=n[7],y=n[11],z=n[15],T=s[0],N=s[4],B=s[8],w=s[12],M=s[1],D=s[5],rt=s[9],et=s[13],ht=s[2],ct=s[6],at=s[10],At=s[14],ft=s[3],pt=s[7],mt=s[11],Rt=s[15];return r[0]=o*T+a*M+c*ht+l*ft,r[4]=o*N+a*D+c*ct+l*pt,r[8]=o*B+a*rt+c*at+l*mt,r[12]=o*w+a*et+c*At+l*Rt,r[1]=h*T+f*M+u*ht+d*ft,r[5]=h*N+f*D+u*ct+d*pt,r[9]=h*B+f*rt+u*at+d*mt,r[13]=h*w+f*et+u*At+d*Rt,r[2]=g*T+_*M+m*ht+p*ft,r[6]=g*N+_*D+m*ct+p*pt,r[10]=g*B+_*rt+m*at+p*mt,r[14]=g*w+_*et+m*At+p*Rt,r[3]=E*T+v*M+y*ht+z*ft,r[7]=E*N+v*D+y*ct+z*pt,r[11]=E*B+v*rt+y*at+z*mt,r[15]=E*w+v*et+y*At+z*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+_*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=f*m*l-_*u*l+_*c*d-a*m*d-f*c*p+a*u*p,v=g*u*l-h*m*l-g*c*d+o*m*d+h*c*p-o*u*p,y=h*_*l-g*f*l+g*a*d-o*_*d-h*a*p+o*f*p,z=g*f*c-h*_*c-g*a*u+o*_*u+h*a*m-o*f*m,T=e*E+n*v+s*y+r*z;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/T;return t[0]=E*N,t[1]=(_*u*r-f*m*r-_*s*d+n*m*d+f*s*p-n*u*p)*N,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*N,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*N,t[4]=v*N,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*N,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*N,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*N,t[8]=y*N,t[9]=(g*f*r-h*_*r-g*n*d+e*_*d+h*n*p-e*f*p)*N,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*N,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*N,t[12]=z*N,t[13]=(h*_*s-g*f*s+g*n*u-e*_*u-h*n*m+e*f*m)*N,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*N,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,_=o*h,m=o*f,p=a*f,E=c*l,v=c*h,y=c*f,z=n.x,T=n.y,N=n.z;return s[0]=(1-(_+p))*z,s[1]=(d+y)*z,s[2]=(g-v)*z,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(u+p))*T,s[6]=(m+E)*T,s[7]=0,s[8]=(g+v)*N,s[9]=(m-E)*N,s[10]=(1-(u+_))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let l=1/r,h=1/o,f=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=si){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(a===si)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=si){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h,g,_;if(a===si)g=(o+r)*f,_=-2*f;else if(a===lo)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},as=new k,Bn=new De,Pf=new k(0,0,0),Df=new k(1,1,1),Mi=new k,Fr=new k,bn=new k,Hl=new De,Vl=new Zn,Jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lf=0,Gl=new k,cs=new Zn,ti=new De,Ur=new k,Zs=new k,Ff=new k,Uf=new Zn,Wl=new k(1,0,0),Xl=new k(0,1,0),Yl=new k(0,0,1),ql={type:"added"},Nf={type:"removed"},ls={type:"childadded",child:null},ca={type:"childremoved",child:null},cn=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Jn,n=new Zn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Ee}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(Yl,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(Yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Zs,Ur,this.up):ti.lookAt(Ur,Zs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ti),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ql),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nf),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ql),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new k(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new k,ei=new k,la=new k,ni=new k,hs=new k,us=new k,Zl=new k,ha=new k,ua=new k,fa=new k,da=new Be,pa=new Be,ma=new Be,wi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),ei.subVectors(n,e),la.subVectors(t,e);let o=On.dot(On),a=On.dot(ei),c=On.dot(la),l=ei.dot(ei),h=ei.dot(la),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return da.setScalar(0),pa.setScalar(0),ma.setScalar(0),da.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ma.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(da,r.x),o.addScaledVector(pa,r.y),o.addScaledVector(ma,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),ei.subVectors(t,e),On.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),On.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),ha.subVectors(t,n);let c=hs.dot(ha),l=us.dot(ha);if(c<=0&&l<=0)return e.copy(n);ua.subVectors(t,s);let h=hs.dot(ua),f=us.dot(ua);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(hs,o);fa.subVectors(t,r);let d=hs.dot(fa),g=us.dot(fa);if(g>=0&&d<=g)return e.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(us,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Zl.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Zl,a);let p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=bf(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ga(o,r,t+1/3),this.g=ga(o,r,t),this.b=ga(o,r,t-1/3)}return Re.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Re.fromWorkingColorSpace(dn.copy(this),t),Math.round(an(dn.r*255,0,255))*65536+Math.round(an(dn.g*255,0,255))*256+Math.round(an(dn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=en){Re.fromWorkingColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Nr);let n=Qo(Ei.h,Nr.h,e),s=Qo(Ei.s,Nr.s,e),r=Qo(Ei.l,Nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new le;le.NAMES=Kh;var Bf=0,li=class extends Li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=ri(),this.name="",this.blending=Ai,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Oe=class extends li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new k,Br=new Ht,Le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}};var mo=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var go=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Of=0,Pn=new De,xa=new cn,fs=new k,Sn=new An,Js=new An,on=new k,Ce=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($h(t)?go:mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Sn.min,Js.min),Sn.expandByPoint(on),on.addVectors(Sn.max,Js.max),Sn.expandByPoint(on)):(Sn.expandByPoint(Js.min),Sn.expandByPoint(Js.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(fs.fromBufferAttribute(t,l),on.add(fs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new k,c[B]=new k;let l=new k,h=new k,f=new k,u=new Ht,d=new Ht,g=new Ht,_=new k,m=new k;function p(B,w,M){l.fromBufferAttribute(n,B),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,B),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[B].add(_),a[w].add(_),a[M].add(_),c[B].add(m),c[w].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let B=0,w=E.length;B<w;++B){let M=E[B],D=M.start,rt=M.count;for(let et=D,ht=D+rt;et<ht;et+=3)p(t.getX(et+0),t.getX(et+1),t.getX(et+2))}let v=new k,y=new k,z=new k,T=new k;function N(B){z.fromBufferAttribute(s,B),T.copy(z);let w=a[B];v.copy(w),v.sub(z.multiplyScalar(z.dot(w))).normalize(),y.crossVectors(T,w);let D=y.dot(c[B])<0?-1:1;o.setXYZW(B,v.x,v.y,v.z,D)}for(let B=0,w=E.length;B<w;++B){let M=E[B],D=M.start,rt=M.count;for(let et=D,ht=D+rt;et<ht;et+=3)N(t.getX(et+0)),N(t.getX(et+1)),N(t.getX(et+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,f=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new Le(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jl=new De,Hi=new po,Or=new Ki,$l=new k,zr=new k,kr=new k,Hr=new k,_a=new k,Vr=new k,Kl=new k,Gr=new k,ce=class extends cn{constructor(t=new Ce,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(_a.fromBufferAttribute(f,t),o?Vr.addScaledVector(_a,h):Vr.addScaledVector(_a.sub(e),h))}e.add(Vr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(Or.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Or,$l)===null||Hi.origin.distanceToSquared($l)>(t.far-t.near)**2))&&(Jl.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,z=v;y<z;y+=3){let T=a.getX(y),N=a.getX(y+1),B=a.getX(y+2);s=Wr(this,p,t,n,l,h,f,T,N,B),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let E=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Wr(this,o,t,n,l,h,f,E,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,z=v;y<z;y+=3){let T=y,N=y+1,B=y+2;s=Wr(this,p,t,n,l,h,f,T,N,B),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let E=m,v=m+1,y=m+2;s=Wr(this,o,t,n,l,h,f,E,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zf(i,t,e,n,s,r,o,a){let c;if(t.side===mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ii,a),c===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Gr);return l<e.near||l>e.far?null:{distance:l,point:Gr.clone(),object:i}}function Wr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,zr),i.getVertexPosition(c,kr),i.getVertexPosition(l,Hr);let h=zf(i,t,e,n,zr,kr,Hr,Kl);if(h){let f=new k;wi.getBarycoord(Kl,zr,kr,Hr,f),s&&(h.uv=wi.getInterpolatedAttribute(s,a,c,l,f,new Ht)),r&&(h.uv1=wi.getInterpolatedAttribute(r,a,c,l,f,new Ht)),o&&(h.normal=wi.getInterpolatedAttribute(o,a,c,l,f,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new k,materialIndex:0};wi.getNormal(zr,kr,Hr,u.normal),h.face=u,h.barycoord=f}return h}var nn=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2));function g(_,m,p,E,v,y,z,T,N,B,w){let M=y/N,D=z/B,rt=y/2,et=z/2,ht=T/2,ct=N+1,at=B+1,At=0,ft=0,pt=new k;for(let mt=0;mt<at;mt++){let Rt=mt*D-et;for(let Ut=0;Ut<ct;Ut++){let St=Ut*M-rt;pt[_]=St*E,pt[m]=Rt*v,pt[p]=ht,l.push(pt.x,pt.y,pt.z),pt[_]=0,pt[m]=0,pt[p]=T>0?1:-1,h.push(pt.x,pt.y,pt.z),f.push(Ut/N),f.push(1-mt/B),At+=1}}for(let mt=0;mt<B;mt++)for(let Rt=0;Rt<N;Rt++){let Ut=u+Rt+ct*mt,St=u+Rt+ct*(mt+1),Y=u+(Rt+1)+ct*(mt+1),H=u+(Rt+1)+ct*mt;c.push(Ut,St,H),c.push(St,Y,H),ft+=6}a.addGroup(d,ft,w),d+=ft,u+=At}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Ps(i[e]);for(let s in n)t[s]=n[s]}return t}function kf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var Hf={clone:Ps,merge:_n},Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},xo=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new k,jl=new Ht,Ql=new Ht,pn=class extends xo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,jl,Ql),e.subVectors(Ql,jl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=-90,ps=1,Ec=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(ds,ps,t,e);s.layers=this.layers,this.add(s);let r=new pn(ds,ps,t,e);r.layers=this.layers,this.add(r);let o=new pn(ds,ps,t,e);o.layers=this.layers,this.add(o);let a=new pn(ds,ps,t,e);a.layers=this.layers,this.add(a);let c=new pn(ds,ps,t,e);c.layers=this.layers,this.add(c);let l=new pn(ds,ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_o=class extends vn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:As,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bc=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ti});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Yn),new Ec(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ya=new k,Wf=new k,Xf=new Ee,zn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ya.subVectors(n,e).cross(Wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xf.getNormalMatrix(t),s=this.coplanarPoint(ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new Ki,Xr=new k,lr=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],E=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-r,u-l,m-d,y-p).normalize(),n[1].setComponents(c+r,u+l,m+d,y+p).normalize(),n[2].setComponents(c+o,u+h,m+g,y+E).normalize(),n[3].setComponents(c-o,u-h,m-g,y-E).normalize(),n[4].setComponents(c-a,u-f,m-_,y-v).normalize(),e===si)n[5].setComponents(c+a,u+f,m+_,y+v).normalize();else if(e===lo)n[5].setComponents(a,f,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yf(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ye=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let E=p*u-o;for(let v=0;v<l;v++){let y=v*f-r;g.push(y,-E,0),_.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let v=E+l*p,y=E+l*(p+1),z=E+1+l*(p+1),T=E+1+l*p;d.push(v,y,T),d.push(y,z,T)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ed=`#ifdef USE_BATCHING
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
#endif`,nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,od=`#ifdef USE_IRIDESCENCE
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
#endif`,ad=`#ifdef USE_BUMPMAP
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gd=`#define PI 3.141592653589793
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
} // validated`,xd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_d=`vec3 transformedNormal = objectNormal;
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
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fd=`#ifdef USE_GRADIENTMAP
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
}`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Od=`uniform bool receiveShadow;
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
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wd=`PhysicalMaterial material;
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
#endif`,Xd=`struct PhysicalMaterial {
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
}`,Yd=`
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$d=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pp=`float getShadowMask() {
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
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`#include <common>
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
}`,Qp=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,d0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,y0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,M0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,b0=`uniform vec3 color;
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
}`,S0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:qf,alphahash_pars_fragment:Zf,alphamap_fragment:Jf,alphamap_pars_fragment:$f,alphatest_fragment:Kf,alphatest_pars_fragment:jf,aomap_fragment:Qf,aomap_pars_fragment:td,batching_pars_vertex:ed,batching_vertex:nd,begin_vertex:id,beginnormal_vertex:sd,bsdfs:rd,iridescence_fragment:od,bumpmap_pars_fragment:ad,clipping_planes_fragment:cd,clipping_planes_pars_fragment:ld,clipping_planes_pars_vertex:hd,clipping_planes_vertex:ud,color_fragment:fd,color_pars_fragment:dd,color_pars_vertex:pd,color_vertex:md,common:gd,cube_uv_reflection_fragment:xd,defaultnormal_vertex:_d,displacementmap_pars_vertex:yd,displacementmap_vertex:vd,emissivemap_fragment:Md,emissivemap_pars_fragment:Ed,colorspace_fragment:bd,colorspace_pars_fragment:Sd,envmap_fragment:wd,envmap_common_pars_fragment:Td,envmap_pars_fragment:Ad,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:zd,envmap_vertex:Cd,fog_vertex:Id,fog_pars_vertex:Pd,fog_fragment:Dd,fog_pars_fragment:Ld,gradientmap_pars_fragment:Fd,lightmap_pars_fragment:Ud,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Bd,lights_pars_begin:Od,lights_toon_fragment:kd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Vd,lights_phong_pars_fragment:Gd,lights_physical_fragment:Wd,lights_physical_pars_fragment:Xd,lights_fragment_begin:Yd,lights_fragment_maps:qd,lights_fragment_end:Zd,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:$d,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:jd,map_fragment:Qd,map_pars_fragment:tp,map_particle_fragment:ep,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:op,morphnormal_vertex:ap,morphtarget_pars_vertex:cp,morphtarget_vertex:lp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:fp,normal_pars_vertex:dp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:xp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:yp,opaque_fragment:vp,packing:Mp,premultiplied_alpha_fragment:Ep,project_vertex:bp,dithering_fragment:Sp,dithering_pars_fragment:wp,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Ip,shadowmask_pars_fragment:Pp,skinbase_vertex:Dp,skinning_pars_vertex:Lp,skinning_vertex:Fp,skinnormal_vertex:Up,specularmap_fragment:Np,specularmap_pars_fragment:Bp,tonemapping_fragment:Op,tonemapping_pars_fragment:zp,transmission_fragment:kp,transmission_pars_fragment:Hp,uv_pars_fragment:Vp,uv_pars_vertex:Gp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:Yp,background_frag:qp,backgroundCube_vert:Zp,backgroundCube_frag:Jp,cube_vert:$p,cube_frag:Kp,depth_vert:jp,depth_frag:Qp,distanceRGBA_vert:t0,distanceRGBA_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:o0,meshbasic_frag:a0,meshlambert_vert:c0,meshlambert_frag:l0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:f0,meshnormal_frag:d0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:x0,meshtoon_vert:_0,meshtoon_frag:y0,points_vert:v0,points_frag:M0,shadow_vert:E0,shadow_frag:b0,sprite_vert:S0,sprite_frag:w0},jt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},wn={basic:{uniforms:_n([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:_n([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new le(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:_n([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:_n([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:_n([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new le(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:_n([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:_n([jt.points,jt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:_n([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:_n([jt.common,jt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:_n([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:_n([jt.sprite,jt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:_n([jt.common,jt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:_n([jt.lights,jt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};wn.physical={uniforms:_n([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var Yr={r:0,b:0,g:0},Gi=new Jn,T0=new De;function A0(i,t,e,n,s,r,o){let a=new le(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?e:t).get(v)),v}function _(E){let v=!1,y=g(E);y===null?p(a,c):y&&y.isColor&&(p(y,1),v=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===zo)?(h===void 0&&(h=new ce(new nn(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Ps(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,T,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(v.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(Gi)),h.material.toneMapped=Re.getTransfer(y.colorSpace)!==Ue,(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ce(new Ye(2,2),new $n({name:"BackgroundMaterial",uniforms:Ps(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Re.getTransfer(y.colorSpace)!==Ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,v){E.getRGB(Yr,jh(i)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:_,addToRenderList:m}}function R0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,D,rt,et,ht){let ct=!1,at=f(et,rt,D);r!==at&&(r=at,l(r.object)),ct=d(M,et,rt,ht),ct&&g(M,et,rt,ht),ht!==null&&t.update(ht,i.ELEMENT_ARRAY_BUFFER),(ct||o)&&(o=!1,y(M,D,rt,et),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,D,rt){let et=rt.wireframe===!0,ht=n[M.id];ht===void 0&&(ht={},n[M.id]=ht);let ct=ht[D.id];ct===void 0&&(ct={},ht[D.id]=ct);let at=ct[et];return at===void 0&&(at=u(c()),ct[et]=at),at}function u(M){let D=[],rt=[],et=[];for(let ht=0;ht<e;ht++)D[ht]=0,rt[ht]=0,et[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:rt,attributeDivisors:et,object:M,attributes:{},index:null}}function d(M,D,rt,et){let ht=r.attributes,ct=D.attributes,at=0,At=rt.getAttributes();for(let ft in At)if(At[ft].location>=0){let mt=ht[ft],Rt=ct[ft];if(Rt===void 0&&(ft==="instanceMatrix"&&M.instanceMatrix&&(Rt=M.instanceMatrix),ft==="instanceColor"&&M.instanceColor&&(Rt=M.instanceColor)),mt===void 0||mt.attribute!==Rt||Rt&&mt.data!==Rt.data)return!0;at++}return r.attributesNum!==at||r.index!==et}function g(M,D,rt,et){let ht={},ct=D.attributes,at=0,At=rt.getAttributes();for(let ft in At)if(At[ft].location>=0){let mt=ct[ft];mt===void 0&&(ft==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),ft==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));let Rt={};Rt.attribute=mt,mt&&mt.data&&(Rt.data=mt.data),ht[ft]=Rt,at++}r.attributes=ht,r.attributesNum=at,r.index=et}function _(){let M=r.newAttributes;for(let D=0,rt=M.length;D<rt;D++)M[D]=0}function m(M){p(M,0)}function p(M,D){let rt=r.newAttributes,et=r.enabledAttributes,ht=r.attributeDivisors;rt[M]=1,et[M]===0&&(i.enableVertexAttribArray(M),et[M]=1),ht[M]!==D&&(i.vertexAttribDivisor(M,D),ht[M]=D)}function E(){let M=r.newAttributes,D=r.enabledAttributes;for(let rt=0,et=D.length;rt<et;rt++)D[rt]!==M[rt]&&(i.disableVertexAttribArray(rt),D[rt]=0)}function v(M,D,rt,et,ht,ct,at){at===!0?i.vertexAttribIPointer(M,D,rt,ht,ct):i.vertexAttribPointer(M,D,rt,et,ht,ct)}function y(M,D,rt,et){_();let ht=et.attributes,ct=rt.getAttributes(),at=D.defaultAttributeValues;for(let At in ct){let ft=ct[At];if(ft.location>=0){let pt=ht[At];if(pt===void 0&&(At==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),At==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),pt!==void 0){let mt=pt.normalized,Rt=pt.itemSize,Ut=t.get(pt);if(Ut===void 0)continue;let St=Ut.buffer,Y=Ut.type,H=Ut.bytesPerElement,K=Y===i.INT||Y===i.UNSIGNED_INT||pt.gpuType===il;if(pt.isInterleavedBufferAttribute){let ut=pt.data,lt=ut.stride,ot=pt.offset;if(ut.isInstancedInterleavedBuffer){for(let Ct=0;Ct<ft.locationSize;Ct++)p(ft.location+Ct,ut.meshPerAttribute);M.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ct=0;Ct<ft.locationSize;Ct++)m(ft.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,St);for(let Ct=0;Ct<ft.locationSize;Ct++)v(ft.location+Ct,Rt/ft.locationSize,Y,mt,lt*H,(ot+Rt/ft.locationSize*Ct)*H,K)}else{if(pt.isInstancedBufferAttribute){for(let ut=0;ut<ft.locationSize;ut++)p(ft.location+ut,pt.meshPerAttribute);M.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ut=0;ut<ft.locationSize;ut++)m(ft.location+ut);i.bindBuffer(i.ARRAY_BUFFER,St);for(let ut=0;ut<ft.locationSize;ut++)v(ft.location+ut,Rt/ft.locationSize,Y,mt,Rt*H,Rt/ft.locationSize*ut*H,K)}}else if(at!==void 0){let mt=at[At];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(ft.location,mt);break;case 3:i.vertexAttrib3fv(ft.location,mt);break;case 4:i.vertexAttrib4fv(ft.location,mt);break;default:i.vertexAttrib1fv(ft.location,mt)}}}}E()}function z(){B();for(let M in n){let D=n[M];for(let rt in D){let et=D[rt];for(let ht in et)h(et[ht].object),delete et[ht];delete D[rt]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let rt in D){let et=D[rt];for(let ht in et)h(et[ht].object),delete et[ht];delete D[rt]}delete n[M.id]}function N(M){for(let D in n){let rt=n[D];if(rt[M.id]===void 0)continue;let et=rt[M.id];for(let ht in et)h(et[ht].object),delete et[ht];delete rt[M.id]}}function B(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:w,dispose:z,releaseStatesOfGeometry:T,releaseStatesOfProgram:N,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function C0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function I0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==kn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let B=N===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==ai&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==qn&&!B)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:z,maxSamples:T}}function P0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zn,a=new Ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,v=E*4,y=p.clippingState||null;c.value=y,y=h(g,u,v,d);for(let z=0;z!==v;++z)y[z]=e[z];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==_;++v,y+=4)o.copy(f[v]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function D0(i){let t=new WeakMap;function e(o,a){return a===Ha?o.mapping=As:a===Va&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ha||a===Va)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var yo=class extends xo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ms=4,th=[.125,.215,.35,.446,.526,.582],qi=20,va=new yo,eh=new le,Ma=null,Ea=0,ba=0,Sa=!1,Xi=(1+Math.sqrt(5))/2,ms=1/Xi,nh=[new k(-Xi,ms,0),new k(Xi,ms,0),new k(-ms,0,Xi),new k(ms,0,Xi),new k(0,Xi,-ms),new k(0,Xi,ms),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ma=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,Ea,ba),this._renderer.xr.enabled=Sa,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:br,format:kn,colorSpace:zs,depthBuffer:!1},s=ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L0(r)),this._blurMaterial=F0(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,va)}_sceneToCubeUV(t,e,n,s){let a=new pn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(eh),h.toneMapping=Ri,h.autoClear=!1;let d=new Oe({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),g=new ce(new nn,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(eh),_=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;qr(s,E*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,va)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nh[(s-r-1)%nh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ce(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):qi;m>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);let p=[],E=0;for(let N=0;N<qi;++N){let B=N/_,w=Math.exp(-B*B/2);p.push(w),N===0?E+=w:N<m&&(E+=2*w)}for(let N=0;N<p.length;N++)p[N]=p[N]/E;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let y=this._sizeLods[s],z=3*y*(s>v-Ms?s-v+Ms:0),T=4*(this._cubeSize-y);qr(e,z,T,3*y,2*y),c.setRenderTarget(e),c.render(f,va)}};function L0(i){let t=[],e=[],n=[],s=i,r=i-Ms+1+th.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ms?c=th[o-i+Ms-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let N=T%3*2/3-1,B=T>2?0:-1,w=[N,B,0,N+2/3,B,0,N+2/3,B+1,0,N,B,0,N+2/3,B+1,0,N,B+1,0];E.set(w,_*g*T),v.set(u,m*g*T);let M=[T,T,T,T,T,T];y.set(M,p*g*T)}let z=new Ce;z.setAttribute("position",new Le(E,_)),z.setAttribute("uv",new Le(v,m)),z.setAttribute("faceIndex",new Le(y,p)),t.push(z),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ih(i,t,e){let n=new ci(i,t,e);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function F0(i,t,e){let n=new Float32Array(qi),s=new k(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function sh(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function rh(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function U0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ha||c===Va,h=c===As||c===Rs;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ds(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ds(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function N0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function B0(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,g=f.attributes.position,_=0;if(d!==null){let E=d.array;_=d.version;for(let v=0,y=E.length;v<y;v+=3){let z=E[v+0],T=E[v+1],N=E[v+2];u.push(z,T,T,N,N,z)}}else if(g!==void 0){let E=g.array;_=g.version;for(let v=0,y=E.length/3-1;v<y;v+=3){let z=v+0,T=v+1,N=v+2;u.push(z,T,T,N,N,z)}}else return;let m=new($h(u)?go:mo)(u,1);m.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function O0(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*_[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function z0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k0(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,z=1;y>t.maxTextureSize&&(z=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*z*4*f),N=new fo(T,y,z,f);N.type=qn,N.needsUpdate=!0;let B=v*4;for(let M=0;M<f;M++){let D=m[M],rt=p[M],et=E[M],ht=y*z*4*M;for(let ct=0;ct<D.count;ct++){let at=ct*B;d===!0&&(s.fromBufferAttribute(D,ct),T[ht+at+0]=s.x,T[ht+at+1]=s.y,T[ht+at+2]=s.z,T[ht+at+3]=0),g===!0&&(s.fromBufferAttribute(rt,ct),T[ht+at+4]=s.x,T[ht+at+5]=s.y,T[ht+at+6]=s.z,T[ht+at+7]=0),_===!0&&(s.fromBufferAttribute(et,ct),T[ht+at+8]=s.x,T[ht+at+9]=s.y,T[ht+at+10]=s.z,T[ht+at+11]=et.itemSize===4?s.w:1)}}u={count:f,texture:N,size:new Ht(y,z)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function H0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var vo=class extends vn{constructor(t,e,n,s,r,o,a,c,l,h=bs){if(h!==bs&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bs&&(n=$i),n===void 0&&h===Is&&(n=Cs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tu=new vn,oh=new vo(1,1),eu=new fo,nu=new Mc,iu=new _o,ah=[],ch=[],lh=new Float32Array(16),hh=new Float32Array(9),uh=new Float32Array(4);function ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ho(i,t){let e=ch[t];e===void 0&&(e=new Int32Array(t),ch[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;uh.set(n),i.uniformMatrix2fv(this.addr,!1,uh),rn(e,n)}}function q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;hh.set(n),i.uniformMatrix3fv(this.addr,!1,hh),rn(e,n)}}function Z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),rn(e,n)}}function J0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Q0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(oh.compareFunction=Jh,r=oh):r=tu,e.setTexture2D(t||r,s)}function sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nu,s)}function rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||iu,s)}function om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||eu,s)}function am(i){switch(i){case 5126:return V0;case 35664:return G0;case 35665:return W0;case 35666:return X0;case 35674:return Y0;case 35675:return q0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return $0;case 35668:case 35672:return K0;case 35669:case 35673:return j0;case 5125:return Q0;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return om}}function cm(i,t){i.uniform1fv(this.addr,t)}function lm(i,t){let e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function hm(i,t){let e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function um(i,t){let e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function fm(i,t){let e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dm(i,t){let e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pm(i,t){let e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mm(i,t){i.uniform1iv(this.addr,t)}function gm(i,t){i.uniform2iv(this.addr,t)}function xm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function ym(i,t){i.uniform1uiv(this.addr,t)}function vm(i,t){i.uniform2uiv(this.addr,t)}function Mm(i,t){i.uniform3uiv(this.addr,t)}function Em(i,t){i.uniform4uiv(this.addr,t)}function bm(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||tu,r[o])}function Sm(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nu,r[o])}function wm(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||iu,r[o])}function Tm(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||eu,r[o])}function Am(i){switch(i){case 5126:return cm;case 35664:return lm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return ym;case 36294:return vm;case 36295:return Mm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Tm}}var Sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=am(e.type)}},wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Am(e.type)}},Tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wa=/(\w+)(\])?(\[|\.)?/g;function fh(i,t){i.seq.push(t),i.map[t.id]=t}function Rm(i,t,e){let n=i.name,s=n.length;for(wa.lastIndex=0;;){let r=wa.exec(n),o=wa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fh(e,l===void 0?new Sc(a,i,t):new wc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Tc(a),fh(e,f)),e=f}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Rm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cm=37297,Im=0;function Pm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ph=new Ee;function Dm(i){Re._getMatrix(ph,Re.workingColorSpace,i);let t=`mat3( ${ph.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case ko:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Pm(i.getShaderSource(t),o)}else return s}function Lm(i,t){let e=Dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fm(i,t){let e;switch(t){case tl:e="Linear";break;case cf:e="Reinhard";break;case lf:e="Cineon";break;case el:e="ACESFilmic";break;case hf:e="AgX";break;case uf:e="Neutral";break;case nl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zr=new k;function Um(){Re.getLuminanceCoefficients(Zr);let i=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function Bm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Om(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ir(i){return i!==""}function gh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(zm,Hm)}var km=new Map;function Hm(i,t){let e=Me[t];if(e===void 0){let n=km.get(t);if(n!==void 0)e=Me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ac(e)}var Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(Vm,Gm)}function Gm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Wm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Xm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ym(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rs:t="ENVMAP_MODE_REFRACTION";break}return t}function qm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bh:t="ENVMAP_BLENDING_MULTIPLY";break;case of:t="ENVMAP_BLENDING_MIX";break;case af:t="ENVMAP_BLENDING_ADD";break}return t}function Zm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Jm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Wm(e),l=Xm(e),h=Ym(e),f=qm(e),u=Zm(e),d=Nm(e),g=Bm(r),_=s.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ir).join(`
`),p.length>0&&(p+=`
`)):(m=[yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),p=[yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,Lm("linearToOutputTexel",e.outputColorSpace),Um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),o=Ac(o),o=gh(o,e),o=xh(o,e),a=Ac(a),a=gh(a,e),a=xh(a,e),o=_h(o),a=_h(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=E+m+o,y=E+p+a,z=dh(s,s.VERTEX_SHADER,v),T=dh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,z),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function N(D){if(i.debug.checkShaderErrors){let rt=s.getProgramInfoLog(_).trim(),et=s.getShaderInfoLog(z).trim(),ht=s.getShaderInfoLog(T).trim(),ct=!0,at=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ct=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,z,T);else{let At=mh(s,z,"vertex"),ft=mh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+rt+`
`+At+`
`+ft)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(et===""||ht==="")&&(at=!1);at&&(D.diagnostics={runnable:ct,programLog:rt,vertexShader:{log:et,prefix:m},fragmentShader:{log:ht,prefix:p}})}s.deleteShader(z),s.deleteShader(T),B=new ws(s,_),w=Om(s,_)}let B;this.getUniforms=function(){return B===void 0&&N(this),B};let w;this.getAttributes=function(){return w===void 0&&N(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Cm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Im++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=z,this.fragmentShader=T,this}var $m=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}};function Km(i,t,e,n,s,r,o){let a=new cr,c=new Rc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,D,rt,et){let ht=rt.fog,ct=et.geometry,at=w.isMeshStandardMaterial?rt.environment:null,At=(w.isMeshStandardMaterial?e:t).get(w.envMap||at),ft=At&&At.mapping===zo?At.image.height:null,pt=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let mt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Rt=mt!==void 0?mt.length:0,Ut=0;ct.morphAttributes.position!==void 0&&(Ut=1),ct.morphAttributes.normal!==void 0&&(Ut=2),ct.morphAttributes.color!==void 0&&(Ut=3);let St,Y,H,K;if(pt){let Se=wn[pt];St=Se.vertexShader,Y=Se.fragmentShader}else St=w.vertexShader,Y=w.fragmentShader,c.update(w),H=c.getVertexShaderID(w),K=c.getFragmentShaderID(w);let ut=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),ot=et.isInstancedMesh===!0,Ct=et.isBatchedMesh===!0,Pt=!!w.map,U=!!w.matcap,V=!!At,A=!!w.aoMap,gt=!!w.lightMap,it=!!w.bumpMap,xt=!!w.normalMap,tt=!!w.displacementMap,vt=!!w.emissiveMap,$=!!w.metalnessMap,b=!!w.roughnessMap,x=w.anisotropy>0,R=w.clearcoat>0,L=w.dispersion>0,O=w.iridescence>0,C=w.sheen>0,J=w.transmission>0,nt=x&&!!w.anisotropyMap,P=R&&!!w.clearcoatMap,j=R&&!!w.clearcoatNormalMap,F=R&&!!w.clearcoatRoughnessMap,I=O&&!!w.iridescenceMap,q=O&&!!w.iridescenceThicknessMap,X=C&&!!w.sheenColorMap,Q=C&&!!w.sheenRoughnessMap,yt=!!w.specularMap,Dt=!!w.specularColorMap,Wt=!!w.specularIntensityMap,G=J&&!!w.transmissionMap,Lt=J&&!!w.thicknessMap,_t=!!w.gradientMap,It=!!w.alphaMap,Vt=w.alphaTest>0,Gt=!!w.alphaHash,ue=!!w.extensions,be=Ri;w.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(be=i.toneMapping);let ke={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:St,fragmentShader:Y,defines:w.defines,customVertexShaderID:H,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&et._colorsTexture!==null,instancing:ot,instancingColor:ot&&et.instanceColor!==null,instancingMorph:ot&&et.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:zs,alphaToCoverage:!!w.alphaToCoverage,map:Pt,matcap:U,envMap:V,envMapMode:V&&At.mapping,envMapCubeUVHeight:ft,aoMap:A,lightMap:gt,bumpMap:it,normalMap:xt,displacementMap:u&&tt,emissiveMap:vt,normalMapObjectSpace:xt&&w.normalMapType===mf,normalMapTangentSpace:xt&&w.normalMapType===Zh,metalnessMap:$,roughnessMap:b,anisotropy:x,anisotropyMap:nt,clearcoat:R,clearcoatMap:P,clearcoatNormalMap:j,clearcoatRoughnessMap:F,dispersion:L,iridescence:O,iridescenceMap:I,iridescenceThicknessMap:q,sheen:C,sheenColorMap:X,sheenRoughnessMap:Q,specularMap:yt,specularColorMap:Dt,specularIntensityMap:Wt,transmission:J,transmissionMap:G,thicknessMap:Lt,gradientMap:_t,opaque:w.transparent===!1&&w.blending===Ai&&w.alphaToCoverage===!1,alphaMap:It,alphaTest:Vt,alphaHash:Gt,combine:w.combine,mapUv:Pt&&_(w.map.channel),aoMapUv:A&&_(w.aoMap.channel),lightMapUv:gt&&_(w.lightMap.channel),bumpMapUv:it&&_(w.bumpMap.channel),normalMapUv:xt&&_(w.normalMap.channel),displacementMapUv:tt&&_(w.displacementMap.channel),emissiveMapUv:vt&&_(w.emissiveMap.channel),metalnessMapUv:$&&_(w.metalnessMap.channel),roughnessMapUv:b&&_(w.roughnessMap.channel),anisotropyMapUv:nt&&_(w.anisotropyMap.channel),clearcoatMapUv:P&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:j&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:I&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:q&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:X&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Q&&_(w.sheenRoughnessMap.channel),specularMapUv:yt&&_(w.specularMap.channel),specularColorMapUv:Dt&&_(w.specularColorMap.channel),specularIntensityMapUv:Wt&&_(w.specularIntensityMap.channel),transmissionMapUv:G&&_(w.transmissionMap.channel),thicknessMapUv:Lt&&_(w.thicknessMap.channel),alphaMapUv:It&&_(w.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(xt||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ct.attributes.uv&&(Pt||It),fog:!!ht,useFog:w.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:lt,skinning:et.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Pt&&w.map.isVideoTexture===!0&&Re.getTransfer(w.map.colorSpace)===Ue,decodeVideoTextureEmissive:vt&&w.emissiveMap.isVideoTexture===!0&&Re.getTransfer(w.emissiveMap.colorSpace)===Ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Dn,flipSided:w.side===mn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ue&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&w.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(E(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function E(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],D;if(M){let rt=wn[M];D=Hf.clone(rt.uniforms)}else D=w.uniforms;return D}function z(w,M){let D;for(let rt=0,et=h.length;rt<et;rt++){let ht=h[rt];if(ht.cacheKey===M){D=ht,++D.usedTimes;break}}return D===void 0&&(D=new Jm(i,M,w,r),h.push(D)),D}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function N(w){c.remove(w)}function B(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:z,releaseProgram:T,releaseShaderCache:N,programs:h,dispose:B}}function jm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,_,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function a(f,u,d,g,_,m){let p=o(f,u,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,u,d,g,_,m){let p=o(f,u,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||Qm),n.length>1&&n.sort(u||vh),s.length>1&&s.sort(u||vh)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function tg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mh,i.set(n,[o])):s>=r.length?(o=new Mh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new le};break;case"SpotLight":e={position:new k,direction:new k,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function ng(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ig=0;function sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rg(i){let t=new eg,e=ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new De,o=new De;function a(l){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,E=0,v=0,y=0,z=0,T=0,N=0;l.sort(sg);for(let w=0,M=l.length;w<M;w++){let D=l[w],rt=D.color,et=D.intensity,ht=D.distance,ct=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=rt.r*et,f+=rt.g*et,u+=rt.b*et;else if(D.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(D.sh.coefficients[at],et);N++}else if(D.isDirectionalLight){let at=t.get(D);if(at.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let At=D.shadow,ft=e.get(D);ft.shadowIntensity=At.intensity,ft.shadowBias=At.bias,ft.shadowNormalBias=At.normalBias,ft.shadowRadius=At.radius,ft.shadowMapSize=At.mapSize,n.directionalShadow[d]=ft,n.directionalShadowMap[d]=ct,n.directionalShadowMatrix[d]=D.shadow.matrix,E++}n.directional[d]=at,d++}else if(D.isSpotLight){let at=t.get(D);at.position.setFromMatrixPosition(D.matrixWorld),at.color.copy(rt).multiplyScalar(et),at.distance=ht,at.coneCos=Math.cos(D.angle),at.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),at.decay=D.decay,n.spot[_]=at;let At=D.shadow;if(D.map&&(n.spotLightMap[z]=D.map,z++,At.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[_]=At.matrix,D.castShadow){let ft=e.get(D);ft.shadowIntensity=At.intensity,ft.shadowBias=At.bias,ft.shadowNormalBias=At.normalBias,ft.shadowRadius=At.radius,ft.shadowMapSize=At.mapSize,n.spotShadow[_]=ft,n.spotShadowMap[_]=ct,y++}_++}else if(D.isRectAreaLight){let at=t.get(D);at.color.copy(rt).multiplyScalar(et),at.halfWidth.set(D.width*.5,0,0),at.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=at,m++}else if(D.isPointLight){let at=t.get(D);if(at.color.copy(D.color).multiplyScalar(D.intensity),at.distance=D.distance,at.decay=D.decay,D.castShadow){let At=D.shadow,ft=e.get(D);ft.shadowIntensity=At.intensity,ft.shadowBias=At.bias,ft.shadowNormalBias=At.normalBias,ft.shadowRadius=At.radius,ft.shadowMapSize=At.mapSize,ft.shadowCameraNear=At.camera.near,ft.shadowCameraFar=At.camera.far,n.pointShadow[g]=ft,n.pointShadowMap[g]=ct,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=at,g++}else if(D.isHemisphereLight){let at=t.get(D);at.skyColor.copy(D.color).multiplyScalar(et),at.groundColor.copy(D.groundColor).multiplyScalar(et),n.hemi[p]=at,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let B=n.hash;(B.directionalLength!==d||B.pointLength!==g||B.spotLength!==_||B.rectAreaLength!==m||B.hemiLength!==p||B.numDirectionalShadows!==E||B.numPointShadows!==v||B.numSpotShadows!==y||B.numSpotMaps!==z||B.numLightProbes!==N)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+z-T,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=N,B.directionalLength=d,B.pointLength=g,B.spotLength=_,B.rectAreaLength=m,B.hemiLength=p,B.numDirectionalShadows=E,B.numPointShadows=v,B.numSpotShadows=y,B.numSpotMaps=z,B.numLightProbes=N,n.version=ig++)}function c(l,h){let f=0,u=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Eh(i){let t=new rg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function og(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Eh(i),t.set(s,[a])):r>=o.length?(a=new Eh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ic=class extends li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cg=`uniform sampler2D shadow_pass;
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
}`;function lg(i,t,e){let n=new lr,s=new Ht,r=new Ht,o=new Be,a=new Ic({depthPacking:pf}),c=new Pc,l={},h=e.maxTextureSize,f={[Ii]:mn,[mn]:Ii,[Dn]:Dn},u=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:ag,fragmentShader:cg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oo;let p=this.type;this.render=function(T,N,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),rt=i.state;rt.setBlending(Ti),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);let et=p!==ii&&this.type===ii,ht=p===ii&&this.type!==ii;for(let ct=0,at=T.length;ct<at;ct++){let At=T[ct],ft=At.shadow;if(ft===void 0){console.warn("THREE.WebGLShadowMap:",At,"has no shadow.");continue}if(ft.autoUpdate===!1&&ft.needsUpdate===!1)continue;s.copy(ft.mapSize);let pt=ft.getFrameExtents();if(s.multiply(pt),r.copy(ft.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,ft.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,ft.mapSize.y=r.y)),ft.map===null||et===!0||ht===!0){let Rt=this.type!==ii?{minFilter:Tn,magFilter:Tn}:{};ft.map!==null&&ft.map.dispose(),ft.map=new ci(s.x,s.y,Rt),ft.map.texture.name=At.name+".shadowMap",ft.camera.updateProjectionMatrix()}i.setRenderTarget(ft.map),i.clear();let mt=ft.getViewportCount();for(let Rt=0;Rt<mt;Rt++){let Ut=ft.getViewport(Rt);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),rt.viewport(o),ft.updateMatrices(At,Rt),n=ft.getFrustum(),y(N,B,ft.camera,At,this.type)}ft.isPointLightShadow!==!0&&this.type===ii&&E(ft,B),ft.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,D)};function E(T,N){let B=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ci(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(N,null,B,u,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(N,null,B,d,_,null)}function v(T,N,B,w){let M=null,D=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)M=D;else if(M=B.isPointLight===!0?c:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let rt=M.uuid,et=N.uuid,ht=l[rt];ht===void 0&&(ht={},l[rt]=ht);let ct=ht[et];ct===void 0&&(ct=M.clone(),ht[et]=ct,N.addEventListener("dispose",z)),M=ct}if(M.visible=N.visible,M.wireframe=N.wireframe,w===ii?M.side=N.shadowSide!==null?N.shadowSide:N.side:M.side=N.shadowSide!==null?N.shadowSide:f[N.side],M.alphaMap=N.alphaMap,M.alphaTest=N.alphaTest,M.map=N.map,M.clipShadows=N.clipShadows,M.clippingPlanes=N.clippingPlanes,M.clipIntersection=N.clipIntersection,M.displacementMap=N.displacementMap,M.displacementScale=N.displacementScale,M.displacementBias=N.displacementBias,M.wireframeLinewidth=N.wireframeLinewidth,M.linewidth=N.linewidth,B.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let rt=i.properties.get(M);rt.light=B}return M}function y(T,N,B,w,M){if(T.visible===!1)return;if(T.layers.test(N.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ii)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);let et=t.update(T),ht=T.material;if(Array.isArray(ht)){let ct=et.groups;for(let at=0,At=ct.length;at<At;at++){let ft=ct[at],pt=ht[ft.materialIndex];if(pt&&pt.visible){let mt=v(T,pt,w,M);T.onBeforeShadow(i,T,N,B,et,mt,ft),i.renderBufferDirect(B,null,et,mt,T,ft),T.onAfterShadow(i,T,N,B,et,mt,ft)}}}else if(ht.visible){let ct=v(T,ht,w,M);T.onBeforeShadow(i,T,N,B,et,ct,null),i.renderBufferDirect(B,null,et,ct,T,null),T.onAfterShadow(i,T,N,B,et,ct,null)}}let rt=T.children;for(let et=0,ht=rt.length;et<ht;et++)y(rt[et],N,B,w,M)}function z(T){T.target.removeEventListener("dispose",z);for(let B in l){let w=l[B],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var hg={[Fa]:Ua,[Na]:za,[Ba]:ka,[Ts]:Oa,[Ua]:Fa,[za]:Na,[ka]:Ba,[Oa]:Ts};function ug(i,t){function e(){let G=!1,Lt=new Be,_t=null,It=new Be(0,0,0,0);return{setMask:function(Vt){_t!==Vt&&!G&&(i.colorMask(Vt,Vt,Vt,Vt),_t=Vt)},setLocked:function(Vt){G=Vt},setClear:function(Vt,Gt,ue,be,ke){ke===!0&&(Vt*=be,Gt*=be,ue*=be),Lt.set(Vt,Gt,ue,be),It.equals(Lt)===!1&&(i.clearColor(Vt,Gt,ue,be),It.copy(Lt))},reset:function(){G=!1,_t=null,It.set(-1,0,0,0)}}}function n(){let G=!1,Lt=!1,_t=null,It=null,Vt=null;return{setReversed:function(Gt){if(Lt!==Gt){let ue=t.get("EXT_clip_control");Lt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);let be=Vt;Vt=null,this.setClear(be)}Lt=Gt},getReversed:function(){return Lt},setTest:function(Gt){Gt?ut(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Gt){_t!==Gt&&!G&&(i.depthMask(Gt),_t=Gt)},setFunc:function(Gt){if(Lt&&(Gt=hg[Gt]),It!==Gt){switch(Gt){case Fa:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Gt}},setLocked:function(Gt){G=Gt},setClear:function(Gt){Vt!==Gt&&(Lt&&(Gt=1-Gt),i.clearDepth(Gt),Vt=Gt)},reset:function(){G=!1,_t=null,It=null,Vt=null,Lt=!1}}}function s(){let G=!1,Lt=null,_t=null,It=null,Vt=null,Gt=null,ue=null,be=null,ke=null;return{setTest:function(Se){G||(Se?ut(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Se){Lt!==Se&&!G&&(i.stencilMask(Se),Lt=Se)},setFunc:function(Se,tn,Je){(_t!==Se||It!==tn||Vt!==Je)&&(i.stencilFunc(Se,tn,Je),_t=Se,It=tn,Vt=Je)},setOp:function(Se,tn,Je){(Gt!==Se||ue!==tn||be!==Je)&&(i.stencilOp(Se,tn,Je),Gt=Se,ue=tn,be=Je)},setLocked:function(Se){G=Se},setClear:function(Se){ke!==Se&&(i.clearStencil(Se),ke=Se)},reset:function(){G=!1,Lt=null,_t=null,It=null,Vt=null,Gt=null,ue=null,be=null,ke=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,v=null,y=null,z=null,T=null,N=new le(0,0,0),B=0,w=!1,M=null,D=null,rt=null,et=null,ht=null,ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,At=0,ft=i.getParameter(i.VERSION);ft.indexOf("WebGL")!==-1?(At=parseFloat(/^WebGL (\d)/.exec(ft)[1]),at=At>=1):ft.indexOf("OpenGL ES")!==-1&&(At=parseFloat(/^OpenGL ES (\d)/.exec(ft)[1]),at=At>=2);let pt=null,mt={},Rt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),St=new Be().fromArray(Rt),Y=new Be().fromArray(Ut);function H(G,Lt,_t,It){let Vt=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(G,Gt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<_t;ue++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(Lt+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return Gt}let K={};K[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(Ts),it(!1),xt(Tl),ut(i.CULL_FACE),A(Ti);function ut(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function lt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ot(G,Lt){return f[G]!==Lt?(i.bindFramebuffer(G,Lt),f[G]=Lt,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Lt),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Ct(G,Lt){let _t=d,It=!1;if(G){_t=u.get(Lt),_t===void 0&&(_t=[],u.set(Lt,_t));let Vt=G.textures;if(_t.length!==Vt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,ue=Vt.length;Gt<ue;Gt++)_t[Gt]=i.COLOR_ATTACHMENT0+Gt;_t.length=Vt.length,It=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,It=!0);It&&i.drawBuffers(_t)}function Pt(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let U={[Yi]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};U[Wu]=i.MIN,U[Xu]=i.MAX;let V={[Yu]:i.ZERO,[qu]:i.ONE,[Zu]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function A(G,Lt,_t,It,Vt,Gt,ue,be,ke,Se){if(G===Ti){_===!0&&(lt(i.BLEND),_=!1);return}if(_===!1&&(ut(i.BLEND),_=!0),G!==Hu){if(G!==m||Se!==w){if((p!==Yi||y!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,y=Yi),Se)switch(G){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}E=null,v=null,z=null,T=null,N.set(0,0,0),B=0,m=G,w=Se}return}Vt=Vt||Lt,Gt=Gt||_t,ue=ue||It,(Lt!==p||Vt!==y)&&(i.blendEquationSeparate(U[Lt],U[Vt]),p=Lt,y=Vt),(_t!==E||It!==v||Gt!==z||ue!==T)&&(i.blendFuncSeparate(V[_t],V[It],V[Gt],V[ue]),E=_t,v=It,z=Gt,T=ue),(be.equals(N)===!1||ke!==B)&&(i.blendColor(be.r,be.g,be.b,ke),N.copy(be),B=ke),m=G,w=!1}function gt(G,Lt){G.side===Dn?lt(i.CULL_FACE):ut(i.CULL_FACE);let _t=G.side===mn;Lt&&(_t=!_t),it(_t),G.blending===Ai&&G.transparent===!1?A(Ti):A(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let It=G.stencilWrite;a.setTest(It),It&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),vt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function xt(G){G!==zu?(ut(i.CULL_FACE),G!==D&&(G===Tl?i.cullFace(i.BACK):G===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),D=G}function tt(G){G!==rt&&(at&&i.lineWidth(G),rt=G)}function vt(G,Lt,_t){G?(ut(i.POLYGON_OFFSET_FILL),(et!==Lt||ht!==_t)&&(i.polygonOffset(Lt,_t),et=Lt,ht=_t)):lt(i.POLYGON_OFFSET_FILL)}function $(G){G?ut(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function b(G){G===void 0&&(G=i.TEXTURE0+ct-1),pt!==G&&(i.activeTexture(G),pt=G)}function x(G,Lt,_t){_t===void 0&&(pt===null?_t=i.TEXTURE0+ct-1:_t=pt);let It=mt[_t];It===void 0&&(It={type:void 0,texture:void 0},mt[_t]=It),(It.type!==G||It.texture!==Lt)&&(pt!==_t&&(i.activeTexture(_t),pt=_t),i.bindTexture(G,Lt||K[G]),It.type=G,It.texture=Lt)}function R(){let G=mt[pt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function L(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function C(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function P(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function F(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function I(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(G){St.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),St.copy(G))}function Q(G){Y.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Y.copy(G))}function yt(G,Lt){let _t=l.get(Lt);_t===void 0&&(_t=new WeakMap,l.set(Lt,_t));let It=_t.get(G);It===void 0&&(It=i.getUniformBlockIndex(Lt,G.name),_t.set(G,It))}function Dt(G,Lt){let It=l.get(Lt).get(G);c.get(Lt)!==It&&(i.uniformBlockBinding(Lt,It,G.__bindingPointIndex),c.set(Lt,It))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,mt={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,v=null,y=null,z=null,T=null,N=new le(0,0,0),B=0,w=!1,M=null,D=null,rt=null,et=null,ht=null,St.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:lt,bindFramebuffer:ot,drawBuffers:Ct,useProgram:Pt,setBlending:A,setMaterial:gt,setFlipSided:it,setCullFace:xt,setLineWidth:tt,setPolygonOffset:vt,setScissorTest:$,activeTexture:b,bindTexture:x,unbindTexture:R,compressedTexImage2D:L,compressedTexImage3D:O,texImage2D:I,texImage3D:q,updateUBOMapping:yt,uniformBlockBinding:Dt,texStorage2D:j,texStorage3D:F,texSubImage2D:C,texSubImage3D:J,compressedTexSubImage2D:nt,compressedTexSubImage3D:P,scissor:X,viewport:Q,reset:Wt}}function bh(i,t,e,n){let s=fg(n);switch(e){case Vh:return i*t;case Wh:return i*t;case Xh:return i*t*2;case ol:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case Yh:return i*t*2/s.components*s.byteLength;case cl:return i*t*2/s.components*s.byteLength;case Gh:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:case qa:return Math.max(i,16)*Math.max(t,8)/4;case Wa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ao:case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qh:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fg(i){switch(i){case ai:case zh:return{byteLength:1,components:1};case ar:case kh:case br:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case $i:case il:case qn:return{byteLength:4,components:1};case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return d?new OffscreenCanvas(b,x):ho("canvas")}function _(b,x,R){let L=1,O=$(b);if((O.width>R||O.height>R)&&(L=R/Math.max(O.width,O.height)),L<1)if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap||typeof VideoFrame!="undefined"&&b instanceof VideoFrame){let C=Math.floor(L*O.width),J=Math.floor(L*O.height);f===void 0&&(f=g(C,J));let nt=x?g(C,J):f;return nt.width=C,nt.height=J,nt.getContext("2d").drawImage(b,0,0,C,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+C+"x"+J+")."),nt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(b,x,R,L,O=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let C=x;if(x===i.RED&&(R===i.FLOAT&&(C=i.R32F),R===i.HALF_FLOAT&&(C=i.R16F),R===i.UNSIGNED_BYTE&&(C=i.R8)),x===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(C=i.R8UI),R===i.UNSIGNED_SHORT&&(C=i.R16UI),R===i.UNSIGNED_INT&&(C=i.R32UI),R===i.BYTE&&(C=i.R8I),R===i.SHORT&&(C=i.R16I),R===i.INT&&(C=i.R32I)),x===i.RG&&(R===i.FLOAT&&(C=i.RG32F),R===i.HALF_FLOAT&&(C=i.RG16F),R===i.UNSIGNED_BYTE&&(C=i.RG8)),x===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(C=i.RG8UI),R===i.UNSIGNED_SHORT&&(C=i.RG16UI),R===i.UNSIGNED_INT&&(C=i.RG32UI),R===i.BYTE&&(C=i.RG8I),R===i.SHORT&&(C=i.RG16I),R===i.INT&&(C=i.RG32I)),x===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(C=i.RGB8UI),R===i.UNSIGNED_SHORT&&(C=i.RGB16UI),R===i.UNSIGNED_INT&&(C=i.RGB32UI),R===i.BYTE&&(C=i.RGB8I),R===i.SHORT&&(C=i.RGB16I),R===i.INT&&(C=i.RGB32I)),x===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(C=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(C=i.RGBA16UI),R===i.UNSIGNED_INT&&(C=i.RGBA32UI),R===i.BYTE&&(C=i.RGBA8I),R===i.SHORT&&(C=i.RGBA16I),R===i.INT&&(C=i.RGBA32I)),x===i.RGB&&R===i.UNSIGNED_INT_5_9_9_9_REV&&(C=i.RGB9_E5),x===i.RGBA){let J=O?ko:Re.getTransfer(L);R===i.FLOAT&&(C=i.RGBA32F),R===i.HALF_FLOAT&&(C=i.RGBA16F),R===i.UNSIGNED_BYTE&&(C=J===Ue?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(C=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(C=i.RGB5_A1)}return(C===i.R16F||C===i.R32F||C===i.RG16F||C===i.RG32F||C===i.RGBA16F||C===i.RGBA32F)&&t.get("EXT_color_buffer_float"),C}function y(b,x){let R;return b?x===null||x===$i||x===Cs?R=i.DEPTH24_STENCIL8:x===qn?R=i.DEPTH32F_STENCIL8:x===ar&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===$i||x===Cs?R=i.DEPTH_COMPONENT24:x===qn?R=i.DEPTH_COMPONENT32F:x===ar&&(R=i.DEPTH_COMPONENT16),R}function z(b,x){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Tn&&b.minFilter!==Yn?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function T(b){let x=b.target;x.removeEventListener("dispose",T),B(x),x.isVideoTexture&&h.delete(x)}function N(b){let x=b.target;x.removeEventListener("dispose",N),M(x)}function B(b){let x=n.get(b);if(x.__webglInit===void 0)return;let R=b.source,L=u.get(R);if(L){let O=L[x.__cacheKey];O.usedTimes--,O.usedTimes===0&&w(b),Object.keys(L).length===0&&u.delete(R)}n.remove(b)}function w(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let R=b.source,L=u.get(R);delete L[x.__cacheKey],o.memory.textures--}function M(b){let x=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(x.__webglFramebuffer[L]))for(let O=0;O<x.__webglFramebuffer[L].length;O++)i.deleteFramebuffer(x.__webglFramebuffer[L][O]);else i.deleteFramebuffer(x.__webglFramebuffer[L]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[L])}else{if(Array.isArray(x.__webglFramebuffer))for(let L=0;L<x.__webglFramebuffer.length;L++)i.deleteFramebuffer(x.__webglFramebuffer[L]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let L=0;L<x.__webglColorRenderbuffer.length;L++)x.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[L]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let R=b.textures;for(let L=0,O=R.length;L<O;L++){let C=n.get(R[L]);C.__webglTexture&&(i.deleteTexture(C.__webglTexture),o.memory.textures--),n.remove(R[L])}n.remove(b)}let D=0;function rt(){D=0}function et(){let b=D;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),D+=1,b}function ht(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function ct(b,x){let R=n.get(b);if(b.isVideoTexture&&tt(b),b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){let L=b.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(R,b,x);return}}e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+x)}function at(b,x){let R=n.get(b);if(b.version>0&&R.__version!==b.version){Y(R,b,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+x)}function At(b,x){let R=n.get(b);if(b.version>0&&R.__version!==b.version){Y(R,b,x);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+x)}function ft(b,x){let R=n.get(b);if(b.version>0&&R.__version!==b.version){H(R,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+x)}let pt={[Di]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},mt={[Tn]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},Rt={[gf]:i.NEVER,[Ef]:i.ALWAYS,[xf]:i.LESS,[Jh]:i.LEQUAL,[_f]:i.EQUAL,[Mf]:i.GEQUAL,[yf]:i.GREATER,[vf]:i.NOTEQUAL};function Ut(b,x){if(x.type===qn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Yn||x.magFilter===$o||x.magFilter===Rr||x.magFilter===Ji||x.minFilter===Yn||x.minFilter===$o||x.minFilter===Rr||x.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,pt[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,pt[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,pt[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,mt[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,mt[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tn||x.minFilter!==Rr&&x.minFilter!==Ji||x.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function St(b,x){let R=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",T));let L=x.source,O=u.get(L);O===void 0&&(O={},u.set(L,O));let C=ht(x);if(C!==b.__cacheKey){O[C]===void 0&&(O[C]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),O[C].usedTimes++;let J=O[b.__cacheKey];J!==void 0&&(O[b.__cacheKey].usedTimes--,J.usedTimes===0&&w(x)),b.__cacheKey=C,b.__webglTexture=O[C].texture}return R}function Y(b,x,R){let L=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(L=i.TEXTURE_3D);let O=St(b,x),C=x.source;e.bindTexture(L,b.__webglTexture,i.TEXTURE0+R);let J=n.get(C);if(C.version!==J.__version||O===!0){e.activeTexture(i.TEXTURE0+R);let nt=Re.getPrimaries(Re.workingColorSpace),P=x.colorSpace===Si?null:Re.getPrimaries(x.colorSpace),j=x.colorSpace===Si||nt===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let F=_(x.image,!1,s.maxTextureSize);F=vt(x,F);let I=r.convert(x.format,x.colorSpace),q=r.convert(x.type),X=v(x.internalFormat,I,q,x.colorSpace,x.isVideoTexture);Ut(L,x);let Q,yt=x.mipmaps,Dt=x.isVideoTexture!==!0,Wt=J.__version===void 0||O===!0,G=C.dataReady,Lt=z(x,F);if(x.isDepthTexture)X=y(x.format===Is,x.type),Wt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,X,F.width,F.height):e.texImage2D(i.TEXTURE_2D,0,X,F.width,F.height,0,I,q,null));else if(x.isDataTexture)if(yt.length>0){Dt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Lt,X,yt[0].width,yt[0].height);for(let _t=0,It=yt.length;_t<It;_t++)Q=yt[_t],Dt?G&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Q.width,Q.height,I,q,Q.data):e.texImage2D(i.TEXTURE_2D,_t,X,Q.width,Q.height,0,I,q,Q.data);x.generateMipmaps=!1}else Dt?(Wt&&e.texStorage2D(i.TEXTURE_2D,Lt,X,F.width,F.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,I,q,F.data)):e.texImage2D(i.TEXTURE_2D,0,X,F.width,F.height,0,I,q,F.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Dt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,X,yt[0].width,yt[0].height,F.depth);for(let _t=0,It=yt.length;_t<It;_t++)if(Q=yt[_t],x.format!==kn)if(I!==null)if(Dt){if(G)if(x.layerUpdates.size>0){let Vt=bh(Q.width,Q.height,x.format,x.type);for(let Gt of x.layerUpdates){let ue=Q.data.subarray(Gt*Vt/Q.data.BYTES_PER_ELEMENT,(Gt+1)*Vt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Gt,Q.width,Q.height,1,I,ue)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Q.width,Q.height,F.depth,I,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,X,Q.width,Q.height,F.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Q.width,Q.height,F.depth,I,q,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,X,Q.width,Q.height,F.depth,0,I,q,Q.data)}else{Dt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Lt,X,yt[0].width,yt[0].height);for(let _t=0,It=yt.length;_t<It;_t++)Q=yt[_t],x.format!==kn?I!==null?Dt?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Q.width,Q.height,I,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,X,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?G&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Q.width,Q.height,I,q,Q.data):e.texImage2D(i.TEXTURE_2D,_t,X,Q.width,Q.height,0,I,q,Q.data)}else if(x.isDataArrayTexture)if(Dt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,X,F.width,F.height,F.depth),G)if(x.layerUpdates.size>0){let _t=bh(F.width,F.height,x.format,x.type);for(let It of x.layerUpdates){let Vt=F.data.subarray(It*_t/F.data.BYTES_PER_ELEMENT,(It+1)*_t/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,F.width,F.height,1,I,q,Vt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,I,q,F.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,X,F.width,F.height,F.depth,0,I,q,F.data);else if(x.isData3DTexture)Dt?(Wt&&e.texStorage3D(i.TEXTURE_3D,Lt,X,F.width,F.height,F.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,I,q,F.data)):e.texImage3D(i.TEXTURE_3D,0,X,F.width,F.height,F.depth,0,I,q,F.data);else if(x.isFramebufferTexture){if(Wt)if(Dt)e.texStorage2D(i.TEXTURE_2D,Lt,X,F.width,F.height);else{let _t=F.width,It=F.height;for(let Vt=0;Vt<Lt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,X,_t,It,0,I,q,null),_t>>=1,It>>=1}}else if(yt.length>0){if(Dt&&Wt){let _t=$(yt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,X,_t.width,_t.height)}for(let _t=0,It=yt.length;_t<It;_t++)Q=yt[_t],Dt?G&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,I,q,Q):e.texImage2D(i.TEXTURE_2D,_t,X,I,q,Q);x.generateMipmaps=!1}else if(Dt){if(Wt){let _t=$(F);e.texStorage2D(i.TEXTURE_2D,Lt,X,_t.width,_t.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,I,q,F)}else e.texImage2D(i.TEXTURE_2D,0,X,I,q,F);m(x)&&p(L),J.__version=C.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function H(b,x,R){if(x.image.length!==6)return;let L=St(b,x),O=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+R);let C=n.get(O);if(O.version!==C.__version||L===!0){e.activeTexture(i.TEXTURE0+R);let J=Re.getPrimaries(Re.workingColorSpace),nt=x.colorSpace===Si?null:Re.getPrimaries(x.colorSpace),P=x.colorSpace===Si||J===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let j=x.isCompressedTexture||x.image[0].isCompressedTexture,F=x.image[0]&&x.image[0].isDataTexture,I=[];for(let It=0;It<6;It++)!j&&!F?I[It]=_(x.image[It],!0,s.maxCubemapSize):I[It]=F?x.image[It].image:x.image[It],I[It]=vt(x,I[It]);let q=I[0],X=r.convert(x.format,x.colorSpace),Q=r.convert(x.type),yt=v(x.internalFormat,X,Q,x.colorSpace),Dt=x.isVideoTexture!==!0,Wt=C.__version===void 0||L===!0,G=O.dataReady,Lt=z(x,q);Ut(i.TEXTURE_CUBE_MAP,x);let _t;if(j){Dt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,yt,q.width,q.height);for(let It=0;It<6;It++){_t=I[It].mipmaps;for(let Vt=0;Vt<_t.length;Vt++){let Gt=_t[Vt];x.format!==kn?X!==null?Dt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Vt,0,0,Gt.width,Gt.height,X,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Vt,yt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Vt,0,0,Gt.width,Gt.height,X,Q,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Vt,yt,Gt.width,Gt.height,0,X,Q,Gt.data)}}}else{if(_t=x.mipmaps,Dt&&Wt){_t.length>0&&Lt++;let It=$(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,yt,It.width,It.height)}for(let It=0;It<6;It++)if(F){Dt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,I[It].width,I[It].height,X,Q,I[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,yt,I[It].width,I[It].height,0,X,Q,I[It].data);for(let Vt=0;Vt<_t.length;Vt++){let ue=_t[Vt].image[It].image;Dt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Vt+1,0,0,ue.width,ue.height,X,Q,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Vt+1,yt,ue.width,ue.height,0,X,Q,ue.data)}}else{Dt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,X,Q,I[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,yt,X,Q,I[It]);for(let Vt=0;Vt<_t.length;Vt++){let Gt=_t[Vt];Dt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Vt+1,0,0,X,Q,Gt.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Vt+1,yt,X,Q,Gt.image[It])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),C.__version=O.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function K(b,x,R,L,O,C){let J=r.convert(R.format,R.colorSpace),nt=r.convert(R.type),P=v(R.internalFormat,J,nt,R.colorSpace),j=n.get(x),F=n.get(R);if(F.__renderTarget=x,!j.__hasExternalTextures){let I=Math.max(1,x.width>>C),q=Math.max(1,x.height>>C);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?e.texImage3D(O,C,P,I,q,x.depth,0,J,nt,null):e.texImage2D(O,C,P,I,q,0,J,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),xt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,O,F.__webglTexture,0,it(x)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,O,F.__webglTexture,C),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(b,x,R){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let L=x.depthTexture,O=L&&L.isDepthTexture?L.type:null,C=y(x.stencilBuffer,O),J=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=it(x);xt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,C,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,C,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,C,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,b)}else{let L=x.textures;for(let O=0;O<L.length;O++){let C=L[O],J=r.convert(C.format,C.colorSpace),nt=r.convert(C.type),P=v(C.internalFormat,J,nt,C.colorSpace),j=it(x);R&&xt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,x.width,x.height):xt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,P,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,P,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=n.get(x.depthTexture);L.__renderTarget=x,(!L.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ct(x.depthTexture,0);let O=L.__webglTexture,C=it(x);if(x.depthTexture.format===bs)xt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0);else if(x.depthTexture.format===Is)xt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function ot(b){let x=n.get(b),R=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let L=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),L){let O=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,L.removeEventListener("dispose",O)};L.addEventListener("dispose",O),x.__depthDisposeCallback=O}x.__boundDepthTexture=L}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");lt(x.__webglFramebuffer,b)}else if(R){x.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[L]),x.__webglDepthbuffer[L]===void 0)x.__webglDepthbuffer[L]=i.createRenderbuffer(),ut(x.__webglDepthbuffer[L],b,!1);else{let O=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=x.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,C)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ut(x.__webglDepthbuffer,b,!1);else{let L=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,O)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(b,x,R){let L=n.get(b);x!==void 0&&K(L.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&ot(b)}function Pt(b){let x=b.texture,R=n.get(b),L=n.get(x);b.addEventListener("dispose",N);let O=b.textures,C=b.isWebGLCubeRenderTarget===!0,J=O.length>1;if(J||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=x.version,o.memory.textures++),C){R.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(x.mipmaps&&x.mipmaps.length>0){R.__webglFramebuffer[nt]=[];for(let P=0;P<x.mipmaps.length;P++)R.__webglFramebuffer[nt][P]=i.createFramebuffer()}else R.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){R.__webglFramebuffer=[];for(let nt=0;nt<x.mipmaps.length;nt++)R.__webglFramebuffer[nt]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(J)for(let nt=0,P=O.length;nt<P;nt++){let j=n.get(O[nt]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&xt(b)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let nt=0;nt<O.length;nt++){let P=O[nt];R.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[nt]);let j=r.convert(P.format,P.colorSpace),F=r.convert(P.type),I=v(P.internalFormat,j,F,P.colorSpace,b.isXRRenderTarget===!0),q=it(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,R.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(R.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(C){e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,x);for(let nt=0;nt<6;nt++)if(x.mipmaps&&x.mipmaps.length>0)for(let P=0;P<x.mipmaps.length;P++)K(R.__webglFramebuffer[nt][P],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,P);else K(R.__webglFramebuffer[nt],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(J){for(let nt=0,P=O.length;nt<P;nt++){let j=O[nt],F=n.get(j);e.bindTexture(i.TEXTURE_2D,F.__webglTexture),Ut(i.TEXTURE_2D,j),K(R.__webglFramebuffer,b,j,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,0),m(j)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(nt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,L.__webglTexture),Ut(nt,x),x.mipmaps&&x.mipmaps.length>0)for(let P=0;P<x.mipmaps.length;P++)K(R.__webglFramebuffer[P],b,x,i.COLOR_ATTACHMENT0,nt,P);else K(R.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,nt,0);m(x)&&p(nt),e.unbindTexture()}b.depthBuffer&&ot(b)}function U(b){let x=b.textures;for(let R=0,L=x.length;R<L;R++){let O=x[R];if(m(O)){let C=E(b),J=n.get(O).__webglTexture;e.bindTexture(C,J),p(C),e.unbindTexture()}}}let V=[],A=[];function gt(b){if(b.samples>0){if(xt(b)===!1){let x=b.textures,R=b.width,L=b.height,O=i.COLOR_BUFFER_BIT,C=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(b),nt=x.length>1;if(nt)for(let P=0;P<x.length;P++)e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let P=0;P<x.length;P++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[P]);let j=n.get(x[P]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,R,L,0,0,R,L,O,i.NEAREST),c===!0&&(V.length=0,A.length=0,V.push(i.COLOR_ATTACHMENT0+P),b.depthBuffer&&b.resolveDepthBuffer===!1&&(V.push(C),A.push(C),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let P=0;P<x.length;P++){e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,J.__webglColorRenderbuffer[P]);let j=n.get(x[P]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.TEXTURE_2D,j,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function it(b){return Math.min(s.maxSamples,b.samples)}function xt(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function tt(b){let x=o.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function vt(b,x){let R=b.colorSpace,L=b.format,O=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||R!==zs&&R!==Si&&(Re.getTransfer(R)===Ue?(L!==kn||O!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),x}function $(b){return typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame!="undefined"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=rt,this.setTexture2D=ct,this.setTexture2DArray=at,this.setTexture3D=At,this.setTextureCube=ft,this.rebindTextures=Ct,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=K,this.useMultisampledRTT=xt}function pg(i,t){function e(n,s=Si){let r,o=Re.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.BYTE;if(n===kh)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===br)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===kn)return i.RGBA;if(n===Wh)return i.LUMINANCE;if(n===Xh)return i.LUMINANCE_ALPHA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===al)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===Ya||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ja)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===uc||n===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===dc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dc=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ge=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $n({vertexShader:gg,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,_=new Lc,m=e.getContextAttributes(),p=null,E=null,v=[],y=[],z=new Ht,T=null,N=new pn;N.viewport=new Be;let B=new pn;B.viewport=new Be;let w=[N,B],M=new Dc,D=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let H=v[Y];return H===void 0&&(H=new sr,v[Y]=H),H.getTargetRaySpace()},this.getControllerGrip=function(Y){let H=v[Y];return H===void 0&&(H=new sr,v[Y]=H),H.getGripSpace()},this.getHand=function(Y){let H=v[Y];return H===void 0&&(H=new sr,v[Y]=H),H.getHandSpace()};function et(Y){let H=y.indexOf(Y.inputSource);if(H===-1)return;let K=v[H];K!==void 0&&(K.update(Y.inputSource,Y.frame,l||o),K.dispatchEvent({type:Y.type,data:Y.inputSource}))}function ht(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",ht),s.removeEventListener("inputsourceschange",ct);for(let Y=0;Y<v.length;Y++){let H=y[Y];H!==null&&(y[Y]=null,v[Y].disconnect(H))}D=null,rt=null,_.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,E=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",ht),s.addEventListener("inputsourceschange",ct),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let H={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new ci(d.framebufferWidth,d.framebufferHeight,{format:kn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let H=null,K=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=m.stencil?Is:bs,K=m.stencil?Cs:$i);let lt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new ci(u.textureWidth,u.textureHeight,{format:kn,type:ai,depthTexture:new vo(u.textureWidth,u.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ct(Y){for(let H=0;H<Y.removed.length;H++){let K=Y.removed[H],ut=y.indexOf(K);ut>=0&&(y[ut]=null,v[ut].disconnect(K))}for(let H=0;H<Y.added.length;H++){let K=Y.added[H],ut=y.indexOf(K);if(ut===-1){for(let ot=0;ot<v.length;ot++)if(ot>=y.length){y.push(K),ut=ot;break}else if(y[ot]===null){y[ot]=K,ut=ot;break}if(ut===-1)break}let lt=v[ut];lt&&lt.connect(K)}}let at=new k,At=new k;function ft(Y,H,K){at.setFromMatrixPosition(H.matrixWorld),At.setFromMatrixPosition(K.matrixWorld);let ut=at.distanceTo(At),lt=H.projectionMatrix.elements,ot=K.projectionMatrix.elements,Ct=lt[14]/(lt[10]-1),Pt=lt[14]/(lt[10]+1),U=(lt[9]+1)/lt[5],V=(lt[9]-1)/lt[5],A=(lt[8]-1)/lt[0],gt=(ot[8]+1)/ot[0],it=Ct*A,xt=Ct*gt,tt=ut/(-A+gt),vt=tt*-A;if(H.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(vt),Y.translateZ(tt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),lt[10]===-1)Y.projectionMatrix.copy(H.projectionMatrix),Y.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let $=Ct+tt,b=Pt+tt,x=it-vt,R=xt+(ut-vt),L=U*Pt/b*$,O=V*Pt/b*$;Y.projectionMatrix.makePerspective(x,R,L,O,$,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function pt(Y,H){H===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(H.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let H=Y.near,K=Y.far;_.texture!==null&&(_.depthNear>0&&(H=_.depthNear),_.depthFar>0&&(K=_.depthFar)),M.near=B.near=N.near=H,M.far=B.far=N.far=K,(D!==M.near||rt!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,rt=M.far),N.layers.mask=Y.layers.mask|2,B.layers.mask=Y.layers.mask|4,M.layers.mask=N.layers.mask|B.layers.mask;let ut=Y.parent,lt=M.cameras;pt(M,ut);for(let ot=0;ot<lt.length;ot++)pt(lt[ot],ut);lt.length===2?ft(M,N,B):M.projectionMatrix.copy(N.projectionMatrix),mt(Y,M,ut)};function mt(Y,H,K){K===null?Y.matrix.copy(H.matrixWorld):(Y.matrix.copy(K.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(H.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(H.projectionMatrix),Y.projectionMatrixInverse.copy(H.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_c*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Rt=null;function Ut(Y,H){if(h=H.getViewerPose(l||o),g=H,h!==null){let K=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let ut=!1;K.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let ot=0;ot<K.length;ot++){let Ct=K[ot],Pt=null;if(d!==null)Pt=d.getViewport(Ct);else{let V=f.getViewSubImage(u,Ct);Pt=V.viewport,ot===0&&(t.setRenderTargetTextures(E,V.colorTexture,u.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(E))}let U=w[ot];U===void 0&&(U=new pn,U.layers.enable(ot),U.viewport=new Be,w[ot]=U),U.matrix.fromArray(Ct.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Ct.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),ot===0&&(M.matrix.copy(U.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(U)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")){let ot=f.getDepthInformation(K[0]);ot&&ot.isValid&&ot.texture&&_.init(t,ot,s.renderState)}}for(let K=0;K<v.length;K++){let ut=y[K],lt=v[K];ut!==null&&lt!==void 0&&lt.update(ut,H,l||o)}Rt&&Rt(Y,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let St=new Qh;St.setAnimationLoop(Ut),this.setAnimationLoop=function(Y){Rt=Y},this.dispose=function(){}}},Wi=new Jn,_g=new De;function yg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),v=E.envMap,y=E.envMapRotation;v&&(m.envMap.value=v,Wi.copy(y),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Wi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,v){let y=v.program;n.uniformBlockBinding(E,y)}function l(E,v){let y=s[E.id];y===void 0&&(g(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",m));let z=v.program;n.updateUBOMapping(E,z);let T=t.render.frame;r[E.id]!==T&&(u(E),r[E.id]=T)}function h(E){let v=f();E.__bindingPointIndex=v;let y=i.createBuffer(),z=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,z,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let v=s[E.id],y=E.uniforms,z=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,N=y.length;T<N;T++){let B=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,M=B.length;w<M;w++){let D=B[w];if(d(D,T,w,z)===!0){let rt=D.__offset,et=Array.isArray(D.value)?D.value:[D.value],ht=0;for(let ct=0;ct<et.length;ct++){let at=et[ct],At=_(at);typeof at=="number"||typeof at=="boolean"?(D.__data[0]=at,i.bufferSubData(i.UNIFORM_BUFFER,rt+ht,D.__data)):at.isMatrix3?(D.__data[0]=at.elements[0],D.__data[1]=at.elements[1],D.__data[2]=at.elements[2],D.__data[3]=0,D.__data[4]=at.elements[3],D.__data[5]=at.elements[4],D.__data[6]=at.elements[5],D.__data[7]=0,D.__data[8]=at.elements[6],D.__data[9]=at.elements[7],D.__data[10]=at.elements[8],D.__data[11]=0):(at.toArray(D.__data,ht),ht+=At.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,rt,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,v,y,z){let T=E.value,N=v+"_"+y;if(z[N]===void 0)return typeof T=="number"||typeof T=="boolean"?z[N]=T:z[N]=T.clone(),!0;{let B=z[N];if(typeof T=="number"||typeof T=="boolean"){if(B!==T)return z[N]=T,!0}else if(B.equals(T)===!1)return B.copy(T),!0}return!1}function g(E){let v=E.uniforms,y=0,z=16;for(let N=0,B=v.length;N<B;N++){let w=Array.isArray(v[N])?v[N]:[v[N]];for(let M=0,D=w.length;M<D;M++){let rt=w[M],et=Array.isArray(rt.value)?rt.value:[rt.value];for(let ht=0,ct=et.length;ht<ct;ht++){let at=et[ht],At=_(at),ft=y%z,pt=ft%At.boundary,mt=ft+pt;y+=pt,mt!==0&&z-mt<At.storage&&(y+=z-mt),rt.__data=new Float32Array(At.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=y,y+=At.storage}}}let T=y%z;return T>0&&(y+=z-T),E.__size=y,E.__cache={},this}function _(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function m(E){let v=E.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Mo=class{constructor(t={}){let{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,E=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=Ri,this.toneMappingExposure=1;let y=this,z=!1,T=0,N=0,B=null,w=-1,M=null,D=new Be,rt=new Be,et=null,ht=new le(0),ct=0,at=e.width,At=e.height,ft=1,pt=null,mt=null,Rt=new Be(0,0,at,At),Ut=new Be(0,0,at,At),St=!1,Y=new lr,H=!1,K=!1,ut=new De,lt=new De,ot=new k,Ct=new Be,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},U=!1;function V(){return B===null?ft:1}let A=n;function gt(S,Z){return e.getContext(S,Z)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jc}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),A===null){let Z="webgl2";if(A=gt(Z,S),A===null)throw gt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let it,xt,tt,vt,$,b,x,R,L,O,C,J,nt,P,j,F,I,q,X,Q,yt,Dt,Wt,G;function Lt(){it=new N0(A),it.init(),Dt=new pg(A,it),xt=new I0(A,it,t,Dt),tt=new ug(A,it),xt.reverseDepthBuffer&&u&&tt.buffers.depth.setReversed(!0),vt=new z0(A),$=new jm,b=new dg(A,it,tt,$,xt,Dt,vt),x=new D0(y),R=new U0(y),L=new Yf(A),Wt=new R0(A,L),O=new B0(A,L,vt,Wt),C=new H0(A,O,L,vt),X=new k0(A,xt,b),F=new P0($),J=new Km(y,x,R,it,xt,Wt,F),nt=new yg(y,$),P=new tg,j=new og(it),q=new A0(y,x,R,tt,C,d,c),I=new lg(y,C,xt),G=new vg(A,vt,xt,tt),Q=new C0(A,it,vt),yt=new O0(A,it,vt),vt.programs=J.programs,y.capabilities=xt,y.extensions=it,y.properties=$,y.renderLists=P,y.shadowMap=I,y.state=tt,y.info=vt}Lt();let _t=new Fc(y,A);this.xr=_t,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let S=it.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=it.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(S){S!==void 0&&(ft=S,this.setSize(at,At,!1))},this.getSize=function(S){return S.set(at,At)},this.setSize=function(S,Z,Mt=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}at=S,At=Z,e.width=Math.floor(S*ft),e.height=Math.floor(Z*ft),Mt===!0&&(e.style.width=S+"px",e.style.height=Z+"px"),this.setViewport(0,0,S,Z)},this.getDrawingBufferSize=function(S){return S.set(at*ft,At*ft).floor()},this.setDrawingBufferSize=function(S,Z,Mt){at=S,At=Z,ft=Mt,e.width=Math.floor(S*Mt),e.height=Math.floor(Z*Mt),this.setViewport(0,0,S,Z)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(Rt)},this.setViewport=function(S,Z,Mt,wt){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,Z,Mt,wt),tt.viewport(D.copy(Rt).multiplyScalar(ft).round())},this.getScissor=function(S){return S.copy(Ut)},this.setScissor=function(S,Z,Mt,wt){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,Z,Mt,wt),tt.scissor(rt.copy(Ut).multiplyScalar(ft).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(S){tt.setScissorTest(St=S)},this.setOpaqueSort=function(S){pt=S},this.setTransparentSort=function(S){mt=S},this.getClearColor=function(S){return S.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor.apply(q,arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha.apply(q,arguments)},this.clear=function(S=!0,Z=!0,Mt=!0){let wt=0;if(S){let dt=!1;if(B!==null){let Xt=B.texture.format;dt=Xt===ll||Xt===cl||Xt===al}if(dt){let Xt=B.texture.type,Zt=Xt===ai||Xt===$i||Xt===ar||Xt===Cs||Xt===sl||Xt===rl,ne=q.getClearColor(),se=q.getClearAlpha(),pe=ne.r,_e=ne.g,re=ne.b;Zt?(g[0]=pe,g[1]=_e,g[2]=re,g[3]=se,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=pe,_[1]=_e,_[2]=re,_[3]=se,A.clearBufferiv(A.COLOR,0,_))}else wt|=A.COLOR_BUFFER_BIT}Z&&(wt|=A.DEPTH_BUFFER_BIT),Mt&&(wt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(wt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),P.dispose(),j.dispose(),$.dispose(),x.dispose(),R.dispose(),C.dispose(),Wt.dispose(),G.dispose(),J.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Wn),_t.removeEventListener("sessionend",In),un.stop()};function It(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let S=vt.autoReset,Z=I.enabled,Mt=I.autoUpdate,wt=I.needsUpdate,dt=I.type;Lt(),vt.autoReset=S,I.enabled=Z,I.autoUpdate=Mt,I.needsUpdate=wt,I.type=dt}function Gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ue(S){let Z=S.target;Z.removeEventListener("dispose",ue),be(Z)}function be(S){ke(S),$.remove(S)}function ke(S){let Z=$.get(S).programs;Z!==void 0&&(Z.forEach(function(Mt){J.releaseProgram(Mt)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,Z,Mt,wt,dt,Xt){Z===null&&(Z=Pt);let Zt=dt.isMesh&&dt.matrixWorld.determinant()<0,ne=qt(S,Z,Mt,wt,dt);tt.setMaterial(wt,Zt);let se=Mt.index,pe=1;if(wt.wireframe===!0){if(se=O.getWireframeAttribute(Mt),se===void 0)return;pe=2}let _e=Mt.drawRange,re=Mt.attributes.position,Te=_e.start*pe,Fe=(_e.start+_e.count)*pe;Xt!==null&&(Te=Math.max(Te,Xt.start*pe),Fe=Math.min(Fe,(Xt.start+Xt.count)*pe)),se!==null?(Te=Math.max(Te,0),Fe=Math.min(Fe,se.count)):re!=null&&(Te=Math.max(Te,0),Fe=Math.min(Fe,re.count));let W=Fe-Te;if(W<0||W===1/0)return;Wt.setup(dt,wt,ne,Mt,se);let Tt,Et=Q;if(se!==null&&(Tt=L.get(se),Et=yt,Et.setIndex(Tt)),dt.isMesh)wt.wireframe===!0?(tt.setLineWidth(wt.wireframeLinewidth*V()),Et.setMode(A.LINES)):Et.setMode(A.TRIANGLES);else if(dt.isLine){let bt=wt.linewidth;bt===void 0&&(bt=1),tt.setLineWidth(bt*V()),dt.isLineSegments?Et.setMode(A.LINES):dt.isLineLoop?Et.setMode(A.LINE_LOOP):Et.setMode(A.LINE_STRIP)}else dt.isPoints?Et.setMode(A.POINTS):dt.isSprite&&Et.setMode(A.TRIANGLES);if(dt.isBatchedMesh)if(dt._multiDrawInstances!==null)Et.renderMultiDrawInstances(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount,dt._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Et.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let bt=dt._multiDrawStarts,Bt=dt._multiDrawCounts,kt=dt._multiDrawCount,ee=se?L.get(se).bytesPerElement:1,ae=$.get(wt).currentProgram.getUniforms();for(let ve=0;ve<kt;ve++)ae.setValue(A,"_gl_DrawID",ve),Et.render(bt[ve]/ee,Bt[ve])}else if(dt.isInstancedMesh)Et.renderInstances(Te,W,dt.count);else if(Mt.isInstancedBufferGeometry){let bt=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,Bt=Math.min(Mt.instanceCount,bt);Et.renderInstances(Te,W,Bt)}else Et.render(Te,W)};function Se(S,Z,Mt){S.transparent===!0&&S.side===Dn&&S.forceSinglePass===!1?(S.side=mn,S.needsUpdate=!0,Ot(S,Z,Mt),S.side=Ii,S.needsUpdate=!0,Ot(S,Z,Mt),S.side=Dn):Ot(S,Z,Mt)}this.compile=function(S,Z,Mt=null){Mt===null&&(Mt=S),p=j.get(Mt),p.init(Z),v.push(p),Mt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(Z.layers)&&(p.pushLight(dt),dt.castShadow&&p.pushShadow(dt))}),S!==Mt&&S.traverseVisible(function(dt){dt.isLight&&dt.layers.test(Z.layers)&&(p.pushLight(dt),dt.castShadow&&p.pushShadow(dt))}),p.setupLights();let wt=new Set;return S.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Xt=dt.material;if(Xt)if(Array.isArray(Xt))for(let Zt=0;Zt<Xt.length;Zt++){let ne=Xt[Zt];Se(ne,Mt,dt),wt.add(ne)}else Se(Xt,Mt,dt),wt.add(Xt)}),v.pop(),p=null,wt},this.compileAsync=function(S,Z,Mt=null){let wt=this.compile(S,Z,Mt);return new Promise(dt=>{function Xt(){if(wt.forEach(function(Zt){$.get(Zt).currentProgram.isReady()&&wt.delete(Zt)}),wt.size===0){dt(S);return}setTimeout(Xt,10)}it.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let tn=null;function Je(S){tn&&tn(S)}function Wn(){un.stop()}function In(){un.start()}let un=new Qh;un.setAnimationLoop(Je),typeof self!="undefined"&&un.setContext(self),this.setAnimationLoop=function(S){tn=S,_t.setAnimationLoop(S),S===null?un.stop():un.start()},_t.addEventListener("sessionstart",Wn),_t.addEventListener("sessionend",In),this.render=function(S,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(Z),Z=_t.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,Z,B),p=j.get(S,v.length),p.init(Z),v.push(p),lt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Y.setFromProjectionMatrix(lt),K=this.localClippingEnabled,H=F.init(this.clippingPlanes,K),m=P.get(S,E.length),m.init(),E.push(m),_t.enabled===!0&&_t.isPresenting===!0){let Xt=y.xr.getDepthSensingMesh();Xt!==null&&Nt(Xt,Z,-1/0,y.sortObjects)}Nt(S,Z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(pt,mt),U=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,U&&q.addToRenderList(m,S),this.info.render.frame++,H===!0&&F.beginShadows();let Mt=p.state.shadowsArray;I.render(Mt,S,Z),H===!0&&F.endShadows(),this.info.autoReset===!0&&this.info.reset();let wt=m.opaque,dt=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let Xt=Z.cameras;if(dt.length>0)for(let Zt=0,ne=Xt.length;Zt<ne;Zt++){let se=Xt[Zt];fe(wt,dt,S,se)}U&&q.render(S);for(let Zt=0,ne=Xt.length;Zt<ne;Zt++){let se=Xt[Zt];$t(m,S,se,se.viewport)}}else dt.length>0&&fe(wt,dt,S,Z),U&&q.render(S),$t(m,S,Z);B!==null&&(b.updateMultisampleRenderTarget(B),b.updateRenderTargetMipmap(B)),S.isScene===!0&&S.onAfterRender(y,S,Z),Wt.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],H===!0&&F.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Nt(S,Z,Mt,wt){if(S.visible===!1)return;if(S.layers.test(Z.layers)){if(S.isGroup)Mt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(Z);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){wt&&Ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(lt);let Zt=C.update(S),ne=S.material;ne.visible&&m.push(S,Zt,ne,Mt,Ct.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){let Zt=C.update(S),ne=S.material;if(wt&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ct.copy(S.boundingSphere.center)):(Zt.boundingSphere===null&&Zt.computeBoundingSphere(),Ct.copy(Zt.boundingSphere.center)),Ct.applyMatrix4(S.matrixWorld).applyMatrix4(lt)),Array.isArray(ne)){let se=Zt.groups;for(let pe=0,_e=se.length;pe<_e;pe++){let re=se[pe],Te=ne[re.materialIndex];Te&&Te.visible&&m.push(S,Zt,Te,Mt,Ct.z,re)}}else ne.visible&&m.push(S,Zt,ne,Mt,Ct.z,null)}}let Xt=S.children;for(let Zt=0,ne=Xt.length;Zt<ne;Zt++)Nt(Xt[Zt],Z,Mt,wt)}function $t(S,Z,Mt,wt){let dt=S.opaque,Xt=S.transmissive,Zt=S.transparent;p.setupLightsView(Mt),H===!0&&F.setGlobalState(y.clippingPlanes,Mt),wt&&tt.viewport(D.copy(wt)),dt.length>0&&st(dt,Z,Mt),Xt.length>0&&st(Xt,Z,Mt),Zt.length>0&&st(Zt,Z,Mt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function fe(S,Z,Mt,wt){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[wt.id]===void 0&&(p.state.transmissionRenderTarget[wt.id]=new ci(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?br:ai,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let Xt=p.state.transmissionRenderTarget[wt.id],Zt=wt.viewport||D;Xt.setSize(Zt.z,Zt.w);let ne=y.getRenderTarget();y.setRenderTarget(Xt),y.getClearColor(ht),ct=y.getClearAlpha(),ct<1&&y.setClearColor(16777215,.5),y.clear(),U&&q.render(Mt);let se=y.toneMapping;y.toneMapping=Ri;let pe=wt.viewport;if(wt.viewport!==void 0&&(wt.viewport=void 0),p.setupLightsView(wt),H===!0&&F.setGlobalState(y.clippingPlanes,wt),st(S,Mt,wt),b.updateMultisampleRenderTarget(Xt),b.updateRenderTargetMipmap(Xt),it.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let re=0,Te=Z.length;re<Te;re++){let Fe=Z[re],W=Fe.object,Tt=Fe.geometry,Et=Fe.material,bt=Fe.group;if(Et.side===Dn&&W.layers.test(wt.layers)){let Bt=Et.side;Et.side=mn,Et.needsUpdate=!0,Ft(W,Mt,wt,Tt,Et,bt),Et.side=Bt,Et.needsUpdate=!0,_e=!0}}_e===!0&&(b.updateMultisampleRenderTarget(Xt),b.updateRenderTargetMipmap(Xt))}y.setRenderTarget(ne),y.setClearColor(ht,ct),pe!==void 0&&(wt.viewport=pe),y.toneMapping=se}function st(S,Z,Mt){let wt=Z.isScene===!0?Z.overrideMaterial:null;for(let dt=0,Xt=S.length;dt<Xt;dt++){let Zt=S[dt],ne=Zt.object,se=Zt.geometry,pe=wt===null?Zt.material:wt,_e=Zt.group;ne.layers.test(Mt.layers)&&Ft(ne,Z,Mt,se,pe,_e)}}function Ft(S,Z,Mt,wt,dt,Xt){S.onBeforeRender(y,Z,Mt,wt,dt,Xt),S.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),dt.onBeforeRender(y,Z,Mt,wt,S,Xt),dt.transparent===!0&&dt.side===Dn&&dt.forceSinglePass===!1?(dt.side=mn,dt.needsUpdate=!0,y.renderBufferDirect(Mt,Z,wt,dt,S,Xt),dt.side=Ii,dt.needsUpdate=!0,y.renderBufferDirect(Mt,Z,wt,dt,S,Xt),dt.side=Dn):y.renderBufferDirect(Mt,Z,wt,dt,S,Xt),S.onAfterRender(y,Z,Mt,wt,dt,Xt)}function Ot(S,Z,Mt){Z.isScene!==!0&&(Z=Pt);let wt=$.get(S),dt=p.state.lights,Xt=p.state.shadowsArray,Zt=dt.state.version,ne=J.getParameters(S,dt.state,Xt,Z,Mt),se=J.getProgramCacheKey(ne),pe=wt.programs;wt.environment=S.isMeshStandardMaterial?Z.environment:null,wt.fog=Z.fog,wt.envMap=(S.isMeshStandardMaterial?R:x).get(S.envMap||wt.environment),wt.envMapRotation=wt.environment!==null&&S.envMap===null?Z.environmentRotation:S.envMapRotation,pe===void 0&&(S.addEventListener("dispose",ue),pe=new Map,wt.programs=pe);let _e=pe.get(se);if(_e!==void 0){if(wt.currentProgram===_e&&wt.lightsStateVersion===Zt)return te(S,ne),_e}else ne.uniforms=J.getUniforms(S),S.onBeforeCompile(ne,y),_e=J.acquireProgram(ne,se),pe.set(se,_e),wt.uniforms=ne.uniforms;let re=wt.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(re.clippingPlanes=F.uniform),te(S,ne),wt.needsLights=Jt(S),wt.lightsStateVersion=Zt,wt.needsLights&&(re.ambientLightColor.value=dt.state.ambient,re.lightProbe.value=dt.state.probe,re.directionalLights.value=dt.state.directional,re.directionalLightShadows.value=dt.state.directionalShadow,re.spotLights.value=dt.state.spot,re.spotLightShadows.value=dt.state.spotShadow,re.rectAreaLights.value=dt.state.rectArea,re.ltc_1.value=dt.state.rectAreaLTC1,re.ltc_2.value=dt.state.rectAreaLTC2,re.pointLights.value=dt.state.point,re.pointLightShadows.value=dt.state.pointShadow,re.hemisphereLights.value=dt.state.hemi,re.directionalShadowMap.value=dt.state.directionalShadowMap,re.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,re.spotShadowMap.value=dt.state.spotShadowMap,re.spotLightMatrix.value=dt.state.spotLightMatrix,re.spotLightMap.value=dt.state.spotLightMap,re.pointShadowMap.value=dt.state.pointShadowMap,re.pointShadowMatrix.value=dt.state.pointShadowMatrix),wt.currentProgram=_e,wt.uniformsList=null,_e}function zt(S){if(S.uniformsList===null){let Z=S.currentProgram.getUniforms();S.uniformsList=ws.seqWithValue(Z.seq,S.uniforms)}return S.uniformsList}function te(S,Z){let Mt=$.get(S);Mt.outputColorSpace=Z.outputColorSpace,Mt.batching=Z.batching,Mt.batchingColor=Z.batchingColor,Mt.instancing=Z.instancing,Mt.instancingColor=Z.instancingColor,Mt.instancingMorph=Z.instancingMorph,Mt.skinning=Z.skinning,Mt.morphTargets=Z.morphTargets,Mt.morphNormals=Z.morphNormals,Mt.morphColors=Z.morphColors,Mt.morphTargetsCount=Z.morphTargetsCount,Mt.numClippingPlanes=Z.numClippingPlanes,Mt.numIntersection=Z.numClipIntersection,Mt.vertexAlphas=Z.vertexAlphas,Mt.vertexTangents=Z.vertexTangents,Mt.toneMapping=Z.toneMapping}function qt(S,Z,Mt,wt,dt){Z.isScene!==!0&&(Z=Pt),b.resetTextureUnits();let Xt=Z.fog,Zt=wt.isMeshStandardMaterial?Z.environment:null,ne=B===null?y.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:zs,se=(wt.isMeshStandardMaterial?R:x).get(wt.envMap||Zt),pe=wt.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,_e=!!Mt.attributes.tangent&&(!!wt.normalMap||wt.anisotropy>0),re=!!Mt.morphAttributes.position,Te=!!Mt.morphAttributes.normal,Fe=!!Mt.morphAttributes.color,W=Ri;wt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(W=y.toneMapping);let Tt=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,Et=Tt!==void 0?Tt.length:0,bt=$.get(wt),Bt=p.state.lights;if(H===!0&&(K===!0||S!==M)){let me=S===M&&wt.id===w;F.setState(wt,S,me)}let kt=!1;wt.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Bt.state.version||bt.outputColorSpace!==ne||dt.isBatchedMesh&&bt.batching===!1||!dt.isBatchedMesh&&bt.batching===!0||dt.isBatchedMesh&&bt.batchingColor===!0&&dt.colorTexture===null||dt.isBatchedMesh&&bt.batchingColor===!1&&dt.colorTexture!==null||dt.isInstancedMesh&&bt.instancing===!1||!dt.isInstancedMesh&&bt.instancing===!0||dt.isSkinnedMesh&&bt.skinning===!1||!dt.isSkinnedMesh&&bt.skinning===!0||dt.isInstancedMesh&&bt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&bt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&bt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&bt.instancingMorph===!1&&dt.morphTexture!==null||bt.envMap!==se||wt.fog===!0&&bt.fog!==Xt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==F.numPlanes||bt.numIntersection!==F.numIntersection)||bt.vertexAlphas!==pe||bt.vertexTangents!==_e||bt.morphTargets!==re||bt.morphNormals!==Te||bt.morphColors!==Fe||bt.toneMapping!==W||bt.morphTargetsCount!==Et)&&(kt=!0):(kt=!0,bt.__version=wt.version);let ee=bt.currentProgram;kt===!0&&(ee=Ot(wt,Z,dt));let ae=!1,ve=!1,Yt=!1,Kt=ee.getUniforms(),ge=bt.uniforms;if(tt.useProgram(ee.program)&&(ae=!0,ve=!0,Yt=!0),wt.id!==w&&(w=wt.id,ve=!0),ae||M!==S){tt.buffers.depth.getReversed()?(ut.copy(S.projectionMatrix),Tf(ut),Af(ut),Kt.setValue(A,"projectionMatrix",ut)):Kt.setValue(A,"projectionMatrix",S.projectionMatrix),Kt.setValue(A,"viewMatrix",S.matrixWorldInverse);let xe=Kt.map.cameraPosition;xe!==void 0&&xe.setValue(A,ot.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&Kt.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(wt.isMeshPhongMaterial||wt.isMeshToonMaterial||wt.isMeshLambertMaterial||wt.isMeshBasicMaterial||wt.isMeshStandardMaterial||wt.isShaderMaterial)&&Kt.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,ve=!0,Yt=!0)}if(dt.isSkinnedMesh){Kt.setOptional(A,dt,"bindMatrix"),Kt.setOptional(A,dt,"bindMatrixInverse");let me=dt.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),Kt.setValue(A,"boneTexture",me.boneTexture,b))}dt.isBatchedMesh&&(Kt.setOptional(A,dt,"batchingTexture"),Kt.setValue(A,"batchingTexture",dt._matricesTexture,b),Kt.setOptional(A,dt,"batchingIdTexture"),Kt.setValue(A,"batchingIdTexture",dt._indirectTexture,b),Kt.setOptional(A,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Kt.setValue(A,"batchingColorTexture",dt._colorsTexture,b));let Ve=Mt.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&X.update(dt,Mt,ee),(ve||bt.receiveShadow!==dt.receiveShadow)&&(bt.receiveShadow=dt.receiveShadow,Kt.setValue(A,"receiveShadow",dt.receiveShadow)),wt.isMeshGouraudMaterial&&wt.envMap!==null&&(ge.envMap.value=se,ge.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),wt.isMeshStandardMaterial&&wt.envMap===null&&Z.environment!==null&&(ge.envMapIntensity.value=Z.environmentIntensity),ve&&(Kt.setValue(A,"toneMappingExposure",y.toneMappingExposure),bt.needsLights&&oe(ge,Yt),Xt&&wt.fog===!0&&nt.refreshFogUniforms(ge,Xt),nt.refreshMaterialUniforms(ge,wt,ft,At,p.state.transmissionRenderTarget[S.id]),ws.upload(A,zt(bt),ge,b)),wt.isShaderMaterial&&wt.uniformsNeedUpdate===!0&&(ws.upload(A,zt(bt),ge,b),wt.uniformsNeedUpdate=!1),wt.isSpriteMaterial&&Kt.setValue(A,"center",dt.center),Kt.setValue(A,"modelViewMatrix",dt.modelViewMatrix),Kt.setValue(A,"normalMatrix",dt.normalMatrix),Kt.setValue(A,"modelMatrix",dt.matrixWorld),wt.isShaderMaterial||wt.isRawShaderMaterial){let me=wt.uniformsGroups;for(let xe=0,Ae=me.length;xe<Ae;xe++){let Ie=me[xe];G.update(Ie,ee),G.bind(Ie,ee)}}return ee}function oe(S,Z){S.ambientLightColor.needsUpdate=Z,S.lightProbe.needsUpdate=Z,S.directionalLights.needsUpdate=Z,S.directionalLightShadows.needsUpdate=Z,S.pointLights.needsUpdate=Z,S.pointLightShadows.needsUpdate=Z,S.spotLights.needsUpdate=Z,S.spotLightShadows.needsUpdate=Z,S.rectAreaLights.needsUpdate=Z,S.hemisphereLights.needsUpdate=Z}function Jt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(S,Z,Mt){$.get(S.texture).__webglTexture=Z,$.get(S.depthTexture).__webglTexture=Mt;let wt=$.get(S);wt.__hasExternalTextures=!0,wt.__autoAllocateDepthBuffer=Mt===void 0,wt.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),wt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,Z){let Mt=$.get(S);Mt.__webglFramebuffer=Z,Mt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(S,Z=0,Mt=0){B=S,T=Z,N=Mt;let wt=!0,dt=null,Xt=!1,Zt=!1;if(S){let se=$.get(S);if(se.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(A.FRAMEBUFFER,null),wt=!1;else if(se.__webglFramebuffer===void 0)b.setupRenderTarget(S);else if(se.__hasExternalTextures)b.rebindTextures(S,$.get(S.texture).__webglTexture,$.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let re=S.depthTexture;if(se.__boundDepthTexture!==re){if(re!==null&&$.has(re)&&(S.width!==re.image.width||S.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(S)}}let pe=S.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(Zt=!0);let _e=$.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(_e[Z])?dt=_e[Z][Mt]:dt=_e[Z],Xt=!0):S.samples>0&&b.useMultisampledRTT(S)===!1?dt=$.get(S).__webglMultisampledFramebuffer:Array.isArray(_e)?dt=_e[Mt]:dt=_e,D.copy(S.viewport),rt.copy(S.scissor),et=S.scissorTest}else D.copy(Rt).multiplyScalar(ft).floor(),rt.copy(Ut).multiplyScalar(ft).floor(),et=St;if(tt.bindFramebuffer(A.FRAMEBUFFER,dt)&&wt&&tt.drawBuffers(S,dt),tt.viewport(D),tt.scissor(rt),tt.setScissorTest(et),Xt){let se=$.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se.__webglTexture,Mt)}else if(Zt){let se=$.get(S.texture),pe=Z||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,se.__webglTexture,Mt||0,pe)}w=-1},this.readRenderTargetPixels=function(S,Z,Mt,wt,dt,Xt,Zt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=$.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Zt!==void 0&&(ne=ne[Zt]),ne){tt.bindFramebuffer(A.FRAMEBUFFER,ne);try{let se=S.texture,pe=se.format,_e=se.type;if(!xt.textureFormatReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=S.width-wt&&Mt>=0&&Mt<=S.height-dt&&A.readPixels(Z,Mt,wt,dt,Dt.convert(pe),Dt.convert(_e),Xt)}finally{let se=B!==null?$.get(B).__webglFramebuffer:null;tt.bindFramebuffer(A.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(S,Z,Mt,wt,dt,Xt,Zt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=$.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Zt!==void 0&&(ne=ne[Zt]),ne){let se=S.texture,pe=se.format,_e=se.type;if(!xt.textureFormatReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=S.width-wt&&Mt>=0&&Mt<=S.height-dt){tt.bindFramebuffer(A.FRAMEBUFFER,ne);let re=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,re),A.bufferData(A.PIXEL_PACK_BUFFER,Xt.byteLength,A.STREAM_READ),A.readPixels(Z,Mt,wt,dt,Dt.convert(pe),Dt.convert(_e),0);let Te=B!==null?$.get(B).__webglFramebuffer:null;tt.bindFramebuffer(A.FRAMEBUFFER,Te);let Fe=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await wf(A,Fe,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,re),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Xt),A.deleteBuffer(re),A.deleteSync(Fe),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,Z=null,Mt=0){S.isTexture!==!0&&(nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,S=arguments[1]);let wt=Math.pow(2,-Mt),dt=Math.floor(S.image.width*wt),Xt=Math.floor(S.image.height*wt),Zt=Z!==null?Z.x:0,ne=Z!==null?Z.y:0;b.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,Mt,0,0,Zt,ne,dt,Xt),tt.unbindTexture()},this.copyTextureToTexture=function(S,Z,Mt=null,wt=null,dt=0){S.isTexture!==!0&&(nr("WebGLRenderer: copyTextureToTexture function signature has changed."),wt=arguments[0]||null,S=arguments[1],Z=arguments[2],dt=arguments[3]||0,Mt=null);let Xt,Zt,ne,se,pe,_e,re,Te,Fe,W=S.isCompressedTexture?S.mipmaps[dt]:S.image;Mt!==null?(Xt=Mt.max.x-Mt.min.x,Zt=Mt.max.y-Mt.min.y,ne=Mt.isBox3?Mt.max.z-Mt.min.z:1,se=Mt.min.x,pe=Mt.min.y,_e=Mt.isBox3?Mt.min.z:0):(Xt=W.width,Zt=W.height,ne=W.depth||1,se=0,pe=0,_e=0),wt!==null?(re=wt.x,Te=wt.y,Fe=wt.z):(re=0,Te=0,Fe=0);let Tt=Dt.convert(Z.format),Et=Dt.convert(Z.type),bt;Z.isData3DTexture?(b.setTexture3D(Z,0),bt=A.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(b.setTexture2DArray(Z,0),bt=A.TEXTURE_2D_ARRAY):(b.setTexture2D(Z,0),bt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,Z.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,Z.unpackAlignment);let Bt=A.getParameter(A.UNPACK_ROW_LENGTH),kt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ee=A.getParameter(A.UNPACK_SKIP_PIXELS),ae=A.getParameter(A.UNPACK_SKIP_ROWS),ve=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,W.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,W.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,se),A.pixelStorei(A.UNPACK_SKIP_ROWS,pe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,_e);let Yt=S.isDataArrayTexture||S.isData3DTexture,Kt=Z.isDataArrayTexture||Z.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let ge=$.get(S),Ve=$.get(Z),me=$.get(ge.__renderTarget),xe=$.get(Ve.__renderTarget);tt.bindFramebuffer(A.READ_FRAMEBUFFER,me.__webglFramebuffer),tt.bindFramebuffer(A.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ae=0;Ae<ne;Ae++)Yt&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,$.get(S).__webglTexture,dt,_e+Ae),S.isDepthTexture?(Kt&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,$.get(Z).__webglTexture,dt,Fe+Ae),A.blitFramebuffer(se,pe,Xt,Zt,re,Te,Xt,Zt,A.DEPTH_BUFFER_BIT,A.NEAREST)):Kt?A.copyTexSubImage3D(bt,dt,re,Te,Fe+Ae,se,pe,Xt,Zt):A.copyTexSubImage2D(bt,dt,re,Te,Fe+Ae,se,pe,Xt,Zt);tt.bindFramebuffer(A.READ_FRAMEBUFFER,null),tt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Kt?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(bt,dt,re,Te,Fe,Xt,Zt,ne,Tt,Et,W.data):Z.isCompressedArrayTexture?A.compressedTexSubImage3D(bt,dt,re,Te,Fe,Xt,Zt,ne,Tt,W.data):A.texSubImage3D(bt,dt,re,Te,Fe,Xt,Zt,ne,Tt,Et,W):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,dt,re,Te,Xt,Zt,Tt,Et,W.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,dt,re,Te,W.width,W.height,Tt,W.data):A.texSubImage2D(A.TEXTURE_2D,dt,re,Te,Xt,Zt,Tt,Et,W);A.pixelStorei(A.UNPACK_ROW_LENGTH,Bt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,kt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ee),A.pixelStorei(A.UNPACK_SKIP_ROWS,ae),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ve),dt===0&&Z.generateMipmaps&&A.generateMipmap(bt),tt.unbindTexture()},this.copyTextureToTexture3D=function(S,Z,Mt=null,wt=null,dt=0){return S.isTexture!==!0&&(nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Mt=arguments[0]||null,wt=arguments[1]||null,S=arguments[2],Z=arguments[3],dt=arguments[4]||0),nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,Z,Mt,wt,dt)},this.initRenderTarget=function(S){$.get(S).__webglFramebuffer===void 0&&b.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?b.setTextureCube(S,0):S.isData3DTexture?b.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?b.setTexture2DArray(S,0):b.setTexture2D(S,0),tt.unbindTexture()},this.resetState=function(){T=0,N=0,B=null,tt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var Ls=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Eo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new k,hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Kn=class extends li{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gs,$s=new k,xs=new k,_s=new k,ys=new Ht,Ks=new Ht,su=new De,Jr=new k,js=new k,$r=new k,Sh=new Ht,Ta=new Ht,wh=new Ht,hi=class extends cn{constructor(t=new Kn){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Eo(e,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new hr(n,3,0,!1)),gs.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=gs,this.material=t,this.center=new Ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),su.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-_s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Kr(Jr.set(-.5,-.5,0),_s,o,xs,s,r),Kr(js.set(.5,-.5,0),_s,o,xs,s,r),Kr($r.set(.5,.5,0),_s,o,xs,s,r),Sh.set(0,0),Ta.set(1,0),wh.set(1,1);let a=t.ray.intersectTriangle(Jr,js,$r,!1,$s);if(a===null&&(Kr(js.set(-.5,.5,0),_s,o,xs,s,r),Ta.set(0,1),a=t.ray.intersectTriangle(Jr,$r,js,!1,$s),a===null))return;let c=t.ray.origin.distanceTo($s);c<t.near||c>t.far||e.push({distance:c,point:$s.clone(),uv:wi.getInterpolation($s,Jr,js,$r,Sh,Ta,wh,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Kr(i,t,e,n,s,r){ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ks.x=r*ys.x-s*ys.y,Ks.y=s*ys.x+r*ys.y):Ks.copy(ys),i.copy(t),i.x+=Ks.x,i.y+=Ks.y,i.applyMatrix4(su)}var Uc=class extends vn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Tn,h=Tn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new De,Th=new De,jr=[],Ah=new An,Mg=new De,Qs=new ce,tr=new Ki,bo=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),Ah.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Ah)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),tr.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Th.multiplyMatrices(n,vs),Qs.matrixWorld=Th,Qs.raycast(t,jr);for(let o=0,a=jr.length;o<a;o++){let c=jr[o];c.instanceId=r,c.object=this,e.push(c)}jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uc(new Float32Array(s*this.count),s,this.count,ol,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ui=class extends vn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ht:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],o=[],a=new k,c=new De;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(an(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(an(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fr=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nc=class extends fr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ul(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qr=new k,Aa=new ul,Ra=new ul,Ca=new ul,Fi=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Qr.subVectors(s[0],s[1]).add(s[0]),l=Qr);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Aa.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,_,m),Ra.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,_,m),Ca.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Ra.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Ca.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Aa.calc(c),Ra.calc(c),Ca.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Eg(i,t){let e=1-i;return e*e*t}function bg(i,t){return 2*(1-i)*i*t}function Sg(i,t){return i*i*t}function rr(i,t,e,n){return Eg(i,t)+bg(i,e)+Sg(i,n)}function wg(i,t){let e=1-i;return e*e*e*t}function Tg(i,t){let e=1-i;return 3*e*e*i*t}function Ag(i,t){return 3*(1-i)*i*i*t}function Rg(i,t){return i*i*i*t}function or(i,t,e,n,s){return wg(i,t)+Tg(i,e)+Ag(i,n)+Rg(i,s)}var So=class extends Ln{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dr=class extends Ln{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y),or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends Ln{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fs=class extends Ln{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends Ln{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Us=class extends Ln{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y),rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Rh(a,c.x,l.x,h.x,f.x),Rh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},Ro=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Fi,CubicBezierCurve:So,CubicBezierCurve3:dr,EllipseCurve:fr,LineCurve:wo,LineCurve3:Fs,QuadraticBezierCurve:To,QuadraticBezierCurve3:Us,SplineCurve:Ao}),pr=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ro[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ro[s.type]().fromJSON(s))}return this}},mr=class extends pr{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wo(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new To(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new So(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s),new Ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new fr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class i extends Ce{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new k,u=new Ht,d=new k,g=new k,_=new k,m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let E=0;E<=e;E++){let v=n+E*h*s,y=Math.sin(v),z=Math.cos(v);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*y,f.y=t[T].y,f.z=t[T].x*z,o.push(f.x,f.y,f.z),u.x=E/e,u.y=T/(t.length-1),a.push(u.x,u.y);let N=c[3*T+0]*y,B=c[3*T+1],w=c[3*T+0]*z;l.push(N,B,w)}}for(let E=0;E<e;E++)for(let v=0;v<t.length-1;v++){let y=v+E*t.length,z=y,T=y+t.length,N=y+t.length+1,B=y+1;r.push(z,T,B),r.push(N,B,T)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Co=class i extends gr{constructor(t=1,e=1,n=4,s=8){let r=new mr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ns=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,h=new Ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gn=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,_=[],m=n/2,p=0;E(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function E(){let y=new k,z=new k,T=0,N=(e-t)/n;for(let B=0;B<=r;B++){let w=[],M=B/r,D=M*(e-t)+t;for(let rt=0;rt<=s;rt++){let et=rt/s,ht=et*c+a,ct=Math.sin(ht),at=Math.cos(ht);z.x=D*ct,z.y=-M*n+m,z.z=D*at,f.push(z.x,z.y,z.z),y.set(ct,N,at).normalize(),u.push(y.x,y.y,y.z),d.push(et,1-M),w.push(g++)}_.push(w)}for(let B=0;B<s;B++)for(let w=0;w<r;w++){let M=_[w][B],D=_[w+1][B],rt=_[w+1][B+1],et=_[w][B+1];(t>0||w!==0)&&(h.push(M,D,et),T+=3),(e>0||w!==r-1)&&(h.push(D,rt,et),T+=3)}l.addGroup(p,T,0),p+=T}function v(y){let z=g,T=new Ht,N=new k,B=0,w=y===!0?t:e,M=y===!0?1:-1;for(let rt=1;rt<=s;rt++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),g++;let D=g;for(let rt=0;rt<=s;rt++){let ht=rt/s*c+a,ct=Math.cos(ht),at=Math.sin(ht);N.x=w*at,N.y=m*M,N.z=w*ct,f.push(N.x,N.y,N.z),u.push(0,M,0),T.x=ct*.5+.5,T.y=at*.5*M+.5,d.push(T.x,T.y),g++}for(let rt=0;rt<s;rt++){let et=z+rt,ht=D+rt;y===!0?h.push(ht,ht+1,et):h.push(ht+1,ht,et),B+=3}l.addGroup(p,B,y===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fi=class i extends gn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let v=new k,y=new k,z=new k;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],y),d(e[T+2],z),c(v,y,z,E)}function c(E,v,y,z){let T=z+1,N=[];for(let B=0;B<=T;B++){N[B]=[];let w=E.clone().lerp(y,B/T),M=v.clone().lerp(y,B/T),D=T-B;for(let rt=0;rt<=D;rt++)rt===0&&B===T?N[B][rt]=w:N[B][rt]=w.clone().lerp(M,rt/D)}for(let B=0;B<T;B++)for(let w=0;w<2*(T-B)-1;w++){let M=Math.floor(w/2);w%2===0?(u(N[B][M+1]),u(N[B+1][M]),u(N[B][M])):(u(N[B][M+1]),u(N[B+1][M+1]),u(N[B+1][M]))}}function l(E){let v=new k;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(E),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let E=new k;for(let v=0;v<r.length;v+=3){E.x=r[v+0],E.y=r[v+1],E.z=r[v+2];let y=m(E)/2/Math.PI+.5,z=p(E)/Math.PI+.5;o.push(y,1-z)}g(),f()}function f(){for(let E=0;E<o.length;E+=6){let v=o[E+0],y=o[E+2],z=o[E+4],T=Math.max(v,y,z),N=Math.min(v,y,z);T>.9&&N<.1&&(v<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),z<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function d(E,v){let y=E*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let E=new k,v=new k,y=new k,z=new k,T=new Ht,N=new Ht,B=new Ht;for(let w=0,M=0;w<r.length;w+=9,M+=6){E.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),T.set(o[M+0],o[M+1]),N.set(o[M+2],o[M+3]),B.set(o[M+4],o[M+5]),z.copy(E).add(v).add(y).divideScalar(3);let D=m(z);_(T,M+0,E,D),_(N,M+2,v,D),_(B,M+4,y,D)}}function _(E,v,y,z){z<0&&E.x===1&&(o[v]=E.x-1),y.x===0&&y.z===0&&(o[v]=z/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var di=class extends mr{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new mr().fromJSON(s))}return this}},Cg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ru(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,d;if(n&&(r=Fg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return xr(r,o,e,a,c,d,0),o}};function ru(i,t,e,n,s){let r,o;if(s===Xg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ch(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ch(r,i[r],i[r+1],o);return o&&Vo(o,o.next)&&(yr(o),o=o.next),o}function ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vo(e,e.next)||qe(e.prev,e,e.next)===0)){if(yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&zg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Pg(i,n,s,r):Ig(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),yr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Dg(ji(i),t,e),xr(i,t,e,n,s,r,2)):o===2&&Lg(i,t,e,n,s,r):xr(ji(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Es(s,a,r,c,o,l,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,_=a>c?a>l?a:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,p=Bc(d,g,t,e,n),E=Bc(_,m,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=E;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Es(a,h,c,f,l,u,v.x,v.y)&&qe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Es(a,h,c,f,l,u,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Es(a,h,c,f,l,u,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=E;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Es(a,h,c,f,l,u,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Dg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Vo(s,r)&&ou(s,n,n.next,r)&&_r(s,r)&&_r(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),yr(n),yr(n.next),n=i=r),n=n.next}while(n!==i);return ji(n)}function Lg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vg(o,a)){let c=au(o,a);o=ji(o,o.next),c=ji(c,c.next),xr(o,t,e,n,s,r,0),xr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fg(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ru(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Hg(l));for(s.sort(Ug),r=0;r<s.length;r++)e=Ng(s[r],e);return e}function Ug(i,t){return i.x-t.x}function Ng(i,t){let e=Bg(i,t);if(!e)return t;let n=au(e,i);return ji(n,n.next),ji(e,e.next)}function Bg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Es(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),_r(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Og(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Og(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function zg(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kg(s)}function kg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Es(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Gg(i,t)&&(_r(i,t)&&_r(t,i)&&Wg(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Vo(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vo(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){let s=eo(qe(i,t,e)),r=eo(qe(i,t,n)),o=eo(qe(e,n,i)),a=eo(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&to(i,e,t)||r===0&&to(i,n,t)||o===0&&to(e,i,n)||a===0&&to(e,t,n))}function to(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function eo(i){return i>0?1:i<0?-1:0}function Gg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _r(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Wg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function au(i,t){let e=new Oc(i.i,i.x,i.y),n=new Oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ch(i,t,e,n){let s=new Oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ci=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ih(t),Ph(n,t);let o=t.length;e.forEach(Ih);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ph(n,e[c]);let a=Cg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ih(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vr=class i extends Ce{constructor(t=new di([new Ht(.5,.5),new Ht(-.5,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Yg,v,y=!1,z,T,N,B;p&&(v=p.getSpacedPoints(h),y=!0,u=!1,z=p.computeFrenetFrames(h,!1),T=new k,N=new k,B=new k),u||(m=0,d=0,g=0,_=0);let w=a.extractPoints(l),M=w.shape,D=w.holes;if(!Ci.isClockWise(M)){M=M.reverse();for(let U=0,V=D.length;U<V;U++){let A=D[U];Ci.isClockWise(A)&&(D[U]=A.reverse())}}let et=Ci.triangulateShape(M,D),ht=M;for(let U=0,V=D.length;U<V;U++){let A=D[U];M=M.concat(A)}function ct(U,V,A){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(V,A)}let at=M.length,At=et.length;function ft(U,V,A){let gt,it,xt,tt=U.x-V.x,vt=U.y-V.y,$=A.x-U.x,b=A.y-U.y,x=tt*tt+vt*vt,R=tt*b-vt*$;if(Math.abs(R)>Number.EPSILON){let L=Math.sqrt(x),O=Math.sqrt($*$+b*b),C=V.x-vt/L,J=V.y+tt/L,nt=A.x-b/O,P=A.y+$/O,j=((nt-C)*b-(P-J)*$)/(tt*b-vt*$);gt=C+tt*j-U.x,it=J+vt*j-U.y;let F=gt*gt+it*it;if(F<=2)return new Ht(gt,it);xt=Math.sqrt(F/2)}else{let L=!1;tt>Number.EPSILON?$>Number.EPSILON&&(L=!0):tt<-Number.EPSILON?$<-Number.EPSILON&&(L=!0):Math.sign(vt)===Math.sign(b)&&(L=!0),L?(gt=-vt,it=tt,xt=Math.sqrt(x)):(gt=tt,it=vt,xt=Math.sqrt(x/2))}return new Ht(gt/xt,it/xt)}let pt=[];for(let U=0,V=ht.length,A=V-1,gt=U+1;U<V;U++,A++,gt++)A===V&&(A=0),gt===V&&(gt=0),pt[U]=ft(ht[U],ht[A],ht[gt]);let mt=[],Rt,Ut=pt.concat();for(let U=0,V=D.length;U<V;U++){let A=D[U];Rt=[];for(let gt=0,it=A.length,xt=it-1,tt=gt+1;gt<it;gt++,xt++,tt++)xt===it&&(xt=0),tt===it&&(tt=0),Rt[gt]=ft(A[gt],A[xt],A[tt]);mt.push(Rt),Ut=Ut.concat(Rt)}for(let U=0;U<m;U++){let V=U/m,A=d*Math.cos(V*Math.PI/2),gt=g*Math.sin(V*Math.PI/2)+_;for(let it=0,xt=ht.length;it<xt;it++){let tt=ct(ht[it],pt[it],gt);ut(tt.x,tt.y,-A)}for(let it=0,xt=D.length;it<xt;it++){let tt=D[it];Rt=mt[it];for(let vt=0,$=tt.length;vt<$;vt++){let b=ct(tt[vt],Rt[vt],gt);ut(b.x,b.y,-A)}}}let St=g+_;for(let U=0;U<at;U++){let V=u?ct(M[U],Ut[U],St):M[U];y?(N.copy(z.normals[0]).multiplyScalar(V.x),T.copy(z.binormals[0]).multiplyScalar(V.y),B.copy(v[0]).add(N).add(T),ut(B.x,B.y,B.z)):ut(V.x,V.y,0)}for(let U=1;U<=h;U++)for(let V=0;V<at;V++){let A=u?ct(M[V],Ut[V],St):M[V];y?(N.copy(z.normals[U]).multiplyScalar(A.x),T.copy(z.binormals[U]).multiplyScalar(A.y),B.copy(v[U]).add(N).add(T),ut(B.x,B.y,B.z)):ut(A.x,A.y,f/h*U)}for(let U=m-1;U>=0;U--){let V=U/m,A=d*Math.cos(V*Math.PI/2),gt=g*Math.sin(V*Math.PI/2)+_;for(let it=0,xt=ht.length;it<xt;it++){let tt=ct(ht[it],pt[it],gt);ut(tt.x,tt.y,f+A)}for(let it=0,xt=D.length;it<xt;it++){let tt=D[it];Rt=mt[it];for(let vt=0,$=tt.length;vt<$;vt++){let b=ct(tt[vt],Rt[vt],gt);y?ut(b.x,b.y+v[h-1].y,v[h-1].x+A):ut(b.x,b.y,f+A)}}}Y(),H();function Y(){let U=s.length/3;if(u){let V=0,A=at*V;for(let gt=0;gt<At;gt++){let it=et[gt];lt(it[2]+A,it[1]+A,it[0]+A)}V=h+m*2,A=at*V;for(let gt=0;gt<At;gt++){let it=et[gt];lt(it[0]+A,it[1]+A,it[2]+A)}}else{for(let V=0;V<At;V++){let A=et[V];lt(A[2],A[1],A[0])}for(let V=0;V<At;V++){let A=et[V];lt(A[0]+at*h,A[1]+at*h,A[2]+at*h)}}n.addGroup(U,s.length/3-U,0)}function H(){let U=s.length/3,V=0;K(ht,V),V+=ht.length;for(let A=0,gt=D.length;A<gt;A++){let it=D[A];K(it,V),V+=it.length}n.addGroup(U,s.length/3-U,1)}function K(U,V){let A=U.length;for(;--A>=0;){let gt=A,it=A-1;it<0&&(it=U.length-1);for(let xt=0,tt=h+m*2;xt<tt;xt++){let vt=at*xt,$=at*(xt+1),b=V+gt+vt,x=V+it+vt,R=V+it+$,L=V+gt+$;ot(b,x,R,L)}}}function ut(U,V,A){c.push(U),c.push(V),c.push(A)}function lt(U,V,A){Ct(U),Ct(V),Ct(A);let gt=s.length/3,it=E.generateTopUV(n,s,gt-3,gt-2,gt-1);Pt(it[0]),Pt(it[1]),Pt(it[2])}function ot(U,V,A,gt){Ct(U),Ct(V),Ct(gt),Ct(V),Ct(A),Ct(gt);let it=s.length/3,xt=E.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);Pt(xt[0]),Pt(xt[1]),Pt(xt[3]),Pt(xt[1]),Pt(xt[2]),Pt(xt[3])}function Ct(U){s.push(c[U*3+0]),s.push(c[U*3+1]),s.push(c[U*3+2])}function Pt(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ro[s.type]().fromJSON(s)),new i(n,t.options)}},Yg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Ht(r,o),new Ht(a,c),new Ht(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ht(o,1-c),new Ht(l,1-f),new Ht(u,1-g),new Ht(_,1-p)]:[new Ht(a,1-c),new Ht(h,1-f),new Ht(d,1-g),new Ht(m,1-p)]}};function qg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qi=class i extends Io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Po=class i extends Io{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Do=class i extends Ce{constructor(t=new di([new Ht(0,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function l(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,g=u.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let E=g[m];Ci.isClockWise(E)===!0&&(g[m]=E.reverse())}let _=Ci.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let E=g[m];d=d.concat(E)}for(let m=0,p=d.length;m<p;m++){let E=d[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,p=_.length;m<p;m++){let E=_[m],v=E[0]+f,y=E[1]+f,z=E[2]+f;n.push(v,y,z),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Zg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Zg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var yn=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new k,u=new k,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let E=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let z=0;z<=e;z++){let T=z/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(T+y,1-v),E.push(l++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let v=h[p][E+1],y=h[p][E],z=h[p+1][E],T=h[p+1][E+1];(p!==0||o>0)&&d.push(v,y,T),(p!==n-1||c<Math.PI)&&d.push(y,z,T)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Mn=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new k,f=new k,u=new k;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,E=(s+1)*d+g;o.push(_,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hn=class i extends Ce{constructor(t=new Us(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Ht,h=new k,f=[],u=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),E(),p()}function m(v){h=t.getPointAt(v/e,h);let y=o.normals[v],z=o.binormals[v];for(let T=0;T<=s;T++){let N=T/s*Math.PI*2,B=Math.sin(N),w=-Math.cos(N);c.x=w*y.x+B*z.x,c.y=w*y.y+B*z.y,c.z=w*y.z+B*z.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let z=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),N=(s+1)*v+y,B=(s+1)*(v-1)+y;g.push(z,T,B),g.push(T,N,B)}}function E(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)l.x=v/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ro[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Mr=class extends li{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new le(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var we=class extends li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ke=class extends we{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function no(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Il:r=t,a=2*e-n;break;case Pl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Il:o=t,c=2*n-e;break;case Pl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,E=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let z=0;z!==a;++z)r[z]=p*o[h+z]+E*o[l+z]+v*o[c+z]+y*o[f+z];return r}},kc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Hc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=no(e,this.TimeBufferType),this.values=no(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:no(t.times,Array),values:no(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case gc:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Jg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=gc;var ts=class extends Vn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=co;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Vn{};Vc.prototype.ValueTypeName="color";var Gc=class extends Vn{};Gc.prototype.ValueTypeName="number";var Wc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Zn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lo=class extends Vn{InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Vn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=co;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Vn{};Xc.prototype.ValueTypeName="vector";var Yc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},$g=new Yc,qc=class{constructor(t){this.manager=t!==void 0?t:$g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Os=class extends Er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ia=new De,Dh=new k,Lh=new k,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lh),e.updateMatrixWorld(),Ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ia),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fh=new De,er=new k,Pa=new k,Zc=class extends Fo{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),er.setFromMatrixPosition(t.matrixWorld),n.position.copy(er),Pa.copy(n.position),Pa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pa),n.updateMatrixWorld(),s.makeTranslation(-er.x,-er.y,-er.z),Fh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh)}},Uo=class extends Er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Jc=class extends Fo{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends Er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Jc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fl="\\[\\]\\.:\\/",Kg=new RegExp("["+fl+"]","g"),dl="[^"+fl+"]",jg="[^"+fl.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",dl),tx=/(WCOD+)?/.source.replace("WCOD",jg),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dl),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dl),ix=new RegExp("^"+Qg+tx+ex+nx+"$"),sx=["material","materials","bones","map"],$c=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(t){let e=ix.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=$c;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);var Uh=new De,Bo=class{constructor(t,e,n=0,s=1/0){this.ray=new po(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uh),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(Nh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,n,e);return n.sort(Nh),n}};function Nh(i,t){return i.distance-t.distance}function Kc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Kc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);var Sr=new k;function Fn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Sr.copy(t),Sr[n]=0,Sr.normalize();let l=.5*o/(o+a),h=1-Sr.angleTo(i)/c;return Math.sign(Sr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ui=class extends nn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,c=new k,l=new k(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,g=new k,_=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),u[p+0]=Fn(g,c,"z","y",r,n),u[p+1]=1-Fn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-Fn(g,c,"z","y",r,n),u[p+1]=1-Fn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-Fn(g,c,"x","z",r,t),u[p+1]=Fn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-Fn(g,c,"x","z",r,t),u[p+1]=1-Fn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-Fn(g,c,"x","y",r,t),u[p+1]=1-Fn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=Fn(g,c,"x","y",r,t),u[p+1]=1-Fn(g,c,"y","x",r,e);break}}};var Go=class extends Ls{constructor(){super();let t=new nn;t.deleteAttribute("uv");let e=new we({side:mn}),n=new we,s=new Uo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ce(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ce(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ce(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new ce(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ce(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new ce(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new ce(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new ce(t,Hs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new ce(t,Hs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new ce(t,Hs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new ce(t,Hs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new ce(t,Hs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new ce(t,Hs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Hs(i){let t=new Oe;return t.color.setScalar(i),t}var Wo=null;function lu(){if(Wo===null)try{let i=document.createElement("canvas"),t=window.WebGL2RenderingContext&&i.getContext("webgl2");Wo=!!t;let e=t&&t.getExtension("WEBGL_lose_context");e&&e.loseContext()}catch{Wo=!1}return Wo}var cu={};function hu(i,t){return cu[i]||(cu[i]=t())}function We(i,t,e,n=.06,s=3){let r="rb"+[i,t,e,n,s].map(o=>o.toFixed(3)).join(",");return hu(r,()=>new Ui(i,t,e,s,Math.min(n,i/2-.001,t/2-.001,e/2-.001)))}function ie(i,t,e,n={}){let s=new ce(i,t);return e&&s.position.set(e[0],e[1],e[2]),s.castShadow=n.cast!==!1,s.receiveShadow=n.receive!==!1,n.rot&&s.rotation.set(n.rot[0],n.rot[1],n.rot[2]),s}var rx=864e5,uu=()=>{let i="";try{i=new URLSearchParams(location.search).get("g")||""}catch{}return"jc3d_q_"+i};function fu(){try{let i=(localStorage.getItem(uu())||"").split("|");return Date.now()-+i[1]<7*rx?Math.min(2,+i[0]||0):0}catch{return 0}}function ox(i){try{localStorage.setItem(uu(),i+"|"+Date.now())}catch{}}function Tr(){if(fu()>=2)return!0;let i=typeof navigator!="undefined"?navigator:{};return/iPhone|iPad|iPod|Macintosh/.test(i.userAgent||"")&&!/Android/.test(i.userAgent||"")?!1:i.deviceMemory>0&&i.deviceMemory<=3||i.hardwareConcurrency>0&&i.hardwareConcurrency<=4}var ye={plastic:(i,t)=>new Ke(Object.assign({color:i,roughness:.32,clearcoat:.6,clearcoatRoughness:.15},t)),paint:(i,t)=>new Ke(Object.assign({color:i,roughness:.38,metalness:.15,clearcoat:1,clearcoatRoughness:.08},t)),matte:(i,t)=>new we(Object.assign({color:i,roughness:.9},t)),metal:(i,t)=>new we(Object.assign({color:i||"#c9ced6",roughness:.28,metalness:1},t)),glow:(i,t)=>new we({color:i,emissive:i,emissiveIntensity:t==null?1.5:t,roughness:.4})};function du(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Xo(i,t,e,n){let s=hu(i,()=>{let o=document.createElement("canvas");o.width=o.height=t,e(o.getContext("2d",{willReadFrequently:!0}),t);let a=new ui(o);return a.wrapS=a.wrapT=Di,a.colorSpace=en,a.anisotropy=4,a});if(!n)return s;let r=s.clone();return r.repeat.set(n[0],n[1]),r.needsUpdate=!0,r}function pl(i,t,e,n,s=9e3,r=512){return Xo("n"+i+e+r,r,(o,a)=>{let c=du(e);o.fillStyle=i,o.fillRect(0,0,a,a);for(let l=0;l<s;l++){o.fillStyle=t[c()*t.length|0],o.globalAlpha=.15+c()*.5;let h=1+c()*2.5;o.fillRect(c()*a,c()*a,h,h)}o.globalAlpha=1},n)}function ml(i,t,e,n){return Xo("w"+i+e,512,(s,r)=>{let o=du(e);s.fillStyle=i,s.fillRect(0,0,r,r);for(let a=0;a<90;a++){let c=o()*r;s.strokeStyle=t,s.globalAlpha=.05+o()*.18,s.lineWidth=1+o()*4,s.beginPath();for(let l=0;l<=r;l+=16)s.lineTo(l,c+Math.sin(l/60+a)*6+Math.sin(l/17+a*3)*1.5);s.stroke()}s.globalAlpha=1},n)}function Un(i,t,e){return Xo(i,t,e)}function Yo(i,{width:t,height:e,bg:n,env:s=.5,exposure:r=1,fov:o=40,full:a=!1}){let c=Tr(),l=c?2:fu(),h=()=>{let $=window.devicePixelRatio||1,b=Math.max(1,a?window.innerWidth*window.innerHeight:t*e);return Math.max(1,Math.min($,[3,2,1.5][l],Math.sqrt(34e5/b)))},f=h(),u=new Mo({antialias:!0,alpha:a||!n,powerPreference:"high-performance"});u.setPixelRatio(f),u.setSize(t,e),u.shadowMap.enabled=!0,u.shadowMap.type=c?Oo:Qc,u.toneMapping=a?nl:el,u.toneMappingExposure=r,u.outputColorSpace=en;let d=u.domElement,g=a?document.createElement("div"):d,_=a?document.getElementById("bg"):null;g.style.cssText="display:block;width:"+t+"px;height:"+e+"px;touch-action:none",a&&(d.className="jc3d-full",d.style.cssText="position:fixed;left:0;top:0;z-index:0;pointer-events:none",document.body.insertBefore(d,_?_.nextSibling:document.body.firstChild));let m=document.createElement("div");m.className="jc3d",m.style.cssText="width:"+t+"px;height:"+e+"px;position:relative",m.appendChild(g),i.appendChild(m);let p=new Ls;n&&(p.background=new le(n));let E=new Ds(u),v=E.fromScene(new Go,.04).texture;E.dispose(),p.environment=v,p.environmentIntensity=s;let y=new pn(o,t/e,.1,200),z=0,T=0,N=0,B=0,w="";function M(){let $=g.getBoundingClientRect(),b=window.innerWidth,x=window.innerHeight;if(!$.width||!$.height)return;let R=[$.left,$.top,$.width,b,x].map(O=>O.toFixed(1)).join();if(R===w)return;w=R,(N!==b||B!==x)&&(N=b,B=x,u.setPixelRatio(h()),u.setSize(b,x));let L=$.width/t;y.setViewOffset(t,e,z-$.left/L,T-$.top/L,b/L,x/L)}let D=0;function rt(){if(!at)return;let $=w;M(),$!==w&&Ut(),performance.now()<D?requestAnimationFrame(rt):D=0}function et(){let $=!D;D=performance.now()+1600,$&&requestAnimationFrame(rt)}let ht=!1,ct=[],at=!0,At=0,ft=[],pt=performance.now();function mt($){if(ht=!1,!at)return;let b=At?$-At:0;if(ct.length&&b>0&&b<1e3&&!document.hidden&&$-pt>2500){ft.push(b);let L=ft.length===15||ft.length>=45?ft.slice().sort((O,C)=>O-C)[ft.length>>1]:0;L>(ft.length>=45?50:120)?Rt(L):ft.length>=45&&(ft=[])}At=ct.length?$:0;let x=ct;ct=[],ct=x.filter(L=>{let O=Math.min(1,($-L.t0)/L.ms);return L.step(L.ease(Math.max(0,O))),O>=1?(L.done&&L.done(),!1):!0}).concat(ct),a&&M(),u.render(p,y),ct.length&&Ut()}function Rt($){ft=[];try{window.jcEv&&window.jcEv("view3d_slow",{quality:l,avg_ms:Math.round($)})}catch{}if(l>=2){window.jc3dSlow&&window.jc3dSlow();return}ox(++l),l>=2&&(u.shadowMap.autoUpdate=!1),u.setPixelRatio(h()),u.setSize(a&&N?N:t,a&&B?B:e),a||(g.style.width=t+"px",g.style.height=e+"px")}function Ut(){!ht&&at&&(ht=!0,requestAnimationFrame(mt))}let St={out:$=>1-Math.pow(1-$,3),inOut:$=>$<.5?4*$*$*$:1-Math.pow(-2*$+2,3)/2,lin:$=>$,back:$=>1+(1.6+1)*Math.pow($-1,3)+1.6*Math.pow($-1,2)};function Y($,b,x={}){if(x.instant){b(1),x.done&&x.done(),Ut();return}ct.push({t0:performance.now(),ms:$,step:b,ease:St[x.ease||"out"],done:x.done}),Ut()}let H=new Bo,K=new Ht,ut=new zn(new k(0,1,0),0),lt=new k;function ot($){let b=d.getBoundingClientRect();K.set(($.clientX-b.left)/b.width*2-1,-(($.clientY-b.top)/b.height)*2+1),H.setFromCamera(K,y)}function Ct($,b){return ot($),H.intersectObjects(b,!0)[0]||null}function Pt($,b=0){return ot($),ut.constant=-b,H.ray.intersectPlane(ut,lt)?lt.clone():null}function U($,b,{el:x=58,target:R=[0,0,0],margin:L=1.08,top:O=.55}={}){let C=x*Math.PI/180,J=Math.max(1.05,L),nt=new k,P=[];for(let G of[-$/2,$/2])for(let Lt of[-b/2,b/2])for(let _t of[0,O])P.push([R[0]+G,R[1]+_t,R[2]+Lt]);y.clearViewOffset();function j(G){y.position.set(R[0],R[1]+G*Math.sin(C),R[2]+G*Math.cos(C)),y.lookAt(R[0],R[1],R[2]),y.updateMatrixWorld()}function F(){let G=9,Lt=-9,_t=9,It=-9;for(let Vt of P)nt.set(Vt[0],Vt[1],Vt[2]).project(y),G=Math.min(G,nt.x),Lt=Math.max(Lt,nt.x),_t=Math.min(_t,nt.y),It=Math.max(It,nt.y);return[G,Lt,_t,It]}let I=.5,q=200;for(let G=0;G<40;G++){let Lt=(I+q)/2;j(Lt);let _t=F();(_t[1]-_t[0])/2*J<=1&&(_t[3]-_t[2])/2*J<=1?q=Lt:I=Lt}j(q);let X=F(),Q=t,yt=e,Dt=(X[0]+X[1])/2*Q/2,Wt=-(X[2]+X[3])/2*yt/2;a?(z=Dt,T=Wt,w="",M(),et()):(Math.abs(Dt)>.5||Math.abs(Wt)>.5)&&y.setViewOffset(Q,yt,Dt,Wt,Q,yt),y.updateProjectionMatrix()}let V=new Ge,A=new Ge;p.add(V,A);let gt=null;function it(){let $=_&&_.style.filter,b=!!$&&$!=="none";V.visible=!b,A.visible=b,p.background=b?null:vt.sky||null,_&&(_.style.visibility=b?"":"hidden"),Ut()}let xt=a?setInterval(()=>{let $=w;M(),$!==w&&(Ut(),et())},200):0;a&&(window.addEventListener("resize",et),_&&(gt=new MutationObserver(()=>{V.visible===(!!_.style.filter&&_.style.filter!=="none")&&it()}),gt.observe(_,{attributes:!0,attributeFilter:["style"]}))),d.addEventListener("webglcontextlost",$=>{$.preventDefault(),at&&window.jc3dLost&&window.jc3dLost()});function tt(){at=!1,ct=[];try{p.traverse($=>{[].concat($.material||[]).forEach(b=>{b.dispose&&!(b.userData&&b.userData.shared)&&b.dispose()})})}catch{}v.dispose(),u.dispose();try{u.forceContextLoss()}catch{}m.remove(),clearInterval(xt),gt&&gt.disconnect(),a&&(d.remove(),window.removeEventListener("resize",et),_&&!document.querySelector(".jc3d-full")&&(_.style.visibility=""))}let vt={renderer:u,scene:p,camera:y,el:g,cv:d,full:a,low:c,width:t,height:e,box:m,request:Ut,animate:Y,pick:Ct,ground:Pt,fit:U,destroy:tt,decor:V,under:A,themed:it,sky:null};return vt}function qo(i,{color:t="#fff",intensity:e=2.5,pos:n=[-4,10,6],size:s=6,map:r=1024}={}){let o=new No(t,e);o.position.set(n[0],n[1],n[2]),o.castShadow=!0,o.shadow.mapSize.set(r,r);let a=o.shadow.camera;return a.left=-s,a.right=s,a.top=s,a.bottom=-s,a.near=.5,a.far=40,o.shadow.bias=-5e-4,o.shadow.normalBias=.02,o.shadow.radius=3,i.add(o),i.add(o.target),o}function ln(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches||document.body.classList.contains("rm")}catch{return!1}}function gl(i,t){let e=document.createElement("div");return e.className="hand",e.style.setProperty("--dx",t[1]),e.style.setProperty("--dy",t[0]),e.innerHTML=window.ARROW_SVG||'<svg viewBox="0 0 48 48" width="56" height="56"><circle cx="24" cy="24" r="22" fill="#f59e0b"/><path d="M12 24h22M26 14l10 10-10 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',e.firstChild.style.transform="rotate("+(t[1]===1?0:t[1]===-1?180:t[0]===1?90:-90)+"deg)",i.appendChild(e),e}function pi(i,t){let e=t.clone().project(i.camera),n=i.cv.getBoundingClientRect();return[n.left+(e.x+1)/2*n.width,n.top+(1-e.y)/2*n.height]}function Vs(i,t,e){let n=gl(i.box,e),s=pi(i,t),r=i.box.getBoundingClientRect();n.style.left=(s[0]-r.left)/r.width*100+"%",n.style.top=(s[1]-r.top)/r.height*100+"%";let o=()=>{n.remove(),i.el.removeEventListener("pointerdown",o)};return i.el.addEventListener("pointerdown",o),n}var wr=["\u25CF","\u25B2","\u25A0","\u25C6","\u2605","\u271A"];function mi(){try{return document.body.classList.contains("cb")}catch{return!1}}function En(i,t=.36,e=!1){let n=Xo("sym"+i%wr.length,128,(r,o)=>{r.clearRect(0,0,o,o),r.font="900 "+Math.round(o*.7)+"px Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.lineWidth=o*.12,r.strokeStyle="rgba(0,0,0,.6)",r.strokeText(wr[i%wr.length],o/2,o/2+o*.04),r.fillStyle="#fff",r.fillText(wr[i%wr.length],o/2,o/2+o*.04)}),s=new hi(new Kn({map:n,transparent:!0,depthWrite:!1,depthTest:!e}));return s.scale.set(t,t,1),s.renderOrder=e?10:5,s}Me.tonemapping_pars_fragment=Me.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{ return color; \}/,"vec3 CustomToneMapping( vec3 color ) { color = NeutralToneMapping( min( max( color, vec3( 0.0 ) ), vec3( 64.0 ) ) ); float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ); return clamp( mix( vec3( l ), color, 1.14 ), 0.0, 1.0 ); }");wn.physical.fragmentShader=wn.physical.fragmentShader.replace("float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );","float dotNVcc = max( 0.4, saturate( dot( geometryClearcoatNormal, geometryViewDir ) ) );");var Gn=(i,t,e)=>new k(i,t,e);function Pe(i,t,e){return"#"+new le(i).lerp(new le(t),e).getHexString()}var Gs=5,Qt=(i=0,t=1)=>(Gs=Gs*16807%2147483647,i+(t-i)*Gs/2147483647),gi=i=>{Gs=i},Ni={};function je(i,t,e,n,s){let r=i+(s?s.join("x"):"");if(Ni[r])return Ni[r];let o=Ni[i]||(()=>{let c=document.createElement("canvas");c.width=t,c.height=e;let l=Gs;gi(t+i.length*7+11),n(c.getContext("2d",{willReadFrequently:!0}),t,e),gi(l);let h=new ui(c);return h.colorSpace=en,h.anisotropy=4,h})();if(Ni[i]=o,!s)return o;let a=o.clone();return a.wrapS=a.wrapT=Di,a.repeat.set(s[0],s[1]),a.needsUpdate=!0,Ni[r]=a}var he={wood:(i,t,e=[1,1])=>je("wd"+i+t,512,512,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let o=0;o<120;o++){let a=Qt(0,r),c=Qt(0,6),l=Qt(2,9);n.strokeStyle=Pe(i,t,Qt(.2,1)),n.globalAlpha=Qt(.12,.5),n.lineWidth=Qt(.6,3.5),n.beginPath(),n.moveTo(0,a);for(let h=0;h<=s;h+=16)n.lineTo(h,a+Math.sin(h/90+c)*l);n.stroke()}},e),speck:(i,t,e=2600,n=[.8,2.6],s=[1,1])=>je("sp"+i+t.join("")+e+n[1],512,512,(r,o,a)=>{r.fillStyle=i,r.fillRect(0,0,o,a);for(let c=0;c<e;c++)r.fillStyle=t[c%t.length],r.globalAlpha=Qt(.2,.7),r.beginPath(),r.arc(Qt(0,o),Qt(0,a),Qt(n[0],n[1]),0,7),r.fill()},s),grass:(i,t,e=[1,1])=>je("gr"+i+t.join(""),512,512,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let o=0;o<4200;o++){n.strokeStyle=t[o%t.length],n.globalAlpha=Qt(.25,.75),n.lineWidth=Qt(1,2.2);let a=Qt(0,s),c=Qt(0,r);n.beginPath(),n.moveTo(a,c),n.lineTo(a+Qt(-4,4),c-Qt(4,11)),n.stroke()}},e),text:(i,t={})=>je("tx"+i+JSON.stringify(t),256,256,(e,n,s)=>{t.bg&&(e.fillStyle=t.bg,e.fillRect(0,0,n,s)),e.font="900 "+(t.size||150)+"px Rubik, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",t.stroke&&(e.lineWidth=t.lw||22,e.lineJoin="round",e.strokeStyle=t.stroke,e.strokeText(i,n/2,s/2+8)),e.fillStyle=t.color||"#fff",e.fillText(i,n/2,s/2+8)}),glow:()=>je("glow",128,128,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.5)"),e.addColorStop(.6,"rgba(255,255,255,.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),star:()=>je("star",128,128,i=>{i.fillStyle="#fff",i.translate(64,64),i.beginPath();for(let t=0;t<8;t++){let e=t*Math.PI/4,n=t%2?11:62;i.lineTo(Math.cos(e)*n,Math.sin(e)*n)}i.fill()}),beam:()=>je("beam",256,64,(i,t,e)=>{for(let n=0;n<e;n++){let s=Math.pow(1-Math.abs(n-e/2)/(e/2),1.3),r=i.createLinearGradient(0,0,t,0);r.addColorStop(0,`rgba(255,255,255,${s})`),r.addColorStop(1,`rgba(255,255,255,${s*.12})`),i.fillStyle=r,i.fillRect(0,n,t,1)}}),normal:(i=1,t=[2,2])=>{let e="nm"+i+t.join("x");if(Ni[e])return Ni[e];let n=128,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d",{willReadFrequently:!0}),o=r.createImageData(n,n),a=Gs;gi(77);let c=[...Array(9)].map(()=>[Math.round(Qt(-7,7)),Math.round(Qt(-7,7)),Qt(0,6.28),Qt(.3,1)]);gi(a);let l=(f,u)=>c.reduce((d,g)=>d+Math.sin((f*g[0]+u*g[1])/n*6.2832+g[2])*g[3],0);for(let f=0;f<n;f++)for(let u=0;u<n;u++){let d=l(u,f),g=(l(u+1,f)-d)*2*i,_=(l(u,f+1)-d)*2*i,m=Math.hypot(g,_,1),p=(f*n+u)*4;o.data[p]=(-g/m*.5+.5)*255,o.data[p+1]=(-_/m*.5+.5)*255,o.data[p+2]=(1/m*.5+.5)*255,o.data[p+3]=255}r.putImageData(o,0,0);let h=new ui(s);return h.wrapS=h.wrapT=Di,h.repeat.set(t[0],t[1]),Ni[e]=h}};function Qe(i,t){var lt,ot,Ct,Pt;let e=Yo(i,{width:t.width,height:t.height,bg:null,env:(lt=t.env)!=null?lt:.55,exposure:(t.exp||1)*.78,fov:t.fov||32,full:!0}),{scene:n,decor:s,under:r}=e,o=Tr();e.sky=new le(t.bg||"#BFE6F5");let a=qo(n,{color:t.sunc||"#FFF1D6",intensity:(ot=t.sun)!=null?ot:2.6,pos:t.sp||[-5,11,4],size:t.size||7,map:o?1024:2048});a.shadow.normalBias=.03,a.shadow.radius=5,a.shadow.camera.far=60,n.add(new Os(t.sky||"#DCEBFF",t.gnd||"#B79B7A",(Ct=t.hemi)!=null?Ct:.9));let c=new ce(new Ye(60,60),new Mr({opacity:.3}));c.rotation.x=-Math.PI/2,c.position.y=(Pt=t.floor)!=null?Pt:-.3,c.receiveShadow=!0,r.add(c);let l={};function h(U,V={}){let A=U&&U.isTexture,gt=(A?U.uuid:U)+"|";for(let xt of Object.keys(V))gt+=xt+":"+(V[xt]&&V[xt].isTexture?V[xt].uuid:V[xt]&&V[xt].isVector2?V[xt].x:V[xt])+";";if(l[gt])return l[gt];let it=Object.assign({color:A?"#fff":U,map:A?U:null,roughness:.6,metalness:0,envMapIntensity:.7},V);return l[gt]=V.clearcoat&&!o?new Ke(it):new we((delete it.clearcoat,delete it.clearcoatRoughness,it))}let f=(U,V={})=>h(U,Object.assign({roughness:.22,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1},V)),u=(U,V={})=>h(U,Object.assign({roughness:.24,metalness:1,envMapIntensity:1.5},V)),d=(U,V=1.5)=>l["e"+U+V]||(l["e"+U+V]=new Oe({color:new le(U).multiplyScalar(V),toneMapped:!1})),g=(U,V=0,A=0,gt=0,it)=>(U.position.set(V,A,gt),(it||n).add(U),U),_=(U,V,A=!0)=>{let gt=new ce(U,V);return gt.castShadow=A,gt.receiveShadow=!0,gt},m={},p=(U,V)=>m[U]||(m[U]=V()),E=(U,V,A,gt,it,xt,tt,vt,$,b=3)=>(gt=Math.min(gt,U/2-.001,V/2-.001,A/2-.001),g(_(p("b"+[U,V,A,gt,b].join(),()=>new Ui(U,V,A,b,gt)),it),xt,tt+V/2,vt,$)),v=(U,V,A,gt,it,xt,tt,vt,$=32)=>g(_(p("c"+[U,V,A,$].join(),()=>new gn(U,V,A,$)),gt),it,xt+A/2,tt,vt),y=(U,V,A,gt,it,xt,tt=1,vt=24)=>{let $=g(_(p("s"+U+","+vt,()=>new yn(U,vt,Math.round(vt*.7))),V),A,gt,it,xt);return $.scale.y=tt,$},z=(U,V,A,gt,it,xt,tt,vt=1,$=40)=>{let b=g(_(p("t"+[U,V,$].join(),()=>new Mn(U,V,12,$)),A),gt,it,xt,tt);return vt&&(b.rotation.x=Math.PI/2),b},T=(U,V,A,gt,it,xt,tt,vt=14)=>g(_(p("k"+[U,V,vt].join(),()=>new fi(U,V,vt)),A),gt,it,xt,tt),N=(U,V,A,gt,it,xt,tt)=>{let vt=g(_(new Ye(U,V),A,!1),gt,it,xt,tt);return vt.rotation.x=-Math.PI/2,vt},B=(U,V=.5)=>new Fi(U,!1,"catmullrom",V),w=(U,V,A,gt,it=60,xt=12)=>{let tt=_(new Hn(Array.isArray(U)?B(U):U,it,V,xt),A);return(gt||n).add(tt),tt},M=(U,V,A,gt,it,xt)=>g(_(new gr(U.map(tt=>new Ht(tt[0],tt[1])),28),V),A,gt,it,xt),D=(U=0,V=0,A=0,gt)=>{let it=new Ge;return it.position.set(U,V,A),(gt||n).add(it),it};function rt(U,V,A,gt,it,xt=60,tt=1){let vt=[],$=[],b=[],x=[],R=U.getLength();for(let P=0;P<=xt;P++){let j=P/xt,F=U.getPointAt(j),I=U.getTangentAt(j),q=Gn(-I.z,0,I.x).normalize();for(let X of[-1,1])vt.push(F.x+q.x*X*V/2,gt,F.z+q.z*X*V/2),$.push(X<0?0:1,j*R*tt),x.push(0,1,0);if(P<xt){let X=P*2;b.push(X,X+2,X+1,X+1,X+2,X+3)}}let L=new Ce;L.setAttribute("position",new de(vt,3)),L.setAttribute("normal",new de(x,3)),L.setAttribute("uv",new de($,2));let O=Gn(vt[0],0,vt[2]),C=Gn(vt[6],0,vt[8]),J=Gn(vt[3],0,vt[5]);if(C.sub(O).cross(J.sub(O)).y<0)for(let P=0;P<b.length;P+=3){let j=b[P+1];b[P+1]=b[P+2],b[P+2]=j}L.setIndex(b);let nt=_(L,A,!1);return(it||n).add(nt),nt}let et=(U,V,A,gt,it,xt,tt,vt,$,b)=>{let x=new hi(new Kn({map:U,color:xt,transparent:!0,opacity:tt,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:b||Ai}));return x.position.set(V,A,gt),x.scale.set(it,it,1),x.renderOrder=vt,($||n).add(x),x},ht=(U,V,A,gt,it,xt=1,tt)=>et(he.glow(),U,V,A,gt,it,xt,20,tt,Pi),ct=(U,V,A,gt,it="#fff6c0",xt=1,tt)=>et(he.star(),U,V,A,gt,it,xt,21,tt);function at(U,V,A,gt,it="#fff6c0",xt=9){let tt=D(U,V,A),vt=[...Array(xt)].map(($,b)=>{let x=b/xt*6.283;return[ct(0,0,0,.01,b%3?it:"#fff",1,tt),Math.cos(x),Math.sin(x),b%2?.42:.24]});e.animate(520,$=>{vt.forEach(([b,x,R,L])=>{b.position.set(x*gt*(.5+.6*$),.4*$,R*gt*(.5+.6*$));let O=Math.sin(Math.PI*$)*L*gt;b.scale.set(O+.001,O+.001,1)})},{done:()=>n.remove(tt)})}function At(U,V,A,gt,it,xt,tt,vt=0){let $=_(new Ye(V,A),h(U,{transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}),!1);return $.rotation.set(-Math.PI/2,0,vt),$.position.set(gt,it,xt),(tt||n).add($),$}let ft=(U,V,A,gt,it={})=>N(U,V,h(A,Object.assign({roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.05,normalMap:he.normal(it.n||.5,it.rep||[6,10]),normalScale:new Ht(.5,.5),envMapIntensity:1.2},it.m||{})),0,gt,0,it.p),pt=U=>p("leaf"+U.toFixed(1),()=>{let V=[],A=[],it=new Ce;for(let xt=0;xt<=6;xt++){let tt=xt/6,vt=.32*Math.sin(tt*2.6)-tt*tt*.55,$=.17*Math.sin(Math.PI*Math.pow(tt,.7))+.01;for(let b of[-1,0,1])V.push(tt*U,vt-(b?.07:0),$*b);if(xt<6){let b=xt*3;A.push(b,b+1,b+3,b+1,b+4,b+3,b+1,b+2,b+4,b+2,b+5,b+4)}}return it.setAttribute("position",new de(V,3)),it.setIndex(A),it.computeVertexNormals(),it});function mt(U,V,A,gt=1,it){let xt=D(U,V,A,it);xt.scale.setScalar(gt);let tt=Qt(0,6),vt=Gn(Math.cos(tt)*.35,1.9,Math.sin(tt)*.35);w([Gn(0,0,0),Gn(vt.x*.3,.8,vt.z*.3),vt],.09,h("#A9713F",{roughness:.9}),xt,10,7);for(let $=0;$<9;$++){let b=_(pt(Qt(.95,1.2)),h($%2?"#2F9E4F":"#49B85C",{side:2,roughness:.6}));b.position.copy(vt),b.rotation.y=-($*.698+tt),xt.add(b)}for(let $=0;$<3;$++)y(.1,h("#7A4A22"),vt.x+Math.cos($*2.1)*.12,vt.y-.08,vt.z+Math.sin($*2.1)*.12,xt,1,10);return xt}function Rt(U,V,A,gt=1,it="#4FAF4A",xt){let tt=D(U,V,A,xt);return tt.scale.setScalar(gt),v(.08,.12,.6,h("#8A5A33"),0,0,0,tt,8),[[0,.95,0,.48],[.3,.8,.12,.32],[-.28,.82,.1,.34],[.05,.78,.3,.32],[0,1.25,-.05,.33]].forEach((vt,$)=>y(vt[3],h(Pe(it,$%2?"#ffffff":"#000000",.08),{roughness:.85}),vt[0],vt[1],vt[2],tt,.92,14)),tt}function Ut(U,V,A,gt=1,it="#2F7D55",xt,tt){let vt=D(U,V,A,tt);vt.scale.setScalar(gt),v(.08,.1,.3,h("#7A4F2E"),0,0,0,vt,8);for(let $=0;$<3;$++)T(.55-$*.13,.7,h(it,{roughness:.9}),0,.55+$*.38,0,vt,12),xt&&T(.4-$*.1,.42,h("#F4FAFF",{roughness:.7}),0,.72+$*.38,0,vt,12);return vt}function St(U,V,A,gt,it=1,xt){let tt=D(U,V,A,xt);tt.scale.setScalar(it),v(.015,.02,.22,h("#3E9A3C"),0,0,0,tt,5);for(let vt=0;vt<6;vt++)y(.07,h(gt,{roughness:.5}),Math.cos(vt*1.047)*.085,.24,Math.sin(vt*1.047)*.085,tt,.55,8);return y(.055,h("#FFD84D"),0,.26,0,tt,.8,8),y(.07,h("#58B04A"),.09,.06,.03,tt,.4,8),tt}function Y(U,V,A,gt,it="#9AA3AE",xt){let tt=new Qi(gt,1),vt=tt.attributes.position,$=Gn();for(let b=0;b<vt.count;b++){$.fromBufferAttribute(vt,b);let x=1+.16*Math.sin($.x*9+$.y*7+$.z*11+U*5);vt.setXYZ(b,$.x*x,$.y*x*.7,$.z*x)}return tt.computeVertexNormals(),g(_(tt,h(it,{roughness:.95,flatShading:!0})),U,V,A,xt)}function H(U,V,A,gt=1,it="#E5383B",xt){let tt=D(U,V,A,xt);tt.scale.setScalar(gt),v(.3,.38,.12,h("#C9CFD8"),0,0,0,tt,20);for(let vt=0;vt<4;vt++)v(.27-(vt+1)*.028,.27-vt*.028,.2,f(vt%2?it:"#FFFFFF"),0,.12+vt*.2,0,tt,20);return v(.24,.22,.05,h("#2B3245"),0,.92,0,tt,20),v(.13,.13,.2,d("#FFE9A0",1.6),0,.97,0,tt,14),T(.22,.22,f(it),0,1.28,0,tt,20),y(.035,u("#FFD04A"),0,1.41,0,tt,1,8),tt}function K(U){U.updateMatrixWorld(!0);let V=U.matrixWorld.clone().invert(),A=new Map,gt=[],it=new De;U.traverse(tt=>{if(tt!==U)if(tt.isMesh&&!tt.isInstancedMesh&&!tt.material.transparent&&!tt.userData.keep){let vt=tt.material.uuid+(tt.castShadow?1:0);A.has(vt)||A.set(vt,[]),A.get(vt).push(tt)}else(tt.isMesh||tt.isSprite||tt.isLight)&&gt.push(tt)});let xt=[];return A.forEach(tt=>{let vt=0,$=0;tt.forEach(j=>{vt+=j.geometry.attributes.position.count,$+=j.geometry.index?j.geometry.index.count:j.geometry.attributes.position.count});let b=new Float32Array(vt*3),x=new Float32Array(vt*3),R=new Float32Array(vt*2),L=new Uint32Array($),O=Gn(),C=new Ee,J=0,nt=0;tt.forEach(j=>{let F=j.geometry.attributes,I=F.position.count;it.multiplyMatrices(V,j.matrixWorld),C.getNormalMatrix(it);for(let yt=0;yt<I;yt++)O.fromBufferAttribute(F.position,yt).applyMatrix4(it).toArray(b,(J+yt)*3),F.normal&&O.fromBufferAttribute(F.normal,yt).applyMatrix3(C).normalize().toArray(x,(J+yt)*3),F.uv&&(R[(J+yt)*2]=F.uv.getX(yt),R[(J+yt)*2+1]=F.uv.getY(yt));let q=j.geometry.index,X=q?q.count:I,Q=it.determinant()<0;for(let yt=0;yt<X;yt++){let Dt=Q?yt-yt%3+[0,2,1][yt%3]:yt;L[nt+yt]=J+(q?q.getX(Dt):Dt)}J+=I,nt+=X});let P=new Ce;P.setAttribute("position",new Le(b,3)),P.setAttribute("normal",new Le(x,3)),P.setAttribute("uv",new Le(R,2)),P.setIndex(new Le(L,1)),xt.push(_(P,tt[0].material,tt[0].castShadow))}),gt.forEach(tt=>U.attach(tt)),[...U.children].forEach(tt=>{gt.includes(tt)||U.remove(tt)}),xt.forEach(tt=>U.add(tt)),U}function ut(U,V,A,gt){var b;let it=U/7.4,xt=((b=t.floor)!=null?b:-.3)*(1-it),tt=D(0,xt,V,s),vt=D(0,xt,A,s),$=D(0,0,0,s);tt.scale.setScalar(it),vt.scale.setScalar(it),gi(5),gt(tt,vt,$,it),[tt,vt,$].forEach(K),e.themed()}return window.__jcTest&&(window.__jcTest.view=e,window.__jcTest.V=Gn),Object.assign(e,{view:e,low:o,V:Gn,M:h,gloss:f,metal:u,emit:d,add:g,mesh:_,rb:E,cyl:v,sph:y,tor:z,cone:T,plane:N,curve:B,tube:w,lathe:M,grp:D,ribbon:rt,glow:ht,spark:ct,burst:at,decal:At,water:ft,palm:mt,tree:Rt,pine:Ut,flower:St,rock:Y,lighthouse:H,bake:K,scenery:ut})}function hn(i){let t=Math.min(Math.min(innerWidth,540)-16,440);return{width:t,height:Math.round(t*i)}}var xl=new Map,Cn=(i,t)=>(xl.has(i)||xl.set(i,t()),xl.get(i)),ze=.78,Bi=.03,Ws={hatch:{clr:.09,belt:.37,hoodY:.33,deckY:.4,roof:.66,g0:-.48,g1:-.42,g2:.06,g3:.22,tw:.84,r:.135,w:.1},sedan:{clr:.085,belt:.34,hoodY:.3,deckY:.34,roof:.6,g0:-.28,g1:-.17,g2:.08,g3:.22,tw:.82,r:.14,w:.11},coupe:{clr:.07,belt:.29,hoodY:.25,deckY:.3,roof:.5,g0:-.4,g1:-.12,g2:.02,g3:.18,tw:.78,r:.15,w:.13},super:{clr:.06,belt:.25,hoodY:.19,deckY:.29,roof:.42,g0:-.24,g1:-.06,g2:.06,g3:.26,tw:.74,r:.155,w:.14},gt:{clr:.07,belt:.28,hoodY:.24,deckY:.29,roof:.47,g0:-.36,g1:-.16,g2:0,g3:.16,tw:.76,r:.155,w:.13},suv:{clr:.13,belt:.44,hoodY:.42,deckY:.5,roof:.74,g0:-.47,g1:-.44,g2:.14,g3:.24,tw:.86,r:.17,w:.13}},ax=["hatch","sedan","coupe","super","gt"];function cx(i,t){let e=t/2,n=a=>a*t,s=i.r+.025,r=e-.3,o=new di;return o.moveTo(-e+.05,i.clr),o.lineTo(-r-s,i.clr),o.absarc(-r,i.clr,s,Math.PI,0,!0),o.lineTo(r-s,i.clr),o.absarc(r,i.clr,s,Math.PI,0,!0),o.lineTo(e-.06,i.clr),o.quadraticCurveTo(e,i.clr,e,i.clr+.06),o.lineTo(e,i.hoodY-.05),o.quadraticCurveTo(e,i.hoodY,e-.08,i.hoodY+.005),o.lineTo(n(i.g3),i.belt),o.lineTo(n(i.g0),i.belt),o.lineTo(-e+.06,i.deckY),o.quadraticCurveTo(-e,i.deckY,-e,i.deckY-.06),o.lineTo(-e,i.clr+.05),o.quadraticCurveTo(-e,i.clr,-e+.05,i.clr),o}function pu(i,t,e){let n=new vr(i,{depth:t-2*e,bevelEnabled:!0,bevelThickness:e,bevelSize:Bi,bevelSegments:4,curveSegments:12});return n.translate(0,0,-(t-2*e)/2),n.computeVertexNormals(),n}var lx=(i,t)=>Cn("b"+i+t,()=>pu(cx(Ws[i],t),ze,.07));function mu(i,t,e=0){let n=r=>r*t,s=new di;return s.moveTo(n(i.g0)+e*1.6,i.belt+.005),s.lineTo(n(i.g1)+e,i.roof-e),s.lineTo(n(i.g2)-e,i.roof-e),s.lineTo(n(i.g3)-e*1.6,i.belt+.005),s.closePath(),s}var hx=(i,t)=>Cn("c"+i+t,()=>pu(mu(Ws[i],t),ze*Ws[i].tw,.05)),ux=(i,t)=>Cn("sg"+i+t,()=>{let e=Ws[i],n=new vr(mu(e,t,.045),{depth:ze*e.tw+2*Bi+.012,bevelEnabled:!1});return n.translate(0,0,-(ze*e.tw+2*Bi+.012)/2),n}),fx=()=>Un("plate2",128,(i,t)=>{i.fillStyle="#f8fafc",i.fillRect(0,0,t,t),i.fillStyle="#1f2937",i.font="700 "+t*.36+"px monospace",i.textAlign="center",i.textBaseline="middle",i.fillText("JC 01",t/2,t/2)}),gu=()=>Un("carShadow",128,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,t*.08,t/2,t/2,t/2);e.addColorStop(0,"rgba(0,0,0,.5)"),e.addColorStop(.65,"rgba(0,0,0,.25)"),e.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)});function dx(i,t,e,n,s,r){let o=ye.matte("#17191e",{roughness:.85}),a=Math.sign(n),c=ie(Cn("tire"+t.r+t.w,()=>new gn(t.r,t.r,t.w,28).rotateX(Math.PI/2)),o,[e,t.r,n]);i.add(c);let l=n+a*(t.w/2-.004);i.add(ie(Cn("rim"+t.r,()=>new gn(t.r*.66,t.r*.66,.012,24).rotateX(Math.PI/2)),s,[e,t.r,l],{cast:!1}));let h=r?10:5;for(let f=0;f<h;f++){let u=f/h*Math.PI*2,d=ie(Cn("sp"+t.r+h,()=>new nn(t.r*.56,r?.016:.03,.012)),ye.matte("#2a2e35"),[e+Math.cos(u)*t.r*.3,t.r+Math.sin(u)*t.r*.3,l+a*.004],{cast:!1});d.rotation.z=u,i.add(d)}i.add(ie(Cn("hub"+t.r,()=>new gn(t.r*.13,t.r*.13,.016,12).rotateX(Math.PI/2)),s,[e,t.r,l+a*.006],{cast:!1}))}function px(i,t,e,n,s){let r=t/2,o=.74;i.add(ie(We(o,.5,ze,.1,4),e,[r-o/2,.38,0])),i.add(ie(We(.04,.2,ze*.84,.02),s,[r-.005,.5,0],{cast:!1}));for(let a of[-1,1])i.add(ie(We(.28,.17,.01,.01),s,[r-.26,.5,a*(ze/2+.003)],{cast:!1}));i.add(ie(We(t-o-.03,.66,ze,.04,3),ye.matte("#eef0f3",{roughness:.55}),[-r+(t-o-.03)/2,.46,0])),i.add(ie(We(t-o-.06,.06,ze+.01,.01),e,[-r+(t-o-.03)/2,.3,0],{cast:!1})),i.add(ie(We(t-.1,.07,ze*.8,.02),n,[0,.15,0],{cast:!1}))}var mx=["hatch","sedan","coupe","super","gt"];function _l(i,t){let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)}function gx(i){return Cn("m:"+i,()=>{let t=window.JCCARS[i],e={},n=new An;for(let s of Object.keys(t)){let[r,o,a,c]=t[s],l=_l(r,Int16Array),h=_l(o,Int8Array),f=new Float32Array(l.length),u=new Float32Array(h.length);for(let g=0;g<l.length;g++)f[g]=l[g]/8e3;for(let g=0;g<h.length;g++)u[g]=h[g]/127;let d=new Ce;d.setAttribute("position",new Le(f,3)),d.setAttribute("normal",new Le(u,3)),d.setIndex(new Le(_l(a,c===2?Uint16Array:Uint32Array),1)),d.computeBoundingBox(),n.union(d.boundingBox),e[s]=d}return{geos:e,box:n}})}var xx=()=>Cn("mmats",()=>({glass:new Ke({color:"#1d2630",roughness:.04,metalness:.3,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2}),black:ye.matte("#15171b",{roughness:.6}),chrome:ye.metal("#e6e9ee",{roughness:.1}),rim:ye.metal("#c9cdd3",{roughness:.22}),gold:ye.metal("#d9b45a",{roughness:.2}),steel:ye.metal("#8d9298",{roughness:.4}),tire:ye.matte("#1b1c1f",{roughness:.88}),head:ye.glow("#fff7e0",2.2),tail:ye.glow("#ff2d20",1.7),plate:ye.matte("#eef0f2",{roughness:.5}),disc:ye.metal("#6b6e73",{roughness:.4}),caliper:ye.matte("#c0261c",{roughness:.4})}));function _x(i,t,e,n,s){let{geos:r,box:o}=gx(i),a=xx(),c=new Ke({color:t,roughness:s>=3?.22:.3,metalness:s>=2?.35:.12,clearcoat:1,clearcoatRoughness:.04}),l=new Ge,h=new Ge,f=e-.2,u=o.max.x-o.min.x,d=o.max.z-o.min.z,g=Math.min(f/u,.86/d);for(let p of Object.keys(r)){let E=new ce(r[p],p==="paint"?c:a[p]||a.black);E.castShadow=p==="paint"||p==="tire",E.receiveShadow=!0,h.add(E)}h.scale.setScalar(g),h.position.x=-(o.min.x+o.max.x)/2*g,h.position.z=-(o.min.z+o.max.z)/2*g,l.add(h);let _=new ce(Cn("shg"+e,()=>new Ye(f+.3,ze+.22)),new Oe({map:gu(),transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.008,l.add(_);let m=ie(We(f+.26,.02,ze+.24,.1),ye.glow("#ffc533",2.2),[0,.012,0],{cast:!1});if(m.visible=!!n,l.add(m),l.userData.ring=m,n){let p=(o.max.y-o.min.y)*g,E=ie(Cn("pin",()=>new Po(.13)),ye.glow("#ffc533",1.8),[0,p+.32,0],{cast:!1});E.scale.set(1,1.5,1),l.add(E),l.userData.pin=E}return l.traverse(p=>{p.userData.car=l}),l}function xu(i,t,e,n=0){let s=t===3?n<=1?"van":"pickup":mx[Math.min(n,4)];if(typeof window!="undefined"&&window.JCCARS&&window.JCCARS[s+"_lo"]&&Tr()&&(s+="_lo"),typeof window!="undefined"&&window.JCCARS&&window.JCCARS[s])try{return _x(s,i,t,e,n)}catch(r){try{console.error("jccars",r)}catch{}}return yx(i,t,e,n)}function yx(i,t,e,n=0){let s=new Ge,r=t-.2,o=r/2,a=t===3&&n<=1,c=t===3?"suv":ax[n],l=a?Ws.suv:Ws[c],h=new Ke({color:i,roughness:n>=3?.2:.3,metalness:n>=2?.45:.15,clearcoat:1,clearcoatRoughness:.04}),f=ye.matte("#1c1f25",{roughness:.65}),u=ye.matte("#2b2f37",{roughness:.5}),d=ye.metal("#e3e7ec",{roughness:.12}),g=new Ke({color:"#4c5f75",roughness:.05,metalness:.6,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.2,emissive:"#18232f",emissiveIntensity:.4}),_=n>=4?ye.metal("#d9b45a",{roughness:.22}):n>=2?ye.metal("#c9cdd3",{roughness:.18}):ye.metal("#b4bac3",{roughness:.3}),m=new ce(Cn("shg"+t,()=>new Ye(r+.3,ze+.22)),new Oe({map:gu(),transparent:!0,depthWrite:!1}));if(m.rotation.x=-Math.PI/2,m.position.y=.008,s.add(m),a)px(s,r,h,f,g);else{let D=at=>at*r,rt=at=>at+Bi;s.add(ie(lx(c,r),h)),s.add(ie(hx(c,r),h)),s.add(ie(ux(c,r),g,null,{cast:!1}));let et=ze*l.tw-.1,ht=(at,At,ft,pt)=>{let mt=ft-at,Rt=pt-At,Ut=Math.hypot(mt,Rt),St=ie(new nn(Ut*.86,.008,et),g,[(at+ft)/2,(At+pt)/2,0],{cast:!1});St.rotation.z=Math.atan2(Rt,mt),St.translateY(Bi+.003),s.add(St)};ht(D(l.g2),l.roof,D(l.g3),l.belt),ht(D(l.g0),l.belt,D(l.g1),l.roof);for(let at of[-1,1])s.add(ie(We(.07,.045,.07,.02),n>=3?u:h,[D(l.g3)-.03,l.belt+.04,at*(ze*l.tw/2+.05)],{cast:!1}));let ct=D((l.g1+l.g2)/2);for(let at of[-1,1]){let At=at*(ze/2+.002);s.add(ie(new nn(.005,l.belt-l.clr-.07,.003),f,[ct,(l.belt+l.clr)/2+.01,At],{cast:!1})),s.add(ie(new nn(.005,l.belt-l.clr-.07,.003),f,[D(l.g3)-.02,(l.belt+l.clr)/2+.01,At],{cast:!1})),s.add(ie(We(.06,.014,.008,.004),n>=1?d:u,[ct-.09,l.belt-.05,at*(ze/2+.004)],{cast:!1}))}if(c==="sedan"||c==="gt")for(let at of[-1,1])s.add(ie(new nn(D(l.g3)-D(l.g0)-.04,.01,.006),d,[(D(l.g3)+D(l.g0))/2,l.belt-.005,at*(ze/2+.003)],{cast:!1}));if(c==="coupe"){let at=ye.paint("#f3f4f6"),At=(ft,pt,mt,Rt)=>{let Ut=mt-ft,St=Rt-pt;for(let Y of[-.06,.06]){let H=ie(new nn(Math.hypot(Ut,St)*.96,.004,.05),at,[(ft+mt)/2,(pt+Rt)/2,Y],{cast:!1});H.rotation.z=Math.atan2(St,Ut),H.translateY(rt(0)+.002),s.add(H)}};At(D(l.g3),l.belt,o-.08,l.hoodY+.005),At(D(l.g1),l.roof,D(l.g2),l.roof),At(-o+.06,l.deckY,D(l.g0),l.belt)}if(c==="super"){for(let at of[-.22,.22])s.add(ie(new nn(.03,.07,.02),u,[-o+.1,rt(l.deckY)+.03,at],{cast:!1}));s.add(ie(We(.13,.018,ze*.86,.008),u,[-o+.09,rt(l.deckY)+.07,0]));for(let at of[-1,1])s.add(ie(We(.22,.07,.01,.02),f,[D(l.g0)+.02,l.belt-.08,at*(ze/2+.003)],{cast:!1}))}c==="gt"&&s.add(ie(We(.06,.02,ze*.8,.008),h,[-o+.03,rt(l.deckY)+.005,0]))}let p=l.clr+.06;s.add(ie(We(.06,.09,ze-.06,.03),u,[o+.01,p,0])),s.add(ie(We(.06,.09,ze-.06,.03),u,[-o-.01,p,0])),a||s.add(ie(We(.012,.045,ze*(n>=3?.5:.36),.01),n>=1&&n<=2?d:f,[o+Bi+.002,l.hoodY-.07,0],{cast:!1}));let E=new we({map:fx(),roughness:.5});for(let D of[1,-1]){let rt=new ce(Cn("plg",()=>new Ye(.2,.055)),E);rt.position.set(D*(o+.042),p,0),rt.rotation.y=D*Math.PI/2,s.add(rt)}let v=ye.glow("#fff7e0",2.2),y=ye.glow("#ff2d20",1.7),z=n>=2&&!a,T=z?.17:.13,N=z?.03:.055,B=a?.32:l.hoodY-.035,w=a?.32:l.deckY-.05;for(let D of[-1,1])s.add(ie(We(.025,N,T,.01),v,[o+Bi+.004,B,D*(ze/2-T/2-.04)],{cast:!1})),s.add(ie(We(.025,N,T,.01),y,[-o-Bi-.004,w,D*(ze/2-T/2-.04)],{cast:!1}));for(let D of[o-.3,-o+.3])for(let rt of[-1,1])dx(s,l,D,rt*(ze/2-l.w/2+.004),_,n>=2);let M=ie(We(r+.26,.02,ze+.24,.1),ye.glow("#ffc533",1.2),[0,.01,0],{cast:!1});return M.visible=!!e,s.add(M),s.userData.ring=M,vx(s)}function vx(i){i.updateMatrixWorld(!0);let t=new Set([i.userData.ring]),e=new Map,n=new Ge;return i.children.forEach(s=>{s.isMesh&&s.material.depthWrite===!1&&t.add(s)}),i.traverse(s=>{if(!s.isMesh||t.has(s))return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let a of Object.keys(r.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&r.deleteAttribute(a);r.attributes.uv||r.setAttribute("uv",new Le(new Float32Array(r.attributes.position.count*2),2)),r.applyMatrix4(s.matrixWorld);let o=e.get(s.material)||{geos:[],cast:!1};o.geos.push(r),o.cast=o.cast||s.castShadow,e.set(s.material,o)}),e.forEach((s,r)=>{let o=new ce(Mx(s.geos),r);o.castShadow=s.cast,o.receiveShadow=!0,n.add(o)}),t.forEach(s=>n.add(s)),n.userData.ring=i.userData.ring,n.traverse(s=>{s.userData.car=n}),n}function Mx(i){let t=new Ce;for(let e of["position","normal","uv"]){let n=i[0].attributes[e].itemSize,s=0;i.forEach(a=>{s+=a.attributes[e].count*n});let r=new Float32Array(s),o=0;i.forEach(a=>{r.set(a.attributes[e].array,o),o+=a.attributes[e].count*n}),t.setAttribute(e,new Le(r,n))}return t}var He=6,Ex=2,_u=["#3b82f6","#eab308","#10b981","#a855f7","#f97316","#06b6d4","#84cc16","#6366f1","#14b8a6","#f2f4f8","#0ea5e9","#d97706"],bx=i=>i===0?"#e53935":_u[i*5%_u.length];function Sx(i,t){let e=new Array(He*He).fill(-1);return i.forEach((n,s)=>{if(s!==t)for(let r=0;r<n.len;r++)e[(n.y+(n.h?0:r))*He+n.x+(n.h?r:0)]=s}),e}function wx(i,t){let e=i[t],n=Sx(i,t),s=e.h?e.x:e.y,r=s,o=s;for(;r-1>=0&&n[(e.h?e.y:r-1)*He+(e.h?r-1:e.x)]<0;)r--;for(;o+e.len<He&&n[(e.h?e.y:o+e.len)*He+(e.h?o+e.len:e.x)]<0;)o++;return t===0&&o+e.len===He&&(o=He),[r,o]}function yu({T:i,IC:t,JCG:e,jcWrap:n}){return function(r,o,a){let c=a.cars.map(R=>({x:R.x,y:R.y,h:R.h,len:R.len})),l=0,h=[],f=!1,u=null,d=-1,g=!1,_=a.opt+1,m=o.load();m&&m.v&&m.v.length===c.length&&(c=m.v,l=m.m||0);let p=ln(),{width:E,height:v}=hn(1.12),y=He/2,z=-y+Ex+.5,T=Qe(r,{width:E,height:v,bg:"#F3D08C",sunc:"#FFE6B0",sun:3,sp:[-6,9,3],gnd:"#E0B070",env:.8,floor:-.3,size:5}),{scene:N,M:B,gloss:w,emit:M,rb:D,cyl:rt,sph:et,tube:ht,grp:ct,palm:at,bake:At,mesh:ft,V:pt}=T,mt=ct(),Rt=B(he.wood("#C98F55","#8E5C2E",[.6,.6]),{roughness:.6}),Ut=B("#ffffff",{roughness:.8}),St=.33;D(He+1.1,.3,He+1.1,.12,B(he.wood("#D9A867","#AC7A40"),{roughness:.7}),0,-.28,0,mt);let Y=je("deck",512,512,(R,L)=>{for(let O=0;O<12;O++)R.fillStyle=["#D8AF78","#CDA168","#E2BC88"][O%3],R.fillRect(0,O*42.7,L,43),R.fillStyle="#A87C46",R.fillRect(0,O*42.7,L,3)});T.plane(He+.5,He+.5,B(Y,{roughness:.85}),0,.08,0,mt),D(He+.55,.06,He+.55,.02,B("#CDA168"),0,.01,0,mt,1);for(let R=1;R<He;R++)for(let L=0;L<He;L++)D(.34,.012,.05,.004,Ut,-y+L+.5,.082,-y+R,mt,1),D(.05,.012,.34,.004,Ut,-y+R,.082,-y+L+.5,mt,1);let H=(R,L,O,C)=>D(O,.32,C,.07,Rt,R,.02,L,mt);H(0,-y-St,He+1,.24),H(0,y+St,He+1,.24),H(-y-St,0,.24,He+.8);let K=-y-.45,ut=z-.52,lt=z+.52,ot=y+.45;H(y+St,(K+ut)/2,.24,ut-K),H(y+St,(lt+ot)/2,.24,ot-lt),D(.62,.02,.86,.01,M("#FFC533",1),y+.42,.075,z,mt,1);for(let R of[-1,1]){let L=D(.34,.015,.09,.005,B("#7A4A12"),y+.44,.1,z+R*.1,mt,1);L.rotation.y=R*.75}rt(.09,.1,.75,w("#ffffff"),y+.5,.02,z-.66,mt,14),et(.11,M("#3DE07A",1.2),y+.5,.85,z-.66,mt,1,12);{let R=ct(y+.5,.68,z-.72,mt);R.rotation.x=-.35;for(let L=0;L<6;L++)D(.08,.26,.08,.02,w(L%2?"#ffffff":"#E5202F"),0,L*.25,0,R,1)}At(mt),T.fit(He+1.25,He+1.2,{el:58,target:[.05,0,0],margin:1.03}),T.scenery(He+1.1,-y-.55,y+.55,(R,L,O,C)=>{T.plane(60,60,B(he.speck("#F3D08C",["#E0B568","#FCE6B4"],5e3,[.6,2],[9,9]),{roughness:1}),0,-.29,0,O);let J=T.water(60,24,"#16B5D0",-.26,{rep:[8,4],n:.5,p:L});J.position.z=13.3;for(let P=0;P<3;P++)ht([...Array(15)].map((j,F)=>pt(-9+F*1.3,-.25,1.35+P*.33+Math.sin(F*1.3+P)*.16)),.05-.01*P,B("#ffffff",{roughness:.9}),L,70,6);[[-3.4,-1.2,1.15],[3.3,-1.3,1.25],[-.4,-2.7,1]].forEach(P=>at(P[0],-.28,P[1],P[2],R)),[[-1.6,-1.5,"#FF5A4E","#FFD23F"],[1.5,-1.7,"#2AA8F2","#FF7FB0"]].forEach(([P,j,F,I])=>{let q=ct(P,-.28,j,R);rt(.03,.03,1.3,B("#ffffff"),0,0,0,q,8);for(let X=0;X<8;X++){let Q=ft(new fi(.78,.36,8,1,!0,X*.785,.786),B(X%2?"#ffffff":F,{side:2}));Q.position.y=1.3,q.add(Q)}D(1,.1,.42,.05,w(I),.7,.02,.45,q)});let nt=ct(2.2,-.15,3.5,L);nt.rotation.y=.4,D(1.6,.3,.6,.2,w("#ffffff"),0,0,0,nt),D(1.5,.08,.5,.04,w("#FF5A4E"),0,.27,0,nt);for(let[P,j]of[[-2.4,.75],[.6,.7]])for(let F=0;F<5;F++){let I=ct(P,-.26,j,L);I.rotation.y=F*1.257+P;let q=T.cone(.1,.32,B("#FF8A5B",{roughness:.8}),.15,.03,0,I,8);q.rotation.z=-Math.PI/2,q.scale.z=.7}et(.3,w("#FFC533"),-3.3,0,.8,L)});let Ct=window.pkTier?window.pkTier(o.level,o.daily):0,Pt=c.map((R,L)=>{let O=xu(bx(L),R.len,L===0,Ct);return O.userData.i=L,N.add(O),O});function U(R,L){let O=c[R],C=Pt[R],J=L==null?O.h?O.x:O.y:L,nt=O.h?J+O.len/2:O.x+.5,P=O.h?O.y+.5:J+O.len/2;C.position.set(-y+nt,.1,-y+P),C.rotation.y=O.h?0:Math.PI/2}function V(){c.forEach((R,L)=>{U(L),Pt[L].userData.ring.visible=L===0||L===d,Pt[L].position.y=L===d?.18:.1}),o.status(i("pk_moves","<b>"+l+"</b>",_)),T.request()}function A(){o.save({v:c,m:l})}function gt(){f=!0,o.sfx("win");let R=Pt[0],L=R.position.x;T.animate(p?1:700,O=>{R.position.x=L+O*4},{ease:"inOut",instant:p}),o.arm(l<=_?3:l<=Math.ceil(_*1.5)?2:1),setTimeout(()=>o.win(l<=_?3:l<=Math.ceil(_*1.5)?2:1),750)}function it(R,L){let O=c[R],C=O.h?O.x:O.y;if(L===C){V();return}h.push({v:c.map(J=>({x:J.x,y:J.y,h:J.h,len:J.len})),m:l}),O.h?O.x=L:O.y=L,l++,d=-1,o.sfx("tap"),o.buzz(8),A(),V(),R===0&&c[0].x+c[0].len===He?gt():e.pkWarm&&e.pkWarm(c)}let xt=T.el;xt.addEventListener("pointerdown",R=>{if(f||g)return;let L=T.pick(R,Pt);if(!L)return;R.preventDefault(),o.play();let O=L.object.userData.car.userData.i,C=T.ground(R,.3);C&&(u={i:O,p0:C,r:wx(c,O),a:c[O].h?c[O].x:c[O].y,p:c[O].h?c[O].x:c[O].y},Pt[O].position.y=.2,T.request(),xt.setPointerCapture&&xt.setPointerCapture(R.pointerId))});let tt=R=>{if(!u)return;let L=c[u.i],O=T.ground(R,.3);if(!O)return;let C=L.h?O.x-u.p0.x:O.z-u.p0.z;u.dl=C,u.p=Math.max(u.r[0],Math.min(u.r[1],u.a+C)),U(u.i,u.p),Pt[u.i].position.y=.2,T.request()},vt=R=>{if(!u)return;R&&R.type==="pointerup"&&tt(R);let{i:L,p:O,a:C,dl:J,r:nt}=u,P=c[L];u=null;let j=Math.min(window.jcPkSnap&&J!=null?window.jcPkSnap(C,J,nt):Math.round(O),He-P.len),F=Pt[L],I=F.position.clone();U(L,j);let q=F.position.clone();F.position.copy(I),g=!0,T.animate(p?1:140,X=>{F.position.lerpVectors(I,q,X),F.position.y=.2-.1*X},{instant:p,done:()=>{g=!1,it(L,j)}})};xt.addEventListener("pointermove",tt),xt.addEventListener("pointerup",vt),xt.addEventListener("pointercancel",vt);function $(){if(f||g)return;let R=()=>c.map(C=>C.h?C.x:C.y).join(","),L=R(),O=C=>{if(f||g||!C||R()!==L)return;let J=C.length?C[0]:[0,He-c[0].len];u=null,g=!0,d=J[0],V(),setTimeout(()=>{g=!1,it(J[0],J[1])},350)};e.pkHint?e.pkHint(c,O):O(e.pkSolve(c,8e4))}function b(){if(!h.length||f||g)return;let R=h.pop();c=R.v,l=R.m,A(),V()}o.controls([{label:t.undo,onClick:b},o.hintBtn(),{label:t.restart,onClick:o.restart}]),V(),window.pkTierToast&&window.pkTierToast(o,Ct),e.pkWarm&&setTimeout(()=>{f||e.pkWarm(c)},600),o.guided&&!f&&setTimeout(()=>{!f&&l===0&&Vs(T,Pt[0].position.clone().setY(.4),[0,1])},300),o.guided&&setTimeout(()=>o.toast(window.jcTip?jcTip("parking"):i("parking_help"),4200),500);function x(R){if(f||g||u)return;let L=()=>c.map(J=>J.h?J.x:J.y).join(","),O=L(),C=J=>{if(f||g||u||!J||L()!==O)return;let nt=J.length?J[0]:[0,He-c[0].len],P=c[nt[0]],j=Pt[nt[0]].position.clone().setY(.4),F=nt[1]-(P.h?P.x:P.y),I=j.clone();P.h?I.x+=F:I.z+=F,R([pi(T,j),pi(T,I)])};e.pkHint?e.pkHint(c,C):C(e.pkSolve(c,8e4))}return{fitEl:n?n(T.box):T.box,hint:$,nudge:x,canHint:()=>!f,destroy:()=>{xt.removeEventListener("pointermove",tt),xt.removeEventListener("pointerup",vt),T.destroy()}}}}function vu({T:i,IC:t,g:e}){let n=e("ballsStep"),s=e("ballsHint"),r=e("PAL"),o=e("store");return function(c,l,h){let f=h.W,u=h.H,d=l.level,g=!l.daily&&o.get("relax",!1),_=d<=5||g,m=_?999:d<=10?4:2,p={balls:h.st.balls.map(F=>Object.assign({},F)),caps:Object.assign({},h.st.caps)},E=h.sol+m+(l.assist&&!_?2:0),v=!1,y=!1,z=0,T=0,N=[],B=l.load();B&&(p=B.st,E=B.moves,z=B.used);let w=ln(),{width:M,height:D}=hn(Math.max(1.05,Math.min(1.45,(u+1.2)/(f+1.2)*.85+.27))),rt=Qe(c,{width:M,height:D,bg:"#5B3320",sunc:"#FFE9C2",sun:2.6,gnd:"#3A1E12",env:.8,floor:-.62,size:Math.max(f,u)*.85}),{scene:et,M:ht,gloss:ct,metal:at,emit:At,rb:ft,cyl:pt,sph:mt,tor:Rt,grp:Ut,bake:St,mesh:Y}=rt,H=Ut(),K=Ut(0,0,0,H),ut=ht(he.wood("#8E3B1E","#5A1F0E",[.6,.6]),{roughness:.2,clearcoat:1}),lt=at("#E2AE48"),ot=ht(he.speck("#0E8A55",["#0B7547","#17A266"],7e3,[.5,1.4],[1,1]),{roughness:1}),Ct=ht("#0B7547",{roughness:1}),Pt=f/2,U=u/2;ft(f+.9,.6,u+.9,.24,ut,0,-.62,0,K),ft(f+.04,.08,u+.04,.02,ot,0,-.07,0,K);for(let[F,I,q,X]of[[0,-U-.23,f+.9,.44],[0,U+.23,f+.9,.44],[-Pt-.23,0,.44,u+.5],[Pt+.23,0,.44,u+.5]])ft(q,.42,X,.13,ut,F,-.06,I,K);for(let F of[-Pt-.23,Pt+.23])for(let I of[-U-.23,U+.23])ft(.52,.47,.52,.12,lt,F,-.06,I,K);let V=F=>[-Pt+F%f+.5,-U+Math.floor(F/f)+.5],A=mi();for(let F=0;F<f*u;F++){let I=h.wall[F],[q,X]=V(F);if(I===1||I===!0){ft(.94,.46,.94,.09,ut,q,0,X,K),ft(.76,.04,.76,.02,Ct,q,.45,X,K,2);for(let Q of[-.39,.39])for(let yt of[-.39,.39])mt(.05,lt,q+Q,.46,X+yt,K,.5,10)}else if(I>=2){let Q=r[I-2];ft(.94,.03,.94,.01,ht(Pe(Q,"#0E8A55",.5),{roughness:1}),q,.005,X,K,1);for(let yt of[-.38,.38])pt(.07,.08,.46,ct(Q),q+yt,0,X,K,14),mt(.09,lt,q+yt,.49,X,K,1,12);if(ft(.78,.08,.1,.03,ct(Q),q,.36,X,K,2),A){let yt=En(I-2,.46);yt.position.set(q,.3,X),H.add(yt)}}}let gt={};for(let F in h.holeColor){let[I,q]=V(+F),X=r[h.holeColor[F]],Q=pt(.38,.38,.012,At("#050A08",1),I,.012,q,K);Q.castShadow=!1,Rt(.385,.055,lt,I,.035,q,K);let yt=Rt(.47,.035,At(X,1.25),I,.025,q,H);yt.castShadow=!1;let Dt=pt(.36,.36,.05,ct(X),I,.02,q,H);if(Dt.visible=!1,A){let Wt=En(h.holeColor[F],.44);Wt.position.set(I,.12,q),H.add(Wt)}gt[F]={ring:yt,lid:Dt}}St(K);let it={0:3,1:2,2:1,3:6,4:4,5:5},xt=(F,I)=>je("ball"+F+I,512,256,(q,X,Q)=>{q.fillStyle=F,q.fillRect(0,0,X,Q);for(let yt of[128,384])q.fillStyle="#fff",q.beginPath(),q.arc(yt,128,46,0,7),q.fill(),q.fillStyle="#111",q.font="900 58px Rubik, Arial, sans-serif",q.textAlign="center",q.textBaseline="middle",q.fillText(it[I]||I+1,yt,132)}),tt={};p.balls.forEach((F,I)=>{let q=Y(new yn(.36,40,28),new Ke({map:xt(r[F.c],F.c),roughness:.05,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5}));if(q.rotation.order="YXZ",q.rotation.set(1.05,-1.2+I*.3,0),A){let X=En(F.c,.5,!0);X.position.set(0,.06,0),q.add(X)}H.add(q),tt[F.id]=q}),rt.fit(f+.9,u+.9,{el:60,target:[0,0,0],margin:1.03}),rt.scenery(f+.9,-U-.45,U+.45,(F,I,q,X)=>{rt.plane(60*X,60*X,ht(he.wood("#5B3320","#371B0E",[6,9]),{roughness:.4}),0,-.62,0,q);for(let Dt=-9;Dt<10;Dt++)ft(.04*X,.02,60*X,.01,ht("#241008"),Dt*1.6*X,-.625,0,q,1);let Q=Ut(-.6,-.42,2,I);Q.rotation.y=1.35;let yt=Y(new gn(.06,.13,8,16),ht(he.wood("#E3B27A","#BD8347"),{roughness:.2,clearcoat:1}));yt.rotation.x=Math.PI/2,Q.add(yt);for(let[Dt,Wt,G]of[[2.8,3,I],[-2.6,-1.4,F]])ft(.6,.5,.6,.08,ht("#2F78D0"),Dt,-.62,Wt,G),pt(.2,.2,.02,ht("#9CC4F0"),Dt,-.12,Wt,G,18);[[2.5,-1.5,"#E8203F"],[1.5,-2.3,"#FFB800"],[-.4,-1.9,"#1E6BF0"]].forEach(([Dt,Wt,G])=>mt(.4,ct(G,{roughness:.05}),Dt,-.2,Wt,F))});let vt=F=>{let[I,q]=V(F.r*f+F.col);return new k(I,.36,q)};function $(F){let I=p.balls.map(X=>{let Q=tt[X.id],yt=vt(X),Dt=Q.position.clone();return!F||w?(Q.position.copy(yt),Q.visible=X.alive,Q.scale.setScalar(1),null):{b:X,m:Q,from:Dt,to:yt,dist:Dt.distanceTo(yt)}}).filter(Boolean);I.length&&rt.animate(260,X=>{for(let Q of I){if(Q.m.position.lerpVectors(Q.from,Q.to,X),Q.dist>.01){let yt=new k(Q.to.z-Q.from.z,0,-(Q.to.x-Q.from.x)).normalize();Q.m.rotateOnWorldAxis(yt,Q.dist*.08/.36)}if(!Q.b.alive){let yt=X<.75?1:1-(X-.75)*4*.8;Q.m.scale.setScalar(yt),Q.m.position.y=.36-Math.max(0,X-.75)*4*.5}}},{ease:"inOut",done:()=>I.forEach(X=>{!X.b.alive&&X.m.visible&&(X.m.visible=!1,rt.burst(X.to.x,.4,X.to.z,.8))})});for(let X in p.caps){let Q=gt[X];Q&&(Q.lid.visible=p.caps[X]===0)}l.status(g?"\u{1F33F} "+i("balls_goal"):_?i("balls_goal"):i("balls_moves","<b>"+E+"</b>"));let q=l.button("undo");q&&(q.disabled=!N.length),rt.request()}function b(F){if(w)return;let I=F[0]*.07,q=-F[1]*.07;rt.animate(320,X=>{let Q=Math.sin(X*Math.PI);H.rotation.x=I*Q,H.rotation.z=q*Q},{ease:"lin"})}let x=null;function R(){x&&(x.remove(),x=null)}function L(F){if(R(),v||y)return!1;let I=s(f,u,h.wall,h.holeColor,p,16,3e4);return I?x=gl(rt.box,I):F||l.toast(i("nosolve")),!!I}function O(F){if(v||y||document.querySelector(".overlay"))return;let I=n(f,u,h.wall,h.holeColor,p,F);if(!I.moved){l.sfx("bad"),b(F);return}R(),l.sfx("move"),l.buzz(8);let q=p.balls.filter(X=>X.alive).length;N.push({st:p,moves:E}),p={balls:I.balls,caps:I.caps},_||E--,z++,v=!0,b(F),$(!0),l.save({st:p,moves:E,used:z}),p.balls.filter(X=>X.alive).length<q&&setTimeout(()=>{l.sfx("note",T++),l.buzz(15)},230),setTimeout(()=>{if(v=!1,!p.balls.some(X=>X.alive)){y=!0,l.arm(g?1:z<=h.sol?3:z<=h.sol+2?2:1),setTimeout(()=>l.win(g?1:z<=h.sol?3:z<=h.sol+2?2:1),350);return}if(E<=0){y=!0;let X=p.balls.filter(Q=>Q.alive).length;l.lose(i("balls_out"),{near:i(X===1?"near_ball1":"near_balls",X),revive:()=>{E+=5,y=!1,$(!1)},reviveLabel:i("rev_moves")})}else d<=2&&L(!0)},300)}l.controls([{label:t.undo+" "+i("undo"),id:"undo",onClick:()=>{if(v||y||!N.length)return;R();let F=N.pop();p=F.st,E=F.moves,z=Math.max(0,z-1),p.balls.forEach(I=>{tt[I.id].visible=I.alive,tt[I.id].scale.setScalar(1)}),$(!1),l.save({st:p,moves:E,used:z})}},l.hintBtn(),{label:t.restart,onClick:l.restart}]),$(!1);let C=null,J=null,nt=F=>{C=F.clientX,J=F.clientY},P=F=>{if(C===null)return;let I=F.clientX-C,q=F.clientY-J;C=null,!(Math.max(Math.abs(I),Math.abs(q))<24)&&O(Math.abs(I)>Math.abs(q)?[0,I>0?1:-1]:[q>0?1:-1,0])},j=F=>{let I={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[F.key];I&&(F.preventDefault(),O(I))};return c.addEventListener("pointerdown",nt),window.addEventListener("pointerup",P),window.addEventListener("keydown",j),d<=2&&setTimeout(()=>L(!0),500),l.assist&&!_&&setTimeout(()=>l.toast("\u{1F91D} "+i("assist_moves")),600),h.wall.some(F=>F>=2)&&!o.get("new_gate",!1)&&(o.set("new_gate",!0),setTimeout(()=>l.newThing("\u{1F6AA}",i("new_gate")),400)),{fitEl:rt.box,hint:L,canHint:()=>!v&&!y,destroy(){window.removeEventListener("pointerup",P),window.removeEventListener("keydown",j),rt.destroy()}}}}var Mu=["#D8432F","#2F78D0","#F0A81E","#3E9E4E","#8A4FC4","#EC7A24","#E8659A","#1F9FB0","#8DBB2E","#4B5BD0","#B5304E","#1E8F7E"],yl=.74,vl=.6;function Eu({T:i,IC:t}){return function(n,s,r){let o=r.W,a=r.H,c=r.pieces,l=c.map(()=>null),h=new Array(o*a).fill(-1),f=0,u=!1,d=null,g=(x,R,L)=>c[x].cells.every(([O,C])=>{let J=R+O,nt=L+C;return J>=0&&nt>=0&&J<o&&nt<a&&r.mask[nt*o+J]&&h[nt*o+J]<0}),_=(x,R,L)=>{l[x]=[R,L],c[x].cells.forEach(([O,C])=>{h[(L+C)*o+R+O]=x})},m=x=>{l[x]&&(c[x].cells.forEach(([R,L])=>{h[(l[x][1]+L)*o+l[x][0]+R]=-1}),l[x]=null)},p=s.load();p&&p.pos&&p.pos.length===c.length&&p.pos.forEach((x,R)=>{x&&g(R,x[0],x[1])&&_(R,x[0],x[1])});let E=()=>s.save({pos:l}),v=ln(),y=c.map(x=>{let R=0,L=0;return x.cells.forEach(([O,C])=>{R=Math.max(R,O+1),L=Math.max(L,C+1)}),[R,L]}),z=o+.4;function T(){let x=[],R=0,L=0,O=0;return c.forEach((C,J)=>{let[nt,P]=y[J],j=nt*yl,F=P*yl;R>0&&R+j>z-.3&&(R=0,L+=O+.35,O=0),x[J]=[R,L],R+=j+.4,O=Math.max(O,F)}),{slots:x,depth:L+O}}let N=T(),B=Math.max(1.6,N.depth+.8),w=a+.8+B+.4,{width:M,height:D}=hn(Math.max(1.15,Math.min(1.75,w/(o+1)*.92))),rt=-w/2,et=-o/2,ht=rt+.4,ct=Qe(n,{width:M,height:D,bg:"#C98F55",sunc:"#FFE3B8",sun:3,sp:[-6,9,2],gnd:"#8A5A30",floor:-.42,size:Math.max(o,w)*.75}),{scene:at,M:At,gloss:ft,metal:pt,rb:mt,cyl:Rt,grp:Ut,bake:St,mesh:Y}=ct,H=Ut(),K=At(he.wood("#8A5630","#5A3418",[1,1]),{roughness:.5,clearcoat:.4}),ut=At(he.wood("#7A4C2A","#5A3418",[.5,.5]),{roughness:.8});mt(o+.8,.36,a+.8,.2,K,0,-.4,ht+a/2,H),mt(o+.04,.1,a+.04,.02,At("#4A2A14"),0,-.11,ht+a/2,H);for(let[x,R,L,O]of[[0,ht-.2,o+.8,.38],[0,ht+a+.2,o+.8,.38],[et-.2,ht+a/2,.38,a+.6],[-et+.2,ht+a/2,.38,a+.6]])mt(L,.5,O,.14,K,x,-.1,R,H);for(let x=0;x<a;x++)for(let R=0;R<o;R++){let L=x*o+R,O=et+R+.5,C=ht+x+.5;r.mask[L]?mt(.92,.06,.92,.05,ut,O,-.03,C,H,2):mt(1,.26,1,.05,K,O,-.03,C,H,2)}let lt=ht+a+.8;mt(z+.4,.2,B,.12,At(he.wood("#EBCB9C","#C99C62",[1,1]),{roughness:.6}),0,-.2,lt+B/2,H),St(H),ct.fit(o+.8,w,{el:60,target:[0,0,.1],margin:1.03}),ct.scenery(o+.8,rt,-rt,(x,R,L,O)=>{ct.plane(60*O,60*O,At(he.wood("#C98F55","#8E5C2E",[6,9]),{roughness:.75}),0,-.4,0,L);for(let J=-5;J<7;J++)mt(60,.02,.05*O,.01,At("#6B4423"),0,-.4,(J*3+1)*O,L,1);for(let J=0;J<26;J++){let nt=Y(new Mn(Qt(.1,.2),.03,5,16,Qt(2.5,5)),At("#F0D2A0",{side:2,roughness:.9}));nt.rotation.set(Qt(-.4,.4)+1.57,Qt(-.5,.5),Qt(0,6)),nt.scale.z=2.4,nt.position.set(Qt(-4,4),-.32,J%2?Qt(.5,3):Qt(-3,-.5)),(J%2?R:x).add(nt)}let C=Ut(-.2,-.2,-1.2,x);C.rotation.set(0,.14,Math.PI/2),Rt(.13,.13,3.4,ft("#F5B81E"),0,-1.7,0,C,6),ct.cone(.13,.36,At("#F1D3A4"),0,1.88,0,C,6),ct.cone(.045,.12,At("#333333"),0,2.01,0,C,6),Rt(.13,.13,.22,pt("#C9CED8"),0,-1.9,0,C,14),Rt(.12,.12,.2,At("#F08AA6"),0,-2.1,0,C,14),[[-3.1,1.2,"#D8432F"],[2.9,1.4,"#2F78D0"]].forEach(([J,nt,P])=>{Rt(.42,.42,.7,pt("#D5DAE3"),J,-.4,nt,R),Rt(.38,.38,.04,ft(P),J,.28,nt,R)})});let ot=c.map((x,R)=>{let L=Ut(),O=Mu[x.c],C=At(he.wood(Pe(O,"#ffffff",.12),Pe(O,"#000000",.32),[.6,.6]),{roughness:.45,clearcoat:.35}),J=new Set(x.cells.map(String)),nt=.4;return x.cells.forEach(([P,j])=>{mt(.94,nt,.94,.08,C,P+.5,0,j+.5,L);let F=J.has(String([P+1,j])),I=J.has(String([P,j+1]));F&&mt(.5,nt*.995,.93,.04,C,P+1,0,j+.5,L,1),I&&mt(.93,nt*.995,.5,.04,C,P+.5,0,j+1,L,1),F&&I&&J.has(String([P+1,j+1]))&&mt(.3,nt*.99,.3,.01,C,P+1,0,j+1,L,1)}),St(L),L.traverse(P=>{P.userData.i=R}),L});function Ct(x,R){let L=ot[x],O,C;if(l[x])O=new k(et+l[x][0],.03,ht+l[x][1]),C=1;else{let[P,j]=N.slots[x];O=new k(-z/2+.3+P,.02,lt+.4+j),C=yl}if(R||v){L.position.copy(O),L.scale.setScalar(C);return}let J=L.position.clone(),nt=L.scale.x;ct.animate(180,P=>{L.position.lerpVectors(J,O,P),L.scale.setScalar(nt+(C-nt)*P)})}function Pt(x){ot.forEach((R,L)=>{(!d||d.i!==L)&&Ct(L,x)}),s.status(i("blocks_left","<b>"+c.filter((R,L)=>!l[L]).length+"</b>")),ct.request()}function U(){u||!c.every((x,R)=>l[R])||(u=!0,s.sfx("win"),v||(ct.burst(0,.6,ht+a/2,o*.42,"#FFE9A8",14),ct.animate(600,x=>{let R=Math.sin(x*Math.PI);ot.forEach(L=>{L.position.y=.03+R*.25})})),s.arm(f<=1?3:f<=5?2:1),setTimeout(()=>s.win(f<=1?3:f<=5?2:1),700))}window.__jcTest&&(window.__jcTest.blocks={view:ct,groups:ot,P:c,pos:l,bx:et,bz:ht,LIFT:vl});let V=ct.el;V.addEventListener("pointerdown",x=>{if(u)return;let R=ct.pick(x,ot);if(!R)return;x.preventDefault(),s.play();let L=R.object.userData.i,O=ot[L],C=ct.ground(x,.2);if(!C)return;!!l[L]&&(m(L),f++);let nt=O.scale.x,P=new k((C.x-O.position.x)/nt,0,(C.z-O.position.z)/nt);d={i:L,local:P},O.scale.setScalar(1),s.sfx("tap"),tt(x),Pt(),V.setPointerCapture&&V.setPointerCapture(x.pointerId)});let A=new Oe({color:"#ffffff",transparent:!0,opacity:.55,depthWrite:!1}),gt=new Ge;at.add(gt),gt.visible=!1;function it(x){let R=ot[x],L=ct.camera.position,O=(L.y-.03)/(L.y-R.position.y),C=L.x+(R.position.x-L.x)*O-et,J=L.z+(R.position.z-L.z)*O-ht,nt=null,P=1e9,j=Math.round(C),F=Math.round(J);for(let I=-1;I<=1;I++)for(let q=-1;q<=1;q++){let X=j+q,Q=F+I;if(!g(x,X,Q))continue;let yt=(X-C)**2+(Q-J)**2;yt<P&&yt<1.1&&(P=yt,nt=[X,Q])}return nt}function xt(x,R){if(!R){gt.visible&&(gt.visible=!1);return}gt.userData.i!==x&&(gt.clear(),gt.userData.i=x,A.color.set(Mu[c[x].c]),c[x].cells.forEach(([L,O])=>{mt(.86,.05,.86,.05,A,L+.5,.035,O+.5,gt,2).castShadow=!1})),gt.position.set(et+R[0],0,ht+R[1]),gt.visible=!0}function tt(x){if(!d)return;let R=ct.ground(x,vl);if(!R)return;ot[d.i].position.set(R.x-d.local.x,vl,R.z-d.local.z-.6);let O=it(d.i),C=O?O[0]+","+O[1]:"";C!==d.k&&(d.k=C,xt(d.i,O),O&&s.buzz(4)),ct.request()}function vt(x){if(!d)return;x&&x.type==="pointerup"&&tt(x);let R=d.i;d=null,gt.visible=!1;let L=it(R);L?(_(R,L[0],L[1]),s.sfx("note",Math.min(6,c.filter((O,C)=>l[C]).length)),s.buzz(10)):s.sfx("bad"),E(),Pt(),U()}V.addEventListener("pointermove",tt),V.addEventListener("pointerup",vt),V.addEventListener("pointercancel",vt);function $(){if(u)return;let x=window.jcBlockHint(c,l);if(!x)return!1;let R=x[0],[L,O]=x[1];m(R),c[R].cells.forEach(([C,J])=>{let nt=h[(O+J)*o+L+C];nt>=0&&m(nt)}),_(R,L,O),E(),Pt(),U()}s.controls([s.hintBtn(),{label:t.restart,onClick:s.restart}]),Pt(!0),s.guided&&!u&&setTimeout(()=>{let x=ot.findIndex((O,C)=>!l[C]);if(x<0)return;let R=new An().setFromObject(ot[x]),L=R.getCenter(new k);Vs(ct,L,[-1,0])},300),s.guided&&setTimeout(()=>s.toast(window.jcTip?jcTip("blocks"):i("blocks_help"),4200),500);function b(x){if(u||d)return;let R=window.jcBlockHint(c,l);if(!R)return;let[L,O]=c[R[0]].cells[0],C=ot[R[0]],J=C.scale.x;x([pi(ct,C.position.clone().add(new k((L+.5)*J,.2,(O+.5)*J))),pi(ct,new k(et+R[1][0]+L+.5,.2,ht+R[1][1]+O+.5))])}return{fitEl:ct.box,hint:$,nudge:b,canHint:()=>!u,destroy(){V.removeEventListener("pointermove",tt),V.removeEventListener("pointerup",vt),ct.destroy()}}}}var Zo=1.12;function bu({T:i,IC:t,g:e}){let n=e("stMove"),s=e("stDepartIdx"),r=e("stHint"),o=e("PAL"),a=e("store"),c=e("SDK"),l=e("SYM");return function(f,u,d){let g=d.caps.slice(),_=d.T,m=d.sched,p={sid:d.sid.map(st=>st.slice()),next:0},E=null,v=!1,y=!1,z=0,T=null,N=[],B=u.level<=2,w=u.level>=15,M=B||u.daily?999:2,D=!1,rt=st=>{if(!st.length)return 0;let Ft=st[st.length-1],Ot=0;for(let zt=st.length-1;zt>=0&&st[zt]===Ft;zt--)Ot++;return Ot},et=p.sid.map(st=>st.map((Ft,Ot)=>w&&Ot<st.length-Math.max(rt(st),2))),ht=st=>{let Ft=[].concat(...st.sid),Ot=m.slice(st.next);return st.next<=m.length&&Ft.length===Ot.length*_&&Ot.every(zt=>Ft.filter(te=>te===zt).length===_)},ct=u.load(),at=!!(ct&&ct.caps&&ct.caps.length>=g.length&&ht(ct.st));if(at){for(;g.length<ct.caps.length;)g.push(ct.caps[g.length]);p=ct.st,et=ct.hid,z=ct.moves,M=ct.undoLeft,D=ct.spare}let At=()=>u.save({st:p,hid:et,moves:z,undoLeft:M,spare:D,caps:g}),ft=ln(),pt=Math.max(...d.caps,_),mt=d.caps.length+(B?0:1),Rt=mt<=5?1.36:mt<=7?1.22:1.1,Ut=pt*Zo+.9,St=Math.min(Math.min(innerWidth,540)-24,420),Y=Math.round(St*Math.max(.85,Math.min(1.5,(mt*Rt+.9)/Ut*.98))),H=document.createElement("div");H.className="sched",H.style.margin="0 0 10px";let K=Qe(f,{width:St,height:Y,bg:"#E8B87C",sunc:"#FFDCA8",sun:3.1,sp:[-7,8,5],sky:"#FFE3CF",gnd:"#B0703C",hemi:.6,env:.6,floor:-.02,size:Math.max(Ut,mt*Rt)*.72});K.box.style.height="auto",K.box.insertBefore(H,K.el);let{scene:ut,M:lt,gloss:ot,metal:Ct,emit:Pt,rb:U,cyl:V,sph:A,cone:gt,grp:it,bake:xt,mesh:tt}=K,vt=lt(he.wood("#7A5233","#472E1B",[.5,.5]),{roughness:.9}),$=Ct("#C3CAD6",{roughness:.3}),b=lt(he.speck("#9A8B78",["#7C6E5D","#B5A793","#887A68","#CBBFA9"],5e3,[.8,2.6],[3,.6]),{roughness:.95}),x=-Ut/2,R=-((mt-1)*Rt)/2,L=st=>R+st*Rt,O=it(),C=[];function J(){ut.remove(O),O=it(),C.length=0;let st=it(0,0,0,O);g.forEach((Ft,Ot)=>{let zt=L(Ot),te=Ft*Zo+.5,qt=x+.35+te/2,oe=Ot>=d.caps.length;U(te+.24,.12,.9,.05,b,qt,0,zt,st);let Jt=Math.round(te/.25);for(let Z=0;Z<Jt;Z++)U(.13,.06,.78,.02,vt,x+.45+Z*.25,.11,zt,st,1);for(let Z of[-.24,.24])U(te,.07,.06,.012,$,qt,.165,zt+Z,st,1);for(let Z=0;Z<4;Z++)U(.16,.2,.2,.03,ot(Z%2?"#FFFFFF":oe?"#7B8AA3":"#E5383B"),x+.2,.28,zt-.3+Z*.2,st,2);for(let Z of[-.22,.22])U(.1,.3,.1,.02,lt("#4A3426"),x+.24,0,zt+Z,st,1);V(.03,.035,.62,Ct("#4A505C"),qt+te/2+.06,0,zt-.42,st,8),U(.13,.22,.13,.04,lt("#23262E"),qt+te/2+.06,.58,zt-.42,st,2),A(.055,Pt("#4CFF8E",1.3),qt+te/2+.06,.7,zt-.35,st,1,10);let S=U(te+.6,.05,1.2,.02,Pt("#FFD23F",1.25),qt,-.005,zt,O,1);S.castShadow=!1,S.visible=!1,C.push(S)}),xt(st)}let nt=it(),P={};function j(st,Ft){let Ot=st+(Ft?"?":"");if(!P[Ot]){let zt=it(),te=ot(st,{roughness:.3}),qt=ot(Pe(st,"#000000",.3),{roughness:.4}),oe=lt("#2B2F3A",{roughness:.6}),Jt=Pt(Ft?"#8995AB":"#FFE9A6",1.05);U(.98,.12,.5,.04,oe,0,.16,0,zt,2),U(1.03,.44,.68,.08,te,0,.26,0,zt,3),U(1.05,.07,.7,.02,ot(Pe(st,"#ffffff",.78)),0,.32,0,zt,1),U(1.09,.12,.76,.055,qt,0,.68,0,zt,3),U(.8,.07,.3,.03,te,0,.78,0,zt,2);for(let S of[-.31,0,.31])U(.21,.2,.02,.009,Jt,S,.44,.342,zt,1);for(let S of[-.3,.3])for(let Z of[-.25,.25]){let Mt=V(.12,.12,.07,oe,S,.09,Z,zt,18);Mt.rotation.x=Math.PI/2;let wt=V(.05,.05,.08,Ct("#C9CFDE"),S,.085,Z,zt,12);wt.rotation.x=Math.PI/2}U(.14,.05,.09,.02,oe,.56,.2,0,zt,1),Ft&&K.decal(he.text("?",{size:170,color:"#ffffff",stroke:"#3B4660",lw:18}),.62,.62,0,.86,0,zt),xt(zt),ut.remove(zt),P[Ot]=zt}return P[Ot].clone()}let F=null;function I(){if(F)return F;let st=it(),Ft=ot("#2457E6",{roughness:.25}),Ot=ot("#1B3796"),zt=ot("#F0443A"),te=Ct("#FFC94A"),qt=lt("#23262E",{roughness:.5});U(1.5,.12,.52,.04,qt,.05,.16,0,st,2);let oe=V(.27,.27,.92,Ft,.28,.1,0,st,28);oe.rotation.z=Math.PI/2,oe.position.set(.3,.53,0);for(let Jt of[0,.3,.6]){let S=V(.283,.283,.04,te,0,0,0,st,28);S.rotation.z=Math.PI/2,S.position.set(Jt,.53,0)}U(.5,.66,.68,.06,Ot,-.42,.26,0,st,3),U(.62,.1,.82,.05,zt,-.42,.92,0,st,3),U(.26,.22,.02,.009,Pt("#FFE9A6",1.05),-.42,.6,.342,st,1),V(.13,.08,.3,qt,.56,.74,0,st,18),V(.145,.145,.05,te,.56,1.02,0,st,18),A(.1,te,.2,.82,0,st,1,14),A(.085,Pt("#FFF6C9",1.6),.8,.6,0,st,1,12);for(let Jt=0;Jt<5;Jt++){let S=U(.22,.05,.07,.02,zt,.86,.1,-.24+Jt*.12,st,1);S.rotation.z=-.5}for(let Jt of[-.42,.1,.55])for(let S of[-.26,.26]){let Z=Jt<0?.17:.13,Mt=V(Z,Z,.07,qt,Jt,.1,S,st,20);Mt.position.y=Z+.02,Mt.rotation.x=Math.PI/2;let wt=V(Z*.5,Z*.5,.08,te,Jt,.1,S,st,14);wt.position.y=Z+.02,wt.rotation.x=Math.PI/2}return xt(st),ut.remove(st),F=st}let q=lt("#FFFFFF",{roughness:1,emissive:"#FFE9D6",emissiveIntensity:.35});function X(st,Ft,Ot){let zt=A(.16,q,st,Ft,Ot,ut,1,12);zt.castShadow=!1,K.animate(620,te=>{let qt=Math.sin(Math.PI*Math.min(1,te*.9+.1))*1.7+.01;zt.scale.setScalar(qt),zt.position.set(st-te*.5,Ft+te*.9,Ot-te*.25)},{ease:"lin",done:()=>ut.remove(zt)})}let Q=st=>x+.35+.25+Zo/2+st*Zo,yt=[];function Dt(){for(;nt.children.length;)nt.remove(nt.children[0]);yt=p.sid.map((st,Ft)=>st.map((Ot,zt)=>{let te=et[Ft]&&et[Ft][zt],qt=j(te?"#7B8AA3":o[Ot],te);if(qt.position.set(Q(zt),.1,L(Ft)),qt.userData.s=Ft,!te&&mi()){let oe=En(Ot,.58);oe.position.set(0,1.12,0),qt.add(oe)}return nt.add(qt),qt}))}function Wt(){H.innerHTML="<span>"+i("st_board")+":</span>"+m.map((Ot,zt)=>'<span class="chip'+(zt<p.next?" gone":zt===p.next?" cur":"")+'" style="--col:'+o[Ot]+'"><i class="sym">'+l[Ot]+"</i></span>").join(""),C.forEach((Ot,zt)=>{Ot.visible=!!(E===zt||T&&(T[0]===zt||T[1]===zt))}),p.sid.forEach((Ot,zt)=>{let te=E===zt?rt(Ot):0;Ot.forEach((qt,oe)=>{let Jt=yt[zt]&&yt[zt][oe];Jt&&(Jt.position.y=oe>=Ot.length-te?.5:.1)})}),u.status(i("st_status","<b>"+z+"</b>","<b>"+p.next+"</b>",m.length));let st=u.button("undo");st&&(st.innerHTML=G(),st.disabled=!N.length||v,st.classList.toggle("ad",M===0));let Ft=u.button("spare");Ft&&(Ft.disabled=D||v||y),K.request()}let G=()=>t.undo+" "+(M>=999?i("undo"):M>0?i("undo")+' <span class="cost">'+M+"</span>":'<span class="cost">\u{1F3AC} +3</span>');function Lt(st){return v||y?!1:(T=r(p,g,_,m,6e4),!T&&!st&&u.toast(i("nosolve")),Wt(),!!T)}function _t(){for(let st=0;st<g.length;st++)for(let Ft=0;Ft<g.length;Ft++)if(n(p.sid,g,st,Ft))return!0;return!1}function It(){if(v=!1,Wt(),At(),Gt.length&&!y){let st=Gt;Gt=[],setTimeout(()=>st.forEach(Se),0)}if(p.next>=m.length){y=!0;let st=d.opt||z;u.arm(z<=st?3:z<=st+3?2:1),setTimeout(()=>u.win(z<=st?3:z<=st+3?2:1),300);return}if(!_t()){y=!0;let st={near:i("near_st",m.length-p.next)};M>0&&(st.undo=()=>{y=!1,Je()}),D?M===0&&(st.revive=()=>{y=!1,M+=3,Je()},st.reviveLabel=i("rev_undo")):(st.revive=()=>{y=!1,Wn()},st.reviveLabel=i("rev_spare")),setTimeout(()=>u.lose(i("st_dead"),st),400);return}B&&Lt(!0)}function Vt(){if(p.next>=m.length)return It();let st=s(p.sid,_,m[p.next]);if(st<0)return It();v=!0,setTimeout(()=>{u.sfx("note",p.next),u.sfx("train"),u.buzz(25)},180);let Ft=yt[st].slice(),Ot=Ft.map(oe=>oe.position.x),zt=I(),te=L(st),qt=0;ft||(zt.scale.setScalar(.01),zt.position.set(Ot[0],-5,te),nt.add(zt)),K.animate(ft?1:1350,oe=>{if(ft)return;let Jt=Math.max(0,(oe-.08)/.92),S=Jt*Jt*5+Jt*8;Ft.forEach((Z,Mt)=>{Z.position.x=Ot[Mt]+S}),zt.position.set(Ot[0]-1.42+S,.1,te),zt.scale.setScalar(Math.max(.01,Math.min(1,S/1.3))),S>1+qt*1.1&&qt<8&&(qt++,X(zt.position.x+.5,1.3,te))},{ease:"lin",instant:ft,done:()=>{p={sid:p.sid.map((oe,Jt)=>Jt===st?[]:oe),next:p.next+1},et[st]=[],Dt(),Wt(),Vt()}})}let Gt=[],ue=-1,be=0;function ke(st){let Ft=C[st];Ft&&(u.sfx("tap"),Ft.visible=!0,K.request(),setTimeout(()=>Wt(),180))}function Se(st){if(y)return;let Ft=Date.now();if(st===ue&&Ft-be<220)return;if(ue=st,be=Ft,v){Gt=Gt.concat(st).slice(-2);return}if(u.play(),E===null){if(!p.sid[st].length){ke(st);return}E=st,u.sfx("tap"),Wt();return}if(E===st){E=null,Wt();return}let Ot=n(p.sid,g,E,st);if(!Ot){E=p.sid[st].length?st:null,u.sfx("bad"),Wt(),tn(st);return}T=null,u.sfx("move"),u.buzz(8),N.push({st:{sid:p.sid.map(Jt=>Jt.slice()),next:p.next},moves:z,hid:et.map(Jt=>Jt.slice())});let zt=E,te=p.sid[zt].length-Ot[zt].length,qt=p.sid[st].length,oe=yt[zt].slice(-te).map(Jt=>Jt.position.clone());p={sid:Ot,next:p.next},et[st]=et[st].concat(new Array(te).fill(!1));{let Jt=p.sid[zt];et[zt]=et[zt].slice(0,Jt.length);let S=rt(Jt);for(let Z=Jt.length-S;Z<Jt.length;Z++)et[zt][Z]=!1}if(z++,E=null,Dt(),Wt(),ft)setTimeout(Vt,60);else{let Jt=yt[st].slice(qt),S=Jt.map(Z=>Z.position.clone());Jt.forEach((Z,Mt)=>{let wt=oe[oe.length-1-Mt]||oe[0];Z.position.copy(wt),Z.position.y=.32}),v=!0,K.animate(300,Z=>{Jt.forEach((Mt,wt)=>{Mt.position.lerpVectors(oe[oe.length-1-wt]||oe[0],S[wt],Z),Mt.position.y=.1+Math.sin(Z*Math.PI)*.6})},{ease:"inOut",done:()=>{v=!1,setTimeout(Vt,60)}})}}function tn(st){if(ft)return;let Ft=yt[st]||[];K.animate(300,Ot=>{Ft.forEach((zt,te)=>{zt.position.x=Q(te)+Math.sin(Ot*Math.PI*6)*.06*(1-Ot)})})}function Je(){if(v||!N.length)return;if(M<=0){c.rewarded("undo").then(Ft=>{Ft?(M+=3,Wt(),At()):u.toast(i("ad_none"))});return}let st=N.pop();for(p=st.st;p.sid.length<g.length;)p.sid.push([]);for(z=st.moves,et=st.hid;et.length<g.length;)et.push([]);M<999&&M--,E=null,y=!1,T=null,Dt(),Wt(),At(),B&&Lt(!0)}function Wn(){D||(D=!0,g.push(Math.max(2,_-1)),p.sid.push([]),et.push([]),J(),Dt(),Wt(),At(),u.sfx("drop"))}let In=new k;function un(st){let Ft=[].concat(...yt).filter(S=>S&&S.position.y!==.1).map(S=>[S,S.position.y]);Ft.forEach(([S])=>{S.position.y=.1,S.updateMatrixWorld(!0)});let Ot=K.pick(st,nt.children);if(Ft.forEach(([S,Z])=>{S.position.y=Z,S.updateMatrixWorld(!0)}),Ot){let S=Ot.object;for(;S.parent&&S.parent!==nt;)S=S.parent;if(S.userData.s!=null)return S.userData.s}let zt=-1,te=1e9,qt=null,oe=60,Jt=K.cv.getBoundingClientRect();for(let S=0;S<g.length;S++){In.set(0,p.sid[S].length?.35:.1,L(S)).project(K.camera);let Z=Jt.top+(1-In.y)/2*Jt.height;qt!==null&&(oe=Z-qt),qt=Z;let Mt=Math.abs(st.clientY-Z);Mt<te&&(te=Mt,zt=S)}return te<=oe*.9?zt:-1}let Nt=st=>{if(st.target.closest&&st.target.closest(".sched"))return;let Ft=un(st);Ft>=0&&(st.preventDefault(),Se(Ft))};f.addEventListener("pointerdown",Nt),window.__jcTest&&(window.__jcTest.station={sel:()=>E,busy:()=>v,laneAt:un,view:K,next:()=>r(p,g,_,m,6e4),y:(st,Ft)=>(In.set(0,Ft,L(st)).project(K.camera),In.y)});let $t=st=>{let Ft=+st.key;Ft>=1&&Ft<=g.length&&Se(Ft-1),(st.key==="z"||st.key==="Backspace")&&(st.preventDefault(),Je())};window.addEventListener("keydown",$t);let fe=[{label:G(),id:"undo",onClick:Je},u.hintBtn()];return B||fe.push({label:t.film+" "+i("spare"),cls:"ad",id:"spare",onClick:()=>{!D&&!v&&!y&&c.rewarded("spare").then(st=>st?Wn():u.toast(i("ad_none")))}}),fe.push({label:t.restart,onClick:u.restart}),u.controls(fe),K.fit(Ut-.1,mt*Rt+.1,{el:62,target:[.05,0,.05],margin:1.05,top:.8}),K.scenery(Ut+.4,-mt*Rt/2-.1,mt*Rt/2+.2,(st,Ft,Ot,zt)=>{K.plane(60*zt,60*zt,lt(he.speck("#E8B87C",["#D9A262","#F3CB97","#CF9552"],5e3,[.8,2.8],[10,10]),{roughness:1}),0,0,0,Ot);let te=(qt,oe,Jt,S)=>{let Z=it(qt,0,oe,S),Mt=lt("#3E9A56",{roughness:.8});Z.scale.setScalar(Jt),V(.17,.2,1.3,Mt,0,0,0,Z,12),A(.17,Mt,0,1.3,0,Z,1,12);for(let wt of[-1,1]){let dt=wt<0?.5:.72;U(.32,.18,.18,.08,Mt,wt*.28,dt,0,Z,3),V(.1,.1,.42,Mt,wt*.42,dt+.06,0,Z,10),A(.1,Mt,wt*.42,dt+.48,0,Z,1,10)}A(.09,ot("#FF5C8A"),0,1.5,0,Z,.7,10)};{let qt=it(-1.7,0,-1.7,st),oe=ot("#FFE8C2",{roughness:.7}),Jt=ot("#D9483B",{roughness:.5});U(2.5,.95,1,.05,oe,0,0,0,qt,2),U(2.8,.14,1.35,.06,Jt,0,.95,0,qt,2),U(.8,1.55,.9,.05,oe,0,0,.1,qt,2);let S=gt(.72,.6,Jt,0,1.84,.1,qt,4);S.rotation.y=Math.PI/4;let Z=V(.24,.24,.05,ot("#ffffff"),0,0,0,qt,24);Z.rotation.x=Math.PI/2,Z.position.set(0,1.25,.57);let Mt=K.tor(.25,.035,Ct("#C98A2E"),0,1.25,.59,qt,0,28);Mt.rotation.x=0,U(.03,.17,.02,.008,lt("#23262E"),0,1.25,.6,qt,1),U(.13,.03,.02,.008,lt("#23262E"),.05,1.24,.6,qt,1),U(.34,.6,.03,.012,lt("#7A4A28"),0,0,.56,qt,1);for(let wt of[-.95,-.6,.6,.95])U(.22,.34,.03,.012,Pt("#FFE9A6",1.05),wt,.36,.5,qt,1)}{let qt=it(2.1,0,-1.5,st),oe=lt(he.wood("#A86A3C","#6E4123",[1,1]),{roughness:.8});for(let[Jt,S]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])U(.09,1.1,.09,.02,oe,Jt,0,S,qt,1);V(.55,.55,.85,oe,0,1.1,0,qt,24);for(let Jt of[1.2,1.75])K.tor(.56,.03,Ct("#5A606C"),0,Jt,0,qt,1,28);gt(.68,.45,ot("#D9483B"),0,2.15,0,qt,20)}te(3.4,-.7,.8,st),te(-3.6,-.9,.7,st),te(.5,-3.1,.9,st),te(-2.9,1.3,1,Ft),te(2.9,2.1,1.15,Ft),te(-.6,3.1,.8,Ft);for(let qt=0;qt<16;qt++)K.rock(Qt(-3.8,3.8),.04,qt%2?Qt(.5,4):Qt(-3.8,-.4),Qt(.07,.22),qt%3?"#B9774A":"#9C6240",qt%2?Ft:st);for(let[qt,oe,Jt]of[[1.5,1,.5],[1.95,1.15,.38],[1.62,1.05,.3]])U(Jt,Jt,Jt,.03,lt(he.wood("#C98F55","#8E5C2E",[1,1])),qt,Jt===.3?.5:0,oe,Ft,1);for(let[qt,oe,Jt]of[[-1.5,1.2,"#2F7FE8"],[-1.1,1.4,"#E5383B"]]){V(.2,.2,.5,ot(Jt),qt,0,oe,Ft,20);for(let S of[.14,.36])K.tor(.2,.022,Ct("#D5DBE6"),qt,S,oe,Ft,1,24)}}),J(),Dt(),Wt(),at?(v=!0,setTimeout(Vt,450)):B&&setTimeout(()=>Lt(!0),500),w&&!a.get("new_hid",!1)&&(a.set("new_hid",!0),setTimeout(()=>u.newThing("\u2753",i("new_hid")),400)),{fitEl:K.box,hint:Lt,canHint:()=>!v&&!y,destroy(){f.removeEventListener("pointerdown",Nt),window.removeEventListener("keydown",$t),K.destroy()}}}}function Su({T:i,IC:t}){return function(n,s,r){let o=r.N,a=s.level<=2,c=new Array(o*o).fill(!1),l=new Array(o*o).fill(!1),h="lh",f=!1,u=0,d=-1,g=!1,_=s.load();_&&(_.lh.forEach((C,J)=>{c[J]=C}),_.mk.forEach((C,J)=>{l[J]=C}),u=_.errs);let m=()=>s.save({lh:c,mk:l,errs:u}),p=C=>C/o|0,E=C=>C%o,v=(C,J)=>C===J?null:p(C)===p(J)?"lc_row":E(C)===E(J)?"lc_col":r.reg[C]===r.reg[J]?"lc_bay":Math.abs(p(C)-p(J))<=1&&Math.abs(E(C)-E(J))<=1?"lc_touch":null,{width:y,height:z}=hn(1.06),T=o/2,N=Qe(n,{width:y,height:z,bg:"#18A9C9",sunc:"#FFE2A8",sun:2.7,sp:[-7,8,2],gnd:"#6BB7C9",floor:-.42,size:o*.8}),{scene:B,M:w,gloss:M,rb:D,cyl:rt,sph:et,tor:ht,grp:ct,palm:at,tree:At,pine:ft,flower:pt,rock:mt,lighthouse:Rt,bake:Ut,mesh:St,add:Y}=N,H=[["#F6D38A",he.speck("#F6D38A",["#E3B766","#FFE8B5"])],["#79C34C",he.grass("#79C34C",["#5DA636","#9BDD66"])],["#EAF6FF",he.speck("#EAF6FF",["#C9E3F5","#ffffff"])],["#F29BBB",he.speck("#F29BBB",["#E0709A","#FFC4D8"])],["#A9B2BE",he.speck("#A9B2BE",["#8791A0","#CBD3DD"],1400,[2,6])],["#E88A4B",he.speck("#E88A4B",["#C96A30","#FFB27A"])],["#B79CF0",he.speck("#B79CF0",["#9577DB","#D8C6FF"])],["#6FD9C4",he.speck("#6FD9C4",["#45BBA4","#A8F2E3"])],["#5E7FD6",he.speck("#5E7FD6",["#4463B8","#89A6F0"])]],K=[(C,J,nt)=>at(C,0,J,.32,nt),(C,J,nt)=>At(C,0,J,.38,"#4FAF4A",nt),(C,J,nt)=>ft(C,0,J,.38,"#4E9A86",1,nt),(C,J,nt)=>{for(let P=0;P<4;P++)pt(C+Qt(-.3,.12),0,J+Qt(-.08,.34),"#ffffff",.8,nt)},(C,J,nt)=>mt(C,.06,J,.19,"#7F8A99",nt),(C,J,nt)=>mt(C,.06,J,.18,"#C25F2A",nt),(C,J,nt)=>{for(let P=0;P<4;P++)pt(C+Qt(-.3,.12),0,J+Qt(-.08,.34),"#7A4FE0",.8,nt)},(C,J,nt)=>At(C,0,J,.36,"#1FA38C",nt),(C,J,nt)=>{for(let P=0;P<3;P++)pt(C+Qt(-.3,.12),0,J+Qt(-.08,.34),"#FFE27A",.85,nt)}],ut=[],lt=[],ot=[],Ct=[],Pt=[],U=ct(),V=w("#FFFFFF",{roughness:.5}),A=C=>{let nt=new Ce;return nt.setAttribute("position",new de([0,0,-.8*.14,0,0,.8*.14,C,0,.8/2,C,0,-.8/2],3)),nt.setAttribute("uv",new de([0,0,0,1,1,1,1,0],2)),nt.setIndex([0,1,2,0,2,3]),nt},gt=new Oe({map:he.beam(),color:"#FFE27A",transparent:!0,opacity:.55,blending:Pi,side:2,depthWrite:!1,toneMapped:!1});gi(9);for(let C=0;C<o*o;C++){let J=-T+E(C)+.5,nt=-T+p(C)+.5,P=r.reg[C]%H.length;Ct[C]=new le("#ffffff"),D(1,.5,1,.08,w("#B98A5A",{roughness:1}),J,-.32,nt,U,2);let j=D(.97,.16,.97,.07,new we({map:H[P][1],roughness:.95}),J,.14,nt);j.userData.k=C,ut.push(j);let F=Rt(J,.3,nt,.86);Ut(F),F.visible=!1;for(let[X,Q,yt]of[[1,0,0],[-1,0,Math.PI],[0,1,-Math.PI/2],[0,-1,Math.PI/2]]){let Dt=X?X>0?T-J:J+T:Q>0?T-nt:nt+T;if(Dt<.9)continue;let Wt=St(A(Dt/.86),gt,!1);Wt.receiveShadow=!1,Wt.rotation.y=yt,Wt.position.y=.62,Wt.renderOrder=15,Wt.raycast=()=>{},F.add(Wt)}let I=N.glow(0,1.08,0,1.5,"#FFE27A",.7,F);I.material.depthTest=!0,I.raycast=()=>{},F.userData.glow=I,lt.push(F);let q=ct(J,.34,nt);for(let X of[Math.PI/4,-Math.PI/4])D(.52,.07,.11,.03,V,0,0,0,q,2).rotation.y=X;if(Ut(q),q.visible=!1,ot.push(q),(p(C)*3+E(C)*5+P)%3<(o>7?1:2)){let X=ct(0,.3,0);K[P](J+.16,nt-.14,X),Ut(X),Pt[C]=X}}let it=w("#FFFFFF"),xt=(C,J,nt)=>{for(let P=-1;P<2;P++)D(.09,.22,.09,.03,it,C+(nt?P*.36:0),.28,J+(nt?0:P*.36),U,2);D(nt?1.02:.06,.07,nt?.06:1.02,.02,it,C,.4,J,U,2)};for(let C=0;C<o*o;C++){let J=-T+E(C)+.5,nt=-T+p(C)+.5;E(C)<o-1&&r.reg[C]!==r.reg[C+1]&&xt(J+.5,nt,0),p(C)<o-1&&r.reg[C]!==r.reg[C+o]&&xt(J,nt+.5,1)}Ut(U);let tt=ht(.42,.05,new we({color:"#ffc533",emissive:"#ffc533",emissiveIntensity:1.2}),0,.36,0);tt.castShadow=!1,tt.visible=!1,N.fit(o+.1,o+.2,{el:58,target:[0,0,0],margin:1.05,top:.5}),N.scenery(o,-T,T,(C,J,nt,P)=>{N.water(80*P,80*P,"#18A9C9",-.3,{rep:[13,13],n:.5,p:nt}),[[-2.7,-1.6,.55,C],[.5,-2.6,.42,C],[2.8,1.5,.5,J],[-2.9,3.4,.55,J]].forEach(([j,F,I,q])=>{rt(I*1.8,I*2.05,.22,w("#F6D38A"),j,-.42,F,q),at(j,-.2,F,I*1.6,q)}),[[2.4,-1.4,"#FFC533",C],[-1.9,1.7,"#FFFFFF",J]].forEach(([j,F,I,q])=>{let X=ct(j,-.25,F,q);X.rotation.y=.6,D(1.1,.26,.45,.13,M("#B5522F"),0,0,0,X),rt(.025,.025,1.3,w("#7A4A26"),0,.2,0,X,8);let Q=new di;Q.moveTo(.05,0),Q.lineTo(.05,1.1),Q.lineTo(.75,.1),Q.lineTo(.05,0);let yt=St(new Do(Q),new Oe({color:I,side:2}));yt.position.set(0,.35,0),X.add(yt)});for(let j=0;j<7;j++)mt(Qt(-3.8,3.8),-.32,j%2?Qt(.7,4):Qt(-3.4,-.7),Qt(.12,.26),"#8FA3AE",j%2?J:C)});let vt=new le("#A6AFCB");function $(){let C=new Set,J=new Set;for(let P=0;P<o*o;P++)if(c[P])for(let j=0;j<o*o;j++)j!==P&&v(P,j)&&(c[j]?C.add(P):J.add(j));for(let P=0;P<o*o;P++){let j=ut[P].material;j.color.copy(Ct[P]),!c[P]&&(J.has(P)||l[P])&&j.color.copy(vt),j.emissive.set(C.has(P)?"#ff2a2a":"#000000"),j.emissiveIntensity=C.has(P)?.5:0,lt[P].visible=c[P],ot[P].visible=!c[P]&&l[P],lt[P].userData.glow.material.color.set(C.has(P)?"#ff5a4a":"#FFE27A"),lt[P].userData.glow.scale.setScalar(f?2.6:1.5),Pt[P]&&(Pt[P].visible=!c[P]&&!l[P]&&!J.has(P))}d>=0?(tt.visible=!0,tt.position.set(ut[d].position.x,.36,ut[d].position.z),tt.material.emissive.set(g?"#ff3b30":"#ffc533")):tt.visible=!1;let nt=c.filter(Boolean).length;return s.status(i("lights_count","<b>"+nt+"</b>",o)+(C.size?' &nbsp; <span style="color:#dc2626">\u26A0</span>':"")),N.request(),{n:nt,bad:C}}function b(){if(f)return;d=-1;let C=c.findIndex((J,nt)=>J&&r.sol[p(nt)]!==E(nt));if(C>=0)d=C,g=!0;else{let J=1e9;for(let nt=0;nt<o;nt++){let P=nt*o+r.sol[nt];if(c[P])continue;let j=r.reg[P],F=0;for(let I=0;I<o*o;I++)r.reg[I]===j&&!c[I]&&F++;F<J&&(J=F,d=P)}g=!1}$()}function x(C){if(f)return;if(s.play(),c[C]){c[C]=!1,s.sfx("tap"),m(),d===C&&(d=-1),$(),a&&b();return}if(h==="mark"){l[C]=!l[C],s.sfx("tap"),$(),m();return}c[C]=!0,l[C]=!1,d===C&&(d=-1);let J=null;for(let F=0;F<o*o;F++)if(c[F]){let I=v(C,F);if(I){J=I;break}}let nt=lt[C];nt.scale.set(.86,.01,.86),N.animate(260,F=>{nt.scale.y=Math.max(.01,F*.86)},{ease:"back"});let{n:P,bad:j}=$();if(J?(u++,s.mistake(),s.sfx("bad"),s.buzz(40),s.toast(i(J),1800)):(s.sfx("note",P-1),s.buzz(12)),m(),P===o&&j.size===0){f=!0,ln()||lt.forEach((F,I)=>{c[I]&&N.burst(F.position.x,1.2,F.position.z,.7,"#FFE27A")}),d=-1,$(),s.arm(u===0?3:u<=2?2:1),setTimeout(()=>s.win(u===0?3:u<=2?2:1),1e3);return}a&&!J&&setTimeout(b,300)}N.el.addEventListener("click",C=>{let J=N.pick(C,lt.filter((P,j)=>c[j]));if(J){let P=J.object;for(;P&&!lt.includes(P);)P=P.parent;if(P)return x(lt.indexOf(P))}let nt=N.ground(C,.3);nt&&Math.abs(nt.x)<T+.2&&Math.abs(nt.z)<T+.2&&x(R(nt))});let R=C=>Math.max(0,Math.min(o-1,Math.floor(C.z+T)))*o+Math.max(0,Math.min(o-1,Math.floor(C.x+T))),L=()=>{let C=s.button("mode");C&&(C.innerHTML=i(h==="lh"?"mode_lh":"mode_x"),C.classList.toggle("acc",h==="mark"))},O=C=>{(C.key==="x"||C.key==="m")&&(h=h==="lh"?"mark":"lh",L())};return window.addEventListener("keydown",O),s.controls([{label:"",id:"mode",onClick:()=>{h=h==="lh"?"mark":"lh",L(),s.sfx("tap")}},s.hintBtn(),{label:t.restart,onClick:s.restart}]),L(),$(),a&&setTimeout(b,500),{fitEl:N.box,hint:b,canHint:()=>!f,destroy(){window.removeEventListener("keydown",O),N.destroy()}}}}var xi=["#FF2B4A","#1E86FF","#FFD000","#17E06B","#A13BFF","#FF7A14","#FF5CC4","#14E4F0","#B4F52A","#C9D2FF","#B5653A","#0FA39A"];function wu({T:i,IC:t}){return function(n,s,r){let o=r.N,a=r.sol.length,c=new Array(o*o).fill(-1);r.sol.forEach((I,q)=>{c[I[0]]=q,c[I[I.length-1]]=q});let l=r.sol.map(()=>[]),h=0,f=!1,u=-1,d=-1,g=s.load();g&&g.p&&g.p.length===a&&(l=g.p,h=g.s||0);let{width:_,height:m}=hn(1.06),p=o/2,E=.24,v=Qe(n,{width:_,height:m,bg:"#0D0826",sunc:"#A9B4FF",sun:.8,sky:"#5A4BC0",gnd:"#150B38",hemi:.75,env:.4,exp:1.1,floor:-.42,size:o*.8}),{M:y,emit:z,rb:T,cyl:N,sph:B,tube:w,grp:M,bake:D,glow:rt}=v,et=M(),ht="#171043";T(o+.6,.4,o+.6,.2,y("#4C39B5",{roughness:.25,clearcoat:1}),0,-.42,0,et),T(o+.16,.12,o+.16,.06,y("#3D2E96",{roughness:.5}),0,-.13,0,et);let ct=I=>new k(-p+I%o+.5,E,-p+(I/o|0)+.5),at=[];for(let I=0;I<o*o;I++){let q=ct(I),X=T(.92,.04,.92,.018,new we({color:ht,roughness:.38,emissive:"#000"}),q.x,0,q.z,null,1);X.castShadow=!1,at.push(X)}let At=xi.map(I=>new Oe({map:he.glow(),color:I,transparent:!0,opacity:.5,blending:Pi,depthWrite:!1,toneMapped:!1})),ft=xi.map(I=>new we({color:I,emissive:I,emissiveIntensity:.75,transparent:!0,opacity:.42,roughness:.1,depthWrite:!1}));function pt(I,q,X,Q){let yt=[],Dt=[],Wt=[],G=q/2;I.forEach((It,Vt)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([ue,be])=>{yt.push(It.x+ue*G,.06,It.z+be*G),Dt.push((ue+1)/2,(be+1)/2)});let Gt=Vt*4;Wt.push(Gt,Gt+2,Gt+1,Gt,Gt+3,Gt+2)});let Lt=new Ce;Lt.setAttribute("position",new de(yt,3)),Lt.setAttribute("uv",new de(Dt,2)),Lt.setIndex(Wt);let _t=new ce(Lt,X);return _t.renderOrder=2,Q.add(_t),_t}let mt=[];for(let I=0;I<o*o;I++)if(c[I]>=0){let q=ct(I),X=xi[c[I]],Q=M(q.x,0,q.z);N(.35,.39,.12,y("#5A4BB8",{roughness:.3,metalness:.5}),0,.03,0,et,28).position.set(q.x,.09,q.z);let yt=new Ke({color:X,emissive:X,emissiveIntensity:.55,roughness:.12,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.8,transparent:!0});B(.31,yt,0,.38,0,Q,1,28).renderOrder=25,B(.055,z("#ffffff",1),-.1,.62,.08,Q,1,10).castShadow=!1;let Dt=rt(0,.4,0,1.7,X,.3,Q);mt.push({k:I,g:Q,m:yt,gl:Dt,on:!1})}D(et);let Rt=[],Ut=M(),St=null,Y=!1;mi()&&(St=M(),mt.forEach(({k:I})=>{let q=En(c[I],.5,!0),X=ct(I);q.position.set(X.x,.42,X.z),q.renderOrder=30,St.add(q)})),v.fit(o+.5,o+.6,{el:60,target:[0,0,0],margin:1.04,top:.5}),v.scenery(o+.4,-p-.3,p+.3,(I,q,X,Q)=>{let yt=je("neonbrick",512,512,(G,Lt)=>{G.fillStyle="#140C36",G.fillRect(0,0,Lt,Lt);for(let _t=0;_t<8;_t++)for(let It=-1;It<4;It++){G.fillStyle=Pe("#231759","#2C1E6B",(_t*7+(It+4)%4*5)%9/9);let Vt=It*128+_t%2*64;G.fillRect(Vt+3,_t*64+3,122,58),Vt+125>Lt&&G.fillRect(Vt+3-Lt,_t*64+3,122,58)}},[8,8]);v.plane(64*Q,64*Q,y(yt,{roughness:.85}),0,-.41,0,X);let Dt=G=>-1.75-G*G*.035,Wt=[];for(let G=-11;G<=11;G++)Wt.push(new k(G,.78,Dt(G)));w(Wt,.03,y("#7A70C8"),I,60,6);for(let G=-7;G<=7;G++){let Lt=G*1.3,_t=xi[[2,3,6,0,1,2,3,6,7,5,4,1,0,2,3][G+7]];B(.16,z(Pe(_t,"#ffffff",.18),1.1),Lt,.6,Dt(Lt)+.12,I,1.15,14).castShadow=!1,rt(Lt,.6,Dt(Lt)+.12,1.5,_t,.55,I)}[[-3,2.2,4],[-.2,3.1,6],[3,2.3,7],[1.7,4.6,1],[-2,4.9,0]].forEach(([G,Lt,_t])=>rt(G,-.4,Lt,4.2,xi[_t],.3,q))});function H(I){let q=I.map(ct),X=new pr,Q=q[0];for(let yt=1;yt<q.length;yt++){let Dt=q[yt],Wt=q[yt+1];if(Wt&&Math.abs(Wt.x-q[yt-1].x)>.01&&Math.abs(Wt.z-q[yt-1].z)>.01){let G=Dt.clone().lerp(q[yt-1],.32),Lt=Dt.clone().lerp(Wt,.32);X.add(new Fs(Q,G)),X.add(new Us(G,Dt,Lt)),Q=Lt}else X.add(new Fs(Q,Dt)),Q=Dt}return X}function K(I,q,X){let Q=xi[q],yt=M(0,0,0,Ut),Dt=H(I),Wt=(I.length-1)*18;w(Dt,.07,z(Pe(Q,"#ffffff",.42),1.2),yt,Wt,8).castShadow=!1;let G=new ce(new Hn(Dt,Wt,.17,12),ft[q]);G.renderOrder=3,yt.add(G);let Lt=[];for(let _t=0;_t<=(I.length-1)*2;_t++)Lt.push(Dt.getPointAt(_t/((I.length-1)*2)));if(pt(Lt,1.25,At[q],yt),!X){let _t=ct(I[I.length-1]),It=new ce(new Mn(.27,.03,8,32),z(Pe(Q,"#ffffff",.4),1.2));It.rotation.x=Math.PI/2,It.position.copy(_t),yt.add(It)}return{g:yt,cp:Dt}}function ut(I,q){if(ln())return;let X=rt(0,E,0,.01,Pe(q,"#ffffff",.45),1);v.animate(420,Q=>{I.getPointAt(Math.min(1,Q),X.position);let yt=1.5*Math.sin(Math.PI*Math.min(.98,Q+.02))+.2;X.scale.set(yt,yt,1)},{ease:"inOut",done:()=>{X.removeFromParent(),X.material.dispose()}})}let lt=()=>{let I=new Array(o*o).fill(-1);return l.forEach((q,X)=>q.forEach(Q=>{I[Q]=X})),I},ot=I=>{let q=l[I];return q.length>=2&&c[q[0]]===I&&c[q[q.length-1]]===I&&q[0]!==q[q.length-1]};function Ct(){let I=lt();at.forEach((Q,yt)=>{let Dt=I[yt];Q.material.color.set(Dt>=0?Pe(ht,xi[Dt],.28):ht),Q.material.emissiveIntensity=0}),l.forEach((Q,yt)=>{let Dt=ot(yt),Wt=Q.join()+(Dt?"+":""),G=Rt[yt];if(G&&G.key===Wt)return;G&&G.g&&(G.g.children.forEach(_t=>_t.geometry.dispose()),Ut.remove(G.g));let Lt=Q.length>1?K(Q,yt,Dt):{};Rt[yt]={key:Wt,g:Lt.g},Dt&&Y&&ut(Lt.cp,xi[yt])}),mt.forEach(Q=>{let yt=c[Q.k],Dt=ot(yt),Wt=l[yt].includes(Q.k);Q.m.emissiveIntensity=Dt?.8:Wt?.72:.62,Q.gl.material.opacity=Dt?.95:Wt?.6:.3,Dt&&!Q.on&&Y&&(v.animate(260,G=>Q.g.scale.setScalar(1+.2*Math.sin(Math.PI*G))),v.burst(Q.g.position.x,.5,Q.g.position.z,.6,Pe(xi[yt],"#ffffff",.5))),Q.on=Dt}),Y=!0;let q=I.filter(Q=>Q>=0).length,X=l.filter((Q,yt)=>ot(yt)).length;s.status(i("flow_status","<b>"+X+"</b>",a,Math.round(100*q/(o*o)))),v.request()}let Pt=Date.now(),U=Pt,V=!1,A=!1,gt=!1,it=!1,xt=null,tt=0,vt=(I,q)=>{try{window.jcEv&&window.jcEv(I,Object.assign({game:"flow",mode:s.daily?"daily":"level",level:s.level,ms:Date.now()-Pt,view:"3d"},q||{}))}catch{}},$=I=>{let q=r.sol[I],X=q[0],Q=q[1];xt&&xt.remove(),xt=Vs(v,ct(X).clone().setY(.5),[(Q/o|0)-(X/o|0),Q%o-X%o])};function b(){clearInterval(tt);let I=lt(),q=at.filter((Q,yt)=>I[yt]<0),X=0;tt=setInterval(()=>{let Q=X%2===0&&X<8&&!f;q.forEach(yt=>{yt.material.emissive.set(Q?"#ff8a3c":"#000"),yt.material.emissiveIntensity=Q?.9:0}),v.request(),X++>=8&&clearInterval(tt)},320)}let x=(r.demo||s.level<=3)&&!s.daily?setInterval(()=>{if(f||u>=0||Date.now()-U<(r.demo?8e3:12e3))return;let I=l.findIndex((q,X)=>!ot(X));I<0&&(I=l.findIndex((q,X)=>q.length!==r.sol[X].length)),!(I<0)&&(U=Date.now(),$(I),gt||(gt=!0,vt("level_nudge",{line:I})))},1e3):0,R=()=>s.save({p:l,s:h});function L(I){let q=v.ground(I,E);if(!q)return-1;let X=Math.floor(q.x+p),Q=Math.floor(q.z+p);return X<0||Q<0||X>=o||Q>=o?-1:Q*o+X}let O=(I,q)=>Math.abs(I%o-q%o)+Math.abs((I/o|0)-(q/o|0))===1,C=I=>l.forEach((q,X)=>{let Q=q.indexOf(I);Q>=0&&X!==u&&(l[X]=q.slice(0,Q))});window.__jcTest&&(window.__jcTest.flow={view:v,at:ct});let J=v.el;J.addEventListener("pointerdown",I=>{if(U=Date.now(),clearInterval(tt),V||(V=!0,vt("level_touch")),f)return;let q=L(I);if(!(q<0)){if(I.preventDefault(),s.play(),c[q]>=0)u=c[q],l[u]=[q];else{let X=lt()[q];if(X<0)return;u=X,l[X]=l[X].slice(0,l[X].indexOf(q)+1)}u!==d&&(h++,d=u),J.setPointerCapture&&J.setPointerCapture(I.pointerId),Ct()}});let nt=I=>{if(u<0||f)return;let q=L(I);if(q<0)return;let X=l[u],Q=X[X.length-1];if(q===Q)return;let yt=X.indexOf(q);if(yt>=0){l[u]=X.slice(0,yt+1),Ct();return}if(ot(u))return;let Dt=window.jcFlowRoute?window.jcFlowRoute(o,Q,q,c,u,lt()):O(q,Q)&&(c[q]<0||c[q]===u)?[q]:null;Dt&&(Dt.length>1&&!it&&(it=!0,vt("line_assist",{cells:Dt.length})),Dt.forEach(Wt=>{C(Wt),X.push(Wt)}),s.sfx("tap"),U=Date.now(),Ct(),ot(u)&&(s.sfx("note",Math.min(6,l.filter((Wt,G)=>ot(G)).length)),s.buzz(10),A||(A=!0,vt("level_line"))))};function P(){if(f)return;let I=l.every((q,X)=>ot(X));I&&(r.demo||lt().every(q=>q>=0))?(f=!0,s.sfx("win"),s.arm(h<=a?3:h<=Math.ceil(a*1.5)?2:1),setTimeout(()=>s.win(h<=a?3:h<=Math.ceil(a*1.5)?2:1),700)):I&&(s.toast(i("flow_fill"),2600),b(),U=Date.now())}let j=I=>{u<0||(I&&I.type==="pointerup"&&nt(I),u=-1,R(),P())};J.addEventListener("pointermove",nt),J.addEventListener("pointerup",j),J.addEventListener("pointercancel",j);function F(){if(f)return;let I=l.findIndex((X,Q)=>JSON.stringify(X)!==JSON.stringify(r.sol[Q])&&JSON.stringify(X.slice().reverse())!==JSON.stringify(r.sol[Q]));if(I<0)return;let q=r.sol[I];q.forEach(X=>l.forEach((Q,yt)=>{let Dt=Q.indexOf(X);Dt>=0&&yt!==I&&(l[yt]=Q.slice(0,Dt))})),l[I]=q.slice(),R(),Ct(),P()}return s.controls([s.hintBtn(),{label:t.restart,onClick:s.restart}]),s.guided&&setTimeout(()=>{!V&&!(l[0]&&l[0].length>1)&&$(0)},300),Ct(),s.guided&&setTimeout(()=>s.toast(window.jcTip?jcTip(r.demo?"flow1":"flow"):i("flow_help"),4200),500),{fitEl:v.box,hint:F,canHint:()=>!f,destroy(){clearInterval(x),clearInterval(tt),J.removeEventListener("pointermove",nt),J.removeEventListener("pointerup",j),v.destroy()}}}}function Tu({T:i,IC:t,g:e}){let n=e("PAL"),s=e("store"),r=e("arykCheck"),o=e("maskColor"),a=e("fieldMask"),c=e("multi"),l=e("hearts");return function(f,u,d){let g=d.G,_=d.K,m=g.nodes,p=g.layers,E=g.edges,v=p.length,y=v<=3?150:v===4?118:98,z=40+y*(v-1)+46,T=m.map(Nt=>({x:360*(Nt.idx+.5)/Nt.n,y:36+Nt.layer*y})),N=new Set,B=3+(u.assist?1:0),w=!1,M=!1,D=0,rt=0,et=u.load();et&&(et.gates.forEach(Nt=>N.add(Nt)),B=et.tries,D=et.fails);let ht=()=>u.save({gates:[...N],tries:B,fails:D}),ct=u.level<=5,at=u.level<=2,At=ln(),ft=1/60,pt=360*ft,mt=z*ft,Rt=Nt=>(Nt-180)*ft,Ut=Nt=>(Nt-z/2)*ft,{width:St,height:Y}=hn(Math.max(1.05,Math.min(1.5,(mt+1.3)/(pt+.5)*.92))),H=Qe(f,{width:St,height:Y,bg:"#EFC27C",sunc:"#FFE7B8",sun:3,sp:[-6,9,3],gnd:"#E0B070",floor:-.06,size:Math.max(pt,mt)*.8}),{scene:K,M:ut,gloss:lt,rb:ot,cyl:Ct,sph:Pt,tor:U,grp:V,ribbon:A,lathe:gt,palm:it,rock:xt,flower:tt,bake:vt,mesh:$,V:b}=H,x=ut(he.speck("#EFC27C",["#D9A65E","#F8D79C","#C98F4A"],5e3,[.6,2],[9,9]),{roughness:1});ot(pt+.7,.3,mt+1.1,.14,ut("#E3B774",{roughness:1}),0,-.36,0,H.under);let R=.02,L=V(),O=ut(he.speck("#E8D3AC",["#C9AE80","#F7E8C8","#B79868"],1800,[1,4]),{roughness:.9}),C=["#E9D2A6","#DDC08C","#F3E2BE"].map(Nt=>ut(Nt,{roughness:.9})),J=(Nt,$t)=>({x:T[Nt].x,y:m[Nt].layer===v-1&&$t?T[Nt].y-14:T[Nt].y}),nt=E.map(([Nt,$t])=>{let fe=J(Nt,!1),st=J($t,!0),Ft=(fe.y+st.y)/2;return new dr(new k(Rt(fe.x),0,Ut(fe.y)),new k(Rt(fe.x),0,Ut(Ft)),new k(Rt(st.x),0,Ut(Ft)),new k(Rt(st.x),0,Ut(st.y)))}),P=.46,j=[],F=[],I=nt.map(Nt=>Nt.getSpacedPoints(26)),q=(Nt,$t,fe)=>I.some((st,Ft)=>Ft!==fe&&st.some(Ot=>(Ot.x-Nt)**2+(Ot.z-$t)**2<.075));nt.forEach((Nt,$t)=>{let fe=Math.max(6,Math.round(Nt.getLength()/.22));for(let Ot of[-1,1])for(let zt=0;zt<fe;zt++){let te=(zt+.5)/fe,qt=Nt.getPointAt(te),oe=Nt.getTangentAt(te),Jt=qt.x-oe.z*Ot*.3,S=qt.z+oe.x*Ot*.3;q(Jt,S,$t)||(ot(.14,.15,.2,.04,C[(zt+$t)%3],Jt,0,S,L,2).rotation.y=Math.atan2(oe.x,oe.z))}A(Nt,.62,O,R-.012,L,40);let st=A(Nt,P,new we({color:"#A98D66",roughness:1}),R+.004+$t*4e-4,null,40);F.push(st);let Ft=new ce(new Hn(Nt,20,.36,6,!1),new Oe({visible:!1}));Ft.position.y=.1,Ft.userData.e=$t,K.add(Ft),j.push(Ft)});let X=Nt=>new Ke({color:Nt,roughness:.18,clearcoat:1,clearcoatRoughness:.03,normalMap:he.normal(.8,[1,.8]),normalScale:new Ht(.5,.5),emissive:Nt,emissiveIntensity:.12}),Q=nt.map((Nt,$t)=>{let fe=A(Nt,P,X("#2f8fe0"),R+.05+$t*4e-4,null,60);return fe.visible=!1,fe}),yt=ut(he.wood("#C98A4E","#8A5631"),{roughness:.7}),Dt=ut("#8A5631"),Wt=nt.map(Nt=>{let $t=Nt.getPoint(.5),fe=Nt.getTangent(.5),st=V($t.x,0,$t.z);st.rotation.y=Math.atan2(fe.x,fe.z);let Ft=V(0,0,0,st);for(let zt of[-.33,.33])ot(.12,.56,.12,.03,Dt,zt,0,0,Ft,2);ot(.84,.1,.15,.03,Dt,0,.5,0,Ft,2),vt(Ft);let Ot=$(new nn(.56,.34,.07),yt);return Ot.position.y=.52,st.add(Ot),st.userData.plank=Ot,st}),G={},Lt={};m.forEach(Nt=>{let $t=Rt(T[Nt.id].x),fe=Ut(T[Nt.id].y);if(Nt.layer===0){Ct(.5,.56,.36,O,$t,0,fe-.12,L),U(.46,.08,ut("#F4E3C0",{roughness:.8}),$t,.4,fe-.12,L);let st=$(new Ns(.42,28),X(n[Nt.idx]),!1);if(st.rotation.x=-Math.PI/2,st.position.set($t,.38,fe-.12),K.add(st),mi()){let Ft=En(Nt.idx,.6);Ft.position.set($t,.75,fe-.12),K.add(Ft)}}else if(Nt.layer===v-1){let st=d.fieldColor[Nt.id],Ft=a(st,d.mix),Ot=Ut(T[Nt.id].y+18),zt=Math.min(1.24,pt/Nt.n-.14);ot(zt,.2,1.16,.08,ut(Pe(n[st],"#C98F55",.35)),$t,0,Ot,L);let te=$(new Ui(zt-.16,.06,1,2,.03),new we({color:"#6E4426",roughness:1}),!1);te.position.set($t,.2,Ot),K.add(te);let qt=V($t,.21,Ot),oe=zt>1.05?3:2;for(let Jt=0;Jt<3;Jt++)for(let S=0;S<oe;S++)tt((S-(oe-1)/2)*.32+Jt%2*.05,0,(Jt-1)*.3,n[st],1.25,qt);if(vt(qt),qt.scale.setScalar(.55),c(Ft)&&[0,1,2].filter(Jt=>Ft&1<<Jt).forEach((Jt,S)=>Pt(.11,lt(n[Jt]),$t+(S?.3:-.3),.3,Ot+.56)),mi()){let Jt=En(st,.5);Jt.position.set($t+.32,.6,Ot-.1),K.add(Jt)}Lt[Nt.id]={soil:te,sprouts:qt}}else{Ct(.33,.35,.03,O,$t,0,fe,L,20);let st=$(new gn(.26,.26,.03,24),new we({color:"#A98D66",roughness:.5}),!1);st.position.set($t,R+.045,fe),K.add(st),G[Nt.id]=st}}),vt(L),H.fit(pt+.3,mt+.9,{el:58,target:[0,0,.12],margin:1.03,top:.3}),H.scenery(pt+.3,-mt/2-.35,mt/2+.75,(Nt,$t,fe,st)=>{H.plane(60*st,60*st,x,0,-.05,0,fe),[[-3.2,-1.3,1.15],[3.3,-1.1,1.25],[-.9,-2.3,.95]].forEach(Ot=>it(Ot[0],0,Ot[1],Ot[2],Nt)),[[1.2,-1.9,1.1],[-2,-2.8,1.25],[3,-3,.95]].forEach(([Ot,zt,te])=>{let qt=V(Ot,0,zt,Nt);qt.scale.setScalar(te),ot(1.3,1,1.1,.12,ut("#F3DDB3",{roughness:.95}),0,0,0,qt),ot(.34,.55,.06,.03,ut("#2C8C9C"),0,0,.55,qt),Pt(.45,lt("#23A5B8"),0,1,0,qt,.85)}),[[-3.2,1.5,1],[3.3,1.8,1.1],[-.6,2.9,.9]].forEach(Ot=>it(Ot[0],0,Ot[1],Ot[2],$t)),[[.9,1.1],[-1.6,1.9],[2,2.5]].forEach(([Ot,zt])=>gt([[0,0],[.2,0],[.34,.3],[.2,.55],[.24,.62],[.17,.62]],ut("#C9703A"),Ot,0,zt,$t));for(let Ot=0;Ot<14;Ot++)xt(Qt(-3.9,3.9),0,Ot%2?Qt(.4,3.4):Qt(-3,-.4),Qt(.06,.16),"#D9B07A",Ot%2?$t:Nt);let Ft=12;for(let Ot=0;Ot<90&&Ft;Ot++){let zt=Qt(-pt/2,pt/2),te=Qt(-mt/2,mt/2-1.2);I.some(qt=>qt.some(oe=>(oe.x-zt)**2+(oe.z-te)**2<.3))||(Ft--,Pt(Qt(.09,.15),ut(Ft%4?"#5DA84A":"#F08A24"),zt,.05,te,fe,1,10))}});let _t=Nt=>{let $t=o(Nt,d.mix);return $t<0?"#8a6a48":n[$t]};function It(Nt,$t){let fe=m[Nt];if(fe.layer===v-1){let st=Lt[Nt];st.soil.material.color.set($t?Pe(_t($t),"#6E4426",.55):"#6E4426"),$t&&w&&$t===a(d.fieldColor[Nt],d.mix)&&(u.sfx("note",rt++),At||H.burst(st.sprouts.position.x,.4,st.sprouts.position.z,.75),At||H.animate(400,Ft=>st.sprouts.scale.setScalar(.55+.6*Ft),{ease:"back"})),$t||st.sprouts.scale.setScalar(.55)}else fe.layer>0&&G[Nt].material.color.set($t?_t($t):"#A98D66");H.request()}function Vt(Nt,$t,fe,st){let Ft=Q[Nt],Ot=Ft.geometry.index.count;Ft.material.color.set($t),Ft.material.emissive.set($t),Ft.visible=!0;let zt=fe?.42:1;Ft.geometry.setDrawRange(0,0),H.animate(At?1:520,te=>{Ft.geometry.setDrawRange(0,Math.floor(Ot*te*zt/6)*6)},{ease:"lin",instant:At,done:st})}function Gt(){Q.forEach(Nt=>{Nt.visible=!1}),m.forEach(Nt=>It(Nt.id,0))}function ue(){Wt.forEach((Nt,$t)=>{let fe=N.has($t),st=Nt.userData.plank,Ft=st.position.y,Ot=fe?.19:.52;At?st.position.y=Ot:H.animate(160,zt=>{st.position.y=Ft+(Ot-Ft)*zt})})}function be(){u.status(i("aryk_gates","<b>"+(_-N.size)+"</b>",_)+(ct?"":" &nbsp; "+l(B)));let Nt=u.button("run");Nt&&(Nt.disabled=w||M)}function ke(){F.forEach($t=>{$t.material.emissive.set("#000"),$t.material.emissiveIntensity=0});let Nt=u.button("run");Nt&&Nt.classList.remove("pulse"),H.request()}function Se(){if(ke(),w||M)return;let Nt=[...N].find(st=>!d.sol.includes(st)),$t=d.sol.find(st=>!N.has(st)),fe=(st,Ft)=>{F[st].material.emissive.set(Ft),F[st].material.emissiveIntensity=.9,H.request()};if(Nt!==void 0&&($t===void 0||N.size>=_))fe(Nt,"#ff3b30");else if($t!==void 0)fe($t,"#ffc533");else{let st=u.button("run");st&&st.classList.add("pulse")}}function tn(Nt){if(!(w||M)){if(N.has(Nt))N.delete(Nt);else{if(N.size>=_){u.toast(i("aryk_full")),u.sfx("bad");return}N.add(Nt)}Gt(),ue(),be(),u.sfx("tap"),u.buzz(8),ht(),at?Se():ke()}}let Je={mix:"aryk_mix",dry:"aryk_dry",wrong:"aryk_wrong"};function Wn(){if(w||M)return;u.play(),ke(),w=!0,rt=0,Gt(),be(),u.sfx("water");let Nt=new Array(m.length).fill(0);p[0].forEach((st,Ft)=>{Nt[st]=1<<Ft});let $t=0,fe=()=>{if($t>=v-1)return In(Nt);let st=!1,Ft=0;E.forEach(([Ot,zt],te)=>{if(m[Ot].layer!==$t||!Nt[Ot])return;st=!0,Ft++;let qt=_t(Nt[Ot]);N.has(te)?Vt(te,qt,!0,()=>{Ft--}):(Nt[zt]|=Nt[Ot],Vt(te,qt,!1,()=>{Ft--}))}),setTimeout(()=>{p[$t+1].forEach(Ot=>It(Ot,Nt[Ot])),$t++,fe()},st?At?40:540:0)};fe()}function In(Nt){let $t=r(g,Nt,d.fieldColor,d.mix);if(!$t){M=!0,be(),u.arm(D===0?3:D===1?2:1),setTimeout(()=>u.win(D===0?3:D===1?2:1),700);return}if(D++,ct||B--,ht(),u.sfx("bad"),u.buzz(40),u.toast(i(Je[$t]),2400),!ct&&B<=0){M=!0,be();let fe=0,st=0;m.forEach(Ft=>{Ft.layer===v-1&&(st++,Nt[Ft.id]===a(d.fieldColor[Ft.id],d.mix)&&fe++)}),setTimeout(()=>u.lose(i(Je[$t]),{near:i("near_aryk",fe,st),revive:()=>{B=1,M=!1,w=!1,be()},reviveLabel:i("rev_try")}),1100);return}setTimeout(()=>{w=!1,be(),at&&Se()},900)}H.el.addEventListener("click",Nt=>{let $t=H.pick(Nt,j);$t&&tn($t.object.userData.e)});let un=Nt=>{Nt.key==="Enter"&&Wn()};return window.addEventListener("keydown",un),u.controls([{label:"\u25B6 "+i("run"),cls:"go",id:"run",onClick:Wn},{label:i("clear"),onClick:()=>{w||M||(N.clear(),Gt(),ue(),be(),at?Se():ke())}},u.hintBtn(),{label:t.restart,onClick:u.restart}]),Wt.forEach((Nt,$t)=>{Nt.userData.plank.position.y=N.has($t)?.1:.52}),be(),H.request(),at&&setTimeout(Se,500),d.mix&&!s.get("new_mix",!1)&&(s.set("new_mix",!0),setTimeout(()=>u.newThing("\u{1F3A8}",i("new_mix")),400)),{fitEl:H.box,hint:Se,canHint:()=>!w&&!M,destroy(){window.removeEventListener("keydown",un),H.destroy()}}}}var Tx="#C9FFE6",Ax="#FFF3D6",Rx="#E8263C";function Cx(i,t,e,n,s){let r="nono"+(t?"v":"h")+i.join(".")+(e?1:0)+"_"+n.toFixed(2)+"x"+s.toFixed(2),o=i.length;return Un(r,512,(a,c)=>{a.clearRect(0,0,c,c),a.save(),a.scale(c/(n*100),c/(s*100)),a.fillStyle=e?Tx:Ax,a.textAlign="center",a.textBaseline="middle";let l=t?s*100/Math.max(o,1):n*100/Math.max(o,1);i.forEach((h,f)=>{let u=Math.min(62,String(h).length>1?t?l*1.05:l*.86:l*1.1);a.font="800 "+u+"px Manrope, Arial, sans-serif";let d=(f+.5)*l;t?a.fillText(String(h),n*100/2,s*100-(o-f-.5)*l):a.fillText(String(h),n*100-(o-f-.5)*l,s*100/2)}),a.restore()})}function Au({T:i,IC:t}){return function(n,s,r){let o=r.N,a=new Array(o*o).fill(0),c=1,l=0,h=!1,f=null,u=s.load();u&&u.g&&u.g.length===o*o&&(a=u.g,l=u.e||0);let d=Math.max(...r.rows.map(P=>P.length)),g=Math.max(...r.cols.map(P=>P.length)),_=1,m=Math.max(1,d*.56+.34),p=Math.max(1,g*.56+.34),E=m+o*_+.3,v=p+o*_+.3,{width:y,height:z}=hn(Math.max(1,Math.min(1.3,v/E*1))),T=Qe(n,{width:y,height:z,bg:"#DCC49C",sunc:"#FFEFD2",sun:2.6,gnd:"#B59570",env:.8,floor:-.42,size:Math.max(E,v)*.75}),{scene:N,M:B,gloss:w,rb:M,grp:D,bake:rt,mesh:et}=T,ht=D();M(E+.5,.45,v+.5,.2,B(he.wood("#9A6234","#643A1A"),{roughness:.4,clearcoat:.5}),0,-.42,0,ht),M(E+.1,.1,v+.1,.05,B(he.speck("#EFE6D6",["#DCCFB8","#ffffff"],3e3),{roughness:.9}),0,-.03,0,ht);let ct=-E/2+.15+m,at=-v/2+.15+p,At=.06,ft=P=>ct+P%o*_+_/2,pt=P=>at+(P/o|0)*_+_/2,mt=()=>new Oe({transparent:!0,depthWrite:!1,toneMapped:!1}),Rt=()=>new we({color:"#7A4A26",roughness:.7}),Ut=[],St=[];r.rows.forEach((P,j)=>{let F=Math.max(.86,P.length*.56+.2);Ut.push(M(F,.1,.82,.05,Rt(),ct-.12-F/2,.05,at+j*_+_/2,null,2))}),r.cols.forEach((P,j)=>{let F=Math.max(.86,P.length*.56+.2);St.push(M(.82,.1,F,.05,Rt(),ct+j*_+_/2,.05,at-.12-F/2,null,2))});let Y=r.rows.map((P,j)=>{let F=Math.max(.86,P.length*.56+.2),I=new ce(new Ye(F-.12,.9),mt());return I.rotation.x=-Math.PI/2,I.position.set(ct-.12-F/2,.157,at+j*_+_/2),I.userData.size=[F-.12,.9],N.add(I),I}),H=r.cols.map((P,j)=>{let F=Math.max(.86,P.length*.56+.2),I=new ce(new Ye(.9,F-.12),mt());return I.rotation.x=-Math.PI/2,I.position.set(ct+j*_+_/2,.157,at-.12-F/2),I.userData.size=[.9,F-.12],N.add(I),I}),K=B("#FFFAF0",{roughness:.55}),ut=Un("nonoX",128,(P,j)=>{P.clearRect(0,0,j,j),P.strokeStyle="#B08A62",P.lineWidth=j*.12,P.lineCap="round",P.beginPath(),P.moveTo(j*.26,j*.26),P.lineTo(j*.74,j*.74),P.moveTo(j*.74,j*.26),P.lineTo(j*.26,j*.74),P.stroke()}),lt=new we({map:ut,transparent:!0,depthWrite:!1,roughness:.6}),ot=[],Ct=[],Pt=[];gi(31);for(let P=0;P<o*o;P++){let j=M(_-.07,.07,_-.07,.03,K,ft(P),At,pt(P),null,1);j.castShadow=!1,j.userData.k=P,ot.push(j);let F=M(_-.06,.3,_-.06,.1,w(Pe(Rx,P%3?"#ffffff":"#000000",P*7%4*.015)).clone(),ft(P),At,pt(P));F.rotation.set(Qt(-.025,.025),Qt(-.03,.03),Qt(-.025,.025)),F.visible=!1,F.userData.k=P,Ct.push(F);let I=new ce(new Ye(_-.24,_-.24),lt);I.rotation.x=-Math.PI/2,I.position.set(ft(P),At+.08,pt(P)),I.visible=!1,N.add(I),Pt.push(I)}let U=B("#C9A97C");for(let P=5;P<o;P+=5)M(.07,.03,o*_,.01,U,ct+P*_,At+.05,at+o*_/2,ht,1),M(o*_,.03,.07,.01,U,ct+o*_/2,At+.05,at+P*_,ht,1);rt(ht),T.fit(E+.4,v+.5,{el:64,target:[0,0,0],margin:1.04,top:.3}),T.scenery(E+.4,-v/2-.3,v/2+.3,(P,j,F,I)=>{let q=je("nonofloor",512,512,(X,Q)=>{X.fillStyle="#CDB48E",X.fillRect(0,0,Q,Q);for(let yt=0;yt<16;yt++)for(let Dt=0;Dt<16;Dt++)X.fillStyle=["#E6D3B1","#DCC49C","#EDDDBF","#D2B88D"][(yt*7+Dt*5+yt*Dt%3)%4],X.fillRect(Dt*32+2,yt*32+2,28,28)},[6,6]);T.plane(60*I,60*I,B(q,{roughness:.6}),0,-.41,0,F);for(let X=0;X<44;X++){let Q=M(.36,.16,.36,.06,w(["#E8263C","#8FD3EE","#FFD9A8","#6DBB4A","#ffffff"][X%5]),Qt(-3.9,3.9),-.4,X%2?Qt(.5,4.4):Qt(-3.6,-.5),X%2?j:P,2);Q.rotation.y=Qt(0,3)}});let V=P=>P.every(j=>a[j]===1==(r.sol[j]===1)),A=[];function gt(P,j,F,I,q,X){let Q=I?"ok":"no",yt=P.userData;yt[Q]||(yt[Q]=Cx(j,F,I,q,X),A.push(yt[Q])),P.material.map!==yt[Q]&&(P.material.map=yt[Q],P.material.needsUpdate=!0)}function it(){for(let j=0;j<o*o;j++)Ct[j].visible=a[j]===1,ot[j].visible=a[j]!==1,Pt[j].visible=a[j]===2;for(let j=0;j<o;j++){let F=[];for(let I=0;I<o;I++)F.push(j*o+I);gt(Y[j],r.rows[j],!1,V(F),...Y[j].userData.size),Ut[j].material.color.set(V(F)?"#2E8F6A":"#7A4A26")}for(let j=0;j<o;j++){let F=[];for(let I=0;I<o;I++)F.push(I*o+j);gt(H[j],r.cols[j],!0,V(F),...H[j].userData.size),St[j].material.color.set(V(F)?"#2E8F6A":"#7A4A26")}let P=r.sol.filter((j,F)=>j&&a[F]!==1).length;s.status(i("nono_status","<b>"+P+"</b>")+(l?' &nbsp; <span style="color:#dc2626">\u2715'+l+"</span>":"")),T.request()}let xt=()=>s.save({g:a,e:l});function tt(){if(h||!r.sol.every((F,I)=>!F||a[I]===1))return;h=!0;for(let F=0;F<o*o;F++)r.sol[F]||(a[F]=0);let P=(o-1)/2,j=["#E8263C","#2F78D0","#F0A81E","#3E9E4E"];Ct.forEach((F,I)=>{a[I]===1&&F.material.color.set(j[Math.round(Math.max(Math.abs(I%o-P),Math.abs((I/o|0)-P)))%4])}),it(),T.burst(ft(0)+(o-1)/2,.6,pt(0)+(o-1)/2,o*.42,"#FFE9A8",14),s.sfx("win"),s.arm(l===0?3:l<=2?2:1),setTimeout(()=>s.win(l===0?3:l<=2?2:1),1300)}function vt(P,j){if(!(h||a[P]===j)){if(j===1&&r.sol[P]!==1)l++,s.mistake(),a[P]=2,s.sfx("bad"),s.buzz(40),s.toast(i("nono_wrong"),1200),f=null;else if(a[P]=j,s.sfx("tap"),j===1){let F=Ct[P];F.scale.y=.2,T.animate(160,I=>{F.scale.y=.2+.8*I},{ease:"back"}),$(P)}xt(),it(),tt()}}function $(P){let j=P%o,F=P/o|0,I=[],q=[];for(let X=0;X<o;X++)I.push(F*o+X),q.push(X*o+j);for(let X of[I,q])if(V(X))for(let Q of X)a[Q]===0&&r.sol[Q]!==1&&(a[Q]=2)}let b=P=>{let j=T.ground(P,At);if(!j)return-1;let F=Math.floor((j.x-ct)/_),I=Math.floor((j.z-at)/_);return F<0||I<0||F>=o||I>=o?-1:I*o+F},x=T.el,R=-1;x.addEventListener("pointerdown",P=>{if(h)return;let j=b(P);if(j<0)return;P.preventDefault(),s.play();let F=c===1?a[j]===1?0:1:a[j]===2?0:2;f=F,R=j,vt(j,F),x.setPointerCapture&&x.setPointerCapture(P.pointerId)});let L=P=>{if(f==null)return;let j=b(P);if(j<0){R=-1;return}if(j===R)return;let F=window.jcCells?window.jcCells(R<0?j:R,j,o):[j];for(let I of F)f!=null&&(f===0||a[I]===0)&&vt(I,f);R=j},O=P=>{P&&P.type==="pointerup"&&L(P),f=null,R=-1};x.addEventListener("pointermove",L),x.addEventListener("pointerup",O),x.addEventListener("pointercancel",O);let C=()=>{let P=s.button("mode");P&&(P.innerHTML=c===1?"\u25A0 "+i("nono_fill"):"\u2715 "+i("nono_mark"),P.classList.toggle("acc",c===2))};function J(){if(h)return;let P=r.sol.findIndex((j,F)=>j&&a[F]!==1);P<0||(a[P]=1,$(P),xt(),it(),tt())}s.controls([{label:"",id:"mode",onClick:()=>{c=c===1?2:1,C(),s.sfx("tap")}},s.hintBtn(),{label:t.restart,onClick:s.restart}]),C(),it(),s.guided&&setTimeout(()=>s.toast(window.jcTip?jcTip("nono"):i("nono_help"),4200),500);function nt(P){if(h||c!==1)return;let j=r.sol.findIndex((I,q)=>I&&a[q]!==1);if(j<0)return;let F=j;for(;F+1<o*o&&((F+1)/o|0)===(j/o|0)&&r.sol[F+1]&&a[F+1]!==1;)F++;P((F>j?[j,F]:[j]).map(I=>pi(T,new k(ft(I),At+.1,pt(I)))))}return{fitEl:T.box,hint:J,nudge:nt,canHint:()=>!h,destroy(){x.removeEventListener("pointermove",L),x.removeEventListener("pointerup",O),A.forEach(P=>P.dispose()),T.destroy()}}}}function Ml(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ce,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Ru(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let g=Ru(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ru(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Le(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let _=h.getComponent(u,g);a.setComponent(u+f,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function El(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Cu=[{sun:"#fff0c4",si:2.9,sky:"#bfffd9",gnd:"#0d4a2c",hi:.55,exp:1},{sun:"#fffbe8",si:2.9,sky:"#c9f6ff",gnd:"#0d4f66",hi:.6,exp:1},{sun:"#ffb884",si:2.7,sky:"#ffc8a8",gnd:"#3a0f0c",hi:.5,exp:1},{sun:"#aab8ff",si:2.5,sky:"#9fb0ff",gnd:"#10123f",hi:.6,exp:1.05}];function Iu(i,t){let e=t.D,n=t.W/2,s=t.H/2,r=t.land,o=t.landIdx||0,a=Cu[o]||Cu[0],c=!!t.lite,l=El((t.seed^20973)>>>0),h=W=>(W-n)/e,f=W=>(W-s)/e,u=.53,d=Yo(i,{width:t.W,height:t.H,bg:r.g1,env:.22,exposure:a.exp,fov:30});d.renderer.toneMapping=tl;let{scene:g,camera:_,renderer:m}=d;c&&(m.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),m.setSize(t.W,t.H),d.el.style.width=t.W+"px",d.el.style.height=t.H+"px"),i.insertBefore(d.box,i.firstChild),d.box.style.position="absolute",d.box.style.left="0",d.box.style.top="0",d.el.style.pointerEvents="none";let p=Un("cocoG"+o,512,(W,Tt)=>{let Et=El(77+o);W.fillStyle=r.g0,W.fillRect(0,0,Tt,Tt);for(let bt=0;bt<60;bt++){let Bt=Et()*Tt,kt=Et()*Tt,ee=30+Et()*70;for(let[ae,ve]of[[0,0],[Tt,0],[-Tt,0],[0,Tt],[0,-Tt]]){let Yt=W.createRadialGradient(Bt+ae,kt+ve,2,Bt+ae,kt+ve,ee);Yt.addColorStop(0,bt%2?"rgba(255,255,160,.10)":"rgba(0,30,30,.26)"),Yt.addColorStop(1,"rgba(0,0,0,0)"),W.fillStyle=Yt,W.fillRect(Bt+ae-ee,kt+ve-ee,ee*2,ee*2)}}W.lineCap="round";for(let bt=0;bt<300;bt++){let Bt=Et()*Tt,kt=Et()*Tt;if(r.wave){W.strokeStyle="rgba("+r.tuft+","+(.18+Et()*.3)+")",W.lineWidth=2.4,W.beginPath(),W.moveTo(Bt-12,kt),W.quadraticCurveTo(Bt-6,kt-5,Bt,kt),W.quadraticCurveTo(Bt+6,kt+5,Bt+12,kt),W.stroke();continue}if(r.lava&&bt%3===0){W.strokeStyle="rgba(255,"+(120+(Et()*90|0))+",40,.7)",W.lineWidth=2.4,W.beginPath(),W.moveTo(Bt,kt),W.lineTo(Bt+Et()*22-11,kt+12),W.lineTo(Bt+Et()*26-13,kt+24),W.stroke();continue}if(r.stars&&bt%4===0){W.fillStyle="rgba(255,255,220,"+(.3+Et()*.6)+")",W.beginPath(),W.arc(Bt,kt,1+Et()*2,0,7),W.fill();continue}for(let ee=-1;ee<=1;ee++)W.strokeStyle=ee?"rgba(0,50,30,.35)":"rgba("+r.tuft+",.3)",W.lineWidth=2.2,W.beginPath(),W.moveTo(Bt+ee*2.5,kt),W.quadraticCurveTo(Bt+ee*4.5,kt-6,Bt+ee*6.5,kt-10-Et()*5),W.stroke()}}).clone();p.repeat.set(7,7),p.needsUpdate=!0;let E=new ce(new Ye(56,56),new we({map:p,roughness:r.wave?.3:.95,metalness:r.wave?.1:0}));E.rotation.x=-Math.PI/2,E.receiveShadow=!0,g.add(E);let v=Un("cocoV",256,(W,Tt)=>{let Et=W.createRadialGradient(Tt/2,Tt/2,Tt*.2,Tt/2,Tt/2,Tt*.5);Et.addColorStop(0,"rgba(0,14,18,0)"),Et.addColorStop(1,"rgba(0,14,18,.62)"),W.fillStyle=Et,W.fillRect(0,0,Tt,Tt)}),y=new ce(new Ye(36,40),new Oe({map:v,transparent:!0,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.y=.012,y.renderOrder=1,g.add(y);let z=[];for(let W=0;W<t.pts.length;W+=3)z.push(t.pts[W]);(t.pts.length-1)%3&&z.push(t.pts[t.pts.length-1]);let T=z.map((W,Tt)=>{let Et=z[Math.max(0,Tt-1)],bt=z[Math.min(z.length-1,Tt+1)],Bt=bt[0]-Et[0],kt=bt[1]-Et[1],ee=Math.hypot(Bt,kt)||1;return[h(W[0]),f(W[1]),Bt/ee,kt/ee,0]});for(let W=1;W<T.length-1;W++){let Tt=T[W-1],Et=T[W+1],bt=Math.hypot(Et[0]-Tt[0],Et[1]-Tt[1])||1;T[W][4]=(Tt[2]*Et[3]-Tt[3]*Et[2])/bt}let N=T.length,B=new Array(N).fill(9),w=new Array(N).fill(0);for(let W=0;W<N;W++){let Tt=T[W][4];Math.abs(Tt)>1e-4&&(B[W]=.75/Math.abs(Tt),w[W]=Math.sign(Tt))}let M=B.map((W,Tt)=>{let Et=9,bt=0;for(let Bt=Math.max(0,Tt-6);Bt<=Math.min(N-1,Tt+6);Bt++)B[Bt]<Et&&(Et=B[Bt],bt=w[Bt]);return[Et,bt]}),D=M.map((W,Tt)=>{let Et=0,bt=0;for(let Bt=Math.max(0,Tt-6);Bt<=Math.min(N-1,Tt+6);Bt++)Et+=M[Bt][0],bt++;return[Et/bt,M[Tt][1]]}),rt=(W,Tt)=>{let[Et,bt]=D[W];return!bt||Tt*bt<=0||Math.abs(Tt)<=Et?Tt:Math.sign(Tt)*Et};function et(W,Tt,Et){let bt=T.length,Bt=W.length,kt=new Float32Array(bt*Bt*3),ee=new Float32Array(bt*Bt*2),ae=[],ve=0;for(let ge=0;ge<bt;ge++){let[Ve,me,xe,Ae]=T[ge];ge&&(ve+=Math.hypot(Ve-T[ge-1][0],me-T[ge-1][1]));for(let Ie=0;Ie<Bt;Ie++){let Ze=ge*Bt+Ie,Oi=rt(ge,W[Ie][0]);kt[Ze*3]=Ve-Ae*Oi,kt[Ze*3+1]=W[Ie][1],kt[Ze*3+2]=me+xe*Oi,ee[Ze*2]=ve*.22,ee[Ze*2+1]=Ie/(Bt-1)}if(ge<bt-1)for(let Ie=0;Ie<Bt-1;Ie++){let Ze=ge*Bt+Ie,Oi=Ze+1,Xs=Ze+Bt,Lu=Xs+1;ae.push(Ze,Oi,Xs,Oi,Lu,Xs)}}let Yt=new Ce;Yt.setAttribute("position",new Le(kt,3)),Yt.setAttribute("uv",new Le(ee,2)),Yt.setIndex(ae),Yt.computeVertexNormals();let Kt=new ce(Yt,Tt);return Kt.castShadow=!!Et,Kt.receiveShadow=!0,g.add(Kt),Kt}let ht=new we({map:ml(r.frame[1],r.frame[2],11,[1,1]),roughness:.55,side:Dn}),ct=new we({map:pl("#E3BE78",["#C99E55","#F3D9A0"],5,[1,1]),roughness:.9}),at=.42;et([[-1.12,0],[-1.06,at*.7],[-.96,at],[-.72,at],[-.62,at*.75],[-.6,.03]],ht,!0),et([[.6,.03],[.62,at*.75],[.72,at],[.96,at],[1.06,at*.7],[1.12,0]],ht,!0),et([[-.61,.03],[.61,.03]],ct,!1);let At=new yn(.1,8,6),ft=ye.matte(r.frame[2],{roughness:.5});for(let W=4;W<T.length-2;W+=7)for(let Tt of[-1,1]){let[Et,bt,Bt,kt]=T[W];g.add(ie(At,ft,[Et-kt*.84*Tt,at+.02,bt+Bt*.84*Tt],{receive:!1}))}let pt=new yn(.5,c?18:26,c?12:18),mt=t.colors.map((W,Tt)=>new Ke({map:Un("cocoB"+Tt,256,(Et,bt)=>{Et.fillStyle=W,Et.fillRect(0,0,bt,bt);let Bt=El(Tt+5);for(let kt=0;kt<46;kt++){Et.strokeStyle=kt%2?"rgba(255,255,255,.13)":"rgba(0,0,0,.10)",Et.lineWidth=1+Bt()*2;let ee=Bt()*bt;Et.beginPath(),Et.moveTo(0,ee),Et.bezierCurveTo(bt*.3,ee+8,bt*.6,ee-8,bt,ee),Et.stroke()}for(let kt of[bt*.25,bt*.75])for(let[ee,ae]of[[-17,-9],[17,-9],[0,15]])Et.fillStyle="rgba(0,0,0,.5)",Et.beginPath(),Et.ellipse(kt+ee,bt/2+ae,9,11,0,0,7),Et.fill(),Et.fillStyle="rgba(255,255,255,.22)",Et.beginPath(),Et.ellipse(kt+ee-2,bt/2+ae-3,3,4,0,0,7),Et.fill()}),roughness:.22,clearcoat:1,clearcoatRoughness:.06})),Rt=new k,Ut=new Zn,St=160,Y=new cn,H=t.colors.map(()=>0),K=mt.map(W=>{let Tt=new bo(pt,W,St);return Tt.castShadow=!0,Tt.receiveShadow=!c,Tt.count=0,Tt.frustumCulled=!1,g.add(Tt),Tt}),ut=[];function lt(W,Tt,Et,bt,Bt,kt,ee,ae){if(!(H[bt]>=St)&&(Y.position.set(h(W),Et,f(Tt)),Y.scale.setScalar(Bt),Rt.set(ae,0,-ee),Rt.lengthSq()<1e-6&&Rt.set(1,0,0),Rt.normalize(),Y.quaternion.setFromAxisAngle(Rt,kt),Y.updateMatrix(),K[bt].setMatrixAt(H[bt]++,Y.matrix),t.cb)){let ve=H.reduce((Kt,ge)=>Kt+ge,0)-1,Yt=ut[ve];(!Yt||Yt.userData.c!==bt)&&(Yt&&g.remove(Yt),Yt=ut[ve]=En(bt,.62*Bt,!0),Yt.userData.c=bt,g.add(Yt)),Yt.visible=!0,Yt.scale.setScalar(.62*Bt),Yt.position.set(h(W),Et+.1*Bt,f(Tt))}}function ot(W,Tt){if(W.userData.c!==Tt&&(W.userData.c=Tt,W.material=mt[Tt],t.cb)){W.userData.sp&&W.remove(W.userData.sp);let Et=En(Tt,.62,!0);Et.position.set(0,.1,0),W.add(Et),W.userData.sp=Et}}function Ct(W,Tt,Et,bt,Bt,kt,ee,ae,ve){ot(W,Bt),W.visible=!0,W.position.set(h(Tt),bt,f(Et)),W.scale.setScalar(kt),Rt.set(ve,0,-ae),Rt.lengthSq()<1e-6&&Rt.set(1,0,0),Rt.normalize(),Ut.setFromAxisAngle(Rt,ee),W.quaternion.copy(Ut),W.userData.sp&&W.userData.sp.quaternion.copy(Ut).invert()}let Pt=new ce(pt,mt[0]);Pt.castShadow=!0,Pt.userData.c=-1,Pt.visible=!1,g.add(Pt);let U=new ce(pt,mt[0]);U.castShadow=!0,U.userData.c=-1,U.visible=!1,g.add(U);let V=.72,A=h(t.SX),gt=f(t.SY),it=new we({map:ml("#6B4220","#34200A",21,[3,1]),roughness:.85}),xt=Un("cocoStump",256,(W,Tt)=>{let Et=W.createRadialGradient(Tt*.45,Tt*.45,4,Tt/2,Tt/2,Tt/2);Et.addColorStop(0,"#FBE3B4"),Et.addColorStop(1,"#C48A45"),W.fillStyle=Et,W.fillRect(0,0,Tt,Tt),W.strokeStyle="rgba(120,70,20,.5)",W.lineWidth=3;for(let bt of[.42,.32,.22,.12])W.beginPath(),W.ellipse(Tt/2-4,Tt/2,Tt*bt,Tt*bt*.96,0,0,7),W.stroke()});g.add(ie(new gn(1.2,1.38,V,28,1,!0),it,[A,V/2,gt]));let tt=ie(new Ns(1.2,28),new we({map:xt,roughness:.7}),[A,V,gt],{rot:[-Math.PI/2,0,0],cast:!1});g.add(tt);for(let W=0;W<5;W++){let Tt=W*1.257+.4,Et=ie(new yn(.42,10,8),it,[A+Math.cos(Tt)*1.3,.05,gt+Math.sin(Tt)*1.3]);Et.scale.set(1.3,.5,.7),Et.rotation.y=-Tt,g.add(Et)}let vt=ye.matte("#A2672F",{roughness:.75}),$=ye.matte("#6E421B",{roughness:.8}),b=ye.matte("#F3CF9C",{roughness:.65}),x=ye.matte("#F2A98C"),R=ye.plastic("#160C05"),L=ye.plastic("#ffffff"),O=(W,Tt,Et,bt)=>{let Bt=ie(new yn(W,20,14),Tt,Et);return bt&&Bt.scale.set(bt[0],bt[1],bt[2]),Bt};function C(W,Tt,Et,bt){let Bt=new k(...W),kt=new k(...Tt),ee=Bt.distanceTo(kt),ae=ie(new Co(Et,ee,4,10),bt,[(W[0]+Tt[0])/2,(W[1]+Tt[1])/2,(W[2]+Tt[2])/2]);return ae.quaternion.setFromUnitVectors(new k(0,1,0),kt.sub(Bt).normalize()),ae}let J=new Ge;J.position.set(A,V,gt),g.add(J),J.add(O(.6,vt,[0,.6,0],[1,1.08,.92]),O(.4,b,[0,.58,.3],[1,1.05,.62])),J.add(O(.26,vt,[-.42,.2,.42],[1,.8,1.5]),O(.26,vt,[.42,.2,.42],[1,.8,1.5]),O(.2,b,[-.46,.16,.8],[1,.8,1.3]),O(.2,b,[.46,.16,.8],[1,.8,1.3]));let nt=new Fi([[0,.25,-.45],[.1,.35,-1],[.25,.95,-1.3],[.2,1.5,-1.05],[.05,1.45,-.72],[0,1.2,-.8]].map(W=>new k(...W)));J.add(ie(new Hn(nt,24,.085,8),$));let P=C([-.52,.98,.1],[-.44,1.02,1.12],.12,vt),j=C([.52,.98,.1],[.44,1.02,1.12],.12,vt);J.add(P,j,O(.17,b,[-.44,1.04,1.22]),O(.17,b,[.44,1.04,1.22]));let F=new Ge;F.position.set(0,1.5,.08),J.add(F),F.add(O(.64,vt,[0,0,0]),O(.4,b,[0,-.17,.4],[1.2,.82,.8]),O(.29,b,[-.23,.1,.42],[1,1.05,.55]),O(.29,b,[.23,.1,.42],[1,1.05,.55])),F.add(O(.25,$,[-.66,.04,0],[1,1,.45]),O(.25,$,[.66,.04,0],[1,1,.45]),O(.15,x,[-.68,.04,.07],[1,1,.4]),O(.15,x,[.68,.04,.07],[1,1,.4]));let I=O(.15,L,[-.23,.13,.56]),q=O(.15,L,[.23,.13,.56]),X=O(.085,R,[-.23,.13,.68]),Q=O(.085,R,[.23,.13,.68]);F.add(I,q,X,Q,O(.035,$,[-.06,-.08,.74]),O(.035,$,[.06,-.08,.74]));let yt=ie(new Mn(.17,.032,8,16,Math.PI),ye.matte("#6B3515"),[0,-.2,.7],{rot:[.25,0,Math.PI],cast:!1});F.add(yt);let Dt=O(.13,ye.matte("#5A1E1E"),[0,-.3,.68],[1.25,1,.5]);Dt.visible=!1,F.add(Dt);let Wt=ie(new fi(.16,.36,8),$,[.04,.68,.05],{rot:[.2,0,-.25]});F.add(Wt);let G=T[T.length-1],Lt=new we({map:pl("#8F9CA8",["#6A7783","#B9C4CE","#7C8894"],3,[1,1]),roughness:.9}),_t=ye.matte("#56616B"),It=new Ge;It.position.set(G[0]+G[2]*.95,0,G[1]+G[3]*.95),It.rotation.y=Math.atan2(-G[2],-G[3]),g.add(It),It.add(ie(We(2.5,2.5,2.1,.55,4),Lt,[0,1.2,0]),ie(We(2.9,.42,2.4,.16),_t,[0,.2,0]),ie(We(2.7,.36,.5,.14),Lt,[0,1.98,.95],{rot:[.12,0,0]}),ie(We(.46,.6,.4,.14),Lt,[0,1.52,1.1]));let Vt=new we({color:"#2a0d05",emissive:"#ff6a12",emissiveIntensity:1.2,roughness:.6});It.add(ie(We(1.62,1.14,.3,.2),Vt,[0,.62,.94],{cast:!1}));let Gt=new fi(.15,.4,4),ue=ye.plastic("#F4F1E6");for(let W of[-.56,-.19,.19,.56])It.add(ie(Gt,ue,[W,.97,1.12],{rot:[Math.PI,.78,0]}));for(let W of[-.38,0,.38])It.add(ie(Gt,ue,[W,.25,1.12],{rot:[0,.78,0]}));let be=ye.glow("#FFD84A",1.6);It.add(ie(new yn(.21,14,10),be,[-.62,1.66,1],{cast:!1}),ie(new yn(.21,14,10),be,[.62,1.66,1],{cast:!1})),It.add(O(.09,R,[-.62,1.66,1.19]),O(.09,R,[.62,1.66,1.19]));let ke=ye.matte(r.lb);It.add(O(.45,ke,[-.6,2.44,-.4],[1.2,.2,1]),O(.3,ke,[.7,2.44,-.1],[1.2,.2,1]),O(.4,ke,[1.24,1.3,.2],[.2,1.1,1]));let Se={intensity:0};function tn(W,Tt,Et){let kt=[],ee=[],ae=[],ve=new le(r.ld).multiplyScalar(.55),Yt=new le(r.lb),Kt=new le;for(let Ve=0;Ve<=9;Ve++)for(let me=0;me<=4;me++){let xe=Ve/9,Ae=me/4*2-1,Ie=Tt*Math.pow(Math.sin(Math.PI*(.06+.94*xe)),.7)*(1-xe*.25);kt.push(xe*W,xe*W*.42-Et*xe*xe*W-Math.abs(Ae)*Ie*.38,Ae*Ie*.5),Kt.copy(ve).lerp(Yt,Math.min(1,xe*.7+(1-Math.abs(Ae))*.45)),ee.push(Kt.r,Kt.g,Kt.b)}for(let Ve=0;Ve<9;Ve++)for(let me=0;me<4;me++){let xe=Ve*5+me,Ae=xe+1,Ie=xe+4+1,Ze=Ie+1;ae.push(xe,Ae,Ie,Ae,Ze,Ie)}let ge=new Ce;return ge.setAttribute("position",new de(kt,3)),ge.setAttribute("color",new de(ee,3)),ge.setIndex(ae),ge.computeVertexNormals(),ge}let Je=new we({vertexColors:!0,side:Dn,roughness:.55}),Wn=tn(3.3,1,.62),In=tn(1.25,.42,.5),un=tn(2.4,1.5,.45),Nt=new we({map:Un("cocoTrunk",128,(W,Tt)=>{W.fillStyle="#8A5F33",W.fillRect(0,0,Tt,Tt);for(let Et=0;Et<Tt;Et+=32)W.fillStyle="rgba(50,28,8,.55)",W.fillRect(Et,0,9,Tt),W.fillStyle="rgba(255,230,180,.2)",W.fillRect(Et+9,0,6,Tt)}).clone(),roughness:.8});Nt.map.repeat.set(5,1),Nt.map.needsUpdate=!0;let $t=ye.matte("#5A3415",{roughness:.6}),fe=[];function st(W,Tt,Et,bt,Bt){let kt=new Ge;kt.position.set(h(W),0,f(Tt)),g.add(kt);let ee=new Fi([[0,0,0],[bt*.25,Et*.4,Bt*.25],[bt*.7,Et*.78,Bt*.7],[bt,Et,Bt]].map(Yt=>new k(...Yt)));kt.add(ie(new Hn(ee,14,.24,8),Nt));let ae=new Ge;ae.position.set(bt,Et,Bt),kt.add(ae);let ve=c?7:9;for(let Yt=0;Yt<ve;Yt++){let Kt=ie(Wn,Je);Kt.rotation.set((l()-.5)*.3,Yt/ve*6.283+l()*.3,.12+l()*.3),Kt.scale.setScalar(.85+l()*.3),Kt.receiveShadow=!1,ae.add(Kt)}for(let[Yt,Kt]of[[.28,.1],[-.2,.26],[-.08,-.3]])ae.add(ie(new yn(.27,10,8),$t,[Yt,-.3,Kt]));return fe.push({g:ae,ph:l()*6}),kt}st(-30,40,3.9,1.2,.5),st(t.W+34,60,4.2,-1.3,.4),st(-62,t.H*.56,3.4,1.1,-.2),st(t.W+64,t.H*.44,3.6,-1.1,.2),st(t.W*.28,-40,4.6,.3,.8),st(t.W*.74,-30,4.2,-.4,.9);let Ft=new Qi(1,1),Ot=new we({map:Lt.map,roughness:.92,flatShading:!0}),zt=new Qi(1,2),te=[r.lb,r.ld,r.lc].map(W=>ye.matte(new le(W).multiplyScalar(.8),{roughness:.8}));function qt(W,Tt,Et){let bt=ie(Ft,Ot,[W,Et*.32,Tt]);if(bt.scale.set(Et*(.9+l()*.4),Et*.62,Et*(.8+l()*.4)),bt.rotation.y=l()*6,g.add(bt),l()<.6){let Bt=ie(Ft,Ot,[W+Et*.9,Et*.16,Tt+Et*.4]);Bt.scale.set(Et*.45,Et*.3,Et*.4),Bt.rotation.y=l()*6,g.add(Bt)}}function oe(W,Tt,Et){for(let[bt,Bt,kt,ee]of[[0,.55,0,1],[-.62,.4,.2,.7],[.6,.42,.25,.72],[.1,.38,-.55,.66],[.05,.9,.1,.6]]){let ae=ie(zt,te[l()*3|0],[W+bt*Et,Bt*Et,Tt+kt*Et]);ae.scale.setScalar(ee*Et*.7),g.add(ae)}}function Jt(W,Tt,Et,bt){let Bt=new Ge;Bt.position.set(W,.03,Tt);let kt=6+(l()*3|0);for(let ee=0;ee<kt;ee++){let ae=ie(bt||In,Je);ae.rotation.set(0,ee/kt*6.283+l()*.4,.25+l()*.35),ae.scale.setScalar(Et*(.8+l()*.4)),ae.castShadow=!c,Bt.add(ae)}g.add(Bt)}let S=new yn(.11,8,6),Z=r.fl.map(W=>ye.matte(W,{roughness:.5})),Mt=ye.matte("#FFE36B");function wt(W,Tt){let Et=Z[l()*Z.length|0],bt=.16+l()*.12;g.add(ie(new gn(.02,.02,bt,5),te[1],[W,bt/2,Tt],{cast:!1}));for(let Bt=0;Bt<5;Bt++){let kt=Bt*1.257,ee=ie(S,Et,[W+Math.cos(kt)*.13,bt,Tt+Math.sin(kt)*.13],{cast:!1});ee.scale.set(1,.4,1),g.add(ee)}g.add(ie(S,Mt,[W,bt+.03,Tt],{cast:!1}))}let dt=t.pts[t.pts.length-1];function Xt(W,Tt,Et){if(Math.hypot(W-t.SX,Tt-t.SY)<Et+46||Math.hypot(W-dt[0],Tt-dt[1])<Et+56)return!1;for(let bt=0;bt<t.pts.length;bt+=5)if(Math.hypot(t.pts[bt][0]-W,t.pts[bt][1]-Tt)<Et+30)return!1;return!0}function Zt(W,Tt,Et,bt){let Bt=0,kt=0;for(;Bt<W&&kt++<400;){let ee=bt?-110+l()*(t.W+220):10+l()*(t.W-20),ae=bt?-120+l()*(t.H*.78+120):10+l()*(t.H-20);bt&&ee>-6&&ee<t.W+6&&ae>-6&&ae<t.H+6||Xt(ee,ae,Tt)&&(Et(h(ee),f(ae)),Bt++)}}Zt(5,9,(W,Tt)=>qt(W,Tt,.32+l()*.2)),Zt(4,11,(W,Tt)=>oe(W,Tt,.55+l()*.2)),Zt(6,8,(W,Tt)=>Jt(W,Tt,.75+l()*.3)),Zt(c?8:16,3,wt),Zt(c?9:14,16,(W,Tt)=>oe(W,Tt,1.1+l()*.7),!0),Zt(c?8:12,14,(W,Tt)=>Jt(W,Tt,.7+l()*.3,un),!0),Zt(6,12,(W,Tt)=>qt(W,Tt,.6+l()*.5),!0);for(let W=0;W<7;W++)Jt(h(-20+W*(t.W+40)/6+l()*20),f(t.H+34+l()*26),.7+l()*.25,W%2?un:In);function ne(W,Tt){let Et=new Map;for(let bt of[...W.children]){if(!bt.isMesh||Tt.has(bt)||bt.material.transparent)continue;bt.updateMatrix();let Bt=bt.material.uuid+(bt.castShadow?"c":"");Et.has(Bt)||Et.set(Bt,{m:bt.material,cast:bt.castShadow,items:[]}),Et.get(Bt).items.push(bt)}for(let bt of Et.values()){if(bt.items.length<2)continue;let Bt=bt.items.map(Kt=>Kt.geometry.clone().applyMatrix4(Kt.matrix)),kt=Object.keys(Bt[0].attributes).filter(Kt=>Bt.every(ge=>ge.attributes[Kt])),ee=Bt.some(Kt=>Kt.index)&&Bt.some(Kt=>!Kt.index),ae=Bt.map(Kt=>{let ge=ee&&Kt.index?Kt.toNonIndexed():Kt;for(let Ve of Object.keys(ge.attributes))kt.includes(Ve)||ge.deleteAttribute(Ve);return ge}),ve=Ml(ae,!1);if(!ve)continue;let Yt=new ce(ve,bt.m);Yt.castShadow=bt.cast,Yt.receiveShadow=!0,bt.items.forEach(Kt=>W.remove(Kt)),W.add(Yt)}}fe.forEach(W=>ne(W.g,new Set)),ne(J,new Set),ne(F,new Set([I,q,X,Q,yt,Dt])),function(){let Tt=new Set([J,E,y,Pt,U,...fe.map(Yt=>Yt.g)]),Et=new Map,bt=[];g.updateMatrixWorld(!0),g.traverse(Yt=>{if(!Yt.isMesh||Yt.material.transparent)return;for(let ge=Yt;ge;ge=ge.parent)if(Tt.has(ge)||K.includes(ge))return;if(Yt.material===Vt||Yt.material===be)return;let Kt=Yt.material.uuid+(Yt.castShadow?"c":"")+(Yt.receiveShadow?"r":"");Et.has(Kt)||Et.set(Kt,{m:Yt.material,cast:Yt.castShadow,recv:Yt.receiveShadow,list:[]}),Et.get(Kt).list.push(Yt.geometry.clone().applyMatrix4(Yt.matrixWorld)),bt.push(Yt)});let Bt=!0,kt=[];for(let Yt of Et.values()){if(Yt.list.length<2){kt.push(null);continue}let Kt=Object.keys(Yt.list[0].attributes).filter(Ae=>Yt.list.every(Ie=>Ie.attributes[Ae])),ge=Yt.list.some(Ae=>Ae.index)&&Yt.list.some(Ae=>!Ae.index),Ve=Yt.list.map(Ae=>{let Ie=ge&&Ae.index?Ae.toNonIndexed():Ae;for(let Ze of Object.keys(Ie.attributes))Kt.includes(Ze)||Ie.deleteAttribute(Ze);for(let Ze of Object.keys(Ie.morphAttributes))delete Ie.morphAttributes[Ze];return Ie}),me=Ml(Ve,!1);if(!me){Bt=!1;break}let xe=new ce(me,Yt.m);xe.castShadow=Yt.cast,xe.receiveShadow=Yt.recv,xe.matrixAutoUpdate=!1,kt.push(xe)}if(!Bt)return;let ee=0,ae=new Set;for(let Yt of Et.values())kt[ee]||ae.add(Yt),ee++;let ve=new Set;for(let Yt of ae)for(let Kt of Yt.list)ve.add(Kt);for(let Yt of bt){let Kt=Yt.material.uuid+(Yt.castShadow?"c":"")+(Yt.receiveShadow?"r":"");ae.has(Et.get(Kt))||Yt.parent.remove(Yt)}kt.forEach(Yt=>Yt&&g.add(Yt)),Et.forEach(Yt=>Yt.list.forEach(Kt=>{ve.has(Kt)||Kt.dispose()}))}();let se=qo(g,{color:a.sun,intensity:a.si,pos:[-9,13,7],size:14,map:c?512:1024});se.shadow.camera.far=60,se.shadow.camera.updateProjectionMatrix(),g.add(new Os(a.sky,a.gnd,a.hi)),d.fit(t.W/e*.9,t.H/e*.8,{el:50,target:[0,0,.15],margin:1,top:.1});let pe=_.position.clone(),_e=new k;function re(W,Tt,Et){return _e.set(h(W),Et==null?u:Et,f(Tt)).project(_),[(_e.x+1)/2*t.W,(1-_e.y)/2*t.H]}function Te(W,Tt){let Et=d.ground({clientX:W,clientY:Tt},u);return Et?[Et.x*e+n,Et.z*e+s]:null}function Fe(W){let Tt=e/2;H.fill(0);for(let me=0;me<W.balls.length;me++){let xe=W.balls[me];if(xe.s<-Tt||xe.s>W.LEN+Tt)continue;let Ae=W.at(xe.s),Ie=W.at(xe.s+2),Ze=.55+.45*xe.born,Oi=u;if(xe.s>W.LEN-Tt){let Xs=Math.max(.3,(W.LEN+Tt-xe.s)/e);Ze*=Xs}lt(Ae[0],Ae[1],Oi*Ze+(1-Ze)*.1,xe.c,Ze,xe.s/Tt,Ie[0]-Ae[0],Ie[1]-Ae[1])}K.forEach((me,xe)=>{me.count=H[xe],me.instanceMatrix.needsUpdate=!0});let Et=H.reduce((me,xe)=>me+xe,0);for(let me=Et;me<ut.length;me++)ut[me]&&(ut[me].visible=!1);let bt=V+1.06,Bt=W.ang,kt=Math.cos(Bt),ee=Math.sin(Bt);if(W.shot){let me=Math.hypot(W.shot.x-t.SX,W.shot.y-t.SY)/e,xe=Math.min(1,Math.max(0,(me-1.3)/1.7)),Ae=xe*xe*(3-2*xe);Ct(Pt,W.shot.x,W.shot.y,bt+(u-bt)*Ae+Math.sin(xe*Math.PI)*.25,W.shot.c,1,W.shot.rot,W.shot.dx,W.shot.dy)}else Pt.visible=!1;if(W.held){let me=W.kick>0?.6+.4*(1-W.kick/.2):1;Ct(U,t.SX+kt*t.MZ,t.SY+ee*t.MZ,bt,W.cur,me,0,kt,ee)}else U.visible=!1;J.rotation.y=Math.PI/2-Bt;let ae=W.clock,ve=W.calm;J.position.y=V+(W.mood===1&&!ve?Math.abs(Math.sin(ae*9))*.28:ve?0:Math.sin(ae*3.2)*.03),J.position.x=A+(W.mood===2&&!ve?Math.sin(ae*46)*.035:0),F.rotation.z=W.mood===1&&!ve?Math.sin(ae*9)*.14:0,F.rotation.x=W.kick>0?-.25*W.kick/.2:W.mood===2?-.12:0;let Yt=W.mood===2?1.25:1,Kt=W.mood===2?.7:W.mood===1?1.15:1;I.scale.setScalar(Yt),q.scale.setScalar(Yt),X.scale.setScalar(Kt),Q.scale.setScalar(Kt),yt.visible=W.mood!==2,Dt.visible=W.mood!==0,Dt.scale.set(W.mood===1?1.5:1,W.mood===1?1.1:1.3,.5);let ge=W.front>.6&&!W.done?Math.min(1,(W.front-.6)/.3):0,Ve=.6+.4*Math.sin(ae*9);if(Se.intensity=ge*Ve*26,Vt.emissiveIntensity=1.1+ge*Ve*3.2,be.emissiveIntensity=1.4+ge*Ve*2.4,!ve)for(let me of fe)me.g.rotation.z=Math.sin(ae*1.1+me.ph)*.045,me.g.rotation.x=Math.sin(ae*.8+me.ph*2)*.03;W.shake>0&&!ve?_.position.set(pe.x+(Math.random()-.5)*W.shake*.5,pe.y,pe.z+(Math.random()-.5)*W.shake*.5):_.position.copy(pe),m.render(g,_)}return{frame:Fe,project:re,unproject:Te,destroy:d.destroy,el:d.el,info:()=>({calls:m.info.render.calls,tris:m.info.render.triangles,programs:m.info.programs.length})}}var Sl={};wl(Sl,{mahjong:()=>Lx,merge:()=>Px,pairs:()=>Dx});var Ar={};function Ix(i,t,e,n){let s=e*.1,r=e-s*2,o=n-s*2,a=h=>{let f=document.createElement("canvas");return f.width=e,f.height=n,h(f.getContext("2d",{willReadFrequently:!0})),f},c=a(h=>{h.drawImage(t,s,s,r,o),h.globalCompositeOperation="source-atop";let f=h.createRadialGradient(e*.34,n*.26,0,e*.34,n*.26,e*.5);f.addColorStop(0,"rgba(255,255,255,.5)"),f.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=f,h.fillRect(0,0,e,n),f=h.createLinearGradient(e*.3,n*.25,e*.78,n*.92),f.addColorStop(.35,"rgba(60,10,70,0)"),f.addColorStop(1,"rgba(60,10,70,.42)"),h.fillStyle=f,h.fillRect(0,0,e,n)}),l=a(h=>{let u=e*.026;for(let d=0;d<28;d++)h.drawImage(t,s+Math.cos(d/28*6.2832)*u,s+Math.sin(d/28*6.2832)*u,r,o);h.globalCompositeOperation="source-in",h.fillStyle="#fff",h.fillRect(0,0,e,n)});i.save(),i.shadowColor="rgba(45,10,60,.5)",i.shadowBlur=e*.045,i.shadowOffsetY=n*.022,i.drawImage(l,0,0),i.restore(),i.drawImage(c,0,0)}function Pu(i,t,e,n,s,r,o){let a=i+(r?"#":"")+(o?"v":"");if(Ar[a])return Ar[a].userData.ok?s():Ar[a].userData.wait.push(s),Ar[a];let c=document.createElement("canvas");c.width=e,c.height=n;let l=new ui(c);l.colorSpace=en,l.anisotropy=4,l.userData={ok:!1,wait:[s]},Ar[a]=l;let h=String(t).replace(/^<svg([^>]*)>/,(u,d)=>"<svg"+(/xmlns=/.test(d)?"":' xmlns="http://www.w3.org/2000/svg"')+d.replace(/\s(width|height)="[^"]*"/g,"")+' width="'+e+'" height="'+n+'">'),f=new Image;return f.onload=()=>{let u=c.getContext("2d",{willReadFrequently:!0});u.clearRect(0,0,e,n),o&&!r?Ix(u,f,e,n):u.drawImage(f,0,0,e,n),r&&(u.globalCompositeOperation="source-in",u.fillStyle="#2B2350",u.fillRect(0,0,e,n)),l.needsUpdate=!0,l.userData.ok=!0,l.userData.wait.splice(0).forEach(d=>d())},f.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(h),l}function Du(i,t){let e=i.box.getBoundingClientRect(),n=e.width/i.width||1,s=i.cv.getBoundingClientRect(),r=new k,o=1e9,a=1e9,c=-1e9,l=-1e9;return i.camera.updateMatrixWorld(),t.forEach(h=>{r.set(h[0],h[1],h[2]).project(i.camera);let f=(s.left+(r.x+1)/2*s.width-e.left)/n,u=(s.top+(1-r.y)/2*s.height-e.top)/n;o=Math.min(o,f),c=Math.max(c,f),a=Math.min(a,u),l=Math.max(l,u)}),[o,a,c-o,l-a]}var bl={2:"#FF8FB8",4:"#FF9A3D",8:"#FFC91F",16:"#5CCB5F",32:"#1FBFD0",64:"#4C7DFF",128:"#A23BFF",256:"#FF4F7B",512:"#17B87A",1024:"#FF6A1F",2048:"#E8203F"};function Px(i,t){let e=t.N,n=e/2,s=ln()||t.calm,{width:r,height:o}=hn(1.06),a=Qe(i,{width:r,height:o,bg:"#FFD9A0",sunc:"#FFF3DC",sun:2.7,gnd:"#E08A4A",hemi:.6,env:.65,floor:-.3,size:e*.85}),{scene:c,M:l,gloss:h,emit:f,rb:u,sph:d,tube:g,grp:_,bake:m,decal:p,V:E}=a,v=_();u(e+.36,.34,e+.36,.3,h("#8E4A35",{roughness:.35}),0,-.32,0,v);let y=pt=>pt%e-n+.5,z=pt=>(pt/e|0)-n+.5;for(let pt=0;pt<e*e;pt++)u(.92,.05,.92,.024,l("#F7D3A3",{roughness:.6}),y(pt),0,z(pt),v,2),t.rocks.includes(pt)&&(a.rock(y(pt),.3,z(pt),.42,"#A89C94",v),a.rock(y(pt)+.2,.18,z(pt)+.24,.17,"#8E837C",v));m(v);let T={};function N(pt){if(!T[pt]){let Rt=_(),Ut=bl[pt]||"#6B3FD6",St=h("#1D2433");u(.86,.54,.86,.2,l(Ut,{roughness:.12,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.4,emissive:Ut,emissiveIntensity:.16}),0,0,0,Rt,4);for(let H of[-1,1])d(.055,St,H*.155,.41,.385,Rt,1.25,12),d(.018,f("#ffffff",1),H*.155+.018,.45,.425,Rt,1,8),d(.046,l("#FF6F91",{roughness:.9}),H*.28,.32,.4,Rt,.6,10);pt>=t.goal||pt>=128?d(.07,h("#7A1030"),0,.31,.41,Rt,.85,12):g([E(-.06,.345,.42),E(0,.31,.434),E(.06,.345,.42)],.013,St,Rt,8,6);let Y=String(pt).length;p(he.text(String(pt),{size:Y>3?88:Y>2?118:158,color:"#ffffff",stroke:Pe(Ut,"#000000",.45),lw:20}),.74,.74,0,.546,-.1,Rt),m(Rt),c.remove(Rt),T[pt]=Rt}let mt=T[pt].clone();return c.add(mt),mt}let B={},w=0,M=null,D=new Set,rt=pt=>{c.remove(pt),D.delete(pt)},et=(pt,mt)=>{let Rt=N(mt);return D.add(Rt),Rt.position.set(y(pt),.05,z(pt)),B[pt]={g:Rt,v:mt}};function ht(pt){w++,M=null,D.forEach(mt=>c.remove(mt)),D.clear(),B={},pt.forEach((mt,Rt)=>{mt>0&&et(Rt,mt)}),a.request()}let ct=(pt,mt,Rt,Ut)=>a.animate(mt,St=>{let Y=Math.sin(St*Math.PI*2.5)*(1-St)*.22,H=Rt+(Ut-Rt)*Math.min(1,St*2.2);pt.scale.set(H*(1+Y),H*(1-Y),H*(1+Y)),St>=1&&pt.scale.setScalar(Ut)},{ease:"lin"});function at(pt,mt,Rt,Ut){M&&M();let St=++w;if(s)return ht(mt);let Y={},H=[],K=[];pt.moves.forEach(([lt,ot])=>{let Ct=B[lt];Ct&&(K.push([Ct.g,Ct.g.position.clone(),y(ot),z(ot)]),Y[ot]?H.push(Ct):Y[ot]=Ct)}),B=Y,a.animate(Ut,lt=>{St===w&&K.forEach(([ot,Ct,Pt,U])=>{ot.position.x=Ct.x+(Pt-Ct.x)*lt,ot.position.z=Ct.z+(U-Ct.z)*lt})},{done:()=>{M===ut&&ut()}});function ut(){M=null,K.forEach(([lt,,ot,Ct])=>{lt.position.x=ot,lt.position.z=Ct}),H.forEach(lt=>rt(lt.g)),pt.merges.forEach(lt=>{let ot=B[lt];if(!ot)return;rt(ot.g);let Ct=et(lt,mt[lt]);ct(Ct.g,340,.9,1),mt[lt]>=32&&a.burst(y(lt),.6,z(lt),.62,Pe(bl[mt[lt]]||"#6B3FD6","#ffffff",.6))}),Rt>=0&&ct(et(Rt,mt[Rt]).g,280,.2,1),mt.some((lt,ot)=>(B[ot]?B[ot].v:0)!==Math.max(0,lt))&&ht(mt)}M=ut}function At(pt){if(s)return;let mt=[-1,1,0,0][pt]*.07,Rt=[0,0,-1,1][pt]*.07,Ut=Object.values(B).map(Y=>[Y.g,Y.g.position.clone()]),St=w;a.animate(180,Y=>{if(St!==w)return;let H=Math.sin(Y*Math.PI);Ut.forEach(([K,ut])=>K.position.set(ut.x+mt*H,ut.y,ut.z+Rt*H))},{ease:"lin"})}function ft(){for(let pt in B)if(B[pt].v>=t.goal){let mt=B[pt].g;a.burst(+y(pt),.9,+z(pt),1.2,"#FFF3B0",14),s||a.animate(650,Rt=>{mt.scale.setScalar(1+.32*Math.sin(Math.min(1,Rt*1.2)*Math.PI*.75)),mt.position.y=.05+.5*Math.sin(Rt*Math.PI*.6)})}}return a.fit(e+.36,e+.36,{el:58,margin:1.05,top:.6}),a.scenery(e+.36,-n-.2,n+.2,(pt,mt,Rt,Ut)=>{a.plane(60*Ut,60*Ut,l(je("stripes",256,256,(St,Y)=>{St.fillStyle="#FFDDA8",St.fillRect(0,0,Y,Y),St.fillStyle="#FFCD87";for(let H=0;H<4;H++)St.fillRect(H*64,0,32,Y)},[9,9]),{roughness:.8}),0,-.3,0,Rt),[[-2.8,-1.6,"#FF8FB8",pt],[2.6,-1.9,"#1FBFD0",pt],[-.3,-2.6,"#FFC91F",pt],[-2.5,2,"#4C7DFF",mt],[2.6,2.4,"#5CCB5F",mt],[.2,1.5,"#A23BFF",mt]].forEach(([St,Y,H,K])=>{let ut=_(St,0,Y,K);ut.rotation.y=St*.12,d(.55,h(H,{roughness:.12}),0,.12,0,ut,.8,26);for(let lt of[-1,1])d(.06,h("#1D2433"),lt*.17,.4,.38,ut,1.25,10);d(.05,l("#FF6F91"),-.31,.29,.4,ut,.6,8),d(.05,l("#FF6F91"),.31,.29,.4,ut,.6,8)});for(let St=0;St<26;St++){let Y=u(.2,.07,.08,.03,h(["#FF8FB8","#5CCB5F","#4C7DFF","#ffffff","#FF9A3D"][St%5]),Qt(-3.9,3.9),-.3,St%2?Qt(.4,4):Qt(-3.4,-.4),St%2?mt:pt,1);Y.rotation.y=Qt(0,3)}}),{view:a,box:a.box,width:r,height:o,colors:pt=>[bl[pt]||"#6B3FD6","#fff"],set:ht,move:at,nudge:At,crown:ft,destroy:a.destroy}}function Dx(i,t){let{R:e,C:n}=t,s=1.36,r=1.5,o=n*s,a=e*r,c=ln(),{width:l,height:h}=hn(Math.max(.95,Math.min(1.5,a/o*.98))),f=Qe(i,{width:l,height:h,bg:"#8CC6F7",sunc:"#FFF4E2",sun:2.7,sp:[-5,9,5],sky:"#E6F1FF",gnd:"#7FA3DD",hemi:.55,env:.55,floor:0,size:Math.max(o,a)*.75}),{scene:u,M:d,gloss:g,rb:_,sph:m,tube:p,tor:E,grp:v,bake:y,mesh:z,V:T}=f,N=["#FF4F7B","#8A5BFF","#FFB31A","#17B8A6"],B=["#FFFFFF","#FFD23F","#E8203F","#FFFFFF"],w=[],M=St=>je("gift"+St,256,256,(Y,H)=>{let K=N[St],ut=Pe(K,"#ffffff",.34),lt=Pe(K,"#3A0A5A",.16);if(Y.fillStyle=K,Y.fillRect(0,0,H,H),Y.fillStyle=ut,St===0)for(let ot=0;ot<5;ot++)for(let Ct=0;Ct<5;Ct++)Y.beginPath(),Y.arc((Ct+ot%2/2)*56+14,ot*56+16,10,0,7),Y.fill();if(St===1)for(let ot=0;ot<4;ot++)for(let Ct=0;Ct<4;Ct++){let Pt=(Ct+ot%2/2)*68+20,U=ot*68+26;Y.beginPath();for(let V=0;V<10;V++){let A=V%2?7:16,gt=V*.6283-1.5708;Y.lineTo(Pt+Math.cos(gt)*A,U+Math.sin(gt)*A)}Y.fill()}if(St===2){Y.fillStyle=lt,Y.globalAlpha=.5;for(let ot=-8;ot<9;ot++)Y.beginPath(),Y.moveTo(ot*42,0),Y.lineTo(ot*42+18,0),Y.lineTo(ot*42+274,256),Y.lineTo(ot*42+256,256),Y.fill();Y.globalAlpha=1}if(St===3)for(let ot=0;ot<5;ot++)for(let Ct=0;Ct<5;Ct++)Y.save(),Y.translate((Ct+ot%2/2)*56+14,ot*56+18),Y.rotate(.785),Y.fillRect(-9,-9,18,18),Y.restore()});for(let St=0;St<4;St++){let Y=g(M(St),{roughness:.42,clearcoat:.6,envMapIntensity:.8}),H=g(B[St],{roughness:.3}),K=g(Pe(B[St],"#7A2A5A",.16),{roughness:.4}),ut=d(Pe(N[St],"#2B0F3A",.5),{roughness:.9}),lt=v(),ot=v();_(1.08,.62,1.08,.07,Y,0,0,0,lt,3),_(.2,.63,1.1,.02,H,0,0,0,lt,1),_(1.1,.63,.2,.02,H,0,0,0,lt,1),_(.94,.02,.94,.009,ut,0,.615,0,lt,1);let Ct=je("hole"+St,128,128,(U,V)=>{let A=(xt,tt)=>{U.fillStyle=xt,U.beginPath(),tt.forEach(([vt,$])=>U.lineTo(vt*V,$*V)),U.fill()},gt=xt=>Pe(N[St],"#1E0A33",xt);A(gt(.78),[[0,0],[1,0],[1,1],[0,1]]),A(gt(.3),[[0,0],[1,0],[.84,.5],[.16,.5]]),A(gt(.5),[[0,0],[.16,.5],[.16,1],[0,1]]),A(gt(.6),[[1,0],[.84,.5],[.84,1],[1,1]]);let it=U.createLinearGradient(0,0,0,V);it.addColorStop(0,"rgba(20,5,40,0)"),it.addColorStop(.5,"rgba(20,5,40,.45)"),it.addColorStop(1,"rgba(20,5,40,.2)"),U.fillStyle=it,U.fillRect(0,0,V,V)}),Pt=z(new Ye(.93,.93),new Oe({map:Ct,toneMapped:!1}),!1);Pt.rotation.x=-Math.PI/2,Pt.position.y=.638,lt.add(Pt),_(1.2,.24,1.2,.07,Y,0,0,0,ot,3),_(.22,.25,1.22,.02,H,0,0,0,ot,1),_(1.22,.25,.22,.02,H,0,0,0,ot,1);for(let U of[-1,1]){let V=z(new Mn(.17,.075,12,28),H);V.position.set(U*.23,.36,0),V.rotation.set(.75,0,U*.42),V.scale.set(1.25,.8,1.15),ot.add(V);let A=z(new Mn(.1,.04,8,20),K);A.position.set(U*.22,.35,-.01),A.rotation.copy(V.rotation),A.scale.set(1.25,.7,1),ot.add(A),_(.13,.035,.36,.015,H,U*.17,.25,.25,ot,2).rotation.set(.12,U*.55,0)}m(.105,H,0,.34,.02,ot,.95,18),y(lt),y(ot),u.remove(lt,ot),w.push([lt,ot])}let D=St=>[(St%n-(n-1)/2)*s,((St/n|0)-(e-1)/2)*r],rt=[],et=new Ye(2.1,2.1),ht=new Oe({map:he.glow(),color:"#0F3F7A",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1}),ct=new Oe({map:he.glow(),transparent:!0,depthWrite:!1,toneMapped:!1});for(let St=0;St<e*n;St++){let[Y,H]=D(St),K=((St/n|0)+St%n)%4,ut=v(Y,0,H),lt=v(0,.6,0,ut);ut.rotation.y=(St*5%7-3)*.018;let ot=new ce(et,ht);ot.rotation.x=-Math.PI/2,ot.position.set(.06,.012,.05),ut.add(ot),ut.add(w[K][0].clone()),lt.add(w[K][1].clone());let Ct=new hi(new Kn({transparent:!0,toneMapped:!1,depthTest:!1}));Ct.renderOrder=8,Ct.visible=!1,ut.add(Ct);let Pt=new hi(ct.clone());Pt.material=new Kn({map:he.glow(),color:"#ffffff",transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,opacity:.95}),Pt.renderOrder=7,Pt.visible=!1,ut.add(Pt),rt.push({g:ut,lid:lt,pic:Ct,halo:Pt,open:0,want:0,id:""})}function at(St,Y){St.open=Y;let H=Math.min(1,Y*1.6);St.lid.visible=H<.99,St.lid.position.y=.6+H*.9,St.lid.rotation.x=-H*1.1,St.lid.position.z=-H*.35,St.lid.scale.setScalar(Math.max(.01,1-H*H));let K=Math.max(0,(Y-.25)/.75);St.pic.visible=St.halo.visible=K>0,St.pic.position.y=St.halo.position.y=.45+.42*K,St.pic.scale.setScalar(1.22*K+.001),St.halo.scale.setScalar(2*K+.001)}function At(St,Y){if(St.want===Y)return;St.want=Y;let H=St.open,K=St.t=(St.t||0)+1;if(c){at(St,Y),f.request();return}f.animate(Y?300:220,ut=>{St.t===K&&at(St,H+(Y-H)*ut)},{ease:Y?"out":"inOut"})}function ft(St){St.forEach((Y,H)=>{let K=rt[H],ut=Y.id+(Y.dark?"#":"");K.id!==ut&&(Y.open||Y.gone)&&(K.id=ut,K.pic.material.map=Pu("pic"+Y.id,Y.svg,320,320,f.request,Y.dark,!0),K.pic.material.needsUpdate=!0),At(K,Y.open||Y.gone?1:0),K.halo.material.color.set(Y.gone?"#FFF0A8":"#ffffff")}),f.request()}let pt=(St,Y,H)=>{c||f.animate(420,K=>{St.g.position.y=Math.sin(K*Math.PI)*Y,St.g.rotation.z=Math.sin(K*Math.PI*4)*H*(1-K)},{ease:"lin"})},mt=(St,Y)=>Y.forEach(H=>{let K=rt[H];St==="ok"?(pt(K,.35,0),f.burst(K.g.position.x,.9,K.g.position.z,.85)):pt(K,0,.14)});function Rt(St,Y){let H=rt[St],K=rt[Y],ut=H.g.position.clone(),lt=K.g.position.clone();c||f.animate(560,ot=>{let Ct=Math.sin(ot*Math.PI);H.g.position.lerpVectors(ut,lt,ot),K.g.position.lerpVectors(lt,ut,ot),H.g.position.y=Ct*1.1,K.g.position.y=Ct*.5},{ease:"inOut",done:()=>{H.g.position.copy(lt),K.g.position.copy(ut),rt[St]=K,rt[Y]=H}})}f.fit(o+.05,a+.1,{el:58,margin:1.05,top:.85}),f.scenery(o,-a/2,a/2,(St,Y,H,K)=>{f.plane(60*K,60*K,d(je("diag",512,512,(ot,Ct)=>{ot.fillStyle="#8CC6F7",ot.fillRect(0,0,Ct,Ct),ot.fillStyle="#9DD1FB";for(let Pt=-4;Pt<5;Pt++)ot.beginPath(),ot.moveTo(Pt*128,0),ot.lineTo(Pt*128+64,0),ot.lineTo(Pt*128+576,512),ot.lineTo(Pt*128+512,512),ot.fill()},[6,6]),{roughness:.9}),0,0,0,H);for(let ot=0;ot<70;ot++)_(.16,.02,.1,.009,d(["#FF4F7B","#8A5BFF","#FFB31A","#17B8A6","#4C8DFF"][ot%5]),Qt(-4,4),.02,ot%2?Qt(.4,4.4):Qt(-3.4,-.4),ot%2?Y:St,1).rotation.set(Qt(-.5,.5),Qt(0,3),0);[[-2.9,-1.6,"#FF4F7B"],[-2,-2.1,"#FFB31A"],[2.8,-1.7,"#8A5BFF"],[2,-2.2,"#17B8A6"]].forEach(([ot,Ct,Pt])=>{m(.55,g(Pt),ot,1.5,Ct,St,1.15,26),p([T(ot,.9,Ct),T(ot+.1,.5,Ct+.1),T(ot,.02,Ct+.2)],.015,d("#ffffff"),St,10,5)}),E(.42,.13,g("#FF4F7B"),-2.7,.14,2,Y),E(.3,.09,g("#FF7FA0"),-2.7,.2,2,Y);let ut=v(2.6,0,2.4,Y);ut.rotation.y=.5,ut.add(w[1][0].clone());let lt=w[1][1].clone();lt.position.y=.6,ut.add(lt)});let Ut=St=>{let[Y,H]=D(St);return Du(f,[[Y-.6,.84,H-.6],[Y+.6,.84,H-.6],[Y-.6,0,H+.6],[Y+.6,0,H+.6]])};return{view:f,box:f.box,width:l,height:h,rect:Ut,paint:ft,flash:mt,swap:Rt,peek:(St,Y)=>St.forEach(H=>At(rt[H],Y?1:0)),destroy:f.destroy}}function Lx(i,t){let e=t.T,n=.6,s=.78,r=1.14,o=1.5,a=.62,c=0,l=0,h=0;e.forEach(H=>{c=Math.max(c,H.x+2),l=Math.max(l,H.y+2),h=Math.max(h,H.z)});let f=Math.max(5.2,c*n+.5),u=Math.max(5,l*s+.6),d=ln(),{width:g,height:_}=hn(Math.max(1,Math.min(1.45,u/f*1.02))),m=Qe(i,{width:g,height:_,bg:"#5A1512",sunc:"#FFE2BC",sun:2.5,sky:"#C98A78",gnd:"#3A1410",env:.75,floor:-.32,size:Math.max(f,u)*.75}),{scene:p,M:E,gloss:v,metal:y,emit:z,rb:T,cyl:N,sph:B,grp:w,bake:M,mesh:D}=m,rt=w(),et=y("#E2AE48");T(f+.5,.3,u+.5,.2,E(he.wood("#3A0F0C","#1E0605"),{roughness:.25,clearcoat:1}),0,-.32,0,rt),T(f+.1,.08,u+.1,.03,E(he.speck("#0F5B43",["#0C4A36","#157355"],5e3,[.6,1.6],[1,1]),{roughness:1}),0,-.07,0,rt);for(let H of[-1,1])for(let K of[-1,1])T(.56,.14,.56,.06,et,H*(f/2+.03),-.06,K*(u/2+.03),rt);M(rt);let ht=(H,K)=>{let ut=w();return T(r,a*.44,o,.1,K,0,0,0,ut),T(r,a*.62,o,.11,H,0,a*.38,0,ut),M(ut),p.remove(ut),ut.children},ct=ht(v("#FFF8E6",{roughness:.25}),E("#0FA06A",{roughness:.1,clearcoat:1,envMapIntensity:1.5})),at=ht(E("#A89A86",{roughness:.6}),E("#0A6B48",{roughness:.5})),At=z("#FFD23F",1.2),ft=e.map(H=>{let K=w((H.x+1)*n-c*n/2,H.z*(a+.01),(H.y+1)*s-l*s/2),ut=w(0,0,0,K),lt=w(0,0,0,K);ct.forEach(Pt=>ut.add(Pt.clone())),at.forEach(Pt=>lt.add(Pt.clone()));let ot=new ce(new Ye(r*.82,o*.82),new we({transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));ot.rotation.x=-Math.PI/2,ot.position.y=a+.004,ot.receiveShadow=!0,K.add(ot);let Ct=T(r+.16,.1,o+.16,.05,At,0,.02,0,K,2);return Ct.castShadow=!1,Ct.visible=!1,{g:K,a:ut,b:lt,f:ot,pl:Ct,y:H.z*(a+.01),lift:0,alive:!0}});function pt(H,K,ut){let lt=ft[H];lt.f.material.map=Pu("mj"+K,ut,160,208,m.request),lt.f.material.needsUpdate=!0,m.request()}function mt(H,K){if(H.lift===K)return;let ut=H.lift;H.lift=K;let lt=H.t=(H.t||0)+1;if(d){H.g.position.y=H.y+K;return}m.animate(150,ot=>{H.t===lt&&(H.g.position.y=H.y+ut+(K-ut)*ot)})}function Rt(H){H.forEach((K,ut)=>{let lt=ft[ut];if(lt.alive&&!K.alive){lt.alive=!1,lt.pl.visible=!1;let ot=lt.t=(lt.t||0)+1,Ct=lt.g.position.y;d?lt.g.visible=!1:(m.burst(lt.g.position.x,Ct+.8,lt.g.position.z,.8),m.animate(260,Pt=>{lt.t===ot&&(lt.g.position.y=Ct+.9*Pt,lt.g.scale.setScalar(Math.max(.01,1-Pt*Pt)))},{done:()=>{lt.t===ot&&(lt.g.visible=!1)}}))}K.alive&&(lt.alive||(lt.alive=!0,lt.t=(lt.t||0)+1,lt.g.visible=!0,lt.g.scale.setScalar(1),lt.lift=0,lt.g.position.y=lt.y),lt.a.visible=K.free,lt.b.visible=!K.free,lt.f.material.opacity=K.free?1:.55,lt.pl.visible=K.sel||K.hl,mt(lt,K.sel?.34:0))}),m.request()}function Ut(H){let K=ft[H].g,ut=K.position.x;d||m.animate(260,lt=>{K.position.x=ut+Math.sin(lt*Math.PI*5)*.08*(1-lt),lt>=1&&(K.position.x=ut)},{ease:"lin"})}function St(){d||m.animate(420,H=>{ft.forEach((K,ut)=>{K.alive&&(K.g.rotation.y=Math.sin(H*Math.PI)*(ut%2?.5:-.5))})},{ease:"inOut"})}m.fit(f+.4,u+.4,{el:64,margin:1.03,top:.3+h*.4}),m.scenery(f+.5,-u/2-.25,u/2+.25,(H,K,ut,lt)=>{m.plane(60*lt,60*lt,E(he.wood("#7A221B","#4A100D",[6,9]),{roughness:.35}),0,-.32,0,ut);for(let[ot,Ct,Pt]of[[-2.8,-1.7,1.1],[2.8,-1.7,1.1],[0,-2.5,.9]]){let U=w(ot,.2,Ct,H);U.scale.setScalar(Pt),B(.72,E("#FF3A22",{emissive:"#FF4A18",emissiveIntensity:.85,roughness:.6}),0,.72,0,U,.8,26);for(let V=0;V<8;V++){let A=D(new Mn(.72,.018,5,30),et);A.rotation.y=V*.393,A.scale.y=.8,A.position.y=.72,U.add(A)}N(.3,.3,.14,et,0,1.22,0,U,20),N(.3,.3,.14,et,0,.06,0,U,20),N(.05,.02,.5,E("#FFB02E"),0,-.44,.1,U,8),m.glow(ot,.9,Ct,4.2*Pt,"#FF7A40",.55,H)}for(let ot=0;ot<18;ot++){let Ct=Qt(-3.6,3.6),Pt=Qt(.5,4),U=-.3;N(.2,.2,.05,y("#FFC02E"),Ct,U,Pt,K,20),T(.12,.056,.12,.005,E("#5A1512"),Ct,U,Pt,K,1)}});let Y=H=>{let K=ft[H],ut=K.g.position.x,lt=K.g.position.z,ot=K.y+a;return Du(m,[[ut-n,ot,lt-s],[ut+n,ot,lt-s],[ut-n,ot,lt+s],[ut+n,ot,lt+s]])};return{view:m,box:m.box,width:g,height:_,rect:Y,face:pt,paint:Rt,shake:Ut,mix:St,destroy:m.destroy}}function Fx(i){let t={},e=(n,s)=>{try{let r=s(i);t[n]=r}catch{}};return e("parking",yu),e("balls",vu),e("blocks",Eu),e("station",bu),e("lights",Su),e("flow",wu),e("aryk",Tu),e("nono",Au),t}return Ou(Ux);})();
