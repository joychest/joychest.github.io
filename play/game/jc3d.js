var JC3D=(()=>{var Lo=Object.defineProperty;var pu=Object.getOwnPropertyDescriptor;var mu=Object.getOwnPropertyNames;var gu=Object.prototype.hasOwnProperty;var xu=(i,t)=>{for(var e in t)Lo(i,e,{get:t[e],enumerable:!0})},_u=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of mu(t))!gu.call(i,s)&&s!==e&&Lo(i,s,{get:()=>t[s],enumerable:!(n=pu(t,s))||n.enumerable});return i};var vu=i=>_u(Lo({},"__esModule",{value:!0}),i);var cx={};xu(cx,{coco:()=>fu,make:()=>ax,supported:()=>qh});var Bc="170";var yu=0,cl=1,Mu=2;var So=1,zc=2,Gn=3,ci=0,tn=1,mn=2,oi=0,ts=1,ll=2,hl=3,ul=4,bu=5,Si=100,Su=101,Eu=102,wu=103,Tu=104,Au=200,Ru=201,Cu=202,Iu=203,ma=204,ga=205,Pu=206,Lu=207,Du=208,Uu=209,Nu=210,Fu=211,Ou=212,Bu=213,zu=214,xa=0,_a=1,va=2,ss=3,ya=4,Ma=5,ba=6,Sa=7,yh=0,ku=1,Hu=2,ai=0,kc=1,Vu=2,Gu=3,Hc=4,Wu=5,Xu=6,qu=7;var Mh=300,rs=301,os=302,Ea=303,wa=304,Eo=306,Vs=1e3,wi=1001,Ta=1002,un=1003,Yu=1004;var ur=1005;var Pn=1006,Do=1007;var Ti=1008;var Yn=1009,bh=1010,Sh=1011,Gs=1012,Vc=1013,Ai=1014,Ln=1015,sr=1016,Gc=1017,Wc=1018,as=1020,Eh=35902,wh=1021,Th=1022,wn=1023,Ah=1024,Rh=1025,es=1026,cs=1027,Xc=1028,qc=1029,Ch=1030,Yc=1031;var Zc=1033,kr=33776,Hr=33777,Vr=33778,Gr=33779,Aa=35840,Ra=35841,Ca=35842,Ia=35843,Pa=36196,La=37492,Da=37496,Ua=37808,Na=37809,Fa=37810,Oa=37811,Ba=37812,za=37813,ka=37814,Ha=37815,Va=37816,Ga=37817,Wa=37818,Xa=37819,qa=37820,Ya=37821,Wr=36492,Za=36494,Ja=36495,Ih=36283,$a=36284,Ka=36285,ja=36286;var Xr=2300,Qa=2301,Uo=2302,fl=2400,dl=2401,pl=2402;var Zu=3200,Ju=3201;var Ph=0,$u=1,si="",on="srgb",gs="srgb-linear",wo="linear",Ee="srgb";var Di=7680;var ml=519,Ku=512,ju=513,Qu=514,Lh=515,tf=516,ef=517,nf=518,sf=519,tc=35044;var gl="300 es",Wn=2e3,qr=2001,li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var No=Math.PI/180,ec=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function rf(i,t){return(i%t+t)%t}function Fo(i,t,e){return(1-e)*i+e*t}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],_=s[0],g=s[3],d=s[6],E=s[1],y=s[4],x=s[7],D=s[2],A=s[5],R=s[8];return r[0]=o*_+a*E+c*D,r[3]=o*g+a*y+c*A,r[6]=o*d+a*x+c*R,r[1]=l*_+h*E+f*D,r[4]=l*g+h*y+f*A,r[7]=l*d+h*x+f*R,r[2]=u*_+p*E+m*D,r[5]=u*g+p*y+m*A,r[8]=u*d+p*x+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,p=l*r-o*c,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oo=new he;function Dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=Yr("canvas");return i.style.display="block",i}var xl={};function Fs(i){i in xl||(xl[i]=!0,console.warn(i))}function af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function cf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?wo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _l=[.64,.33,.3,.6,.15,.06],vl=[.2126,.7152,.0722],yl=[.3127,.329],Ml=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[gs]:{primaries:_l,whitePoint:yl,transfer:wo,toXYZ:Ml,fromXYZ:bl,luminanceCoefficients:vl,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:_l,whitePoint:yl,transfer:Ee,toXYZ:Ml,fromXYZ:bl,luminanceCoefficients:vl,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});var Ui,nc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=Yr("canvas")),Ui.width=t.width,Ui.height=t.height;let n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hf=0,Zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bo(s[o].image)):r.push(Bo(s[o]))}else r=Bo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uf=0,cn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=Pn,o=Ti,a=wn,c=Yn,l=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Xn(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Mh;cn.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],m=c[9],_=c[2],g=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,x=(p+1)/2,D=(d+1)/2,A=(h+u)/4,R=(f+_)/4,L=(m+g)/4;return y>x&&y>D?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):x>D?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=L/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(f-_)/E,this.z=(u-h)/E,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Zr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=_;return}if(f!==_||c!==u||l!==p||h!==m){let g=1-a,d=c*u+l*p+h*m+f*_,E=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let D=Math.sqrt(y),A=Math.atan2(D,d*E);g=Math.sin(g*A)/D,a=Math.sin(a*A)/D}let x=a*E;if(c=c*g+u*x,l=l*g+p*x,h=h*g+m*x,f=f*g+_*x,g===1-a){let D=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=D,l*=D,h*=D,f*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*p-l*u,t[e+1]=c*m+h*u+l*f-a*p,t[e+2]=l*m+h*p+a*u-c*f,t[e+3]=h*m-a*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"YZX":this._x=u*h*f+l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f-u*p*m;break;case"XZY":this._x=u*h*f-l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zo.copy(this).projectOnVector(t),this.sub(zo)}reflect(t){return this.sub(zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zo=new N,Sl=new Dn,fn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),dr.subVectors(this.max,Ts),Ni.subVectors(t.a,Ts),Fi.subVectors(t.b,Ts),Oi.subVectors(t.c,Ts),jn.subVectors(Fi,Ni),Qn.subVectors(Oi,Fi),gi.subVectors(Ni,Oi);let e=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-gi.z,gi.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,gi.z,0,-gi.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-gi.y,gi.x,0];return!ko(e,Ni,Fi,Oi,dr)||(e=[1,0,0,0,1,0,0,0,1],!ko(e,Ni,Fi,Oi,dr))?!1:(pr.crossVectors(jn,Qn),e=[pr.x,pr.y,pr.z],ko(e,Ni,Fi,Oi,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new N,new N,new N,new N,new N,new N,new N,new N],Mn=new N,fr=new fn,Ni=new N,Fi=new N,Oi=new N,jn=new N,Qn=new N,gi=new N,Ts=new N,dr=new N,pr=new N,xi=new N;function ko(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);let a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=t.dot(xi),l=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ff=new fn,As=new N,Ho=new N,Ri=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(Ho)),this.expandByPoint(As.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new N,Vo=new N,mr=new N,ti=new N,Go=new N,gr=new N,Wo=new N,$r=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vo.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(Vo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mr),a=ti.dot(this.direction),c=-ti.dot(mr),l=ti.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*c-a,u=o*a-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vo).addScaledVector(mr,u),p}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Go.subVectors(e,t),gr.subVectors(n,t),Wo.crossVectors(Go,gr);let o=this.direction.dot(Wo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);let c=a*this.direction.dot(gr.crossVectors(ti,gr));if(c<0)return null;let l=a*this.direction.dot(Go.cross(ti));if(l<0||c+l>o)return null;let h=-a*ti.dot(Wo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,p,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,p,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,f,u,p,m,_,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),o=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+m*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,m=l*h,_=l*f;e[0]=u+_*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,m=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=c*h,e[4]=m*l-p,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,p=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,p=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(df,t,pf)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ei.crossVectors(n,ln),ei.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ei.crossVectors(n,ln)),ei.normalize(),xr.crossVectors(ln,ei),s[0]=ei.x,s[4]=xr.x,s[8]=ln.x,s[1]=ei.y,s[5]=xr.y,s[9]=ln.y,s[2]=ei.z,s[6]=xr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],_=n[6],g=n[10],d=n[14],E=n[3],y=n[7],x=n[11],D=n[15],A=s[0],R=s[4],L=s[8],b=s[12],v=s[1],I=s[5],X=s[9],V=s[13],q=s[2],lt=s[6],Y=s[10],xt=s[14],rt=s[3],vt=s[7],yt=s[11],ct=s[15];return r[0]=o*A+a*v+c*q+l*rt,r[4]=o*R+a*I+c*lt+l*vt,r[8]=o*L+a*X+c*Y+l*yt,r[12]=o*b+a*V+c*xt+l*ct,r[1]=h*A+f*v+u*q+p*rt,r[5]=h*R+f*I+u*lt+p*vt,r[9]=h*L+f*X+u*Y+p*yt,r[13]=h*b+f*V+u*xt+p*ct,r[2]=m*A+_*v+g*q+d*rt,r[6]=m*R+_*I+g*lt+d*vt,r[10]=m*L+_*X+g*Y+d*yt,r[14]=m*b+_*V+g*xt+d*ct,r[3]=E*A+y*v+x*q+D*rt,r[7]=E*R+y*I+x*lt+D*vt,r[11]=E*L+y*X+x*Y+D*yt,r[15]=E*b+y*V+x*xt+D*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],_=t[7],g=t[11],d=t[15];return m*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*p-n*c*p)+_*(+e*c*p-e*l*u+r*o*u-s*o*p+s*l*h-r*c*h)+g*(+e*l*f-e*a*p-r*o*f+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],_=t[13],g=t[14],d=t[15],E=f*g*l-_*u*l+_*c*p-a*g*p-f*c*d+a*u*d,y=m*u*l-h*g*l-m*c*p+o*g*p+h*c*d-o*u*d,x=h*_*l-m*f*l+m*a*p-o*_*p-h*a*d+o*f*d,D=m*f*c-h*_*c-m*a*u+o*_*u+h*a*g-o*f*g,A=e*E+n*y+s*x+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=E*R,t[1]=(_*u*r-f*g*r-_*s*p+n*g*p+f*s*d-n*u*d)*R,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*d+n*c*d)*R,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*p-n*c*p)*R,t[4]=y*R,t[5]=(h*g*r-m*u*r+m*s*p-e*g*p-h*s*d+e*u*d)*R,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*d-e*c*d)*R,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*p+e*c*p)*R,t[8]=x*R,t[9]=(m*f*r-h*_*r-m*n*p+e*_*p+h*n*d-e*f*d)*R,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*d+e*a*d)*R,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*p-e*a*p)*R,t[12]=D*R,t[13]=(h*_*s-m*f*s+m*n*u-e*_*u-h*n*g+e*f*g)*R,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*R,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,p=r*h,m=r*f,_=o*h,g=o*f,d=a*f,E=c*l,y=c*h,x=c*f,D=n.x,A=n.y,R=n.z;return s[0]=(1-(_+d))*D,s[1]=(p+x)*D,s[2]=(m-y)*D,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(u+d))*A,s[6]=(g+E)*A,s[7]=0,s[8]=(m+y)*R,s[9]=(g-E)*R,s[10]=(1-(u+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),a=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let l=1/r,h=1/o,f=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,m;if(a===Wn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,p=(n+s)*h,m,_;if(a===Wn)m=(o+r)*f,_=-2*f;else if(a===qr)m=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bi=new N,bn=new Ae,df=new N(0,0,0),pf=new N(1,1,1),ei=new N,xr=new N,ln=new N,El=new Ae,wl=new Dn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mf=0,Tl=new N,zi=new Dn,kn=new Ae,_r=new N,Rs=new N,gf=new N,xf=new Dn,Al=new N(1,0,0),Rl=new N(0,1,0),Cl=new N(0,0,1),Il={type:"added"},_f={type:"removed"},ki={type:"childadded",child:null},Xo={type:"childremoved",child:null},qe=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Un,n=new Dn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new he}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(Rl,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(Rl,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Rs,_r,this.up):kn.lookAt(_r,Rs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(kn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Il),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_f),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Il),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new N(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new N,Hn=new N,qo=new N,Vn=new N,Hi=new N,Vi=new N,Pl=new N,Yo=new N,Zo=new N,Jo=new N,$o=new Te,Ko=new Te,jo=new Te,ri=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Hn.subVectors(n,e),qo.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot(Hn),c=Sn.dot(qo),l=Hn.dot(Hn),h=Hn.dot(qo),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return $o.setScalar(0),Ko.setScalar(0),jo.setScalar(0),$o.fromBufferAttribute(t,e),Ko.fromBufferAttribute(t,n),jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($o,r.x),o.addScaledVector(Ko,r.y),o.addScaledVector(jo,r.z),o}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Hn.subVectors(t,e),Sn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hi.subVectors(s,n),Vi.subVectors(r,n),Yo.subVectors(t,n);let c=Hi.dot(Yo),l=Vi.dot(Yo);if(c<=0&&l<=0)return e.copy(n);Zo.subVectors(t,s);let h=Hi.dot(Zo),f=Vi.dot(Zo);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Hi,o);Jo.subVectors(t,r);let p=Hi.dot(Jo),m=Vi.dot(Jo);if(m>=0&&p<=m)return e.copy(r);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Vi,a);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return Pl.subVectors(r,s),a=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(Pl,a);let d=1/(g+_+u);return o=_*d,a=u*d,e.copy(n).addScaledVector(Hi,o).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=rf(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qo(o,r,t+1/3),this.g=Qo(o,r,t),this.b=Qo(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return xe.fromWorkingColorSpace(je.copy(this),t),Math.round(Xe(je.r*255,0,255))*65536+Math.round(Xe(je.g*255,0,255))*256+Math.round(Xe(je.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=on){xe.fromWorkingColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(vr);let n=Fo(ni.h,vr.h,e),s=Fo(ni.s,vr.s,e),r=Fo(ni.l,vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new ee;ee.NAMES=Uh;var vf=0,Jn=class extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Xn(),this.name="",this.blending=ts,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=ga,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ga&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},He=class extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new N,yr=new Lt,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tc,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tc&&(t.usage=this.usage),t}};var Kr=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},yf=0,pn=new Ae,ta=new qe,Gi=new N,hn=new fn,Cs=new fn,We=new N,De=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dh(t)?jr:Kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return ta.lookAt(t),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(hn.min,Cs.min),hn.expandByPoint(We),We.addVectors(hn.max,Cs.max),hn.expandByPoint(We)):(hn.expandByPoint(Cs.min),hn.expandByPoint(Cs.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)We.fromBufferAttribute(a,l),c&&(Gi.fromBufferAttribute(t,l),We.add(Gi)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new N,c[L]=new N;let l=new N,h=new N,f=new N,u=new Lt,p=new Lt,m=new Lt,_=new N,g=new N;function d(L,b,v){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,v),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,v),h.sub(l),f.sub(l),p.sub(u),m.sub(u);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),a[L].add(_),a[b].add(_),a[v].add(_),c[L].add(g),c[b].add(g),c[v].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,b=E.length;L<b;++L){let v=E[L],I=v.start,X=v.count;for(let V=I,q=I+X;V<q;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new N,x=new N,D=new N,A=new N;function R(L){D.fromBufferAttribute(s,L),A.copy(D);let b=a[L];y.copy(b),y.sub(D.multiplyScalar(D.dot(b))).normalize(),x.crossVectors(A,b);let I=x.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,I)}for(let L=0,b=E.length;L<b;++L){let v=E[L],I=v.start,X=v.count;for(let V=I,q=I+X;V<q;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,f=new N;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let d=0;d<h;d++)u[m++]=l[p++]}return new Ie(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ll=new Ae,_i=new $r,Mr=new Ri,Dl=new N,br=new N,Sr=new N,Er=new N,ea=new N,wr=new N,Ul=new N,Tr=new N,Qt=class extends qe{constructor(t=new De,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(ea.fromBufferAttribute(f,t),o?wr.addScaledVector(ea,h):wr.addScaledVector(ea.sub(e),h))}e.add(wr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Mr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Mr,Dl)===null||_i.origin.distanceToSquared(Dl)>(t.far-t.near)**2))&&(Ll.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Ll),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],d=o[g.materialIndex],E=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=E,D=y;x<D;x+=3){let A=a.getX(x),R=a.getX(x+1),L=a.getX(x+2);s=Ar(this,d,t,n,l,h,f,A,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let E=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=Ar(this,o,t,n,l,h,f,E,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],d=o[g.materialIndex],E=Math.max(g.start,p.start),y=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=E,D=y;x<D;x+=3){let A=x,R=x+1,L=x+2;s=Ar(this,d,t,n,l,h,f,A,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let E=g,y=g+1,x=g+2;s=Ar(this,o,t,n,l,h,f,E,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Mf(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ci,a),c===null)return null;Tr.copy(a),Tr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Tr);return l<e.near||l>e.far?null:{distance:l,point:Tr.clone(),object:i}}function Ar(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,br),i.getVertexPosition(c,Sr),i.getVertexPosition(l,Er);let h=Mf(i,t,e,n,br,Sr,Er,Ul);if(h){let f=new N;ri.getBarycoord(Ul,br,Sr,Er,f),s&&(h.uv=ri.getInterpolatedAttribute(s,a,c,l,f,new Lt)),r&&(h.uv1=ri.getInterpolatedAttribute(r,a,c,l,f,new Lt)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,c,l,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new N,materialIndex:0};ri.getNormal(br,Sr,Er,u.normal),h.face=u,h.barycoord=f}return h}var _e=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(f,2));function m(_,g,d,E,y,x,D,A,R,L,b){let v=x/R,I=D/L,X=x/2,V=D/2,q=A/2,lt=R+1,Y=L+1,xt=0,rt=0,vt=new N;for(let yt=0;yt<Y;yt++){let ct=yt*I-V;for(let Et=0;Et<lt;Et++){let Ct=Et*v-X;vt[_]=Ct*E,vt[g]=ct*y,vt[d]=q,l.push(vt.x,vt.y,vt.z),vt[_]=0,vt[g]=0,vt[d]=A>0?1:-1,h.push(vt.x,vt.y,vt.z),f.push(Et/R),f.push(1-yt/L),xt+=1}}for(let yt=0;yt<L;yt++)for(let ct=0;ct<R;ct++){let Et=u+ct+lt*yt,Ct=u+ct+lt*(yt+1),K=u+(ct+1)+lt*(yt+1),ht=u+(ct+1)+lt*yt;c.push(Et,Ct,ht),c.push(Ct,K,ht),rt+=6}a.addGroup(p,rt,b),p+=rt,u+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function bf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Sf={clone:ls,merge:rn},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qr=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new N,Nl=new Lt,Fl=new Lt,Qe=class extends Qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Nl,Fl),e.subVectors(Fl,Nl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wi=-90,Xi=1,rc=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Wi,Xi,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Wi,Xi,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Wi,Xi,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Wi,Xi,t,e);a.layers=this.layers,this.add(a);let c=new Qe(Wi,Xi,t,e);c.layers=this.layers,this.add(c);let l=new Qe(Wi,Xi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},to=class extends cn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oc=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new to(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _e(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:oi});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Pn),new rc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},na=new N,Tf=new N,Af=new he,En=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=na.subVectors(n,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Af.getNormalMatrix(t),s=this.coplanarPoint(na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new Ri,Rr=new N,Xs=class{constructor(t=new En,e=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],p=s[8],m=s[9],_=s[10],g=s[11],d=s[12],E=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,u-l,g-p,x-d).normalize(),n[1].setComponents(c+r,u+l,g+p,x+d).normalize(),n[2].setComponents(c+o,u+h,g+m,x+E).normalize(),n[3].setComponents(c-o,u-h,g-m,x-E).normalize(),n[4].setComponents(c-a,u-f,g-_,x-y).normalize(),e===Wn)n[5].setComponents(c+a,u+f,g+_,x+y).normalize();else if(e===qr)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rf(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){let m=f[u],_=f[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){let _=f[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Je=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,p=[],m=[],_=[],g=[];for(let d=0;d<h;d++){let E=d*u-o;for(let y=0;y<l;y++){let x=y*f-r;m.push(x,-E,0),_.push(0,0,1),g.push(y/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let y=E+l*d,x=E+l*(d+1),D=E+1+l*(d+1),A=E+1+l*d;p.push(y,x,A),p.push(x,D,A)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jf=`#define PI 3.141592653589793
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
} // validated`,Qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,td=`vec3 transformedNormal = objectNormal;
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
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ad=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gd=`#ifdef USE_GRADIENTMAP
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
}`,xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yd=`uniform bool receiveShadow;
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
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Td=`PhysicalMaterial material;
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
#endif`,Ad=`struct PhysicalMaterial {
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
}`,Rd=`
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ud=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bd=`#if defined( USE_POINTS_UV )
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
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`#ifdef USE_MORPHTARGETS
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
#endif`,Xd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$d=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kd=`#ifdef USE_NORMALMAP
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
#endif`,jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Fp=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define LAMBERT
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,Jp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,Kp=`#define PHONG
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
}`,jp=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
}`,tm=`#define TOON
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
}`,em=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Cf,alphahash_pars_fragment:If,alphamap_fragment:Pf,alphamap_pars_fragment:Lf,alphatest_fragment:Df,alphatest_pars_fragment:Uf,aomap_fragment:Nf,aomap_pars_fragment:Ff,batching_pars_vertex:Of,batching_vertex:Bf,begin_vertex:zf,beginnormal_vertex:kf,bsdfs:Hf,iridescence_fragment:Vf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:Yf,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:$f,color_vertex:Kf,common:jf,cube_uv_reflection_fragment:Qf,defaultnormal_vertex:td,displacementmap_pars_vertex:ed,displacementmap_vertex:nd,emissivemap_fragment:id,emissivemap_pars_fragment:sd,colorspace_fragment:rd,colorspace_pars_fragment:od,envmap_fragment:ad,envmap_common_pars_fragment:cd,envmap_pars_fragment:ld,envmap_pars_vertex:hd,envmap_physical_pars_fragment:Md,envmap_vertex:ud,fog_vertex:fd,fog_pars_vertex:dd,fog_fragment:pd,fog_pars_fragment:md,gradientmap_pars_fragment:gd,lightmap_pars_fragment:xd,lights_lambert_fragment:_d,lights_lambert_pars_fragment:vd,lights_pars_begin:yd,lights_toon_fragment:bd,lights_toon_pars_fragment:Sd,lights_phong_fragment:Ed,lights_phong_pars_fragment:wd,lights_physical_fragment:Td,lights_physical_pars_fragment:Ad,lights_fragment_begin:Rd,lights_fragment_maps:Cd,lights_fragment_end:Id,logdepthbuf_fragment:Pd,logdepthbuf_pars_fragment:Ld,logdepthbuf_pars_vertex:Dd,logdepthbuf_vertex:Ud,map_fragment:Nd,map_pars_fragment:Fd,map_particle_fragment:Od,map_particle_pars_fragment:Bd,metalnessmap_fragment:zd,metalnessmap_pars_fragment:kd,morphinstance_vertex:Hd,morphcolor_vertex:Vd,morphnormal_vertex:Gd,morphtarget_pars_vertex:Wd,morphtarget_vertex:Xd,normal_fragment_begin:qd,normal_fragment_maps:Yd,normal_pars_fragment:Zd,normal_pars_vertex:Jd,normal_vertex:$d,normalmap_pars_fragment:Kd,clearcoat_normal_fragment_begin:jd,clearcoat_normal_fragment_maps:Qd,clearcoat_pars_fragment:tp,iridescence_pars_fragment:ep,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:op,dithering_pars_fragment:ap,roughnessmap_fragment:cp,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:up,shadowmap_vertex:fp,shadowmask_pars_fragment:dp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:xp,specularmap_fragment:_p,specularmap_pars_fragment:vp,tonemapping_fragment:yp,tonemapping_pars_fragment:Mp,transmission_fragment:bp,transmission_pars_fragment:Sp,uv_pars_fragment:Ep,uv_pars_vertex:wp,uv_vertex:Tp,worldpos_vertex:Ap,background_vert:Rp,background_frag:Cp,backgroundCube_vert:Ip,backgroundCube_frag:Pp,cube_vert:Lp,cube_frag:Dp,depth_vert:Up,depth_frag:Np,distanceRGBA_vert:Fp,distanceRGBA_frag:Op,equirect_vert:Bp,equirect_frag:zp,linedashed_vert:kp,linedashed_frag:Hp,meshbasic_vert:Vp,meshbasic_frag:Gp,meshlambert_vert:Wp,meshlambert_frag:Xp,meshmatcap_vert:qp,meshmatcap_frag:Yp,meshnormal_vert:Zp,meshnormal_frag:Jp,meshphong_vert:$p,meshphong_frag:Kp,meshphysical_vert:jp,meshphysical_frag:Qp,meshtoon_vert:tm,meshtoon_frag:em,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:om,sprite_frag:am},Gt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Cn={basic:{uniforms:rn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:rn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:rn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:rn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:rn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:rn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:rn([Gt.points,Gt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:rn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:rn([Gt.common,Gt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:rn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:rn([Gt.sprite,Gt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:rn([Gt.common,Gt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:rn([Gt.lights,Gt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Cn.physical={uniforms:rn([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Cr={r:0,b:0,g:0},yi=new Un,cm=new Ae;function lm(i,t,e,n,s,r,o){let a=new ee(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function m(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function _(E){let y=!1,x=m(E);x===null?d(a,c):x&&x.isColor&&(d(x,1),y=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,y){let x=m(y);x&&(x.isCubeTexture||x.mapping===Eo)?(h===void 0&&(h=new Qt(new _e(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ls(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(y.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(yi)),h.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ee,(f!==x||u!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new Je(2,2),new Nn({name:"BackgroundMaterial",uniforms:ls(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,y){E.getRGB(Cr,Nh(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,d(a,c)},render:_,addToRenderList:g}}function hm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,I,X,V,q){let lt=!1,Y=f(V,X,I);r!==Y&&(r=Y,l(r.object)),lt=p(v,V,X,q),lt&&m(v,V,X,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,x(v,I,X,V),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,I,X){let V=X.wireframe===!0,q=n[v.id];q===void 0&&(q={},n[v.id]=q);let lt=q[I.id];lt===void 0&&(lt={},q[I.id]=lt);let Y=lt[V];return Y===void 0&&(Y=u(c()),lt[V]=Y),Y}function u(v){let I=[],X=[],V=[];for(let q=0;q<e;q++)I[q]=0,X[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:X,attributeDivisors:V,object:v,attributes:{},index:null}}function p(v,I,X,V){let q=r.attributes,lt=I.attributes,Y=0,xt=X.getAttributes();for(let rt in xt)if(xt[rt].location>=0){let yt=q[rt],ct=lt[rt];if(ct===void 0&&(rt==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),rt==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),yt===void 0||yt.attribute!==ct||ct&&yt.data!==ct.data)return!0;Y++}return r.attributesNum!==Y||r.index!==V}function m(v,I,X,V){let q={},lt=I.attributes,Y=0,xt=X.getAttributes();for(let rt in xt)if(xt[rt].location>=0){let yt=lt[rt];yt===void 0&&(rt==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),rt==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor));let ct={};ct.attribute=yt,yt&&yt.data&&(ct.data=yt.data),q[rt]=ct,Y++}r.attributes=q,r.attributesNum=Y,r.index=V}function _(){let v=r.newAttributes;for(let I=0,X=v.length;I<X;I++)v[I]=0}function g(v){d(v,0)}function d(v,I){let X=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;X[v]=1,V[v]===0&&(i.enableVertexAttribArray(v),V[v]=1),q[v]!==I&&(i.vertexAttribDivisor(v,I),q[v]=I)}function E(){let v=r.newAttributes,I=r.enabledAttributes;for(let X=0,V=I.length;X<V;X++)I[X]!==v[X]&&(i.disableVertexAttribArray(X),I[X]=0)}function y(v,I,X,V,q,lt,Y){Y===!0?i.vertexAttribIPointer(v,I,X,q,lt):i.vertexAttribPointer(v,I,X,V,q,lt)}function x(v,I,X,V){_();let q=V.attributes,lt=X.getAttributes(),Y=I.defaultAttributeValues;for(let xt in lt){let rt=lt[xt];if(rt.location>=0){let vt=q[xt];if(vt===void 0&&(xt==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),xt==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),vt!==void 0){let yt=vt.normalized,ct=vt.itemSize,Et=t.get(vt);if(Et===void 0)continue;let Ct=Et.buffer,K=Et.type,ht=Et.bytesPerElement,Mt=K===i.INT||K===i.UNSIGNED_INT||vt.gpuType===Vc;if(vt.isInterleavedBufferAttribute){let gt=vt.data,Ft=gt.stride,zt=vt.offset;if(gt.isInstancedInterleavedBuffer){for(let J=0;J<rt.locationSize;J++)d(rt.location+J,gt.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let J=0;J<rt.locationSize;J++)g(rt.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let J=0;J<rt.locationSize;J++)y(rt.location+J,ct/rt.locationSize,K,yt,Ft*ht,(zt+ct/rt.locationSize*J)*ht,Mt)}else{if(vt.isInstancedBufferAttribute){for(let gt=0;gt<rt.locationSize;gt++)d(rt.location+gt,vt.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let gt=0;gt<rt.locationSize;gt++)g(rt.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let gt=0;gt<rt.locationSize;gt++)y(rt.location+gt,ct/rt.locationSize,K,yt,ct*ht,ct/rt.locationSize*gt*ht,Mt)}}else if(Y!==void 0){let yt=Y[xt];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(rt.location,yt);break;case 3:i.vertexAttrib3fv(rt.location,yt);break;case 4:i.vertexAttrib4fv(rt.location,yt);break;default:i.vertexAttrib1fv(rt.location,yt)}}}}E()}function D(){L();for(let v in n){let I=n[v];for(let X in I){let V=I[X];for(let q in V)h(V[q].object),delete V[q];delete I[X]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let X in I){let V=I[X];for(let q in V)h(V[q].object),delete V[q];delete I[X]}delete n[v.id]}function R(v){for(let I in n){let X=n[I];if(X[v.id]===void 0)continue;let V=X[v.id];for(let q in V)h(V[q].object),delete V[q];delete X[v.id]}}function L(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function um(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];e.update(p,n,1)}function c(l,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*u[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ln&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:D,maxSamples:A}}function dm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new En,a=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,y=E*4,x=d.clippingState||null;c.value=x,x=h(m,u,y,p);for(let D=0;D!==y;++D)x[D]=e[D];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let d=p+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(f[y]).applyMatrix4(E,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function pm(i){let t=new WeakMap;function e(o,a){return a===Ea?o.mapping=rs:a===wa&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ea||a===wa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var eo=class extends Qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ji=4,Ol=[.125,.215,.35,.446,.526,.582],Ei=20,ia=new eo,Bl=new ee,sa=null,ra=0,oa=0,aa=!1,bi=(1+Math.sqrt(5))/2,qi=1/bi,zl=[new N(-bi,qi,0),new N(bi,qi,0),new N(-qi,0,bi),new N(qi,0,bi),new N(0,bi,-qi),new N(0,bi,qi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:sr,format:wn,colorSpace:gs,depthBuffer:!1},s=kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(r)),this._blurMaterial=gm(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,n,s){let a=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Bl),h.toneMapping=ai,h.autoClear=!1;let p=new He({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Qt(new _e,p),_=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,_=!0):(p.color.copy(Bl),_=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):E===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let y=this._cubeSize;Ir(s,E*y,d>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rs||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ir(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ia)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zl[(s-r-1)%zl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Qt(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ei;g>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ei}`);let d=[],E=0;for(let R=0;R<Ei;++R){let L=R/_,b=Math.exp(-L*L/2);d.push(b),R===0?E+=b:R<g&&(E+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/E;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;let x=this._sizeLods[s],D=3*x*(s>y-ji?s-y+ji:0),A=4*(this._cubeSize-x);Ir(e,D,A,3*x,2*x),c.setRenderTarget(e),c.render(f,ia)}};function mm(i){let t=[],e=[],n=[],s=i,r=i-ji+1+Ol.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ji?c=Ol[o-i+ji-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,_=3,g=2,d=1,E=new Float32Array(_*m*p),y=new Float32Array(g*m*p),x=new Float32Array(d*m*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,L=A>2?0:-1,b=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];E.set(b,_*m*A),y.set(u,g*m*A);let v=[A,A,A,A,A,A];x.set(v,d*m*A)}let D=new De;D.setAttribute("position",new Ie(E,_)),D.setAttribute("uv",new Ie(y,g)),D.setAttribute("faceIndex",new Ie(x,d)),t.push(D),s>ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kl(i,t,e){let n=new Zn(i,t,e);return n.texture.mapping=Eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gm(i,t,e){let n=new Float32Array(Ei),s=new N(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Hl(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Vl(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Jc(){return`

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
	`}function xm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ea||c===wa,h=c===rs||c===os;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new hs(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new hs(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function _m(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let _=u.morphAttributes[m];for(let g=0,d=_.length;g<d;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let m in p){let _=p[m];for(let g=0,d=_.length;g<d;g++)t.update(_[g],i.ARRAY_BUFFER)}}function l(f){let u=[],p=f.index,m=f.attributes.position,_=0;if(p!==null){let E=p.array;_=p.version;for(let y=0,x=E.length;y<x;y+=3){let D=E[y+0],A=E[y+1],R=E[y+2];u.push(D,A,A,R,R,D)}}else if(m!==void 0){let E=m.array;_=m.version;for(let y=0,x=E.length/3-1;y<x;y+=3){let D=y+0,A=y+1,R=y+2;u.push(D,A,A,R,R,D)}}else return;let g=new(Dh(u)?jr:Kr)(u,1);g.version=_;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function ym(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function l(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,u*o,m),e.update(p,n,m))}function h(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,n,1)}function f(u,p,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)l(u[d]/o,p[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,m);let d=0;for(let E=0;E<m;E++)d+=p[E]*_[E];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Mm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,D=1;x>t.maxTextureSize&&(D=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*D*4*f),R=new Jr(A,x,D,f);R.type=Ln,R.needsUpdate=!0;let L=y*4;for(let v=0;v<f;v++){let I=g[v],X=d[v],V=E[v],q=x*D*4*v;for(let lt=0;lt<I.count;lt++){let Y=lt*L;p===!0&&(s.fromBufferAttribute(I,lt),A[q+Y+0]=s.x,A[q+Y+1]=s.y,A[q+Y+2]=s.z,A[q+Y+3]=0),m===!0&&(s.fromBufferAttribute(X,lt),A[q+Y+4]=s.x,A[q+Y+5]=s.y,A[q+Y+6]=s.z,A[q+Y+7]=0),_===!0&&(s.fromBufferAttribute(V,lt),A[q+Y+8]=s.x,A[q+Y+9]=s.y,A[q+Y+10]=s.z,A[q+Y+11]=V.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Lt(x,D)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var no=class extends cn{constructor(t,e,n,s,r,o,a,c,l,h=es){if(h!==es&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=Ai),n===void 0&&h===cs&&(n=as),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Oh=new cn,Gl=new no(1,1),Bh=new Jr,zh=new sc,kh=new to,Wl=[],Xl=[],ql=new Float32Array(16),Yl=new Float32Array(9),Zl=new Float32Array(4);function xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wl[s];if(r===void 0&&(r=new Float32Array(s),Wl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function To(i,t){let e=Xl[t];e===void 0&&(e=new Int32Array(t),Xl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Zl.set(n),i.uniformMatrix2fv(this.addr,!1,Zl),Ge(e,n)}}function Cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Yl.set(n),i.uniformMatrix3fv(this.addr,!1,Yl),Ge(e,n)}}function Im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),Ge(e,n)}}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gl.compareFunction=Lh,r=Gl):r=Oh,e.setTexture2D(t||r,s)}function km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zh,s)}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kh,s)}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bh,s)}function Gm(i){switch(i){case 5126:return Em;case 35664:return wm;case 35665:return Tm;case 35666:return Am;case 35674:return Rm;case 35675:return Cm;case 35676:return Im;case 5124:case 35670:return Pm;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Wm(i,t){i.uniform1fv(this.addr,t)}function Xm(i,t){let e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function qm(i,t){let e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ym(i,t){let e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Zm(i,t){let e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jm(i,t){let e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $m(i,t){let e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Km(i,t){i.uniform1iv(this.addr,t)}function jm(i,t){i.uniform2iv(this.addr,t)}function Qm(i,t){i.uniform3iv(this.addr,t)}function t0(i,t){i.uniform4iv(this.addr,t)}function e0(i,t){i.uniform1uiv(this.addr,t)}function n0(i,t){i.uniform2uiv(this.addr,t)}function i0(i,t){i.uniform3uiv(this.addr,t)}function s0(i,t){i.uniform4uiv(this.addr,t)}function r0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Oh,r[o])}function o0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zh,r[o])}function a0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||kh,r[o])}function c0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bh,r[o])}function l0(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return Jm;case 35676:return $m;case 5124:case 35670:return Km;case 35667:case 35671:return jm;case 35668:case 35672:return Qm;case 35669:case 35673:return t0;case 5125:return e0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return c0}}var ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gm(e.type)}},cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l0(e.type)}},lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ca=/(\w+)(\])?(\[|\.)?/g;function Jl(i,t){i.seq.push(t),i.map[t.id]=t}function h0(i,t,e){let n=i.name,s=n.length;for(ca.lastIndex=0;;){let r=ca.exec(n),o=ca.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jl(e,l===void 0?new ac(a,i,t):new cc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new lc(a),Jl(e,f)),e=f}}}var is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);h0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $l(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var u0=37297,f0=0;function d0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kl=new he;function p0(i){xe._getMatrix(Kl,xe.workingColorSpace,i);let t=`mat3( ${Kl.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case wo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+d0(i.getShaderSource(t),o)}else return s}function m0(i,t){let e=p0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function g0(i,t){let e;switch(t){case kc:e="Linear";break;case Vu:e="Reinhard";break;case Gu:e="Cineon";break;case Hc:e="ACESFilmic";break;case Xu:e="AgX";break;case qu:e="Neutral";break;case Wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pr=new N;function x0(){xe.getLuminanceCoefficients(Pr);let i=Pr.x.toFixed(4),t=Pr.y.toFixed(4),e=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function v0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Os(i){return i!==""}function Ql(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(M0,S0)}var b0=new Map;function S0(i,t){let e=fe[t];if(e===void 0){let n=b0.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hc(e)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(E0,w0)}function w0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function T0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===So?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function A0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case Eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function C0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yh:t="ENVMAP_BLENDING_MULTIPLY";break;case ku:t="ENVMAP_BLENDING_MIX";break;case Hu:t="ENVMAP_BLENDING_ADD";break}return t}function I0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function P0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=T0(e),l=A0(e),h=R0(e),f=C0(e),u=I0(e),p=_0(e),m=v0(r),_=s.createProgram(),g,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Os).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Os).join(`
`),d.length>0&&(d+=`
`)):(g=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),d=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?fe.tonemapping_pars_fragment:"",e.toneMapping!==ai?g0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,m0("linearToOutputTexel",e.outputColorSpace),x0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),o=hc(o),o=Ql(o,e),o=th(o,e),a=hc(a),a=Ql(a,e),a=th(a,e),o=eh(o),a=eh(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=E+g+o,x=E+d+a,D=$l(s,s.VERTEX_SHADER,y),A=$l(s,s.FRAGMENT_SHADER,x);s.attachShader(_,D),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(_).trim(),V=s.getShaderInfoLog(D).trim(),q=s.getShaderInfoLog(A).trim(),lt=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,A);else{let xt=jl(s,D,"vertex"),rt=jl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+xt+`
`+rt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||q==="")&&(Y=!1);Y&&(I.diagnostics={runnable:lt,programLog:X,vertexShader:{log:V,prefix:g},fragmentShader:{log:q,prefix:d}})}s.deleteShader(D),s.deleteShader(A),L=new is(s,_),b=y0(s,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,u0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=A,this}var L0=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fc(t),e.set(t,n)),n}},fc=class{constructor(t){this.id=L0++,this.code=t,this.usedTimes=0}};function D0(i,t,e,n,s,r,o){let a=new Ws,c=new uc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,v,I,X,V){let q=X.fog,lt=V.geometry,Y=b.isMeshStandardMaterial?X.environment:null,xt=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),rt=xt&&xt.mapping===Eo?xt.image.height:null,vt=m[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let yt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ct=yt!==void 0?yt.length:0,Et=0;lt.morphAttributes.position!==void 0&&(Et=1),lt.morphAttributes.normal!==void 0&&(Et=2),lt.morphAttributes.color!==void 0&&(Et=3);let Ct,K,ht,Mt;if(vt){let ue=Cn[vt];Ct=ue.vertexShader,K=ue.fragmentShader}else Ct=b.vertexShader,K=b.fragmentShader,c.update(b),ht=c.getVertexShaderID(b),Mt=c.getFragmentShaderID(b);let gt=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),zt=V.isInstancedMesh===!0,J=V.isBatchedMesh===!0,ut=!!b.map,C=!!b.matcap,W=!!xt,S=!!b.aoMap,st=!!b.lightMap,H=!!b.bumpMap,O=!!b.normalMap,z=!!b.displacementMap,tt=!!b.emissiveMap,Z=!!b.metalnessMap,w=!!b.roughnessMap,M=b.anisotropy>0,P=b.clearcoat>0,B=b.dispersion>0,G=b.iridescence>0,Q=b.sheen>0,Dt=b.transmission>0,It=M&&!!b.anisotropyMap,Ot=P&&!!b.clearcoatMap,te=P&&!!b.clearcoatNormalMap,St=P&&!!b.clearcoatRoughnessMap,Wt=G&&!!b.iridescenceMap,jt=G&&!!b.iridescenceThicknessMap,pt=Q&&!!b.sheenColorMap,mt=Q&&!!b.sheenRoughnessMap,Bt=!!b.specularMap,Rt=!!b.specularColorMap,qt=!!b.specularIntensityMap,k=Dt&&!!b.transmissionMap,Pt=Dt&&!!b.thicknessMap,F=!!b.gradientMap,it=!!b.alphaMap,_t=b.alphaTest>0,bt=!!b.alphaHash,Yt=!!b.extensions,se=ai;b.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(se=i.toneMapping);let ce={shaderID:vt,shaderType:b.type,shaderName:b.name,vertexShader:Ct,fragmentShader:K,defines:b.defines,customVertexShaderID:ht,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:J,batchingColor:J&&V._colorsTexture!==null,instancing:zt,instancingColor:zt&&V.instanceColor!==null,instancingMorph:zt&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:gs,alphaToCoverage:!!b.alphaToCoverage,map:ut,matcap:C,envMap:W,envMapMode:W&&xt.mapping,envMapCubeUVHeight:rt,aoMap:S,lightMap:st,bumpMap:H,normalMap:O,displacementMap:u&&z,emissiveMap:tt,normalMapObjectSpace:O&&b.normalMapType===$u,normalMapTangentSpace:O&&b.normalMapType===Ph,metalnessMap:Z,roughnessMap:w,anisotropy:M,anisotropyMap:It,clearcoat:P,clearcoatMap:Ot,clearcoatNormalMap:te,clearcoatRoughnessMap:St,dispersion:B,iridescence:G,iridescenceMap:Wt,iridescenceThicknessMap:jt,sheen:Q,sheenColorMap:pt,sheenRoughnessMap:mt,specularMap:Bt,specularColorMap:Rt,specularIntensityMap:qt,transmission:Dt,transmissionMap:k,thicknessMap:Pt,gradientMap:F,opaque:b.transparent===!1&&b.blending===ts&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:_t,alphaHash:bt,combine:b.combine,mapUv:ut&&_(b.map.channel),aoMapUv:S&&_(b.aoMap.channel),lightMapUv:st&&_(b.lightMap.channel),bumpMapUv:H&&_(b.bumpMap.channel),normalMapUv:O&&_(b.normalMap.channel),displacementMapUv:z&&_(b.displacementMap.channel),emissiveMapUv:tt&&_(b.emissiveMap.channel),metalnessMapUv:Z&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:It&&_(b.anisotropyMap.channel),clearcoatMapUv:Ot&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(b.sheenRoughnessMap.channel),specularMapUv:Bt&&_(b.specularMap.channel),specularColorMapUv:Rt&&_(b.specularColorMap.channel),specularIntensityMapUv:qt&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:Pt&&_(b.thicknessMap.channel),alphaMapUv:it&&_(b.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(O||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!lt.attributes.uv&&(ut||it),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ft,skinning:V.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Et,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:ut&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===Ee,decodeVideoTextureEmissive:tt&&b.emissiveMap.isVideoTexture===!0&&xe.getTransfer(b.emissiveMap.colorSpace)===Ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function d(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)v.push(I),v.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(E(v,b),y(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function E(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function y(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let v=m[b.type],I;if(v){let X=Cn[v];I=Sf.clone(X.uniforms)}else I=b.uniforms;return I}function D(b,v){let I;for(let X=0,V=h.length;X<V;X++){let q=h[X];if(q.cacheKey===v){I=q,++I.usedTimes;break}}return I===void 0&&(I=new P0(i,v,b,r),h.push(I)),I}function A(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function U0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function N0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,p,m,_,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=_,d.group=g),t++,d}function a(f,u,p,m,_,g){let d=o(f,u,p,m,_,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,u,p,m,_,g){let d=o(f,u,p,m,_,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||N0),n.length>1&&n.sort(u||ih),s.length>1&&s.sort(u||ih)}function h(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function F0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new sh,i.set(n,[o])):s>=r.length?(o=new sh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function O0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ee};break;case"SpotLight":e={position:new N,direction:new N,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function B0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z0=0;function k0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H0(i){let t=new O0,e=B0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Ae,o=new Ae;function a(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,m=0,_=0,g=0,d=0,E=0,y=0,x=0,D=0,A=0,R=0;l.sort(k0);for(let b=0,v=l.length;b<v;b++){let I=l[b],X=I.color,V=I.intensity,q=I.distance,lt=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=X.r*V,f+=X.g*V,u+=X.b*V;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],V);R++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let xt=I.shadow,rt=e.get(I);rt.shadowIntensity=xt.intensity,rt.shadowBias=xt.bias,rt.shadowNormalBias=xt.normalBias,rt.shadowRadius=xt.radius,rt.shadowMapSize=xt.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=lt,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=Y,p++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(X).multiplyScalar(V),Y.distance=q,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[_]=Y;let xt=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,xt.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=xt.matrix,I.castShadow){let rt=e.get(I);rt.shadowIntensity=xt.intensity,rt.shadowBias=xt.bias,rt.shadowNormalBias=xt.normalBias,rt.shadowRadius=xt.radius,rt.shadowMapSize=xt.mapSize,n.spotShadow[_]=rt,n.spotShadowMap[_]=lt,x++}_++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(X).multiplyScalar(V),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=Y,g++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let xt=I.shadow,rt=e.get(I);rt.shadowIntensity=xt.intensity,rt.shadowBias=xt.bias,rt.shadowNormalBias=xt.normalBias,rt.shadowRadius=xt.radius,rt.shadowMapSize=xt.mapSize,rt.shadowCameraNear=xt.camera.near,rt.shadowCameraFar=xt.camera.far,n.pointShadow[m]=rt,n.pointShadowMap[m]=lt,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=Y,m++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(V),Y.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[d]=Y,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==p||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==d||L.numDirectionalShadows!==E||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==D||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=p,L.pointLength=m,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=d,L.numDirectionalShadows=E,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=D,L.numLightProbes=R,n.version=z0++)}function c(l,h){let f=0,u=0,p=0,m=0,_=0,g=h.matrixWorldInverse;for(let d=0,E=l.length;d<E;d++){let y=l[d];if(y.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function rh(i){let t=new H0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function V0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rh(i),t.set(s,[a])):r>=o.length?(a=new rh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dc=class extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pc=class extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},G0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W0=`uniform sampler2D shadow_pass;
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
}`;function X0(i,t,e){let n=new Xs,s=new Lt,r=new Lt,o=new Te,a=new dc({depthPacking:Ju}),c=new pc,l={},h=e.maxTextureSize,f={[ci]:tn,[tn]:ci,[mn]:mn},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:G0,fragmentShader:W0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new De;m.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let d=this.type;this.render=function(A,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),X=i.state;X.setBlending(oi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let V=d!==Gn&&this.type===Gn,q=d===Gn&&this.type!==Gn;for(let lt=0,Y=A.length;lt<Y;lt++){let xt=A[lt],rt=xt.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let vt=rt.getFrameExtents();if(s.multiply(vt),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,rt.mapSize.y=r.y)),rt.map===null||V===!0||q===!0){let ct=this.type!==Gn?{minFilter:un,magFilter:un}:{};rt.map!==null&&rt.map.dispose(),rt.map=new Zn(s.x,s.y,ct),rt.map.texture.name=xt.name+".shadowMap",rt.camera.updateProjectionMatrix()}i.setRenderTarget(rt.map),i.clear();let yt=rt.getViewportCount();for(let ct=0;ct<yt;ct++){let Et=rt.getViewport(ct);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),X.viewport(o),rt.updateMatrices(xt,ct),n=rt.getFrustum(),x(R,L,rt.camera,xt,this.type)}rt.isPointLightShadow!==!0&&this.type===Gn&&E(rt,L),rt.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(b,v,I)};function E(A,R){let L=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Zn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,p,_,null)}function y(A,R,L,b){let v=null,I=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)v=I;else if(v=L.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let X=v.uuid,V=R.uuid,q=l[X];q===void 0&&(q={},l[X]=q);let lt=q[V];lt===void 0&&(lt=v.clone(),q[V]=lt,R.addEventListener("dispose",D)),v=lt}if(v.visible=R.visible,v.wireframe=R.wireframe,b===Gn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:f[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let X=i.properties.get(v);X.light=L}return v}function x(A,R,L,b,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let V=t.update(A),q=A.material;if(Array.isArray(q)){let lt=V.groups;for(let Y=0,xt=lt.length;Y<xt;Y++){let rt=lt[Y],vt=q[rt.materialIndex];if(vt&&vt.visible){let yt=y(A,vt,b,v);A.onBeforeShadow(i,A,R,L,V,yt,rt),i.renderBufferDirect(L,null,V,yt,A,rt),A.onAfterShadow(i,A,R,L,V,yt,rt)}}}else if(q.visible){let lt=y(A,q,b,v);A.onBeforeShadow(i,A,R,L,V,lt,null),i.renderBufferDirect(L,null,V,lt,A,null),A.onAfterShadow(i,A,R,L,V,lt,null)}}let X=A.children;for(let V=0,q=X.length;V<q;V++)x(X[V],R,L,b,v)}function D(A){A.target.removeEventListener("dispose",D);for(let L in l){let b=l[L],v=A.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var q0={[xa]:_a,[va]:ba,[ya]:Sa,[ss]:Ma,[_a]:xa,[ba]:va,[Sa]:ya,[Ma]:ss};function Y0(i,t){function e(){let k=!1,Pt=new Te,F=null,it=new Te(0,0,0,0);return{setMask:function(_t){F!==_t&&!k&&(i.colorMask(_t,_t,_t,_t),F=_t)},setLocked:function(_t){k=_t},setClear:function(_t,bt,Yt,se,ce){ce===!0&&(_t*=se,bt*=se,Yt*=se),Pt.set(_t,bt,Yt,se),it.equals(Pt)===!1&&(i.clearColor(_t,bt,Yt,se),it.copy(Pt))},reset:function(){k=!1,F=null,it.set(-1,0,0,0)}}}function n(){let k=!1,Pt=!1,F=null,it=null,_t=null;return{setReversed:function(bt){if(Pt!==bt){let Yt=t.get("EXT_clip_control");Pt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let se=_t;_t=null,this.setClear(se)}Pt=bt},getReversed:function(){return Pt},setTest:function(bt){bt?gt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(bt){F!==bt&&!k&&(i.depthMask(bt),F=bt)},setFunc:function(bt){if(Pt&&(bt=q0[bt]),it!==bt){switch(bt){case xa:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case ya:i.depthFunc(i.EQUAL);break;case Ma:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=bt}},setLocked:function(bt){k=bt},setClear:function(bt){_t!==bt&&(Pt&&(bt=1-bt),i.clearDepth(bt),_t=bt)},reset:function(){k=!1,F=null,it=null,_t=null,Pt=!1}}}function s(){let k=!1,Pt=null,F=null,it=null,_t=null,bt=null,Yt=null,se=null,ce=null;return{setTest:function(ue){k||(ue?gt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(ue){Pt!==ue&&!k&&(i.stencilMask(ue),Pt=ue)},setFunc:function(ue,ye,Fe){(F!==ue||it!==ye||_t!==Fe)&&(i.stencilFunc(ue,ye,Fe),F=ue,it=ye,_t=Fe)},setOp:function(ue,ye,Fe){(bt!==ue||Yt!==ye||se!==Fe)&&(i.stencilOp(ue,ye,Fe),bt=ue,Yt=ye,se=Fe)},setLocked:function(ue){k=ue},setClear:function(ue){ce!==ue&&(i.clearStencil(ue),ce=ue)},reset:function(){k=!1,Pt=null,F=null,it=null,_t=null,bt=null,Yt=null,se=null,ce=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],m=null,_=!1,g=null,d=null,E=null,y=null,x=null,D=null,A=null,R=new ee(0,0,0),L=0,b=!1,v=null,I=null,X=null,V=null,q=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,xt=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Y=xt>=1):rt.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Y=xt>=2);let vt=null,yt={},ct=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Ct=new Te().fromArray(ct),K=new Te().fromArray(Et);function ht(k,Pt,F,it){let _t=new Uint8Array(4),bt=i.createTexture();i.bindTexture(k,bt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<F;Yt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(Pt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return bt}let Mt={};Mt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(ss),H(!1),O(cl),gt(i.CULL_FACE),S(oi);function gt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ft(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function zt(k,Pt){return f[k]!==Pt?(i.bindFramebuffer(k,Pt),f[k]=Pt,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Pt),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function J(k,Pt){let F=p,it=!1;if(k){F=u.get(Pt),F===void 0&&(F=[],u.set(Pt,F));let _t=k.textures;if(F.length!==_t.length||F[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Yt=_t.length;bt<Yt;bt++)F[bt]=i.COLOR_ATTACHMENT0+bt;F.length=_t.length,it=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,it=!0);it&&i.drawBuffers(F)}function ut(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let C={[Si]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[Eu]:i.FUNC_REVERSE_SUBTRACT};C[wu]=i.MIN,C[Tu]=i.MAX;let W={[Au]:i.ZERO,[Ru]:i.ONE,[Cu]:i.SRC_COLOR,[ma]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Du]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[ga]:i.ONE_MINUS_SRC_ALPHA,[Uu]:i.ONE_MINUS_DST_COLOR,[Lu]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function S(k,Pt,F,it,_t,bt,Yt,se,ce,ue){if(k===oi){_===!0&&(Ft(i.BLEND),_=!1);return}if(_===!1&&(gt(i.BLEND),_=!0),k!==bu){if(k!==g||ue!==b){if((d!==Si||x!==Si)&&(i.blendEquation(i.FUNC_ADD),d=Si,x=Si),ue)switch(k){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,y=null,D=null,A=null,R.set(0,0,0),L=0,g=k,b=ue}return}_t=_t||Pt,bt=bt||F,Yt=Yt||it,(Pt!==d||_t!==x)&&(i.blendEquationSeparate(C[Pt],C[_t]),d=Pt,x=_t),(F!==E||it!==y||bt!==D||Yt!==A)&&(i.blendFuncSeparate(W[F],W[it],W[bt],W[Yt]),E=F,y=it,D=bt,A=Yt),(se.equals(R)===!1||ce!==L)&&(i.blendColor(se.r,se.g,se.b,ce),R.copy(se),L=ce),g=k,b=!1}function st(k,Pt){k.side===mn?Ft(i.CULL_FACE):gt(i.CULL_FACE);let F=k.side===tn;Pt&&(F=!F),H(F),k.blending===ts&&k.transparent===!1?S(oi):S(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let it=k.stencilWrite;a.setTest(it),it&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),tt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function O(k){k!==yu?(gt(i.CULL_FACE),k!==I&&(k===cl?i.cullFace(i.BACK):k===Mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),I=k}function z(k){k!==X&&(Y&&i.lineWidth(k),X=k)}function tt(k,Pt,F){k?(gt(i.POLYGON_OFFSET_FILL),(V!==Pt||q!==F)&&(i.polygonOffset(Pt,F),V=Pt,q=F)):Ft(i.POLYGON_OFFSET_FILL)}function Z(k){k?gt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function w(k){k===void 0&&(k=i.TEXTURE0+lt-1),vt!==k&&(i.activeTexture(k),vt=k)}function M(k,Pt,F){F===void 0&&(vt===null?F=i.TEXTURE0+lt-1:F=vt);let it=yt[F];it===void 0&&(it={type:void 0,texture:void 0},yt[F]=it),(it.type!==k||it.texture!==Pt)&&(vt!==F&&(i.activeTexture(F),vt=F),i.bindTexture(k,Pt||Mt[k]),it.type=k,it.texture=Pt)}function P(){let k=yt[vt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Wt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(k){Ct.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ct.copy(k))}function mt(k){K.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function Bt(k,Pt){let F=l.get(Pt);F===void 0&&(F=new WeakMap,l.set(Pt,F));let it=F.get(k);it===void 0&&(it=i.getUniformBlockIndex(Pt,k.name),F.set(k,it))}function Rt(k,Pt){let it=l.get(Pt).get(k);c.get(Pt)!==it&&(i.uniformBlockBinding(Pt,it,k.__bindingPointIndex),c.set(Pt,it))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},vt=null,yt={},f={},u=new WeakMap,p=[],m=null,_=!1,g=null,d=null,E=null,y=null,x=null,D=null,A=null,R=new ee(0,0,0),L=0,b=!1,v=null,I=null,X=null,V=null,q=null,Ct.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Ft,bindFramebuffer:zt,drawBuffers:J,useProgram:ut,setBlending:S,setMaterial:st,setFlipSided:H,setCullFace:O,setLineWidth:z,setPolygonOffset:tt,setScissorTest:Z,activeTexture:w,bindTexture:M,unbindTexture:P,compressedTexImage2D:B,compressedTexImage3D:G,texImage2D:Wt,texImage3D:jt,updateUBOMapping:Bt,uniformBlockBinding:Rt,texStorage2D:te,texStorage3D:St,texSubImage2D:Q,texSubImage3D:Dt,compressedTexSubImage2D:It,compressedTexSubImage3D:Ot,scissor:pt,viewport:mt,reset:qt}}function oh(i,t,e,n){let s=Z0(n);switch(e){case wh:return i*t;case Ah:return i*t;case Rh:return i*t*2;case Xc:return i*t/s.components*s.byteLength;case qc:return i*t/s.components*s.byteLength;case Ch:return i*t*2/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case Th:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Zc:return i*t*4/s.components*s.byteLength;case kr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Ia:return Math.max(i,16)*Math.max(t,8)/4;case Aa:case Ca:return Math.max(i,8)*Math.max(t,8)/2;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wr:case Za:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ih:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ka:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z0(i){switch(i){case Yn:case bh:return{byteLength:1,components:1};case Gs:case Sh:case sr:return{byteLength:2,components:1};case Gc:case Wc:return{byteLength:2,components:4};case Ai:case Vc:case Ln:return{byteLength:4,components:1};case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function J0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,M){return p?new OffscreenCanvas(w,M):Yr("canvas")}function _(w,M,P){let B=1,G=Z(w);if((G.width>P||G.height>P)&&(B=P/Math.max(G.width,G.height)),B<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let Q=Math.floor(B*G.width),Dt=Math.floor(B*G.height);f===void 0&&(f=m(Q,Dt));let It=M?m(Q,Dt):f;return It.width=Q,It.height=Dt,It.getContext("2d").drawImage(w,0,0,Q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+Q+"x"+Dt+")."),It}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),w;return w}function g(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,M,P,B,G=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=M;if(M===i.RED&&(P===i.FLOAT&&(Q=i.R32F),P===i.HALF_FLOAT&&(Q=i.R16F),P===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.R8UI),P===i.UNSIGNED_SHORT&&(Q=i.R16UI),P===i.UNSIGNED_INT&&(Q=i.R32UI),P===i.BYTE&&(Q=i.R8I),P===i.SHORT&&(Q=i.R16I),P===i.INT&&(Q=i.R32I)),M===i.RG&&(P===i.FLOAT&&(Q=i.RG32F),P===i.HALF_FLOAT&&(Q=i.RG16F),P===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.RG8UI),P===i.UNSIGNED_SHORT&&(Q=i.RG16UI),P===i.UNSIGNED_INT&&(Q=i.RG32UI),P===i.BYTE&&(Q=i.RG8I),P===i.SHORT&&(Q=i.RG16I),P===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),P===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),P===i.UNSIGNED_INT&&(Q=i.RGB32UI),P===i.BYTE&&(Q=i.RGB8I),P===i.SHORT&&(Q=i.RGB16I),P===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),P===i.UNSIGNED_INT&&(Q=i.RGBA32UI),P===i.BYTE&&(Q=i.RGBA8I),P===i.SHORT&&(Q=i.RGBA16I),P===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&P===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),M===i.RGBA){let Dt=G?wo:xe.getTransfer(B);P===i.FLOAT&&(Q=i.RGBA32F),P===i.HALF_FLOAT&&(Q=i.RGBA16F),P===i.UNSIGNED_BYTE&&(Q=Dt===Ee?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(w,M){let P;return w?M===null||M===Ai||M===as?P=i.DEPTH24_STENCIL8:M===Ln?P=i.DEPTH32F_STENCIL8:M===Gs&&(P=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===as?P=i.DEPTH_COMPONENT24:M===Ln?P=i.DEPTH_COMPONENT32F:M===Gs&&(P=i.DEPTH_COMPONENT16),P}function D(w,M){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==un&&w.minFilter!==Pn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function A(w){let M=w.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&h.delete(M)}function R(w){let M=w.target;M.removeEventListener("dispose",R),v(M)}function L(w){let M=n.get(w);if(M.__webglInit===void 0)return;let P=w.source,B=u.get(P);if(B){let G=B[M.__cacheKey];G.usedTimes--,G.usedTimes===0&&b(w),Object.keys(B).length===0&&u.delete(P)}n.remove(w)}function b(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let P=w.source,B=u.get(P);delete B[M.__cacheKey],o.memory.textures--}function v(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(M.__webglFramebuffer[B]))for(let G=0;G<M.__webglFramebuffer[B].length;G++)i.deleteFramebuffer(M.__webglFramebuffer[B][G]);else i.deleteFramebuffer(M.__webglFramebuffer[B]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[B])}else{if(Array.isArray(M.__webglFramebuffer))for(let B=0;B<M.__webglFramebuffer.length;B++)i.deleteFramebuffer(M.__webglFramebuffer[B]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let B=0;B<M.__webglColorRenderbuffer.length;B++)M.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[B]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let P=w.textures;for(let B=0,G=P.length;B<G;B++){let Q=n.get(P[B]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(P[B])}n.remove(w)}let I=0;function X(){I=0}function V(){let w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function q(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function lt(w,M){let P=n.get(w);if(w.isVideoTexture&&z(w),w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){let B=w.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(P,w,M);return}}e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+M)}function Y(w,M){let P=n.get(w);if(w.version>0&&P.__version!==w.version){K(P,w,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+M)}function xt(w,M){let P=n.get(w);if(w.version>0&&P.__version!==w.version){K(P,w,M);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+M)}function rt(w,M){let P=n.get(w);if(w.version>0&&P.__version!==w.version){ht(P,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+M)}let vt={[Vs]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},yt={[un]:i.NEAREST,[Yu]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},ct={[Ku]:i.NEVER,[sf]:i.ALWAYS,[ju]:i.LESS,[Lh]:i.LEQUAL,[Qu]:i.EQUAL,[nf]:i.GEQUAL,[tf]:i.GREATER,[ef]:i.NOTEQUAL};function Et(w,M){if(M.type===Ln&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Pn||M.magFilter===Do||M.magFilter===ur||M.magFilter===Ti||M.minFilter===Pn||M.minFilter===Do||M.minFilter===ur||M.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,vt[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,vt[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,vt[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,yt[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,yt[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===un||M.minFilter!==ur&&M.minFilter!==Ti||M.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ct(w,M){let P=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));let B=M.source,G=u.get(B);G===void 0&&(G={},u.set(B,G));let Q=q(M);if(Q!==w.__cacheKey){G[Q]===void 0&&(G[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),G[Q].usedTimes++;let Dt=G[w.__cacheKey];Dt!==void 0&&(G[w.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(M)),w.__cacheKey=Q,w.__webglTexture=G[Q].texture}return P}function K(w,M,P){let B=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(B=i.TEXTURE_3D);let G=Ct(w,M),Q=M.source;e.bindTexture(B,w.__webglTexture,i.TEXTURE0+P);let Dt=n.get(Q);if(Q.version!==Dt.__version||G===!0){e.activeTexture(i.TEXTURE0+P);let It=xe.getPrimaries(xe.workingColorSpace),Ot=M.colorSpace===si?null:xe.getPrimaries(M.colorSpace),te=M.colorSpace===si||It===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let St=_(M.image,!1,s.maxTextureSize);St=tt(M,St);let Wt=r.convert(M.format,M.colorSpace),jt=r.convert(M.type),pt=y(M.internalFormat,Wt,jt,M.colorSpace,M.isVideoTexture);Et(B,M);let mt,Bt=M.mipmaps,Rt=M.isVideoTexture!==!0,qt=Dt.__version===void 0||G===!0,k=Q.dataReady,Pt=D(M,St);if(M.isDepthTexture)pt=x(M.format===cs,M.type),qt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,pt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,pt,St.width,St.height,0,Wt,jt,null));else if(M.isDataTexture)if(Bt.length>0){Rt&&qt&&e.texStorage2D(i.TEXTURE_2D,Pt,pt,Bt[0].width,Bt[0].height);for(let F=0,it=Bt.length;F<it;F++)mt=Bt[F],Rt?k&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,mt.width,mt.height,Wt,jt,mt.data):e.texImage2D(i.TEXTURE_2D,F,pt,mt.width,mt.height,0,Wt,jt,mt.data);M.generateMipmaps=!1}else Rt?(qt&&e.texStorage2D(i.TEXTURE_2D,Pt,pt,St.width,St.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Wt,jt,St.data)):e.texImage2D(i.TEXTURE_2D,0,pt,St.width,St.height,0,Wt,jt,St.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Rt&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,pt,Bt[0].width,Bt[0].height,St.depth);for(let F=0,it=Bt.length;F<it;F++)if(mt=Bt[F],M.format!==wn)if(Wt!==null)if(Rt){if(k)if(M.layerUpdates.size>0){let _t=oh(mt.width,mt.height,M.format,M.type);for(let bt of M.layerUpdates){let Yt=mt.data.subarray(bt*_t/mt.data.BYTES_PER_ELEMENT,(bt+1)*_t/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,bt,mt.width,mt.height,1,Wt,Yt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,mt.width,mt.height,St.depth,Wt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,F,pt,mt.width,mt.height,St.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,mt.width,mt.height,St.depth,Wt,jt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,F,pt,mt.width,mt.height,St.depth,0,Wt,jt,mt.data)}else{Rt&&qt&&e.texStorage2D(i.TEXTURE_2D,Pt,pt,Bt[0].width,Bt[0].height);for(let F=0,it=Bt.length;F<it;F++)mt=Bt[F],M.format!==wn?Wt!==null?Rt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,F,0,0,mt.width,mt.height,Wt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,F,pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?k&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,mt.width,mt.height,Wt,jt,mt.data):e.texImage2D(i.TEXTURE_2D,F,pt,mt.width,mt.height,0,Wt,jt,mt.data)}else if(M.isDataArrayTexture)if(Rt){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,pt,St.width,St.height,St.depth),k)if(M.layerUpdates.size>0){let F=oh(St.width,St.height,M.format,M.type);for(let it of M.layerUpdates){let _t=St.data.subarray(it*F/St.data.BYTES_PER_ELEMENT,(it+1)*F/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,St.width,St.height,1,Wt,jt,_t)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Wt,jt,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,St.width,St.height,St.depth,0,Wt,jt,St.data);else if(M.isData3DTexture)Rt?(qt&&e.texStorage3D(i.TEXTURE_3D,Pt,pt,St.width,St.height,St.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Wt,jt,St.data)):e.texImage3D(i.TEXTURE_3D,0,pt,St.width,St.height,St.depth,0,Wt,jt,St.data);else if(M.isFramebufferTexture){if(qt)if(Rt)e.texStorage2D(i.TEXTURE_2D,Pt,pt,St.width,St.height);else{let F=St.width,it=St.height;for(let _t=0;_t<Pt;_t++)e.texImage2D(i.TEXTURE_2D,_t,pt,F,it,0,Wt,jt,null),F>>=1,it>>=1}}else if(Bt.length>0){if(Rt&&qt){let F=Z(Bt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,pt,F.width,F.height)}for(let F=0,it=Bt.length;F<it;F++)mt=Bt[F],Rt?k&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,Wt,jt,mt):e.texImage2D(i.TEXTURE_2D,F,pt,Wt,jt,mt);M.generateMipmaps=!1}else if(Rt){if(qt){let F=Z(St);e.texStorage2D(i.TEXTURE_2D,Pt,pt,F.width,F.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt,jt,St)}else e.texImage2D(i.TEXTURE_2D,0,pt,Wt,jt,St);g(M)&&d(B),Dt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ht(w,M,P){if(M.image.length!==6)return;let B=Ct(w,M),G=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+P);let Q=n.get(G);if(G.version!==Q.__version||B===!0){e.activeTexture(i.TEXTURE0+P);let Dt=xe.getPrimaries(xe.workingColorSpace),It=M.colorSpace===si?null:xe.getPrimaries(M.colorSpace),Ot=M.colorSpace===si||Dt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let te=M.isCompressedTexture||M.image[0].isCompressedTexture,St=M.image[0]&&M.image[0].isDataTexture,Wt=[];for(let it=0;it<6;it++)!te&&!St?Wt[it]=_(M.image[it],!0,s.maxCubemapSize):Wt[it]=St?M.image[it].image:M.image[it],Wt[it]=tt(M,Wt[it]);let jt=Wt[0],pt=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),Bt=y(M.internalFormat,pt,mt,M.colorSpace),Rt=M.isVideoTexture!==!0,qt=Q.__version===void 0||B===!0,k=G.dataReady,Pt=D(M,jt);Et(i.TEXTURE_CUBE_MAP,M);let F;if(te){Rt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Bt,jt.width,jt.height);for(let it=0;it<6;it++){F=Wt[it].mipmaps;for(let _t=0;_t<F.length;_t++){let bt=F[_t];M.format!==wn?pt!==null?Rt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,bt.width,bt.height,pt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Bt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,bt.width,bt.height,pt,mt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Bt,bt.width,bt.height,0,pt,mt,bt.data)}}}else{if(F=M.mipmaps,Rt&&qt){F.length>0&&Pt++;let it=Z(Wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Bt,it.width,it.height)}for(let it=0;it<6;it++)if(St){Rt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Wt[it].width,Wt[it].height,pt,mt,Wt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Bt,Wt[it].width,Wt[it].height,0,pt,mt,Wt[it].data);for(let _t=0;_t<F.length;_t++){let Yt=F[_t].image[it].image;Rt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,Yt.width,Yt.height,pt,mt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Bt,Yt.width,Yt.height,0,pt,mt,Yt.data)}}else{Rt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,pt,mt,Wt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Bt,pt,mt,Wt[it]);for(let _t=0;_t<F.length;_t++){let bt=F[_t];Rt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,pt,mt,bt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Bt,pt,mt,bt.image[it])}}}g(M)&&d(i.TEXTURE_CUBE_MAP),Q.__version=G.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Mt(w,M,P,B,G,Q){let Dt=r.convert(P.format,P.colorSpace),It=r.convert(P.type),Ot=y(P.internalFormat,Dt,It,P.colorSpace),te=n.get(M),St=n.get(P);if(St.__renderTarget=M,!te.__hasExternalTextures){let Wt=Math.max(1,M.width>>Q),jt=Math.max(1,M.height>>Q);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?e.texImage3D(G,Q,Ot,Wt,jt,M.depth,0,Dt,It,null):e.texImage2D(G,Q,Ot,Wt,jt,0,Dt,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),O(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,G,St.__webglTexture,0,H(M)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,G,St.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(w,M,P){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let B=M.depthTexture,G=B&&B.isDepthTexture?B.type:null,Q=x(M.stencilBuffer,G),Dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=H(M);O(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Q,M.width,M.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,w)}else{let B=M.textures;for(let G=0;G<B.length;G++){let Q=B[G],Dt=r.convert(Q.format,Q.colorSpace),It=r.convert(Q.type),Ot=y(Q.internalFormat,Dt,It,Q.colorSpace),te=H(M);P&&O(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Ot,M.width,M.height):O(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(M.depthTexture);B.__renderTarget=M,(!B.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),lt(M.depthTexture,0);let G=B.__webglTexture,Q=H(M);if(M.depthTexture.format===es)O(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0);else if(M.depthTexture.format===cs)O(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function zt(w){let M=n.get(w),P=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let B=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),B){let G=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,B.removeEventListener("dispose",G)};B.addEventListener("dispose",G),M.__depthDisposeCallback=G}M.__boundDepthTexture=B}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");Ft(M.__webglFramebuffer,w)}else if(P){M.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[B]),M.__webglDepthbuffer[B]===void 0)M.__webglDepthbuffer[B]=i.createRenderbuffer(),gt(M.__webglDepthbuffer[B],w,!1);else{let G=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),gt(M.__webglDepthbuffer,w,!1);else{let B=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,G)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(w,M,P){let B=n.get(w);M!==void 0&&Mt(B.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&zt(w)}function ut(w){let M=w.texture,P=n.get(w),B=n.get(M);w.addEventListener("dispose",R);let G=w.textures,Q=w.isWebGLCubeRenderTarget===!0,Dt=G.length>1;if(Dt||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=M.version,o.memory.textures++),Q){P.__webglFramebuffer=[];for(let It=0;It<6;It++)if(M.mipmaps&&M.mipmaps.length>0){P.__webglFramebuffer[It]=[];for(let Ot=0;Ot<M.mipmaps.length;Ot++)P.__webglFramebuffer[It][Ot]=i.createFramebuffer()}else P.__webglFramebuffer[It]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){P.__webglFramebuffer=[];for(let It=0;It<M.mipmaps.length;It++)P.__webglFramebuffer[It]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let It=0,Ot=G.length;It<Ot;It++){let te=n.get(G[It]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&O(w)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let It=0;It<G.length;It++){let Ot=G[It];P.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[It]);let te=r.convert(Ot.format,Ot.colorSpace),St=r.convert(Ot.type),Wt=y(Ot.internalFormat,te,St,Ot.colorSpace,w.isXRRenderTarget===!0),jt=H(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Wt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,P.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(P.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),Et(i.TEXTURE_CUBE_MAP,M);for(let It=0;It<6;It++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ot=0;Ot<M.mipmaps.length;Ot++)Mt(P.__webglFramebuffer[It][Ot],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ot);else Mt(P.__webglFramebuffer[It],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);g(M)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let It=0,Ot=G.length;It<Ot;It++){let te=G[It],St=n.get(te);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),Et(i.TEXTURE_2D,te),Mt(P.__webglFramebuffer,w,te,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,0),g(te)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(It=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,B.__webglTexture),Et(It,M),M.mipmaps&&M.mipmaps.length>0)for(let Ot=0;Ot<M.mipmaps.length;Ot++)Mt(P.__webglFramebuffer[Ot],w,M,i.COLOR_ATTACHMENT0,It,Ot);else Mt(P.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,It,0);g(M)&&d(It),e.unbindTexture()}w.depthBuffer&&zt(w)}function C(w){let M=w.textures;for(let P=0,B=M.length;P<B;P++){let G=M[P];if(g(G)){let Q=E(w),Dt=n.get(G).__webglTexture;e.bindTexture(Q,Dt),d(Q),e.unbindTexture()}}}let W=[],S=[];function st(w){if(w.samples>0){if(O(w)===!1){let M=w.textures,P=w.width,B=w.height,G=i.COLOR_BUFFER_BIT,Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(w),It=M.length>1;if(It)for(let Ot=0;Ot<M.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ot=0;Ot<M.length;Ot++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ot]);let te=n.get(M[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,P,B,0,0,P,B,G,i.NEAREST),c===!0&&(W.length=0,S.length=0,W.push(i.COLOR_ATTACHMENT0+Ot),w.depthBuffer&&w.resolveDepthBuffer===!1&&(W.push(Q),S.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,S)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let Ot=0;Ot<M.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ot]);let te=n.get(M[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function H(w){return Math.min(s.maxSamples,w.samples)}function O(w){let M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function z(w){let M=o.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function tt(w,M){let P=w.colorSpace,B=w.format,G=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||P!==gs&&P!==si&&(xe.getTransfer(P)===Ee?(B!==wn||G!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),M}function Z(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=X,this.setTexture2D=lt,this.setTexture2DArray=Y,this.setTexture3D=xt,this.setTextureCube=rt,this.rebindTextures=J,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=O}function $0(i,t){function e(n,s=si){let r,o=xe.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===sr)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Th)return i.RGB;if(n===wn)return i.RGBA;if(n===Ah)return i.LUMINANCE;if(n===Rh)return i.LUMINANCE_ALPHA;if(n===es)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===Ch)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===kr||n===Hr||n===Vr||n===Gr)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ra||n===Ca||n===Ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ua)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ya)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===Za||n===Ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ih||n===$a||n===Ka||n===ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mc=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),d=this._getHandJoint(l,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},j0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q0=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:j0,fragmentShader:Q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,m=null,_=new gc,g=e.getContextAttributes(),d=null,E=null,y=[],x=[],D=new Lt,A=null,R=new Qe;R.viewport=new Te;let L=new Qe;L.viewport=new Te;let b=[R,L],v=new mc,I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ht=y[K];return ht===void 0&&(ht=new Bs,y[K]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(K){let ht=y[K];return ht===void 0&&(ht=new Bs,y[K]=ht),ht.getGripSpace()},this.getHand=function(K){let ht=y[K];return ht===void 0&&(ht=new Bs,y[K]=ht),ht.getHandSpace()};function V(K){let ht=x.indexOf(K.inputSource);if(ht===-1)return;let Mt=y[ht];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,l||o),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",lt);for(let K=0;K<y.length;K++){let ht=x[K];ht!==null&&(x[K]=null,y[K].disconnect(ht))}I=null,X=null,_.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,E=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",q),s.addEventListener("inputsourceschange",lt),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Zn(p.framebufferWidth,p.framebufferHeight,{format:wn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,Mt=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?cs:es,Mt=g.stencil?as:Ai);let Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Zn(u.textureWidth,u.textureHeight,{format:wn,type:Yn,depthTexture:new no(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function lt(K){for(let ht=0;ht<K.removed.length;ht++){let Mt=K.removed[ht],gt=x.indexOf(Mt);gt>=0&&(x[gt]=null,y[gt].disconnect(Mt))}for(let ht=0;ht<K.added.length;ht++){let Mt=K.added[ht],gt=x.indexOf(Mt);if(gt===-1){for(let zt=0;zt<y.length;zt++)if(zt>=x.length){x.push(Mt),gt=zt;break}else if(x[zt]===null){x[zt]=Mt,gt=zt;break}if(gt===-1)break}let Ft=y[gt];Ft&&Ft.connect(Mt)}}let Y=new N,xt=new N;function rt(K,ht,Mt){Y.setFromMatrixPosition(ht.matrixWorld),xt.setFromMatrixPosition(Mt.matrixWorld);let gt=Y.distanceTo(xt),Ft=ht.projectionMatrix.elements,zt=Mt.projectionMatrix.elements,J=Ft[14]/(Ft[10]-1),ut=Ft[14]/(Ft[10]+1),C=(Ft[9]+1)/Ft[5],W=(Ft[9]-1)/Ft[5],S=(Ft[8]-1)/Ft[0],st=(zt[8]+1)/zt[0],H=J*S,O=J*st,z=gt/(-S+st),tt=z*-S;if(ht.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(tt),K.translateZ(z),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ft[10]===-1)K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Z=J+z,w=ut+z,M=H-tt,P=O+(gt-tt),B=C*ut/w*Z,G=W*ut/w*Z;K.projectionMatrix.makePerspective(M,P,B,G,Z,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function vt(K,ht){ht===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ht.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ht=K.near,Mt=K.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),v.near=L.near=R.near=ht,v.far=L.far=R.far=Mt,(I!==v.near||X!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,X=v.far),R.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,v.layers.mask=R.layers.mask|L.layers.mask;let gt=K.parent,Ft=v.cameras;vt(v,gt);for(let zt=0;zt<Ft.length;zt++)vt(Ft[zt],gt);Ft.length===2?rt(v,R,L):v.projectionMatrix.copy(R.projectionMatrix),yt(K,v,gt)};function yt(K,ht,Mt){Mt===null?K.matrix.copy(ht.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ht.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ec*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ct=null;function Et(K,ht){if(h=ht.getViewerPose(l||o),m=ht,h!==null){let Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let gt=!1;Mt.length!==v.cameras.length&&(v.cameras.length=0,gt=!0);for(let zt=0;zt<Mt.length;zt++){let J=Mt[zt],ut=null;if(p!==null)ut=p.getViewport(J);else{let W=f.getViewSubImage(u,J);ut=W.viewport,zt===0&&(t.setRenderTargetTextures(E,W.colorTexture,u.ignoreDepthValues?void 0:W.depthStencilTexture),t.setRenderTarget(E))}let C=b[zt];C===void 0&&(C=new Qe,C.layers.enable(zt),C.viewport=new Te,b[zt]=C),C.matrix.fromArray(J.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(J.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(ut.x,ut.y,ut.width,ut.height),zt===0&&(v.matrix.copy(C.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),gt===!0&&v.cameras.push(C)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let zt=f.getDepthInformation(Mt[0]);zt&&zt.isValid&&zt.texture&&_.init(t,zt,s.renderState)}}for(let Mt=0;Mt<y.length;Mt++){let gt=x[Mt],Ft=y[Mt];gt!==null&&Ft!==void 0&&Ft.update(gt,ht,l||o)}ct&&ct(K,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let Ct=new Fh;Ct.setAnimationLoop(Et),this.setAnimationLoop=function(K){ct=K},this.dispose=function(){}}},Mi=new Un,tg=new Ae;function eg(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Nh(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,E,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,E,y):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===tn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===tn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=t.get(d),y=E.envMap,x=E.envMapRotation;y&&(g.envMap.value=y,Mi.copy(x),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),g.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Mi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,E,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,E){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let E=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ng(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,y){let x=y.program;n.uniformBlockBinding(E,x)}function l(E,y){let x=s[E.id];x===void 0&&(m(E),x=h(E),s[E.id]=x,E.addEventListener("dispose",g));let D=y.program;n.updateUBOMapping(E,D);let A=t.render.frame;r[E.id]!==A&&(u(E),r[E.id]=A)}function h(E){let y=f();E.__bindingPointIndex=y;let x=i.createBuffer(),D=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let y=s[E.id],x=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){let L=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,v=L.length;b<v;b++){let I=L[b];if(p(I,A,b,D)===!0){let X=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],q=0;for(let lt=0;lt<V.length;lt++){let Y=V[lt],xt=_(Y);typeof Y=="number"||typeof Y=="boolean"?(I.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,X+q,I.__data)):Y.isMatrix3?(I.__data[0]=Y.elements[0],I.__data[1]=Y.elements[1],I.__data[2]=Y.elements[2],I.__data[3]=0,I.__data[4]=Y.elements[3],I.__data[5]=Y.elements[4],I.__data[6]=Y.elements[5],I.__data[7]=0,I.__data[8]=Y.elements[6],I.__data[9]=Y.elements[7],I.__data[10]=Y.elements[8],I.__data[11]=0):(Y.toArray(I.__data,q),q+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,y,x,D){let A=E.value,R=y+"_"+x;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{let L=D[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return D[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(E){let y=E.uniforms,x=0,D=16;for(let R=0,L=y.length;R<L;R++){let b=Array.isArray(y[R])?y[R]:[y[R]];for(let v=0,I=b.length;v<I;v++){let X=b[v],V=Array.isArray(X.value)?X.value:[X.value];for(let q=0,lt=V.length;q<lt;q++){let Y=V[q],xt=_(Y),rt=x%D,vt=rt%xt.boundary,yt=rt+vt;x+=vt,yt!==0&&D-yt<xt.storage&&(x+=D-yt),X.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=xt.storage}}}let A=x%D;return A>0&&(x+=D-A),E.__size=x,E.__cache={},this}function _(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function g(E){let y=E.target;y.removeEventListener("dispose",g);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var io=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,d=null,E=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=ai,this.toneMappingExposure=1;let x=this,D=!1,A=0,R=0,L=null,b=-1,v=null,I=new Te,X=new Te,V=null,q=new ee(0),lt=0,Y=e.width,xt=e.height,rt=1,vt=null,yt=null,ct=new Te(0,0,Y,xt),Et=new Te(0,0,Y,xt),Ct=!1,K=new Xs,ht=!1,Mt=!1,gt=new Ae,Ft=new Ae,zt=new N,J=new Te,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},C=!1;function W(){return L===null?rt:1}let S=n;function st(T,$){return e.getContext(T,$)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",bt,!1),S===null){let $="webgl2";if(S=st($,T),S===null)throw st($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let H,O,z,tt,Z,w,M,P,B,G,Q,Dt,It,Ot,te,St,Wt,jt,pt,mt,Bt,Rt,qt,k;function Pt(){H=new _m(S),H.init(),Rt=new $0(S,H),O=new fm(S,H,t,Rt),z=new Y0(S,H),O.reverseDepthBuffer&&u&&z.buffers.depth.setReversed(!0),tt=new Mm(S),Z=new U0,w=new J0(S,H,z,Z,O,Rt,tt),M=new pm(x),P=new xm(x),B=new Rf(S),qt=new hm(S,B),G=new vm(S,B,tt,qt),Q=new Sm(S,G,B,tt),pt=new bm(S,O,w),St=new dm(Z),Dt=new D0(x,M,P,H,O,qt,St),It=new eg(x,Z),Ot=new F0,te=new V0(H),jt=new lm(x,M,P,z,Q,p,c),Wt=new X0(x,Q,O),k=new ng(S,tt,O,z),mt=new um(S,H,tt),Bt=new ym(S,H,tt),tt.programs=Dt.programs,x.capabilities=O,x.extensions=H,x.properties=Z,x.renderLists=Ot,x.shadowMap=Wt,x.state=z,x.info=tt}Pt();let F=new xc(x,S);this.xr=F,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let T=H.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=H.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T!==void 0&&(rt=T,this.setSize(Y,xt,!1))},this.getSize=function(T){return T.set(Y,xt)},this.setSize=function(T,$,ft=!0){if(F.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,xt=$,e.width=Math.floor(T*rt),e.height=Math.floor($*rt),ft===!0&&(e.style.width=T+"px",e.style.height=$+"px"),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(Y*rt,xt*rt).floor()},this.setDrawingBufferSize=function(T,$,ft){Y=T,xt=$,rt=ft,e.width=Math.floor(T*ft),e.height=Math.floor($*ft),this.setViewport(0,0,T,$)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ct)},this.setViewport=function(T,$,ft,dt){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,$,ft,dt),z.viewport(I.copy(ct).multiplyScalar(rt).round())},this.getScissor=function(T){return T.copy(Et)},this.setScissor=function(T,$,ft,dt){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,$,ft,dt),z.scissor(X.copy(Et).multiplyScalar(rt).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(T){z.setScissorTest(Ct=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){yt=T},this.getClearColor=function(T){return T.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(T=!0,$=!0,ft=!0){let dt=0;if(T){let j=!1;if(L!==null){let Ut=L.texture.format;j=Ut===Zc||Ut===Yc||Ut===qc}if(j){let Ut=L.texture.type,kt=Ut===Yn||Ut===Ai||Ut===Gs||Ut===as||Ut===Gc||Ut===Wc,Zt=jt.getClearColor(),Jt=jt.getClearAlpha(),ne=Zt.r,ae=Zt.g,$t=Zt.b;kt?(m[0]=ne,m[1]=ae,m[2]=$t,m[3]=Jt,S.clearBufferuiv(S.COLOR,0,m)):(_[0]=ne,_[1]=ae,_[2]=$t,_[3]=Jt,S.clearBufferiv(S.COLOR,0,_))}else dt|=S.COLOR_BUFFER_BIT}$&&(dt|=S.DEPTH_BUFFER_BIT),ft&&(dt|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Ot.dispose(),te.dispose(),Z.dispose(),M.dispose(),P.dispose(),Q.dispose(),qt.dispose(),k.dispose(),Dt.dispose(),F.dispose(),F.removeEventListener("sessionstart",nn),F.removeEventListener("sessionend",Ms),Rn.stop()};function it(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let T=tt.autoReset,$=Wt.enabled,ft=Wt.autoUpdate,dt=Wt.needsUpdate,j=Wt.type;Pt(),tt.autoReset=T,Wt.enabled=$,Wt.autoUpdate=ft,Wt.needsUpdate=dt,Wt.type=j}function bt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Yt(T){let $=T.target;$.removeEventListener("dispose",Yt),se($)}function se(T){ce(T),Z.remove(T)}function ce(T){let $=Z.get(T).programs;$!==void 0&&($.forEach(function(ft){Dt.releaseProgram(ft)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,ft,dt,j,Ut){$===null&&($=ut);let kt=j.isMesh&&j.matrixWorld.determinant()<0,Zt=lr(T,$,ft,dt,j);z.setMaterial(dt,kt);let Jt=ft.index,ne=1;if(dt.wireframe===!0){if(Jt=G.getWireframeAttribute(ft),Jt===void 0)return;ne=2}let ae=ft.drawRange,$t=ft.attributes.position,me=ae.start*ne,Se=(ae.start+ae.count)*ne;Ut!==null&&(me=Math.max(me,Ut.start*ne),Se=Math.min(Se,(Ut.start+Ut.count)*ne)),Jt!==null?(me=Math.max(me,0),Se=Math.min(Se,Jt.count)):$t!=null&&(me=Math.max(me,0),Se=Math.min(Se,$t.count));let U=Se-me;if(U<0||U===1/0)return;qt.setup(j,dt,Zt,ft,Jt);let ot,et=mt;if(Jt!==null&&(ot=B.get(Jt),et=Bt,et.setIndex(ot)),j.isMesh)dt.wireframe===!0?(z.setLineWidth(dt.wireframeLinewidth*W()),et.setMode(S.LINES)):et.setMode(S.TRIANGLES);else if(j.isLine){let nt=dt.linewidth;nt===void 0&&(nt=1),z.setLineWidth(nt*W()),j.isLineSegments?et.setMode(S.LINES):j.isLineLoop?et.setMode(S.LINE_LOOP):et.setMode(S.LINE_STRIP)}else j.isPoints?et.setMode(S.POINTS):j.isSprite&&et.setMode(S.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)et.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))et.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let nt=j._multiDrawStarts,wt=j._multiDrawCounts,At=j._multiDrawCount,Xt=Jt?B.get(Jt).bytesPerElement:1,Kt=Z.get(dt).currentProgram.getUniforms();for(let le=0;le<At;le++)Kt.setValue(S,"_gl_DrawID",le),et.render(nt[le]/Xt,wt[le])}else if(j.isInstancedMesh)et.renderInstances(me,U,j.count);else if(ft.isInstancedBufferGeometry){let nt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,wt=Math.min(ft.instanceCount,nt);et.renderInstances(me,U,wt)}else et.render(me,U)};function ue(T,$,ft){T.transparent===!0&&T.side===mn&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,pi(T,$,ft),T.side=ci,T.needsUpdate=!0,pi(T,$,ft),T.side=mn):pi(T,$,ft)}this.compile=function(T,$,ft=null){ft===null&&(ft=T),d=te.get(ft),d.init($),y.push(d),ft.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),T!==ft&&T.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();let dt=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ut=j.material;if(Ut)if(Array.isArray(Ut))for(let kt=0;kt<Ut.length;kt++){let Zt=Ut[kt];ue(Zt,ft,j),dt.add(Zt)}else ue(Ut,ft,j),dt.add(Ut)}),y.pop(),d=null,dt},this.compileAsync=function(T,$,ft=null){let dt=this.compile(T,$,ft);return new Promise(j=>{function Ut(){if(dt.forEach(function(kt){Z.get(kt).currentProgram.isReady()&&dt.delete(kt)}),dt.size===0){j(T);return}setTimeout(Ut,10)}H.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let ye=null;function Fe(T){ye&&ye(T)}function nn(){Rn.stop()}function Ms(){Rn.start()}let Rn=new Fh;Rn.setAnimationLoop(Fe),typeof self!="undefined"&&Rn.setContext(self),this.setAnimationLoop=function(T){ye=T,F.setAnimationLoop(T),T===null?Rn.stop():Rn.start()},F.addEventListener("sessionstart",nn),F.addEventListener("sessionend",Ms),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(F.cameraAutoUpdate===!0&&F.updateCamera($),$=F.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,$,L),d=te.get(T,y.length),d.init($),y.push(d),Ft.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K.setFromProjectionMatrix(Ft),Mt=this.localClippingEnabled,ht=St.init(this.clippingPlanes,Mt),g=Ot.get(T,E.length),g.init(),E.push(g),F.enabled===!0&&F.isPresenting===!0){let Ut=x.xr.getDepthSensingMesh();Ut!==null&&fi(Ut,$,-1/0,x.sortObjects)}fi(T,$,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(vt,yt),C=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,C&&jt.addToRenderList(g,T),this.info.render.frame++,ht===!0&&St.beginShadows();let ft=d.state.shadowsArray;Wt.render(ft,T,$),ht===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let dt=g.opaque,j=g.transmissive;if(d.setupLights(),$.isArrayCamera){let Ut=$.cameras;if(j.length>0)for(let kt=0,Zt=Ut.length;kt<Zt;kt++){let Jt=Ut[kt];di(dt,j,T,Jt)}C&&jt.render(T);for(let kt=0,Zt=Ut.length;kt<Zt;kt++){let Jt=Ut[kt];ar(g,T,Jt,Jt.viewport)}}else j.length>0&&di(dt,j,T,$),C&&jt.render(T),ar(g,T,$);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(x,T,$),qt.resetDefaultState(),b=-1,v=null,y.pop(),y.length>0?(d=y[y.length-1],ht===!0&&St.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function fi(T,$,ft,dt){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)ft=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){dt&&J.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ft);let kt=Q.update(T),Zt=T.material;Zt.visible&&g.push(T,kt,Zt,ft,J.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let kt=Q.update(T),Zt=T.material;if(dt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),J.copy(T.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),J.copy(kt.boundingSphere.center)),J.applyMatrix4(T.matrixWorld).applyMatrix4(Ft)),Array.isArray(Zt)){let Jt=kt.groups;for(let ne=0,ae=Jt.length;ne<ae;ne++){let $t=Jt[ne],me=Zt[$t.materialIndex];me&&me.visible&&g.push(T,kt,me,ft,J.z,$t)}}else Zt.visible&&g.push(T,kt,Zt,ft,J.z,null)}}let Ut=T.children;for(let kt=0,Zt=Ut.length;kt<Zt;kt++)fi(Ut[kt],$,ft,dt)}function ar(T,$,ft,dt){let j=T.opaque,Ut=T.transmissive,kt=T.transparent;d.setupLightsView(ft),ht===!0&&St.setGlobalState(x.clippingPlanes,ft),dt&&z.viewport(I.copy(dt)),j.length>0&&yn(j,$,ft),Ut.length>0&&yn(Ut,$,ft),kt.length>0&&yn(kt,$,ft),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function di(T,$,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[dt.id]===void 0&&(d.state.transmissionRenderTarget[dt.id]=new Zn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?sr:Yn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let Ut=d.state.transmissionRenderTarget[dt.id],kt=dt.viewport||I;Ut.setSize(kt.z,kt.w);let Zt=x.getRenderTarget();x.setRenderTarget(Ut),x.getClearColor(q),lt=x.getClearAlpha(),lt<1&&x.setClearColor(16777215,.5),x.clear(),C&&jt.render(ft);let Jt=x.toneMapping;x.toneMapping=ai;let ne=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),d.setupLightsView(dt),ht===!0&&St.setGlobalState(x.clippingPlanes,dt),yn(T,ft,dt),w.updateMultisampleRenderTarget(Ut),w.updateRenderTargetMipmap(Ut),H.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let $t=0,me=$.length;$t<me;$t++){let Se=$[$t],U=Se.object,ot=Se.geometry,et=Se.material,nt=Se.group;if(et.side===mn&&U.layers.test(dt.layers)){let wt=et.side;et.side=tn,et.needsUpdate=!0,bs(U,ft,dt,ot,et,nt),et.side=wt,et.needsUpdate=!0,ae=!0}}ae===!0&&(w.updateMultisampleRenderTarget(Ut),w.updateRenderTargetMipmap(Ut))}x.setRenderTarget(Zt),x.setClearColor(q,lt),ne!==void 0&&(dt.viewport=ne),x.toneMapping=Jt}function yn(T,$,ft){let dt=$.isScene===!0?$.overrideMaterial:null;for(let j=0,Ut=T.length;j<Ut;j++){let kt=T[j],Zt=kt.object,Jt=kt.geometry,ne=dt===null?kt.material:dt,ae=kt.group;Zt.layers.test(ft.layers)&&bs(Zt,$,ft,Jt,ne,ae)}}function bs(T,$,ft,dt,j,Ut){T.onBeforeRender(x,$,ft,dt,j,Ut),T.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(x,$,ft,dt,T,Ut),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=tn,j.needsUpdate=!0,x.renderBufferDirect(ft,$,dt,j,T,Ut),j.side=ci,j.needsUpdate=!0,x.renderBufferDirect(ft,$,dt,j,T,Ut),j.side=mn):x.renderBufferDirect(ft,$,dt,j,T,Ut),T.onAfterRender(x,$,ft,dt,j,Ut)}function pi(T,$,ft){$.isScene!==!0&&($=ut);let dt=Z.get(T),j=d.state.lights,Ut=d.state.shadowsArray,kt=j.state.version,Zt=Dt.getParameters(T,j.state,Ut,$,ft),Jt=Dt.getProgramCacheKey(Zt),ne=dt.programs;dt.environment=T.isMeshStandardMaterial?$.environment:null,dt.fog=$.fog,dt.envMap=(T.isMeshStandardMaterial?P:M).get(T.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,ne===void 0&&(T.addEventListener("dispose",Yt),ne=new Map,dt.programs=ne);let ae=ne.get(Jt);if(ae!==void 0){if(dt.currentProgram===ae&&dt.lightsStateVersion===kt)return Ss(T,Zt),ae}else Zt.uniforms=Dt.getUniforms(T),T.onBeforeCompile(Zt,x),ae=Dt.acquireProgram(Zt,Jt),ne.set(Jt,ae),dt.uniforms=Zt.uniforms;let $t=dt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($t.clippingPlanes=St.uniform),Ss(T,Zt),dt.needsLights=Es(T),dt.lightsStateVersion=kt,dt.needsLights&&($t.ambientLightColor.value=j.state.ambient,$t.lightProbe.value=j.state.probe,$t.directionalLights.value=j.state.directional,$t.directionalLightShadows.value=j.state.directionalShadow,$t.spotLights.value=j.state.spot,$t.spotLightShadows.value=j.state.spotShadow,$t.rectAreaLights.value=j.state.rectArea,$t.ltc_1.value=j.state.rectAreaLTC1,$t.ltc_2.value=j.state.rectAreaLTC2,$t.pointLights.value=j.state.point,$t.pointLightShadows.value=j.state.pointShadow,$t.hemisphereLights.value=j.state.hemi,$t.directionalShadowMap.value=j.state.directionalShadowMap,$t.directionalShadowMatrix.value=j.state.directionalShadowMatrix,$t.spotShadowMap.value=j.state.spotShadowMap,$t.spotLightMatrix.value=j.state.spotLightMatrix,$t.spotLightMap.value=j.state.spotLightMap,$t.pointShadowMap.value=j.state.pointShadowMap,$t.pointShadowMatrix.value=j.state.pointShadowMatrix),dt.currentProgram=ae,dt.uniformsList=null,ae}function cr(T){if(T.uniformsList===null){let $=T.currentProgram.getUniforms();T.uniformsList=is.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function Ss(T,$){let ft=Z.get(T);ft.outputColorSpace=$.outputColorSpace,ft.batching=$.batching,ft.batchingColor=$.batchingColor,ft.instancing=$.instancing,ft.instancingColor=$.instancingColor,ft.instancingMorph=$.instancingMorph,ft.skinning=$.skinning,ft.morphTargets=$.morphTargets,ft.morphNormals=$.morphNormals,ft.morphColors=$.morphColors,ft.morphTargetsCount=$.morphTargetsCount,ft.numClippingPlanes=$.numClippingPlanes,ft.numIntersection=$.numClipIntersection,ft.vertexAlphas=$.vertexAlphas,ft.vertexTangents=$.vertexTangents,ft.toneMapping=$.toneMapping}function lr(T,$,ft,dt,j){$.isScene!==!0&&($=ut),w.resetTextureUnits();let Ut=$.fog,kt=dt.isMeshStandardMaterial?$.environment:null,Zt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:gs,Jt=(dt.isMeshStandardMaterial?P:M).get(dt.envMap||kt),ne=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,ae=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),$t=!!ft.morphAttributes.position,me=!!ft.morphAttributes.normal,Se=!!ft.morphAttributes.color,U=ai;dt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(U=x.toneMapping);let ot=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,et=ot!==void 0?ot.length:0,nt=Z.get(dt),wt=d.state.lights;if(ht===!0&&(Mt===!0||T!==v)){let ie=T===v&&dt.id===b;St.setState(dt,T,ie)}let At=!1;dt.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==wt.state.version||nt.outputColorSpace!==Zt||j.isBatchedMesh&&nt.batching===!1||!j.isBatchedMesh&&nt.batching===!0||j.isBatchedMesh&&nt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&nt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&nt.instancing===!1||!j.isInstancedMesh&&nt.instancing===!0||j.isSkinnedMesh&&nt.skinning===!1||!j.isSkinnedMesh&&nt.skinning===!0||j.isInstancedMesh&&nt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&nt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&nt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&nt.instancingMorph===!1&&j.morphTexture!==null||nt.envMap!==Jt||dt.fog===!0&&nt.fog!==Ut||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==St.numPlanes||nt.numIntersection!==St.numIntersection)||nt.vertexAlphas!==ne||nt.vertexTangents!==ae||nt.morphTargets!==$t||nt.morphNormals!==me||nt.morphColors!==Se||nt.toneMapping!==U||nt.morphTargetsCount!==et)&&(At=!0):(At=!0,nt.__version=dt.version);let Xt=nt.currentProgram;At===!0&&(Xt=pi(dt,$,j));let Kt=!1,le=!1,Nt=!1,Vt=Xt.getUniforms(),re=nt.uniforms;if(z.useProgram(Xt.program)&&(Kt=!0,le=!0,Nt=!0),dt.id!==b&&(b=dt.id,le=!0),Kt||v!==T){z.buffers.depth.getReversed()?(gt.copy(T.projectionMatrix),cf(gt),lf(gt),Vt.setValue(S,"projectionMatrix",gt)):Vt.setValue(S,"projectionMatrix",T.projectionMatrix),Vt.setValue(S,"viewMatrix",T.matrixWorldInverse);let oe=Vt.map.cameraPosition;oe!==void 0&&oe.setValue(S,zt.setFromMatrixPosition(T.matrixWorld)),O.logarithmicDepthBuffer&&Vt.setValue(S,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Vt.setValue(S,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,le=!0,Nt=!0)}if(j.isSkinnedMesh){Vt.setOptional(S,j,"bindMatrix"),Vt.setOptional(S,j,"bindMatrixInverse");let ie=j.skeleton;ie&&(ie.boneTexture===null&&ie.computeBoneTexture(),Vt.setValue(S,"boneTexture",ie.boneTexture,w))}j.isBatchedMesh&&(Vt.setOptional(S,j,"batchingTexture"),Vt.setValue(S,"batchingTexture",j._matricesTexture,w),Vt.setOptional(S,j,"batchingIdTexture"),Vt.setValue(S,"batchingIdTexture",j._indirectTexture,w),Vt.setOptional(S,j,"batchingColorTexture"),j._colorsTexture!==null&&Vt.setValue(S,"batchingColorTexture",j._colorsTexture,w));let Ce=ft.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&pt.update(j,ft,Xt),(le||nt.receiveShadow!==j.receiveShadow)&&(nt.receiveShadow=j.receiveShadow,Vt.setValue(S,"receiveShadow",j.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(re.envMap.value=Jt,re.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&$.environment!==null&&(re.envMapIntensity.value=$.environmentIntensity),le&&(Vt.setValue(S,"toneMappingExposure",x.toneMappingExposure),nt.needsLights&&hr(re,Nt),Ut&&dt.fog===!0&&It.refreshFogUniforms(re,Ut),It.refreshMaterialUniforms(re,dt,rt,xt,d.state.transmissionRenderTarget[T.id]),is.upload(S,cr(nt),re,w)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(is.upload(S,cr(nt),re,w),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Vt.setValue(S,"center",j.center),Vt.setValue(S,"modelViewMatrix",j.modelViewMatrix),Vt.setValue(S,"normalMatrix",j.normalMatrix),Vt.setValue(S,"modelMatrix",j.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let ie=dt.uniformsGroups;for(let oe=0,ge=ie.length;oe<ge;oe++){let Me=ie[oe];k.update(Me,Xt),k.bind(Me,Xt)}}return Xt}function hr(T,$){T.ambientLightColor.needsUpdate=$,T.lightProbe.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function Es(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,$,ft){Z.get(T.texture).__webglTexture=$,Z.get(T.depthTexture).__webglTexture=ft;let dt=Z.get(T);dt.__hasExternalTextures=!0,dt.__autoAllocateDepthBuffer=ft===void 0,dt.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),dt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,$){let ft=Z.get(T);ft.__webglFramebuffer=$,ft.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(T,$=0,ft=0){L=T,A=$,R=ft;let dt=!0,j=null,Ut=!1,kt=!1;if(T){let Jt=Z.get(T);if(Jt.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(S.FRAMEBUFFER,null),dt=!1;else if(Jt.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(Jt.__hasExternalTextures)w.rebindTextures(T,Z.get(T.texture).__webglTexture,Z.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $t=T.depthTexture;if(Jt.__boundDepthTexture!==$t){if($t!==null&&Z.has($t)&&(T.width!==$t.image.width||T.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}let ne=T.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(kt=!0);let ae=Z.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ae[$])?j=ae[$][ft]:j=ae[$],Ut=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?j=Z.get(T).__webglMultisampledFramebuffer:Array.isArray(ae)?j=ae[ft]:j=ae,I.copy(T.viewport),X.copy(T.scissor),V=T.scissorTest}else I.copy(ct).multiplyScalar(rt).floor(),X.copy(Et).multiplyScalar(rt).floor(),V=Ct;if(z.bindFramebuffer(S.FRAMEBUFFER,j)&&dt&&z.drawBuffers(T,j),z.viewport(I),z.scissor(X),z.setScissorTest(V),Ut){let Jt=Z.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+$,Jt.__webglTexture,ft)}else if(kt){let Jt=Z.get(T.texture),ne=$||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,Jt.__webglTexture,ft||0,ne)}b=-1},this.readRenderTargetPixels=function(T,$,ft,dt,j,Ut,kt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Zt=Zt[kt]),Zt){z.bindFramebuffer(S.FRAMEBUFFER,Zt);try{let Jt=T.texture,ne=Jt.format,ae=Jt.type;if(!O.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-dt&&ft>=0&&ft<=T.height-j&&S.readPixels($,ft,dt,j,Rt.convert(ne),Rt.convert(ae),Ut)}finally{let Jt=L!==null?Z.get(L).__webglFramebuffer:null;z.bindFramebuffer(S.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(T,$,ft,dt,j,Ut,kt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Zt=Zt[kt]),Zt){let Jt=T.texture,ne=Jt.format,ae=Jt.type;if(!O.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=T.width-dt&&ft>=0&&ft<=T.height-j){z.bindFramebuffer(S.FRAMEBUFFER,Zt);let $t=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,$t),S.bufferData(S.PIXEL_PACK_BUFFER,Ut.byteLength,S.STREAM_READ),S.readPixels($,ft,dt,j,Rt.convert(ne),Rt.convert(ae),0);let me=L!==null?Z.get(L).__webglFramebuffer:null;z.bindFramebuffer(S.FRAMEBUFFER,me);let Se=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await af(S,Se,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,$t),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Ut),S.deleteBuffer($t),S.deleteSync(Se),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,$=null,ft=0){T.isTexture!==!0&&(Fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1]);let dt=Math.pow(2,-ft),j=Math.floor(T.image.width*dt),Ut=Math.floor(T.image.height*dt),kt=$!==null?$.x:0,Zt=$!==null?$.y:0;w.setTexture2D(T,0),S.copyTexSubImage2D(S.TEXTURE_2D,ft,0,0,kt,Zt,j,Ut),z.unbindTexture()},this.copyTextureToTexture=function(T,$,ft=null,dt=null,j=0){T.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture function signature has changed."),dt=arguments[0]||null,T=arguments[1],$=arguments[2],j=arguments[3]||0,ft=null);let Ut,kt,Zt,Jt,ne,ae,$t,me,Se,U=T.isCompressedTexture?T.mipmaps[j]:T.image;ft!==null?(Ut=ft.max.x-ft.min.x,kt=ft.max.y-ft.min.y,Zt=ft.isBox3?ft.max.z-ft.min.z:1,Jt=ft.min.x,ne=ft.min.y,ae=ft.isBox3?ft.min.z:0):(Ut=U.width,kt=U.height,Zt=U.depth||1,Jt=0,ne=0,ae=0),dt!==null?($t=dt.x,me=dt.y,Se=dt.z):($t=0,me=0,Se=0);let ot=Rt.convert($.format),et=Rt.convert($.type),nt;$.isData3DTexture?(w.setTexture3D($,0),nt=S.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(w.setTexture2DArray($,0),nt=S.TEXTURE_2D_ARRAY):(w.setTexture2D($,0),nt=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,$.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,$.unpackAlignment);let wt=S.getParameter(S.UNPACK_ROW_LENGTH),At=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Xt=S.getParameter(S.UNPACK_SKIP_PIXELS),Kt=S.getParameter(S.UNPACK_SKIP_ROWS),le=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,U.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,U.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Jt),S.pixelStorei(S.UNPACK_SKIP_ROWS,ne),S.pixelStorei(S.UNPACK_SKIP_IMAGES,ae);let Nt=T.isDataArrayTexture||T.isData3DTexture,Vt=$.isDataArrayTexture||$.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let re=Z.get(T),Ce=Z.get($),ie=Z.get(re.__renderTarget),oe=Z.get(Ce.__renderTarget);z.bindFramebuffer(S.READ_FRAMEBUFFER,ie.__webglFramebuffer),z.bindFramebuffer(S.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ge=0;ge<Zt;ge++)Nt&&S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Z.get(T).__webglTexture,j,ae+ge),T.isDepthTexture?(Vt&&S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Z.get($).__webglTexture,j,Se+ge),S.blitFramebuffer(Jt,ne,Ut,kt,$t,me,Ut,kt,S.DEPTH_BUFFER_BIT,S.NEAREST)):Vt?S.copyTexSubImage3D(nt,j,$t,me,Se+ge,Jt,ne,Ut,kt):S.copyTexSubImage2D(nt,j,$t,me,Se+ge,Jt,ne,Ut,kt);z.bindFramebuffer(S.READ_FRAMEBUFFER,null),z.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Vt?T.isDataTexture||T.isData3DTexture?S.texSubImage3D(nt,j,$t,me,Se,Ut,kt,Zt,ot,et,U.data):$.isCompressedArrayTexture?S.compressedTexSubImage3D(nt,j,$t,me,Se,Ut,kt,Zt,ot,U.data):S.texSubImage3D(nt,j,$t,me,Se,Ut,kt,Zt,ot,et,U):T.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,j,$t,me,Ut,kt,ot,et,U.data):T.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,j,$t,me,U.width,U.height,ot,U.data):S.texSubImage2D(S.TEXTURE_2D,j,$t,me,Ut,kt,ot,et,U);S.pixelStorei(S.UNPACK_ROW_LENGTH,wt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,At),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Xt),S.pixelStorei(S.UNPACK_SKIP_ROWS,Kt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,le),j===0&&$.generateMipmaps&&S.generateMipmap(nt),z.unbindTexture()},this.copyTextureToTexture3D=function(T,$,ft=null,dt=null,j=0){return T.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,dt=arguments[1]||null,T=arguments[2],$=arguments[3],j=arguments[4]||0),Fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,$,ft,dt,j)},this.initRenderTarget=function(T){Z.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),z.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,z.reset(),qt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var us=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},so=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new N,qs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ys=class extends Jn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yi,Is=new N,Zi=new N,Ji=new N,$i=new Lt,Ps=new Lt,Hh=new Ae,Lr=new N,Ls=new N,Dr=new N,ah=new Lt,la=new Lt,ch=new Lt,ro=class extends qe{constructor(t=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new so(e,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new qs(n,3,0,!1)),Yi.setAttribute("uv",new qs(n,2,3,!1))}this.geometry=Yi,this.material=t,this.center=new Lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zi.setFromMatrixScale(this.matrixWorld),Hh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zi.multiplyScalar(-Ji.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ur(Lr.set(-.5,-.5,0),Ji,o,Zi,s,r),Ur(Ls.set(.5,-.5,0),Ji,o,Zi,s,r),Ur(Dr.set(.5,.5,0),Ji,o,Zi,s,r),ah.set(0,0),la.set(1,0),ch.set(1,1);let a=t.ray.intersectTriangle(Lr,Ls,Dr,!1,Is);if(a===null&&(Ur(Ls.set(-.5,.5,0),Ji,o,Zi,s,r),la.set(0,1),a=t.ray.intersectTriangle(Lr,Dr,Ls,!1,Is),a===null))return;let c=t.ray.origin.distanceTo(Is);c<t.near||c>t.far||e.push({distance:c,point:Is.clone(),uv:ri.getInterpolation(Is,Lr,Ls,Dr,ah,la,ch,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ur(i,t,e,n,s,r){$i.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ps.x=r*$i.x-s*$i.y,Ps.y=s*$i.x+r*$i.y):Ps.copy($i),i.copy(t),i.x+=Ps.x,i.y+=Ps.y,i.applyMatrix4(Hh)}var _c=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=un,h=un,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ki=new Ae,lh=new Ae,Nr=[],hh=new fn,ig=new Ae,Ds=new Qt,Us=new Ri,oo=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),hh.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Us.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),lh.multiplyMatrices(n,Ki),Ds.matrixWorld=lh,Ds.raycast(t,Nr);for(let o=0,a=Nr.length;o<a;o++){let c=Nr[o];c.instanceId=r,c.object=this,e.push(c)}Nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(s*this.count),s,this.count,Xc,Ln));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ao=class extends cn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Lt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],o=[],a=new N,c=new Ae;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Xe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Js=class extends gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends Js{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fr=new N,ha=new $c,ua=new $c,fa=new $c,fs=class extends gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Fr.subVectors(s[0],s[1]).add(s[0]),l=Fr);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ha.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,_,g),ua.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,_,g),fa.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(ha.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ua.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),fa.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(ha.calc(c),ua.calc(c),fa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function sg(i,t){let e=1-i;return e*e*t}function rg(i,t){return 2*(1-i)*i*t}function og(i,t){return i*i*t}function zs(i,t,e,n){return sg(i,t)+rg(i,e)+og(i,n)}function ag(i,t){let e=1-i;return e*e*e*t}function cg(i,t){let e=1-i;return 3*e*e*i*t}function lg(i,t){return 3*(1-i)*i*i*t}function hg(i,t){return i*i*i*t}function ks(i,t,e,n,s){return ag(i,t)+cg(i,e)+lg(i,n)+hg(i,s)}var co=class extends gn{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ks(t,s.x,r.x,o.x,a.x),ks(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$s=class extends gn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ks(t,s.x,r.x,o.x,a.x),ks(t,s.y,r.y,o.y,a.y),ks(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends gn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends gn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends gn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(t,s.x,r.x,o.x),zs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends gn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(t,s.x,r.x,o.x),zs(t,s.y,r.y,o.y),zs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(uh(a,c.x,l.x,h.x,f.x),uh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},po=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:fs,CubicBezierCurve:co,CubicBezierCurve3:$s,EllipseCurve:Js,LineCurve:lo,LineCurve3:yc,QuadraticBezierCurve:ho,QuadraticBezierCurve3:uo,SplineCurve:fo}),Mc=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new po[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new po[s.type]().fromJSON(s))}return this}},Ks=class extends Mc{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new lo(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ho(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new co(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Js(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bc=class i extends De{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new N,u=new Lt,p=new N,m=new N,_=new N,g=0,d=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:g=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,p.x=d*1,p.y=-g,p.z=d*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(m)}for(let E=0;E<=e;E++){let y=n+E*h*s,x=Math.sin(y),D=Math.cos(y);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*x,f.y=t[A].y,f.z=t[A].x*D,o.push(f.x,f.y,f.z),u.x=E/e,u.y=A/(t.length-1),a.push(u.x,u.y);let R=c[3*A+0]*x,L=c[3*A+1],b=c[3*A+0]*D;l.push(R,L,b)}}for(let E=0;E<e;E++)for(let y=0;y<t.length-1;y++){let x=y+E*t.length,D=x,A=x+t.length,R=x+t.length+1,L=x+1;r.push(D,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},mo=class i extends bc{constructor(t=1,e=1,n=4,s=8){let r=new Ks;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},ds=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,h=new Lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,_=[],g=n/2,d=0;E(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(p,2));function E(){let x=new N,D=new N,A=0,R=(e-t)/n;for(let L=0;L<=r;L++){let b=[],v=L/r,I=v*(e-t)+t;for(let X=0;X<=s;X++){let V=X/s,q=V*c+a,lt=Math.sin(q),Y=Math.cos(q);D.x=I*lt,D.y=-v*n+g,D.z=I*Y,f.push(D.x,D.y,D.z),x.set(lt,R,Y).normalize(),u.push(x.x,x.y,x.z),p.push(V,1-v),b.push(m++)}_.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){let v=_[b][L],I=_[b+1][L],X=_[b+1][L+1],V=_[b][L+1];(t>0||b!==0)&&(h.push(v,I,V),A+=3),(e>0||b!==r-1)&&(h.push(I,X,V),A+=3)}l.addGroup(d,A,0),d+=A}function y(x){let D=m,A=new Lt,R=new N,L=0,b=x===!0?t:e,v=x===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,g*v,0),u.push(0,v,0),p.push(.5,.5),m++;let I=m;for(let X=0;X<=s;X++){let q=X/s*c+a,lt=Math.cos(q),Y=Math.sin(q);R.x=b*Y,R.y=g*v,R.z=b*lt,f.push(R.x,R.y,R.z),u.push(0,v,0),A.x=lt*.5+.5,A.y=Y*.5*v+.5,p.push(A.x,A.y),m++}for(let X=0;X<s;X++){let V=D+X,q=I+X;x===!0?h.push(q,q+1,V):h.push(q+1,q,V),L+=3}l.addGroup(d,L,x===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$n=class i extends be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let y=new N,x=new N,D=new N;for(let A=0;A<e.length;A+=3)p(e[A+0],y),p(e[A+1],x),p(e[A+2],D),c(y,x,D,E)}function c(E,y,x,D){let A=D+1,R=[];for(let L=0;L<=A;L++){R[L]=[];let b=E.clone().lerp(x,L/A),v=y.clone().lerp(x,L/A),I=A-L;for(let X=0;X<=I;X++)X===0&&L===A?R[L][X]=b:R[L][X]=b.clone().lerp(v,X/I)}for(let L=0;L<A;L++)for(let b=0;b<2*(A-L)-1;b++){let v=Math.floor(b/2);b%2===0?(u(R[L][v+1]),u(R[L+1][v]),u(R[L][v])):(u(R[L][v+1]),u(R[L+1][v+1]),u(R[L+1][v]))}}function l(E){let y=new N;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(E),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let E=new N;for(let y=0;y<r.length;y+=3){E.x=r[y+0],E.y=r[y+1],E.z=r[y+2];let x=g(E)/2/Math.PI+.5,D=d(E)/Math.PI+.5;o.push(x,1-D)}m(),f()}function f(){for(let E=0;E<o.length;E+=6){let y=o[E+0],x=o[E+2],D=o[E+4],A=Math.max(y,x,D),R=Math.min(y,x,D);A>.9&&R<.1&&(y<.2&&(o[E+0]+=1),x<.2&&(o[E+2]+=1),D<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function p(E,y){let x=E*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){let E=new N,y=new N,x=new N,D=new N,A=new Lt,R=new Lt,L=new Lt;for(let b=0,v=0;b<r.length;b+=9,v+=6){E.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),A.set(o[v+0],o[v+1]),R.set(o[v+2],o[v+3]),L.set(o[v+4],o[v+5]),D.copy(E).add(y).add(x).divideScalar(3);let I=g(D);_(A,v+0,E,I),_(R,v+2,y,I),_(L,v+4,x,I)}}function _(E,y,x,D){D<0&&E.x===1&&(o[y]=E.x-1),x.x===0&&x.z===0&&(o[y]=D/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ps=class extends Ks{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ks().fromJSON(s))}return this}},ug={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,p;if(n&&(r=gg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)f=i[m],u=i[m+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return js(r,o,e,a,c,p,0),o}};function Vh(i,t,e,n,s){let r,o;if(s===Ag(i,t,e,n)>0)for(r=t;r<e;r+=n)o=fh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=fh(r,i[r],i[r+1],o);return o&&Ao(o,o.next)&&(tr(o),o=o.next),o}function Ci(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ao(e,e.next)||Ne(e.prev,e,e.next)===0)){if(tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function js(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Mg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?dg(i,n,s,r):fg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),tr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=pg(Ci(i),t,e),js(i,t,e,n,s,r,2)):o===2&&mg(i,t,e,n,s,r):js(Ci(i),t,e,n,s,r,1);break}}}function fg(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&Qi(s,a,r,c,o,l,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,p=a<c?a<l?a:l:c<l?c:l,m=h<f?h<u?h:u:f<u?f:u,_=a>c?a>l?a:l:c>l?c:l,g=h>f?h>u?h:u:f>u?f:u,d=Sc(p,m,t,e,n),E=Sc(_,g,t,e,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=d&&x&&x.z<=E;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Qi(a,h,c,f,l,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Qi(a,h,c,f,l,u,x.x,x.y)&&Ne(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Qi(a,h,c,f,l,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=E;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Qi(a,h,c,f,l,u,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function pg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ao(s,r)&&Gh(s,n,n.next,r)&&Qs(s,r)&&Qs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),tr(n),tr(n.next),n=i=r),n=n.next}while(n!==i);return Ci(n)}function mg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Eg(o,a)){let c=Wh(o,a);o=Ci(o,o.next),c=Ci(c,c.next),js(o,t,e,n,s,r,0),js(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gg(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Vh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Sg(l));for(s.sort(xg),r=0;r<s.length;r++)e=_g(s[r],e);return e}function xg(i,t){return i.x-t.x}function _g(i,t){let e=vg(i,t);if(!e)return t;let n=Wh(e,i);return Ci(n,n.next),Ci(e,e.next)}function vg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Qi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Qs(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&yg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function yg(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function Mg(i,t,e,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bg(s)}function bg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Sc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Eg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!wg(i,t)&&(Qs(i,t)&&Qs(t,i)&&Tg(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Ao(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ao(i,t){return i.x===t.x&&i.y===t.y}function Gh(i,t,e,n){let s=Br(Ne(i,t,e)),r=Br(Ne(i,t,n)),o=Br(Ne(e,n,i)),a=Br(Ne(e,n,t));return!!(s!==r&&o!==a||s===0&&Or(i,e,t)||r===0&&Or(i,n,t)||o===0&&Or(e,i,n)||a===0&&Or(e,t,n))}function Or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Br(i){return i>0?1:i<0?-1:0}function wg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qs(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function Tg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wh(i,t){let e=new Ec(i.i,i.x,i.y),n=new Ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fh(i,t,e,n){let s=new Ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ec(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ag(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];dh(t),ph(n,t);let o=t.length;e.forEach(dh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ph(n,e[c]);let a=ug.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function dh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var er=class i extends De{constructor(t=new ps([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Rg,y,x=!1,D,A,R,L;d&&(y=d.getSpacedPoints(h),x=!0,u=!1,D=d.computeFrenetFrames(h,!1),A=new N,R=new N,L=new N),u||(g=0,p=0,m=0,_=0);let b=a.extractPoints(l),v=b.shape,I=b.holes;if(!Hs.isClockWise(v)){v=v.reverse();for(let C=0,W=I.length;C<W;C++){let S=I[C];Hs.isClockWise(S)&&(I[C]=S.reverse())}}let V=Hs.triangulateShape(v,I),q=v;for(let C=0,W=I.length;C<W;C++){let S=I[C];v=v.concat(S)}function lt(C,W,S){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(W,S)}let Y=v.length,xt=V.length;function rt(C,W,S){let st,H,O,z=C.x-W.x,tt=C.y-W.y,Z=S.x-C.x,w=S.y-C.y,M=z*z+tt*tt,P=z*w-tt*Z;if(Math.abs(P)>Number.EPSILON){let B=Math.sqrt(M),G=Math.sqrt(Z*Z+w*w),Q=W.x-tt/B,Dt=W.y+z/B,It=S.x-w/G,Ot=S.y+Z/G,te=((It-Q)*w-(Ot-Dt)*Z)/(z*w-tt*Z);st=Q+z*te-C.x,H=Dt+tt*te-C.y;let St=st*st+H*H;if(St<=2)return new Lt(st,H);O=Math.sqrt(St/2)}else{let B=!1;z>Number.EPSILON?Z>Number.EPSILON&&(B=!0):z<-Number.EPSILON?Z<-Number.EPSILON&&(B=!0):Math.sign(tt)===Math.sign(w)&&(B=!0),B?(st=-tt,H=z,O=Math.sqrt(M)):(st=z,H=tt,O=Math.sqrt(M/2))}return new Lt(st/O,H/O)}let vt=[];for(let C=0,W=q.length,S=W-1,st=C+1;C<W;C++,S++,st++)S===W&&(S=0),st===W&&(st=0),vt[C]=rt(q[C],q[S],q[st]);let yt=[],ct,Et=vt.concat();for(let C=0,W=I.length;C<W;C++){let S=I[C];ct=[];for(let st=0,H=S.length,O=H-1,z=st+1;st<H;st++,O++,z++)O===H&&(O=0),z===H&&(z=0),ct[st]=rt(S[st],S[O],S[z]);yt.push(ct),Et=Et.concat(ct)}for(let C=0;C<g;C++){let W=C/g,S=p*Math.cos(W*Math.PI/2),st=m*Math.sin(W*Math.PI/2)+_;for(let H=0,O=q.length;H<O;H++){let z=lt(q[H],vt[H],st);gt(z.x,z.y,-S)}for(let H=0,O=I.length;H<O;H++){let z=I[H];ct=yt[H];for(let tt=0,Z=z.length;tt<Z;tt++){let w=lt(z[tt],ct[tt],st);gt(w.x,w.y,-S)}}}let Ct=m+_;for(let C=0;C<Y;C++){let W=u?lt(v[C],Et[C],Ct):v[C];x?(R.copy(D.normals[0]).multiplyScalar(W.x),A.copy(D.binormals[0]).multiplyScalar(W.y),L.copy(y[0]).add(R).add(A),gt(L.x,L.y,L.z)):gt(W.x,W.y,0)}for(let C=1;C<=h;C++)for(let W=0;W<Y;W++){let S=u?lt(v[W],Et[W],Ct):v[W];x?(R.copy(D.normals[C]).multiplyScalar(S.x),A.copy(D.binormals[C]).multiplyScalar(S.y),L.copy(y[C]).add(R).add(A),gt(L.x,L.y,L.z)):gt(S.x,S.y,f/h*C)}for(let C=g-1;C>=0;C--){let W=C/g,S=p*Math.cos(W*Math.PI/2),st=m*Math.sin(W*Math.PI/2)+_;for(let H=0,O=q.length;H<O;H++){let z=lt(q[H],vt[H],st);gt(z.x,z.y,f+S)}for(let H=0,O=I.length;H<O;H++){let z=I[H];ct=yt[H];for(let tt=0,Z=z.length;tt<Z;tt++){let w=lt(z[tt],ct[tt],st);x?gt(w.x,w.y+y[h-1].y,y[h-1].x+S):gt(w.x,w.y,f+S)}}}K(),ht();function K(){let C=s.length/3;if(u){let W=0,S=Y*W;for(let st=0;st<xt;st++){let H=V[st];Ft(H[2]+S,H[1]+S,H[0]+S)}W=h+g*2,S=Y*W;for(let st=0;st<xt;st++){let H=V[st];Ft(H[0]+S,H[1]+S,H[2]+S)}}else{for(let W=0;W<xt;W++){let S=V[W];Ft(S[2],S[1],S[0])}for(let W=0;W<xt;W++){let S=V[W];Ft(S[0]+Y*h,S[1]+Y*h,S[2]+Y*h)}}n.addGroup(C,s.length/3-C,0)}function ht(){let C=s.length/3,W=0;Mt(q,W),W+=q.length;for(let S=0,st=I.length;S<st;S++){let H=I[S];Mt(H,W),W+=H.length}n.addGroup(C,s.length/3-C,1)}function Mt(C,W){let S=C.length;for(;--S>=0;){let st=S,H=S-1;H<0&&(H=C.length-1);for(let O=0,z=h+g*2;O<z;O++){let tt=Y*O,Z=Y*(O+1),w=W+st+tt,M=W+H+tt,P=W+H+Z,B=W+st+Z;zt(w,M,P,B)}}}function gt(C,W,S){c.push(C),c.push(W),c.push(S)}function Ft(C,W,S){J(C),J(W),J(S);let st=s.length/3,H=E.generateTopUV(n,s,st-3,st-2,st-1);ut(H[0]),ut(H[1]),ut(H[2])}function zt(C,W,S,st){J(C),J(W),J(st),J(W),J(S),J(st);let H=s.length/3,O=E.generateSideWallUV(n,s,H-6,H-3,H-2,H-1);ut(O[0]),ut(O[1]),ut(O[3]),ut(O[1]),ut(O[2]),ut(O[3])}function J(C){s.push(c[C*3+0]),s.push(c[C*3+1]),s.push(c[C*3+2])}function ut(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new po[s.type]().fromJSON(s)),new i(n,t.options)}},Rg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Lt(r,o),new Lt(a,c),new Lt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Lt(o,1-c),new Lt(l,1-f),new Lt(u,1-m),new Lt(_,1-d)]:[new Lt(a,1-c),new Lt(h,1-f),new Lt(p,1-m),new Lt(g,1-d)]}};function Cg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class i extends go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},xo=class i extends go{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Be=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new N,u=new N,p=[],m=[],_=[],g=[];for(let d=0;d<=n;d++){let E=[],y=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let D=0;D<=e;D++){let A=D/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(A+x,1-y),E.push(l++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let y=h[d][E+1],x=h[d][E],D=h[d+1][E],A=h[d+1][E+1];(d!==0||o>0)&&p.push(y,x,A),(d!==n-1||c<Math.PI)&&p.push(x,D,A)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,f=new N,u=new N;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){let _=m/s*r,g=p/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){let _=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,E=(s+1)*p+m;o.push(_,g,E),o.push(g,d,E)}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Kn=class i extends De{constructor(t=new uo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Lt,h=new N,f=[],u=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(p,2));function _(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),E(),d()}function g(y){h=t.getPointAt(y/e,h);let x=o.normals[y],D=o.binormals[y];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,L=Math.sin(R),b=-Math.cos(R);c.x=b*x.x+L*D.x,c.y=b*x.y+L*D.y,c.z=b*x.z+L*D.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let D=(s+1)*(y-1)+(x-1),A=(s+1)*y+(x-1),R=(s+1)*y+x,L=(s+1)*(y-1)+x;m.push(D,A,L),m.push(A,R,L)}}function E(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)l.x=y/e,l.y=x/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new po[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var _o=class extends Jn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ee(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ve=class extends Jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pe=class extends ve{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function zr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dl:r=t,a=2*e-n;break;case pl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dl:o=t,c=2*n-e;break;case pl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,d=-u*g+2*u*_-u*m,E=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,y=(-1-p)*g+(1.5+p)*_+.5*m,x=p*g-p*_;for(let D=0;D!==a;++D)r[D]=d*o[h+D]+E*o[l+D]+y*o[c+D]+x*o[f+D];return r}},Tc=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Ac=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ig(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Qa;var Ii=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Xr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Tn{};Rc.prototype.ValueTypeName="color";var Cc=class extends Tn{};Cc.prototype.ValueTypeName="number";var Ic=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},vo=class extends Tn{InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Xr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Tn{};Pc.prototype.ValueTypeName="vector";var Lc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Pg=new Lc,Dc=class{constructor(t){this.manager=t!==void 0?t:Pg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ke=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},da=new Ae,mh=new N,gh=new N,yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xh=new Ae,Ns=new N,pa=new N,Uc=class extends yo{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ns.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ns),pa.copy(n.position),pa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pa),n.updateMatrixWorld(),s.makeTranslation(-Ns.x,-Ns.y,-Ns.z),xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh)}},hi=class extends ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Nc=class extends yo{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Kc="\\[\\]\\.:\\/",Lg=new RegExp("["+Kc+"]","g"),jc="[^"+Kc+"]",Dg="[^"+Kc.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",jc),Ng=/(WCOD+)?/.source.replace("WCOD",Dg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),Bg=new RegExp("^"+Ug+Ng+Fg+Og+"$"),zg=["material","materials","bones","map"],Fc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let e=Bg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Fc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hx=new Float32Array(1);var _h=new Ae,bo=class{constructor(t,e,n=0,s=1/0){this.ray=new $r(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(t,e=!0,n=[]){return Oc(t,this,n,e),n.sort(vh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Oc(t[s],this,n,e);return n.sort(vh),n}};function vh(i,t){return i.distance-t.distance}function Oc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Oc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bc);var rr=new N;function xn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;rr.copy(t),rr[n]=0,rr.normalize();let l=.5*o/(o+a),h=1-rr.angleTo(i)/c;return Math.sign(rr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ro=class extends _e{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,c=new N,l=new N(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,m=new N,_=.5/s;for(let g=0,d=0;g<h.length;g+=3,d+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:m.set(1,0,0),u[d+0]=xn(m,c,"z","y",r,n),u[d+1]=1-xn(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),u[d+0]=1-xn(m,c,"z","y",r,n),u[d+1]=1-xn(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),u[d+0]=1-xn(m,c,"x","z",r,t),u[d+1]=xn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),u[d+0]=1-xn(m,c,"x","z",r,t),u[d+1]=1-xn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),u[d+0]=1-xn(m,c,"x","y",r,t),u[d+1]=1-xn(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),u[d+0]=xn(m,c,"x","y",r,t),u[d+1]=1-xn(m,c,"y","x",r,e);break}}};var Co=class extends us{constructor(){super();let t=new _e;t.deleteAttribute("uv");let e=new ve({side:tn}),n=new ve,s=new hi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Qt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Qt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Qt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Qt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Qt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Qt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new Qt(t,_s(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new Qt(t,_s(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let m=new Qt(t,_s(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new Qt(t,_s(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new Qt(t,_s(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let d=new Qt(t,_s(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function _s(i){let t=new He;return t.color.setScalar(i),t}function qh(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}var Xh={};function Yh(i,t){return Xh[i]||(Xh[i]=t())}function Ht(i,t,e,n=.06,s=3){let r="rb"+[i,t,e,n,s].map(o=>o.toFixed(3)).join(",");return Yh(r,()=>new Ro(i,t,e,s,Math.min(n,i/2-.001,t/2-.001,e/2-.001)))}function at(i,t,e,n={}){let s=new Qt(i,t);return e&&s.position.set(e[0],e[1],e[2]),s.castShadow=n.cast!==!1,s.receiveShadow=n.receive!==!1,n.rot&&s.rotation.set(n.rot[0],n.rot[1],n.rot[2]),s}function Qc(){try{if(localStorage.getItem("jc3d_low2")==="1")return!0}catch{}let i=typeof navigator!="undefined"?navigator:{};return/iPhone|iPad|iPod|Macintosh/.test(i.userAgent||"")&&!/Android/.test(i.userAgent||"")?!1:i.deviceMemory>0&&i.deviceMemory<=3||i.hardwareConcurrency>0&&i.hardwareConcurrency<=4}var Tt={plastic:(i,t)=>new Pe(Object.assign({color:i,roughness:.32,clearcoat:.6,clearcoatRoughness:.15},t)),paint:(i,t)=>new Pe(Object.assign({color:i,roughness:.38,metalness:.15,clearcoat:1,clearcoatRoughness:.08},t)),matte:(i,t)=>new ve(Object.assign({color:i,roughness:.9},t)),metal:(i,t)=>new ve(Object.assign({color:i||"#c9ced6",roughness:.28,metalness:1},t)),glow:(i,t)=>new ve({color:i,emissive:i,emissiveIntensity:t==null?1.5:t,roughness:.4})};function Zh(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Io(i,t,e,n){let s=Yh(i,()=>{let o=document.createElement("canvas");o.width=o.height=t,e(o.getContext("2d"),t);let a=new ao(o);return a.wrapS=a.wrapT=Vs,a.colorSpace=on,a.anisotropy=4,a});if(!n)return s;let r=s.clone();return r.repeat.set(n[0],n[1]),r.needsUpdate=!0,r}function an(i,t,e,n,s=9e3,r=512){return Io("n"+i+e+r,r,(o,a)=>{let c=Zh(e);o.fillStyle=i,o.fillRect(0,0,a,a);for(let l=0;l<s;l++){o.fillStyle=t[c()*t.length|0],o.globalAlpha=.15+c()*.5;let h=1+c()*2.5;o.fillRect(c()*a,c()*a,h,h)}o.globalAlpha=1},n)}function $e(i,t,e,n){return Io("w"+i+e,512,(s,r)=>{let o=Zh(e);s.fillStyle=i,s.fillRect(0,0,r,r);for(let a=0;a<90;a++){let c=o()*r;s.strokeStyle=t,s.globalAlpha=.05+o()*.18,s.lineWidth=1+o()*4,s.beginPath();for(let l=0;l<=r;l+=16)s.lineTo(l,c+Math.sin(l/60+a)*6+Math.sin(l/17+a*3)*1.5);s.stroke()}s.globalAlpha=1},n)}function _n(i,t,e){return Io(i,t,e)}function Ye(i,{width:t,height:e,bg:n,env:s=.5,exposure:r=1,fov:o=40}){let a=Qc(),c=Math.min(window.devicePixelRatio||1,a?1.25:2),l=new io({antialias:!0,alpha:!n,powerPreference:"high-performance"});l.setPixelRatio(c),l.setSize(t,e),l.shadowMap.enabled=!0,l.shadowMap.type=a?So:zc,l.toneMapping=Hc,l.toneMappingExposure=r,l.outputColorSpace=on;let h=l.domElement;h.style.cssText="display:block;width:"+t+"px;height:"+e+"px;touch-action:none";let f=document.createElement("div");f.className="jc3d",f.style.cssText="width:"+t+"px;height:"+e+"px;position:relative",f.appendChild(h),i.appendChild(f);let u=new us;n&&(u.background=new ee(n));let p=new hs(l),m=p.fromScene(new Co,.04).texture;p.dispose(),u.environment=m,u.environmentIntensity=s;let _=new Qe(o,t/e,.1,200),g=!1,d=[],E=!0,y=0,x=0,D=0,A=0,R=0;function L(ct){if(g=!1,!E)return;let Et=y?ct-y:0;if(d.length&&Et>0&&Et<1e3&&!document.hidden&&++R>3){x++,A+=Et,Et>45&&D++;let Ct=x>=45?A/x>38||D*3>x:x===10&&D>=8;if(Ct){try{window.jcEv&&window.jcEv("view3d_slow",{slow:D,seen:x,avg_ms:Math.round(A/x)})}catch{}if(window.jc3dSlow){E=!1,window.jc3dSlow();return}if(!a){a=!0;try{localStorage.setItem("jc3d_low2","1")}catch{}l.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),l.setSize(t,e),h.style.width=t+"px",h.style.height=e+"px"}}(Ct||x>=45)&&(x=0,D=0,A=0)}y=d.length?ct:0,d=d.filter(Ct=>{let K=Math.min(1,(ct-Ct.t0)/Ct.ms);return Ct.step(Ct.ease(K)),K>=1?(Ct.done&&Ct.done(),!1):!0}),l.render(u,_),d.length&&b()}function b(){!g&&E&&(g=!0,requestAnimationFrame(L))}let v={out:ct=>1-Math.pow(1-ct,3),inOut:ct=>ct<.5?4*ct*ct*ct:1-Math.pow(-2*ct+2,3)/2,lin:ct=>ct,back:ct=>1+(1.6+1)*Math.pow(ct-1,3)+1.6*Math.pow(ct-1,2)};function I(ct,Et,Ct={}){if(Ct.instant){Et(1),Ct.done&&Ct.done(),b();return}d.push({t0:performance.now(),ms:ct,step:Et,ease:v[Ct.ease||"out"],done:Ct.done}),b()}let X=new bo,V=new Lt,q=new En(new N(0,1,0),0),lt=new N;function Y(ct){let Et=h.getBoundingClientRect();V.set((ct.clientX-Et.left)/Et.width*2-1,-((ct.clientY-Et.top)/Et.height)*2+1),X.setFromCamera(V,_)}function xt(ct,Et){return Y(ct),X.intersectObjects(Et,!0)[0]||null}function rt(ct,Et=0){return Y(ct),q.constant=-Et,X.ray.intersectPlane(q,lt)?lt.clone():null}function vt(ct,Et,{el:Ct=58,target:K=[0,0,0],margin:ht=1.08,top:Mt=.55}={}){let gt=Ct*Math.PI/180,Ft=Math.max(1.05,ht),zt=new N,J=[];for(let Z of[-ct/2,ct/2])for(let w of[-Et/2,Et/2])for(let M of[0,Mt])J.push([K[0]+Z,K[1]+M,K[2]+w]);_.clearViewOffset();function ut(Z){_.position.set(K[0],K[1]+Z*Math.sin(gt),K[2]+Z*Math.cos(gt)),_.lookAt(K[0],K[1],K[2]),_.updateMatrixWorld()}function C(){let Z=9,w=-9,M=9,P=-9;for(let B of J)zt.set(B[0],B[1],B[2]).project(_),Z=Math.min(Z,zt.x),w=Math.max(w,zt.x),M=Math.min(M,zt.y),P=Math.max(P,zt.y);return[Z,w,M,P]}let W=.5,S=200;for(let Z=0;Z<40;Z++){let w=(W+S)/2;ut(w);let M=C();(M[1]-M[0])/2*Ft<=1&&(M[3]-M[2])/2*Ft<=1?S=w:W=w}ut(S);let st=C(),H=t,O=e,z=(st[0]+st[1])/2*H/2,tt=-(st[2]+st[3])/2*O/2;(Math.abs(z)>.5||Math.abs(tt)>.5)&&_.setViewOffset(H,O,z,tt,H,O),_.updateProjectionMatrix()}h.addEventListener("webglcontextlost",ct=>{ct.preventDefault(),E&&window.jc3dLost&&window.jc3dLost()});function yt(){E=!1,d=[],u.traverse(ct=>{ct.material&&!ct.material.userData.shared&&ct.material.dispose&&ct.material.dispose()}),m.dispose(),l.dispose();try{l.forceContextLoss()}catch{}f.remove()}return{renderer:l,scene:u,camera:_,el:h,box:f,request:b,animate:I,pick:xt,ground:rt,fit:vt,destroy:yt}}function Ze(i,{color:t="#fff",intensity:e=2.5,pos:n=[-4,10,6],size:s=6,map:r=1024}={}){let o=new Mo(t,e);o.position.set(n[0],n[1],n[2]),o.castShadow=!0,o.shadow.mapSize.set(r,r);let a=o.shadow.camera;return a.left=-s,a.right=s,a.top=s,a.bottom=-s,a.near=.5,a.far=40,o.shadow.bias=-5e-4,o.shadow.normalBias=.02,o.shadow.radius=3,i.add(o),i.add(o.target),o}function en(i,t,e=.35,n=0){let s=new Qt(new Je(t,t),new _o({opacity:e}));return s.rotation.x=-Math.PI/2,s.position.y=n,s.receiveShadow=!0,i.add(s),s}function On(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches||document.body.classList.contains("rm")}catch{return!1}}function tl(i,t){let e=document.createElement("div");return e.className="hand",e.style.setProperty("--dx",t[1]),e.style.setProperty("--dy",t[0]),e.innerHTML=window.ARROW_SVG||'<svg viewBox="0 0 48 48" width="56" height="56"><circle cx="24" cy="24" r="22" fill="#f59e0b"/><path d="M12 24h22M26 14l10 10-10 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',e.firstChild.style.transform="rotate("+(t[1]===1?0:t[1]===-1?180:t[0]===1?90:-90)+"deg)",i.appendChild(e),e}function vs(i,t,e){let n=tl(i.box,e),s=t.clone().project(i.camera);n.style.left=(s.x+1)/2*100+"%",n.style.top=(1-s.y)/2*100+"%";let r=()=>{n.remove(),i.el.removeEventListener("pointerdown",r)};return i.el.addEventListener("pointerdown",r),n}var or=["\u25CF","\u25B2","\u25A0","\u25C6","\u2605","\u271A"];function Li(){try{return document.body.classList.contains("cb")}catch{return!1}}function vn(i,t=.36,e=!1){let n=Io("sym"+i%or.length,128,(r,o)=>{r.clearRect(0,0,o,o),r.font="900 "+Math.round(o*.7)+"px Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.lineWidth=o*.12,r.strokeStyle="rgba(0,0,0,.6)",r.strokeText(or[i%or.length],o/2,o/2+o*.04),r.fillStyle="#fff",r.fillText(or[i%or.length],o/2,o/2+o*.04)}),s=new ro(new Ys({map:n,transparent:!0,depthWrite:!1,depthTest:!e}));return s.scale.set(t,t,1),s.renderOrder=e?10:5,s}var el=new Map,dn=(i,t)=>(el.has(i)||el.set(i,t()),el.get(i)),Re=.78,ui=.03,ys={hatch:{clr:.09,belt:.37,hoodY:.33,deckY:.4,roof:.66,g0:-.48,g1:-.42,g2:.06,g3:.22,tw:.84,r:.135,w:.1},sedan:{clr:.085,belt:.34,hoodY:.3,deckY:.34,roof:.6,g0:-.28,g1:-.17,g2:.08,g3:.22,tw:.82,r:.14,w:.11},coupe:{clr:.07,belt:.29,hoodY:.25,deckY:.3,roof:.5,g0:-.4,g1:-.12,g2:.02,g3:.18,tw:.78,r:.15,w:.13},super:{clr:.06,belt:.25,hoodY:.19,deckY:.29,roof:.42,g0:-.24,g1:-.06,g2:.06,g3:.26,tw:.74,r:.155,w:.14},gt:{clr:.07,belt:.28,hoodY:.24,deckY:.29,roof:.47,g0:-.36,g1:-.16,g2:0,g3:.16,tw:.76,r:.155,w:.13},suv:{clr:.13,belt:.44,hoodY:.42,deckY:.5,roof:.74,g0:-.47,g1:-.44,g2:.14,g3:.24,tw:.86,r:.17,w:.13}},kg=["hatch","sedan","coupe","super","gt"];function Hg(i,t){let e=t/2,n=a=>a*t,s=i.r+.025,r=e-.3,o=new ps;return o.moveTo(-e+.05,i.clr),o.lineTo(-r-s,i.clr),o.absarc(-r,i.clr,s,Math.PI,0,!0),o.lineTo(r-s,i.clr),o.absarc(r,i.clr,s,Math.PI,0,!0),o.lineTo(e-.06,i.clr),o.quadraticCurveTo(e,i.clr,e,i.clr+.06),o.lineTo(e,i.hoodY-.05),o.quadraticCurveTo(e,i.hoodY,e-.08,i.hoodY+.005),o.lineTo(n(i.g3),i.belt),o.lineTo(n(i.g0),i.belt),o.lineTo(-e+.06,i.deckY),o.quadraticCurveTo(-e,i.deckY,-e,i.deckY-.06),o.lineTo(-e,i.clr+.05),o.quadraticCurveTo(-e,i.clr,-e+.05,i.clr),o}function Jh(i,t,e){let n=new er(i,{depth:t-2*e,bevelEnabled:!0,bevelThickness:e,bevelSize:ui,bevelSegments:4,curveSegments:12});return n.translate(0,0,-(t-2*e)/2),n.computeVertexNormals(),n}var Vg=(i,t)=>dn("b"+i+t,()=>Jh(Hg(ys[i],t),Re,.07));function $h(i,t,e=0){let n=r=>r*t,s=new ps;return s.moveTo(n(i.g0)+e*1.6,i.belt+.005),s.lineTo(n(i.g1)+e,i.roof-e),s.lineTo(n(i.g2)-e,i.roof-e),s.lineTo(n(i.g3)-e*1.6,i.belt+.005),s.closePath(),s}var Gg=(i,t)=>dn("c"+i+t,()=>Jh($h(ys[i],t),Re*ys[i].tw,.05)),Wg=(i,t)=>dn("sg"+i+t,()=>{let e=ys[i],n=new er($h(e,t,.045),{depth:Re*e.tw+2*ui+.012,bevelEnabled:!1});return n.translate(0,0,-(Re*e.tw+2*ui+.012)/2),n}),Xg=()=>_n("plate2",128,(i,t)=>{i.fillStyle="#f8fafc",i.fillRect(0,0,t,t),i.fillStyle="#1f2937",i.font="700 "+t*.36+"px monospace",i.textAlign="center",i.textBaseline="middle",i.fillText("JC 01",t/2,t/2)}),Kh=()=>_n("carShadow",128,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,t*.08,t/2,t/2,t/2);e.addColorStop(0,"rgba(0,0,0,.5)"),e.addColorStop(.65,"rgba(0,0,0,.25)"),e.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)});function qg(i,t,e,n,s,r){let o=Tt.matte("#17191e",{roughness:.85}),a=Math.sign(n),c=at(dn("tire"+t.r+t.w,()=>new be(t.r,t.r,t.w,28).rotateX(Math.PI/2)),o,[e,t.r,n]);i.add(c);let l=n+a*(t.w/2-.004);i.add(at(dn("rim"+t.r,()=>new be(t.r*.66,t.r*.66,.012,24).rotateX(Math.PI/2)),s,[e,t.r,l],{cast:!1}));let h=r?10:5;for(let f=0;f<h;f++){let u=f/h*Math.PI*2,p=at(dn("sp"+t.r+h,()=>new _e(t.r*.56,r?.016:.03,.012)),Tt.matte("#2a2e35"),[e+Math.cos(u)*t.r*.3,t.r+Math.sin(u)*t.r*.3,l+a*.004],{cast:!1});p.rotation.z=u,i.add(p)}i.add(at(dn("hub"+t.r,()=>new be(t.r*.13,t.r*.13,.016,12).rotateX(Math.PI/2)),s,[e,t.r,l+a*.006],{cast:!1}))}function Yg(i,t,e,n,s){let r=t/2,o=.74;i.add(at(Ht(o,.5,Re,.1,4),e,[r-o/2,.38,0])),i.add(at(Ht(.04,.2,Re*.84,.02),s,[r-.005,.5,0],{cast:!1}));for(let a of[-1,1])i.add(at(Ht(.28,.17,.01,.01),s,[r-.26,.5,a*(Re/2+.003)],{cast:!1}));i.add(at(Ht(t-o-.03,.66,Re,.04,3),Tt.matte("#eef0f3",{roughness:.55}),[-r+(t-o-.03)/2,.46,0])),i.add(at(Ht(t-o-.06,.06,Re+.01,.01),e,[-r+(t-o-.03)/2,.3,0],{cast:!1})),i.add(at(Ht(t-.1,.07,Re*.8,.02),n,[0,.15,0],{cast:!1}))}var Zg=["hatch","sedan","coupe","super","gt"];function nl(i,t){let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)}function Jg(i){return dn("m:"+i,()=>{let t=window.JCCARS[i],e={},n=new fn;for(let s of Object.keys(t)){let[r,o,a,c]=t[s],l=nl(r,Int16Array),h=nl(o,Int8Array),f=new Float32Array(l.length),u=new Float32Array(h.length);for(let m=0;m<l.length;m++)f[m]=l[m]/8e3;for(let m=0;m<h.length;m++)u[m]=h[m]/127;let p=new De;p.setAttribute("position",new Ie(f,3)),p.setAttribute("normal",new Ie(u,3)),p.setIndex(new Ie(nl(a,c===2?Uint16Array:Uint32Array),1)),p.computeBoundingBox(),n.union(p.boundingBox),e[s]=p}return{geos:e,box:n}})}var $g=()=>dn("mmats",()=>({glass:new Pe({color:"#1d2630",roughness:.04,metalness:.3,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2}),black:Tt.matte("#15171b",{roughness:.6}),chrome:Tt.metal("#e6e9ee",{roughness:.1}),rim:Tt.metal("#c9cdd3",{roughness:.22}),gold:Tt.metal("#d9b45a",{roughness:.2}),steel:Tt.metal("#8d9298",{roughness:.4}),tire:Tt.matte("#1b1c1f",{roughness:.88}),head:Tt.glow("#fff7e0",2.2),tail:Tt.glow("#ff2d20",1.7),plate:Tt.matte("#eef0f2",{roughness:.5}),disc:Tt.metal("#6b6e73",{roughness:.4}),caliper:Tt.matte("#c0261c",{roughness:.4})}));function Kg(i,t,e,n,s){let{geos:r,box:o}=Jg(i),a=$g(),c=new Pe({color:t,roughness:s>=3?.22:.3,metalness:s>=2?.35:.12,clearcoat:1,clearcoatRoughness:.04}),l=new de,h=new de,f=e-.2,u=o.max.x-o.min.x,p=o.max.z-o.min.z,m=Math.min(f/u,.86/p);for(let d of Object.keys(r)){let E=new Qt(r[d],d==="paint"?c:a[d]||a.black);E.castShadow=d==="paint"||d==="tire",E.receiveShadow=!0,h.add(E)}h.scale.setScalar(m),h.position.x=-(o.min.x+o.max.x)/2*m,h.position.z=-(o.min.z+o.max.z)/2*m,l.add(h);let _=new Qt(dn("shg"+e,()=>new Je(f+.3,Re+.22)),new He({map:Kh(),transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.008,l.add(_);let g=at(Ht(f+.26,.02,Re+.24,.1),Tt.glow("#ffc533",2.2),[0,.012,0],{cast:!1});if(g.visible=!!n,l.add(g),l.userData.ring=g,n){let d=(o.max.y-o.min.y)*m,E=at(dn("pin",()=>new xo(.13)),Tt.glow("#ffc533",1.8),[0,d+.32,0],{cast:!1});E.scale.set(1,1.5,1),l.add(E),l.userData.pin=E}return l.traverse(d=>{d.userData.car=l}),l}function jh(i,t,e,n=0){let s=t===3?n<=1?"van":"pickup":Zg[Math.min(n,4)];if(typeof window!="undefined"&&window.JCCARS&&window.JCCARS[s+"_lo"]&&Qc()&&(s+="_lo"),typeof window!="undefined"&&window.JCCARS&&window.JCCARS[s])try{return Kg(s,i,t,e,n)}catch(r){try{console.error("jccars",r)}catch{}}return jg(i,t,e,n)}function jg(i,t,e,n=0){let s=new de,r=t-.2,o=r/2,a=t===3&&n<=1,c=t===3?"suv":kg[n],l=a?ys.suv:ys[c],h=new Pe({color:i,roughness:n>=3?.2:.3,metalness:n>=2?.45:.15,clearcoat:1,clearcoatRoughness:.04}),f=Tt.matte("#1c1f25",{roughness:.65}),u=Tt.matte("#2b2f37",{roughness:.5}),p=Tt.metal("#e3e7ec",{roughness:.12}),m=new Pe({color:"#4c5f75",roughness:.05,metalness:.6,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.2,emissive:"#18232f",emissiveIntensity:.4}),_=n>=4?Tt.metal("#d9b45a",{roughness:.22}):n>=2?Tt.metal("#c9cdd3",{roughness:.18}):Tt.metal("#b4bac3",{roughness:.3}),g=new Qt(dn("shg"+t,()=>new Je(r+.3,Re+.22)),new He({map:Kh(),transparent:!0,depthWrite:!1}));if(g.rotation.x=-Math.PI/2,g.position.y=.008,s.add(g),a)Yg(s,r,h,f,m);else{let I=Y=>Y*r,X=Y=>Y+ui;s.add(at(Vg(c,r),h)),s.add(at(Gg(c,r),h)),s.add(at(Wg(c,r),m,null,{cast:!1}));let V=Re*l.tw-.1,q=(Y,xt,rt,vt)=>{let yt=rt-Y,ct=vt-xt,Et=Math.hypot(yt,ct),Ct=at(new _e(Et*.86,.008,V),m,[(Y+rt)/2,(xt+vt)/2,0],{cast:!1});Ct.rotation.z=Math.atan2(ct,yt),Ct.translateY(ui+.003),s.add(Ct)};q(I(l.g2),l.roof,I(l.g3),l.belt),q(I(l.g0),l.belt,I(l.g1),l.roof);for(let Y of[-1,1])s.add(at(Ht(.07,.045,.07,.02),n>=3?u:h,[I(l.g3)-.03,l.belt+.04,Y*(Re*l.tw/2+.05)],{cast:!1}));let lt=I((l.g1+l.g2)/2);for(let Y of[-1,1]){let xt=Y*(Re/2+.002);s.add(at(new _e(.005,l.belt-l.clr-.07,.003),f,[lt,(l.belt+l.clr)/2+.01,xt],{cast:!1})),s.add(at(new _e(.005,l.belt-l.clr-.07,.003),f,[I(l.g3)-.02,(l.belt+l.clr)/2+.01,xt],{cast:!1})),s.add(at(Ht(.06,.014,.008,.004),n>=1?p:u,[lt-.09,l.belt-.05,Y*(Re/2+.004)],{cast:!1}))}if(c==="sedan"||c==="gt")for(let Y of[-1,1])s.add(at(new _e(I(l.g3)-I(l.g0)-.04,.01,.006),p,[(I(l.g3)+I(l.g0))/2,l.belt-.005,Y*(Re/2+.003)],{cast:!1}));if(c==="coupe"){let Y=Tt.paint("#f3f4f6"),xt=(rt,vt,yt,ct)=>{let Et=yt-rt,Ct=ct-vt;for(let K of[-.06,.06]){let ht=at(new _e(Math.hypot(Et,Ct)*.96,.004,.05),Y,[(rt+yt)/2,(vt+ct)/2,K],{cast:!1});ht.rotation.z=Math.atan2(Ct,Et),ht.translateY(X(0)+.002),s.add(ht)}};xt(I(l.g3),l.belt,o-.08,l.hoodY+.005),xt(I(l.g1),l.roof,I(l.g2),l.roof),xt(-o+.06,l.deckY,I(l.g0),l.belt)}if(c==="super"){for(let Y of[-.22,.22])s.add(at(new _e(.03,.07,.02),u,[-o+.1,X(l.deckY)+.03,Y],{cast:!1}));s.add(at(Ht(.13,.018,Re*.86,.008),u,[-o+.09,X(l.deckY)+.07,0]));for(let Y of[-1,1])s.add(at(Ht(.22,.07,.01,.02),f,[I(l.g0)+.02,l.belt-.08,Y*(Re/2+.003)],{cast:!1}))}c==="gt"&&s.add(at(Ht(.06,.02,Re*.8,.008),h,[-o+.03,X(l.deckY)+.005,0]))}let d=l.clr+.06;s.add(at(Ht(.06,.09,Re-.06,.03),u,[o+.01,d,0])),s.add(at(Ht(.06,.09,Re-.06,.03),u,[-o-.01,d,0])),a||s.add(at(Ht(.012,.045,Re*(n>=3?.5:.36),.01),n>=1&&n<=2?p:f,[o+ui+.002,l.hoodY-.07,0],{cast:!1}));let E=new ve({map:Xg(),roughness:.5});for(let I of[1,-1]){let X=new Qt(dn("plg",()=>new Je(.2,.055)),E);X.position.set(I*(o+.042),d,0),X.rotation.y=I*Math.PI/2,s.add(X)}let y=Tt.glow("#fff7e0",2.2),x=Tt.glow("#ff2d20",1.7),D=n>=2&&!a,A=D?.17:.13,R=D?.03:.055,L=a?.32:l.hoodY-.035,b=a?.32:l.deckY-.05;for(let I of[-1,1])s.add(at(Ht(.025,R,A,.01),y,[o+ui+.004,L,I*(Re/2-A/2-.04)],{cast:!1})),s.add(at(Ht(.025,R,A,.01),x,[-o-ui-.004,b,I*(Re/2-A/2-.04)],{cast:!1}));for(let I of[o-.3,-o+.3])for(let X of[-1,1])qg(s,l,I,X*(Re/2-l.w/2+.004),_,n>=2);let v=at(Ht(r+.26,.02,Re+.24,.1),Tt.glow("#ffc533",1.2),[0,.01,0],{cast:!1});return v.visible=!!e,s.add(v),s.userData.ring=v,Qg(s)}function Qg(i){i.updateMatrixWorld(!0);let t=new Set([i.userData.ring]),e=new Map,n=new de;return i.children.forEach(s=>{s.isMesh&&s.material.depthWrite===!1&&t.add(s)}),i.traverse(s=>{if(!s.isMesh||t.has(s))return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let a of Object.keys(r.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&r.deleteAttribute(a);r.attributes.uv||r.setAttribute("uv",new Ie(new Float32Array(r.attributes.position.count*2),2)),r.applyMatrix4(s.matrixWorld);let o=e.get(s.material)||{geos:[],cast:!1};o.geos.push(r),o.cast=o.cast||s.castShadow,e.set(s.material,o)}),e.forEach((s,r)=>{let o=new Qt(tx(s.geos),r);o.castShadow=s.cast,o.receiveShadow=!0,n.add(o)}),t.forEach(s=>n.add(s)),n.userData.ring=i.userData.ring,n.traverse(s=>{s.userData.car=n}),n}function tx(i){let t=new De;for(let e of["position","normal","uv"]){let n=i[0].attributes[e].itemSize,s=0;i.forEach(a=>{s+=a.attributes[e].count*n});let r=new Float32Array(s),o=0;i.forEach(a=>{r.set(a.attributes[e].array,o),o+=a.attributes[e].count*n}),t.setAttribute(e,new Ie(r,n))}return t}var Ue=6,ex=2,Qh=["#3b82f6","#eab308","#10b981","#a855f7","#f97316","#06b6d4","#84cc16","#6366f1","#14b8a6","#64748b","#0ea5e9","#d97706"],nx=i=>i===0?"#e53935":Qh[i*5%Qh.length];function ix(i,t){let e=new Array(Ue*Ue).fill(-1);return i.forEach((n,s)=>{if(s!==t)for(let r=0;r<n.len;r++)e[(n.y+(n.h?0:r))*Ue+n.x+(n.h?r:0)]=s}),e}function sx(i,t){let e=i[t],n=ix(i,t),s=e.h?e.x:e.y,r=s,o=s;for(;r-1>=0&&n[(e.h?e.y:r-1)*Ue+(e.h?r-1:e.x)]<0;)r--;for(;o+e.len<Ue&&n[(e.h?e.y:o+e.len)*Ue+(e.h?o+e.len:e.x)]<0;)o++;return t===0&&o+e.len===Ue&&(o=Ue),[r,o]}function tu({T:i,IC:t,JCG:e,jcWrap:n}){return function(r,o,a){let c=a.cars.map(J=>({x:J.x,y:J.y,h:J.h,len:J.len})),l=0,h=[],f=!1,u=null,p=-1,m=!1,_=a.opt+1,g=o.load();g&&g.v&&g.v.length===c.length&&(c=g.v,l=g.m||0);let d=On(),E=Math.min(Math.min(innerWidth,540)-24,420),y=Math.round(E*1.16),x=Ye(r,{width:E,height:y,bg:null,env:.5,exposure:1.05,fov:36}),{scene:D,camera:A}=x;en(D,30,.45,-.02);let R=Ue/2;D.add(at(Ht(Ue+1,.3,Ue+1,.12),Tt.matte("#2a2e39",{roughness:.85}),[0,-.12,0])),D.add(at(Ht(Ue+.6,.12,Ue+.6,.05),Tt.matte("#fff",{map:an("#454b5a",["#363b48","#545b6c","#3e4351"],5,[3,3],16e3),roughness:.92}),[0,.04,0]));let L=Tt.matte("#b8bbc2",{roughness:.8});for(let J=0;J<=Ue;J++)D.add(at(new _e(Ue,.012,.035),L,[0,.105,-R+J],{cast:!1})),D.add(at(new _e(.035,.012,Ue),L,[-R+J,.105,0],{cast:!1}));let b=Tt.matte("#b9bcc4",{roughness:.8}),v=.22,I=.22,X=-R+ex+.5;D.add(at(Ht(Ue+.9,I,v,.04),b,[0,.2,-R-.33])),D.add(at(Ht(Ue+.9,I,v,.04),b,[0,.2,R+.33])),D.add(at(Ht(v,I,Ue+.9,.04),b,[-R-.33,.2,0]));let V=-R-.45,q=X-.5,lt=X+.5,Y=R+.45;D.add(at(Ht(v,I,q-V,.04),b,[R+.33,.2,(V+q)/2])),D.add(at(Ht(v,I,Y-lt,.04),b,[R+.33,.2,(lt+Y)/2])),D.add(at(Ht(.5,.012,.9,.04),Tt.glow("#ffc533",.6),[R+.45,.105,X],{cast:!1})),Ze(D,{color:"#c8d4ff",intensity:1.7,pos:[-5,12,6],size:5.5}),D.add(new ke("#8f9cff","#1a1d26",.6));let xt=new hi("#ffcf8a",14,12,1.6);xt.position.set(4.4,3.2,4.2),D.add(xt),x.fit(Ue+1.3,Ue+1.2,{el:58,target:[.15,0,.45],margin:1.02});let rt=window.pkTier?window.pkTier(o.level,o.daily):0,vt=c.map((J,ut)=>{let C=jh(nx(ut),J.len,ut===0,rt);return C.userData.i=ut,D.add(C),C});function yt(J,ut){let C=c[J],W=vt[J],S=ut==null?C.h?C.x:C.y:ut,st=C.h?S+C.len/2:C.x+.5,H=C.h?C.y+.5:S+C.len/2;W.position.set(-R+st,.1,-R+H),W.rotation.y=C.h?0:Math.PI/2}function ct(){c.forEach((J,ut)=>{yt(ut),vt[ut].userData.ring.visible=ut===0||ut===p,vt[ut].position.y=ut===p?.18:.1}),o.status(i("pk_moves","<b>"+l+"</b>",_)),x.request()}function Et(){o.save({v:c,m:l})}function Ct(){f=!0,o.sfx("win");let J=vt[0],ut=J.position.x;x.animate(d?1:700,C=>{J.position.x=ut+C*4},{ease:"inOut",instant:d}),o.arm(l<=_?3:l<=Math.ceil(_*1.5)?2:1),setTimeout(()=>o.win(l<=_?3:l<=Math.ceil(_*1.5)?2:1),750)}function K(J,ut){let C=c[J],W=C.h?C.x:C.y;if(ut===W){ct();return}h.push({v:c.map(S=>({x:S.x,y:S.y,h:S.h,len:S.len})),m:l}),C.h?C.x=ut:C.y=ut,l++,p=-1,o.sfx("tap"),o.buzz(8),Et(),ct(),J===0&&c[0].x+c[0].len===Ue?Ct():e.pkWarm&&e.pkWarm(c)}let ht=x.el;ht.addEventListener("pointerdown",J=>{if(f||m)return;let ut=x.pick(J,vt);if(!ut)return;J.preventDefault(),o.play();let C=ut.object.userData.car.userData.i,W=x.ground(J,.3);W&&(u={i:C,p0:W,r:sx(c,C),a:c[C].h?c[C].x:c[C].y,p:c[C].h?c[C].x:c[C].y},vt[C].position.y=.2,x.request(),ht.setPointerCapture&&ht.setPointerCapture(J.pointerId))});let Mt=J=>{if(!u)return;let ut=c[u.i],C=x.ground(J,.3);if(!C)return;let W=ut.h?C.x-u.p0.x:C.z-u.p0.z;u.dl=W,u.p=Math.max(u.r[0],Math.min(u.r[1],u.a+W)),yt(u.i,u.p),vt[u.i].position.y=.2,x.request()},gt=J=>{if(!u)return;J&&J.type==="pointerup"&&Mt(J);let{i:ut,p:C,a:W,dl:S,r:st}=u,H=c[ut];u=null;let O=Math.min(window.jcPkSnap&&S!=null?window.jcPkSnap(W,S,st):Math.round(C),Ue-H.len),z=vt[ut],tt=z.position.clone();yt(ut,O);let Z=z.position.clone();z.position.copy(tt),m=!0,x.animate(d?1:140,w=>{z.position.lerpVectors(tt,Z,w),z.position.y=.2-.1*w},{instant:d,done:()=>{m=!1,K(ut,O)}})};ht.addEventListener("pointermove",Mt),ht.addEventListener("pointerup",gt),ht.addEventListener("pointercancel",gt);function Ft(){if(f||m)return;let J=()=>c.map(W=>W.h?W.x:W.y).join(","),ut=J(),C=W=>{if(f||m||!W||J()!==ut)return;let S=W.length?W[0]:[0,Ue-c[0].len];u=null,m=!0,p=S[0],ct(),setTimeout(()=>{m=!1,K(S[0],S[1])},350)};e.pkHint?e.pkHint(c,C):C(e.pkSolve(c,8e4))}function zt(){if(!h.length||f||m)return;let J=h.pop();c=J.v,l=J.m,Et(),ct()}return o.controls([{label:t.undo,onClick:zt},o.hintBtn(),{label:t.restart,onClick:o.restart}]),ct(),window.pkTierToast&&window.pkTierToast(o,rt),e.pkWarm&&setTimeout(()=>{f||e.pkWarm(c)},600),o.guided&&!f&&setTimeout(()=>{!f&&l===0&&vs(x,vt[0].position.clone().setY(.4),[0,1])},300),o.guided&&setTimeout(()=>o.toast(window.jcTip?jcTip("parking"):i("parking_help"),4200),500),{fitEl:n?n(x.box):x.box,hint:Ft,canHint:()=>!f,destroy:()=>{ht.removeEventListener("pointermove",Mt),ht.removeEventListener("pointerup",gt),x.destroy()}}}}function eu({T:i,IC:t,g:e}){let n=e("ballsStep"),s=e("ballsHint"),r=e("PAL"),o=e("store");return function(c,l,h){let f=h.W,u=h.H,p=l.level,m=!l.daily&&o.get("relax",!1),_=p<=5||m,g=_?999:p<=10?4:2,d={balls:h.st.balls.map(H=>Object.assign({},H)),caps:Object.assign({},h.st.caps)},E=h.sol+g+(l.assist&&!_?2:0),y=!1,x=!1,D=0,A=0,R=[],L=l.load();L&&(d=L.st,E=L.moves,D=L.used);let b=On(),v=Math.min(Math.min(innerWidth,540)-24,420),I=Math.round(v*Math.max(1.05,Math.min(1.45,(u+1.2)/(f+1.2)*.85+.27))),X=Ye(c,{width:v,height:I,bg:null,env:.6,exposure:1,fov:34}),{scene:V}=X;en(V,30,.35,-.3);let q=new de;V.add(q);let lt=Tt.matte("#fff",{map:$e("#a9713f","#6e4320",5,[2,2]),roughness:.55}),Y=Tt.matte("#fff",{map:$e("#efd3a3","#c9a06a",6,[2,2]),roughness:.6}),xt=f/2,rt=u/2;q.add(at(Ht(f+.7,.5,u+.7,.18),lt,[0,-.25,0])),q.add(at(new _e(f,.02,u),Y,[0,.01,0],{cast:!1}));for(let[H,O,z,tt]of[[0,-rt-.17,f+.7,.34],[0,rt+.17,f+.7,.34],[-xt-.17,0,.34,u],[xt+.17,0,.34,u]])q.add(at(Ht(z,.42,tt,.08),lt,[H,.2,O]));let vt=H=>[-xt+H%f+.5,-rt+Math.floor(H/f)+.5],yt=Li(),ct=Tt.matte("#fff",{map:$e("#9a6233","#5a3415",7,[1,1]),roughness:.5});for(let H=0;H<f*u;H++){let O=h.wall[H],[z,tt]=vt(H);if(O===1||O===!0)q.add(at(Ht(.96,.46,.96,.1),ct,[z,.23,tt]));else if(O>=2){let Z=r[O-2];q.add(at(Ht(.96,.1,.96,.04),Tt.paint(Z,{transparent:!0,opacity:.35}),[z,.05,tt],{cast:!1}));for(let w of[-.38,.38])q.add(at(Ht(.12,.5,.12,.04),Tt.paint(Z),[z+w,.25,tt]));if(q.add(at(Ht(.88,.08,.1,.03),Tt.paint(Z),[z,.46,tt])),yt){let w=vn(O-2,.46);w.position.set(z,.3,tt),q.add(w)}}}let Et={};for(let H in h.holeColor){let[O,z]=vt(+H),tt=r[h.holeColor[H]];q.add(at(new be(.36,.36,.03,32),Tt.matte("#120a04",{roughness:1}),[O,.015,z],{cast:!1}));let Z=at(new Fn(.38,.06,12,40),Tt.paint(tt),[O,.03,z],{rot:[-Math.PI/2,0,0],cast:!1});q.add(Z);let w=at(new be(.36,.36,.06,32),Tt.paint(tt,{roughness:.25}),[O,.04,z],{cast:!1});if(w.visible=!1,q.add(w),yt){let M=vn(h.holeColor[H],.44);M.position.set(O,.12,z),q.add(M)}Et[H]={ring:Z,lid:w}}let Ct={};for(let H of d.balls){let O=at(new Be(.34,40,28),new Pe({color:r[H.c],roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.03}));if(yt){let z=vn(H.c,.5,!0);z.position.set(0,.06,0),O.add(z)}q.add(O),Ct[H.id]=O}Ze(V,{color:"#fff4e4",intensity:2.6,pos:[-4,11,5],size:Math.max(f,u)}),V.add(new ke("#fff6e8","#9c7a50",.55)),X.fit(f+.8,u+.9,{el:56,target:[0,0,.05],margin:1.04});let K=H=>{let[O,z]=vt(H.r*f+H.col);return new N(O,.34,z)};function ht(H){let O=d.balls.map(tt=>{let Z=Ct[tt.id],w=K(tt),M=Z.position.clone();return!H||b?(Z.position.copy(w),Z.visible=tt.alive,Z.scale.setScalar(1),null):{b:tt,m:Z,from:M,to:w,dist:M.distanceTo(w)}}).filter(Boolean);O.length&&X.animate(260,tt=>{for(let Z of O){if(Z.m.position.lerpVectors(Z.from,Z.to,tt),Z.dist>.01){let w=new N(Z.to.z-Z.from.z,0,-(Z.to.x-Z.from.x)).normalize();Z.m.rotateOnWorldAxis(w,Z.dist*.08/.34)}if(!Z.b.alive){let w=tt<.75?1:1-(tt-.75)*4*.8;Z.m.scale.setScalar(w),Z.m.position.y=.34-Math.max(0,tt-.75)*4*.5}}},{ease:"inOut",done:()=>O.forEach(tt=>{tt.b.alive||(tt.m.visible=!1)})});for(let tt in d.caps){let Z=Et[tt];Z&&(Z.lid.visible=d.caps[tt]===0)}l.status(m?"\u{1F33F} "+i("balls_goal"):_?i("balls_goal"):i("balls_moves","<b>"+E+"</b>"));let z=l.button("undo");z&&(z.disabled=!R.length),X.request()}function Mt(H){if(b)return;let O=H[0]*.07,z=-H[1]*.07;X.animate(320,tt=>{let Z=Math.sin(tt*Math.PI);q.rotation.x=O*Z,q.rotation.z=z*Z},{ease:"lin"})}let gt=null;function Ft(){gt&&(gt.remove(),gt=null)}function zt(H){if(Ft(),y||x)return!1;let O=s(f,u,h.wall,h.holeColor,d,16,3e4);return O?gt=tl(X.box,O):H||l.toast(i("nosolve")),!!O}function J(H){if(y||x||document.querySelector(".overlay"))return;let O=n(f,u,h.wall,h.holeColor,d,H);if(!O.moved){l.sfx("bad"),Mt(H);return}Ft(),l.sfx("move"),l.buzz(8);let z=d.balls.filter(tt=>tt.alive).length;R.push({st:d,moves:E}),d={balls:O.balls,caps:O.caps},_||E--,D++,y=!0,Mt(H),ht(!0),l.save({st:d,moves:E,used:D}),d.balls.filter(tt=>tt.alive).length<z&&setTimeout(()=>{l.sfx("note",A++),l.buzz(15)},230),setTimeout(()=>{if(y=!1,!d.balls.some(tt=>tt.alive)){x=!0,l.arm(m?1:D<=h.sol?3:D<=h.sol+2?2:1),setTimeout(()=>l.win(m?1:D<=h.sol?3:D<=h.sol+2?2:1),350);return}if(E<=0){x=!0;let tt=d.balls.filter(Z=>Z.alive).length;l.lose(i("balls_out"),{near:i(tt===1?"near_ball1":"near_balls",tt),revive:()=>{E+=5,x=!1,ht(!1)},reviveLabel:i("rev_moves")})}else p<=2&&zt(!0)},300)}l.controls([{label:t.undo+" "+i("undo"),id:"undo",onClick:()=>{if(y||x||!R.length)return;Ft();let H=R.pop();d=H.st,E=H.moves,D=Math.max(0,D-1),d.balls.forEach(O=>{Ct[O.id].visible=O.alive,Ct[O.id].scale.setScalar(1)}),ht(!1),l.save({st:d,moves:E,used:D})}},l.hintBtn(),{label:t.restart,onClick:l.restart}]),ht(!1);let ut=null,C=null,W=H=>{ut=H.clientX,C=H.clientY},S=H=>{if(ut===null)return;let O=H.clientX-ut,z=H.clientY-C;ut=null,!(Math.max(Math.abs(O),Math.abs(z))<24)&&J(Math.abs(O)>Math.abs(z)?[0,O>0?1:-1]:[z>0?1:-1,0])},st=H=>{let O={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[H.key];O&&(H.preventDefault(),J(O))};return c.addEventListener("pointerdown",W),window.addEventListener("pointerup",S),window.addEventListener("keydown",st),p<=2&&setTimeout(()=>zt(!0),500),l.assist&&!_&&setTimeout(()=>l.toast("\u{1F91D} "+i("assist_moves")),600),h.wall.some(H=>H>=2)&&!o.get("new_gate",!1)&&(o.set("new_gate",!0),setTimeout(()=>l.newThing("\u{1F6AA}",i("new_gate")),400)),{fitEl:X.box,hint:zt,canHint:()=>!y&&!x,destroy(){window.removeEventListener("pointerup",S),window.removeEventListener("keydown",st),X.destroy()}}}}var nu=["#ef4444","#3b82f6","#eab308","#10b981","#a855f7","#f97316","#ec4899","#06b6d4","#84cc16","#6366f1","#f43f5e","#14b8a6"],il=.74,sl=.6;function iu({T:i,IC:t}){return function(n,s,r){let o=r.W,a=r.H,c=r.pieces,l=c.map(()=>null),h=new Array(o*a).fill(-1),f=0,u=!1,p=null,m=(C,W,S)=>c[C].cells.every(([st,H])=>{let O=W+st,z=S+H;return O>=0&&z>=0&&O<o&&z<a&&r.mask[z*o+O]&&h[z*o+O]<0}),_=(C,W,S)=>{l[C]=[W,S],c[C].cells.forEach(([st,H])=>{h[(S+H)*o+W+st]=C})},g=C=>{l[C]&&(c[C].cells.forEach(([W,S])=>{h[(l[C][1]+S)*o+l[C][0]+W]=-1}),l[C]=null)},d=s.load();d&&d.pos&&d.pos.length===c.length&&d.pos.forEach((C,W)=>{C&&m(W,C[0],C[1])&&_(W,C[0],C[1])});let E=()=>s.save({pos:l}),y=On(),x=c.map(C=>{let W=0,S=0;return C.cells.forEach(([st,H])=>{W=Math.max(W,st+1),S=Math.max(S,H+1)}),[W,S]}),D=o+.4;function A(){let C=[],W=0,S=0,st=0;return c.forEach((H,O)=>{let[z,tt]=x[O],Z=z*il,w=tt*il;W>0&&W+Z>D-.3&&(W=0,S+=st+.35,st=0),C[O]=[W,S],W+=Z+.4,st=Math.max(st,w)}),{slots:C,depth:S+st}}let R=A(),L=Math.max(1.6,R.depth+.8),b=a+.8+L+.4,v=Math.min(Math.min(innerWidth,540)-24,420),I=Math.round(v*Math.max(1.15,Math.min(1.75,b/(o+1)*.92))),X=Ye(n,{width:v,height:I,bg:null,env:.45,exposure:1,fov:34}),{scene:V}=X;en(V,40,.3,-.4);let q=-b/2,lt=-o/2,Y=q+.4,xt=Tt.matte("#fff",{map:$e("#8b5a2b","#5a3615",21,[2,2]),roughness:.55}),rt=Tt.matte("#fff",{map:$e("#5e3a1a","#3a220e",22,[2,2]),roughness:.75});V.add(at(Ht(o+.6,.4,a+.6,.14),xt,[0,-.2,Y+a/2]));for(let C=0;C<a;C++)for(let W=0;W<o;W++){let S=C*o+W,st=lt+W+.5,H=Y+C+.5;r.mask[S]?V.add(at(Ht(.9,.06,.9,.06),rt,[st,0,H],{cast:!1})):V.add(at(Ht(1,.18,1,.04),xt,[st,.07,H]))}let vt=Y+a+.8;V.add(at(Ht(D+.4,.2,L,.12),Tt.matte("#f4e4c4",{roughness:.5}),[0,-.1,vt+L/2])),Ze(V,{color:"#fff1dc",intensity:2.6,pos:[-5,11,4],size:Math.max(o,b)*.7}),V.add(new ke("#fff6e8","#b08a5e",.35)),X.fit(o+.8,b,{el:60,target:[0,0,.1],margin:1.03});let yt=c.map((C,W)=>{let S=new de,st=Tt.plastic(nu[C.c]);return C.cells.forEach(([H,O])=>S.add(at(Ht(.88,.36,.88,.12,3),st,[H+.5,.18,O+.5]))),S.traverse(H=>{H.userData.i=W}),V.add(S),S});function ct(C,W){let S=yt[C],st,H;if(l[C])st=new N(lt+l[C][0],.03,Y+l[C][1]),H=1;else{let[tt,Z]=R.slots[C];st=new N(-D/2+.3+tt,.02,vt+.4+Z),H=il}if(W||y){S.position.copy(st),S.scale.setScalar(H);return}let O=S.position.clone(),z=S.scale.x;X.animate(180,tt=>{S.position.lerpVectors(O,st,tt),S.scale.setScalar(z+(H-z)*tt)})}function Et(C){yt.forEach((W,S)=>{(!p||p.i!==S)&&ct(S,C)}),s.status(i("blocks_left","<b>"+c.filter((W,S)=>!l[S]).length+"</b>")),X.request()}function Ct(){u||!c.every((C,W)=>l[W])||(u=!0,s.sfx("win"),y||X.animate(600,C=>{let W=Math.sin(C*Math.PI);yt.forEach(S=>{S.position.y=.03+W*.25})}),s.arm(f<=1?3:f<=5?2:1),setTimeout(()=>s.win(f<=1?3:f<=5?2:1),700))}window.__jcTest&&(window.__jcTest.blocks={view:X,groups:yt,P:c,pos:l,bx:lt,bz:Y,LIFT:sl});let K=X.el;K.addEventListener("pointerdown",C=>{if(u)return;let W=X.pick(C,yt);if(!W)return;C.preventDefault(),s.play();let S=W.object.userData.i,st=yt[S],H=X.ground(C,.2);if(!H)return;!!l[S]&&(g(S),f++);let z=st.scale.x,tt=new N((H.x-st.position.x)/z,0,(H.z-st.position.z)/z);p={i:S,local:tt},st.scale.setScalar(1),s.sfx("tap"),zt(C),Et(),K.setPointerCapture&&K.setPointerCapture(C.pointerId)});let ht=new He({color:"#ffffff",transparent:!0,opacity:.55,depthWrite:!1}),Mt=new de;V.add(Mt),Mt.visible=!1;function gt(C){let W=yt[C],S=X.camera.position,st=(S.y-.03)/(S.y-W.position.y),H=S.x+(W.position.x-S.x)*st-lt,O=S.z+(W.position.z-S.z)*st-Y,z=null,tt=1e9,Z=Math.round(H),w=Math.round(O);for(let M=-1;M<=1;M++)for(let P=-1;P<=1;P++){let B=Z+P,G=w+M;if(!m(C,B,G))continue;let Q=(B-H)**2+(G-O)**2;Q<tt&&Q<1.1&&(tt=Q,z=[B,G])}return z}function Ft(C,W){if(!W){Mt.visible&&(Mt.visible=!1);return}Mt.userData.i!==C&&(Mt.clear(),Mt.userData.i=C,ht.color.set(nu[c[C].c]),c[C].cells.forEach(([S,st])=>Mt.add(at(Ht(.86,.05,.86,.05),ht,[S+.5,.06,st+.5],{cast:!1})))),Mt.position.set(lt+W[0],0,Y+W[1]),Mt.visible=!0}function zt(C){if(!p)return;let W=X.ground(C,sl);if(!W)return;yt[p.i].position.set(W.x-p.local.x,sl,W.z-p.local.z-.6);let st=gt(p.i),H=st?st[0]+","+st[1]:"";H!==p.k&&(p.k=H,Ft(p.i,st),st&&s.buzz(4)),X.request()}function J(C){if(!p)return;C&&C.type==="pointerup"&&zt(C);let W=p.i;p=null,Mt.visible=!1;let S=gt(W);S?(_(W,S[0],S[1]),s.sfx("note",Math.min(6,c.filter((st,H)=>l[H]).length)),s.buzz(10)):s.sfx("bad"),E(),Et(),Ct()}K.addEventListener("pointermove",zt),K.addEventListener("pointerup",J),K.addEventListener("pointercancel",J);function ut(){if(u)return;let C=window.jcBlockHint(c,l);if(!C)return!1;let W=C[0],[S,st]=C[1];g(W),c[W].cells.forEach(([H,O])=>{let z=h[(st+O)*o+S+H];z>=0&&g(z)}),_(W,S,st),E(),Et(),Ct()}return s.controls([s.hintBtn(),{label:t.restart,onClick:s.restart}]),Et(!0),s.guided&&!u&&setTimeout(()=>{let C=yt.findIndex((st,H)=>!l[H]);if(C<0)return;let W=new fn().setFromObject(yt[C]),S=W.getCenter(new N);vs(X,S,[-1,0])},300),s.guided&&setTimeout(()=>s.toast(window.jcTip?jcTip("blocks"):i("blocks_help"),4200),500),{fitEl:X.box,hint:ut,canHint:()=>!u,destroy(){K.removeEventListener("pointermove",zt),K.removeEventListener("pointerup",J),X.destroy()}}}}var Po=1.12;function su({T:i,IC:t,g:e}){let n=e("stMove"),s=e("stDepartIdx"),r=e("stHint"),o=e("PAL"),a=e("store"),c=e("SDK"),l=e("SYM");return function(f,u,p){let m=p.caps.slice(),_=p.T,g=p.sched,d={sid:p.sid.map(F=>F.slice()),next:0},E=null,y=!1,x=!1,D=0,A=null,R=[],L=u.level<=2,b=u.level>=15,v=L||u.daily?999:2,I=!1,X=F=>{if(!F.length)return 0;let it=F[F.length-1],_t=0;for(let bt=F.length-1;bt>=0&&F[bt]===it;bt--)_t++;return _t},V=d.sid.map(F=>F.map((it,_t)=>b&&_t<F.length-Math.max(X(F),2))),q=u.load();if(q&&q.caps&&q.caps.length>=m.length){for(;m.length<q.caps.length;)m.push(q.caps[m.length]);d=q.st,V=q.hid,D=q.moves,v=q.undoLeft,I=q.spare}let lt=()=>u.save({st:d,hid:V,moves:D,undoLeft:v,spare:I,caps:m}),Y=On(),xt=Math.max(...p.caps,_),rt=p.caps.length+(L?0:1),vt=xt*Po+.9,yt=Math.min(Math.min(innerWidth,540)-24,420),ct=Math.round(yt*Math.max(.95,Math.min(1.45,(rt*1.1+.8)/(vt+.8)*1.05))),Et=document.createElement("div");Et.className="sched",Et.style.margin="0 0 10px";let Ct=Ye(f,{width:yt,height:ct,bg:null,env:.5,exposure:1,fov:34});Ct.box.style.height="auto",Ct.box.insertBefore(Et,Ct.el);let{scene:K}=Ct;en(K,40,.3,-.12);let ht=Tt.matte("#fff",{map:$e("#6d4a30","#3f2a1a",4)}),Mt=Tt.metal("#9aa2ad",{roughness:.35}),gt=Tt.matte("#fff",{map:an("#7d776e",["#5f5a52","#99938a","#6c665e","#b0aaa0"],9,[6,1],9e3)}),Ft=-vt/2,zt=-((rt-1)*1.1)/2,J=F=>zt+F*1.1,ut=new de;K.add(ut);let C=[],W=[],S=new He({visible:!1});function st(){K.remove(ut),ut=new de,K.add(ut),C.length=0,W.length=0,m.forEach((F,it)=>{let _t=J(it),bt=F*Po+.5,Yt=Ft+.35+bt/2,se=at(Ht(bt+.2,.12,.88,.04),gt,[Yt,.06,_t]);se.userData.s=it,ut.add(se),C.push(se);let ce=Math.round(bt/.25);for(let nn=0;nn<ce;nn++)ut.add(at(Ht(.12,.06,.78,.02),ht,[Ft+.35+.1+nn*.25,.14,_t],{cast:!1}));for(let nn of[-.24,.24])ut.add(at(new _e(bt,.07,.05),Mt,[Yt,.2,_t+nn]));ut.add(at(Ht(.18,.4,.7,.05),Tt.paint(it>=p.caps.length?"#64748b":"#c0392b"),[Ft+.2,.3,_t]));let ue=at(new Be(.09,12,8),Tt.glow("#22c55e",1.4),[Yt+bt/2+.05,.55,_t-.4],{cast:!1});ut.add(ue),ut.add(at(new be(.03,.03,.5,8),Tt.metal("#3a3f48"),[Yt+bt/2+.05,.28,_t-.4]));let ye=at(Ht(bt+.34,.02,1,.06),Tt.glow("#ffc533",.9),[Yt,.005,_t],{cast:!1});ye.visible=!1,ut.add(ye),se.userData.ring=ye;let Fe=new Qt(new _e(bt+.5,1.25,1.06),S);Fe.position.set(Yt,.6,_t),Fe.userData.s=it,ut.add(Fe),W.push(Fe)})}let H=new de;K.add(H);let O=Tt.metal("#2a2d33",{roughness:.45}),z=Tt.metal("#3a3f48",{roughness:.5}),tt=new Pe({color:"#1e2633",roughness:.1,clearcoat:1}),Z=new be(.11,.11,.06,18);function w(F){let it=new de;it.add(at(Ht(1.02,.46,.66,.08,3),Tt.paint(F),[0,.48,0])),it.add(at(Ht(1.06,.09,.72,.04),Tt.paint(new ee(F).multiplyScalar(.55)),[0,.74,0])),it.add(at(Ht(.96,.1,.5,.04),z,[0,.22,0]));for(let _t of[-.3,.3])for(let bt of[-.24,.24])it.add(at(Z,O,[_t,.24,bt],{rot:[Math.PI/2,0,0]}));for(let _t of[-.25,0,.25])it.add(at(Ht(.16,.14,.02,.02),tt,[_t,.56,.335],{cast:!1}));return it}let M=F=>Ft+.35+.25+Po/2+F*Po,P=[];function B(){for(;H.children.length;)H.remove(H.children[0]);P=d.sid.map((F,it)=>F.map((_t,bt)=>{let Yt=V[it]&&V[it][bt],se=w(Yt?"#64748b":o[_t]);if(se.position.set(M(bt),.1,J(it)),!Yt&&Li()){let ce=vn(_t,.58);ce.position.set(0,1.02,0),se.add(ce)}return H.add(se),se}))}function G(){Et.innerHTML="<span>"+i("st_board")+":</span>"+g.map((_t,bt)=>'<span class="chip'+(bt<d.next?" gone":bt===d.next?" cur":"")+'" style="--col:'+o[_t]+'"><i class="sym">'+l[_t]+"</i></span>").join(""),C.forEach((_t,bt)=>{_t.userData.ring.visible=E===bt||A&&(A[0]===bt||A[1]===bt)}),d.sid.forEach((_t,bt)=>{let Yt=E===bt?X(_t):0;_t.forEach((se,ce)=>{let ue=P[bt]&&P[bt][ce];ue&&(ue.position.y=ce>=_t.length-Yt?.32:.1)})}),u.status(i("st_status","<b>"+D+"</b>","<b>"+d.next+"</b>",g.length));let F=u.button("undo");F&&(F.innerHTML=Q(),F.disabled=!R.length||y,F.classList.toggle("ad",v===0));let it=u.button("spare");it&&(it.disabled=I||y||x),Ct.request()}let Q=()=>t.undo+" "+(v>=999?i("undo"):v>0?i("undo")+' <span class="cost">'+v+"</span>":'<span class="cost">\u{1F3AC} +3</span>');function Dt(F){return y||x?!1:(A=r(d,m,_,g,6e4),!A&&!F&&u.toast(i("nosolve")),G(),!!A)}function It(){for(let F=0;F<m.length;F++)for(let it=0;it<m.length;it++)if(n(d.sid,m,F,it))return!0;return!1}function Ot(){if(y=!1,G(),lt(),St!==null&&!x){let F=St;St=null,setTimeout(()=>Wt(F),0)}if(d.next>=g.length){x=!0;let F=p.opt||D;u.arm(D<=F?3:D<=F+3?2:1),setTimeout(()=>u.win(D<=F?3:D<=F+3?2:1),300);return}if(!It()){x=!0;let F={near:i("near_st",g.length-d.next)};v>0&&(F.undo=()=>{x=!1,pt()}),I?v===0&&(F.revive=()=>{x=!1,v+=3,pt()},F.reviveLabel=i("rev_undo")):(F.revive=()=>{x=!1,mt()},F.reviveLabel=i("rev_spare")),setTimeout(()=>u.lose(i("st_dead"),F),400);return}L&&Dt(!0)}function te(){if(d.next>=g.length)return Ot();let F=s(d.sid,_,g[d.next]);if(F<0)return Ot();y=!0,setTimeout(()=>{u.sfx("note",d.next),u.sfx("train"),u.buzz(25)},180);let it=P[F].slice(),_t=it.map(bt=>bt.position.x);Ct.animate(Y?1:650,bt=>{it.forEach((Yt,se)=>{Yt.position.x=_t[se]+bt*bt*10})},{instant:Y,done:()=>{d={sid:d.sid.map((bt,Yt)=>Yt===F?[]:bt),next:d.next+1},V[F]=[],B(),G(),te()}})}let St=null;function Wt(F){if(x)return;if(y){St=F;return}if(u.play(),E===null){if(!d.sid[F].length)return;E=F,u.sfx("tap"),G();return}if(E===F){E=null,G();return}let it=n(d.sid,m,E,F);if(!it){E=d.sid[F].length?F:null,u.sfx("bad"),G(),jt(F);return}A=null,u.sfx("move"),u.buzz(8),R.push({st:{sid:d.sid.map(ce=>ce.slice()),next:d.next},moves:D,hid:V.map(ce=>ce.slice())});let _t=E,bt=d.sid[_t].length-it[_t].length,Yt=d.sid[F].length,se=P[_t].slice(-bt).map(ce=>ce.position.clone());d={sid:it,next:d.next},V[F]=V[F].concat(new Array(bt).fill(!1));{let ce=d.sid[_t];V[_t]=V[_t].slice(0,ce.length);let ue=X(ce);for(let ye=ce.length-ue;ye<ce.length;ye++)V[_t][ye]=!1}if(D++,E=null,B(),G(),Y)setTimeout(te,60);else{let ce=P[F].slice(Yt),ue=ce.map(ye=>ye.position.clone());ce.forEach((ye,Fe)=>{let nn=se[se.length-1-Fe]||se[0];ye.position.copy(nn),ye.position.y=.32}),y=!0,Ct.animate(300,ye=>{ce.forEach((Fe,nn)=>{Fe.position.lerpVectors(se[se.length-1-nn]||se[0],ue[nn],ye),Fe.position.y=.1+Math.sin(ye*Math.PI)*.6})},{ease:"inOut",done:()=>{y=!1,setTimeout(te,60)}})}}function jt(F){if(Y)return;let it=P[F]||[];Ct.animate(300,_t=>{it.forEach((bt,Yt)=>{bt.position.x=M(Yt)+Math.sin(_t*Math.PI*6)*.06*(1-_t)})})}function pt(){if(y||!R.length)return;if(v<=0){c.rewarded("undo").then(it=>{it?(v+=3,G(),lt()):u.toast(i("ad_none"))});return}let F=R.pop();for(d=F.st;d.sid.length<m.length;)d.sid.push([]);for(D=F.moves,V=F.hid;V.length<m.length;)V.push([]);v<999&&v--,E=null,x=!1,A=null,B(),G(),lt(),L&&Dt(!0)}function mt(){I||(I=!0,m.push(Math.max(2,_-1)),d.sid.push([]),V.push([]),st(),B(),G(),lt(),u.sfx("drop"))}let Bt=null,Rt=F=>{Bt={x:F.clientX,y:F.clientY}},qt=F=>{if(!Bt)return;let it=Math.hypot(F.clientX-Bt.x,F.clientY-Bt.y);if(Bt=null,it>24)return;let _t=Ct.pick(F,W);_t&&Wt(_t.object.userData.s)};Ct.el.addEventListener("pointerdown",Rt),Ct.el.addEventListener("pointerup",qt);let k=F=>{let it=+F.key;it>=1&&it<=m.length&&Wt(it-1),(F.key==="z"||F.key==="Backspace")&&(F.preventDefault(),pt())};window.addEventListener("keydown",k);let Pt=[{label:Q(),id:"undo",onClick:pt},u.hintBtn()];return L||Pt.push({label:t.film+" "+i("spare"),cls:"ad",id:"spare",onClick:()=>{!I&&!y&&!x&&c.rewarded("spare").then(F=>F?mt():u.toast(i("ad_none")))}}),Pt.push({label:t.restart,onClick:u.restart}),u.controls(Pt),Ze(K,{color:"#ffd2a0",intensity:3.4,pos:[-7,8,5],size:Math.max(vt,rt*1.1)*.7}),K.add(new ke("#ffe2c4","#6a4a30",.5)),Ct.fit(vt+.4,rt*1.1+.3,{el:58,target:[0,0,.1],margin:1.04}),st(),B(),G(),L&&setTimeout(()=>Dt(!0),500),b&&!a.get("new_hid",!1)&&(a.set("new_hid",!0),setTimeout(()=>u.newThing("\u2753",i("new_hid")),400)),{fitEl:Ct.box,hint:Dt,canHint:()=>!y&&!x,destroy(){window.removeEventListener("keydown",k),Ct.destroy()}}}}function ru({T:i,IC:t,g:e}){let n=e("REG");return function(r,o,a){let c=a.N,l=o.level<=2,h=new Array(c*c).fill(!1),f=new Array(c*c).fill(!1),u="lh",p=!1,m=0,_=-1,g=!1,d=o.load();d&&(d.lh.forEach((J,ut)=>{h[ut]=J}),d.mk.forEach((J,ut)=>{f[ut]=J}),m=d.errs);let E=()=>o.save({lh:h,mk:f,errs:m}),y=J=>J/c|0,x=J=>J%c,D=(J,ut)=>J===ut?null:y(J)===y(ut)?"lc_row":x(J)===x(ut)?"lc_col":a.reg[J]===a.reg[ut]?"lc_bay":Math.abs(y(J)-y(ut))<=1&&Math.abs(x(J)-x(ut))<=1?"lc_touch":null,A=Math.min(Math.min(innerWidth,540)-24,420),R=Math.round(A*1.02),L=Ye(r,{width:A,height:R,bg:null,env:.35,exposure:1.15,fov:34}),{scene:b}=L;en(b,40,.45,-.3);let v=c/2;b.add(at(Ht(c+.5,.55,c+.5,.18),Tt.matte("#fff",{map:an("#5c6270",["#474c58","#6e7584","#3c404a"],42,[3,3],9e3)}),[0,-.05,0]));let I=an("#ffffff",["#e6e6e6","#f4f4f4","#d8d8d8"],50,[1,1],900,128),X=[],V=[],q=[],lt=[],Y=Tt.paint("#f4f1ea"),xt=Tt.paint("#d63a30"),rt=Tt.metal("#2d313a",{roughness:.5}),vt=Tt.matte("#3a3f4c",{roughness:.7});for(let J=0;J<c*c;J++){let ut=-v+x(J)+.5,C=-v+y(J)+.5,W=new ee(n[a.reg[J]%n.length]).offsetHSL(0,.25,-.1);lt[J]=W;let S=at(Ht(.97,.14,.97,.05),new ve({color:W.clone(),roughness:.75,map:I}),[ut,.3,C]);S.userData.k=J,b.add(S),X.push(S);let st=new de;st.add(at(new be(.15,.2,.66,20),Y,[0,.33,0]));for(let z of[.18,.47])st.add(at(new be(.18-z*.06,.19-z*.06,.1,20),xt,[0,z,0]));st.add(at(new be(.2,.2,.03,20),rt,[0,.68,0]));let H=at(new be(.11,.11,.15,16),Tt.glow("#ffd36b",1.2),[0,.77,0],{cast:!1});st.add(H),st.add(at(new $n(.15,.16,20),xt,[0,.93,0])),st.position.set(ut,.37,C),st.scale.setScalar(1.3),st.visible=!1,st.userData.lamp=H,b.add(st),V.push(st);let O=new de;for(let z of[Math.PI/4,-Math.PI/4])O.add(at(Ht(.5,.06,.1,.03),vt,[0,0,0],{rot:[0,z,0]}));O.position.set(ut,.4,C),O.visible=!1,b.add(O),q.push(O)}let yt=Tt.matte("#2c3039",{roughness:.8});for(let J=0;J<c*c;J++){let ut=-v+x(J)+.5,C=-v+y(J)+.5;x(J)<c-1&&a.reg[J]!==a.reg[J+1]&&b.add(at(Ht(.08,.2,1.02,.03),yt,[ut+.5,.42,C])),y(J)<c-1&&a.reg[J]!==a.reg[J+c]&&b.add(at(Ht(1.02,.2,.08,.03),yt,[ut,.42,C+.5]))}let ct=at(new Fn(.4,.04,8,32),Tt.glow("#ffc533",1.6),[0,.4,0],{rot:[-Math.PI/2,0,0],cast:!1});ct.visible=!1,b.add(ct);let Et=[];for(let J=0;J<c;J++){let ut=new hi("#ffcf6b",0,2.6,1.8);b.add(ut),Et.push(ut)}Ze(b,{color:"#b9c8ff",intensity:1.6,pos:[-6,12,4],size:c*.7}),b.add(new ke("#7f92de","#0b1530",.6)),L.fit(c+.6,c+.6,{el:62,target:[0,0,.1],margin:1.04});let Ct=new ee("#0b1530");function K(){let J=new Set,ut=new Set;for(let S=0;S<c*c;S++)if(h[S])for(let st=0;st<c*c;st++)st!==S&&D(S,st)&&(h[st]?J.add(S):ut.add(st));let C=0;for(let S=0;S<c*c;S++){let st=X[S].material;st.color.copy(lt[S]),!h[S]&&(ut.has(S)||f[S])&&st.color.lerp(Ct,.45),st.emissive.set(J.has(S)?"#ff2a2a":"#000000"),st.emissiveIntensity=J.has(S)?.5:0,V[S].visible=h[S],q[S].visible=!h[S]&&f[S],V[S].userData.lamp.material.emissive.set(J.has(S)?"#ff3b30":"#ffd36b"),h[S]&&C<Et.length&&(Et[C].position.set(V[S].position.x,1.2,V[S].position.z),Et[C].intensity=p?3:1.6,C++)}for(;C<Et.length;C++)Et[C].intensity=0;_>=0?(ct.visible=!0,ct.position.set(X[_].position.x,.4,X[_].position.z),ct.material.emissive.set(g?"#ff3b30":"#ffc533")):ct.visible=!1;let W=h.filter(Boolean).length;return o.status(i("lights_count","<b>"+W+"</b>",c)+(J.size?' &nbsp; <span style="color:#dc2626">\u26A0</span>':"")),L.request(),{n:W,bad:J}}function ht(){if(p)return;_=-1;let J=h.findIndex((ut,C)=>ut&&a.sol[y(C)]!==x(C));if(J>=0)_=J,g=!0;else{let ut=1e9;for(let C=0;C<c;C++){let W=C*c+a.sol[C];if(h[W])continue;let S=a.reg[W],st=0;for(let H=0;H<c*c;H++)a.reg[H]===S&&!h[H]&&st++;st<ut&&(ut=st,_=W)}g=!1}K()}function Mt(J){if(p)return;if(o.play(),h[J]){h[J]=!1,o.sfx("tap"),E(),_===J&&(_=-1),K(),l&&ht();return}if(u==="mark"){f[J]=!f[J],o.sfx("tap"),K(),E();return}h[J]=!0,f[J]=!1,_===J&&(_=-1);let ut=null;for(let st=0;st<c*c;st++)if(h[st]){let H=D(J,st);if(H){ut=H;break}}let C=V[J];C.scale.set(1.3,.01,1.3),L.animate(260,st=>{C.scale.y=Math.max(.01,st*1.3)},{ease:"back"});let{n:W,bad:S}=K();if(ut?(m++,o.mistake(),o.sfx("bad"),o.buzz(40),o.toast(i(ut),1800)):(o.sfx("note",W-1),o.buzz(12)),E(),W===c&&S.size===0){p=!0,_=-1,K(),o.arm(m===0?3:m<=2?2:1),setTimeout(()=>o.win(m===0?3:m<=2?2:1),1e3);return}l&&!ut&&setTimeout(ht,300)}L.el.addEventListener("click",J=>{let ut=L.pick(J,X.concat(V,q));if(!ut)return;let C=ut.object;for(;C&&C.userData.k==null&&C.parent;)C=C.parent;let W=C.userData.k!=null?C.userData.k:gt(ut.point);Mt(W)});let gt=J=>Math.max(0,Math.min(c-1,Math.floor(J.z+v)))*c+Math.max(0,Math.min(c-1,Math.floor(J.x+v))),Ft=()=>{let J=o.button("mode");J&&(J.innerHTML=i(u==="lh"?"mode_lh":"mode_x"),J.classList.toggle("acc",u==="mark"))},zt=J=>{(J.key==="x"||J.key==="m")&&(u=u==="lh"?"mark":"lh",Ft())};return window.addEventListener("keydown",zt),o.controls([{label:"",id:"mode",onClick:()=>{u=u==="lh"?"mark":"lh",Ft(),o.sfx("tap")}},o.hintBtn(),{label:t.restart,onClick:o.restart}]),Ft(),K(),l&&setTimeout(ht,500),{fitEl:L.box,hint:ht,canHint:()=>!p,destroy(){window.removeEventListener("keydown",zt),L.destroy()}}}}var rl=["#ef4444","#3b82f6","#eab308","#10b981","#a855f7","#f97316","#ec4899","#06b6d4","#84cc16","#6366f1","#f43f5e","#14b8a6"];function ou({T:i,IC:t}){return function(n,s,r){let o=r.N,a=r.sol.length,c=new Array(o*o).fill(-1);r.sol.forEach((O,z)=>{c[O[0]]=z,c[O[O.length-1]]=z});let l=r.sol.map(()=>[]),h=0,f=!1,u=-1,p=-1,m=s.load();m&&m.p&&m.p.length===a&&(l=m.p,h=m.s||0);let _=Math.min(Math.min(innerWidth,540)-24,420),g=Math.round(_*1.02),d=Ye(n,{width:_,height:g,bg:null,env:.3,exposure:1.1,fov:34}),{scene:E}=d;en(E,40,.5,-.25);let y=o/2,x=.48;E.add(at(Ht(o+.5,.4,o+.5,.16),Tt.paint("#c9a24a",{metalness:.6,roughness:.3}),[0,.05,0])),E.add(at(Ht(o+.2,.06,o+.2,.08),Tt.matte("#fff",{map:an("#2c2068",["#251a5a","#36297a","#1f164e"],62,[3,3],16e3),roughness:1}),[0,.27,0]));let D=O=>new N(-y+O%o+.5,x,-y+(O/o|0)+.5),A=[];for(let O=0;O<o*o;O++){let z=D(O),tt=at(Ht(.9,.03,.9,.08),new ve({color:"#241b5c",roughness:.95,emissive:"#000"}),[z.x,.31,z.z],{cast:!1});E.add(tt),A.push(tt)}let R=Tt.metal("#d8b35a",{roughness:.3}),L=[];for(let O=0;O<o*o;O++)if(c[O]>=0){let z=rl[c[O]],tt=D(O),Z=new de,w=at(new Be(.33,28,20),new Pe({color:z,emissive:z,emissiveIntensity:.35,roughness:.3,clearcoat:1}),[0,0,0]);w.scale.set(1,.85,1),Z.add(w),Z.add(at(new be(.14,.17,.08,18),R,[0,.3,0])),Z.add(at(new be(.17,.14,.08,18),R,[0,-.3,0])),Z.position.set(tt.x,.78,tt.z),E.add(Z),L.push({k:O,ball:w})}let b=new de;E.add(b);let v=new be(.1,.1,1,14),I=new Be(.1,14,10),X=rl.map(O=>[new ve({color:O,emissive:O,emissiveIntensity:.45,roughness:.35}),new ve({color:O,emissive:O,emissiveIntensity:1.3,roughness:.3})]);Ze(E,{color:"#9aa8ff",intensity:1.2,pos:[-5,12,5],size:o*.7}),E.add(new ke("#6a5cc8","#140e30",.6)),d.fit(o+.6,o+.6,{el:62,target:[0,0,.1],margin:1.04});let V=()=>{let O=new Array(o*o).fill(-1);return l.forEach((z,tt)=>z.forEach(Z=>{O[Z]=tt})),O},q=O=>{let z=l[O];return z.length>=2&&c[z[0]]===O&&c[z[z.length-1]]===O&&z[0]!==z[z.length-1]};function lt(){for(;b.children.length;)b.remove(b.children[0]);let O=V();A.forEach((Z,w)=>{let M=O[w];Z.material.emissive.set(M>=0?rl[M]:"#000"),Z.material.emissiveIntensity=M>=0?.1:0}),l.forEach((Z,w)=>{if(Z.length<2)return;let M=X[w][q(w)?1:0];for(let P=0;P<Z.length-1;P++){let B=D(Z[P]),G=D(Z[P+1]),Q=at(v,M,[(B.x+G.x)/2,x,(B.z+G.z)/2],{cast:!1});B.x!==G.x?Q.rotation.z=Math.PI/2:Q.rotation.x=Math.PI/2,b.add(Q)}Z.forEach(P=>b.add(at(I,M,D(P).toArray(),{cast:!1})))}),L.forEach(({k:Z,ball:w})=>{w.material.emissiveIntensity=q(c[Z])?1.1:.35});let z=O.filter(Z=>Z>=0).length,tt=l.filter((Z,w)=>q(w)).length;s.status(i("flow_status","<b>"+tt+"</b>",a,Math.round(100*z/(o*o)))),d.request()}let Y=Date.now(),xt=Y,rt=!1,vt=!1,yt=!1,ct=!1,Et=null,Ct=0,K=(O,z)=>{try{window.jcEv&&window.jcEv(O,Object.assign({game:"flow",mode:s.daily?"daily":"level",level:s.level,ms:Date.now()-Y,view:"3d"},z||{}))}catch{}},ht=O=>{let z=r.sol[O],tt=z[0],Z=z[1];Et&&Et.remove(),Et=vs(d,D(tt).clone().setY(.5),[(Z/o|0)-(tt/o|0),Z%o-tt%o])};function Mt(){clearInterval(Ct);let O=V(),z=A.filter((Z,w)=>O[w]<0),tt=0;Ct=setInterval(()=>{let Z=tt%2===0&&tt<8&&!f;z.forEach(w=>{w.material.emissive.set(Z?"#5b66d6":"#000"),w.material.emissiveIntensity=Z?.9:0}),d.request(),tt++>=8&&clearInterval(Ct)},320)}let gt=(r.demo||s.level<=3)&&!s.daily?setInterval(()=>{if(f||u>=0||Date.now()-xt<(r.demo?8e3:12e3))return;let O=l.findIndex((z,tt)=>!q(tt));O<0&&(O=l.findIndex((z,tt)=>z.length!==r.sol[tt].length)),!(O<0)&&(xt=Date.now(),ht(O),yt||(yt=!0,K("level_nudge",{line:O})))},1e3):0,Ft=()=>s.save({p:l,s:h});function zt(O){let z=d.ground(O,x);if(!z)return-1;let tt=Math.floor(z.x+y),Z=Math.floor(z.z+y);return tt<0||Z<0||tt>=o||Z>=o?-1:Z*o+tt}let J=(O,z)=>Math.abs(O%o-z%o)+Math.abs((O/o|0)-(z/o|0))===1,ut=O=>l.forEach((z,tt)=>{let Z=z.indexOf(O);Z>=0&&tt!==u&&(l[tt]=z.slice(0,Z))});window.__jcTest&&(window.__jcTest.flow={view:d,at:D});let C=d.el;C.addEventListener("pointerdown",O=>{if(xt=Date.now(),clearInterval(Ct),rt||(rt=!0,K("level_touch")),f)return;let z=zt(O);if(!(z<0)){if(O.preventDefault(),s.play(),c[z]>=0)u=c[z],l[u]=[z];else{let tt=V()[z];if(tt<0)return;u=tt,l[tt]=l[tt].slice(0,l[tt].indexOf(z)+1)}u!==p&&(h++,p=u),C.setPointerCapture&&C.setPointerCapture(O.pointerId),lt()}});let W=O=>{if(u<0||f)return;let z=zt(O);if(z<0)return;let tt=l[u],Z=tt[tt.length-1];if(z===Z)return;let w=tt.indexOf(z);if(w>=0){l[u]=tt.slice(0,w+1),lt();return}if(q(u))return;let M=window.jcFlowRoute?window.jcFlowRoute(o,Z,z,c,u,V()):J(z,Z)&&(c[z]<0||c[z]===u)?[z]:null;M&&(M.length>1&&!ct&&(ct=!0,K("line_assist",{cells:M.length})),M.forEach(P=>{ut(P),tt.push(P)}),s.sfx("tap"),xt=Date.now(),lt(),q(u)&&(s.sfx("note",Math.min(6,l.filter((P,B)=>q(B)).length)),s.buzz(10),vt||(vt=!0,K("level_line"))))};function S(){if(f)return;let O=l.every((z,tt)=>q(tt));O&&(r.demo||V().every(z=>z>=0))?(f=!0,s.sfx("win"),s.arm(h<=a?3:h<=Math.ceil(a*1.5)?2:1),setTimeout(()=>s.win(h<=a?3:h<=Math.ceil(a*1.5)?2:1),700)):O&&(s.toast(i("flow_fill"),2600),Mt(),xt=Date.now())}let st=()=>{u<0||(u=-1,Ft(),S())};C.addEventListener("pointermove",W),C.addEventListener("pointerup",st),C.addEventListener("pointercancel",st);function H(){if(f)return;let O=l.findIndex((tt,Z)=>JSON.stringify(tt)!==JSON.stringify(r.sol[Z])&&JSON.stringify(tt.slice().reverse())!==JSON.stringify(r.sol[Z]));if(O<0)return;let z=r.sol[O];z.forEach(tt=>l.forEach((Z,w)=>{let M=Z.indexOf(tt);M>=0&&w!==O&&(l[w]=Z.slice(0,M))})),l[O]=z.slice(),Ft(),lt(),S()}return s.controls([s.hintBtn(),{label:t.restart,onClick:s.restart}]),s.guided&&setTimeout(()=>{!rt&&!(l[0]&&l[0].length>1)&&ht(0)},300),lt(),s.guided&&setTimeout(()=>s.toast(window.jcTip?jcTip(r.demo?"flow1":"flow"):i("flow_help"),4200),500),{fitEl:d.box,hint:H,canHint:()=>!f,destroy(){clearInterval(gt),clearInterval(Ct),C.removeEventListener("pointermove",W),C.removeEventListener("pointerup",st),d.destroy()}}}}function au({T:i,IC:t,g:e}){let n=e("PAL"),s=e("store"),r=e("arykCheck"),o=e("maskColor"),a=e("fieldMask"),c=e("multi"),l=e("hearts");return function(f,u,p){let m=p.G,_=p.K,g=m.nodes,d=m.layers,E=m.edges,y=d.length,x=y<=3?150:y===4?118:98,D=40+x*(y-1)+46,A=g.map(pt=>({x:360*(pt.idx+.5)/pt.n,y:36+pt.layer*x})),R=new Set,L=3+(u.assist?1:0),b=!1,v=!1,I=0,X=0,V=u.load();V&&(V.gates.forEach(pt=>R.add(pt)),L=V.tries,I=V.fails);let q=()=>u.save({gates:[...R],tries:L,fails:I}),lt=u.level<=5,Y=u.level<=2,xt=On(),rt=1/60,vt=360*rt,yt=D*rt,ct=pt=>(pt-180)*rt,Et=pt=>(pt-D/2)*rt,Ct=Math.min(Math.min(innerWidth,540)-24,420),K=Math.round(Ct*Math.max(1,Math.min(1.45,(yt+.8)/(vt+.8)*.95))),ht=Ye(f,{width:Ct,height:K,bg:null,env:.6,exposure:1,fov:34}),{scene:Mt}=ht;en(Mt,40,.3,-.25),Mt.add(at(Ht(vt+.6,.5,yt+.4,.22),Tt.matte("#fff",{map:an("#d8b98a",["#c9a676","#e4caa0","#bf9a68"],72,[3,3],16e3)}),[0,0,0]));let gt=.25,Ft=(pt,mt)=>({x:A[pt].x,y:g[pt].layer===y-1&&mt?A[pt].y-20:A[pt].y}),zt=E.map(([pt,mt])=>{let Bt=Ft(pt,!1),Rt=Ft(mt,!0),qt=(Bt.y+Rt.y)/2;return new $s(new N(ct(Bt.x),0,Et(Bt.y)),new N(ct(Bt.x),0,Et(qt)),new N(ct(Rt.x),0,Et(qt)),new N(ct(Rt.x),0,Et(Rt.y)))}),J=Tt.matte("#8e6a40",{roughness:.95}),ut=[],C=[];zt.forEach((pt,mt)=>{let Bt=at(new Kn(pt,40,.22,10,!1),J.clone(),[0,gt-.005,0],{cast:!1});Bt.scale.y=.15,Mt.add(Bt),C.push(Bt);let Rt=new Qt(new Kn(pt,20,.36,6,!1),new He({visible:!1}));Rt.position.y=gt,Rt.userData.e=mt,Mt.add(Rt),ut.push(Rt)});let W=pt=>new Pe({color:pt,roughness:.05,clearcoat:1,transmission:.25,emissive:pt,emissiveIntensity:.2}),S=zt.map(pt=>{let mt=at(new Kn(pt,40,.14,10,!1),W("#2f8fe0"),[0,gt+.015,0],{cast:!1});return mt.scale.y=.2,mt.visible=!1,Mt.add(mt),mt}),st=Tt.matte("#fff",{map:$e("#9a6a3a","#5e3a1a",73)}),H=Tt.matte("#fff",{map:$e("#6e4824","#3e2610",74)}),O=zt.map(pt=>{let mt=pt.getPoint(.5),Bt=pt.getTangent(.5),Rt=Math.atan2(Bt.x,Bt.z),qt=new de;for(let Pt of[-.3,.3])qt.add(at(Ht(.1,.5,.1,.02),H,[Pt,.2,0]));let k=at(Ht(.58,.26,.08,.02),st,[0,.52,0]);return qt.add(k),qt.position.set(mt.x,gt,mt.z),qt.rotation.y=Rt,Mt.add(qt),qt.userData.plank=k,qt}),z=Tt.matte("#fff",{map:an("#9a9488",["#7f796e","#b0aa9c","#8a8478"],75,[2,1],3e3)}),tt={},Z={};g.forEach(pt=>{let mt=ct(A[pt.id].x),Bt=Et(A[pt.id].y);if(pt.layer===0){if(Mt.add(at(new be(.36,.4,.34,24,1,!0),z,[mt,gt+.12,Bt])),Mt.add(at(new Fn(.38,.06,8,24),z,[mt,gt+.29,Bt],{rot:[-Math.PI/2,0,0]})),Mt.add(at(new ds(.34,24),W(n[pt.idx]),[mt,gt+.2,Bt],{rot:[-Math.PI/2,0,0],cast:!1})),Mt.add(at(new be(.02,.02,.7,6),H,[mt+.3,gt+.55,Bt-.18])),Mt.add(at(new _e(.3,.2,.02),Tt.paint(n[pt.idx]),[mt+.46,gt+.78,Bt-.18])),Li()){let Rt=vn(pt.idx,.6);Rt.position.set(mt,gt+.55,Bt),Mt.add(Rt)}}else if(pt.layer===y-1){let Rt=p.fieldColor[pt.id],qt=a(Rt,p.mix),k=Et(A[pt.id].y+2);Mt.add(at(Ht(.98,.3,.7,.05),st,[mt,gt+.1,k]));let Pt=at(new _e(.84,.04,.56),new ve({color:"#4a3020",roughness:.95}),[mt,gt+.27,k],{cast:!1});Mt.add(Pt),Mt.add(at(Ht(1.02,.06,.74,.03),Tt.paint(n[Rt]),[mt,gt+.29,k]));let F=new de,it=Tt.plastic(n[Rt],{roughness:.5,clearcoat:.2});for(let _t of[-.24,0,.24])F.add(at(new Be(.1,12,8),it,[_t,0,0])),F.add(at(new $n(.05,.18,8),it,[_t+.04,.1,-.03]));if(F.position.set(mt,gt+.36,k),F.scale.setScalar(.55),Mt.add(F),c(qt)&&[0,1,2].filter(_t=>qt&1<<_t).forEach((_t,bt)=>Mt.add(at(new Be(.08,12,8),Tt.paint(n[_t]),[mt+(bt?.38:-.38),gt+.36,k+.26]))),Li()){let _t=vn(Rt,.5);_t.position.set(mt+.32,gt+.62,k-.1),Mt.add(_t)}Z[pt.id]={soil:Pt,sprouts:F}}else{let Rt=at(new be(.17,.17,.08,20),new ve({color:"#a88c5f",roughness:.8}),[mt,gt+.01,Bt],{cast:!1});Mt.add(Rt),tt[pt.id]=Rt}}),Ze(Mt,{color:"#fff3d6",intensity:2.8,pos:[-6,11,4],size:Math.max(vt,yt)*.7}),Mt.add(new ke("#d9f0ff","#8a6a40",.55)),ht.fit(vt+.6,yt+.4,{el:60,target:[0,0,.1],margin:1.04});let w=pt=>{let mt=o(pt,p.mix);return mt<0?"#6b4f33":n[mt]};function M(pt,mt){let Bt=g[pt];if(Bt.layer===y-1){let Rt=Z[pt];Rt.soil.material.color.set(mt?w(mt):"#4a3020"),mt&&b&&mt===a(p.fieldColor[pt],p.mix)&&(u.sfx("note",X++),xt||ht.animate(400,qt=>Rt.sprouts.scale.setScalar(.55+.6*qt),{ease:"back"})),mt||Rt.sprouts.scale.setScalar(.55)}else Bt.layer>0&&tt[pt].material.color.set(mt?w(mt):"#a88c5f");ht.request()}function P(pt,mt,Bt,Rt){let qt=S[pt],k=qt.geometry.index.count;qt.material.color.set(mt),qt.material.emissive.set(mt),qt.visible=!0;let Pt=Bt?.42:1;qt.geometry.setDrawRange(0,0),ht.animate(xt?1:520,F=>{qt.geometry.setDrawRange(0,Math.floor(k*F*Pt/6)*6)},{ease:"lin",instant:xt,done:Rt})}function B(){S.forEach(pt=>{pt.visible=!1}),g.forEach(pt=>M(pt.id,0))}function G(){O.forEach((pt,mt)=>{let Bt=R.has(mt),Rt=pt.userData.plank,qt=Rt.position.y,k=Bt?.1:.52;xt?Rt.position.y=k:ht.animate(160,Pt=>{Rt.position.y=qt+(k-qt)*Pt})})}function Q(){u.status(i("aryk_gates","<b>"+(_-R.size)+"</b>",_)+(lt?"":" &nbsp; "+l(L)));let pt=u.button("run");pt&&(pt.disabled=b||v)}function Dt(){C.forEach(mt=>{mt.material.emissive.set("#000"),mt.material.emissiveIntensity=0});let pt=u.button("run");pt&&pt.classList.remove("pulse"),ht.request()}function It(){if(Dt(),b||v)return;let pt=[...R].find(Rt=>!p.sol.includes(Rt)),mt=p.sol.find(Rt=>!R.has(Rt)),Bt=(Rt,qt)=>{C[Rt].material.emissive.set(qt),C[Rt].material.emissiveIntensity=.9,ht.request()};if(pt!==void 0&&(mt===void 0||R.size>=_))Bt(pt,"#ff3b30");else if(mt!==void 0)Bt(mt,"#ffc533");else{let Rt=u.button("run");Rt&&Rt.classList.add("pulse")}}function Ot(pt){if(!(b||v)){if(R.has(pt))R.delete(pt);else{if(R.size>=_){u.toast(i("aryk_full")),u.sfx("bad");return}R.add(pt)}B(),G(),Q(),u.sfx("tap"),u.buzz(8),q(),Y?It():Dt()}}let te={mix:"aryk_mix",dry:"aryk_dry",wrong:"aryk_wrong"};function St(){if(b||v)return;u.play(),Dt(),b=!0,X=0,B(),Q(),u.sfx("water");let pt=new Array(g.length).fill(0);d[0].forEach((Rt,qt)=>{pt[Rt]=1<<qt});let mt=0,Bt=()=>{if(mt>=y-1)return Wt(pt);let Rt=!1,qt=0;E.forEach(([k,Pt],F)=>{if(g[k].layer!==mt||!pt[k])return;Rt=!0,qt++;let it=w(pt[k]);R.has(F)?P(F,it,!0,()=>{qt--}):(pt[Pt]|=pt[k],P(F,it,!1,()=>{qt--}))}),setTimeout(()=>{d[mt+1].forEach(k=>M(k,pt[k])),mt++,Bt()},Rt?xt?40:540:0)};Bt()}function Wt(pt){let mt=r(m,pt,p.fieldColor,p.mix);if(!mt){v=!0,Q(),u.arm(I===0?3:I===1?2:1),setTimeout(()=>u.win(I===0?3:I===1?2:1),700);return}if(I++,lt||L--,q(),u.sfx("bad"),u.buzz(40),u.toast(i(te[mt]),2400),!lt&&L<=0){v=!0,Q();let Bt=0,Rt=0;g.forEach(qt=>{qt.layer===y-1&&(Rt++,pt[qt.id]===a(p.fieldColor[qt.id],p.mix)&&Bt++)}),setTimeout(()=>u.lose(i(te[mt]),{near:i("near_aryk",Bt,Rt),revive:()=>{L=1,v=!1,b=!1,Q()},reviveLabel:i("rev_try")}),1100);return}setTimeout(()=>{b=!1,Q(),Y&&It()},900)}ht.el.addEventListener("click",pt=>{let mt=ht.pick(pt,ut);mt&&Ot(mt.object.userData.e)});let jt=pt=>{pt.key==="Enter"&&St()};return window.addEventListener("keydown",jt),u.controls([{label:"\u25B6 "+i("run"),cls:"go",id:"run",onClick:St},{label:i("clear"),onClick:()=>{b||v||(R.clear(),B(),G(),Q(),Y?It():Dt())}},u.hintBtn(),{label:t.restart,onClick:u.restart}]),O.forEach((pt,mt)=>{pt.userData.plank.position.y=R.has(mt)?.1:.52}),Q(),ht.request(),Y&&setTimeout(It,500),p.mix&&!s.get("new_mix",!1)&&(s.set("new_mix",!0),setTimeout(()=>u.newThing("\u{1F3A8}",i("new_mix")),400)),{fitEl:ht.box,hint:It,canHint:()=>!b&&!v,destroy(){window.removeEventListener("keydown",jt),ht.destroy()}}}}var cu="#0f766e",rx="#5b3a1a";function ox(i,t,e,n,s){let r="nono"+(t?"v":"h")+i.join(".")+(e?1:0)+"_"+n.toFixed(2)+"x"+s.toFixed(2),o=i.length;return _n(r,512,(a,c)=>{a.clearRect(0,0,c,c),a.save(),a.scale(c/(n*100),c/(s*100)),a.fillStyle=e?cu:rx,a.textAlign="center",a.textBaseline="middle";let l=t?s*100/Math.max(o,1):n*100/Math.max(o,1);i.forEach((h,f)=>{let u=Math.min(54,l*(String(h).length>1?.62:.95));a.font="800 "+u+"px Manrope, Arial, sans-serif";let p=(f+.5)*l;t?a.fillText(String(h),n*100/2,s*100-(o-f-.5)*l):a.fillText(String(h),n*100-(o-f-.5)*l,s*100/2)}),a.restore()})}function lu({T:i,IC:t}){return function(n,s,r){let o=r.N,a=new Array(o*o).fill(0),c=1,l=0,h=!1,f=null,u=s.load();u&&u.g&&u.g.length===o*o&&(a=u.g,l=u.e||0);let p=Math.max(...r.rows.map(P=>P.length)),m=Math.max(...r.cols.map(P=>P.length)),_=1,g=Math.max(1,p*.5+.25),d=Math.max(1,m*.5+.25),E=g+o*_+.3,y=d+o*_+.3,x=Math.min(Math.min(innerWidth,540)-24,420),D=Math.round(x*Math.max(1,Math.min(1.3,y/E*1.02))),A=Ye(n,{width:x,height:D,bg:null,env:.8,exposure:1,fov:30}),{scene:R}=A;en(R,60,.25,-.2),R.add(at(Ht(E+.3,.3,y+.3,.14),Tt.matte("#fff",{map:$e("#8a5a32","#5c3a1c",33,[2,2])}),[0,-.15,0])),R.add(at(Ht(E,.06,y,.1),new Pe({color:"#fbf2e0",roughness:.35,clearcoat:.6}),[0,.02,0],{cast:!1}));let L=-E/2+.15+g,b=-y/2+.15+d,v=.06,I=P=>L+P%o*_+_/2,X=P=>b+(P/o|0)*_+_/2,V=()=>new He({transparent:!0,depthWrite:!1,toneMapped:!1}),q=r.rows.map((P,B)=>{let G=new Qt(new Je(g-.1,Math.min(.9,g-.1)),V());return G.rotation.x=-Math.PI/2,G.scale.set(1,.9/Math.min(.9,g-.1),1),G.position.set(L-g/2,v+.02,b+B*_+_/2),R.add(G),G}),lt=r.cols.map((P,B)=>{let G=new Qt(new Je(Math.min(.9,d-.1),d-.1),V());return G.rotation.x=-Math.PI/2,G.scale.set(.9/Math.min(.9,d-.1),1,1),G.position.set(L+B*_+_/2,v+.02,b-d/2),R.add(G),G}),Y=new Pe({color:"#fffaf0",roughness:.4,clearcoat:.4}),xt=_n("nonoX",128,(P,B)=>{P.fillStyle="#fffaf0",P.fillRect(0,0,B,B),P.strokeStyle="#8a5a32",P.lineWidth=B*.1,P.lineCap="round",P.beginPath(),P.moveTo(B*.28,B*.28),P.lineTo(B*.72,B*.72),P.moveTo(B*.72,B*.28),P.lineTo(B*.28,B*.72),P.stroke()}),rt=new Pe({color:"#ffffff",roughness:.45,map:xt}),vt=[],yt=[],ct=[];for(let P=0;P<o*o;P++){let B=at(Ht(_-.08,.06,_-.08,.025,2),Y,[I(P),v+.03,X(P)],{cast:!1});B.userData.k=P,R.add(B),vt.push(B);let G=at(Ht(_-.08,.22,_-.08,.08,3),new Pe({color:cu,roughness:.18,clearcoat:1,clearcoatRoughness:.05}),[I(P),v+.11,X(P)]);G.visible=!1,G.userData.k=P,R.add(G),yt.push(G);let Q=new Qt(new Je(_-.2,_-.2),rt);Q.rotation.x=-Math.PI/2,Q.position.set(I(P),v+.065,X(P)),Q.visible=!1,R.add(Q),ct.push(Q)}let Et=Tt.paint("#b91c1c"),Ct=Tt.matte("#d9c29a");for(let P=5;P<o;P+=5)R.add(at(new _e(.04,.03,o*_),Ct,[L+P*_,v+.02,b+o*_/2],{cast:!1})),R.add(at(new _e(o*_,.03,.04),Ct,[L+o*_/2,v+.02,b+P*_],{cast:!1}));let K=L-.05,ht=L+o*_+.05,Mt=b-.05,gt=b+o*_+.05;for(let[P,B,G,Q]of[[(K+ht)/2,Mt,ht-K,.06],[(K+ht)/2,gt,ht-K,.06],[K,(Mt+gt)/2,.06,gt-Mt],[ht,(Mt+gt)/2,.06,gt-Mt]])R.add(at(new _e(G,.05,Q),Et,[P,v+.02,B],{cast:!1}));Ze(R,{color:"#fff4e0",intensity:2.4,pos:[-4,12,5],size:Math.max(E,y)*.7}),R.add(new ke("#fff8ec","#a08060",.6)),A.fit(E+.3,y+.3,{el:70,target:[0,0,.05],margin:1.09});let Ft=P=>P.every(B=>a[B]===1==(r.sol[B]===1)),zt=[];function J(P,B,G,Q,Dt,It){let Ot=Q?"ok":"no",te=P.userData;te[Ot]||(te[Ot]=ox(B,G,Q,Dt,It),zt.push(te[Ot])),P.material.map!==te[Ot]&&(P.material.map=te[Ot],P.material.needsUpdate=!0)}function ut(){for(let B=0;B<o*o;B++)yt[B].visible=a[B]===1,vt[B].visible=a[B]!==1,ct[B].visible=a[B]===2;for(let B=0;B<o;B++){let G=[];for(let Q=0;Q<o;Q++)G.push(B*o+Q);J(q[B],r.rows[B],!1,Ft(G),g-.1,.9)}for(let B=0;B<o;B++){let G=[];for(let Q=0;Q<o;Q++)G.push(Q*o+B);J(lt[B],r.cols[B],!0,Ft(G),.9,d-.1)}let P=r.sol.filter((B,G)=>B&&a[G]!==1).length;s.status(i("nono_status","<b>"+P+"</b>")+(l?' &nbsp; <span style="color:#dc2626">\u2715'+l+"</span>":"")),A.request()}let C=()=>s.save({g:a,e:l});function W(){if(h||!r.sol.every((G,Q)=>!G||a[Q]===1))return;h=!0;for(let G=0;G<o*o;G++)r.sol[G]||(a[G]=0);let P=(o-1)/2,B=["#b91c1c","#1e3a8a","#d97706","#15803d"];yt.forEach((G,Q)=>{a[Q]===1&&G.material.color.set(B[Math.round(Math.max(Math.abs(Q%o-P),Math.abs((Q/o|0)-P)))%4])}),ut(),s.sfx("win"),s.arm(l===0?3:l<=2?2:1),setTimeout(()=>s.win(l===0?3:l<=2?2:1),1300)}function S(P,B){if(!(h||a[P]===B)){if(B===1&&r.sol[P]!==1)l++,s.mistake(),a[P]=2,s.sfx("bad"),s.buzz(40),s.toast(i("nono_wrong"),1200),f=null;else if(a[P]=B,s.sfx("tap"),B===1){let G=yt[P];G.scale.y=.2,A.animate(160,Q=>{G.scale.y=.2+.8*Q},{ease:"back"}),st(P)}C(),ut(),W()}}function st(P){let B=P%o,G=P/o|0,Q=[],Dt=[];for(let It=0;It<o;It++)Q.push(G*o+It),Dt.push(It*o+B);for(let It of[Q,Dt])if(Ft(It))for(let Ot of It)a[Ot]===0&&r.sol[Ot]!==1&&(a[Ot]=2)}let H=P=>{let B=A.ground(P,v);if(!B)return-1;let G=Math.floor((B.x-L)/_),Q=Math.floor((B.z-b)/_);return G<0||Q<0||G>=o||Q>=o?-1:Q*o+G},O=A.el,z=-1;O.addEventListener("pointerdown",P=>{if(h)return;let B=H(P);if(B<0)return;P.preventDefault(),s.play();let G=c===1?a[B]===1?0:1:a[B]===2?0:2;f=G,z=B,S(B,G),O.setPointerCapture&&O.setPointerCapture(P.pointerId)});let tt=P=>{if(f==null)return;let B=H(P);if(B<0){z=-1;return}if(B===z)return;let G=window.jcCells?window.jcCells(z<0?B:z,B,o):[B];for(let Q of G)f!=null&&(f===0||a[Q]===0)&&S(Q,f);z=B},Z=()=>{f=null,z=-1};O.addEventListener("pointermove",tt),O.addEventListener("pointerup",Z),O.addEventListener("pointercancel",Z);let w=()=>{let P=s.button("mode");P&&(P.innerHTML=c===1?"\u25A0 "+i("nono_fill"):"\u2715 "+i("nono_mark"),P.classList.toggle("acc",c===2))};function M(){if(h)return;let P=r.sol.findIndex((B,G)=>B&&a[G]!==1);P<0||(a[P]=1,st(P),C(),ut(),W())}return s.controls([{label:"",id:"mode",onClick:()=>{c=c===1?2:1,w(),s.sfx("tap")}},s.hintBtn(),{label:t.restart,onClick:s.restart}]),w(),ut(),s.guided&&setTimeout(()=>s.toast(window.jcTip?jcTip("nono"):i("nono_help"),4200),500),{fitEl:A.box,hint:M,canHint:()=>!h,destroy(){O.removeEventListener("pointermove",tt),O.removeEventListener("pointerup",Z),zt.forEach(P=>P.dispose()),A.destroy()}}}}function ol(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new De,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=hu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][u]);let m=hu(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function hu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ie(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<e;m++){let _=h.getComponent(u,m);a.setComponent(u+f,m,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function al(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var uu=[{sun:"#fff0c4",si:2.9,sky:"#bfffd9",gnd:"#0d4a2c",hi:.55,exp:1},{sun:"#fffbe8",si:2.9,sky:"#c9f6ff",gnd:"#0d4f66",hi:.6,exp:1},{sun:"#ffb884",si:2.7,sky:"#ffc8a8",gnd:"#3a0f0c",hi:.5,exp:1},{sun:"#aab8ff",si:2.5,sky:"#9fb0ff",gnd:"#10123f",hi:.6,exp:1.05}];function fu(i,t){let e=t.D,n=t.W/2,s=t.H/2,r=t.land,o=t.landIdx||0,a=uu[o]||uu[0],c=!!t.lite,l=al((t.seed^20973)>>>0),h=U=>(U-n)/e,f=U=>(U-s)/e,u=.53,p=Ye(i,{width:t.W,height:t.H,bg:r.g1,env:.22,exposure:a.exp,fov:30});p.renderer.toneMapping=kc;let{scene:m,camera:_,renderer:g}=p;c&&(g.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),g.setSize(t.W,t.H),p.el.style.width=t.W+"px",p.el.style.height=t.H+"px"),i.insertBefore(p.box,i.firstChild),p.box.style.position="absolute",p.box.style.left="0",p.box.style.top="0",p.el.style.pointerEvents="none";let d=_n("cocoG"+o,512,(U,ot)=>{let et=al(77+o);U.fillStyle=r.g0,U.fillRect(0,0,ot,ot);for(let nt=0;nt<60;nt++){let wt=et()*ot,At=et()*ot,Xt=30+et()*70;for(let[Kt,le]of[[0,0],[ot,0],[-ot,0],[0,ot],[0,-ot]]){let Nt=U.createRadialGradient(wt+Kt,At+le,2,wt+Kt,At+le,Xt);Nt.addColorStop(0,nt%2?"rgba(255,255,160,.10)":"rgba(0,30,30,.26)"),Nt.addColorStop(1,"rgba(0,0,0,0)"),U.fillStyle=Nt,U.fillRect(wt+Kt-Xt,At+le-Xt,Xt*2,Xt*2)}}U.lineCap="round";for(let nt=0;nt<300;nt++){let wt=et()*ot,At=et()*ot;if(r.wave){U.strokeStyle="rgba("+r.tuft+","+(.18+et()*.3)+")",U.lineWidth=2.4,U.beginPath(),U.moveTo(wt-12,At),U.quadraticCurveTo(wt-6,At-5,wt,At),U.quadraticCurveTo(wt+6,At+5,wt+12,At),U.stroke();continue}if(r.lava&&nt%3===0){U.strokeStyle="rgba(255,"+(120+(et()*90|0))+",40,.7)",U.lineWidth=2.4,U.beginPath(),U.moveTo(wt,At),U.lineTo(wt+et()*22-11,At+12),U.lineTo(wt+et()*26-13,At+24),U.stroke();continue}if(r.stars&&nt%4===0){U.fillStyle="rgba(255,255,220,"+(.3+et()*.6)+")",U.beginPath(),U.arc(wt,At,1+et()*2,0,7),U.fill();continue}for(let Xt=-1;Xt<=1;Xt++)U.strokeStyle=Xt?"rgba(0,50,30,.35)":"rgba("+r.tuft+",.3)",U.lineWidth=2.2,U.beginPath(),U.moveTo(wt+Xt*2.5,At),U.quadraticCurveTo(wt+Xt*4.5,At-6,wt+Xt*6.5,At-10-et()*5),U.stroke()}}).clone();d.repeat.set(7,7),d.needsUpdate=!0;let E=new Qt(new Je(56,56),new ve({map:d,roughness:r.wave?.3:.95,metalness:r.wave?.1:0}));E.rotation.x=-Math.PI/2,E.receiveShadow=!0,m.add(E);let y=_n("cocoV",256,(U,ot)=>{let et=U.createRadialGradient(ot/2,ot/2,ot*.2,ot/2,ot/2,ot*.5);et.addColorStop(0,"rgba(0,14,18,0)"),et.addColorStop(1,"rgba(0,14,18,.62)"),U.fillStyle=et,U.fillRect(0,0,ot,ot)}),x=new Qt(new Je(36,40),new He({map:y,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=.012,x.renderOrder=1,m.add(x);let D=[];for(let U=0;U<t.pts.length;U+=3)D.push(t.pts[U]);(t.pts.length-1)%3&&D.push(t.pts[t.pts.length-1]);let A=D.map((U,ot)=>{let et=D[Math.max(0,ot-1)],nt=D[Math.min(D.length-1,ot+1)],wt=nt[0]-et[0],At=nt[1]-et[1],Xt=Math.hypot(wt,At)||1;return[h(U[0]),f(U[1]),wt/Xt,At/Xt,0]});for(let U=1;U<A.length-1;U++){let ot=A[U-1],et=A[U+1],nt=Math.hypot(et[0]-ot[0],et[1]-ot[1])||1;A[U][4]=(ot[2]*et[3]-ot[3]*et[2])/nt}let R=A.length,L=new Array(R).fill(9),b=new Array(R).fill(0);for(let U=0;U<R;U++){let ot=A[U][4];Math.abs(ot)>1e-4&&(L[U]=.75/Math.abs(ot),b[U]=Math.sign(ot))}let v=L.map((U,ot)=>{let et=9,nt=0;for(let wt=Math.max(0,ot-6);wt<=Math.min(R-1,ot+6);wt++)L[wt]<et&&(et=L[wt],nt=b[wt]);return[et,nt]}),I=v.map((U,ot)=>{let et=0,nt=0;for(let wt=Math.max(0,ot-6);wt<=Math.min(R-1,ot+6);wt++)et+=v[wt][0],nt++;return[et/nt,v[ot][1]]}),X=(U,ot)=>{let[et,nt]=I[U];return!nt||ot*nt<=0||Math.abs(ot)<=et?ot:Math.sign(ot)*et};function V(U,ot,et){let nt=A.length,wt=U.length,At=new Float32Array(nt*wt*3),Xt=new Float32Array(nt*wt*2),Kt=[],le=0;for(let re=0;re<nt;re++){let[Ce,ie,oe,ge]=A[re];re&&(le+=Math.hypot(Ce-A[re-1][0],ie-A[re-1][1]));for(let Me=0;Me<wt;Me++){let Oe=re*wt+Me,mi=X(re,U[Me][0]);At[Oe*3]=Ce-ge*mi,At[Oe*3+1]=U[Me][1],At[Oe*3+2]=ie+oe*mi,Xt[Oe*2]=le*.22,Xt[Oe*2+1]=Me/(wt-1)}if(re<nt-1)for(let Me=0;Me<wt-1;Me++){let Oe=re*wt+Me,mi=Oe+1,ws=Oe+wt,du=ws+1;Kt.push(Oe,mi,ws,mi,du,ws)}}let Nt=new De;Nt.setAttribute("position",new Ie(At,3)),Nt.setAttribute("uv",new Ie(Xt,2)),Nt.setIndex(Kt),Nt.computeVertexNormals();let Vt=new Qt(Nt,ot);return Vt.castShadow=!!et,Vt.receiveShadow=!0,m.add(Vt),Vt}let q=new ve({map:$e(r.frame[1],r.frame[2],11,[1,1]),roughness:.55,side:mn}),lt=new ve({map:an("#E3BE78",["#C99E55","#F3D9A0"],5,[1,1]),roughness:.9}),Y=.42;V([[-1.12,0],[-1.06,Y*.7],[-.96,Y],[-.72,Y],[-.62,Y*.75],[-.6,.03]],q,!0),V([[.6,.03],[.62,Y*.75],[.72,Y],[.96,Y],[1.06,Y*.7],[1.12,0]],q,!0),V([[-.61,.03],[.61,.03]],lt,!1);let xt=new Be(.1,8,6),rt=Tt.matte(r.frame[2],{roughness:.5});for(let U=4;U<A.length-2;U+=7)for(let ot of[-1,1]){let[et,nt,wt,At]=A[U];m.add(at(xt,rt,[et-At*.84*ot,Y+.02,nt+wt*.84*ot],{receive:!1}))}let vt=new Be(.5,c?18:26,c?12:18),yt=t.colors.map((U,ot)=>new Pe({map:_n("cocoB"+ot,256,(et,nt)=>{et.fillStyle=U,et.fillRect(0,0,nt,nt);let wt=al(ot+5);for(let At=0;At<46;At++){et.strokeStyle=At%2?"rgba(255,255,255,.13)":"rgba(0,0,0,.10)",et.lineWidth=1+wt()*2;let Xt=wt()*nt;et.beginPath(),et.moveTo(0,Xt),et.bezierCurveTo(nt*.3,Xt+8,nt*.6,Xt-8,nt,Xt),et.stroke()}for(let At of[nt*.25,nt*.75])for(let[Xt,Kt]of[[-17,-9],[17,-9],[0,15]])et.fillStyle="rgba(0,0,0,.5)",et.beginPath(),et.ellipse(At+Xt,nt/2+Kt,9,11,0,0,7),et.fill(),et.fillStyle="rgba(255,255,255,.22)",et.beginPath(),et.ellipse(At+Xt-2,nt/2+Kt-3,3,4,0,0,7),et.fill()}),roughness:.22,clearcoat:1,clearcoatRoughness:.06})),ct=new N,Et=new Dn,Ct=160,K=new qe,ht=t.colors.map(()=>0),Mt=yt.map(U=>{let ot=new oo(vt,U,Ct);return ot.castShadow=!0,ot.receiveShadow=!c,ot.count=0,ot.frustumCulled=!1,m.add(ot),ot}),gt=[];function Ft(U,ot,et,nt,wt,At,Xt,Kt){if(!(ht[nt]>=Ct)&&(K.position.set(h(U),et,f(ot)),K.scale.setScalar(wt),ct.set(Kt,0,-Xt),ct.lengthSq()<1e-6&&ct.set(1,0,0),ct.normalize(),K.quaternion.setFromAxisAngle(ct,At),K.updateMatrix(),Mt[nt].setMatrixAt(ht[nt]++,K.matrix),t.cb)){let le=ht.reduce((Vt,re)=>Vt+re,0)-1,Nt=gt[le];(!Nt||Nt.userData.c!==nt)&&(Nt&&m.remove(Nt),Nt=gt[le]=vn(nt,.62*wt,!0),Nt.userData.c=nt,m.add(Nt)),Nt.visible=!0,Nt.scale.setScalar(.62*wt),Nt.position.set(h(U),et+.1*wt,f(ot))}}function zt(U,ot){if(U.userData.c!==ot&&(U.userData.c=ot,U.material=yt[ot],t.cb)){U.userData.sp&&U.remove(U.userData.sp);let et=vn(ot,.62,!0);et.position.set(0,.1,0),U.add(et),U.userData.sp=et}}function J(U,ot,et,nt,wt,At,Xt,Kt,le){zt(U,wt),U.visible=!0,U.position.set(h(ot),nt,f(et)),U.scale.setScalar(At),ct.set(le,0,-Kt),ct.lengthSq()<1e-6&&ct.set(1,0,0),ct.normalize(),Et.setFromAxisAngle(ct,Xt),U.quaternion.copy(Et),U.userData.sp&&U.userData.sp.quaternion.copy(Et).invert()}let ut=new Qt(vt,yt[0]);ut.castShadow=!0,ut.userData.c=-1,ut.visible=!1,m.add(ut);let C=new Qt(vt,yt[0]);C.castShadow=!0,C.userData.c=-1,C.visible=!1,m.add(C);let W=.72,S=h(t.SX),st=f(t.SY),H=new ve({map:$e("#6B4220","#34200A",21,[3,1]),roughness:.85}),O=_n("cocoStump",256,(U,ot)=>{let et=U.createRadialGradient(ot*.45,ot*.45,4,ot/2,ot/2,ot/2);et.addColorStop(0,"#FBE3B4"),et.addColorStop(1,"#C48A45"),U.fillStyle=et,U.fillRect(0,0,ot,ot),U.strokeStyle="rgba(120,70,20,.5)",U.lineWidth=3;for(let nt of[.42,.32,.22,.12])U.beginPath(),U.ellipse(ot/2-4,ot/2,ot*nt,ot*nt*.96,0,0,7),U.stroke()});m.add(at(new be(1.2,1.38,W,28,1,!0),H,[S,W/2,st]));let z=at(new ds(1.2,28),new ve({map:O,roughness:.7}),[S,W,st],{rot:[-Math.PI/2,0,0],cast:!1});m.add(z);for(let U=0;U<5;U++){let ot=U*1.257+.4,et=at(new Be(.42,10,8),H,[S+Math.cos(ot)*1.3,.05,st+Math.sin(ot)*1.3]);et.scale.set(1.3,.5,.7),et.rotation.y=-ot,m.add(et)}let tt=Tt.matte("#A2672F",{roughness:.75}),Z=Tt.matte("#6E421B",{roughness:.8}),w=Tt.matte("#F3CF9C",{roughness:.65}),M=Tt.matte("#F2A98C"),P=Tt.plastic("#160C05"),B=Tt.plastic("#ffffff"),G=(U,ot,et,nt)=>{let wt=at(new Be(U,20,14),ot,et);return nt&&wt.scale.set(nt[0],nt[1],nt[2]),wt};function Q(U,ot,et,nt){let wt=new N(...U),At=new N(...ot),Xt=wt.distanceTo(At),Kt=at(new mo(et,Xt,4,10),nt,[(U[0]+ot[0])/2,(U[1]+ot[1])/2,(U[2]+ot[2])/2]);return Kt.quaternion.setFromUnitVectors(new N(0,1,0),At.sub(wt).normalize()),Kt}let Dt=new de;Dt.position.set(S,W,st),m.add(Dt),Dt.add(G(.6,tt,[0,.6,0],[1,1.08,.92]),G(.4,w,[0,.58,.3],[1,1.05,.62])),Dt.add(G(.26,tt,[-.42,.2,.42],[1,.8,1.5]),G(.26,tt,[.42,.2,.42],[1,.8,1.5]),G(.2,w,[-.46,.16,.8],[1,.8,1.3]),G(.2,w,[.46,.16,.8],[1,.8,1.3]));let It=new fs([[0,.25,-.45],[.1,.35,-1],[.25,.95,-1.3],[.2,1.5,-1.05],[.05,1.45,-.72],[0,1.2,-.8]].map(U=>new N(...U)));Dt.add(at(new Kn(It,24,.085,8),Z));let Ot=Q([-.52,.98,.1],[-.44,1.02,1.12],.12,tt),te=Q([.52,.98,.1],[.44,1.02,1.12],.12,tt);Dt.add(Ot,te,G(.17,w,[-.44,1.04,1.22]),G(.17,w,[.44,1.04,1.22]));let St=new de;St.position.set(0,1.5,.08),Dt.add(St),St.add(G(.64,tt,[0,0,0]),G(.4,w,[0,-.17,.4],[1.2,.82,.8]),G(.29,w,[-.23,.1,.42],[1,1.05,.55]),G(.29,w,[.23,.1,.42],[1,1.05,.55])),St.add(G(.25,Z,[-.66,.04,0],[1,1,.45]),G(.25,Z,[.66,.04,0],[1,1,.45]),G(.15,M,[-.68,.04,.07],[1,1,.4]),G(.15,M,[.68,.04,.07],[1,1,.4]));let Wt=G(.15,B,[-.23,.13,.56]),jt=G(.15,B,[.23,.13,.56]),pt=G(.085,P,[-.23,.13,.68]),mt=G(.085,P,[.23,.13,.68]);St.add(Wt,jt,pt,mt,G(.035,Z,[-.06,-.08,.74]),G(.035,Z,[.06,-.08,.74]));let Bt=at(new Fn(.17,.032,8,16,Math.PI),Tt.matte("#6B3515"),[0,-.2,.7],{rot:[.25,0,Math.PI],cast:!1});St.add(Bt);let Rt=G(.13,Tt.matte("#5A1E1E"),[0,-.3,.68],[1.25,1,.5]);Rt.visible=!1,St.add(Rt);let qt=at(new $n(.16,.36,8),Z,[.04,.68,.05],{rot:[.2,0,-.25]});St.add(qt);let k=A[A.length-1],Pt=new ve({map:an("#8F9CA8",["#6A7783","#B9C4CE","#7C8894"],3,[1,1]),roughness:.9}),F=Tt.matte("#56616B"),it=new de;it.position.set(k[0]+k[2]*.95,0,k[1]+k[3]*.95),it.rotation.y=Math.atan2(-k[2],-k[3]),m.add(it),it.add(at(Ht(2.5,2.5,2.1,.55,4),Pt,[0,1.2,0]),at(Ht(2.9,.42,2.4,.16),F,[0,.2,0]),at(Ht(2.7,.36,.5,.14),Pt,[0,1.98,.95],{rot:[.12,0,0]}),at(Ht(.46,.6,.4,.14),Pt,[0,1.52,1.1]));let _t=new ve({color:"#2a0d05",emissive:"#ff6a12",emissiveIntensity:1.2,roughness:.6});it.add(at(Ht(1.62,1.14,.3,.2),_t,[0,.62,.94],{cast:!1}));let bt=new $n(.15,.4,4),Yt=Tt.plastic("#F4F1E6");for(let U of[-.56,-.19,.19,.56])it.add(at(bt,Yt,[U,.97,1.12],{rot:[Math.PI,.78,0]}));for(let U of[-.38,0,.38])it.add(at(bt,Yt,[U,.25,1.12],{rot:[0,.78,0]}));let se=Tt.glow("#FFD84A",1.6);it.add(at(new Be(.21,14,10),se,[-.62,1.66,1],{cast:!1}),at(new Be(.21,14,10),se,[.62,1.66,1],{cast:!1})),it.add(G(.09,P,[-.62,1.66,1.19]),G(.09,P,[.62,1.66,1.19]));let ce=Tt.matte(r.lb);it.add(G(.45,ce,[-.6,2.44,-.4],[1.2,.2,1]),G(.3,ce,[.7,2.44,-.1],[1.2,.2,1]),G(.4,ce,[1.24,1.3,.2],[.2,1.1,1]));let ue={intensity:0};function ye(U,ot,et){let At=[],Xt=[],Kt=[],le=new ee(r.ld).multiplyScalar(.55),Nt=new ee(r.lb),Vt=new ee;for(let Ce=0;Ce<=9;Ce++)for(let ie=0;ie<=4;ie++){let oe=Ce/9,ge=ie/4*2-1,Me=ot*Math.pow(Math.sin(Math.PI*(.06+.94*oe)),.7)*(1-oe*.25);At.push(oe*U,oe*U*.42-et*oe*oe*U-Math.abs(ge)*Me*.38,ge*Me*.5),Vt.copy(le).lerp(Nt,Math.min(1,oe*.7+(1-Math.abs(ge))*.45)),Xt.push(Vt.r,Vt.g,Vt.b)}for(let Ce=0;Ce<9;Ce++)for(let ie=0;ie<4;ie++){let oe=Ce*5+ie,ge=oe+1,Me=oe+4+1,Oe=Me+1;Kt.push(oe,ge,Me,ge,Oe,Me)}let re=new De;return re.setAttribute("position",new pe(At,3)),re.setAttribute("color",new pe(Xt,3)),re.setIndex(Kt),re.computeVertexNormals(),re}let Fe=new ve({vertexColors:!0,side:mn,roughness:.55}),nn=ye(3.3,1,.62),Ms=ye(1.25,.42,.5),Rn=ye(2.4,1.5,.45),fi=new ve({map:_n("cocoTrunk",128,(U,ot)=>{U.fillStyle="#8A5F33",U.fillRect(0,0,ot,ot);for(let et=0;et<ot;et+=32)U.fillStyle="rgba(50,28,8,.55)",U.fillRect(et,0,9,ot),U.fillStyle="rgba(255,230,180,.2)",U.fillRect(et+9,0,6,ot)}).clone(),roughness:.8});fi.map.repeat.set(5,1),fi.map.needsUpdate=!0;let ar=Tt.matte("#5A3415",{roughness:.6}),di=[];function yn(U,ot,et,nt,wt){let At=new de;At.position.set(h(U),0,f(ot)),m.add(At);let Xt=new fs([[0,0,0],[nt*.25,et*.4,wt*.25],[nt*.7,et*.78,wt*.7],[nt,et,wt]].map(Nt=>new N(...Nt)));At.add(at(new Kn(Xt,14,.24,8),fi));let Kt=new de;Kt.position.set(nt,et,wt),At.add(Kt);let le=c?7:9;for(let Nt=0;Nt<le;Nt++){let Vt=at(nn,Fe);Vt.rotation.set((l()-.5)*.3,Nt/le*6.283+l()*.3,.12+l()*.3),Vt.scale.setScalar(.85+l()*.3),Vt.receiveShadow=!1,Kt.add(Vt)}for(let[Nt,Vt]of[[.28,.1],[-.2,.26],[-.08,-.3]])Kt.add(at(new Be(.27,10,8),ar,[Nt,-.3,Vt]));return di.push({g:Kt,ph:l()*6}),At}yn(-30,40,3.9,1.2,.5),yn(t.W+34,60,4.2,-1.3,.4),yn(-62,t.H*.56,3.4,1.1,-.2),yn(t.W+64,t.H*.44,3.6,-1.1,.2),yn(t.W*.28,-40,4.6,.3,.8),yn(t.W*.74,-30,4.2,-.4,.9);let bs=new nr(1,1),pi=new ve({map:Pt.map,roughness:.92,flatShading:!0}),cr=new nr(1,2),Ss=[r.lb,r.ld,r.lc].map(U=>Tt.matte(new ee(U).multiplyScalar(.8),{roughness:.8}));function lr(U,ot,et){let nt=at(bs,pi,[U,et*.32,ot]);if(nt.scale.set(et*(.9+l()*.4),et*.62,et*(.8+l()*.4)),nt.rotation.y=l()*6,m.add(nt),l()<.6){let wt=at(bs,pi,[U+et*.9,et*.16,ot+et*.4]);wt.scale.set(et*.45,et*.3,et*.4),wt.rotation.y=l()*6,m.add(wt)}}function hr(U,ot,et){for(let[nt,wt,At,Xt]of[[0,.55,0,1],[-.62,.4,.2,.7],[.6,.42,.25,.72],[.1,.38,-.55,.66],[.05,.9,.1,.6]]){let Kt=at(cr,Ss[l()*3|0],[U+nt*et,wt*et,ot+At*et]);Kt.scale.setScalar(Xt*et*.7),m.add(Kt)}}function Es(U,ot,et,nt){let wt=new de;wt.position.set(U,.03,ot);let At=6+(l()*3|0);for(let Xt=0;Xt<At;Xt++){let Kt=at(nt||Ms,Fe);Kt.rotation.set(0,Xt/At*6.283+l()*.4,.25+l()*.35),Kt.scale.setScalar(et*(.8+l()*.4)),Kt.castShadow=!c,wt.add(Kt)}m.add(wt)}let T=new Be(.11,8,6),$=r.fl.map(U=>Tt.matte(U,{roughness:.5})),ft=Tt.matte("#FFE36B");function dt(U,ot){let et=$[l()*$.length|0],nt=.16+l()*.12;m.add(at(new be(.02,.02,nt,5),Ss[1],[U,nt/2,ot],{cast:!1}));for(let wt=0;wt<5;wt++){let At=wt*1.257,Xt=at(T,et,[U+Math.cos(At)*.13,nt,ot+Math.sin(At)*.13],{cast:!1});Xt.scale.set(1,.4,1),m.add(Xt)}m.add(at(T,ft,[U,nt+.03,ot],{cast:!1}))}let j=t.pts[t.pts.length-1];function Ut(U,ot,et){if(Math.hypot(U-t.SX,ot-t.SY)<et+46||Math.hypot(U-j[0],ot-j[1])<et+56)return!1;for(let nt=0;nt<t.pts.length;nt+=5)if(Math.hypot(t.pts[nt][0]-U,t.pts[nt][1]-ot)<et+30)return!1;return!0}function kt(U,ot,et,nt){let wt=0,At=0;for(;wt<U&&At++<400;){let Xt=nt?-110+l()*(t.W+220):10+l()*(t.W-20),Kt=nt?-120+l()*(t.H*.78+120):10+l()*(t.H-20);nt&&Xt>-6&&Xt<t.W+6&&Kt>-6&&Kt<t.H+6||Ut(Xt,Kt,ot)&&(et(h(Xt),f(Kt)),wt++)}}kt(5,9,(U,ot)=>lr(U,ot,.32+l()*.2)),kt(4,11,(U,ot)=>hr(U,ot,.55+l()*.2)),kt(6,8,(U,ot)=>Es(U,ot,.75+l()*.3)),kt(c?8:16,3,dt),kt(c?9:14,16,(U,ot)=>hr(U,ot,1.1+l()*.7),!0),kt(c?8:12,14,(U,ot)=>Es(U,ot,.7+l()*.3,Rn),!0),kt(6,12,(U,ot)=>lr(U,ot,.6+l()*.5),!0);for(let U=0;U<7;U++)Es(h(-20+U*(t.W+40)/6+l()*20),f(t.H+34+l()*26),.7+l()*.25,U%2?Rn:Ms);function Zt(U,ot){let et=new Map;for(let nt of[...U.children]){if(!nt.isMesh||ot.has(nt)||nt.material.transparent)continue;nt.updateMatrix();let wt=nt.material.uuid+(nt.castShadow?"c":"");et.has(wt)||et.set(wt,{m:nt.material,cast:nt.castShadow,items:[]}),et.get(wt).items.push(nt)}for(let nt of et.values()){if(nt.items.length<2)continue;let wt=nt.items.map(Vt=>Vt.geometry.clone().applyMatrix4(Vt.matrix)),At=Object.keys(wt[0].attributes).filter(Vt=>wt.every(re=>re.attributes[Vt])),Xt=wt.some(Vt=>Vt.index)&&wt.some(Vt=>!Vt.index),Kt=wt.map(Vt=>{let re=Xt&&Vt.index?Vt.toNonIndexed():Vt;for(let Ce of Object.keys(re.attributes))At.includes(Ce)||re.deleteAttribute(Ce);return re}),le=ol(Kt,!1);if(!le)continue;let Nt=new Qt(le,nt.m);Nt.castShadow=nt.cast,Nt.receiveShadow=!0,nt.items.forEach(Vt=>U.remove(Vt)),U.add(Nt)}}di.forEach(U=>Zt(U.g,new Set)),Zt(Dt,new Set),Zt(St,new Set([Wt,jt,pt,mt,Bt,Rt])),function(){let ot=new Set([Dt,E,x,ut,C,...di.map(Nt=>Nt.g)]),et=new Map,nt=[];m.updateMatrixWorld(!0),m.traverse(Nt=>{if(!Nt.isMesh||Nt.material.transparent)return;for(let re=Nt;re;re=re.parent)if(ot.has(re)||Mt.includes(re))return;if(Nt.material===_t||Nt.material===se)return;let Vt=Nt.material.uuid+(Nt.castShadow?"c":"")+(Nt.receiveShadow?"r":"");et.has(Vt)||et.set(Vt,{m:Nt.material,cast:Nt.castShadow,recv:Nt.receiveShadow,list:[]}),et.get(Vt).list.push(Nt.geometry.clone().applyMatrix4(Nt.matrixWorld)),nt.push(Nt)});let wt=!0,At=[];for(let Nt of et.values()){if(Nt.list.length<2){At.push(null);continue}let Vt=Object.keys(Nt.list[0].attributes).filter(ge=>Nt.list.every(Me=>Me.attributes[ge])),re=Nt.list.some(ge=>ge.index)&&Nt.list.some(ge=>!ge.index),Ce=Nt.list.map(ge=>{let Me=re&&ge.index?ge.toNonIndexed():ge;for(let Oe of Object.keys(Me.attributes))Vt.includes(Oe)||Me.deleteAttribute(Oe);for(let Oe of Object.keys(Me.morphAttributes))delete Me.morphAttributes[Oe];return Me}),ie=ol(Ce,!1);if(!ie){wt=!1;break}let oe=new Qt(ie,Nt.m);oe.castShadow=Nt.cast,oe.receiveShadow=Nt.recv,oe.matrixAutoUpdate=!1,At.push(oe)}if(!wt)return;let Xt=0,Kt=new Set;for(let Nt of et.values())At[Xt]||Kt.add(Nt),Xt++;let le=new Set;for(let Nt of Kt)for(let Vt of Nt.list)le.add(Vt);for(let Nt of nt){let Vt=Nt.material.uuid+(Nt.castShadow?"c":"")+(Nt.receiveShadow?"r":"");Kt.has(et.get(Vt))||Nt.parent.remove(Nt)}At.forEach(Nt=>Nt&&m.add(Nt)),et.forEach(Nt=>Nt.list.forEach(Vt=>{le.has(Vt)||Vt.dispose()}))}();let Jt=Ze(m,{color:a.sun,intensity:a.si,pos:[-9,13,7],size:14,map:c?512:1024});Jt.shadow.camera.far=60,Jt.shadow.camera.updateProjectionMatrix(),m.add(new ke(a.sky,a.gnd,a.hi)),p.fit(t.W/e*.9,t.H/e*.8,{el:50,target:[0,0,.15],margin:1,top:.1});let ne=_.position.clone(),ae=new N;function $t(U,ot,et){return ae.set(h(U),et==null?u:et,f(ot)).project(_),[(ae.x+1)/2*t.W,(1-ae.y)/2*t.H]}function me(U,ot){let et=p.ground({clientX:U,clientY:ot},u);return et?[et.x*e+n,et.z*e+s]:null}function Se(U){let ot=e/2;ht.fill(0);for(let ie=0;ie<U.balls.length;ie++){let oe=U.balls[ie];if(oe.s<-ot||oe.s>U.LEN+ot)continue;let ge=U.at(oe.s),Me=U.at(oe.s+2),Oe=.55+.45*oe.born,mi=u;if(oe.s>U.LEN-ot){let ws=Math.max(.3,(U.LEN+ot-oe.s)/e);Oe*=ws}Ft(ge[0],ge[1],mi*Oe+(1-Oe)*.1,oe.c,Oe,oe.s/ot,Me[0]-ge[0],Me[1]-ge[1])}Mt.forEach((ie,oe)=>{ie.count=ht[oe],ie.instanceMatrix.needsUpdate=!0});let et=ht.reduce((ie,oe)=>ie+oe,0);for(let ie=et;ie<gt.length;ie++)gt[ie]&&(gt[ie].visible=!1);let nt=W+1.06,wt=U.ang,At=Math.cos(wt),Xt=Math.sin(wt);if(U.shot){let ie=Math.hypot(U.shot.x-t.SX,U.shot.y-t.SY)/e,oe=Math.min(1,Math.max(0,(ie-1.3)/1.7)),ge=oe*oe*(3-2*oe);J(ut,U.shot.x,U.shot.y,nt+(u-nt)*ge+Math.sin(oe*Math.PI)*.25,U.shot.c,1,U.shot.rot,U.shot.dx,U.shot.dy)}else ut.visible=!1;if(U.held){let ie=U.kick>0?.6+.4*(1-U.kick/.2):1;J(C,t.SX+At*t.MZ,t.SY+Xt*t.MZ,nt,U.cur,ie,0,At,Xt)}else C.visible=!1;Dt.rotation.y=Math.PI/2-wt;let Kt=U.clock,le=U.calm;Dt.position.y=W+(U.mood===1&&!le?Math.abs(Math.sin(Kt*9))*.28:le?0:Math.sin(Kt*3.2)*.03),Dt.position.x=S+(U.mood===2&&!le?Math.sin(Kt*46)*.035:0),St.rotation.z=U.mood===1&&!le?Math.sin(Kt*9)*.14:0,St.rotation.x=U.kick>0?-.25*U.kick/.2:U.mood===2?-.12:0;let Nt=U.mood===2?1.25:1,Vt=U.mood===2?.7:U.mood===1?1.15:1;Wt.scale.setScalar(Nt),jt.scale.setScalar(Nt),pt.scale.setScalar(Vt),mt.scale.setScalar(Vt),Bt.visible=U.mood!==2,Rt.visible=U.mood!==0,Rt.scale.set(U.mood===1?1.5:1,U.mood===1?1.1:1.3,.5);let re=U.front>.6&&!U.done?Math.min(1,(U.front-.6)/.3):0,Ce=.6+.4*Math.sin(Kt*9);if(ue.intensity=re*Ce*26,_t.emissiveIntensity=1.1+re*Ce*3.2,se.emissiveIntensity=1.4+re*Ce*2.4,!le)for(let ie of di)ie.g.rotation.z=Math.sin(Kt*1.1+ie.ph)*.045,ie.g.rotation.x=Math.sin(Kt*.8+ie.ph*2)*.03;U.shake>0&&!le?_.position.set(ne.x+(Math.random()-.5)*U.shake*.5,ne.y,ne.z+(Math.random()-.5)*U.shake*.5):_.position.copy(ne),g.render(m,_)}return{frame:Se,project:$t,unproject:me,destroy:p.destroy,el:p.el,info:()=>({calls:g.info.render.calls,tris:g.info.render.triangles,programs:g.info.programs.length})}}function ax(i){let t={},e=(n,s)=>{try{let r=s(i);t[n]=r}catch{}};return e("parking",tu),e("balls",eu),e("blocks",iu),e("station",su),e("lights",ru),e("flow",ou),e("aryk",au),e("nono",lu),t}return vu(cx);})();
