(()=>{var Xf=0,Uh=1,qf=2;var lo=1,gc=2,Br=3,_s=0,yn=1,Dn=2,Zi=0,kr=1,co=2,Fh=3,Oh=4,$f=5;var Vs=100,Zf=101,Yf=102,Jf=103,Kf=104,jf=200,Qf=201,ep=202,tp=203,Bh=204,kh=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,lp=212,cp=213,up=214,Dl=0,Nl=1,Ul=2,Er=3,Fl=4,Ol=5,Bl=6,kl=7,xc=0,hp=1,dp=2,jn=0,uo=1,ho=2,fo=3,Ws=4,po=5,mo=6,go=7;var zh=300,Xs=301,zr=302,vc=303,_c=304,ks=1e3,Ei=1001,zl=1002,mn=1003,fp=1004;var xo=1005;var In=1006,yc=1007;var Yi=1008;var Nn=1009,Hh=1010,Gh=1011,Hr=1012,bc=1013,hi=1014,Qn=1015,ln=1016,Mc=1017,Sc=1018,qs=1020,Vh=35902,Wh=35899,Xh=1021,qh=1022,di=1023,Xi=1026,Ji=1027,Ec=1028,Tc=1029,ys=1030,wc=1031;var Ac=1033,vo=33776,_o=33777,yo=33778,bo=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Nc=37496,Uc=37488,Fc=37489,Mo=37490,Oc=37491,Bc=37808,kc=37809,zc=37810,Hc=37811,Gc=37812,Vc=37813,Wc=37814,Xc=37815,qc=37816,$c=37817,Zc=37818,Yc=37819,Jc=37820,Kc=37821,jc=36492,Qc=36494,eu=36495,tu=36283,nu=36284,So=36285,iu=36286;var Ta=2300,Hl=2301,Il=2302,Sh=2303,Eh=2400,Th=2401,wh=2402;var pp=3200;var Eo=0,mp=1,Ki="",Et="srgb",wa="srgb-linear",Aa="linear",bt="srgb";var Ll=7680;var gp=519,xp=512,vp=513,_p=514,$h=515,yp=516,bp=517,Zh=518,Yh=519,Jh=35044;var Kh="300 es",Jn=2e3,Tr=2001;function w0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function A0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mp(){let n=Ra("canvas");return n.style.display="block",n}var hf={},wr=null;function Ca(...n){let e="THREE."+n.shift();wr?wr("log",e,...n):console.log(e,...n)}function Sp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=Sp(n);let e="THREE."+n.shift();if(wr)wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Sp(n);let e="THREE."+n.shift();if(wr)wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bs(...n){let e=n.join(" ");e in hf||(hf[e]=!0,Je(...n))}function Ep(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Tp={[Dl]:Dl,[Ul]:Bl,[Fl]:Fl,[Er]:Ol,[Nl]:Nl,[Bl]:Ul,[kl]:kl,[Ol]:Er},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ku=Math.PI/180,Gl=180/Math.PI;function bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function R0(n,e){return(n%e+e)%e}function ju(n,e,t){return(1-t)*n+t*e}function wp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function su(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ap(n,e){if(e.constructor===Float32Array)return n;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Rp(n,e){if(e.constructor===Float32Array)return n;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var id=class id{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};id.prototype.isVector2=!0;var pe=id,Ai=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(h!==b||c!==d||l!==f||u!==p){let m=c*d+l*f+u*p+h*b;m<0&&(d=-d,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+b*o}else{c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+b*o;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-o*f,e[t+2]=l*p+u*f+o*d-c*h,e[t+3]=u*p-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sd=class sd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qu.copy(this).projectOnVector(e),this.sub(Qu)}reflect(e){return this.sub(Qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sd.prototype.isVector3=!0;var z=sd,Qu=new z,df=new Ai,rd=class rd{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],b=s[0],m=s[3],g=s[6],y=s[1],w=s[4],M=s[7],C=s[2],R=s[5],x=s[8];return r[0]=a*b+o*y+c*C,r[3]=a*m+o*w+c*R,r[6]=a*g+o*M+c*x,r[1]=l*b+u*y+h*C,r[4]=l*m+u*w+h*R,r[7]=l*g+u*M+h*x,r[2]=d*b+f*y+p*C,r[5]=d*m+f*w+p*R,r[8]=d*g+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(s*l-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rd.prototype.isMatrix3=!0;var et=rd,eh=new et,ff=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C0(){let n={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wa]:{primaries:e,whitePoint:i,transfer:Aa,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),n}var ht=C0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=Ra("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P0=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(th(s[a].image)):r.push(th(s[a]))}else r=th(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function th(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var I0=0,nh=new z,Ln=class n extends wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=In,a=Yi,o=di,c=Nn,l=n.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=bs(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=zh;Ln.DEFAULT_ANISOTROPY=1;var ad=class ad{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],b=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,M=(f+1)/2,C=(g+1)/2,R=(u+d)/4,x=(h+b)/4,E=(p+m)/4;return w>M&&w>C?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=R/i,r=x/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=R/s,r=E/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=x/r,s=E/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-b)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ad.prototype.isVector4=!0;var zt=ad,Wl=class extends wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends Wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pa=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mc=class mc{constructor(e,t,i,s,r,a,o,c,l,u,h,d,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,d,f,p,b,m)}set(e,t,i,s,r,a,o,c,l,u,h,d,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,b=l*h;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L0,e,D0)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ls.crossVectors(i,Bn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ls.crossVectors(i,Bn)),ls.normalize(),rl.crossVectors(Bn,ls),s[0]=ls.x,s[4]=rl.x,s[8]=Bn.x,s[1]=ls.y,s[5]=rl.y,s[9]=Bn.y,s[2]=ls.z,s[6]=rl.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],b=i[6],m=i[10],g=i[14],y=i[3],w=i[7],M=i[11],C=i[15],R=s[0],x=s[4],E=s[8],U=s[12],L=s[1],k=s[5],B=s[9],H=s[13],D=s[2],q=s[6],j=s[10],Y=s[14],ue=s[3],ee=s[7],ce=s[11],fe=s[15];return r[0]=a*R+o*L+c*D+l*ue,r[4]=a*x+o*k+c*q+l*ee,r[8]=a*E+o*B+c*j+l*ce,r[12]=a*U+o*H+c*Y+l*fe,r[1]=u*R+h*L+d*D+f*ue,r[5]=u*x+h*k+d*q+f*ee,r[9]=u*E+h*B+d*j+f*ce,r[13]=u*U+h*H+d*Y+f*fe,r[2]=p*R+b*L+m*D+g*ue,r[6]=p*x+b*k+m*q+g*ee,r[10]=p*E+b*B+m*j+g*ce,r[14]=p*U+b*H+m*Y+g*fe,r[3]=y*R+w*L+M*D+C*ue,r[7]=y*x+w*k+M*q+C*ee,r[11]=y*E+w*B+M*j+C*ce,r[15]=y*U+w*H+M*Y+C*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],y=c*f-l*d,w=o*f-l*h,M=o*d-c*h,C=a*f-l*u,R=a*d-c*u,x=a*h-o*u;return t*(b*y-m*w+g*M)-i*(p*y-m*C+g*R)+s*(p*w-b*C+g*x)-r*(p*M-b*R+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],y=t*o-i*a,w=t*c-s*a,M=t*l-r*a,C=i*c-s*o,R=i*l-r*o,x=s*l-r*c,E=u*b-h*p,U=u*m-d*p,L=u*g-f*p,k=h*m-d*b,B=h*g-f*b,H=d*g-f*m,D=y*H-w*B+M*k+C*L-R*U+x*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/D;return e[0]=(o*H-c*B+l*k)*q,e[1]=(s*B-i*H-r*k)*q,e[2]=(b*x-m*R+g*C)*q,e[3]=(d*R-h*x-f*C)*q,e[4]=(c*L-a*H-l*U)*q,e[5]=(t*H-s*L+r*U)*q,e[6]=(m*M-p*x-g*w)*q,e[7]=(u*x-d*M+f*w)*q,e[8]=(a*B-o*L+l*E)*q,e[9]=(i*L-t*B-r*E)*q,e[10]=(p*R-b*M+g*y)*q,e[11]=(h*M-u*R-f*y)*q,e[12]=(o*U-a*k-c*E)*q,e[13]=(t*k-i*U+s*E)*q,e[14]=(b*w-p*C-m*y)*q,e[15]=(u*C-h*w+d*y)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,p=r*h,b=a*u,m=a*h,g=o*h,y=c*l,w=c*u,M=c*h,C=i.x,R=i.y,x=i.z;return s[0]=(1-(b+g))*C,s[1]=(f+M)*C,s[2]=(p-w)*C,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(d+g))*R,s[6]=(m+y)*R,s[7]=0,s[8]=(p+w)*x,s[9]=(m-y)*x,s[10]=(1-(d+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),c=ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let l=1/a,u=1/o,h=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Jn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,b;if(c)p=r/(a-r),b=a*r/(a-r);else if(o===Jn)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Tr)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Jn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,b;if(c)p=1/(a-r),b=a/(a-r);else if(o===Jn)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===Tr)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};mc.prototype.isMatrix4=!0;var Ct=mc,ar=new z,oi=new Ct,L0=new z(0,0,0),D0=new z(1,1,1),ls=new z,rl=new z,Bn=new z,mf=new Ct,gf=new Ai,Ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},N0=0,xf=new z,or=new Ai,Bi=new Ct,al=new z,fa=new z,U0=new z,F0=new Ai,vf=new z(1,0,0),_f=new z(0,1,0),yf=new z(0,0,1),bf={type:"added"},O0={type:"removed"},lr={type:"childadded",child:null},ih={type:"childremoved",child:null},an=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Ri,i=new Ai,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new et}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?al.copy(e):al.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(fa,al,this.up):Bi.lookAt(al,fa,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Bi),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bf),lr.child=e,this.dispatchEvent(lr),lr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O0),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bf),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,U0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,F0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new z(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _t=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},B0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),g=this._getHandJoint(l,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ol={h:0,s:0,l:0};function sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=R0(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=sh(a,r,e+1/3),this.g=sh(a,r,e),this.b=sh(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let i=Cp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return ht.workingToColorSpace(Tn.copy(this),e),Math.round(dt(Tn.r*255,0,255))*65536+Math.round(dt(Tn.g*255,0,255))*256+Math.round(dt(Tn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Tn.copy(this),t);let i=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Et){ht.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,s=Tn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(ol);let i=ju(cs.h,ol.h,t),s=ju(cs.s,ol.s,t),r=ju(cs.l,ol.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Ze;Ze.NAMES=Cp;var La=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new z,ki=new z,rh=new z,zi=new z,cr=new z,ur=new z,Mf=new z,ah=new z,oh=new z,lh=new z,ch=new zt,uh=new zt,hh=new zt,Vi=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){li.subVectors(s,t),ki.subVectors(i,t),rh.subVectors(e,t);let a=li.dot(li),o=li.dot(ki),c=li.dot(rh),l=ki.dot(ki),u=ki.dot(rh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,p=(a*u-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return ch.setScalar(0),uh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,i),hh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ch,r.x),a.addScaledVector(uh,r.y),a.addScaledVector(hh,r.z),a}static isFrontFacing(e,t,i,s){return li.subVectors(i,t),ki.subVectors(e,t),li.cross(ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;cr.subVectors(s,i),ur.subVectors(r,i),ah.subVectors(e,i);let c=cr.dot(ah),l=ur.dot(ah);if(c<=0&&l<=0)return t.copy(i);oh.subVectors(e,s);let u=cr.dot(oh),h=ur.dot(oh);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(cr,a);lh.subVectors(e,r);let f=cr.dot(lh),p=ur.dot(lh);if(p>=0&&f<=p)return t.copy(r);let b=f*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(ur,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Mf.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Mf,o);let g=1/(m+b+d);return a=b*g,o=d*g,t.copy(i).addScaledVector(cr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ci=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ll.copy(i.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),cl.subVectors(this.max,pa),hr.subVectors(e.a,pa),dr.subVectors(e.b,pa),fr.subVectors(e.c,pa),us.subVectors(dr,hr),hs.subVectors(fr,dr),Ns.subVectors(hr,fr);let t=[0,-us.z,us.y,0,-hs.z,hs.y,0,-Ns.z,Ns.y,us.z,0,-us.x,hs.z,0,-hs.x,Ns.z,0,-Ns.x,-us.y,us.x,0,-hs.y,hs.x,0,-Ns.y,Ns.x,0];return!dh(t,hr,dr,fr,cl)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,hr,dr,fr,cl))?!1:(ul.crossVectors(us,hs),t=[ul.x,ul.y,ul.z],dh(t,hr,dr,fr,cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new z,new z,new z,new z,new z,new z,new z,new z],ci=new z,ll=new Ci,hr=new z,dr=new z,fr=new z,us=new z,hs=new z,Ns=new z,pa=new z,cl=new z,ul=new z,Us=new z;function dh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Us.fromArray(n,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=e.dot(Us),l=t.dot(Us),u=i.dot(Us);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Qt=new z,hl=new pe,k0=0,Kn=class extends wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?su(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ap(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rp(e,this.array)}};var Da=class extends Kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends Kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends Kn{constructor(e,t,i){super(new Float32Array(e),t,i)}},z0=new Ci,ma=new z,fh=new z,fs=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):z0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(fh)),this.expandByPoint(ma.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},H0=0,Yn=new Ct,ph=new an,pr=new z,kn=new Ci,ga=new Ci,pn=new z,on=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?Na:Da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(kn.min,ga.min),kn.expandByPoint(pn),pn.addVectors(kn.max,ga.max),kn.expandByPoint(pn)):(kn.expandByPoint(ga.min),kn.expandByPoint(ga.max))}kn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)pn.fromBufferAttribute(o,l),c&&(pr.fromBufferAttribute(e,l),pn.add(pr)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new z,c[U]=new z;let u=new z,h=new z,d=new z,f=new pe,p=new pe,b=new pe,m=new z,g=new z;function y(U,L,k){l[U]=l[L]=l[k]=1,u.fromBufferAttribute(i,U),h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,k),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,L),b.fromBufferAttribute(r,k),h.sub(u),d.sub(u),p.sub(f),b.sub(f);let B=1/(p.x*b.y-b.x*p.y);isFinite(B)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(B),o[U].add(m),o[L].add(m),o[k].add(m),c[U].add(g),c[L].add(g),c[k].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,L=w.length;U<L;++U){let k=w[U],B=k.start,H=k.count;for(let D=B,q=B+H;D<q;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new z,C=new z,R=new z,x=new z;function E(U){R.fromBufferAttribute(s,U),x.copy(R);let L=o[U];M.copy(L),M.sub(R.multiplyScalar(R.dot(L))).normalize(),C.crossVectors(x,L);let B=C.dot(c[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,B)}for(let U=0,L=i.count;U<L;++U)l[U]&&E(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,u=new z,h=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let g=0;g<u;g++)d[p++]=l[f++]}return new Kn(d,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Sf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Pn=new z,Ua=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?su(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ap(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rp(e,this.data.array)}},mh=new z,G0=new z,V0=new et,ui=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=mh.subVectors(i,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||V0.getNormalMatrix(e),s=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},W0=0,Pi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=kr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=kh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ii=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,xa=new z,gr=new z,xr=new z,vr=new pe,va=new pe,Pp=new Ct,dl=new z,_a=new z,fl=new z,Ef=new pe,gh=new pe,Tf=new pe,qi=class extends an{constructor(e=new Ii){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new on;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ql(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Ua(i,3,0,!1)),mr.setAttribute("uv",new Ua(i,2,3,!1))}this.geometry=mr,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Pp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;pl(dl.set(-.5,-.5,0),xr,a,gr,s,r),pl(_a.set(.5,-.5,0),xr,a,gr,s,r),pl(fl.set(.5,.5,0),xr,a,gr,s,r),Ef.set(0,0),gh.set(1,0),Tf.set(1,1);let o=e.ray.intersectTriangle(dl,_a,fl,!1,xa);if(o===null&&(pl(_a.set(-.5,.5,0),xr,a,gr,s,r),gh.set(0,1),o=e.ray.intersectTriangle(dl,fl,_a,!1,xa),o===null))return;let c=e.ray.origin.distanceTo(xa);c<e.near||c>e.far||t.push({distance:c,point:xa.clone(),uv:Vi.getInterpolation(xa,dl,_a,fl,Ef,gh,Tf,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function pl(n,e,t,i,s,r){vr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(va.x=r*vr.x-s*vr.y,va.y=s*vr.x+r*vr.y):va.copy(vr),n.copy(e),n.x+=va.x,n.y+=va.y,n.applyMatrix4(Pp)}var Gi=new z,xh=new z,ml=new z,gl=new z,$l=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xh.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),gl.copy(this.origin).sub(xh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ml),o=gl.dot(this.direction),c=-gl.dot(ml),l=gl.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*c-o,d=a*o-c,p=r*u,h>=0)if(d>=-p)if(d<=p){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xh).addScaledVector(ml,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=i.x-a.x,y=i.y-a.y,w=i.z-a.z,M=Math.abs(c),C=Math.abs(l),R=Math.abs(u),x,E,U,L,k,B,H,D,q,j,Y,ue;if(M>=C&&M>=R?(U=c,B=h,q=p,ue=g,c>=0?(x=l,E=u,L=d,k=f,H=b,D=m,j=y,Y=w):(x=u,E=l,L=f,k=d,H=m,D=b,j=w,Y=y)):C>=R?(U=l,B=d,q=b,ue=y,l>=0?(x=u,E=c,L=f,k=h,H=m,D=p,j=w,Y=g):(x=c,E=u,L=h,k=f,H=p,D=m,j=g,Y=w)):(U=u,B=f,q=m,ue=w,u>=0?(x=c,E=l,L=h,k=d,H=p,D=b,j=g,Y=y):(x=l,E=c,L=d,k=h,H=b,D=p,j=y,Y=g)),U===0)return null;let ee=x/U,ce=E/U,fe=1/U,Le=L-ee*B,He=k-ce*B,ae=H-ee*q,Te=D-ce*q,Ue=j-ee*ue,Ye=Y-ce*ue,Ie=Ue*Te-Ye*ae,Ge=Le*Ye-He*Ue,Lt=ae*He-Te*Le;if(s){if(Ie<0||Ge<0||Lt<0)return null}else if((Ie<0||Ge<0||Lt<0)&&(Ie>0||Ge>0||Lt>0))return null;let Xe=Ie+Ge+Lt;if(Xe===0)return null;let se=fe*(Ie*B+Ge*q+Lt*ue);return(Xe>0?se<0:se>0)?null:this.at(se/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wf=new Ct,Fs=new $l,xl=new fs,Af=new z,vl=new z,_l=new z,yl=new z,vh=new z,bl=new z,Rf=new z,Ml=new z,te=class extends an{constructor(e=new on,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(vh.fromBufferAttribute(h,e),a?bl.addScaledVector(vh,u):bl.addScaledVector(vh.sub(t),u))}t.add(bl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(xl.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(xl,Af)===null||Fs.origin.distanceToSquared(Af)>(e.far-e.near)**2))&&(wf.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(wf),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,C=w;M<C;M+=3){let R=o.getX(M),x=o.getX(M+1),E=o.getX(M+2);s=Sl(this,g,e,i,l,u,h,R,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let y=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=Sl(this,a,e,i,l,u,h,y,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,C=w;M<C;M+=3){let R=M,x=M+1,E=M+2;s=Sl(this,g,e,i,l,u,h,R,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let y=m,w=m+1,M=m+2;s=Sl(this,a,e,i,l,u,h,y,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function X0(n,e,t,i,s,r,a,o){let c;if(e.side===yn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===_s,o),c===null)return null;Ml.copy(o),Ml.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ml);return l<t.near||l>t.far?null:{distance:l,point:Ml.clone(),object:n}}function Sl(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,vl),n.getVertexPosition(c,_l),n.getVertexPosition(l,yl);let u=X0(n,e,t,i,vl,_l,yl,Rf);if(u){let h=new z;Vi.getBarycoord(Rf,vl,_l,yl,h),s&&(u.uv=Vi.getInterpolatedAttribute(s,o,c,l,h,new pe)),r&&(u.uv1=Vi.getInterpolatedAttribute(r,o,c,l,h,new pe)),a&&(u.normal=Vi.getInterpolatedAttribute(a,o,c,l,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new z,materialIndex:0};Vi.getNormal(vl,_l,yl,d.normal),u.face=d,u.barycoord=h}return u}var Fa=class extends Ln{constructor(e=null,t=1,i=1,s,r,a,o,c,l=mn,u=mn,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oa=class extends Kn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new Ct,Cf=new Ct,El=[],Pf=new Ci,q0=new Ct,ya=new te,ba=new fs,Ba=class extends te{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),Pf.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),ba.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Cf.multiplyMatrices(i,_r),ya.matrixWorld=Cf,ya.raycast(e,El);for(let a=0,o=El.length;a<o;a++){let c=El[a];c.instanceId=r,c.object=this,t.push(c)}El.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(s*this.count),s,this.count,Ec,Qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Os=new fs,$0=new pe(.5,.5),Tl=new z,ps=class{constructor(e=new ui,t=new ui,i=new ui,s=new ui,r=new ui,a=new ui){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],y=r[12],w=r[13],M=r[14],C=r[15];if(s[0].setComponents(l-a,f-u,g-p,C-y).normalize(),s[1].setComponents(l+a,f+u,g+p,C+y).normalize(),s[2].setComponents(l+o,f+h,g+b,C+w).normalize(),s[3].setComponents(l-o,f-h,g-b,C-w).normalize(),i)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,g-m,C-M).normalize();else if(s[4].setComponents(l-c,f-d,g-m,C-M).normalize(),t===Jn)s[5].setComponents(l+c,f+d,g+m,C+M).normalize();else if(t===Tr)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=$0.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Tl.x=s.normal.x>0?e.max.x:e.min.x,Tl.y=s.normal.y>0?e.max.y:e.min.y,Tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new Ct,Zl=class n{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ps),i[s].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ka=class extends Ln{constructor(e=[],t=Xs,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kt=class extends Ln{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Ln{constructor(e,t,i=hi,s,r,a,o=mn,c=mn,l,u=Xi,h=1){if(u!==Xi&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},za=class extends $i{constructor(e,t=hi,i=Xs,s,r,a=mn,o=mn,c,l=Xi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ha=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nt=class n extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2));function p(b,m,g,y,w,M,C,R,x,E,U){let L=M/x,k=C/E,B=M/2,H=C/2,D=R/2,q=x+1,j=E+1,Y=0,ue=0,ee=new z;for(let ce=0;ce<j;ce++){let fe=ce*k-H;for(let Le=0;Le<q;Le++){let He=Le*L-B;ee[b]=He*y,ee[m]=fe*w,ee[g]=D,l.push(ee.x,ee.y,ee.z),ee[b]=0,ee[m]=0,ee[g]=R>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Le/x),h.push(1-ce/E),Y+=1}}for(let ce=0;ce<E;ce++)for(let fe=0;fe<x;fe++){let Le=d+fe+q*ce,He=d+fe+q*(ce+1),ae=d+(fe+1)+q*(ce+1),Te=d+(fe+1)+q*ce;c.push(Le,He,Te),c.push(He,ae,Te),ue+=6}o.addGroup(f,ue,U),f+=ue,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ga=class n extends on{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=i*2+r,b=s+1,m=new z,g=new z;for(let y=0;y<=p;y++){let w=0,M=0,C=0,R=0;if(y<=i){let U=y/i,L=U*Math.PI/2;M=-u-e*Math.cos(L),C=e*Math.sin(L),R=-e*Math.cos(L),w=U*h}else if(y<=i+r){let U=(y-i)/r;M=-u+U*t,C=e,R=0,w=h+U*d}else{let U=(y-i-r)/i,L=U*Math.PI/2;M=u+e*Math.sin(L),C=e*Math.cos(L),R=e*Math.sin(L),w=h+d+U*h}let x=Math.max(0,Math.min(1,w/f)),E=0;y===0?E=.5/s:y===p&&(E=-.5/s);for(let U=0;U<=s;U++){let L=U/s,k=L*Math.PI*2,B=Math.sin(k),H=Math.cos(k);g.x=-C*H,g.y=M,g.z=C*B,o.push(g.x,g.y,g.z),m.set(-C*H,R,C*B),m.normalize(),c.push(m.x,m.y,m.z),l.push(L+E,x)}if(y>0){let U=(y-1)*b;for(let L=0;L<s;L++){let k=U+L,B=U+L+1,H=y*b+L,D=y*b+L+1;a.push(k,B,H),a.push(B,D,H)}}}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Cr=class n extends on{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new z,u=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},it=class n extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,b=[],m=i/2,g=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function y(){let M=new z,C=new z,R=0,x=(t-e)/i;for(let E=0;E<=r;E++){let U=[],L=E/r,k=L*(t-e)+e;for(let B=0;B<=s;B++){let H=B/s,D=H*c+o,q=Math.sin(D),j=Math.cos(D);C.x=k*q,C.y=-L*i+m,C.z=k*j,h.push(C.x,C.y,C.z),M.set(q,x,j).normalize(),d.push(M.x,M.y,M.z),f.push(H,1-L),U.push(p++)}b.push(U)}for(let E=0;E<s;E++)for(let U=0;U<r;U++){let L=b[U][E],k=b[U+1][E],B=b[U+1][E+1],H=b[U][E+1];(e>0||U!==0)&&(u.push(L,k,H),R+=3),(t>0||U!==r-1)&&(u.push(k,B,H),R+=3)}l.addGroup(g,R,0),g+=R}function w(M){let C=p,R=new pe,x=new z,E=0,U=M===!0?e:t,L=M===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*L,0),d.push(0,L,0),f.push(.5,.5),p++;let k=p;for(let B=0;B<=s;B++){let D=B/s*c+o,q=Math.cos(D),j=Math.sin(D);x.x=U*j,x.y=m*L,x.z=U*q,h.push(x.x,x.y,x.z),d.push(0,L,0),R.x=q*.5+.5,R.y=j*.5*L+.5,f.push(R.x,R.y),p++}for(let B=0;B<s;B++){let H=C+B,D=k+B;M===!0?u.push(D,D+1,H):u.push(D+1,D,H),E+=3}l.addGroup(g,E,M===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class n extends it{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yl=class n extends on{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new z,M=new z,C=new z;for(let R=0;R<t.length;R+=3)f(t[R+0],w),f(t[R+1],M),f(t[R+2],C),c(w,M,C,y)}function c(y,w,M,C){let R=C+1,x=[];for(let E=0;E<=R;E++){x[E]=[];let U=y.clone().lerp(M,E/R),L=w.clone().lerp(M,E/R),k=R-E;for(let B=0;B<=k;B++)B===0&&E===R?x[E][B]=U:x[E][B]=U.clone().lerp(L,B/k)}for(let E=0;E<R;E++)for(let U=0;U<2*(R-E)-1;U++){let L=Math.floor(U/2);U%2===0?(d(x[E][L+1]),d(x[E+1][L]),d(x[E][L])):(d(x[E][L+1]),d(x[E+1][L+1]),d(x[E+1][L]))}}function l(y){let w=new z;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(y),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function u(){let y=new z;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let M=m(y)/2/Math.PI+.5,C=g(y)/Math.PI+.5;a.push(M,1-C)}p(),h()}function h(){for(let y=0;y<a.length;y+=6){let w=a[y+0],M=a[y+2],C=a[y+4],R=Math.max(w,M,C),x=Math.min(w,M,C);R>.9&&x<.1&&(w<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let M=y*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function p(){let y=new z,w=new z,M=new z,C=new z,R=new pe,x=new pe,E=new pe;for(let U=0,L=0;U<r.length;U+=9,L+=6){y.set(r[U+0],r[U+1],r[U+2]),w.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),R.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),E.set(a[L+4],a[L+5]),C.copy(y).add(w).add(M).divideScalar(3);let k=m(C);b(R,L+0,y,k),b(x,L+2,w,k),b(E,L+4,M,k)}}function b(y,w,M,C){C<0&&y.x===1&&(a[w]=y.x-1),M.x===0&&M.z===0&&(a[w]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new pe:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],a=[],o=new z,c=new Ct;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends zn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends Ir{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Lf=new z,Df=new z,_h=new jh,yh=new jh,bh=new jh,Kl=class extends zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Df.subVectors(s[0],s[1]).add(s[0]),l=Df);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),_h.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,b,m),yh.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,b,m),bh.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&(_h.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),yh.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),bh.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(_h.calc(c),yh.calc(c),bh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Z0(n,e){let t=1-n;return t*t*e}function Y0(n,e){return 2*(1-n)*n*e}function J0(n,e){return n*n*e}function Sa(n,e,t,i){return Z0(n,e)+Y0(n,t)+J0(n,i)}function K0(n,e){let t=1-n;return t*t*t*e}function j0(n,e){let t=1-n;return 3*t*t*n*e}function Q0(n,e){return 3*(1-n)*n*n*e}function eg(n,e){return n*n*n*e}function Ea(n,e,t,i,s){return K0(n,e)+j0(n,t)+Q0(n,i)+eg(n,s)}var Va=class extends zn{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ea(e,s.x,r.x,a.x,o.x),Ea(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends zn{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ea(e,s.x,r.x,a.x,o.x),Ea(e,s.y,r.y,a.y,o.y),Ea(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends zn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends zn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends zn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Sa(e,s.x,r.x,a.x),Sa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends zn{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Sa(e,s.x,r.x,a.x),Sa(e,s.y,r.y,a.y),Sa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Nf(o,c.x,l.x,u.x,h.x),Nf(o,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Ah=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:Kl,CubicBezierCurve:Va,CubicBezierCurve3:jl,EllipseCurve:Ir,LineCurve:Wa,LineCurve3:Ql,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:ec,SplineCurve:qa}),tc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ah[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ah[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$a=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Wa(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Xa(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Va(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new qa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Ir(e,t,i,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ms=class extends $a{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new $a().fromJSON(s))}return this}};function tg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ip(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=ag(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let u=o,h=c;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return Za(r,a,t,o,c,l,0),a}function Ip(n,e,t,i,s){let r;if(s===xg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Uf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Uf(a/i|0,n[a],n[a+1],r);return r&&Lr(r,r.next)&&(Ja(r),r=r.next),r}function Hs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Lr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Ja(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Za(n,e,t,i,s,r,a){if(!n)return;!a&&r&&hg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?ig(n,i,s,r):ng(n)){e.push(c.i,n.i,l.i),Ja(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=sg(Hs(n),e),Za(n,e,t,i,s,r,2)):a===2&&rg(n,e,t,i,s,r):Za(Hs(n),e,t,i,s,r,1);break}}}function ng(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Ma(s,o,r,c,a,l,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ig(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(u,h,d),b=Math.max(o,c,l),m=Math.max(u,h,d),g=Rh(f,p,e,t,i),y=Rh(b,m,e,t,i),w=n.prevZ,M=n.nextZ;for(;w&&w.z>=g&&M&&M.z<=y;){if(w.x>=f&&w.x<=b&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&Ma(o,u,c,h,l,d,w.x,w.y)&&Wt(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ma(o,u,c,h,l,d,M.x,M.y)&&Wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=b&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&Ma(o,u,c,h,l,d,w.x,w.y)&&Wt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ma(o,u,c,h,l,d,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function sg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Lr(i,s)&&Dp(i,t,t.next,s)&&Ya(i,s)&&Ya(s,i)&&(e.push(i.i,t.i,s.i),Ja(t),Ja(t.next),t=n=s),t=t.next}while(t!==n);return Hs(t)}function rg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pg(a,o)){let c=Np(a,o);a=Hs(a,a.next),c=Hs(c,c.next),Za(a,e,t,i,s,r,0),Za(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ag(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Ip(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(fg(l))}s.sort(og);for(let r=0;r<s.length;r++)t=lg(s[r],t);return t}function og(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function lg(n,e){let t=cg(n,e);if(!t)return e;let i=Np(t,n);return Hs(i,i.next),Hs(t,t.next)}function cg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Lr(n,t))return t;do{if(Lr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Lp(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Ya(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&ug(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function ug(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function hg(n,e,t,i){let s=n;do s.z===0&&(s.z=Rh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dg(s)}function dg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Rh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function fg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Lp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ma(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Lp(n,e,t,i,s,r,a,o)}function pg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!mg(n,e)&&(Ya(n,e)&&Ya(e,n)&&gg(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||Lr(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Lr(n,e){return n.x===e.x&&n.y===e.y}function Dp(n,e,t,i){let s=Al(Wt(n,e,t)),r=Al(Wt(n,e,i)),a=Al(Wt(t,i,n)),o=Al(Wt(t,i,e));return!!(s!==r&&a!==o||s===0&&wl(n,t,e)||r===0&&wl(n,i,e)||a===0&&wl(t,n,i)||o===0&&wl(t,e,i))}function wl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Al(n){return n>0?1:n<0?-1:0}function mg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Dp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ya(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function gg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Np(n,e){let t=Ch(n.i,n.x,n.y),i=Ch(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Uf(n,e,t,i){let s=Ch(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ch(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ph=class{static triangulate(e,t,i=2){return tg(e,t,i)}},Ti=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ff(e),Of(i,e);let a=e.length;t.forEach(Ff);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Of(i,t[c]);let o=Ph.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Ff(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Of(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Dr=class n extends on{constructor(e=new ms([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:vg,w,M=!1,C,R,x,E;if(g){w=g.getSpacedPoints(u),M=!0,d=!1;let de=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(u,de),R=new z,x=new z,E=new z}d||(m=0,f=0,p=0,b=0);let U=o.extractPoints(l),L=U.shape,k=U.holes;if(!Ti.isClockWise(L)){L=L.reverse();for(let de=0,Me=k.length;de<Me;de++){let ve=k[de];Ti.isClockWise(ve)&&(k[de]=ve.reverse())}}function H(de){let ve=10000000000000001e-36,ge=de[0];for(let we=1;we<=de.length;we++){let st=we%de.length,Be=de[st],at=Be.x-ge.x,pt=Be.y-ge.y,xt=at*at+pt*pt,W=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(ge.x),Math.abs(ge.y)),$t=ve*W*W;if(xt<=$t){de.splice(st,1),we--;continue}ge=Be}}H(L),k.forEach(H);let D=k.length,q=L;for(let de=0;de<D;de++){let Me=k[de];L=L.concat(Me)}function j(de,Me,ve){return Me||je("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Me,ve)}let Y=L.length;function ue(de,Me,ve){let ge,we,st,Be=de.x-Me.x,at=de.y-Me.y,pt=ve.x-de.x,xt=ve.y-de.y,W=Be*Be+at*at,$t=Be*xt-at*pt;if(Math.abs($t)>Number.EPSILON){let ot=Math.sqrt(W),At=Math.sqrt(pt*pt+xt*xt),Ee=Me.x-at/ot,Nt=Me.y+Be/ot,qe=ve.x-xt/At,Ve=ve.y+pt/At,P=((qe-Ee)*xt-(Ve-Nt)*pt)/(Be*xt-at*pt);ge=Ee+Be*P-de.x,we=Nt+at*P-de.y;let S=ge*ge+we*we;if(S<=2)return new pe(ge,we);st=Math.sqrt(S/2)}else{let ot=!1;Be>Number.EPSILON?pt>Number.EPSILON&&(ot=!0):Be<-Number.EPSILON?pt<-Number.EPSILON&&(ot=!0):Math.sign(at)===Math.sign(xt)&&(ot=!0),ot?(ge=-at,we=Be,st=Math.sqrt(W)):(ge=Be,we=at,st=Math.sqrt(W/2))}return new pe(ge/st,we/st)}let ee=[];for(let de=0,Me=q.length,ve=Me-1,ge=de+1;de<Me;de++,ve++,ge++)ve===Me&&(ve=0),ge===Me&&(ge=0),ee[de]=ue(q[de],q[ve],q[ge]);let ce=[],fe,Le=ee.concat();for(let de=0,Me=D;de<Me;de++){let ve=k[de];fe=[];for(let ge=0,we=ve.length,st=we-1,Be=ge+1;ge<we;ge++,st++,Be++)st===we&&(st=0),Be===we&&(Be=0),fe[ge]=ue(ve[ge],ve[st],ve[Be]);ce.push(fe),Le=Le.concat(fe)}let He;if(m===0)He=Ti.triangulateShape(q,k);else{let de=[],Me=[];for(let ve=0;ve<m;ve++){let ge=ve/m,we=f*Math.cos(ge*Math.PI/2),st=p*Math.sin(ge*Math.PI/2)+b;for(let Be=0,at=q.length;Be<at;Be++){let pt=j(q[Be],ee[Be],st);Ge(pt.x,pt.y,-we),ge===0&&de.push(pt)}for(let Be=0,at=D;Be<at;Be++){let pt=k[Be];fe=ce[Be];let xt=[];for(let W=0,$t=pt.length;W<$t;W++){let ot=j(pt[W],fe[W],st);Ge(ot.x,ot.y,-we),ge===0&&xt.push(ot)}ge===0&&Me.push(xt)}}He=Ti.triangulateShape(de,Me)}let ae=He.length,Te=p+b;for(let de=0;de<Y;de++){let Me=d?j(L[de],Le[de],Te):L[de];M?(x.copy(C.normals[0]).multiplyScalar(Me.x),R.copy(C.binormals[0]).multiplyScalar(Me.y),E.copy(w[0]).add(x).add(R),Ge(E.x,E.y,E.z)):Ge(Me.x,Me.y,0)}for(let de=1;de<=u;de++)for(let Me=0;Me<Y;Me++){let ve=d?j(L[Me],Le[Me],Te):L[Me];M?(x.copy(C.normals[de]).multiplyScalar(ve.x),R.copy(C.binormals[de]).multiplyScalar(ve.y),E.copy(w[de]).add(x).add(R),Ge(E.x,E.y,E.z)):Ge(ve.x,ve.y,h/u*de)}for(let de=m-1;de>=0;de--){let Me=de/m,ve=f*Math.cos(Me*Math.PI/2),ge=p*Math.sin(Me*Math.PI/2)+b;for(let we=0,st=q.length;we<st;we++){let Be=j(q[we],ee[we],ge);Ge(Be.x,Be.y,h+ve)}for(let we=0,st=k.length;we<st;we++){let Be=k[we];fe=ce[we];for(let at=0,pt=Be.length;at<pt;at++){let xt=j(Be[at],fe[at],ge);M?Ge(xt.x,xt.y+w[u-1].y,w[u-1].x+ve):Ge(xt.x,xt.y,h+ve)}}}Ue(),Ye();function Ue(){let de=s.length/3;if(d){let Me=0,ve=Y*Me;for(let ge=0;ge<ae;ge++){let we=He[ge];Lt(we[2]+ve,we[1]+ve,we[0]+ve)}Me=u+m*2,ve=Y*Me;for(let ge=0;ge<ae;ge++){let we=He[ge];Lt(we[0]+ve,we[1]+ve,we[2]+ve)}}else{for(let Me=0;Me<ae;Me++){let ve=He[Me];Lt(ve[2],ve[1],ve[0])}for(let Me=0;Me<ae;Me++){let ve=He[Me];Lt(ve[0]+Y*u,ve[1]+Y*u,ve[2]+Y*u)}}i.addGroup(de,s.length/3-de,0)}function Ye(){let de=s.length/3,Me=0;Ie(q,Me),Me+=q.length;for(let ve=0,ge=k.length;ve<ge;ve++){let we=k[ve];Ie(we,Me),Me+=we.length}i.addGroup(de,s.length/3-de,1)}function Ie(de,Me){let ve=de.length;for(;--ve>=0;){let ge=ve,we=ve-1;we<0&&(we=de.length-1);for(let st=0,Be=u+m*2;st<Be;st++){let at=Y*st,pt=Y*(st+1),xt=Me+ge+at,W=Me+we+at,$t=Me+we+pt,ot=Me+ge+pt;Xe(xt,W,$t,ot)}}}function Ge(de,Me,ve){c.push(de),c.push(Me),c.push(ve)}function Lt(de,Me,ve){se(de),se(Me),se(ve);let ge=s.length/3,we=y.generateTopUV(i,s,ge-3,ge-2,ge-1);Fe(we[0]),Fe(we[1]),Fe(we[2])}function Xe(de,Me,ve,ge){se(de),se(Me),se(ge),se(Me),se(ve),se(ge);let we=s.length/3,st=y.generateSideWallUV(i,s,we-6,we-3,we-2,we-1);Fe(st[0]),Fe(st[1]),Fe(st[3]),Fe(st[1]),Fe(st[2]),Fe(st[3])}function se(de){s.push(c[de*3+0]),s.push(c[de*3+1]),s.push(c[de*3+2])}function Fe(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return _g(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ah[s.type]().fromJSON(s)),new n(i,e.options)}},vg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new pe(r,a),new pe(o,c),new pe(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-h),new pe(d,1-p),new pe(b,1-g)]:[new pe(o,1-c),new pe(u,1-h),new pe(f,1-p),new pe(m,1-g)]}};function _g(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ka=class n extends Yl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ht=class n extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],p=[],b=[],m=[];for(let g=0;g<u;g++){let y=g*d-a;for(let w=0;w<l;w++){let M=w*h-r;p.push(M,-y,0),b.push(0,0,1),m.push(w/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let w=y+l*g,M=y+l*(g+1),C=y+1+l*(g+1),R=y+1+l*g;f.push(w,M,R),f.push(M,C,R)}this.setIndex(f),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(b,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ja=class n extends on{constructor(e=new ms([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(a,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;Ti.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Ti.isClockWise(y)===!0&&(p[m]=y.reverse())}let b=Ti.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=b.length;m<g;m++){let y=b[m],w=y[0]+h,M=y[1]+h,C=y[2]+h;i.push(w,M,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function yg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var It=class n extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new z,d=new z,f=[],p=[],b=[],m=[];for(let g=0;g<=i;g++){let y=[],w=g/i,M=a+w*o,C=e*Math.cos(M),R=Math.sqrt(e*e-C*C),x=0;g===0&&a===0?x=.5/t:g===i&&c===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let U=E/t,L=s+U*r;h.x=-R*Math.cos(L),h.y=C,h.z=R*Math.sin(L),p.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),m.push(U+x,1-w),y.push(l++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let w=u[g][y+1],M=u[g][y],C=u[g+1][y],R=u[g+1][y+1];(g!==0||a>0)&&f.push(w,M,R),(g!==i-1||c<Math.PI)&&f.push(M,C,R)}this.setIndex(f),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(b,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gt=class n extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new z,f=new z,p=new z;for(let b=0;b<=i;b++){let m=a+b/i*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,y=(s+1)*(b-1)+m-1,w=(s+1)*(b-1)+m,M=(s+1)*b+m;c.push(g,y,M),c.push(y,w,M)}this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Bf(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let s in i)e[s]=i[s]}return e}function Bf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var ji={clone:$s,merge:wn},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=Sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nr=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ur=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qa=class extends Pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nc=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Rl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends gs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:r=e,o=2*t-i;break;case wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Th:a=e,c=2*i-t;break;case wh:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),b=p*p,m=b*p,g=-d*m+2*d*b-d*p,y=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*b+.5*p,M=f*m-f*b;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+y*a[l+C]+w*a[c+C]+M*a[h+C];return r}},rc=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},ac=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oc=class extends gs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[l+p],m=a[c+p],g=f*d+p*2,y=h[g],w=h[g+1],M=e*d+p*2,C=u[M],R=u[M+1],x=Tg(i,t,y,C,s);r[p]=Up(x,b,w,R,m)}return r}};function Up(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Eg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Tg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Up(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Eg(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Rl(e.settings)&&(i.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case Hl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break;case Sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Rl(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Rl(this.settings)&&(zf(this.settings.inTangents,e),zf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&A0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let b=t[h+p];if(b!==t[d+p]||b!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function zf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Hl;var xs=class extends Hn{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Ta;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};lc.prototype.ValueTypeName="color";var cc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};cc.prototype.ValueTypeName="number";var uc=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ai.slerpFlat(r,0,a,l-o,a,l,c);return r}},eo=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Hn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ta;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};hc.prototype.ValueTypeName="vector";var dc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new dc,fc=class{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},to=class extends Fr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mh=new Ct,Hf=new z,Gf=new z,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Mh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=new z,Pl=new Ai,Si=new z,io=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Pl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Cl,Pl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new z,Vf=new pe,Wf=new pe,vn=class extends io{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ku*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Ku*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Wf),t.subVectors(Wf,Vf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ku*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ih=class extends no{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},so=class extends Fr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gs=class extends io{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lh=class extends no{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var br=-90,Mr=1,Or=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(br,Mr,e,t);s.layers=this.layers,this.add(s);let r=new vn(br,Mr,e,t);r.layers=this.layers,this.add(r);let a=new vn(br,Mr,e,t);a.layers=this.layers,this.add(a);let o=new vn(br,Mr,e,t);o.layers=this.layers,this.add(o);let c=new vn(br,Mr,e,t);c.layers=this.layers,this.add(c);let l=new vn(br,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},pc=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ao=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wg(){this._document.hidden===!1&&this.reset()}var ed="\\[\\]\\.:\\/",Ag=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",Rg="[^"+ed.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",td),Pg=/(WCOD+)?/.source.replace("WCOD",Rg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),Dg=new RegExp("^"+Cg+Pg+Ig+Lg+"$"),Ng=["material","materials","bones","map"],Dh=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(e){let t=Dg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Dh;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var oo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var od=class od{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};od.prototype.isMatrix2=!0;var Nh=od;function nd(n,e,t,i){let s=Ug(i);switch(t){case Xh:return n*e;case Ec:return n*e/s.components*s.byteLength;case Tc:return n*e/s.components*s.byteLength;case ys:return n*e*2/s.components*s.byteLength;case wc:return n*e*2/s.components*s.byteLength;case qh:return n*e*3/s.components*s.byteLength;case di:return n*e*4/s.components*s.byteLength;case Ac:return n*e*4/s.components*s.byteLength;case vo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Ic:return Math.max(n,16)*Math.max(e,8)/4;case Rc:case Pc:return Math.max(n,8)*Math.max(e,8)/2;case Lc:case Dc:case Uc:case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Mo:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jc:case Qc:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case So:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(n){switch(n){case Nn:case Hh:return{byteLength:1,components:1};case Hr:case Gh:case ln:return{byteLength:2,components:1};case Mc:case Sc:return{byteLength:2,components:4};case hi:case bc:case Qn:return{byteLength:4,components:1};case Vh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Og(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],b=h[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let b=h[f];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Cx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ux=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Mv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`#include <common>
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
}`,Wv=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xv=`#define DISTANCE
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
}`,qv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`uniform float scale;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#define LAMBERT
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
}`,e_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,t_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,r_=`#define PHONG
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
}`,a_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,o_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,c_=`#define TOON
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
}`,u_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,h_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Bg,alphahash_pars_fragment:kg,alphamap_fragment:zg,alphamap_pars_fragment:Hg,alphatest_fragment:Gg,alphatest_pars_fragment:Vg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:$g,begin_vertex:Zg,beginnormal_vertex:Yg,bsdfs:Jg,iridescence_fragment:Kg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:tx,clipping_planes_vertex:nx,color_fragment:ix,color_pars_fragment:sx,color_pars_vertex:rx,color_vertex:ax,common:ox,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:ux,emissivemap_fragment:hx,emissivemap_pars_fragment:dx,colorspace_fragment:fx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:xx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Cx,envmap_vertex:_x,fog_vertex:yx,fog_pars_vertex:bx,fog_fragment:Mx,fog_pars_fragment:Sx,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Tx,lights_lambert_fragment:wx,lights_lambert_pars_fragment:Ax,lights_pars_begin:Rx,lights_toon_fragment:Px,lights_toon_pars_fragment:Ix,lights_phong_fragment:Lx,lights_phong_pars_fragment:Dx,lights_physical_fragment:Nx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Fx,lights_fragment_maps:Ox,lights_fragment_end:Bx,lightprobes_pars_fragment:kx,logdepthbuf_fragment:zx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Vx,map_fragment:Wx,map_pars_fragment:Xx,map_particle_fragment:qx,map_particle_pars_fragment:$x,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Yx,morphinstance_vertex:Jx,morphcolor_vertex:Kx,morphnormal_vertex:jx,morphtarget_pars_vertex:Qx,morphtarget_vertex:ev,normal_fragment_begin:tv,normal_fragment_maps:nv,normal_pars_fragment:iv,normal_pars_vertex:sv,normal_vertex:rv,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:ov,clearcoat_normal_fragment_maps:lv,clearcoat_pars_fragment:cv,iridescence_pars_fragment:uv,opaque_fragment:hv,packing:dv,premultiplied_alpha_fragment:fv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:yv,shadowmap_vertex:bv,shadowmask_pars_fragment:Mv,skinbase_vertex:Sv,skinning_pars_vertex:Ev,skinning_vertex:Tv,skinnormal_vertex:wv,specularmap_fragment:Av,specularmap_pars_fragment:Rv,tonemapping_fragment:Cv,tonemapping_pars_fragment:Pv,transmission_fragment:Iv,transmission_pars_fragment:Lv,uv_pars_fragment:Dv,uv_pars_vertex:Nv,uv_vertex:Uv,worldpos_vertex:Fv,background_vert:Ov,background_frag:Bv,backgroundCube_vert:kv,backgroundCube_frag:zv,cube_vert:Hv,cube_frag:Gv,depth_vert:Vv,depth_frag:Wv,distance_vert:Xv,distance_frag:qv,equirect_vert:$v,equirect_frag:Zv,linedashed_vert:Yv,linedashed_frag:Jv,meshbasic_vert:Kv,meshbasic_frag:jv,meshlambert_vert:Qv,meshlambert_frag:e_,meshmatcap_vert:t_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:a_,meshphysical_vert:o_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:u_,points_vert:h_,points_frag:d_,shadow_vert:f_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},De={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Di={basic:{uniforms:wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:wn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:wn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:wn([De.points,De.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:wn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:wn([De.common,De.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:wn([De.sprite,De.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:wn([De.common,De.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:wn([De.lights,De.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Di.physical={uniforms:wn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var ru={r:0,b:0,g:0},x_=new Ct,rm=new et;rm.set(-1,0,0,0,1,0,0,0,1);function v_(n,e,t,i,s,r){let a=new Ze(0),o=s===!0?0:1,c,l,u=null,h=0,d=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let M=y.backgroundBlurriness>0;w=e.get(w,M)}return w}function p(y){let w=!1,M=f(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),w=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,w){let M=f(w);M&&M.isCubeTexture?(l===void 0&&(l=new te(new nt(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:$s(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,R,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rm),l.material.toneMapped=ht.getTransfer(M.colorSpace)!==bt,(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new te(new Ht(2,2),new gn({name:"BackgroundMaterial",uniforms:$s(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ht.getTransfer(M.colorSpace)!==bt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,w){y.getRGB(ru,Qh(n)),t.buffers.color.setClear(ru.r,ru.g,ru.b,w,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:b,dispose:g}}function __(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(k,B,H,D,q){let j=!1,Y=h(k,D,H,B);r!==Y&&(r=Y,l(r.object)),j=f(k,D,H,q),j&&p(k,D,H,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(k,B,H,D),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function u(k){return n.deleteVertexArray(k)}function h(k,B,H,D){let q=D.wireframe===!0,j=i[B.id];j===void 0&&(j={},i[B.id]=j);let Y=k.isInstancedMesh===!0?k.id:0,ue=j[Y];ue===void 0&&(ue={},j[Y]=ue);let ee=ue[H.id];ee===void 0&&(ee={},ue[H.id]=ee);let ce=ee[q];return ce===void 0&&(ce=d(c()),ee[q]=ce),ce}function d(k){let B=[],H=[],D=[];for(let q=0;q<t;q++)B[q]=0,H[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:D,object:k,attributes:{},index:null}}function f(k,B,H,D){let q=r.attributes,j=B.attributes,Y=0,ue=H.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let fe=q[ee],Le=j[ee];if(Le===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(Le=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(Le=k.instanceColor)),fe===void 0||fe.attribute!==Le||Le&&fe.data!==Le.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function p(k,B,H,D){let q={},j=B.attributes,Y=0,ue=H.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let fe=j[ee];fe===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(fe=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(fe=k.instanceColor));let Le={};Le.attribute=fe,fe&&fe.data&&(Le.data=fe.data),q[ee]=Le,Y++}r.attributes=q,r.attributesNum=Y,r.index=D}function b(){let k=r.newAttributes;for(let B=0,H=k.length;B<H;B++)k[B]=0}function m(k){g(k,0)}function g(k,B){let H=r.newAttributes,D=r.enabledAttributes,q=r.attributeDivisors;H[k]=1,D[k]===0&&(n.enableVertexAttribArray(k),D[k]=1),q[k]!==B&&(n.vertexAttribDivisor(k,B),q[k]=B)}function y(){let k=r.newAttributes,B=r.enabledAttributes;for(let H=0,D=B.length;H<D;H++)B[H]!==k[H]&&(n.disableVertexAttribArray(H),B[H]=0)}function w(k,B,H,D,q,j,Y){Y===!0?n.vertexAttribIPointer(k,B,H,q,j):n.vertexAttribPointer(k,B,H,D,q,j)}function M(k,B,H,D){b();let q=D.attributes,j=H.getAttributes(),Y=B.defaultAttributeValues;for(let ue in j){let ee=j[ue];if(ee.location>=0){let ce=q[ue];if(ce===void 0&&(ue==="instanceMatrix"&&k.instanceMatrix&&(ce=k.instanceMatrix),ue==="instanceColor"&&k.instanceColor&&(ce=k.instanceColor)),ce!==void 0){let fe=ce.normalized,Le=ce.itemSize,He=e.get(ce);if(He===void 0)continue;let ae=He.buffer,Te=He.type,Ue=He.bytesPerElement,Ye=Te===n.INT||Te===n.UNSIGNED_INT||ce.gpuType===bc;if(ce.isInterleavedBufferAttribute){let Ie=ce.data,Ge=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,Lt=ce.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let Xe=0;Xe<ee.locationSize;Xe++)g(ee.location+Xe,Ie.meshPerAttribute);k.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let Xe=0;Xe<ee.locationSize;Xe++)m(ee.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Xe=0;Xe<ee.locationSize;Xe++)w(ee.location+Xe,Le/ee.locationSize,Te,fe,Ge*Ue,(Lt+Le/ee.locationSize*Xe)*Ue,Ye)}else{if(ce.isInstancedBufferAttribute){for(let Ie=0;Ie<ee.locationSize;Ie++)g(ee.location+Ie,ce.meshPerAttribute);k.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ie=0;Ie<ee.locationSize;Ie++)m(ee.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Ie=0;Ie<ee.locationSize;Ie++)w(ee.location+Ie,Le/ee.locationSize,Te,fe,Le*Ue,Le/ee.locationSize*Ie*Ue,Ye)}}else if(Y!==void 0){let fe=Y[ue];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(ee.location,fe);break;case 3:n.vertexAttrib3fv(ee.location,fe);break;case 4:n.vertexAttrib4fv(ee.location,fe);break;default:n.vertexAttrib1fv(ee.location,fe)}}}}y()}function C(){U();for(let k in i){let B=i[k];for(let H in B){let D=B[H];for(let q in D){let j=D[q];for(let Y in j)u(j[Y].object),delete j[Y];delete D[q]}}delete i[k]}}function R(k){if(i[k.id]===void 0)return;let B=i[k.id];for(let H in B){let D=B[H];for(let q in D){let j=D[q];for(let Y in j)u(j[Y].object),delete j[Y];delete D[q]}}delete i[k.id]}function x(k){for(let B in i){let H=i[B];for(let D in H){let q=H[D];if(q[k.id]===void 0)continue;let j=q[k.id];for(let Y in j)u(j[Y].object),delete j[Y];delete q[k.id]}}}function E(k){for(let B in i){let H=i[B],D=k.isInstancedMesh===!0?k.id:0,q=H[D];if(q!==void 0){for(let j in q){let Y=q[j];for(let ue in Y)u(Y[ue].object),delete Y[ue];delete q[j]}delete H[D],Object.keys(H).length===0&&delete i[B]}}}function U(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function y_(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function b_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==di&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Nn&&x!==Qn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:C,samples:R}}function M_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ui,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let y=r?0:i,w=y*4,M=g.clippingState||null;c.value=M,M=u(p,d,w,f);for(let C=0;C!==w;++C)M[C]=t[C];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let g=f+b*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=f;w!==b;++w,M+=4)a.copy(h[w]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Ao=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Zi});r.uniforms.tEquirect.value=t;let a=new te(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=In),new Or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Op=256,S_=3,E_=20,am=256,om=16,T_=3,w_=new z,A_=new Ze,Vr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Or(1,10,null),this._boxMesh=new te(new nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=w_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(A_));let m=new Or(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Op,wp(e))}_fromTexture(e,t){e.mapping===Xs||e.mapping===zr?this._setSize(e.image.length===0?Op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Bp(e,!1,!1),i=Math.log2(e)-S_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xs||e.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/om);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-T_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(am*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Bp(n,e,t){return new Ao(n,{minFilter:Yi,generateMipmaps:e,type:ln,colorSpace:wa,depthBuffer:t})}function Ro(n,e,t){return new gn({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:yn,blending:Zi,depthTest:!1,depthWrite:!1})}function R_(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${am}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C_(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:om}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function P_(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function kp(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zp(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vc||f===_c)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new Ao(p.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===vc||f===_c,b=f===Xs||f===zr;if(p||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Vr(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||b&&y&&c(y)?(i===null&&(i=new Vr(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===vc?d.mapping=Xs:f===_c&&(d.mapping=zr),d}function c(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function L_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Bs("WebGLRenderer: "+i+" extension not supported."),s}}}function D_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(p){let b=p.attributes;for(let m in b)e.update(b[m],n.ARRAY_BUFFER)}function h(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=b!==null?b.array.length:m.array.length/3-1,w=m.count>=65535?Na:Da,M=new w(Math.ceil(y/3)*6,1),C=M.array;if(b!==null){let x=b.array;g=b.version;for(let E=0,U=0;E<y;E+=3){let L=x[E+0],k=x[E+1],B=x[E+2];C[U++]=L,C[U++]=k,C[U++]=k,C[U++]=B,C[U++]=B,C[U++]=L}}else{g=m.version;for(let x=0,E=0;x<y;x+=3){let U=x+0,L=x+1,k=x+2;C[E++]=U,C[E++]=L,C[E++]=L,C[E++]=k,C[E++]=k,C[E++]=U}}M.version=g;let R=r.get(p);R&&e.remove(R),r.set(p,M)}function d(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function N_(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function l(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function U_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function F_(n,e,t){let i=new WeakMap,s=new zt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let U=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),b===!0&&(w=3);let M=o.attributes.position.count*w,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*C*4*h),x=new Pa(R,M,C,h);x.type=Qn,x.needsUpdate=!0;let E=w*4;for(let L=0;L<h;L++){let k=m[L],B=g[L],H=y[L],D=M*C*4*L;for(let q=0;q<k.count;q++){let j=q*E;f===!0&&(s.fromBufferAttribute(k,q),R[D+j+0]=s.x,R[D+j+1]=s.y,R[D+j+2]=s.z,R[D+j+3]=0),p===!0&&(s.fromBufferAttribute(B,q),R[D+j+4]=s.x,R[D+j+5]=s.y,R[D+j+6]=s.z,R[D+j+7]=0),b===!0&&(s.fromBufferAttribute(H,q),R[D+j+8]=s.x,R[D+j+9]=s.y,R[D+j+10]=s.z,R[D+j+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new pe(M,C)},i.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function O_(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var B_={[uo]:"LINEAR_TONE_MAPPING",[ho]:"REINHARD_TONE_MAPPING",[fo]:"CINEON_TONE_MAPPING",[Ws]:"ACES_FILMIC_TONE_MAPPING",[mo]:"AGX_TONE_MAPPING",[go]:"NEUTRAL_TONE_MAPPING",[po]:"CUSTOM_TONE_MAPPING"};function k_(n,e,t,i,s,r){let a=new Jt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new on;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let h=new Nr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new te(u,h),f=new Gs(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,y=null,w=[],M=!1;this.setSize=function(C,R){a.setSize(C,R),o!==null&&o.setSize(C,R),c!==null&&c.setSize(C,R);for(let x=0;x<w.length;x++){let E=w[x];E.setSize&&E.setSize(C,R)}},this.setEffects=function(C){w=C,M=w.length>0&&w[0].isRenderPass===!0;let R=a.width,x=a.height;w.length>0&&o===null&&(o=new Jt(R,x,{type:ln,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(R,x,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(U=>U.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new $i(R,x),r===!0&&(l.format=Ji,l.type=qs)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let U=0;U<w.length;U++){let L=w[U];L.setSize&&L.setSize(R,x),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(C,R){if(m||C.toneMapping===jn&&w.length===0)return!1;if(y=R,R!==null){let x=R.width,E=R.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return M===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=jn,!0},this.hasRenderPass=function(){return M},this.end=function(C,R){C.toneMapping=g,m=!0;let x=a,E=o;for(let U=0;U<w.length;U++){let L=w[U];L.enabled!==!1&&(L.render(C,E,x,R),L.needsSwap!==!1&&(x=E,E=E===o?c:o))}if(p!==C.outputColorSpace||b!==C.toneMapping){p=C.outputColorSpace,b=C.toneMapping,h.defines={},ht.getTransfer(p)===bt&&(h.defines.SRGB_TRANSFER="");let U=B_[b];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(y),C.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var lm=new Ln,cm=new $i(1,1),um=new za(1),hm=new Pa,dm=new Xl,fm=new ka,Hp=[],Gp=[],Vp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function Wr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function lu(n,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function z_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),un(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),un(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),un(t,e)}}function W_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Xp.set(i),n.uniformMatrix2fv(this.addr,!1,Xp),un(t,i)}}function X_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Wp.set(i),n.uniformMatrix3fv(this.addr,!1,Wp),un(t,i)}}function q_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Vp.set(i),n.uniformMatrix4fv(this.addr,!1,Vp),un(t,i)}}function $_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),un(t,e)}}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),un(t,e)}}function J_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),un(t,e)}}function K_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),un(t,e)}}function Q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),un(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),un(t,e)}}function cu(n){return n.version===0&&(n.compareFunction=Yh,n.needsUpdate=!0),n}function ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=cu(cm):r=lm,t.setTexture2D(e||r,s)}function ny(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||dm,s)}function iy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=cu(um):r=fm,t.setTextureCube(e||r,s)}function sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hm,s)}function ry(n){switch(n){case 5126:return z_;case 35664:return H_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return $_;case 35667:case 35671:return Z_;case 35668:case 35672:return Y_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(n,e){n.uniform1fv(this.addr,e)}function oy(n,e){let t=Wr(e,this.size,2);n.uniform2fv(this.addr,t)}function ly(n,e){let t=Wr(e,this.size,3);n.uniform3fv(this.addr,t)}function cy(n,e){let t=Wr(e,this.size,4);n.uniform4fv(this.addr,t)}function uy(n,e){let t=Wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function hy(n,e){let t=Wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dy(n,e){let t=Wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fy(n,e){n.uniform1iv(this.addr,e)}function py(n,e){n.uniform2iv(this.addr,e)}function my(n,e){n.uniform3iv(this.addr,e)}function gy(n,e){n.uniform4iv(this.addr,e)}function xy(n,e){n.uniform1uiv(this.addr,e)}function vy(n,e){n.uniform2uiv(this.addr,e)}function _y(n,e){n.uniform3uiv(this.addr,e)}function yy(n,e){n.uniform4uiv(this.addr,e)}function by(n,e,t){let i=this.cache,s=e.length,r=lu(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=cu(cm):a=lm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function My(n,e,t){let i=this.cache,s=e.length,r=lu(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||dm,r[a])}function Sy(n,e,t){let i=this.cache,s=e.length,r=lu(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=cu(um):a=fm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ey(n,e,t){let i=this.cache,s=e.length,r=lu(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hm,r[a])}function Ty(n){switch(n){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return uy;case 35675:return hy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return vy;case 36295:return _y;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return Ey}}var ud=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ld=/(\w+)(\])?(\[|\.)?/g;function qp(n,e){n.seq.push(e),n.map[e.id]=e}function wy(n,e,t){let i=n.name,s=i.length;for(ld.lastIndex=0;;){let r=ld.exec(i),a=ld.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qp(t,l===void 0?new ud(o,n,e):new hd(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new dd(o),qp(t,h)),t=h}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);wy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function $p(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ay=37297,Ry=0;function Cy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Zp=new et;function Py(n){ht._getMatrix(Zp,ht.workingColorSpace,n);let e=`mat3( ${Zp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Aa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cy(n.getShaderSource(e),o)}else return r}function Iy(n,e){let t=Py(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[uo]:"Linear",[ho]:"Reinhard",[fo]:"Cineon",[Ws]:"ACESFilmic",[mo]:"AgX",[go]:"Neutral",[po]:"Custom"};function Dy(n,e){let t=Ly[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var au=new z;function Ny(){ht.getLuminanceCoefficients(au);let n=au.x.toFixed(4),e=au.y.toFixed(4),t=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function Fy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Oy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wo(n){return n!==""}function Jp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(n){return n.replace(By,ky)}function ky(n,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fd(t)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(n){return n.replace(zy,Hy)}function Hy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Gy={[lo]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function Vy(n){return Gy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[zr]:"ENVMAP_MODE_REFRACTION"};function Xy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[xc]:"ENVMAP_BLENDING_MULTIPLY",[hp]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function $y(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qy[n.combine]||"ENVMAP_BLENDING_NONE"}function Zy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Vy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xy(t),h=$y(t),d=Uy(t),f=Fy(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wo).join(`
`),m.length>0&&(m+=`
`)):(b=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),m=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?ct.tonemapping_pars_fragment:"",t.toneMapping!==jn?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wo).join(`
`)),a=fd(a),a=Jp(a,t),a=Kp(a,t),o=fd(o),o=Jp(o,t),o=Kp(o,t),a=jp(a),o=jp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+b+a,w=g+m+o,M=$p(s,s.VERTEX_SHADER,y),C=$p(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(L){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(C)||"",D=k.trim(),q=B.trim(),j=H.trim(),Y=!0,ue=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,C);else{let ee=Yp(s,M,"vertex"),ce=Yp(s,C,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+ee+`
`+ce)}else D!==""?Je("WebGLProgram: Program Info Log:",D):(q===""||j==="")&&(ue=!1);ue&&(L.diagnostics={runnable:Y,programLog:D,vertexShader:{log:q,prefix:b},fragmentShader:{log:j,prefix:m}})}s.deleteShader(M),s.deleteShader(C),x=new Gr(s,p),E=Oy(s,p)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,Ay)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=C,this}var Yy=0,pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new md(e),t.set(e,i)),i}},md=class{constructor(e){this.id=Yy++,this.code=e,this.usedTimes=0}};function Jy(n){return n===ys||n===Mo||n===So}function Ky(n,e,t,i,s,r){let a=new Ia,o=new pd,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,E,U,L,k,B){let H=L.fog,D=k.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||q,j),ue=d[x.type],ee=i.precision;x.precision!==null&&(ee=i.getMaxPrecision(x.precision),ee!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",ee,"instead."));let ce=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,fe=ce!==void 0?ce.length:0,Le=0;D.morphAttributes.position!==void 0&&(Le=1),D.morphAttributes.normal!==void 0&&(Le=2),D.morphAttributes.color!==void 0&&(Le=3);let He,ae,Te,Ue;if(ue){let $=Di[ue];He=$.vertexShader,ae=$.fragmentShader}else{He=x.vertexShader,ae=x.fragmentShader;let $=o.getVertexShaderStage(x),me=o.getFragmentShaderStage(x);o.update(x,$,me),Te=$.id,Ue=me.id}let Ye=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),Ge=k.isInstancedMesh===!0,Lt=k.isBatchedMesh===!0,Xe=!!x.map,se=!!x.matcap,Fe=!!Y,de=Fe&&Y.isPMREMTexture===!0,Me=!!x.aoMap,ve=!!x.lightMap,ge=!!x.bumpMap&&x.wireframe===!1,we=!!x.normalMap,st=!!x.displacementMap,Be=!!x.emissiveMap,at=!!x.metalnessMap,pt=!!x.roughnessMap,xt=x.anisotropy>0,W=x.clearcoat>0,$t=x.diffuseRoughness>0,ot=x.dispersion>0,At=x.retroreflectivity>0,Ee=x.iridescence>0,Nt=x.sheen>0,qe=x.transmission>0,Ve=xt&&!!x.anisotropyMap,P=W&&!!x.clearcoatMap,S=W&&!!x.clearcoatNormalMap,J=W&&!!x.clearcoatRoughnessMap,xe=$t&&!!x.diffuseRoughnessMap,he=Ee&&!!x.iridescenceMap,_e=Ee&&!!x.iridescenceThicknessMap,ye=Nt&&!!x.sheenColorMap,re=Nt&&!!x.sheenRoughnessMap,oe=!!x.specularMap,be=!!x.specularColorMap,O=!!x.specularIntensityMap,le=qe&&!!x.transmissionMap,ie=qe&&!!x.thicknessMap,Se=!!x.gradientMap,v=!!x.alphaMap,_=x.alphaTest>0,T=!!x.alphaHash,N=!!x.extensions,I=jn;x.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(I=n.toneMapping);let F=de?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Z={shaderID:ue,shaderType:x.type,shaderName:x.name,vertexShader:He,fragmentShader:ae,defines:x.defines,customVertexShaderID:Te,customFragmentShaderID:Ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ee,batching:Lt,batchingColor:Lt&&k._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&k.instanceColor!==null,instancingMorph:Ge&&k.morphTexture!==null,outputColorSpace:Ye===null?n.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:se,envMap:Fe,envMapMode:Fe&&Y.mapping,envMapPMREM:de,envMapMaxLod:de?F.length-1:null,envMapSize:de?F[0].width:null,aoMap:Me,lightMap:ve,bumpMap:ge,normalMap:we,displacementMap:st,emissiveMap:Be,normalMapObjectSpace:we&&x.normalMapType===mp,normalMapTangentSpace:we&&x.normalMapType===Eo,packedNormalMap:we&&x.normalMapType===Eo&&Jy(x.normalMap.format),metalnessMap:at,roughnessMap:pt,anisotropy:xt,anisotropyMap:Ve,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:J,diffuseRoughness:$t,diffuseRoughnessMap:xe,dispersion:ot,retroreflection:At,iridescence:Ee,iridescenceMap:he,iridescenceThicknessMap:_e,sheen:Nt,sheenColorMap:ye,sheenRoughnessMap:re,specularMap:oe,specularColorMap:be,specularIntensityMap:O,transmission:qe,transmissionMap:le,thicknessMap:ie,gradientMap:Se,opaque:x.transparent===!1&&x.blending===kr&&x.alphaToCoverage===!1,alphaMap:v,alphaTest:_,alphaHash:T,combine:x.combine,mapUv:Xe&&f(x.map.channel),aoMapUv:Me&&f(x.aoMap.channel),lightMapUv:ve&&f(x.lightMap.channel),bumpMapUv:ge&&f(x.bumpMap.channel),normalMapUv:we&&f(x.normalMap.channel),displacementMapUv:st&&f(x.displacementMap.channel),emissiveMapUv:Be&&f(x.emissiveMap.channel),metalnessMapUv:at&&f(x.metalnessMap.channel),roughnessMapUv:pt&&f(x.roughnessMap.channel),anisotropyMapUv:Ve&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(x.sheenRoughnessMap.channel),specularMapUv:oe&&f(x.specularMap.channel),specularColorMapUv:be&&f(x.specularColorMap.channel),specularIntensityMapUv:O&&f(x.specularIntensityMap.channel),transmissionMapUv:le&&f(x.transmissionMap.channel),thicknessMapUv:ie&&f(x.thicknessMap.channel),alphaMapUv:v&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(we||xt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!D.attributes.uv&&(Xe||v),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&we===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ie,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Le,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter($=>$.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:I,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dn,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:N&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(N&&x.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Z.vertexUv1s=c.has(1),Z.vertexUv2s=c.has(2),Z.vertexUv3s=c.has(3),c.clear(),Z}function b(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)E.push(U),E.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let E=d[x.type],U;if(E){let L=Di[E];U=ji.clone(L.uniforms)}else U=x.uniforms;return U}function w(x,E){let U=u.get(E);return U!==void 0?++U.usedTimes:(U=new Zy(n,E,x,s),l.push(U),u.set(E,U)),U}function M(x){if(--x.usedTimes===0){let E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:C,programs:l,dispose:R}}function jy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function em(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,m,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=b,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function c(d,f,p,b,m,g,y){y.reversedDepth===!0&&(m=-m);let w=o(d,f,p,b,m,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):t.push(w)}function l(d,f,p,b,m,g){let y=o(d,f,p,b,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||Qy),i.length>1&&i.sort(f||em),s.length>1&&s.sort(f||em)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function eb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new tm,n.set(i,[a])):s>=r.length?(a=new tm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function tb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ze};break;case"SpotLight":t={position:new z,direction:new z,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function nb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ib=0;function sb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rb(n){let e=new tb,t=nb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new Ct,a=new Ct;function o(l){let u=0,h=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,p=0,b=0,m=0,g=0,y=0,w=0,M=0,C=0,R=0,x=0,E=0,U=0,L=0;l.sort(sb);for(let B=0,H=l.length;B<H;B++){let D=l[B],q=D.color,j=D.intensity,Y=D.distance,ue=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ys?ue=D.shadow.map.texture:ue=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=q.r*j,h+=q.g*j,d+=q.b*j;else if(D.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(D.sh.coefficients[ee],j);L++}else if(D.isSunLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ce=D.shadow,fe=t.get(D);fe.shadowIntensity=ce.intensity,fe.shadowBias=ce.bias,fe.shadowNormalBias=ce.normalBias,fe.shadowRadius=ce.radius,fe.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),i.sunShadow[p]=fe,i.sunShadowMap[p]=ue;let Le=ce.getViewportCount();for(let He=0;He<Le;He++)i.sunShadowMatrix[b+He]=ce.getMatrix(He),i.sunShadowCascade[b+He]=ce._cascadeData[He];b+=Le,p++}i.sun[f]=ee,f++}else if(D.isDirectionalLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ce=D.shadow,fe=t.get(D);fe.shadowIntensity=ce.intensity,fe.shadowBias=ce.bias,fe.shadowNormalBias=ce.normalBias,fe.shadowRadius=ce.radius,fe.shadowMapSize=ce.mapSize,i.directionalShadow[m]=fe,i.directionalShadowMap[m]=ue,i.directionalShadowMatrix[m]=D.shadow.matrix,C++}i.directional[m]=ee,m++}else if(D.isSpotLight){let ee=e.get(D);ee.position.setFromMatrixPosition(D.matrixWorld),ee.color.copy(q).multiplyScalar(j),ee.distance=Y,ee.coneCos=Math.cos(D.angle),ee.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ee.decay=D.decay,i.spot[y]=ee;let ce=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,ce.updateMatrices(D),D.castShadow&&U++),i.spotLightMatrix[y]=ce.matrix,D.castShadow){let fe=t.get(D);fe.shadowIntensity=ce.intensity,fe.shadowBias=ce.bias,fe.shadowNormalBias=ce.normalBias,fe.shadowRadius=ce.radius,fe.shadowMapSize=ce.mapSize,i.spotShadow[y]=fe,i.spotShadowMap[y]=ue,x++}y++}else if(D.isRectAreaLight){let ee=e.get(D);ee.color.copy(q).multiplyScalar(j),ee.halfWidth.set(D.width*.5,0,0),ee.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=ee,w++}else if(D.isPointLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),ee.distance=D.distance,ee.decay=D.decay,D.castShadow){let ce=D.shadow,fe=t.get(D);fe.shadowIntensity=ce.intensity,fe.shadowBias=ce.bias,fe.shadowNormalBias=ce.normalBias,fe.shadowRadius=ce.radius,fe.shadowMapSize=ce.mapSize,fe.shadowCameraNear=ce.camera.near,fe.shadowCameraFar=ce.camera.far,i.pointShadow[g]=fe,i.pointShadowMap[g]=ue,i.pointShadowMatrix[g]=D.shadow.matrix,R++}i.point[g]=ee,g++}else if(D.isHemisphereLight){let ee=e.get(D);ee.skyColor.copy(D.color).multiplyScalar(j),ee.groundColor.copy(D.groundColor).multiplyScalar(j),i.hemi[M]=ee,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let k=i.hash;(k.sunLength!==f||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==y||k.rectAreaLength!==w||k.hemiLength!==M||k.numSunShadows!==p||k.numDirectionalShadows!==C||k.numPointShadows!==R||k.numSpotShadows!==x||k.numSpotMaps!==E||k.numLightProbes!==L)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-U,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=L,k.sunLength=f,k.directionalLength=m,k.pointLength=g,k.spotLength=y,k.rectAreaLength=w,k.hemiLength=M,k.numSunShadows=p,k.numDirectionalShadows=C,k.numPointShadows=R,k.numSpotShadows=x,k.numSpotMaps=E,k.numLightProbes=L,i.version=ib++)}function c(l,u){let h=0,d=0,f=0,p=0,b=0,m=0,g=u.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let M=l[y];if(M.isSunLight){let C=i.sun[h];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(M.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let C=i.rectArea[b];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function nm(n){let e=new rb(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function ab(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nm(n),e.set(s,[o])):r>=a.length?(o=new nm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ub=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],im=new Ct,To=new z,cd=new z;function hb(n,e,t){let i=new ps,s=new pe,r=new pe,a=new zt,o=new nc,c=new ic,l={},u=t.maxTextureSize,h={[_s]:yn,[yn]:_s,[Dn]:Dn},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:ob,fragmentShader:lb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new on;p.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new te(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lo;let g=this.type;this.render=function(R,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===gc&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lo);let U=n.getRenderTarget(),L=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Zi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=g!==this.type;H&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(q=>q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,q=R.length;D<q;D++){let j=R[D],Y=j.shadow;if(Y===void 0){Je("WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ue=Y.getFrameExtents();s.multiply(ue),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,Y.mapSize.y=r.y));let ee=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=ee,Y.map===null||H===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Br){if(j.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Jt(s.x,s.y,{format:ys,type:ln,minFilter:In,magFilter:In,generateMipmaps:!1}),Y.map.texture.name=j.name+".shadowMap",Y.map.depthTexture=new $i(s.x,s.y,Qn),Y.map.depthTexture.name=j.name+".shadowMapDepth",Y.map.depthTexture.format=Xi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=mn,Y.map.depthTexture.magFilter=mn}else j.isPointLight?(Y.map=new Ao(s.x),Y.map.depthTexture=new za(s.x,hi)):(Y.map=new Jt(s.x,s.y),Y.map.depthTexture=new $i(s.x,s.y,hi)),Y.map.depthTexture.name=j.name+".shadowMap",Y.map.depthTexture.format=Xi,this.type===lo?(Y.map.depthTexture.compareFunction=ee?Zh:$h,Y.map.depthTexture.minFilter=In,Y.map.depthTexture.magFilter=In):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=mn,Y.map.depthTexture.magFilter=mn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ce=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();j.isPointLight!==!0&&Y.updateMatrices(j,E);let fe=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:E.layers;for(let Le=0;Le<ce;Le++){let He=Y.getCamera(Le);if(j.isPointLight){let ae=Y.camera,Te=Y.matrix,Ue=j.distance||ae.far;Ue!==ae.far&&(ae.far=Ue,ae.updateProjectionMatrix()),To.setFromMatrixPosition(j.matrixWorld),ae.position.copy(To),cd.copy(ae.position),cd.add(cb[Le]),ae.up.copy(ub[Le]),ae.lookAt(cd),ae.updateMatrixWorld(),Te.makeTranslation(-To.x,-To.y,-To.z),im.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(im,ae.coordinateSystem,ae.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Le),n.clear();else{Le===0&&(n.setRenderTarget(Y.map),n.clear());let ae=Y.getViewport(Le);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),B.viewport(a)}i=Y.getFrustum(Le),M(x,E,He,j,fe,this.type)}Y.isPointLightShadow!==!0&&this.type===Br&&y(Y,E),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(U,L,k)};function y(R,x){let E=e.update(b);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new Jt(s.x,s.y,{format:ys,type:ln}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(x,null,E,d,b,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(x,null,E,f,b,null)}function w(R,x,E,U){let L=null,k=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)L=k;else if(L=E.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=L.uuid,H=x.uuid,D=l[B];D===void 0&&(D={},l[B]=D);let q=D[H];q===void 0&&(q=L.clone(),D[H]=q,x.addEventListener("dispose",C)),L=q}if(L.visible=x.visible,L.wireframe=x.wireframe,U===Br?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:h[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let B=n.properties.get(L);B.light=E}return L}function M(R,x,E,U,L,k){if(R.visible===!1)return;if(R.layers.test(L)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&k===Br)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);let D=e.update(R),q=R.material;if(Array.isArray(q)){let j=D.groups;for(let Y=0,ue=j.length;Y<ue;Y++){let ee=j[Y],ce=q[ee.materialIndex];if(ce&&ce.visible){let fe=w(R,ce,U,k);R.onBeforeShadow(n,R,x,E,D,fe,ee),n.renderBufferDirect(E,null,D,fe,R,ee),R.onAfterShadow(n,R,x,E,D,fe,ee)}}}else if(q.visible){let j=w(R,q,U,k);R.onBeforeShadow(n,R,x,E,D,j,null),n.renderBufferDirect(E,null,D,j,R,null),R.onAfterShadow(n,R,x,E,D,j,null)}}let H=R.children;for(let D=0,q=H.length;D<q;D++)M(H[D],x,E,U,L,k)}function C(R){R.target.removeEventListener("dispose",C);for(let E in l){let U=l[E],L=R.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function db(n,e){function t(){let O=!1,le=new zt,ie=null,Se=new zt(0,0,0,0);return{setMask:function(v){ie!==v&&!O&&(n.colorMask(v,v,v,v),ie=v)},setLocked:function(v){O=v},setClear:function(v,_,T,N,I){I===!0&&(v*=N,_*=N,T*=N),le.set(v,_,T,N),Se.equals(le)===!1&&(n.clearColor(v,_,T,N),Se.copy(le))},reset:function(){O=!1,ie=null,Se.set(-1,0,0,0)}}}function i(){let O=!1,le=!1,ie=null,Se=null,v=null;return{setReversed:function(_){if(le!==_){let T=e.get("EXT_clip_control");_?T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT):T.clipControlEXT(T.LOWER_LEFT_EXT,T.NEGATIVE_ONE_TO_ONE_EXT),le=_;let N=v;v=null,this.setClear(N)}},getReversed:function(){return le},setTest:function(_){_?Ie(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(_){ie!==_&&!O&&(n.depthMask(_),ie=_)},setFunc:function(_){if(le&&(_=Tp[_]),Se!==_){switch(_){case Dl:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=_}},setLocked:function(_){O=_},setClear:function(_){v!==_&&(v=_,le&&(_=1-_),n.clearDepth(_))},reset:function(){O=!1,ie=null,Se=null,v=null,le=!1}}}function s(){let O=!1,le=null,ie=null,Se=null,v=null,_=null,T=null,N=null,I=null;return{setTest:function(F){O||(F?Ie(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(F){le!==F&&!O&&(n.stencilMask(F),le=F)},setFunc:function(F,Z,$){(ie!==F||Se!==Z||v!==$)&&(n.stencilFunc(F,Z,$),ie=F,Se=Z,v=$)},setOp:function(F,Z,$){(_!==F||T!==Z||N!==$)&&(n.stencilOp(F,Z,$),_=F,T=Z,N=$)},setLocked:function(F){O=F},setClear:function(F){I!==F&&(n.clearStencil(F),I=F)},reset:function(){O=!1,le=null,ie=null,Se=null,v=null,_=null,T=null,N=null,I=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],b=null,m=!1,g=null,y=null,w=null,M=null,C=null,R=null,x=null,E=new Ze(0,0,0),U=0,L=!1,k=null,B=null,H=null,D=null,q=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ue=0,ee=n.getParameter(n.VERSION);ee.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Y=ue>=1):ee.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Y=ue>=2);let ce=null,fe={},Le=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),ae=new zt().fromArray(Le),Te=new zt().fromArray(He);function Ue(O,le,ie,Se){let v=new Uint8Array(4),_=n.createTexture();n.bindTexture(O,_),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let T=0;T<ie;T++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,v):n.texImage2D(le+T,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,v);return _}let Ye={};Ye[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ie(n.DEPTH_TEST),a.setFunc(Er),ge(!1),we(Uh),Ie(n.CULL_FACE),Me(Zi);function Ie(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function Ge(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Lt(O,le){return d[O]!==le?(n.bindFramebuffer(O,le),d[O]=le,O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=le),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Xe(O,le){let ie=p,Se=!1;if(O){ie=f.get(le),ie===void 0&&(ie=[],f.set(le,ie));let v=O.textures;if(ie.length!==v.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let _=0,T=v.length;_<T;_++)ie[_]=n.COLOR_ATTACHMENT0+_;ie.length=v.length,Se=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ie)}function se(O){return b!==O?(n.useProgram(O),b=O,!0):!1}let Fe={[Vs]:n.FUNC_ADD,[Zf]:n.FUNC_SUBTRACT,[Yf]:n.FUNC_REVERSE_SUBTRACT};Fe[Jf]=n.MIN,Fe[Kf]=n.MAX;let de={[jf]:n.ZERO,[Qf]:n.ONE,[ep]:n.SRC_COLOR,[Bh]:n.SRC_ALPHA,[ap]:n.SRC_ALPHA_SATURATE,[sp]:n.DST_COLOR,[np]:n.DST_ALPHA,[tp]:n.ONE_MINUS_SRC_COLOR,[kh]:n.ONE_MINUS_SRC_ALPHA,[rp]:n.ONE_MINUS_DST_COLOR,[ip]:n.ONE_MINUS_DST_ALPHA,[op]:n.CONSTANT_COLOR,[lp]:n.ONE_MINUS_CONSTANT_COLOR,[cp]:n.CONSTANT_ALPHA,[up]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(O,le,ie,Se,v,_,T,N,I,F){if(O===Zi){m===!0&&(Ge(n.BLEND),m=!1);return}if(m===!1&&(Ie(n.BLEND),m=!0),O!==$f){if(O!==g||F!==L){if((y!==Vs||C!==Vs)&&(n.blendEquation(n.FUNC_ADD),y=Vs,C=Vs),F)switch(O){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case co:n.blendFunc(n.ONE,n.ONE);break;case Fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",O);break}else switch(O){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",O);break}w=null,M=null,R=null,x=null,E.set(0,0,0),U=0,g=O,L=F}return}v=v||le,_=_||ie,T=T||Se,(le!==y||v!==C)&&(n.blendEquationSeparate(Fe[le],Fe[v]),y=le,C=v),(ie!==w||Se!==M||_!==R||T!==x)&&(n.blendFuncSeparate(de[ie],de[Se],de[_],de[T]),w=ie,M=Se,R=_,x=T),(N.equals(E)===!1||I!==U)&&(n.blendColor(N.r,N.g,N.b,I),E.copy(N),U=I),g=O,L=!1}function ve(O,le){O.side===Dn?Ge(n.CULL_FACE):Ie(n.CULL_FACE);let ie=O.side===yn;le&&(ie=!ie),ge(ie),O.blending===kr&&O.transparent===!1?Me(Zi):Me(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Se=O.stencilWrite;o.setTest(Se),Se&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Be(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ie(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(O){k!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),k=O)}function we(O){O!==Xf?(Ie(n.CULL_FACE),O!==B&&(O===Uh?n.cullFace(n.BACK):O===qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),B=O}function st(O){O!==H&&(Y&&n.lineWidth(O),H=O)}function Be(O,le,ie){O?(Ie(n.POLYGON_OFFSET_FILL),(D!==le||q!==ie)&&(D=le,q=ie,a.getReversed()&&(le=-le,ie=-ie),n.polygonOffset(le,ie))):Ge(n.POLYGON_OFFSET_FILL)}function at(O){O?Ie(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function pt(O){O===void 0&&(O=n.TEXTURE0+j-1),ce!==O&&(n.activeTexture(O),ce=O)}function xt(O,le,ie){ie===void 0&&(ce===null?ie=n.TEXTURE0+j-1:ie=ce);let Se=fe[ie];Se===void 0&&(Se={type:void 0,texture:void 0},fe[ie]=Se),(Se.type!==O||Se.texture!==le)&&(ce!==ie&&(n.activeTexture(ie),ce=ie),n.bindTexture(O,le||Ye[O]),Se.type=O,Se.texture=le)}function W(){let O=fe[ce];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $t(){try{n.compressedTexImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function ot(){try{n.compressedTexImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function At(){try{n.texSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function Ee(){try{n.texSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function Nt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function Ve(){try{n.texStorage2D(...arguments)}catch(O){je("WebGLState:",O)}}function P(){try{n.texStorage3D(...arguments)}catch(O){je("WebGLState:",O)}}function S(){try{n.texImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function J(){try{n.texImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function xe(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function he(O,le){h[O]!==le&&(n.pixelStorei(O,le),h[O]=le)}function _e(O){ae.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ae.copy(O))}function ye(O){Te.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Te.copy(O))}function re(O,le){let ie=l.get(le);ie===void 0&&(ie=new WeakMap,l.set(le,ie));let Se=ie.get(O);Se===void 0&&(Se=n.getUniformBlockIndex(le,O.name),n.uniformBlockBinding(le,Se,Se),ie.set(O,Se))}function oe(O,le,ie){let v=l.get(le).get(O);c[v]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,v,ie),c[v]=ie)}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ce=null,fe={},d={},c={},f=new WeakMap,p=[],b=null,m=!1,g=null,y=null,w=null,M=null,C=null,R=null,x=null,E=new Ze(0,0,0),U=0,L=!1,k=null,B=null,H=null,D=null,q=null,ae.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ie,disable:Ge,bindFramebuffer:Lt,drawBuffers:Xe,useProgram:se,setBlending:Me,setMaterial:ve,setFlipSided:ge,setCullFace:we,setLineWidth:st,setPolygonOffset:Be,setScissorTest:at,activeTexture:pt,bindTexture:xt,unbindTexture:W,compressedTexImage2D:$t,compressedTexImage3D:ot,texImage2D:S,texImage3D:J,pixelStorei:he,getParameter:xe,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:Ve,texStorage3D:P,texSubImage2D:At,texSubImage3D:Ee,compressedTexSubImage2D:Nt,compressedTexSubImage3D:qe,scissor:_e,viewport:ye,reset:be}}function fb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):Ra("canvas")}function y(P,S,J){let xe=1,he=Ve(P);if((he.width>J||he.height>J)&&(xe=J/Math.max(he.width,he.height)),xe<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let _e=Math.floor(xe*he.width),ye=Math.floor(xe*he.height);d===void 0&&(d=g(_e,ye));let re=S?g(_e,ye):d;return re.width=_e,re.height=ye,re.getContext("2d").drawImage(P,0,0,_e,ye),Je("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+_e+"x"+ye+")."),re}else return"data"in P&&Je("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function w(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(P,S,J,xe,he,_e=!1){if(P!==null){if(n[P]!==void 0)return n[P];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye;xe&&(ye=e.get("EXT_texture_norm16"),ye||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=S;if(S===n.RED&&(J===n.FLOAT&&(re=n.R32F),J===n.HALF_FLOAT&&(re=n.R16F),J===n.UNSIGNED_BYTE&&(re=n.R8),J===n.UNSIGNED_SHORT&&ye&&(re=ye.R16_EXT),J===n.SHORT&&ye&&(re=ye.R16_SNORM_EXT)),S===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.R8UI),J===n.UNSIGNED_SHORT&&(re=n.R16UI),J===n.UNSIGNED_INT&&(re=n.R32UI),J===n.BYTE&&(re=n.R8I),J===n.SHORT&&(re=n.R16I),J===n.INT&&(re=n.R32I)),S===n.RG&&(J===n.FLOAT&&(re=n.RG32F),J===n.HALF_FLOAT&&(re=n.RG16F),J===n.UNSIGNED_BYTE&&(re=n.RG8),J===n.UNSIGNED_SHORT&&ye&&(re=ye.RG16_EXT),J===n.SHORT&&ye&&(re=ye.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RG8UI),J===n.UNSIGNED_SHORT&&(re=n.RG16UI),J===n.UNSIGNED_INT&&(re=n.RG32UI),J===n.BYTE&&(re=n.RG8I),J===n.SHORT&&(re=n.RG16I),J===n.INT&&(re=n.RG32I)),S===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RGB8UI),J===n.UNSIGNED_SHORT&&(re=n.RGB16UI),J===n.UNSIGNED_INT&&(re=n.RGB32UI),J===n.BYTE&&(re=n.RGB8I),J===n.SHORT&&(re=n.RGB16I),J===n.INT&&(re=n.RGB32I)),S===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),J===n.UNSIGNED_INT&&(re=n.RGBA32UI),J===n.BYTE&&(re=n.RGBA8I),J===n.SHORT&&(re=n.RGBA16I),J===n.INT&&(re=n.RGBA32I)),S===n.RGB&&(J===n.UNSIGNED_SHORT&&ye&&(re=ye.RGB16_EXT),J===n.SHORT&&ye&&(re=ye.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),S===n.RGBA){let oe=_e?Aa:ht.getTransfer(he);J===n.FLOAT&&(re=n.RGBA32F),J===n.HALF_FLOAT&&(re=n.RGBA16F),J===n.UNSIGNED_BYTE&&(re=oe===bt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&ye&&(re=ye.RGBA16_EXT),J===n.SHORT&&ye&&(re=ye.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(P,S){let J;return P?S===null||S===hi||S===qs?J=n.DEPTH24_STENCIL8:S===Qn?J=n.DEPTH32F_STENCIL8:S===Hr&&(J=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hi||S===qs?J=n.DEPTH_COMPONENT24:S===Qn?J=n.DEPTH_COMPONENT32F:S===Hr&&(J=n.DEPTH_COMPONENT16),J}function E(P,S){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==In?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function U(P){let S=new WeakRef(P);i.get(P).__ref=S,p.add(S),b.register(P,S,S)}function L(P){let S=i.get(P).__ref;S!==void 0&&(p.delete(S),b.unregister(S))}function k(P){H(P.target)}function B(P){D(P.target)}function H(P){P.removeEventListener("dispose",k),L(P),j(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function D(P){P.removeEventListener("dispose",B),L(P),ue(P)}function q(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):H(S))}p.clear(),h.clear()}function j(P){let S=i.get(P);if(S.__webglInit===void 0)return;let J=P.source,xe=f.get(J);if(xe){let he=xe[S.__cacheKey];he.usedTimes--,he.usedTimes===0&&Y(P),Object.keys(xe).length===0&&f.delete(J)}i.remove(P)}function Y(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let J=P.source,xe=f.get(J);delete xe[S.__cacheKey],a.memory.textures--}function ue(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let J=P.depthTexture;if(J&&J.renderTarget===P&&H(J),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(S.__webglFramebuffer[he]))for(let _e=0;_e<S.__webglFramebuffer[he].length;_e++)n.deleteFramebuffer(S.__webglFramebuffer[he][_e]);else n.deleteFramebuffer(S.__webglFramebuffer[he]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[he])}else{if(Array.isArray(S.__webglFramebuffer))for(let he=0;he<S.__webglFramebuffer.length;he++)n.deleteFramebuffer(S.__webglFramebuffer[he]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let he=0;he<S.__webglColorRenderbuffer.length;he++)S.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[he]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let xe=P.textures;for(let he=0,_e=xe.length;he<_e;he++){let ye=i.get(xe[he]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(xe[he])}i.remove(P)}let ee=0;function ce(){ee=0}function fe(){return ee}function Le(P){ee=P}function He(){let P=ee;return P>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,P}function ae(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Te(P,S){let J=i.get(P);if(P.isVideoTexture&&Nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){let xe=P.image;if(xe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(J,P,S);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+S)}function Ue(P,S){let J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){ve(J,P,S);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+S)}function Ye(P,S){let J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){ve(J,P,S);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+S)}function Ie(P,S){let J=i.get(P);if(P.version>0&&J.__version!==P.version){ge(J,P,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+S)}let Ge={[ks]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},Lt={[mn]:n.NEAREST,[fp]:n.NEAREST_MIPMAP_NEAREST,[xo]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[yc]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},Xe={[xp]:n.NEVER,[Yh]:n.ALWAYS,[vp]:n.LESS,[$h]:n.LEQUAL,[_p]:n.EQUAL,[Zh]:n.GEQUAL,[yp]:n.GREATER,[bp]:n.NOTEQUAL};function se(P,S){if(S.type===Qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===In||S.magFilter===yc||S.magFilter===xo||S.magFilter===Yi||S.minFilter===In||S.minFilter===yc||S.minFilter===xo||S.minFilter===Yi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Ge[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ge[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ge[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Lt[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Lt[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Xe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mn||S.minFilter!==xo&&S.minFilter!==Yi||S.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Fe(P,S){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",k),U(S));let xe=S.source,he=f.get(xe);he===void 0&&(he={},f.set(xe,he));let _e=ae(S);if(_e!==P.__cacheKey){he[_e]===void 0&&(he[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),he[_e].usedTimes++;let ye=he[P.__cacheKey];ye!==void 0&&(he[P.__cacheKey].usedTimes--,ye.usedTimes===0&&Y(S)),P.__cacheKey=_e,P.__webglTexture=he[_e].texture}return J}function de(P,S,J){return Math.floor(Math.floor(P/J)/S)}function Me(P,S,J,xe){let _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,J,xe,S.data);else{_e.sort((O,le)=>O.start-le.start);let ye=0;for(let O=1;O<_e.length;O++){let le=_e[ye],ie=_e[O],Se=le.start+le.count,v=de(ie.start,S.width,4),_=de(le.start,S.width,4);ie.start<=Se+1&&v===_&&de(ie.start+ie.count-1,S.width,4)===v?le.count=Math.max(le.count,ie.start+ie.count-le.start):(++ye,_e[ye]=ie)}_e.length=ye+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let O=0,le=_e.length;O<le;O++){let ie=_e[O],Se=Math.floor(ie.start/4),v=Math.ceil(ie.count/4),_=Se%S.width,T=Math.floor(Se/S.width),N=v,I=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_),t.pixelStorei(n.UNPACK_SKIP_ROWS,T),t.texSubImage2D(n.TEXTURE_2D,0,_,T,N,I,J,xe,S.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function ve(P,S,J){let xe=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(xe=n.TEXTURE_3D);let he=Fe(P,S),_e=S.source;t.bindTexture(xe,P.__webglTexture,n.TEXTURE0+J);let ye=i.get(_e);if(_e.version!==ye.__version||he===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let I=ht.getPrimaries(ht.workingColorSpace),F=S.colorSpace===Ki?null:ht.getPrimaries(S.colorSpace),Z=S.colorSpace===Ki||I===F?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let oe=y(S.image,!1,s.maxTextureSize);oe=qe(S,oe);let be=r.convert(S.format,S.colorSpace),O=r.convert(S.type),le=R(S.internalFormat,be,O,S.normalized,S.colorSpace,S.isVideoTexture);se(xe,S);let ie,Se=S.mipmaps,v=S.isVideoTexture!==!0,_=ye.__version===void 0||he===!0,T=_e.dataReady,N=E(S,oe);if(S.isDepthTexture)le=x(S.format===Ji,S.type),_&&(v?t.texStorage2D(n.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,le,oe.width,oe.height,0,be,O,null));else if(S.isDataTexture)if(Se.length>0){v&&_&&t.texStorage2D(n.TEXTURE_2D,N,le,Se[0].width,Se[0].height);for(let I=0,F=Se.length;I<F;I++)ie=Se[I],v?T&&t.texSubImage2D(n.TEXTURE_2D,I,0,0,ie.width,ie.height,be,O,ie.data):t.texImage2D(n.TEXTURE_2D,I,le,ie.width,ie.height,0,be,O,ie.data);S.generateMipmaps=!1}else v?(_&&t.texStorage2D(n.TEXTURE_2D,N,le,oe.width,oe.height),T&&Me(S,oe,be,O)):t.texImage2D(n.TEXTURE_2D,0,le,oe.width,oe.height,0,be,O,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){v&&_&&t.texStorage3D(n.TEXTURE_2D_ARRAY,N,le,Se[0].width,Se[0].height,oe.depth);for(let I=0,F=Se.length;I<F;I++)if(ie=Se[I],S.format!==di)if(be!==null)if(v){if(T)if(S.layerUpdates.size>0){let Z=nd(ie.width,ie.height,S.format,S.type);for(let $ of S.layerUpdates){let me=ie.data.subarray($*Z/ie.data.BYTES_PER_ELEMENT,($+1)*Z/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,I,0,0,$,ie.width,ie.height,1,be,me)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,I,0,0,0,ie.width,ie.height,oe.depth,be,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,I,le,ie.width,ie.height,oe.depth,0,ie.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else v?T&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,I,0,0,0,ie.width,ie.height,oe.depth,be,O,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,I,le,ie.width,ie.height,oe.depth,0,be,O,ie.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{v&&_&&t.texStorage2D(n.TEXTURE_2D,N,le,Se[0].width,Se[0].height);for(let I=0,F=Se.length;I<F;I++)ie=Se[I],S.format!==di?be!==null?v?T&&t.compressedTexSubImage2D(n.TEXTURE_2D,I,0,0,ie.width,ie.height,be,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,I,le,ie.width,ie.height,0,ie.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):v?T&&t.texSubImage2D(n.TEXTURE_2D,I,0,0,ie.width,ie.height,be,O,ie.data):t.texImage2D(n.TEXTURE_2D,I,le,ie.width,ie.height,0,be,O,ie.data)}else if(S.isDataArrayTexture)if(v){if(_&&t.texStorage3D(n.TEXTURE_2D_ARRAY,N,le,oe.width,oe.height,oe.depth),T)if(S.layerUpdates.size>0){let I=nd(oe.width,oe.height,S.format,S.type);for(let F of S.layerUpdates){let Z=oe.data.subarray(F*I/oe.data.BYTES_PER_ELEMENT,(F+1)*I/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,F,oe.width,oe.height,1,be,O,Z)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,O,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,be,O,oe.data);else if(S.isData3DTexture)v?(_&&t.texStorage3D(n.TEXTURE_3D,N,le,oe.width,oe.height,oe.depth),T&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,O,oe.data)):t.texImage3D(n.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,be,O,oe.data);else if(S.isFramebufferTexture){if(_)if(v)t.texStorage2D(n.TEXTURE_2D,N,le,oe.width,oe.height);else{let I=oe.width,F=oe.height;for(let Z=0;Z<N;Z++)t.texImage2D(n.TEXTURE_2D,Z,le,I,F,0,be,O,null),I>>=1,F>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let I=n.canvas;if(I.hasAttribute("layoutsubtree")||I.setAttribute("layoutsubtree","true"),oe.parentNode!==I){I.appendChild(oe),h.add(S),I.onpaint=F=>{let Z=F.changedElements;for(let $ of h)Z.includes($.image)&&($.needsUpdate=!0)},I.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{let Z=n.RGBA,$=n.RGBA,me=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Z,$,me,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Se.length>0){if(v&&_){let I=Ve(Se[0]);t.texStorage2D(n.TEXTURE_2D,N,le,I.width,I.height)}for(let I=0,F=Se.length;I<F;I++)ie=Se[I],v?T&&t.texSubImage2D(n.TEXTURE_2D,I,0,0,be,O,ie):t.texImage2D(n.TEXTURE_2D,I,le,be,O,ie);S.generateMipmaps=!1}else if(v){if(_){let I=Ve(oe);t.texStorage2D(n.TEXTURE_2D,N,le,I.width,I.height)}T&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,O,oe)}else t.texImage2D(n.TEXTURE_2D,0,le,be,O,oe);w(S)&&S.mipmapsAutoUpdate===!0&&M(xe),ye.__version=_e.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ge(P,S,J){if(S.image.length!==6)return;let xe=Fe(P,S),he=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+J);let _e=i.get(he);if(he.version!==_e.__version||xe===!0){t.activeTexture(n.TEXTURE0+J);let ye=ht.getPrimaries(ht.workingColorSpace),re=S.colorSpace===Ki?null:ht.getPrimaries(S.colorSpace),oe=S.colorSpace===Ki||ye===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let be=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,le=[];for(let $=0;$<6;$++)!be&&!O?le[$]=y(S.image[$],!0,s.maxCubemapSize):le[$]=O?S.image[$].image:S.image[$],le[$]=qe(S,le[$]);let ie=le[0],Se=r.convert(S.format,S.colorSpace),v=r.convert(S.type),_=R(S.internalFormat,Se,v,S.normalized,S.colorSpace),T=S.isVideoTexture!==!0,N=_e.__version===void 0||xe===!0,I=he.dataReady,F=E(S,ie);se(n.TEXTURE_CUBE_MAP,S);let Z;if(S.isDepthTexture){if(_=x(S.format===Ji,S.type),N)if(T)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_,ie.width,ie.height);else for(let $=0;$<6;$++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_,ie.width,ie.height,0,Se,v,null)}else if(be){T&&N&&t.texStorage2D(n.TEXTURE_CUBE_MAP,F,_,ie.width,ie.height);for(let $=0;$<6;$++){Z=le[$].mipmaps;for(let me=0;me<Z.length;me++){let Ae=Z[me];S.format!==di?Se!==null?T?I&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,0,0,Ae.width,Ae.height,Se,Ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,_,Ae.width,Ae.height,0,Ae.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):T?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,0,0,Ae.width,Ae.height,Se,v,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,_,Ae.width,Ae.height,0,Se,v,Ae.data)}}}else{if(Z=S.mipmaps,T&&N){Z.length>0&&F++;let $=Ve(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,F,_,$.width,$.height)}for(let $=0;$<6;$++)if(O){T?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,le[$].width,le[$].height,Se,v,le[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_,le[$].width,le[$].height,0,Se,v,le[$].data);for(let me=0;me<Z.length;me++){let Ke=Z[me].image[$].image;T?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,0,0,Ke.width,Ke.height,Se,v,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,_,Ke.width,Ke.height,0,Se,v,Ke.data)}}else{T?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Se,v,le[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_,Se,v,le[$]);for(let me=0;me<Z.length;me++){let Ae=Z[me];T?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,0,0,Se,v,Ae.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,_,Se,v,Ae.image[$])}}}w(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),_e.__version=he.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function we(P,S,J,xe,he,_e){let ye=r.convert(J.format,J.colorSpace),re=r.convert(J.type),oe=R(J.internalFormat,ye,re,J.normalized,J.colorSpace),be=i.get(S),O=i.get(J);if(O.__renderTarget=S,!be.__hasExternalTextures){let le=Math.max(1,S.width>>_e),ie=Math.max(1,S.height>>_e);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,_e,oe,le,ie,S.depth,0,ye,re,null):t.texImage2D(he,_e,oe,le,ie,0,ye,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ee(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,he,O.__webglTexture,0,At(S)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,he,O.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(P,S,J){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let xe=S.depthTexture,he=xe&&xe.isDepthTexture?xe.type:null,_e=x(S.stencilBuffer,he),ye=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(S),_e,S.width,S.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(S),_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,P)}else{let xe=S.textures;for(let he=0;he<xe.length;he++){let _e=xe[he],ye=r.convert(_e.format,_e.colorSpace),re=r.convert(_e.type),oe=R(_e.internalFormat,ye,re,_e.normalized,_e.colorSpace);Ee(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(S),oe,S.width,S.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(S),oe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,oe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(P,S,J){let xe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(S.depthTexture);he.__renderTarget=S;let _e=xe?S.depthTexture.image[0]:S.depthTexture.image;(!he.__webglTexture||_e.width!==S.width||_e.height!==S.height)&&(_e.width=S.width,_e.height=S.height,S.depthTexture.needsUpdate=!0),xe?Ie(S.depthTexture,0):Te(S.depthTexture,0);let ye=he.__webglTexture,re=At(S),oe=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,be=S.depthTexture.format===Ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Xi)Ee(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,oe,ye,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,be,oe,ye,0);else if(S.depthTexture.format===Ji)Ee(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,oe,ye,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,be,oe,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(P){let S=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let xe=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),xe){let he=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,xe.removeEventListener("dispose",he)};xe.addEventListener("dispose",he),S.__depthDisposeCallback=he}S.__boundDepthTexture=xe}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let xe=0;xe<6;xe++)Be(S.__webglFramebuffer[xe],P,xe);else P.texture.mipmaps.length>0?Be(S.__webglFramebuffer[0],P,0):Be(S.__webglFramebuffer,P,0);else if(J){S.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[xe]),S.__webglDepthbuffer[xe]===void 0)S.__webglDepthbuffer[xe]=n.createRenderbuffer(),st(S.__webglDepthbuffer[xe],P,!1);else{let he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),st(S.__webglDepthbuffer,P,!1);else{let he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(P,S,J){let xe=i.get(P);S!==void 0&&we(xe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&at(P)}function xt(P){let S=P.texture,J=i.get(P),xe=i.get(S);P.addEventListener("dispose",B),U(P);let he=P.textures,_e=P.isWebGLCubeRenderTarget===!0,ye=he.length>1;if(ye||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=S.version,a.memory.textures++),_e){J.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps.length>0){J.__webglFramebuffer[re]=[];for(let oe=0;oe<S.mipmaps.length;oe++)J.__webglFramebuffer[re][oe]=n.createFramebuffer()}else J.__webglFramebuffer[re]=n.createFramebuffer()}else{if(S.mipmaps.length>0){J.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)J.__webglFramebuffer[re]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(ye)for(let re=0,oe=he.length;re<oe;re++){let be=i.get(he[re]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Ee(P)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let re=0;re<he.length;re++){let oe=he[re];J.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[re]);let be=r.convert(oe.format,oe.colorSpace),O=r.convert(oe.type),le=R(oe.internalFormat,be,O,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ie=At(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,le,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,J.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),st(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),se(n.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)we(J.__webglFramebuffer[re][oe],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else we(J.__webglFramebuffer[re],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);w(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let re=0,oe=he.length;re<oe;re++){let be=he[re],O=i.get(be),le=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,O.__webglTexture),se(le,be),we(J.__webglFramebuffer,P,be,n.COLOR_ATTACHMENT0+re,le,0),w(be)&&M(le)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,xe.__webglTexture),se(re,S),S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)we(J.__webglFramebuffer[oe],P,S,n.COLOR_ATTACHMENT0,re,oe);else we(J.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,re,0);w(S)?M(re):S.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&at(P)}function W(P){let S=P.textures;for(let J=0,xe=S.length;J<xe;J++){let he=S[J];if(w(he)&&he.mipmapsAutoUpdate===!0){let _e=C(P),ye=i.get(he).__webglTexture;t.bindTexture(_e,ye),M(_e),t.unbindTexture()}}}let $t=[];function ot(P){if(P.samples>0){if(Ee(P)===!1){let S=P.textures,J=P.width,xe=P.height,he=n.COLOR_BUFFER_BIT,_e=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(P),re=S.length>1;if(re)for(let be=0;be<S.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let be=0;be<S.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[be]);let O=i.get(S[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,J,xe,0,0,J,xe,he,n.NEAREST),c===!0&&($t.length=0,$t.push(n.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&$t.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let be=0;be<S.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,ye.__webglColorRenderbuffer[be]);let O=i.get(S[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function At(P){return Math.min(s.maxSamples,P.samples)}function Ee(P){let S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Nt(P){let S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function qe(P,S){let J=P.colorSpace,xe=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==wa&&J!==Ki&&(ht.getTransfer(J)===bt?(xe!==di||he!==Nn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",J)),S}function Ve(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=He,this.resetTextureUnits=ce,this.getTextureUnits=fe,this.setTextureUnits=Le,this.setTexture2D=Te,this.setTexture2DArray=Ue,this.setTexture3D=Ye,this.setTextureCube=Ie,this.rebindTextures=pt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ee,this.dispose=q}function pb(n,e){function t(i,s=Ki){let r,a=ht.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hh)return n.BYTE;if(i===Gh)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===bc)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===ln)return n.HALF_FLOAT;if(i===Xh)return n.ALPHA;if(i===qh)return n.RGB;if(i===di)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Ji)return n.DEPTH_STENCIL;if(i===Ec)return n.RED;if(i===Tc)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===vo||i===_o||i===yo||i===bo)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rc||i===Cc||i===Pc||i===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Mo||i===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lc||i===Dc)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Uc)return r.COMPRESSED_R11_EAC;if(i===Fc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bc||i===kc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc||i===$c||i===Zc||i===Yc||i===Jc||i===Kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$c)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jc||i===Qc||i===eu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===jc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tu||i===nu||i===So||i===iu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===tu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===iu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gn({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new te(new Ht(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends wi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null,b=typeof XRWebGLBinding!="undefined",m=new gd,g={},y=t.getContextAttributes(),w=null,M=null,C=[],R=[],x=new pe,E=null,U=null,L=new vn;L.viewport=new zt;let k=new vn;k.viewport=new zt;let B=[L,k],H=new pc,D=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Te=C[ae];return Te===void 0&&(Te=new Rr,C[ae]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ae){let Te=C[ae];return Te===void 0&&(Te=new Rr,C[ae]=Te),Te.getGripSpace()},this.getHand=function(ae){let Te=C[ae];return Te===void 0&&(Te=new Rr,C[ae]=Te),Te.getHandSpace()};function j(ae){let Te=R.indexOf(ae.inputSource);if(Te===-1)return;let Ue=C[Te];Ue!==void 0&&(Ue.update(ae.inputSource,ae.frame,l||a),Ue.dispatchEvent({type:ae.type,data:ae.inputSource}))}function Y(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ue);for(let ae=0;ae<C.length;ae++){let Te=R[ae];Te!==null&&(R[ae]=null,C[ae].disconnect(Te))}D=null,q=null,m.reset();for(let ae in g)delete g[ae];if(e.setRenderTarget(w),f=null,d=null,h=null,s=null,M=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),U!==null){let ae=U.camera;ae.fov=U.fov,ae.zoom=U.zoom,ae.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ue),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Ye=null,Ie=null;y.depth&&(Ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=y.stencil?Ji:Xi,Ye=y.stencil?qs:hi);let Ge={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Jt(d.textureWidth,d.textureHeight,{format:di,type:Nn,depthTexture:new $i(d.textureWidth,d.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Jt(f.framebufferWidth,f.framebufferHeight,{format:di,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(ae){for(let Te=0;Te<ae.removed.length;Te++){let Ue=ae.removed[Te],Ye=R.indexOf(Ue);Ye>=0&&(R[Ye]=null,C[Ye].disconnect(Ue))}for(let Te=0;Te<ae.added.length;Te++){let Ue=ae.added[Te],Ye=R.indexOf(Ue);if(Ye===-1){for(let Ge=0;Ge<C.length;Ge++)if(Ge>=R.length){R.push(Ue),Ye=Ge;break}else if(R[Ge]===null){R[Ge]=Ue,Ye=Ge;break}if(Ye===-1)break}let Ie=C[Ye];Ie&&Ie.connect(Ue)}}function ee(ae,Te){Te===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Te.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Te=ae.near,Ue=ae.far;m.texture!==null&&(m.depthNear>0&&(Te=m.depthNear),m.depthFar>0&&(Ue=m.depthFar)),H.near=k.near=L.near=Te,H.far=k.far=L.far=Ue,(D!==H.near||q!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,q=H.far),H.layers.mask=ae.layers.mask|6,L.layers.mask=H.layers.mask&-5,k.layers.mask=H.layers.mask&-3;let Ye=ae.parent,Ie=H.cameras;ee(H,Ye);for(let Ge=0;Ge<Ie.length;Ge++)ee(Ie[Ge],Ye);H.projectionMatrix.copy(L.projectionMatrix),H.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&ae.isPerspectiveCamera&&(U={camera:ae,fov:ae.fov,zoom:ae.zoom}),ce(ae,H,Ye)};function ce(ae,Te,Ue){Ue===null?ae.matrix.copy(Te.matrixWorld):(ae.matrix.copy(Ue.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Te.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Te.projectionMatrix),ae.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Gl*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ae){c=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(ae){return g[ae]};let fe=null;function Le(ae,Te){if(u=Te.getViewerPose(l||a),p=Te,u!==null){let Ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ye=!1;Ue.length!==H.cameras.length&&(H.cameras.length=0,Ye=!0);for(let Xe=0;Xe<Ue.length;Xe++){let se=Ue[Xe],Fe=null;if(f!==null)Fe=f.getViewport(se);else{let Me=h.getViewSubImage(d,se);Fe=Me.viewport,Xe===0&&(e.setRenderTargetTextures(M,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(M))}let de=B[Xe];de===void 0&&(de=new vn,de.layers.enable(Xe),de.viewport=new zt,B[Xe]=de),de.matrix.fromArray(se.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(se.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Xe===0&&(H.matrix.copy(de.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ye===!0&&H.cameras.push(de)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=i.getBinding();let Xe=h.getDepthInformation(Ue[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(Ie&&Ie.includes("camera-access")&&b){e.state.unbindTexture(),h=i.getBinding();for(let Xe=0;Xe<Ue.length;Xe++){let se=Ue[Xe].camera;if(se){let Fe=g[se];Fe||(Fe=new Ha,g[se]=Fe);let de=h.getCameraImage(se);Fe.sourceTexture=de}}}}for(let Ue=0;Ue<C.length;Ue++){let Ye=R[Ue],Ie=C[Ue];Ye!==null&&Ie!==void 0&&Ie.update(Ye,Te,l||a)}fe&&fe(ae,Te),Te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Te}),p=null}let He=new sm;He.setAnimationLoop(Le),this.setAnimationLoop=function(ae){fe=ae},this.dispose=function(){}}},xb=new Ct,pm=new et;pm.set(-1,0,0,0,1,0,0,0,1);function vb(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Qh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,y,w):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(xb.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _b(n,e,t,i){let s={},r={};function a(y,w){let M=w.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,w){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let C=w.program;i.updateUBOMapping(y,C);let R=e.render.frame;r[y.id]!==R&&(l(y),r[y.id]=R)}function c(y){let w=n.createBuffer(),M=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,C),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(y){let w=s[y.id],M=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let R=0,x=M.length;R<x;R++){let E=M[R];if(Array.isArray(E))for(let U=0,L=E.length;U<L;U++)u(E[U],R,U,C);else u(E,R,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,w,M,C){if(d(y,w,M,C)===!0){let R=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let U=0;U<x.length;U++){let L=x[U],k=b(L,!0);h(L,y.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,y.__data)}}function h(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,C){let R=y.value,x=w+"_"+M;if(Array.isArray(R)){C[x]===void 0&&(C[x]=[]);let E=C[x],U=!1;for(let L=0;L<R.length;L++)f(R[L],E,L)===!0&&(U=!0);return U}return f(R,C,x)}function f(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let C=w[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(y){let w=y.uniforms,M=0,C=16;for(let x=0,E=w.length;x<E;x++){let U=Array.isArray(w[x])?w[x]:[w[x]];for(let L=0,k=U.length;L<k;L++){let B=U[L],H=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(w[x])||Array.isArray(B.value),q=M;for(let Y=0,ue=H.length;Y<ue;Y++){let ee=H[Y],ce=b(ee,D),fe=M%C,Le=fe%ce.boundary,He=fe+Le;M+=Le,He!==0&&C-He<ce.storage&&(M+=C-He),Y===0&&(q=M),M+=ce.storage}let j=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new j((M-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let R=M%C;return R>0&&(M+=C-R),y.__size=M,y.__cache={},this}function b(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var yb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function bb(){return Li===null&&(Li=new Fa(yb,16,16,ys,ln),Li.name="DFG_LUT",Li.minFilter=In,Li.magFilter=In,Li.wrapS=Ei,Li.wrapT=Ei,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var ou=class{constructor(e={}){let{canvas:t=Mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Nn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let b=f,m=new Set([Ac,wc,Tc]),g=new Set([Nn,hi,Hr,qs,Mc,Sc]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},C=null,R=null,x=[],E=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,k=!1,B=null,H=null,D=null,q=null;this._outputColorSpace=Et;let j=0,Y=0,ue=null,ee=-1,ce=null,fe=new zt,Le=new zt,He=null,ae=new Ze(0),Te=0,Ue=t.width,Ye=t.height,Ie=1,Ge=null,Lt=null,Xe=new zt(0,0,Ue,Ye),se=new zt(0,0,Ue,Ye),Fe=!1,de=new ps,Me=new Zl,ve=!1,ge=!1,we=new Ct,st=new z,Be=new zt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function xt(){return ue===null?Ie:1}let W=i;function $t(A,G){return t.getContext(A,G)}let ot,At,Ee,Nt,qe,Ve,P,S,J,xe,he,_e,ye,re,oe,be,O,le,ie,Se,v,_,T;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",F,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",$,!1),W===null){let G="webgl2";if(W=$t(G,A),W===null)throw $t(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}N()}catch(A){throw t.removeEventListener("webglcontextlost",F,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",$,!1),je("WebGLRenderer: "+A.message),A}function N(){ot=new L_(W),ot.init(),v=new pb(W,ot),At=new b_(W,ot,e,v),Ee=new db(W,ot),At.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),H=W.createFramebuffer(),D=W.createFramebuffer(),q=W.createFramebuffer(),Nt=new U_(W),qe=new jy,Ve=new fb(W,ot,Ee,qe,At,v,Nt),P=new I_(L),S=new Og(W),_=new __(W,S),J=new D_(W,S,Nt,_),xe=new O_(W,J,S,_,Nt),le=new F_(W,At,Ve),oe=new M_(qe),he=new Ky(L,P,ot,At,_,oe),_e=new vb(L,qe),ye=new eb,re=new ab(ot),O=new v_(L,P,Ee,xe,p,c),be=new hb(L,xe,At),T=new _b(W,Nt,At,Ee),ie=new y_(W,ot,Nt),Se=new N_(W,ot,Nt),Nt.programs=he.programs,L.capabilities=At,L.extensions=ot,L.properties=qe,L.renderLists=ye,L.shadowMap=be,L.state=Ee,L.info=Nt}b!==Nn&&(U=new k_(b,t.width,t.height,o,s,r));let I=new xd(L,W);this.xr=I,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(A){A!==void 0&&(Ie=A,this.setSize(Ue,Ye,!1))},this.getSize=function(A){return A.set(Ue,Ye)},this.setSize=function(A,G,ne=!0){if(I.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=A,Ye=G,t.width=Math.floor(A*Ie),t.height=Math.floor(G*Ie),ne===!0&&(t.style.width=A+"px",t.style.height=G+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Ue*Ie,Ye*Ie).floor()},this.setDrawingBufferSize=function(A,G,ne){Ue=A,Ye=G,Ie=ne,t.width=Math.floor(A*ne),t.height=Math.floor(G*ne),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(b===Nn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(fe)},this.getViewport=function(A){return A.copy(Xe)},this.setViewport=function(A,G,ne,K){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,G,ne,K),Ee.viewport(fe.copy(Xe).multiplyScalar(xt()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,G,ne,K){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,G,ne,K),Ee.scissor(Le.copy(se).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){Ee.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){Lt=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ne=!0){let K=0;if(A){let Q=!1;if(ue!==null){let Pe=ue.texture.format;Q=m.has(Pe)}if(Q){let Pe=ue.texture.type,Oe=g.has(Pe),Re=O.getClearColor(),Ne=O.getClearAlpha(),We=Re.r,rt=Re.g,mt=Re.b;Oe?(y[0]=We,y[1]=rt,y[2]=mt,y[3]=Ne,W.clearBufferuiv(W.COLOR,0,y)):(w[0]=We,w[1]=rt,w[2]=mt,w[3]=Ne,W.clearBufferiv(W.COLOR,0,w))}else K|=W.COLOR_BUFFER_BIT}G&&(K|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(K|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&W.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",F,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",$,!1),O.dispose(),ye.dispose(),re.dispose(),Ve.dispose(),qe.dispose(),P.dispose(),xe.dispose(),J.dispose(),_.dispose(),T.dispose(),he.dispose(),I.dispose(),I.removeEventListener("sessionstart",dn),I.removeEventListener("sessionend",Mi),Zn.stop()};function F(A){A.preventDefault(),Ca("WebGLRenderer: Context Lost."),k=!0}function Z(){Ca("WebGLRenderer: Context Restored."),k=!1;let A=Nt.autoReset,G=be.enabled,ne=be.autoUpdate,K=be.needsUpdate,Q=be.type;N(),Nt.autoReset=A,be.enabled=G,be.autoUpdate=ne,be.needsUpdate=K,be.type=Q}function $(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function me(A){let G=A.target;G.removeEventListener("dispose",me),Ae(G)}function Ae(A){Ke(A),qe.remove(A)}function Ke(A){let G=qe.get(A).programs;G!==void 0&&(G.forEach(function(ne){he.releaseProgram(ne)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ne,K,Q,Pe){G===null&&(G=at);let Oe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Re=S0(A,G,ne,K,Q);Ee.setMaterial(K,Oe);let Ne=ne.index,We=1;if(K.wireframe===!0){if(Ne=J.getWireframeAttribute(ne),Ne===void 0)return;We=2}let rt=ne.drawRange,mt=ne.attributes.position,ke=rt.start*We,gt=(rt.start+rt.count)*We;Pe!==null&&(ke=Math.max(ke,Pe.start*We),gt=Math.min(gt,(Pe.start+Pe.count)*We)),Ne!==null?(ke=Math.max(ke,0),gt=Math.min(gt,Ne.count)):mt!=null&&(ke=Math.max(ke,0),gt=Math.min(gt,mt.count));let jt=gt-ke;if(jt<0||jt===1/0)return;_.setup(Q,K,Re,ne,Ne);let Ut,Dt=ie;if(Ne!==null&&(Ut=S.get(Ne),Dt=Se,Dt.setIndex(Ut)),Q.isMesh)K.wireframe===!0?(Ee.setLineWidth(K.wireframeLinewidth*xt()),Dt.setMode(W.LINES)):Dt.setMode(W.TRIANGLES);else if(Q.isLine){let Mn=K.linewidth;Mn===void 0&&(Mn=1),Ee.setLineWidth(Mn*xt()),Q.isLineSegments?Dt.setMode(W.LINES):Q.isLineLoop?Dt.setMode(W.LINE_LOOP):Dt.setMode(W.LINE_STRIP)}else Q.isPoints?Dt.setMode(W.POINTS):Q.isSprite&&Dt.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Mn=Q._multiDrawStarts,ze=Q._multiDrawCounts,Cn=Q._multiDrawCount,St=Ne?S.get(Ne).bytesPerElement:1,Ls=qe.get(K).currentProgram.getUniforms();for(let Sn=0;Sn<Cn;Sn++)Ls.setValue(W,"_gl_DrawID",Sn),Dt.render(Mn[Sn]/St,ze[Sn])}else if(Q.isInstancedMesh)Dt.renderInstances(ke,jt,Q.count);else if(ne.isInstancedBufferGeometry){let Mn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ze=Math.min(ne.instanceCount,Mn);Dt.renderInstances(ke,jt,ze)}else Dt.render(ke,jt)};function tt(A,G,ne,K){B!==null&&A.isNodeMaterial&&B.setObject(K,A),ve===!0&&oe.setState(A,ne,!1),A.transparent===!0&&A.side===Dn&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,da(A,G,K),A.side=_s,A.needsUpdate=!0,da(A,G,K),A.side=Dn):da(A,G,K)}this.compile=function(A,G,ne=null){ne===null&&(ne=A),B!==null&&B.renderStart(A,G,ne),R=re.get(ne),R.init(G),E.push(R),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),A!==ne&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),R.setupLights(),B!==null&&B.updateLights(R.state.lightsArray),ge=this.localClippingEnabled,ve=oe.init(this.clippingPlanes,ge),ve===!0&&oe.setGlobalState(this.clippingPlanes,G),B!==null&&be.render(R.state.shadowsArray,ne,G);let K=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pe=Q.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){let Re=Pe[Oe];tt(Re,ne,G,Q),K.add(Re)}else tt(Pe,ne,G,Q),K.add(Pe)}),R=E.pop(),B!==null&&B.renderEnd(),K},this.compileAsync=function(A,G,ne=null){let K=this.compile(A,G,ne);return new Promise(Q=>{function Pe(){if(K.forEach(function(Oe){let Ne=qe.get(Oe).currentProgram;(Ne===void 0||Ne.isReady())&&K.delete(Oe)}),K.size===0){Q(A);return}setTimeout(Pe,10)}ot.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let lt=null;function Mt(A){lt&&lt(A)}function dn(){Zn.stop()}function Mi(){Zn.start()}let Zn=new sm;Zn.setAnimationLoop(Mt),typeof self!="undefined"&&Zn.setContext(self),this.setAnimationLoop=function(A){lt=A,I.setAnimationLoop(A),A===null?Zn.stop():Zn.start()},I.addEventListener("sessionstart",dn),I.addEventListener("sessionend",Mi),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;B!==null&&B.renderStart(A,G);let ne=I.enabled===!0&&I.isPresenting===!0,K=U!==null&&(ue===null||ne)&&U.begin(L,ue);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(I.cameraAutoUpdate===!0&&I.updateCamera(G),G=I.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,G,ue),R=re.get(A,E.length),R.init(G),R.state.textureUnits=Ve.getTextureUnits(),E.push(R),we.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Me.setFromArrayCamera(G):de.setFromProjectionMatrix(we,Jn,G.reversedDepth),ge=this.localClippingEnabled,ve=oe.init(this.clippingPlanes,ge),C=ye.get(A,x.length),C.init(),x.push(C),this.info.render.frame++,I.enabled===!0&&I.isPresenting===!0){let Oe=L.xr.getDepthSensingMesh();Oe!==null&&ha(Oe,G,-1/0,L.sortObjects)}ha(A,G,0,L.sortObjects),C.finish(),B!==null&&B.updateLights(R.state.lightsArray),L.sortObjects===!0&&C.sort(Ge,Lt),pt=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,pt&&O.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&oe.beginShadows();let Q=R.state.shadowsArray;if(be.render(Q,A,G),ve===!0&&oe.endShadows(),(K&&U.hasRenderPass())===!1){let Oe=C.opaque,Re=C.transmissive;if(R.setupLights(),G.isArrayCamera){let Ne=G.cameras;if(Re.length>0)for(let We=0,rt=Ne.length;We<rt;We++){let mt=Ne[We];sf(Oe,Re,A,mt)}pt&&O.render(A);for(let We=0,rt=Ne.length;We<rt;We++){let mt=Ne[We];nf(C,A,mt,mt.viewport)}}else Re.length>0&&sf(Oe,Re,A,G),pt&&O.render(A),nf(C,A,G)}ue!==null&&Y===0&&(Ve.updateMultisampleRenderTarget(ue),Ve.updateRenderTargetMipmap(ue)),K&&U.end(L),A.isScene===!0&&A.onAfterRender(L,A,G),_.resetDefaultState(),ee=-1,ce=null,E.pop(),E.length>0?(R=E[E.length-1],Ve.setTextureUnits(R.state.textureUnits),ve===!0&&oe.setGlobalState(L.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,B!==null&&B.renderEnd()};function ha(A,G,ne,K){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){let Oe=G.isArrayCamera?Me:de;if(!A.frustumCulled||A.intersectsFrustum(Oe)){K&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);let Re=xe.update(A),Ne=A.material;Ne.visible&&C.push(A,Re,Ne,ne,Be.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Oe=G.isArrayCamera?Me:de;if(!A.frustumCulled||A.intersectsFrustum(Oe)){let Re=xe.update(A),Ne=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Be.copy(Re.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(Ne)){let We=Re.groups;for(let rt=0,mt=We.length;rt<mt;rt++){let ke=We[rt],gt=Ne[ke.materialIndex];gt&&gt.visible&&C.push(A,Re,gt,ne,Be.z,ke,G)}}else Ne.visible&&C.push(A,Re,Ne,ne,Be.z,null,G)}}}let Pe=A.children;for(let Oe=0,Re=Pe.length;Oe<Re;Oe++)ha(Pe[Oe],G,ne,K)}function nf(A,G,ne,K){let{opaque:Q,transmissive:Pe,transparent:Oe}=A;R.setupLightsView(ne),ve===!0&&oe.setGlobalState(L.clippingPlanes,ne),K&&Ee.viewport(fe.copy(K)),Q.length>0&&il(Q,G,ne),Pe.length>0&&il(Pe,G,ne),Oe.length>0&&il(Oe,G,ne),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function sf(A,G,ne,K){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[K.id]===void 0){let ke=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[K.id]=new Jt(1,1,{generateMipmaps:!0,type:ke?ln:Nn,minFilter:Yi,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Pe=R.state.transmissionRenderTarget[K.id],Oe=K.viewport||fe;Pe.setSize(Oe.z*L.transmissionResolutionScale,Oe.w*L.transmissionResolutionScale);let Re=L.getRenderTarget(),Ne=L.getActiveCubeFace(),We=L.getActiveMipmapLevel();L.setRenderTarget(Pe),L.getClearColor(ae),Te=L.getClearAlpha(),Te<1&&L.setClearColor(16777215,.5),L.clear(),pt&&O.render(ne);let rt=L.toneMapping;L.toneMapping=jn;let mt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),R.setupLightsView(K),ve===!0&&oe.setGlobalState(L.clippingPlanes,K),il(A,ne,K),Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let gt=0,jt=G.length;gt<jt;gt++){let Ut=G[gt],{object:Dt,geometry:Mn,material:ze,group:Cn}=Ut;if(ze.side===Dn&&Dt.layers.test(K.layers)){let St=ze.side;ze.side=yn,ze.needsUpdate=!0,rf(Dt,ne,K,Mn,ze,Cn),ze.side=St,ze.needsUpdate=!0,ke=!0}}ke===!0&&(Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe))}L.setRenderTarget(Re,Ne,We),L.setClearColor(ae,Te),mt!==void 0&&(K.viewport=mt),L.toneMapping=rt}function il(A,G,ne){let K=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Pe=A.length;Q<Pe;Q++){let Oe=A[Q],{object:Re,geometry:Ne,group:We}=Oe,rt=Oe.material;rt.allowOverride===!0&&K!==null&&(rt=K),Re.layers.test(ne.layers)&&rf(Re,G,ne,Ne,rt,We)}}function rf(A,G,ne,K,Q,Pe){B!==null&&Q.isNodeMaterial&&B.setObject(A,Q),A.onBeforeRender(L,G,ne,K,Q,Pe),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(L,G,ne,K,A,Pe),Q.transparent===!0&&Q.side===Dn&&Q.forceSinglePass===!1?(Q.side=yn,Q.needsUpdate=!0,L.renderBufferDirect(ne,G,K,Q,A,Pe),Q.side=_s,Q.needsUpdate=!0,L.renderBufferDirect(ne,G,K,Q,A,Pe),Q.side=Dn):L.renderBufferDirect(ne,G,K,Q,A,Pe),A.onAfterRender(L,G,ne,K,Q,Pe)}function af(A){let G=0;for(let ne of A)ne.texture!==null&&G++;return G}function da(A,G,ne){G.isScene!==!0&&(G=at);let K=qe.get(A),Q=R.state.lights,Pe=R.state.shadowsArray,Oe=Q.state.version,Re=he.getParameters(A,Q.state,Pe,G,ne,R.state.lightProbeGridArray),Ne=he.getProgramCacheKey(Re),We=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=P.get(A.envMap||K.environment,rt),K.envMapRotation=K.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",me),We=new Map,K.programs=We,K.programVariants=new Map);let mt=We.get(Ne);if(mt!==void 0){if(K.currentProgram===mt&&K.lightsStateVersion===Oe)return lf(A,Re),mt}else Re.uniforms=he.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,ne,Re),A.onBeforeCompile(Re,L),mt=he.acquireProgram(Re,Ne),We.set(Ne,mt),K.uniforms=Re.uniforms;let ke=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=oe.uniform),lf(A,Re),K.needsLights=T0(A),K.lightsStateVersion=Oe,K.needsLights&&(ke.ambientLightColor.value=Q.state.ambient,ke.lightProbe.value=Q.state.probe,ke.sunLights.value=Q.state.sun,ke.sunLightShadows.value=Q.state.sunShadow,ke.directionalLights.value=Q.state.directional,ke.directionalLightShadows.value=Q.state.directionalShadow,ke.spotLights.value=Q.state.spot,ke.spotLightShadows.value=Q.state.spotShadow,ke.rectAreaLights.value=Q.state.rectArea,ke.ltc_1.value=Q.state.rectAreaLTC1,ke.ltc_2.value=Q.state.rectAreaLTC2,ke.pointLights.value=Q.state.point,ke.pointLightShadows.value=Q.state.pointShadow,ke.hemisphereLights.value=Q.state.hemi,ke.sunShadowMatrix.value=Q.state.sunShadowMatrix,ke.sunShadowCascade.value=Q.state.sunShadowCascade,ke.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ke.spotLightMatrix.value=Q.state.spotLightMatrix,ke.spotLightMap.value=Q.state.spotLightMap,ke.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=af(R.state.lightProbeGridArray),K.currentProgram=mt,K.uniformsList=null,mt}function M0(A,G,ne,K,Q){let Pe=qe.get(A),Oe=Pe.currentProgram.id+","+K+","+Q,Re=Pe.programVariants.get(Oe);return Re===void 0?(Re=da(A,G,ne),Pe.programVariants.set(Oe,Re)):(Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=K,Pe.toneMapping=Q),Re}function of(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Gr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function lf(A,G){let ne=qe.get(A);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function S0(A,G,ne,K,Q){G.isScene!==!0&&(G=at),Ve.resetTextureUnits();let Pe=G.fog,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,Re=ue===null?L.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ht.workingColorSpace,Ne=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,We=P.get(K.envMap||Oe,Ne),rt=K.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,mt=!!ne.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ke=!!ne.morphAttributes.position,gt=!!ne.morphAttributes.normal,jt=!!ne.morphAttributes.color,Ut=jn;K.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Ut=L.toneMapping);let Dt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Mn=Dt!==void 0?Dt.length:0,ze=qe.get(K),Cn=R.state.lights;if(ve===!0&&(ge===!0||A!==ce)){let Vt=A===ce&&K.id===ee;oe.setState(K,A,Vt)}let St=!1,Ls=!1;K.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Cn.state.version||Q.isBatchedMesh&&ze.batching===!1||!Q.isBatchedMesh&&ze.batching===!0||Q.isBatchedMesh&&ze.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&ze.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&ze.instancing===!1||!Q.isInstancedMesh&&ze.instancing===!0||Q.isSkinnedMesh&&ze.skinning===!1||!Q.isSkinnedMesh&&ze.skinning===!0||Q.isInstancedMesh&&ze.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ze.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ze.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ze.instancingMorph===!1&&Q.morphTexture!==null||ze.envMap!==We||K.fog===!0&&ze.fog!==Pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==oe.numPlanes||ze.numIntersection!==oe.numIntersection)||ze.vertexAlphas!==rt||ze.vertexTangents!==mt||ze.morphTargets!==ke||ze.morphNormals!==gt||ze.morphColors!==jt||ze.morphTargetsCount!==Mn||ze.numLightProbeGrids!==af(R.state.lightProbeGridArray)?St=!0:(ze.outputColorSpace!==Re||ze.toneMapping!==Ut)&&(Ls=!0):(St=!0,ze.__version=K.version);let Sn=ze.currentProgram;(St===!0||Ls===!0)&&(Sn=Ls===!0?M0(K,G,Q,Re,Ut):da(K,G,Q),B&&K.isNodeMaterial&&B.onUpdateProgram(K,Sn,ze));let sl=!1,os=!1,Ds=!1,yt=Sn.getUniforms(),xn=ze.uniforms;if(Ee.useProgram(Sn.program)&&(sl=!0,os=!0,Ds=!0),K.id!==ee&&(ee=K.id,os=!0),sl||ce!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(W,"projectionMatrix",A.projectionMatrix),yt.setValue(W,"viewMatrix",A.matrixWorldInverse);let fn=yt.map.cameraPosition;fn!==void 0&&fn.setValue(W,st.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&yt.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&yt.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),ce!==A&&(ce=A,os=!0,Ds=!0)}if(ze.needsLights&&(Cn.state.sunShadowMap.length>0&&yt.setValue(W,"sunShadowMap",Cn.state.sunShadowMap,Ve),Cn.state.directionalShadowMap.length>0&&yt.setValue(W,"directionalShadowMap",Cn.state.directionalShadowMap,Ve),Cn.state.spotShadowMap.length>0&&yt.setValue(W,"spotShadowMap",Cn.state.spotShadowMap,Ve),Cn.state.pointShadowMap.length>0&&yt.setValue(W,"pointShadowMap",Cn.state.pointShadowMap,Ve)),Q.isSkinnedMesh){yt.setOptional(W,Q,"bindMatrix"),yt.setOptional(W,Q,"bindMatrixInverse");let Vt=Q.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),yt.setValue(W,"boneTexture",Vt.boneTexture,Ve))}Q.isBatchedMesh&&(yt.setOptional(W,Q,"batchingTexture"),yt.setValue(W,"batchingTexture",Q._matricesTexture,Ve),yt.setOptional(W,Q,"batchingIdTexture"),yt.setValue(W,"batchingIdTexture",Q._indirectTexture,Ve),yt.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&yt.setValue(W,"batchingColorTexture",Q._colorsTexture,Ve));let ai=ne.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&le.update(Q,ne,Sn),(os||ze.receiveShadow!==Q.receiveShadow)&&(ze.receiveShadow=Q.receiveShadow,yt.setValue(W,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(xn.envMapIntensity.value=G.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=bb()),os){if(yt.setValue(W,"toneMappingExposure",L.toneMappingExposure),ze.needsLights&&E0(xn,Ds),Pe&&K.fog===!0&&_e.refreshFogUniforms(xn,Pe),_e.refreshMaterialUniforms(xn,K,Ie,Ye,R.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Vt=M,fn=0;for(let Oi of R.state.lightProbeGridArray)Oi.texture!==null&&(Vt.textures[fn]=Oi.texture,Vt.min[fn]=Oi.boundingBox.min,Vt.max[fn]=Oi.boundingBox.max,Vt.resolution[fn]=Oi.resolution,fn++);for(let Oi in Vt)Vt[Oi].length=fn;xn.probesSH.value=Vt.textures,xn.probesMin.value=Vt.min,xn.probesMax.value=Vt.max,xn.probesResolution.value=Vt.resolution}Gr.upload(W,of(ze),xn,Ve)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Gr.upload(W,of(ze),xn,Ve),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&yt.setValue(W,"center",Q.center),yt.setValue(W,"modelViewMatrix",Q.modelViewMatrix),yt.setValue(W,"normalMatrix",Q.normalMatrix),yt.setValue(W,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Vt=K.uniformsGroups;for(let fn=0,Oi=Vt.length;fn<Oi;fn++){let uf=Vt[fn];T.update(uf,Sn),T.bind(uf,Sn)}}return Sn}function E0(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function T0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(A,G,ne){let K=qe.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=G,qe.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ne,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let ne=qe.get(A);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ne=0){ue=A,j=G,Y=ne;let K=null,Q=!1,Pe=!1;if(A){let Re=qe.get(A);if(Re.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(W.FRAMEBUFFER,Re.__webglFramebuffer),fe.copy(A.viewport),Le.copy(A.scissor),He=A.scissorTest,Ee.viewport(fe),Ee.scissor(Le),Ee.setScissorTest(He),ee=-1;return}else if(Re.__webglFramebuffer===void 0)Ve.setupRenderTarget(A);else if(Re.__hasExternalTextures)Ve.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(Re.__boundDepthTexture!==rt){if(rt!==null&&qe.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(A)}}let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let We=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[G])?K=We[G][ne]:K=We[G],Q=!0):A.samples>0&&Ve.useMultisampledRTT(A)===!1?K=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?K=We[ne]:K=We,fe.copy(A.viewport),Le.copy(A.scissor),He=A.scissorTest}else fe.copy(Xe).multiplyScalar(Ie).floor(),Le.copy(se).multiplyScalar(Ie).floor(),He=Fe;if(ne!==0&&(K=H),Ee.bindFramebuffer(W.FRAMEBUFFER,K)&&Ee.drawBuffers(A,K),Ee.viewport(fe),Ee.scissor(Le),Ee.setScissorTest(He),Q){let Re=qe.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,ne)}else if(Pe){let Re=G;for(let Ne=0;Ne<A.textures.length;Ne++){let We=qe.get(A.textures[Ne]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ne,We.__webglTexture,ne,Re)}}else if(A!==null&&ne!==0){let Re=qe.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Re.__webglTexture,ne)}ee=-1};function cf(A){let G=qe.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=At.textureFormatReadable(A.format),G.__typeReadable=At.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ne,K,Q,Pe,Oe,Re=0){if(!(A&&A.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Ee.bindFramebuffer(W.FRAMEBUFFER,Ne);try{let We=A.textures[Re],rt=We.format,mt=We.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Re);let ke=cf(We);if(ke.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-K&&ne>=0&&ne<=A.height-Q&&W.readPixels(G,ne,K,Q,v.convert(rt),v.convert(mt),Pe)}finally{let We=ue!==null?qe.get(ue).__webglFramebuffer:null;Ee.bindFramebuffer(W.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,G,ne,K,Q,Pe,Oe,Re=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(G>=0&&G<=A.width-K&&ne>=0&&ne<=A.height-Q){Ee.bindFramebuffer(W.FRAMEBUFFER,Ne);let We=A.textures[Re],rt=We.format,mt=We.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Re);let ke=cf(We);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,gt),W.bufferData(W.PIXEL_PACK_BUFFER,Pe.byteLength,W.STREAM_READ),W.readPixels(G,ne,K,Q,v.convert(rt),v.convert(mt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let jt=ue!==null?qe.get(ue).__webglFramebuffer:null;Ee.bindFramebuffer(W.FRAMEBUFFER,jt);let Ut=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Ep(W,Ut,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,gt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(gt),W.deleteSync(Ut),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ne=0){let K=Math.pow(2,-ne),Q=Math.floor(A.image.width*K),Pe=Math.floor(A.image.height*K),Oe=G!==null?G.x:0,Re=G!==null?G.y:0;Ve.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,ne,0,0,Oe,Re,Q,Pe),Ee.unbindTexture()},this.copyTextureToTexture=function(A,G,ne=null,K=null,Q=0,Pe=0){let Oe,Re,Ne,We,rt,mt,ke,gt,jt,Ut=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(ne!==null)Oe=ne.max.x-ne.min.x,Re=ne.max.y-ne.min.y,Ne=ne.isBox3?ne.max.z-ne.min.z:1,We=ne.min.x,rt=ne.min.y,mt=ne.isBox3?ne.min.z:0;else{let yt=Math.pow(2,-Q);Oe=Math.floor(Ut.width*yt),Re=Math.floor(Ut.height*yt),A.isDataArrayTexture?Ne=Ut.depth:A.isData3DTexture?Ne=Math.floor(Ut.depth*yt):Ne=1,We=0,rt=0,mt=0}K!==null?(ke=K.x,gt=K.y,jt=K.z):(ke=0,gt=0,jt=0);let Dt=v.convert(G.format),Mn=v.convert(G.type),ze;G.isData3DTexture?(Ve.setTexture3D(G,0),ze=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ve.setTexture2DArray(G,0),ze=W.TEXTURE_2D_ARRAY):(Ve.setTexture2D(G,0),ze=W.TEXTURE_2D),Ee.activeTexture(W.TEXTURE0),Ee.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),Ee.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ee.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let Cn=Ee.getParameter(W.UNPACK_ROW_LENGTH),St=Ee.getParameter(W.UNPACK_IMAGE_HEIGHT),Ls=Ee.getParameter(W.UNPACK_SKIP_PIXELS),Sn=Ee.getParameter(W.UNPACK_SKIP_ROWS),sl=Ee.getParameter(W.UNPACK_SKIP_IMAGES);Ee.pixelStorei(W.UNPACK_ROW_LENGTH,Ut.width),Ee.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ut.height),Ee.pixelStorei(W.UNPACK_SKIP_PIXELS,We),Ee.pixelStorei(W.UNPACK_SKIP_ROWS,rt),Ee.pixelStorei(W.UNPACK_SKIP_IMAGES,mt);let os=A.isDataArrayTexture||A.isData3DTexture,Ds=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let yt=qe.get(A),xn=qe.get(G),ai=qe.get(yt.__renderTarget),Vt=qe.get(xn.__renderTarget);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,ai.__webglFramebuffer),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let fn=0;fn<Ne;fn++)os&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,Q,mt+fn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(G).__webglTexture,Pe,jt+fn)),W.blitFramebuffer(We,rt,We+Oe,rt+Re,ke,gt,ke+Oe,gt+Re,W.DEPTH_BUFFER_BIT,W.NEAREST);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||qe.has(A)){let yt=qe.get(A),xn=qe.get(G);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,D),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,q);for(let ai=0;ai<Ne;ai++)os?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,yt.__webglTexture,Q,mt+ai):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yt.__webglTexture,Q),Ds?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xn.__webglTexture,Pe,jt+ai):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xn.__webglTexture,Pe),Q!==0?W.blitFramebuffer(We,rt,We+Oe,rt+Re,ke,gt,ke+Oe,gt+Re,W.COLOR_BUFFER_BIT,W.NEAREST):Ds?W.copyTexSubImage3D(ze,Pe,ke,gt,jt+ai,We,rt,Oe,Re):W.copyTexSubImage2D(ze,Pe,ke,gt,We,rt,Oe,Re);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ds?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(ze,Pe,ke,gt,jt,Oe,Re,Ne,Dt,Mn,Ut.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(ze,Pe,ke,gt,jt,Oe,Re,Ne,Dt,Ut.data):W.texSubImage3D(ze,Pe,ke,gt,jt,Oe,Re,Ne,Dt,Mn,Ut):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Pe,ke,gt,Oe,Re,Dt,Mn,Ut.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Pe,ke,gt,Ut.width,Ut.height,Dt,Ut.data):W.texSubImage2D(W.TEXTURE_2D,Pe,ke,gt,Oe,Re,Dt,Mn,Ut);Ee.pixelStorei(W.UNPACK_ROW_LENGTH,Cn),Ee.pixelStorei(W.UNPACK_IMAGE_HEIGHT,St),Ee.pixelStorei(W.UNPACK_SKIP_PIXELS,Ls),Ee.pixelStorei(W.UNPACK_SKIP_ROWS,Sn),Ee.pixelStorei(W.UNPACK_SKIP_IMAGES,sl),Pe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(ze),Ee.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&Ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ve.setTextureCube(A,0):A.isData3DTexture?Ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ve.setTexture2DArray(A,0):Ve.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){j=0,Y=0,ue=null,Ee.reset(),_.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var X=n=>document.querySelector(n),Gn=(n,e,t)=>Math.max(e,Math.min(t,n)),Zs=(n,e,t)=>n+(e-n)*t,en=n=>(Math.round(n*10)/10).toString().replace(".",",");function yd(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}var Co={name:"Bolt",chassis:"tracks",body:"box",head:"sphere",eyes:"round",arms:"none",color:"#ffffff",color2:"#3d7bf0",pers:{jovial:75,maladroit:40,bougon:30,curieux:60},battery:"aa4",motors:"dc6",buck:"buck1",brain:"mcu",wire:"fin",modules:[]},Mb=n=>JSON.parse(JSON.stringify(n)),Sb=()=>({badges:[],missions:[],kidMissions:[],collected:[],bonus:0,kidDone:[],found:[]}),Eb=()=>({code:`# Bienvenue ! Utilise les boutons ou \xE9cris du Python.
`,kidSeq:[]}),_d=()=>({cfg:Mb(Co),progress:Sb(),store:Eb(),kid:!1,saved:!1}),Pt=[_d(),_d()],Un={i:0},tn={split:!1},bd=n=>new Proxy({},{get:(e,t)=>Pt[Un.i][n][t],set:(e,t,i)=>(Pt[Un.i][n][t]=i,!0),has:(e,t)=>t in Pt[Un.i][n],ownKeys:()=>Reflect.ownKeys(Pt[Un.i][n]),getOwnPropertyDescriptor:(e,t)=>{let i=Reflect.getOwnPropertyDescriptor(Pt[Un.i][n],t);return i&&(i.configurable=!0),i},deleteProperty:(e,t)=>delete Pt[Un.i][n][t]}),Ce=bd("cfg"),Qe=bd("progress"),kt=bd("store"),Rt={get kid(){return Pt[Un.i].kid},set kid(n){Pt[Un.i].kid=!!n}},ut={},gm=()=>Qe.collected.length+Qe.bonus,Md="robolabo_v2";function vt(){try{Pt.forEach(n=>{(n===Pt[0]||tn.split)&&(n.saved=!0)}),localStorage.setItem(Md,JSON.stringify({v:3,players:Pt.map(n=>({cfg:n.cfg,progress:n.progress,code:n.store.code,kidSeq:n.store.kidSeq,kid:n.kid,saved:n.saved})),settings:{quality:Rt.quality,style:Rt.style}}))}catch{}}function vd(n,e){if(Object.assign(n.cfg,e.cfg||{}),Array.isArray(n.cfg.traits)){let t={jovial:50,maladroit:50,bougon:50,curieux:50};n.cfg.traits.forEach(i=>{i in t&&(t[i]=85)}),n.cfg.pers=t,delete n.cfg.traits}n.cfg.pers=Object.assign({},Co.pers,n.cfg.pers||{}),Object.assign(n.progress,e.progress||{}),typeof e.code=="string"&&(n.store.code=e.code),Array.isArray(e.kidSeq)&&(n.store.kidSeq=e.kidSeq),n.kid=!!e.kid,n.saved=e.saved!==!1}function xm(){try{let n=localStorage.getItem(Md);if(!n)return!1;let e=JSON.parse(n);return e.players?(vd(Pt[0],e.players[0]||{}),e.players[1]?vd(Pt[1],e.players[1]):Pt[1].saved=!1,Object.assign(Rt,e.settings||{})):(vd(Pt[0],{cfg:e.cfg,progress:e.progress,code:e.code,kidSeq:e.kidSeq,kid:e.settings&&e.settings.kid}),Pt[1].saved=!1),!0}catch{return!1}}function mm(n=Un.i){Pt[n]=_d(),Pt[n].saved=n===0}function vm(){mm(0),mm(1);try{localStorage.removeItem(Md)}catch{}}function Zt(n,e=4500){let t=X("#toast");t.textContent=(tn.split?"[J"+(Un.i+1)+"] ":"")+n,t.classList.remove("hidden"),clearTimeout(Zt.t),Zt.t=setTimeout(()=>t.classList.add("hidden"),e)}var Qi={wiring:{icon:"\u{1F50C}",label:"Brevet de c\xE2blage",how:"R\xE9ussis le mini-jeu \xAB Brancher \xBB (onglet Int\xE9rieur de l'atelier)."},cables:{icon:"\u{1F9F5}",label:"Brevet des c\xE2bles",how:"R\xE9ussis le mini-jeu \xAB Quel c\xE2ble ? \xBB (onglet Int\xE9rieur de l'atelier)."},soudure:{icon:"\u{1F525}",label:"Brevet de soudure",how:"R\xE9ussis le mini-jeu \xAB Souder \xBB (onglet Int\xE9rieur de l'atelier)."},evolution:{icon:"\u{1F9EC}",label:"Brevet d'\xE9volution",how:"Fais \xE9voluer un programme jusqu'\xE0 l'arriv\xE9e dans la station d'\xE9volution (salle de programmation)."}},es={wheels:{icon:"\u{1F6DE}",label:"Roues",weight:2,load:10.5,speed:4.2,servo:!1,canStep:!1,desc:"Les roues roulent vite et sans effort sur un sol plat.",why:"Elles ne peuvent pas monter une marche, et supportent un poids moyen.",kid:"Les roues roulent vite sur le sol lisse !"},tracks:{icon:"\u{1F6E4}\uFE0F",label:"Rails (chenilles)",weight:3,load:12,speed:3.2,servo:!1,canStep:!0,desc:"Deux rails mobiles (des chenilles) : une bande de caoutchouc qui tourne autour de roues, comme sur un petit tank. Ils r\xE9partissent le poids et grimpent les obstacles.",why:"Plus lentes que les roues, mais tr\xE8s costaudes : elles portent beaucoup et passent les marches.",kid:"Les rails grimpent sur les bordures !"},legs:{icon:"\u{1F9BF}",label:"Jambes",weight:3,load:12,speed:3,servo:!0,canStep:!0,desc:"Deux jambes articul\xE9es par des servomoteurs (des moteurs qui tournent d'un angle pr\xE9cis).",why:"Elles enjambent les marches, mais demandent beaucoup de courant sur le circuit 5 V.",kid:"Les jambes marchent et enjambent les obstacles !"}},du={box:{icon:"\u{1F7EB}",label:"Corps rebondi",weight:1,desc:"Un corps en forme de caisse arrondie : facile \xE0 fixer les pi\xE8ces dedans.",kid:"Un corps tout carr\xE9 et costaud."},round:{icon:"\u{1F95A}",label:"Corps boule",weight:1,desc:"Un corps en forme d'\u0153uf : tout doux et plus mignon !",kid:"Un corps tout rond et doux."}},Io={cube:{icon:"\u{1F7E6}",label:"Casque carr\xE9",weight:1,desc:"Une t\xEAte cubique : l\xE9g\xE8re. C'est l\xE0 que se trouvent les yeux et les capteurs.",kid:"Une t\xEAte carr\xE9e comme un cube."},sphere:{icon:"\u{1F535}",label:"Casque rond",weight:1,desc:"Une t\xEAte ronde, expressive et l\xE9g\xE8re.",kid:"Une t\xEAte ronde comme une balle."},dome:{icon:"\u{1F7E0}",label:"Grand casque",weight:2,desc:"Une grande t\xEAte avec plus de place pour les capteurs, mais plus lourde.",kid:"Une grande t\xEAte pleine de place."}},fu={round:{icon:"\u{1F440}",label:"Deux yeux ronds",desc:"Le visage est un \xE9cran : deux yeux lumineux dessin\xE9s dessus. Ils changent de forme selon son humeur.",kid:"Deux yeux lumineux qui montrent ce qu'il ressent."},cyclops:{icon:"\u{1F441}\uFE0F",label:"Un grand \u0153il",desc:"Un seul grand \u0153il lumineux au centre de l'\xE9cran : tr\xE8s expressif !",kid:"Un seul grand \u0153il rigolo."},visor:{icon:"\u{1F576}\uFE0F",label:"Yeux LED pixels",desc:"Des yeux faits de petits carr\xE9s lumineux (LED), comme sur un panneau d'affichage. La couleur change selon l'humeur.",kid:"Des yeux lumineux qui changent de couleur !"}},Lo={none:{icon:"\u{1F6AB}",label:"Pas de bras",weight:0,desc:"Pas de bras : plus l\xE9ger.",kid:"Pas de bras."},claw:{icon:"\u{1F980}",label:"Pinces",weight:1,desc:"Deux petits bras avec des pinces pour attraper des objets.",kid:"Des pinces pour attraper !"},hand:{icon:"\u{1F590}\uFE0F",label:"Mains rondes",weight:1,desc:"Deux bras avec des petites mains rondes, pour saluer.",kid:"Des mains pour dire coucou !"}},Po=["#ff6fa5","#ffd23f","#3ee6b0","#4cc9ff","#b69cff","#ffffff","#ff9f43","#9aa5c7"],Ms={jovial:{icon:"\u{1F604}",label:"Jovial",oppIcon:"\u{1F60C}",opp:"Calme",mood:"happy",desc:"Il danse, saute et fait coucou pour un rien.",steps:["Tr\xE8s calme : il adore se reposer et r\xEAvasser.","Plut\xF4t calme : il aime la tranquillit\xE9.","Humeur \xE9gale, ni trop calme ni trop joyeux.","Plut\xF4t joyeux : de petites danses de temps en temps.","Super joyeux : danses, coucous et sauts partout !"]},maladroit:{icon:"\u{1F974}",label:"Maladroit",oppIcon:"\u{1F3AF}",opp:"Adroit",mood:"neutral",desc:"Il tr\xE9buche, cogne les objets et fait des b\xEAtises (toujours sans m\xE9chancet\xE9).",steps:["Tr\xE8s adroit : tout est pr\xE9cis et bien rang\xE9.","Plut\xF4t adroit : il fait attention \xE0 ses gestes.","Ni adroit ni maladroit.","Un peu maladroit : il tr\xE9buche parfois.","Tr\xE8s maladroit : b\xEAtises et gaffes garanties !"]},bougon:{icon:"\u{1F624}",label:"Bougon",oppIcon:"\u{1F970}",opp:"Doux",mood:"grumpy",desc:"Il r\xE2le un peu quand il se trompe ou se cogne\u2026 mais au fond il t'adore.",steps:["Tr\xE8s doux : il remercie et fait des c\xE2lins.","Plut\xF4t doux et poli.","Ni bougon ni doux.","Un peu bougon : il r\xE2le de temps en temps.","Tr\xE8s bougon : il grogne, mais il est trop attachant !"]},curieux:{icon:"\u{1F9D0}",label:"Curieux",oppIcon:"\u{1F422}",opp:"Prudent",mood:"neutral",desc:"Il touche \xE0 tout et va regarder de pr\xE8s tout ce qui l'intrigue.",steps:["Tr\xE8s prudent : il regarde bien avant d'avancer.","Plut\xF4t prudent : il reste pr\xE8s de toi.","Ni curieux ni prudent.","Plut\xF4t curieux : il va voir ce qui l'intrigue.","Tr\xE8s curieux : il touche \xE0 tout dans le labo !"]}},qr=["jovial","maladroit","bougon","curieux"],Sd=(n,e)=>Ms[n].steps[Math.min(4,Math.floor(e/20.001))],pi={aa4:{icon:"\u{1F50B}",label:"4 piles AA \xB7 6 V",kidLabel:"Petite batterie",volt:6,mah:2e3,weight:1,desc:"Quatre piles rechargeables qui donnent 6 volts. La tension (V) est la \xAB pouss\xE9e \xBB du courant.",why:"Petite et l\xE9g\xE8re, elle convient aux moteurs 6 V.",kid:"La batterie, c'est le ventre \xE0 \xE9nergie du robot. Petite = l\xE9g\xE8re !"},li2s:{icon:"\u{1F50B}",label:"Li-ion 2 \xE9l\xE9ments \xB7 7,4 V",kidLabel:"Batterie moyenne",volt:7.4,mah:2200,weight:2,unlock:"wiring",desc:"Une batterie lithium-ion de deux \xE9l\xE9ments : 7,4 V.",why:"Plus de tension, donc plus de puissance, mais attention aux moteurs 6 V.",kid:"Une batterie un peu plus costaude."},li3s:{icon:"\u{1F50B}",label:"Li-ion 3 \xE9l\xE9ments \xB7 11,1 V",kidLabel:"Grosse batterie",volt:11.1,mah:3e3,weight:3,unlock:"wiring",desc:"Une grosse batterie lithium-ion de trois \xE9l\xE9ments : 11,1 V.",why:"Faite pour les moteurs 12 V. Elle est lourde.",kid:"La tr\xE8s grosse batterie : \xE9norm\xE9ment d'\xE9nergie !"}},mi={dc6:{icon:"\u2699\uFE0F",label:"Moteurs 6 V",kidLabel:"Petits moteurs",volt:6,amp:.6,weight:.5,speed:1,desc:"Deux moteurs \xE0 courant continu pr\xE9vus pour 6 V. Chacun consomme 0,6 A (amp\xE8re = quantit\xE9 de courant).",why:"\xC9conomes mais pas tr\xE8s rapides.",kid:"Les moteurs font tourner les roues."},dc12:{icon:"\u2699\uFE0F",label:"Moteurs 12 V",kidLabel:"Gros moteurs",volt:12,amp:1.2,weight:1,speed:1.35,unlock:"cables",desc:"Deux moteurs costauds pr\xE9vus pour 12 V. Chacun consomme 1,2 A.",why:"Rapides et puissants, mais ils demandent une grosse batterie et un c\xE2ble \xE9pais.",kid:"De gros moteurs tr\xE8s puissants !"}},hu={volt:5,amp:.5,weight:.3,count:4},ts={buck1:{icon:"\u{1F50C}",label:"Convertisseur 5 V \xB7 1 A",kidLabel:"Petit convertisseur",amp:1,weight:.5,desc:"Un convertisseur \xAB buck \xBB transforme la tension de la batterie en 5 V stables pour le cerveau et les capteurs.",why:"Il ne peut fournir que 1 A au maximum.",kid:"Il r\xE8gle l'\xE9nergie pour que le cerveau ne soit pas fatigu\xE9."},buck3:{icon:"\u{1F50C}",label:"Convertisseur 5 V \xB7 3 A",kidLabel:"Grand convertisseur",amp:3,weight:1,desc:"M\xEAme r\xF4le, mais capable de fournir jusqu'\xE0 3 A.",why:"Plus lourd, mais indispensable pour des jambes ou une carte IA.",kid:"Un grand convertisseur pour beaucoup d'\xE9nergie."}},$r={mcu:{icon:"\u{1F9E0}",label:"Micro-contr\xF4leur",kidLabel:"Petit cerveau",amp:.1,weight:.3,desc:"Un tout petit ordinateur qui lit les capteurs et commande les moteurs. Il ex\xE9cute ton programme Python.",why:"Tr\xE8s \xE9conome : 0,1 A seulement.",kid:"Le cerveau pense et donne les ordres."},ai:{icon:"\u{1F916}",label:"Mini-ordinateur IA",kidLabel:"Cerveau intelligent",amp:1.2,weight:.8,unlock:"evolution",desc:"Un vrai mini-ordinateur capable de faire tourner de l'intelligence artificielle : le robot apprend et s'am\xE9liore.",why:"Puissant mais gourmand : 1,2 A, il lui faut un bon convertisseur.",kid:"Un cerveau tr\xE8s malin qui apprend vite !"}},ei={fin:{icon:"\u{1F9F5}",label:"Fil fin \xB7 0,25 mm\xB2",kidLabel:"Fil fin",maxA:2,weight:.2,desc:"Un fil fin et l\xE9ger.",why:"Il supporte 2 amp\xE8res au maximum. Au-del\xE0, il chauffe.",kid:"Les fils portent l'\xE9nergie, comme des tuyaux."},moyen:{icon:"\u{1F9F5}",label:"Fil moyen \xB7 0,5 mm\xB2",kidLabel:"Fil moyen",maxA:5,weight:.4,desc:"Un fil de section moyenne.",why:"Il supporte 5 amp\xE8res au maximum.",kid:"Un tuyau un peu plus large."},gros:{icon:"\u{1F9F5}",label:"Gros fil \xB7 1 mm\xB2",kidLabel:"Gros fil",maxA:10,weight:.8,unlock:"cables",desc:"Un gros fil \xE9pais, qui laisse passer beaucoup de courant.",why:"Il supporte 10 amp\xE8res, mais il est plus lourd.",kid:"Un tr\xE8s gros tuyau pour beaucoup de courant."}},Xr={speaker:{icon:"\u{1F50A}",label:"Haut-parleur + \xE9cran",kidLabel:"Haut-parleur",amp:.15,weight:.2,unlock:"wiring",fn:"dire()",desc:"Permet au robot de parler : il d\xE9bloque la fonction dire() en Python.",why:"Consomme 0,15 A.",kid:"Pour que le robot puisse parler."},dist:{icon:"\u{1F4CF}",label:"Capteur de distance",kidLabel:"\u0152il \xE0 distance",amp:.05,weight:.1,unlock:"soudure",fn:"distance()",desc:"Il envoie un signal et mesure le temps de retour, comme une chauve-souris. Il d\xE9bloque distance() en Python.",why:"Ses minuscules fils se soudent : il faut le brevet de soudure.",kid:"Il voit les murs devant le robot !"},touch:{icon:"\u{1F91A}",label:"Capteur de toucher",kidLabel:"Capteur de toucher",amp:.02,weight:.1,unlock:"soudure",fn:"touche()",desc:"Un bouton qui sent quand le robot se cogne. Il d\xE9bloque touche() en Python.",why:"Consomme tr\xE8s peu : 0,02 A.",kid:"Il sent quand le robot se cogne."}},_m=(n,e)=>n.reduce((t,i)=>t+e(i),0),Do=[{id:"f_legs",name:"Jambes articul\xE9es",icon:"\u{1F9BF}",gives:["chassis","legs"],x:-19,z:-15,y:4.2,where:"\xE0 l'\xE9tage : prends la grande rampe \xE0 l'ouest"},{id:"f_claw",name:"Pinces",icon:"\u{1F980}",gives:["arms","claw"],x:25,z:-14,where:"au fond de la zone des capteurs, derri\xE8re les gros r\xE9servoirs"},{id:"f_dome",name:"Grand casque",icon:"\u{1F7E0}",gives:["head","dome"],x:-30,z:17,where:"au sud-ouest, tout au fond de la grande all\xE9e"},{id:"f_eyes",name:"Yeux sp\xE9ciaux",icon:"\u{1F441}\uFE0F",gives:[["eyes","cyclops"],["eyes","visor"]],x:5,z:-12.5,where:"pr\xE8s de la piste du terminal"},{id:"f_li2s",name:"Batterie moyenne",icon:"\u{1F50B}",gives:["battery","li2s"],x:-8,z:-20.5,where:"tout au nord-ouest, entre les baies de serveurs"},{id:"f_li3s",name:"Grosse batterie",icon:"\u{1F50B}",gives:["battery","li3s"],x:26,z:18,where:"au fond au sud-est : traverse le pont !"},{id:"f_dc12",name:"Moteurs 12 V",icon:"\u2699\uFE0F",gives:["motors","dc12"],x:-28,z:-6,where:"\xE0 l'ouest, au pied du grand mur de rouages"},{id:"f_buck3",name:"Convertisseur 3 A",icon:"\u{1F50C}",gives:["buck","buck3"],x:14,z:18,where:"au sud : traverse le pont"},{id:"f_ai",name:"Mini-ordinateur IA",icon:"\u{1F916}",gives:["brain","ai"],x:0,z:20,where:"tout au sud, de l'autre c\xF4t\xE9 du canal"},{id:"f_gros",name:"Gros fil",icon:"\u{1F9F5}",gives:["wire","gros"],x:-12,z:18,where:"au sud-ouest, de l'autre c\xF4t\xE9 du canal"},{id:"f_speaker",name:"Haut-parleur",icon:"\u{1F50A}",gives:["modules","speaker"],x:15.5,z:-2.6,where:"sur le socle de la zone des capteurs"},{id:"f_dist",name:"Capteur de distance",icon:"\u{1F4CF}",gives:["modules","dist"],x:10.5,z:-2.6,where:"sur le socle de la zone des capteurs"},{id:"f_touch",name:"Capteur de toucher",icon:"\u{1F91A}",gives:["modules","touch"],x:13,z:-2.6,where:"sur le socle de la zone des capteurs"}],fi={};function Tb(){fi.chassis=es,fi.arms=Lo,fi.head=Io,fi.eyes=fu,fi.battery=pi,fi.motors=mi,fi.buck=ts,fi.brain=$r,fi.wire=ei,fi.modules=Xr;for(let n of Do)for(let e of Array.isArray(n.gives[0])?n.gives:[n.gives])fi[e[0]][e[1]].find=n.id}Tb();var Ys=(n,e,t)=>t||(!n.find||(e.found||[]).includes(n.find))&&(!n.unlock||e.badges.includes(n.unlock));function ym(n,e){let t=[];if(n.find&&!(e.found||[]).includes(n.find)){let i=Do.find(s=>s.id===n.find);t.push(`Trouve-la dans le labo : ${i.where}.`)}return n.unlock&&!e.badges.includes(n.unlock)&&t.push(Qi[n.unlock].how),t.join(" ")}function Zr(n){return{speaker:n.modules.includes("speaker"),distance:n.modules.includes("dist"),touch:n.modules.includes("touch"),ai:n.brain==="ai"}}function Ed(n,e,t,i){let s={chassis:es,body:du,head:Io,eyes:fu,arms:Lo,battery:pi,motors:mi,buck:ts,brain:$r,wire:ei};for(let r in s)(!s[r][n[r]]||!Ys(s[r][n[r]],e,i))&&(n[r]=t[r]);n.modules=(n.modules||[]).filter(r=>Xr[r]&&Ys(Xr[r],e,i)),Po.includes(n.color)||(n.color=t.color),Po.includes(n.color2)||(n.color2=t.color2),n.pers=Object.assign({},t.pers,n.pers||{})}function gi(n){let e=es[n.chassis],t=mi[n.motors],i=pi[n.battery],s=ts[n.buck],r=$r[n.brain],a=ei[n.wire],o=n.modules.map(w=>Xr[w]),c=e.servo,l=e.weight+Io[n.head].weight+du[n.body].weight+Lo[n.arms].weight+i.weight+s.weight+r.weight+a.weight+(c?hu.weight*hu.count:t.weight*2)+_m(o,w=>w.weight),u=r.amp+_m(o,w=>w.amp)+(c?hu.amp*hu.count:0),h=c?0:t.amp*2,d=h+u*5/i.volt/.85,f=c?1:i.volt/t.volt,p=[],b=[],m={};!c&&f>1.3&&(m.motors=m.battery=1,p.push({icon:"\u{1F525}",title:"Moteurs en surtension",why:`Tes moteurs sont pr\xE9vus pour ${t.volt} V mais la batterie envoie ${en(i.volt)} V. Trop de tension = trop de courant : ils surchauffent et br\xFBlent.`,fix:`Choisis une batterie de ${t.volt} V environ, ou des moteurs plus costauds.`})),!c&&f<.85&&(m.motors=m.battery=1,p.push({icon:"\u{1F40C}",title:"Moteurs sous-aliment\xE9s",why:`Les moteurs ont besoin de ${t.volt} V mais la batterie ne donne que ${en(i.volt)} V : ils n'ont pas assez de force pour d\xE9marrer.`,fix:`Choisis une batterie plus puissante (environ ${t.volt} V).`})),u>s.amp&&(m.buck=1,p.push({icon:"\u26A1",title:"Convertisseur 5 V trop faible",why:`Le cerveau, les capteurs${c?" et les servomoteurs":""} demandent ${en(u)} A en 5 V, mais ce convertisseur ne peut en fournir que ${s.amp} A. Il chaufferait et couperait.`,fix:"Prends le convertisseur 3 A, ou retire un module."})),d>a.maxA&&(m.wire=1,p.push({icon:"\u{1F9EF}",title:"C\xE2ble trop fin",why:`Il passe environ ${en(d)} A dans le c\xE2ble principal, mais ce fil ne supporte que ${a.maxA} A. Un fil trop fin chauffe, comme le filament d'une ampoule.`,fix:"Choisis un c\xE2ble plus gros."})),l>e.load&&(m.weight=1,p.push({icon:"\u2696\uFE0F",title:"Robot trop lourd",why:`Ton robot p\xE8se ${en(l)} kg mais ce ch\xE2ssis ne peut porter que ${en(e.load)} kg : il ne pourrait pas avancer.`,fix:"Choisis des pi\xE8ces plus l\xE9g\xE8res (batterie plus petite, moins de bras\u2026) ou un ch\xE2ssis plus costaud."})),!c&&f>1.05&&f<=1.3&&b.push("Les moteurs re\xE7oivent un peu plus de volts que pr\xE9vu : ils iront plus vite mais chaufferont un peu.");let g=i.mah/1e3/d*60;g<20&&b.push(`Autonomie courte (${Math.round(g)} min) : la batterie se videra vite.`);let y=e.speed*(c?1:t.speed*(f>1.05?1.08:1));return{ok:p.length===0,problems:p,warnings:b,bad:m,weight:l,load:e.load,i5:u,motorA:h,iBatt:d,bu:s.amp,wire:a.maxA,autonomy:g,speed:y,ratio:f,servo:c}}function Js(n,e,t,i){let s=["battery","motors","buck","brain","wire"],r={battery:pi,motors:mi,buck:ts,brain:$r,wire:ei},a=l=>Object.keys(r[l]).filter(u=>Ys(r[l][u],e,t)),o=s.map(l=>n[l]),c=null;return(function l(u,h){if(u===s.length){let d={...n};s.forEach((b,m)=>{d[b]=h[m]});let f=gi(d);if(!f.ok)return;let p=0;s.forEach((b,m)=>{h[m]!==o[m]&&(p+=b===i?100:1)}),p+=f.weight*.01,(!c||p<c.score)&&(c={score:p,pick:h.slice()});return}for(let d of a(s[u]))h[u]=d,l(u+1,h)})(0,[]),c?(s.forEach((l,u)=>{n[l]=c.pick[u]}),!0):!1}var No=new z;function ti(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;No.copy(e),No[i]=0,No.normalize();let l=.5*a/(a+o),u=1-No.angleTo(n)/c;return Math.sign(No[t])===1?u*l:o/(a+o)+l+l*(1-u)}var Tt=class n extends nt{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new z,l=new z,u=new z(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,b=new z,m=.5/a;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*r,h[g+1]=u.y*Math.sign(c.y)+l.y*r,h[g+2]=u.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/p)){case 0:b.set(1,0,0),f[y+0]=ti(b,l,"z","y",r,i),f[y+1]=1-ti(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),f[y+0]=1-ti(b,l,"z","y",r,i),f[y+1]=1-ti(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),f[y+0]=1-ti(b,l,"x","z",r,e),f[y+1]=ti(b,l,"z","x",r,i);break;case 3:b.set(0,-1,0),f[y+0]=1-ti(b,l,"x","z",r,e),f[y+1]=1-ti(b,l,"z","x",r,i);break;case 4:b.set(0,0,1),f[y+0]=1-ti(b,l,"x","y",r,e),f[y+1]=1-ti(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),f[y+0]=ti(b,l,"x","y",r,e),f[y+1]=1-ti(b,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Td={happy:"#3d8bff",neutral:"#3d8bff",grumpy:"#ffa45e",surprised:"#fff27a",sad:"#8fb1ff"};function wb(n){let i=document.createElement("canvas");i.width=384,i.height=256;let s=i.getContext("2d"),r=new Kt(i);r.colorSpace=Et,r.anisotropy=4;let a="",o=(u,h,d,f,p)=>{s.beginPath(),s.moveTo(u+p,h),s.arcTo(u+d,h,u+d,h+f,p),s.arcTo(u+d,h+f,u,h+f,p),s.arcTo(u,h+f,u,h,p),s.arcTo(u,h,u+d,h,p),s.closePath()};function c(u,h,d,f){s.clearRect(0,0,384,256),o(6,6,372,244,70),s.fillStyle="#0b1026",s.fill();let p=s.createLinearGradient(0,0,384,256);p.addColorStop(0,"rgba(255,255,255,.16)"),p.addColorStop(.35,"rgba(255,255,255,0)"),s.save(),o(6,6,372,244,70),s.clip(),s.fillStyle=p,s.fillRect(0,0,384,256),s.restore();let b=Td[u]||"#5ee9ff";s.fillStyle=b,s.strokeStyle=b,s.shadowColor=b,s.shadowBlur=22,s.lineCap="round",s.lineJoin="round";let m=256*.44,g;n==="cyclops"?g=[{x:384/2+d*14,w:66,h:74}]:n==="visor"?g=[{x:384*.32+d*10,w:56,h:26,px:1},{x:384*.68+d*10,w:56,h:26,px:1}]:g=[{x:384*.32+d*12,w:38,h:56},{x:384*.68+d*12,w:38,h:56}],g.forEach((w,M)=>{let C=g.length===1||M===0?-1:1,R=w.h*Math.max(.06,h)*(u==="surprised"?1.25:1),x=w.w*(u==="surprised"?.95:1);s.save(),s.translate(w.x,m);let E=s.createRadialGradient(0,0,4,0,0,x*1.9);if(E.addColorStop(0,b+"55"),E.addColorStop(1,b+"00"),s.shadowBlur=0,s.fillStyle=E,s.beginPath(),s.arc(0,0,x*1.9,0,Math.PI*2),s.fill(),s.fillStyle=b,u==="happy"&&g.length===2){s.strokeStyle=b,s.lineWidth=w.px?13:15,s.shadowColor=b,s.shadowBlur=20,s.beginPath(),s.arc(0,R*.55,x*.95,1.12*Math.PI,1.88*Math.PI),s.stroke(),w.px&&(s.strokeStyle="rgba(0,0,0,.45)",s.setLineDash([3,5]),s.lineWidth=15,s.beginPath(),s.arc(0,R*.55,x*.95,1.12*Math.PI,1.88*Math.PI),s.stroke()),s.restore();return}if(w.px){let L=x*2/5;for(let k=0;k<5;k++){let B=R*(u==="happy"&&(k===0||k===4)?.6:1);s.fillRect(-x+k*L+2,-B,L-4,B*2)}}else{s.beginPath(),s.ellipse(0,0,x,R,0,0,Math.PI*2),s.clip();let U=C*(x+6),L=-C*(x+6);s.beginPath(),u==="grumpy"?(s.moveTo(U,-R*.55),s.lineTo(L,R*.1),s.lineTo(L,R+6),s.lineTo(U,R+6)):u==="sad"?(s.moveTo(U,-R*.05),s.lineTo(L,-R*.6),s.lineTo(L,R+6),s.lineTo(U,R+6)):u==="happy"?s.rect(-x-6,-R-6,x*2+12,R*1.3+6):s.rect(-x-6,-R-6,x*2+12,R*2+12),s.clip(),s.fillRect(-x-6,-R-6,x*2+12,R*2+12),h>.5&&u!=="happy"&&(s.fillStyle="rgba(255,255,255,.9)",s.beginPath(),s.arc(-x*.3,-R*.3,Math.max(3,x*.16),0,Math.PI*2),s.fill())}s.restore()}),s.shadowColor=b,s.shadowBlur=14,s.lineWidth=9,s.lineWidth=11,s.shadowBlur=16;let y=256*.78;s.beginPath(),u==="happy"?s.arc(384/2,y-18,0,0,0):u==="grumpy"||u==="sad"?s.arc(384/2,y+30,32,1.15*Math.PI,1.85*Math.PI):u==="surprised"?s.ellipse(384/2,y,16,22,0,0,Math.PI*2):(s.moveTo(384/2-22,y),s.lineTo(384/2+22,y)),s.stroke(),s.save(),s.shadowBlur=0,s.strokeStyle="rgba(8,12,34,.55)",s.lineWidth=2.2;for(let w=8;w<378;w+=7)s.beginPath(),s.moveTo(w,10),s.lineTo(w,246),s.stroke();for(let w=10;w<250;w+=7)s.beginPath(),s.moveTo(10,w),s.lineTo(374,w),s.stroke();if(s.restore(),f>.05){s.shadowBlur=0,s.fillStyle=`rgba(255,110,160,${.65*Math.min(1,f)})`;for(let w of[-1,1])s.beginPath(),s.ellipse(384/2+w*384*.37,256*.66,30,15,0,0,Math.PI*2),s.fill()}r.needsUpdate=!0}function l(u,h,d,f){let p=Math.round(h*6)/6,b=Math.round(d*5)/5,m=Math.round(f*4)/4,g=u+p+"|"+b+"|"+m;g!==a&&(a=g,c(u,p,b,m))}return c("happy",1,0,0),a="init",{tex:r,update:l}}function Mm(n){let e=new _t,t=new _t;e.add(t);let i=(B,H={})=>new Ur({color:B,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.12,...H}),s=i(n.color),r=i(n.color2),a=i("#2c3358",{roughness:.45}),o=new Ur({color:"#e8eef8",metalness:1,roughness:.18}),c=new _n({color:"#7df9ff",emissive:"#4cd9ff",emissiveIntensity:1.4}),l=(B,H,D,q=0,j=0,Y=0)=>{let ue=new te(B,H);return ue.position.set(q,j,Y),ue.castShadow=!0,D.add(ue),ue},u={wheels:[],legs:[],arms:[]},h,d=.22;if(n.chassis==="wheels"){h=.6;for(let B of[-1,1])for(let H of[-1,1]){let D=new _t;D.position.set(B*.5,.23,H*.3),t.add(D);let q=l(new it(.23,.23,.17,24),a,D);q.rotation.z=Math.PI/2;let j=l(new it(.13,.13,.19,20),r,D);j.rotation.z=Math.PI/2,l(new nt(.05,.3,.05),o,D,B*.1,0,0),u.wheels.push(D)}}else if(n.chassis==="tracks"){h=.7,d=.15;for(let B of[-1,1]){l(new Tt(.32,.4,1.3,4,.15),a,t,B*.56,.21,0),l(new Tt(.2,.16,1,3,.07),r,t,B*.56,.46,0);for(let D of[-.45,-.15,.15,.45]){let q=new _t;q.position.set(B*.73,.2,D),t.add(q);let j=l(new it(.15,.15,.05,18),o,q);j.rotation.z=Math.PI/2,l(new nt(.06,.2,.04),a,q),u.wheels.push(q)}for(let D=0;D<8;D++)l(new nt(.36,.05,.08),a,t,B*.56,.01,-.55+D*.157);for(let D=0;D<9;D++)l(new nt(.36,.05,.07),a,t,B*.56,.42,-.58+D*.145);let H=l(new it(.16,.16,.02,20),r,t,B*.745,.21,.45);H.rotation.z=Math.PI/2}}else{h=1;for(let B of[-1,1]){let H=new _t;H.position.set(B*.26,.66,0),t.add(H),l(new It(.13,18,14),s,H,0,-.04,0),l(new Gt(.1,.025,8,20),o,H,0,-.17,0).rotation.x=Math.PI/2,l(new it(.075,.085,.3,14),a,H,0,-.28,0),l(new Tt(.3,.14,.44,4,.06),r,H,0,-.6,.07),u.legs.push(H)}}let f,p,b;n.body==="round"?(l(new It(.5,36,28),s,t,0,h,0).scale.set(.94,.66,.88),f=.47,p=.44,b=.33):(l(new Tt(.88,.6,.8,5,.24),s,t,0,h,0),f=.44,p=.4,b=.3);let m=l(new Tt(.5,.34,.08,3,.04),o,t,0,h-.01,p-.02);l(new Tt(.42,.26,.05,3,.03),r,t,0,h-.01,p+.02),l(new Tt(.3,.06,.03,2,.02),c,t,0,h+.07,p+.05);{let B=document.createElement("canvas");B.width=B.height=64;let H=B.getContext("2d");H.fillStyle="#ffffff",H.beginPath(),H.arc(32,36,20,0,7),H.fill(),H.fillStyle="#16307a",H.beginPath(),H.arc(24,36,4.5,0,7),H.arc(40,36,4.5,0,7),H.fill(),H.fillRect(31,8,2,8),H.beginPath(),H.arc(32,8,3.5,0,7),H.fill();let D=new Kt(B);D.colorSpace=Et;let q=new te(new Ht(.15,.15),new Xt({map:D,transparent:!0}));q.position.set(0,h-.06,p+.052),t.add(q)}for(let B of[-.17,.17])l(new It(.022,8,8),i(B<0?"#ff8a6b":"#3ecf8e"),t,B,h-.12,p+.05);let g={aa4:[.4,.28,.14],li2s:[.56,.4,.2],li3s:[.72,.5,.3]}[n.battery]||[.4,.28,.14];if(l(new Tt(g[0],g[1],g[2],3,.06),r,t,0,h,-p-g[2]/2+.03),l(new nt(.12,.05,.05),o,t,0,h+g[1]/2+.02,-p-g[2]/2),n.arms!=="none")for(let B of[-1,1]){let H=new _t;if(H.position.set(B*(f+.04),h+.08,0),H.rotation.z=B*.18,H.userData.base=B*.18,t.add(H),l(new It(.09,14,12),o,H),l(new Ga(.045,.2,6,12),a,H,0,-.2,0),l(new It(.075,14,12),s,H,0,-.36,0),l(new Gt(.078,.016,8,16),r,H,0,-.36,0).rotation.x=Math.PI/2,n.arms==="claw")for(let D of[-1,1]){let q=l(new Tt(.05,.17,.07,3,.02),r,H,D*.05,-.52,0);q.rotation.z=D*-.25}else l(new It(.11,16,14),r,H,0,-.5,0);u.arms.push(H)}let y=new _t;y.position.y=h+b,t.add(y),l(new it(.1,.13,.12,14),o,y,0,.04,0);let w=.1,M,C,R,x=wb(n.eyes),E=new Xt({map:x.tex,transparent:!0,toneMapped:!1}),U=(B,H,D)=>new It(B,32,24,Math.PI/2-H/2,H,Math.PI/2-D/2,D);if(n.head==="cube"){M=.36,C=.36,R=.72,l(new Tt(.72,.72,.72,5,.2),s,y,0,w+M,0);let B=new te(new Ht(.58,.39),E);B.position.set(0,w+M+.02,.363),y.add(B)}else if(n.head==="sphere"){M=.4,C=.4,R=.8,l(new It(.4,36,28),s,y,0,w+M,0);let B=new te(U(.404,1.5,1),E);B.position.set(0,w+M,0),y.add(B)}else{M=.375,C=.5,R=.75;let B=l(new It(.5,36,28),s,y,0,w+M,0);B.scale.y=.75;let H=new te(U(.505,1.2,1),E);H.position.set(0,w+M,0),H.scale.y=.75,y.add(H)}for(let B of[-1,1]){let H=l(new it(.115,.115,.09,20),r,y,B*(C+.01),w+M,0);H.rotation.z=Math.PI/2;let D=l(new Gt(.115,.016,8,24),o,y,B*(C+.055),w+M,0);D.rotation.y=Math.PI/2}let L=new _t;L.position.set(.1,w+R-.03,0),y.add(L),l(new it(.014,.014,.2,8),o,L,0,.1,0),l(new It(.06,16,12),c,L,0,.23,0);let k=h+b+w+R+.35;return{root:e,model:t,head:y,ant:L,parts:u,wheelR:d,ledMat:c,face:x,height:k}}var Sm={x0:-32,x1:32,z0:-22.5,z1:26,h:12};function Em(n){let e=[],t=[],i=[],s=[],r={colliders:e,spinners:t,spots:i,bounds:Sm,ramps:[],risers:[]},a=(Rt.style||"real")==="real",o=[];r.matList=o;let c=v=>(o.push({m:v,c:v.color.clone()}),v),l=(v,_={})=>c(new _n({color:v,roughness:.45,metalness:.05,..._})),u=[];r.glowList=u;let h=(v,_=.8,T={})=>{let N=new _n({color:v,emissive:v,emissiveIntensity:_,roughness:.4,...T});return _>=.9&&u.push({m:N,base:_}),N},d=(v="#b9c4dc")=>c(new _n({color:v,roughness:.28,metalness:.8})),f=(v,_,T,N,I=0)=>(v.position.set(_,T,N),v.rotation.y=I,v),p=(v,_,T,N,I=!0)=>(v.position.set(_,T,N),v.castShadow=I,v.receiveShadow=!0,n.add(v),v),b=(v,_,T)=>{n.add(v),t.push({o:v,axis:_,s:T})},m=(v,_,T,N,I={})=>e.push({minX:v,maxX:_,minZ:T,maxZ:N,...I}),g=(v,_,T,N,I,F="info",Z,$)=>i.push({x:v,z:_,r:T,title:N,text:I,type:F,hint:Z,kid:$});function y(v,_,T,N=2){let I=document.createElement("canvas");I.width=I.height=128;let F=I.getContext("2d");F.fillStyle=v,F.fillRect(0,0,128,128),F.fillStyle="rgba(0,0,0,.04)",F.fillRect(64,0,64,64),F.fillRect(0,64,64,64),F.strokeStyle="rgba(255,255,255,.7)",F.lineWidth=4,F.strokeRect(2,2,124,124);let Z=new Kt(I);return Z.wrapS=Z.wrapT=ks,Z.repeat.set(_/N,T/N),Z.colorSpace=Et,Z.anisotropy=4,Z}function w(v,_,T,N,I,F=0){let Z=new te(new Ht(T,N),new _n({map:y(I,T,N),roughness:.55}));return Z.rotation.x=-Math.PI/2,Z.position.set(v,F,_),Z.receiveShadow=!0,n.add(Z),Z}function M(v,_,T,N,I,F=!1,Z=.55){let $=new te(F?new Cr(T,48):new Ht(T,N),new Xt({color:I,transparent:!0,opacity:Z,depthWrite:!1}));return $.rotation.x=-Math.PI/2,$.position.set(v,.012,_),n.add($),$}function C(v,_,T,N,I,F,Z,$=!0,me={}){let Ae=new te(new Tt(N,I,F,3,a?Math.min(.05,Math.min(N,I,F)*.1):Math.min(N,I,F)*.18),l(Z));return p(Ae,v,_,T),$&&m(v-N/2,v+N/2,T-F/2,T+F/2,me),Ae}function R(v,_,T,N,I,F,Z=!0,$){let me=p(new te(new it(N,N,I,28),$||l(F)),v,_,T);return Z&&m(v-N*.85,v+N*.85,T-N*.85,T+N*.85),me}function x(v,_,T,N,I,F){v.beginPath(),v.moveTo(_+F,T),v.arcTo(_+N,T,_+N,T+I,F),v.arcTo(_+N,T+I,_,T+I,F),v.arcTo(_,T+I,_,T,F),v.arcTo(_,T,_+N,T,F),v.closePath()}function E(v,_,T,N,I=3,F=.9,Z={}){let me=Math.round(I*160),Ae=Math.round(F*160),Ke=document.createElement("canvas");Ke.width=me,Ke.height=Ae;let tt=Ke.getContext("2d");tt.fillStyle=Z.bg||"#fffdf8",x(tt,5,5,me-10,Ae-10,28),tt.fill(),tt.lineWidth=8,tt.strokeStyle=Z.border||"#ff8fa3",tt.stroke(),tt.fillStyle="#2d3a8c",tt.textAlign="center",tt.textBaseline="middle";let lt=v.split(`
`),Mt=Math.min(Z.fs||52,(Ae-24)/(lt.length*1.2));tt.font=`bold ${Mt}px "Trebuchet MS", sans-serif`,lt.forEach((Zn,ha)=>tt.fillText(Zn,me/2,Ae/2+(ha-(lt.length-1)/2)*Mt*1.2));let dn=new Kt(Ke);dn.colorSpace=Et,dn.anisotropy=4;let Mi=new qi(new Ii({map:dn,transparent:!0,fog:!1}));return Mi.scale.set(I,F,1),Mi.position.set(_,T,N),n.add(Mi),Mi}function U(v,_,T,N,I=3.2,F=3.4){p(new te(new it(.07,.07,F,10),d("#8892ad")),_,F/2,T),m(_-.1,_+.1,T-.1,T+.1),E(v,_,F+.7,T,I*.62,.85*.62,{border:N})}function L(v){let _=document.createElement("canvas");_.width=512,_.height=256;let T=_.getContext("2d");T.fillStyle="#16203a",T.fillRect(0,0,512,256),T.font="bold 30px Consolas, monospace",T.fillStyle="#8dffb8",v.forEach((I,F)=>T.fillText(I,24,50+F*40));let N=new Kt(_);return N.colorSpace=Et,N}function k(v,_,T,N=10,I=!1){let F=new _t,Z=I?d(T):l(T),$=d("#e8eefc"),me=h("#4aa8ff",1),Ae=new te(new Gt(v*.84,v*.13,10,44),Z);Ae.scale.z=Math.max(.4,_/(v*.26)),Ae.castShadow=!0,F.add(Ae);for(let lt=0;lt<N;lt++){let Mt=lt/N*Math.PI*2,dn=new te(new nt(v*.26,v*.3,_),Z);dn.position.set(Math.cos(Mt)*v*1.02,Math.sin(Mt)*v*1.02,0),dn.rotation.z=Mt,dn.castShadow=!0,F.add(dn)}for(let lt=0;lt<5;lt++){let Mt=lt/5*Math.PI*2+.3,dn=new te(new nt(v*.78,v*.11,_*.55),$);dn.position.set(Math.cos(Mt)*v*.42,Math.sin(Mt)*v*.42,0),dn.rotation.z=Mt,F.add(dn)}for(let lt of[-1,1]){let Mt=new te(new Gt(v*.55,v*.025,6,40),me);Mt.position.z=lt*_*.36,F.add(Mt)}let Ke=new te(new it(v*.2,v*.2,_*1.2,20),$);Ke.rotation.x=Math.PI/2,F.add(Ke);let tt=new te(new It(v*.09,12,10),me);return tt.position.z=_*.62,F.add(tt),F}function B(v,_,T,N,I,F,Z){let $=new _t,me=k(N,.25,I,F,!0);return me.rotation.x=Math.PI/2,$.add(me),$.position.set(v,_,T),b($,"y",Z),$}function H(v,_,T,N,I,F,Z,$){let me=k(I,.35,F,Z,!0),Ae=new _t;return Ae.add(me),Ae.position.set(v,_,T),Ae.rotation.y=N,n.add(Ae),t.push({o:me,axis:"z",s:$}),Ae}function D(v,_){p(new te(new it(.35,.28,.5,16),l("#ff9f7a")),v,.25,_);let T=p(new te(new It(.5,16,12),l("#5fd08a")),v,.85,_);T.scale.y=1.1,m(v-.4,v+.4,_-.4,_+.4)}let{x0:q,x1:j,z0:Y,z1:ue,h:ee}=Sm,ce=(q+j)/2,fe=(Y+ue)/2,Le=j-q,He=ue-Y;n.background=new Ze("#bcd2f0");{let v=w(ce,fe,Le,He,"#f4f7ff");v.material.roughness=.35,v.material.metalness=.05,v.material.envMapIntensity=1.2}M(0,0,8.5,0,"#4f86ff",!0,.55),M(15,-1,14,14,"#8fb8ff",!1,.35),M(1,-16,20,11,"#9db3ff",!1,.35),M(-14,3,14,12,"#b3c6ff",!1,.35),M(-20,-16,14,11,"#c4b4ff",!1,.35),M(0,20,60,8,"#c8d6ff",!1,.3);function ae(v,_){let T=document.createElement("canvas");T.width=256,T.height=256;let N=T.getContext("2d");N.fillStyle=v,N.fillRect(0,0,256,256),N.strokeStyle="rgba(40,60,120,.22)",N.lineWidth=3,N.strokeRect(3,3,250,250),N.fillStyle="rgba(255,255,255,.35)",N.fillRect(14,14,228,90),N.fillStyle="rgba(40,60,120,.08)",N.fillRect(14,120,228,120),N.fillStyle="rgba(40,60,120,.3)";for(let[F,Z]of[[10,10],[246,10],[10,246],[246,246]])N.beginPath(),N.arc(F,Z,4,0,7),N.fill();let I=new Kt(T);return I.wrapS=I.wrapT=ks,I.repeat.set(_,ee/4),I.colorSpace=Et,I}function Te(v,_,T,N,I,F){let Z=new te(new Ht(T,ee),new _n({map:ae(I,F),roughness:.7}));Z.position.set(v,ee/2,_),Z.rotation.y=N,Z.receiveShadow=!0,n.add(Z);let $=Math.sin(N)*.06,me=Math.cos(N)*.06,Ae=Math.abs(Math.sin(N))>.5?[0,1]:[1,0],Ke=p(new te(new nt(Ae[0]?T:.3,.9,Ae[1]?T:.3),l("#3f66c8")),v+$*3,.45,_+me*3,!1),tt=p(new te(new nt(Ae[0]?T:.12,.18,Ae[1]?T:.12),h("#4aa8ff",1.1)),v+$*2,3.4,_+me*2,!1);return Z}Te(ce,Y,Le,0,"#f1f5ff",Le/4),Te(ce,ue,Le,Math.PI,"#eef2ff",Le/4),Te(q,fe,He,Math.PI/2,"#f0f4ff",He/4),Te(j,fe,He,-Math.PI/2,"#f3f1ff",He/4),m(q-2,j+2,Y-2,Y,{}),m(q-2,j+2,ue,ue+2,{}),m(q-2,q,Y-2,ue+2,{}),m(j,j+2,Y-2,ue+2,{});let Ue=new te(new Ht(Le,He),l("#cfd9ee",{roughness:.9}));Ue.rotation.x=Math.PI/2,Ue.position.set(ce,ee,fe),n.add(Ue);for(let v=q+8;v<j;v+=16)p(new te(new nt(.5,.6,He),d("#7d8bb0")),v,ee-.3,fe,!1);for(let v=Y+8;v<ue;v+=12)p(new te(new nt(Le,.4,.5),d("#7d8bb0")),ce,ee-.9,v,!1);for(let v=q+8;v<j;v+=16)for(let _=Y+6;_<ue;_+=12)p(new te(new nt(5,.1,2),h("#ffffff",1.4)),v,ee-.06,_,!1);let Ye=["#5ee9ff","#ff9fd0","#ffe36e","#9fffc9"];function Ie(v,_,T,N,I){let F=new _t;F.add(new te(new Cr(.9,28),h(I,.6)));let Z=new te(new Gt(.95,.12,10,28),d());F.add(Z),F.position.set(v,_,T),F.rotation.y=N,n.add(F)}function Ge(v,_,T,N,I,F,Z,$){let me=new z(v,_,T),Ae=new z(N,I,F),Ke=Ae.clone().sub(me),tt=new te(new it(Z,Z,Ke.length(),14),d($));tt.position.copy(me).add(Ae).multiplyScalar(.5),tt.quaternion.setFromUnitVectors(new z(0,1,0),Ke.normalize()),n.add(tt)}let Lt=(()=>{let v=document.createElement("canvas");v.width=256,v.height=320;let _=v.getContext("2d"),T=_.createLinearGradient(0,0,0,320);T.addColorStop(0,"#2c58c8"),T.addColorStop(.6,"#79b7ff"),T.addColorStop(1,"#d9ecff"),_.fillStyle=T,_.fillRect(0,0,256,320),_.fillStyle="rgba(255,255,255,.8)";for(let F=0;F<26;F++)_.beginPath(),_.arc(Math.random()*256,Math.random()*150,Math.random()*1.6+.4,0,7),_.fill();let N=_.createRadialGradient(170,120,10,175,130,80);N.addColorStop(0,"#f1f7ff"),N.addColorStop(1,"#8fb2f0"),_.fillStyle=N,_.beginPath(),_.arc(175,130,70,0,7),_.fill(),_.fillStyle="rgba(255,255,255,.9)";for(let[F,Z,$]of[[60,250,38],[110,262,46],[30,270,30],[200,268,40]])_.beginPath(),_.arc(F,Z,$,0,7),_.fill();let I=new Kt(v);return I.colorSpace=Et,I})();function Xe(v,_,T){let N=new _t,I=new ms;I.moveTo(-1.5,0),I.lineTo(1.5,0),I.lineTo(1.5,3.2),I.absarc(0,3.2,1.5,0,Math.PI,!1),I.lineTo(-1.5,0);let F=new ja(I),Z=F.attributes.uv,$=F.attributes.position;for(let Ke=0;Ke<Z.count;Ke++)Z.setXY(Ke,($.getX(Ke)+1.5)/3,$.getY(Ke)/4.7);N.add(new te(F,new Xt({map:Lt,fog:!1})));let me=new te(new Dr(I,{depth:.15,bevelEnabled:!1}),d("#dfe6f7"));me.scale.set(1.08,1.03,1),me.position.z=-.17,N.add(me);let Ae=new te(new Gt(1.5,.05,8,30,Math.PI),h("#4aa8ff",1));Ae.position.set(0,3.2,.05),N.add(Ae),N.position.set(v,1.6,_),N.rotation.y=T,n.add(N)}for(let v of[-24,-8,8,24])Xe(v,Y+.12,0),Xe(v,ue-.12,Math.PI);for(let v of[-12,4,18])Xe(q+.12,v,Math.PI/2),Xe(j-.12,v,-Math.PI/2);Ge(q+1,9.5,Y+.5,j-1,9.5,Y+.5,.28,"#ffb36b"),Ge(q+1,10.2,Y+.5,j-1,10.2,Y+.5,.18,"#7ad7ff"),Ge(q+1,9.5,ue-.5,j-1,9.5,ue-.5,.28,"#ff9fc0"),Ge(q+.5,9.8,Y+1,q+.5,9.8,ue-1,.25,"#9fe8b0"),Ge(j-.5,9.8,Y+1,j-.5,9.8,ue-1,.25,"#c9b6ff"),H(-20,6.2,Y+.3,0,3.4,"#c9a05a",14,.25),H(-13.3,6.9,Y+.3,0,2.3,"#d8b46c",10,-.37),H(-8.2,5.6,Y+.3,0,1.6,"#5b86e8",8,.53),H(14,6,Y+.3,0,3.6,"#e9edf8",16,-.22),H(21.5,7.2,Y+.3,0,2.4,"#b98d4a",10,.35),H(26.8,5.4,Y+.3,0,1.6,"#c9a05a",8,-.52),H(q+.3,6,-8,Math.PI/2,4.2,"#d8b46c",18,.2),H(q+.3,7,1.2,Math.PI/2,2.6,"#5b86e8",12,-.33),H(q+.3,5.2,8,Math.PI/2,1.9,"#e9edf8",9,.45),H(j-.3,6,-10,-Math.PI/2,3.2,"#b98d4a",14,-.25),H(j-.3,6.8,-3.3,-Math.PI/2,2.2,"#c9a05a",10,.36),H(j-.3,5.8,3,-Math.PI/2,4,"#d8b46c",18,-.2),H(-18,6.5,ue-.3,Math.PI,3.5,"#5b86e8",14,.24),H(-11,7.2,ue-.3,Math.PI,2.2,"#e9edf8",9,-.38),H(16,6.4,ue-.3,Math.PI,3.8,"#b98d4a",15,-.22),H(23.5,7.1,ue-.3,Math.PI,2.5,"#c9a05a",10,.34);let se={minX:-27,maxX:-13,minZ:-21.5,maxZ:-10.5,h:4.2},Fe={minX:-13,maxX:-2.5,minZ:-16,maxZ:-13.4};r.deck=se;let de=l("#dfe6ff");p(new te(new nt(se.maxX-se.minX,.3,se.maxZ-se.minZ),de),(se.minX+se.maxX)/2,se.h-.15,(se.minZ+se.maxZ)/2),p(new te(new nt(se.maxX-se.minX+.1,.12,.3),h("#ffd23f",.7)),(se.minX+se.maxX)/2,se.h-.35,se.maxZ),Me();function Me(){let v=w((se.minX+se.maxX)/2,(se.minZ+se.maxZ)/2,se.maxX-se.minX-.4,se.maxZ-se.minZ-.4,"#d6c4ff",se.h+.01);v.receiveShadow=!0}for(let[v,_]of[[se.minX+.4,se.maxZ-.4],[se.maxX-.4,se.maxZ-.4],[se.maxX-.4,se.minZ+.4],[-20,se.maxZ-.4]])p(new te(new it(.35,.35,se.h,16),d("#aab6d4")),v,se.h/2,_),m(v-.3,v+.3,_-.3,_+.3);{let v=Fe.maxX-Fe.minX,_=Fe.maxZ-Fe.minZ,T=Math.atan2(se.h,v),N=new te(new nt(Math.hypot(v,se.h),.2,_),l("#ffe9a8"));p(N,(Fe.minX+Fe.maxX)/2,se.h/2-.1,(Fe.minZ+Fe.maxZ)/2),N.rotation.z=-T;for(let I=0;I<10;I++){let F=new te(new nt(.14,.03,_-.3),h("#ffb347",.7)),Z=Fe.maxX-.8-I*1;F.position.set(Z,(Fe.maxX-Z)/v*se.h+.02,(Fe.minZ+Fe.maxZ)/2),F.rotation.z=-T,n.add(F)}r.ramps.push({...Fe,axis:"x",rev:!0,h0:0,h1:se.h}),r.ramps.push({...se,flat:!0,needY:se.h-1.4});for(let I of[Fe.minZ-.1,Fe.maxZ+.1]){let F=new te(new nt(Math.hypot(v,se.h),.1,.1),h("#ff8fa3",.5));p(F,(Fe.minX+Fe.maxX)/2,se.h/2+.9,I,!1),F.rotation.z=-T,m(Fe.minX,Fe.maxX,I-.08,I+.08)}m(Fe.minX+.1,Fe.minX+.4,Fe.minZ,Fe.maxZ,{lo:!0})}let ve=(v,_,T,N,I=!0)=>{let F=Math.max(Math.abs(T-v),.12),Z=Math.max(Math.abs(N-_),.12);p(new te(new nt(F,.1,Z),h("#5ee9ff",.6)),(v+T)/2,se.h+1,(_+N)/2,!1),p(new te(new nt(F,.9,Z>.2?.06:Z),l("#ffffff",{transparent:!0,opacity:.25})),(v+T)/2,se.h+.5,(_+N)/2,!1),m(Math.min(v,T)-.06,Math.max(v,T)+.06,Math.min(_,N)-.06,Math.max(_,N)+.06,{up:!0})};ve(se.minX,se.maxZ,se.maxX,se.maxZ),ve(se.maxX,se.minZ,se.maxX,Fe.minZ-.1),ve(se.maxX,Fe.maxZ+.1,se.maxX,se.maxZ),C(-20.5,1.2,-16,5,2.4,3.2,"#9fb0e8",!0,{lo:!0}),p(new te(new it(.4,.4,.5,18),h("#ff8fa3",.6)),-20.5,2.65,-16),C(-20,se.h+.5,-20.6,6,1,1.2,"#ffe9a8",!0,{up:!0});{let v=new te(new Ht(5.6,1.8),new Xt({map:L(["== LABO : ETAGE ==","robots : 1   pieces : ?","tout va bien :)"])}));v.position.set(-20,se.h+2.2,-21.35),n.add(v)}C(-25,se.h+.35,-13,1.2,.7,1.2,"#ff9fd0",!0,{up:!0}),g(-19.5,-15.5,3,"\u{1F3E2} L'\xE9tage","Tu as pris la rampe ! D'ici on voit tout le labo. Des pi\xE8ces rares se cachent parfois en hauteur\u2026","info",void 0,"Tu es \xE0 l'\xE9tage ! On voit tout le labo d'ici \u{1F440}"),U("\xC9tage \u2197",-9,-11.5,"#b69cff");let ge={z0:13,z1:15},we=[[-13.5,-10.5],[13.5,16.5]];{let v=new te(new Ht(Le-.5,ge.z1-ge.z0),h("#4cc9ff",.55,{transparent:!0,opacity:.85}));v.rotation.x=-Math.PI/2,v.position.set(ce,.03,(ge.z0+ge.z1)/2),n.add(v),r.water=v;for(let T of[ge.z0-.12,ge.z1+.12])p(new te(new nt(Le-.5,.35,.24),l("#ffffff")),ce,.17,T,!1);let _=q;for(let[T,N]of we)m(_,T,ge.z0,ge.z1),_=N;m(_,j,ge.z0,ge.z1);for(let[T,N]of we){let I=(T+N)/2,F=N-T;p(new te(new nt(F,.2,ge.z1-ge.z0+.4),l("#fff0c2")),I,.42,(ge.z0+ge.z1)/2);for(let[Z,$,me]of[[ge.z0-1.8,ge.z0,1],[ge.z1,ge.z1+1.8,0]]){let Ae=$-Z,Ke=Math.atan2(.5,Ae)*(me?1:-1),tt=p(new te(new nt(F,.15,Math.hypot(Ae,.5)),l("#ffe5a0")),I,.25,(Z+$)/2);tt.rotation.x=me?-Math.atan2(.5,Ae):Math.atan2(.5,Ae),r.ramps.push({minX:T,maxX:N,minZ:Z,maxZ:$,axis:"z",h0:me?0:.5,h1:me?.5:0})}r.ramps.push({minX:T,maxX:N,minZ:ge.z0,maxZ:ge.z1,axis:"z",h0:.5,h1:.5});for(let Z of[T+.08,N-.08]){p(new te(new nt(.1,.1,ge.z1-ge.z0+3.6),h("#ff8fa3",.6)),Z,1.1,(ge.z0+ge.z1)/2,!1);for(let $ of[ge.z0-1.7,ge.z0+.3,ge.z1-.3,ge.z1+1.7])p(new te(new it(.05,.05,1.1,8),d()),Z,.6,$,!1);m(Z-.08,Z+.08,ge.z0-1.8,ge.z1+1.8)}}}U("Pont \u2192",-8.5,11,"#4cc9ff",2.4),U("\u2190 Pont",11,11,"#4cc9ff",2.4),g(-12,12,2.6,"\u{1F309} Le pont","Un pont en pente douce : pas d'escalier ici, seulement des rampes ! De l'autre c\xF4t\xE9 du canal, au sud, il y a des pi\xE8ces rares \xE0 trouver.","info",void 0,"Un pont pour traverser le canal. Il y a des tr\xE9sors de l'autre c\xF4t\xE9 !");let st=p(new te(new it(1.7,1.7,.1,40),h("#9fe8ff",.4,{roughness:.3})),0,.05,0,!1);r.padRing=new te(new Gt(1.7,.06,8,48),h("#ffffff",.7)),r.padRing.rotation.x=Math.PI/2,r.padRing.position.y=.12,n.add(r.padRing),g(0,0,1.9,"\u{1F6E0}\uFE0F Plateforme d'atelier","Ton robot se recharge ici \u26A1. Tu peux aussi changer son apparence (ext\xE9rieur) et son caract\xE8re.","pad","Modifier l'ext\xE9rieur","Ton robot se recharge ici \u26A1 Tu peux changer ses couleurs et son caract\xE8re !"),C(-4.8,.5,-5.6,3.2,1,1.2,"#c99b6d"),C(-5.4,1.15,-5.6,.5,.3,.5,"#ff8fa3",!1),C(-4.6,1.12,-5.6,.4,.24,.6,"#6ec6ff",!1),C(-3.9,1.1,-5.7,.3,.2,.3,"#ffc15e",!1),r.benchGlow=new te(new Gt(1,.045,8,36),h("#ffc15e",.8)),r.benchGlow.rotation.x=Math.PI/2,r.benchGlow.position.set(-4.8,.06,-3.9),n.add(r.benchGlow),g(-4.8,-3.9,1.9,"\u{1F529} L'\xE9tabli","C'est ici qu'on ouvre le robot ! Batterie, moteurs, convertisseur, cerveau, c\xE2bles : chaque pi\xE8ce a son r\xF4le. Et c'est l\xE0 que tu passes tes brevets (mini-jeux de c\xE2bles, de branchement et de soudure).","bench","Ouvrir l'int\xE9rieur du robot","C'est l'\xE9tabli ! Regarde ce qu'il y a dans le ventre du robot. Les pi\xE8ces s'arrangent toutes seules \u{1F527}"),C(4.8,.8,-5.9,3.2,1.6,.7,"#e3d3f5");for(let v=0;v<3;v++){let _=p(new te(new it(.22,.22,.14,16),l("#3a3f5c")),3.9+v*.4,1.76,-5.8);_.rotation.z=Math.PI/2}C(5.4,1.75,-5.7,.4,.3,.3,"#ffd166",!1),g(4.8,-4.7,1.8,"\u{1F4E6} L'\xE9tag\xE8re \xE0 pi\xE8ces","Roues, rails, jambes, batteries\u2026 Chaque pi\xE8ce a un poids \u2696\uFE0F et une consommation \u26A1. Le robot ne marche que si toutes les pi\xE8ces s'entendent bien ! Les pi\xE8ces rares, il faut les trouver dans le labo.","info",void 0,"L'\xE9tag\xE8re des pi\xE8ces. Cherche les caisses qui brillent dans tout le labo !"),D(-7.5,-1.5),D(7.5,-1.5),D(-8,7.5),D(8,7.5),U("Atelier de montage",-3.4,6.4,"#ff8fa3",3.2,3.6);let Be=[];function at(v,_,T=0){C(v,.35,_,1.8,.7,1.2,"#7ad7ff");let N=p(new te(new it(.16,.2,1.7,16),l("#ffffff")),v,1.55,_-.2),I=p(new te(new Ka(.28),h("#ffe36e",1)),v,2.7,_-.2,!1);Be.push(I);let F=p(new te(new Gt(1.15,.05,8,40),h("#ffe36e",.8)),v,.07,_+1.4,!1);F.rotation.x=Math.PI/2,Be.push(F),Ge(v,2.2,_-.2,v+.2,.9,_+.5,.05,"#2c3358"),g(v,_+1.4,1.6,"\u{1F50C} Station de recharge","Reste ici pour te recharger en quelques secondes \u26A1 (bien plus vite que sur la plateforme).","charge",void 0,"Reste ici : le robot se recharge tr\xE8s vite \u26A1")}at(6.8,3.4),at(-25,-3),at(22,-2.5),at(-3,19),at(-20.5,-17.2),i[i.length-1].lvl=0;function xt(v,_){C(v,.45,_,2.2,.9,1.6,"#b69cff"),p(new te(new it(.75,.75,1.9,28,1,!0),h("#d6c4ff",.5,{transparent:!0,opacity:.35,side:Dn})),v,1.85,_,!1);let T=p(new te(new Pr(.3,.6,4),h("#5ee9ff",1)),v,1.8,_,!1);Be.push(T);let N=new te(new Ht(1.7,.8),new Xt({map:L(["MISE A JOUR","v1.0 -> v1.1","  installer ?"])}));N.position.set(v,1,_+.81),n.add(N),g(v,_+1.7,1.7,"\u2B06\uFE0F Station de mise \xE0 jour","Ton robot installe une am\xE9lioration, comme un t\xE9l\xE9phone qui se met \xE0 jour ! Il apprend aussi un petit fait sur les robots.","update","Lancer la mise \xE0 jour","La machine de mise \xE0 jour : le robot devient un peu plus malin \u2728")}xt(-6.5,4.5),xt(20,20.5),s.push((v,_)=>{Be.forEach((T,N)=>{T.rotation.y+=v*1.5,T.scale.setScalar(1+Math.sin(_*3+N)*.08)})}),U("Zone des capteurs \u2192",9,-8.8,"#6ec6ff",4.2);let W=(v,_)=>()=>(Ce.modules.includes(v)?"\u2705 Install\xE9 sur ton robot.":"\u{1F512} Pas encore install\xE9 : va \xE0 l'\xE9tabli, onglet Int\xE9rieur.")+" "+_,$t=[{x:10.5,key:"dist",title:"\u{1F4CF} Capteur de distance",text:W("dist","Il envoie un signal et mesure le temps de retour, comme une chauve-souris. En Python : distance()."),make(){let v=new _t;v.add(new te(new Tt(.6,.3,.25,3,.05),l("#3a8dde")));for(let _ of[-1,1]){let T=new te(new it(.11,.11,.12,16),l("#fff"));T.rotation.x=Math.PI/2,T.position.set(_*.18,0,.14),v.add(T)}return v}},{x:13,key:"touch",title:"\u{1F91A} Capteur de toucher",text:W("touch","Un bouton qui s'enfonce quand le robot se cogne. En Python : touche()."),make(){let v=new _t;v.add(new te(new it(.28,.28,.14,20),l("#ccd2ea")));let _=new te(new it(.2,.2,.18,20),l("#ff6b6b"));return _.position.y=.12,v.add(_),v}},{x:15.5,key:"speaker",title:"\u{1F50A} Haut-parleur + \xE9cran",text:W("speaker",'Il fait parler le robot. En Python : dire("Salut").'),make(){let v=new _t;v.add(new te(new Tt(.5,.5,.22,3,.05),l("#555b7a")));let _=new te(new it(.17,.17,.06,20),l("#ffd166"));return _.rotation.x=Math.PI/2,_.position.z=.13,v.add(_),v}},{x:18,key:"cam",title:"\u{1F4F7} Cam\xE9ra (bient\xF4t)",text:()=>"Elle capte la lumi\xE8re pour que le robot \xAB voie \xBB les couleurs et les formes. Avec l'IA, il pourra reconna\xEEtre des objets. Pas encore disponible dans cette version.",make(){let v=new _t;v.add(new te(new Tt(.55,.38,.38,3,.06),l("#555b7a")));let _=new te(new it(.14,.17,.2,18),l("#9fd6ff"));return _.rotation.x=Math.PI/2,_.position.z=.28,v.add(_),v}}];for(let v of $t){C(v.x,.4,-5.2,1.4,.8,1,"#ffffff");let _=v.make();_.position.set(v.x,1.3,-5.2),_.traverse(T=>{T.isMesh&&(T.castShadow=!0)}),b(_,"y",.8),g(v.x,-3.8,1.7,v.title,v.text)}for(let[v,_,T]of[[22,-11,"#ffb3c7"],[25.5,-11,"#a8e6ff"],[24,8.5,"#c9f0dd"]])R(v,1.6,_,1.4,3.2,T),p(new te(new Gt(1.42,.1,8,28),d()),v,2.4,_,!1).rotation.x=Math.PI/2,p(new te(new It(1.4,24,12,0,Math.PI*2,0,Math.PI/2),l(T)),v,3.2,_);Ge(22,3,-11,25.5,3,-11,.18,"#ffb36b"),C(12,.45,8.6,10,.5,1.4,"#5d6fb5");let ot=[];for(let v=0;v<7;v++){let _=p(new te(new Tt(.5,.5,.5,3,.1),l(["#ff6fa5","#ffd23f","#3ee6b0","#b69cff"][v%4])),7.5+v*1.4,.95,8.6,!1);ot.push(_)}s.push(v=>{for(let _ of ot)_.position.x+=v*.7,_.position.x>16.8&&(_.position.x=7.2)}),U("Tapis roulant",12,6.3,"#7bdcb5",2.8),U("Programmation \u2191",-3.5,-12,"#7bdcb5",3.6),C(0,.5,-19.8,3.4,1,.9,"#8f9bd1"),C(0,1.85,-20.3,3.2,1.7,.2,"#2c3556",!1);{let v=new te(new Ht(2.9,1.4),new Xt({map:L(["def carre():","    for i in range(4):","        avancer(1)","        tourner_droite()"])}));v.position.set(0,1.85,-20.19),n.add(v)}r.termGlow=new te(new Gt(1.2,.05,8,40),h("#8dffb8",.8)),r.termGlow.rotation.x=Math.PI/2,r.termGlow.position.set(0,.06,-17.9),n.add(r.termGlow),g(0,-17.9,2.2,"\u{1F4BB} Le terminal","Ici on parle au robot en vrai Python ! Un programme est une liste d'ordres suivis un par un. Tu pourras m\xEAme voir, pas \xE0 pas, ce que fait le robot dans sa \xAB t\xEAte \xBB.","terminal","Ouvrir le terminal","L'ordinateur du robot ! Appuie sur des images pour lui dire quoi faire : z\xE9ro \xE9criture !"),C(-4.6,.45,-18.2,2.4,.9,1.1,"#d8c8f5");{let v=new te(new Ht(1,.6),new Xt({map:L(["avancer(1)","attendre(2)","blague()"])}));v.position.set(-4.6,1.35,-18.3),n.add(v),C(-4.6,1.35,-18.4,1.1,.7,.1,"#2c3556",!1)}C(4.6,.45,-18.2,2.4,.9,1.1,"#c9f0dd"),r.evoOrb=p(new te(new It(.42,24,18),h("#9ff5c8",.9,{transparent:!0,opacity:.85})),4.6,1.65,-18.2,!1),r.helix=new _t,r.helix.position.set(4.6,1.65,-18.2);for(let v=0;v<14;v++)for(let _ of[0,Math.PI]){let T=new te(new It(.07,8,8),l(_?"#ff8fa3":"#ffd166"));T.position.set(Math.cos(v*.5+_)*.7,(v-7)*.1,Math.sin(v*.5+_)*.7),r.helix.add(T)}n.add(r.helix),t.push({o:r.helix,axis:"y",s:1.1}),g(4.6,-16.6,2.3,"\u{1F9EC} Station d'\xE9volution","Ici le robot essaie des centaines d'id\xE9es tout seul et garde les meilleures, comme dans la nature ! Tu verras exactement ce qu'il a chang\xE9, et pourquoi.","evolve","Ouvrir la station d'\xE9volution","Ici le robot apprend tout seul \xE0 trouver son chemin. Regarde-le essayer !");for(let v=-9.2;v>-22;v-=1.2){let _=new te(new Ht(.18,.55),new Xt({color:"#ffc15e"}));_.rotation.x=-Math.PI/2,_.position.set(2.6,.015,v),n.add(_)}E("Piste d'essai (\u{1F4CD} replace ton robot)",6.6,1.8,-9.6,3.8,.8,{border:"#ffc15e",fs:34});for(let[v,_]of[[-9.5,-19.5],[-11.8,-19.5],[10.5,-19],[12.8,-19],[15.1,-19]]){C(v,1.3,_,1.7,2.6,1.3,"#cfd8f5");for(let T=0;T<5;T++)p(new te(new nt(1.2,.08,.05),h(["#5ee9ff","#9fffc9","#ffe36e"][T%3],.9)),v,.6+T*.45,_+.68,!1)}R(-14.5,.4,-6,.9,.8,"#8892ad"),B(-14.5,1.1,-6,1.7,"#ffc15e",14,.5),B(-11.1,1.1,-6,1.1,"#7bdcb5",9,-.8),U("Zone d'essais",-9.5,.2,"#ffc15e",3.4);for(let[v,_]of[[-11,2.5],[-13.2,6],[-15.6,2.4],[-18,6]]){let T=p(new te(new Pr(.4,.9,16),l("#ff8a3d")),v,.45,_);p(new te(new nt(.8,.08,.8),l("#ffffff")),v,.04,_,!1),m(v-.35,v+.35,_-.35,_+.35)}g(-14.5,4.2,2.2,"\u{1F9E1} Le slalom","Contourne les plots sans les toucher. Plus ton robot est petit et agile, plus c'est facile !");{let v={minX:-29,maxX:-21,minZ:3,maxZ:11};p(new te(new Tt(8,.25,8,3,.08),l("#ffd166")),-25,.125,7);for(let[T,N,I,F]of[[v.minX,v.maxX,v.minZ-.25,v.minZ+.25],[v.minX,v.maxX,v.maxZ-.25,v.maxZ+.25],[v.minX-.25,v.minX+.25,v.minZ,v.maxZ],[v.maxX-.25,v.maxX+.25,v.minZ,v.maxZ]])m(T,N,I,F,{step:!0,h:.25}),p(new te(new nt(N-T,.28,F-I),l("#33406b")),(T+N)/2,.14,(I+F)/2,!1);r.risers.push({...v,h:.25});let _=p(new te(new it(.05,.05,2,8),l("#ffffff")),-25,1.25,9.5,!1);r.flag=p(new te(new nt(.9,.55,.05),l("#ff8fa3")),-24.55,2,9.5,!1),g(-25,7,3.2,"\u{1F6A7} La bordure","Une bordure de 25 cm entoure le podium. Les roues ne la montent pas, mais les rails et les jambes, si ! Essaie les trois.","info",void 0,"Les roues ne passent pas la bordure, mais les rails oui !"),g(-25,9.5,1.6,"\u{1F3C1} Bravo !","Tu as franchi la bordure : seul un robot \xE0 rails ou \xE0 jambes pouvait venir jusqu'ici."),U("Rails et jambes \u2192",-19,6,"#ffc15e",3.6)}R(-27.5,1.6,-3,.7,3.2,"#e8f4ff",!0,h("#9fe8ff",.5,{transparent:!0,opacity:.8}));for(let v=0;v<3;v++){let _=p(new te(new Gt(.95,.07,8,24),d("#ffd23f")),-27.5,.7+v*.9,-3,!1);_.rotation.x=Math.PI/2,t.push({o:_,axis:"z",s:1+v*.5})}let At=[];function Ee(v,_){C(v,1.5,_,2.4,3,2.4,"#ffb3c7");let T=p(new te(new it(.2,.2,2.4,12),d()),v,2,_+1.25,!1),N=p(new te(new nt(1.3,.35,1.3),l("#5d6fb5")),v,.9,_+1.25,!1);At.push({rod:T,head:N,x:v,ph:v*.3})}Ee(-30,-9),Ee(-30,-14),s.push((v,_)=>{for(let T of At){let N=.9+(Math.sin(_*1.6+T.ph)*.5+.5)*1.1;T.head.position.y=N,T.rod.position.y=N+1.2}});{p(new te(new it(3.4,3.6,.5,48),l("#eef2ff",{roughness:.3})),0,.25,10.5),p(new te(new Gt(3.45,.07,8,64),h("#4aa8ff",1.2)),0,.52,10.5,!1).rotation.x=Math.PI/2;let T=new te(new it(2.3,2.3,ee-1,40,1,!0),new _n({color:"#7fb4ff",transparent:!0,opacity:.22,roughness:.1,side:Dn}));p(T,0,.5+(ee-1)/2,10.5,!1);for(let me of[.6,3.2,7.5,ee-1.4])p(new te(new it(2.55,2.55,.3,40),l("#f4f7ff",{roughness:.25})),0,me,10.5,!1);for(let me of[.8,3.4,7.7,ee-1.2])p(new te(new Gt(2.4,.06,8,56),h("#4aa8ff",1.4)),0,me,10.5,!1).rotation.x=Math.PI/2;let N=document.createElement("canvas");N.width=N.height=256;let I=N.getContext("2d");I.strokeStyle="#8fd0ff",I.shadowColor="#4aa8ff",I.shadowBlur=14,I.lineWidth=7,I.lineCap="round",x(I,62,40,132,90,34),I.stroke(),I.beginPath(),I.arc(102,86,9,0,7),I.arc(154,86,9,0,7),I.stroke(),I.beginPath(),I.moveTo(128,40),I.lineTo(128,18),I.stroke(),I.beginPath(),I.arc(128,14,6,0,7),I.stroke(),x(I,84,140,88,66,24),I.stroke(),I.beginPath(),I.moveTo(84,165),I.lineTo(56,190),I.moveTo(172,165),I.lineTo(200,190),I.stroke();let F=new Kt(N);F.colorSpace=Et;let Z=new qi(new Ii({map:F,transparent:!0,fog:!1,depthWrite:!1}));Z.scale.set(3.6,3.6,1),Z.position.set(0,2.6,10.5),n.add(Z);let $=Z.clone();$.scale.set(5,5,1),$.position.y=6.2,n.add($),s.push((me,Ae)=>{Z.position.y=2.6+Math.sin(Ae*1.4)*.15,$.position.y=6.2+Math.sin(Ae*1.1+1)*.2}),m(0-3.4,0+3.4,10.5-3.4,10.5+3.4,{tall:!0});for(let me=0;me<6;me++){let Ae=me/6*Math.PI*2,Ke=k(1.5,.3,me%2?"#d8b46c":"#c9a05a",12,!0),tt=new _t;tt.add(Ke),tt.position.set(0+Math.cos(Ae)*4.2,ee-.5,10.5+Math.sin(Ae)*4.2),tt.rotation.x=Math.PI/2,n.add(tt),t.push({o:Ke,axis:"z",s:(me%2?-1:1)*.3})}p(new te(new Gt(4.2,.18,8,64),h("#fff2c8",1)),0,ee-1.2,10.5,!1).rotation.x=Math.PI/2,g(0,10.5-4.4,2.8,"\u{1F9EA} La grande tour","Au centre du labo, la tour montre un hologramme de robot. Plus tu am\xE9liores le tien, plus il ressemble \xE0 celui-ci !","info",void 0,"La grande tour du labo, avec un robot en hologramme \u2728")}for(let[v,_]of[[-16,2],[16,2],[-8,-8],[8,-8],[-22,14],[22,14],[0,22],[26,-8]]){p(new te(new it(.02,.02,2.2,6),d()),v,ee-1.1,_,!1),p(new te(new It(.4,14,10),l("#ffffff")),v,ee-2.3,_,!1);let T=p(new te(new It(.55,14,10),l("#5fd08a")),v,ee-2.7,_,!1);T.scale.y=1.2}U("Grande all\xE9e sud",0,17.2,"#ff8fa3",3.6);function Nt(v,_,T){C(v,.5,_,2,1,2,"#8892ad");let N=new _t;N.position.set(v,1,_),n.add(N);let I=new te(new Tt(.5,3,.5,3,.15),l(T));I.position.set(0,1.5,0),I.castShadow=!0,N.add(I);let F=new _t;F.position.y=3,N.add(F);let Z=new te(new Tt(.4,2.4,.4,3,.12),l("#ffffff"));Z.position.set(0,1,0),F.add(Z);let $=new te(new It(.3,16,12),h("#ffe36e",.8));$.position.set(0,2.3,0),F.add($),s.push((me,Ae)=>{N.rotation.y=Math.sin(Ae*.5+v)*1.2,F.rotation.z=.7+Math.sin(Ae*.9+v)*.4})}Nt(18,-15.5,"#ff8fa3"),Nt(-3,12,"#7cc8ff"),Nt(-23,22,"#ffc15e"),C(7,1,7.2,2.4,2,2.2,"#c9b6ff"),B(7,2.4,7.2,1.2,"#ff8fa3",10,.6),C(28,1,12,2.4,2,2.4,"#ffd23f"),B(28,2.4,12,1.2,"#7cc8ff",10,-.6),C(-21,1,11.5,2.2,2,2.2,"#9fe8b0"),B(-21,2.4,11.5,1.1,"#ff9f43",9,.7);for(let[v,_,T,N,I]of[[26,21,2.2,3,"#ffb3c7"],[29,21,2,2,"#a8e6ff"],[8,22,2.4,2,"#fff0c2"],[-26,23,2.6,2,"#d6c4ff"],[-8,23,2,2.4,"#c9f0dd"],[-30,-15,1.6,4,"#a8e6ff"],[29.5,-19,1.8,2.4,"#ffd166"]])C(v,1,_,T,2,N,I);for(let[v,_]of[[-8,9.5],[-6.7,9.5],[16.5,5.2],[26.5,-3.5],[-15,18.5],[3.5,8.8]])C(v,.5,_,1.2,1,1.2,"#e9c892");C(-7.35,1.5,9.5,1.2,1,1.2,"#f1d9a6",!1);function qe(v,_,T){for(let I of[-1,1])p(new te(new it(.3,.3,4,12),d(T)),v+I*1.7,2,_),m(v+I*1.7-.3,v+I*1.7+.3,_-.3,_+.3);let N=p(new te(new Gt(1.7,.28,12,24,Math.PI),d(T)),v,4,_);N.rotation.z=0}qe(-18,16.6,"#ffb36b"),qe(10,22.5,"#7ad7ff");for(let[v,_]of[[-30,20],[30,24],[30,-8],[-30,12],[-30,-20.5],[0,24.5],[-11,-21],[14,-21.5]])D(v,_);r.props=[];function Ve(v,_,T,N){let I=T==="ball"?.42:.38,F=new te(T==="ball"?new It(I,24,18):new Tt(I*2,I*2,I*2,3,a?.04:.14),l(N,{roughness:.3}));p(F,v,I,_),r.props.push({m:F,x:v,z:_,vx:0,vz:0,r:I,kind:T})}Ve(2.5,3,"ball","#ff6fa5"),Ve(-3,3.5,"cube","#ffd23f"),Ve(4.2,1,"cube","#3ee6b0"),Ve(12,2.5,"ball","#b69cff"),Ve(-9,-9,"ball","#4cc9ff"),Ve(-4,-11,"cube","#ff9f43"),Ve(7.5,-10,"ball","#ffd23f"),Ve(20,6,"cube","#ff6fa5"),Ve(-12,10,"ball","#3ee6b0"),Ve(9,20,"ball","#b69cff"),Ve(-20,19,"cube","#4cc9ff"),Ve(26,-7,"ball","#ff9f43"),r.updateProps=(v,_)=>{for(let T of r.props){let N=T.x-_.x,I=T.z-_.z,F=Math.hypot(N,I),Z=.5+T.r;if(F<Z&&F>1e-4&&Math.abs(_.y||0)<1.5){let me=Z-F;T.x+=N/F*me,T.z+=I/F*me,T.vx+=N/F*(Math.abs(_.speed)*.6+.8),T.vz+=I/F*(Math.abs(_.speed)*.6+.8)}T.x+=T.vx*v,T.z+=T.vz*v;let $=Math.pow(.05,v);T.vx*=$,T.vz*=$;for(let me of e){if(me.step||me.up)continue;let Ae=Math.max(me.minX,Math.min(T.x,me.maxX)),Ke=Math.max(me.minZ,Math.min(T.z,me.maxZ)),tt=T.x-Ae,lt=T.z-Ke,Mt=Math.hypot(tt,lt);Mt<T.r&&Mt>1e-6&&(T.x+=tt/Mt*(T.r-Mt),T.z+=lt/Mt*(T.r-Mt),T.vx*=-.3,T.vz*=-.3)}T.m.position.set(T.x,T.r,T.z),T.kind==="ball"?(T.m.rotation.x+=T.vz*v/T.r,T.m.rotation.z-=T.vx*v/T.r):T.m.rotation.y+=(T.vx-T.vz)*v*.3}},r.stars=[],[[0,5.5],[-8,1],[4.3,6.5],[11,-9],[19,2],[24,-7],[-8.5,-8.5,0],[-18,-18.5,4.2],[-25,6.5],[-29,-1],[-14,20.5],[12,20],[29,17.5],[29.5,-16],[8,-21]].forEach(([v,_,T=0],N)=>{let I=new ms,F=5,Z=.42,$=.2;for(let lt=0;lt<F*2;lt++){let Mt=-Math.PI/2+lt*Math.PI/F,dn=lt%2?$:Z,Mi=Math.cos(Mt)*dn,Zn=Math.sin(Mt)*dn;lt?I.lineTo(Mi,Zn):I.moveTo(Mi,Zn)}I.closePath();let me=new Dr(I,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3});me.translate(0,0,-.08);let Ae=new te(me,l("#ffd23f",{emissive:"#ffb800",emissiveIntensity:.55,roughness:.25}));Ae.position.set(v,T+1,_),Ae.castShadow=!0;let Ke=[Ae,Ae.clone()];Ke.forEach((lt,Mt)=>{lt.layers.set(Mt+1),n.add(lt)});let tt={ms:Ke,x:v,z:_,id:N,y0:T+1,lvl:T,got:[0,1].map(lt=>Pt[lt].progress.collected.includes(N))};tt.ms.forEach((lt,Mt)=>{lt.visible=!tt.got[Mt]}),r.stars.push(tt)}),r.updateStars=(v,_,T,N,I=0)=>{for(let F of r.stars)F.got[I]||Math.hypot(T.x-F.x,T.z-F.z)<.95&&Math.abs((T.y||0)-F.lvl)<1.4&&(F.got[I]=!0,F.ms[I].visible=!1,N(F))},r.resetStars=()=>{for(let v of r.stars)v.got.forEach((_,T)=>{v.got[T]=Pt[T].progress.collected.includes(v.id),v.ms[T].visible=!v.got[T]});r.resetPickups()},r.pickups=[];function S(v){let _=document.createElement("canvas");_.width=_.height=128;let T=_.getContext("2d");T.font="90px serif",T.textAlign="center",T.textBaseline="middle",T.fillText(v,64,70);let N=new Kt(_);return N.colorSpace=Et,N}for(let v of Do){let _=new _t,T=v.y||0;_.position.set(v.x,T,v.z),_.add(Object.assign(new te(new Tt(.7,.55,.7,3,.12),h("#ffe36e",.45,{roughness:.25})),{castShadow:!0}));let N=new te(new nt(.72,.12,.72),h("#ff8fa3",.7));_.add(N);let I=new te(new it(.28,.5,4.5,16,1,!0),new Xt({color:"#ffe36e",transparent:!0,opacity:.2,side:Dn,depthWrite:!1,fog:!1}));I.position.y=2.2,_.add(I);let F=new qi(new Ii({map:S(v.icon),transparent:!0,fog:!1}));F.scale.set(.8,.8,1),F.position.y=1,_.add(F);let Z=_.clone(!0),$=Z.children[Z.children.length-1],me=[_,Z],Ae=[F,$];me.forEach((tt,lt)=>{tt.traverse(Mt=>Mt.layers.set(lt+1)),n.add(tt)});let Ke={gs:me,ics:Ae,x:v.x,z:v.z,lvl:T,def:v,got:[0,1].map(tt=>Pt[tt].progress.found.includes(v.id)),base:T+.5};me.forEach((tt,lt)=>{tt.visible=!Ke.got[lt]}),r.pickups.push(Ke)}r.updatePickups=(v,_,T,N,I=0)=>{for(let F of r.pickups)F.got[I]||Math.hypot(T.x-F.x,T.z-F.z)<1.1&&Math.abs((T.y||0)-F.lvl)<1.4&&(F.got[I]=!0,F.gs[I].visible=!1,N(F.def))},r.resetPickups=()=>{for(let v of r.pickups)v.got.forEach((_,T)=>{v.got[T]=Pt[T].progress.found.includes(v.def.id),v.gs[T].visible=!v.got[T]})};let J=d("#e8eefc"),xe=h("#4aa8ff",1.5),he=l("#f6f8ff",{roughness:.25});{let v=(se.minX+se.maxX)/2,_=(se.minZ+se.maxZ)/2,T=se.maxX-se.minX,N=se.maxZ-se.minZ;p(new te(new nt(T+.2,.12,N+.2),he),v,se.h-.36,_,!1),p(new te(new nt(T+.3,.07,.07),xe),v,se.h-.3,se.maxZ+.12,!1),p(new te(new nt(.07,.07,N+.3),xe),se.maxX+.12,se.h-.3,_,!1);for(let Z=se.minX+.4;Z<=se.maxX;Z+=2)p(new te(new it(.05,.05,1.05,8),J),Z,se.h+.52,se.maxZ,!1);for(let Z=se.minZ+.4;Z<=se.maxZ;Z+=2)(Z<Fe.minZ-.3||Z>Fe.maxZ+.3)&&p(new te(new it(.05,.05,1.05,8),J),se.maxX,se.h+.52,Z,!1);p(new te(new Gt(2.4,.07,8,48),xe),-20.5,se.h-.9,-16,!1).rotation.x=Math.PI/2;let I=(()=>{let Z=document.createElement("canvas");Z.width=Z.height=256;let $=Z.getContext("2d");$.strokeStyle="#7fb4ff",$.lineWidth=10,$.beginPath(),$.arc(128,128,96,0,7),$.stroke(),$.lineWidth=22,$.setLineDash([16,14]),$.beginPath(),$.arc(128,128,118,0,7),$.stroke(),$.setLineDash([]),$.lineWidth=8,$.beginPath(),$.arc(128,128,40,0,7),$.stroke();for(let Ae=0;Ae<6;Ae++){let Ke=Ae/6*6.283;$.beginPath(),$.moveTo(128+Math.cos(Ke)*44,128+Math.sin(Ke)*44),$.lineTo(128+Math.cos(Ke)*92,128+Math.sin(Ke)*92),$.stroke()}let me=new Kt(Z);return me.colorSpace=Et,me})(),F=new te(new Ht(6,6),new Xt({map:I,transparent:!0,opacity:.8,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.position.set(-20,se.h+.03,-15.5),n.add(F);for(let[Z,$]of[[-25,-19.2],[-23,-19.2]])C(Z,se.h+.3,$,1.5,.6,.9,"#4f86ff",!0,{up:!0}),C(Z,se.h+.75,$-.35,1.5,.5,.2,"#6f9dff",!1);for(let[Z,$]of[[-26,-11.7],[-14.2,-20.5],[-26.2,-20.5]]){p(new te(new it(.35,.28,.5,16),he),Z,se.h+.25,$);let me=p(new te(new It(.55,14,10),l("#5fd08a")),Z,se.h+.95,$);me.scale.y=1.2,m(Z-.4,Z+.4,$-.4,$+.4,{up:!0})}for(let Z of[-24,-18,-15])p(new te(new It(.5,12,8),l("#4fbf7a")),Z,se.h-.9,se.maxZ+.35,!1).scale.set(1.4,1,.8)}let _e=(v,_)=>v>1.4&&v<3.8&&_<-7,ye=(v,_,T)=>!(v<q+2+T||v>j-2-T||_<Y+2+T||_>ue-2-T||e.some(N=>v+T>N.minX&&v-T<N.maxX&&_+T>N.minZ&&_-T<N.maxZ)||i.some(N=>Math.hypot(N.x-v,N.z-_)<1.1+T)||r.stars.some(N=>Math.hypot(N.x-v,N.z-_)<1.4+T)||Do.some(N=>Math.hypot(N.x-v,N.z-_)<1.6+T)||r.ramps.some(N=>v>N.minX-1-T&&v<N.maxX+1+T&&_>N.minZ-1-T&&_<N.maxZ+1+T)||_>11.5&&_<16.5||Math.hypot(v,_)<3+T||_e(v,_)||v>1-T&&v<4.2+T&&_<-7||v>se.minX-1-T&&v<se.maxX+1+T&&_>se.minZ-1&&_<se.maxZ+1+T),re=(()=>{let v=document.createElement("canvas");v.width=256,v.height=160;let _=v.getContext("2d");_.fillStyle="#0c2a6b",_.fillRect(0,0,256,160),_.strokeStyle="#6fc3ff",_.lineWidth=3,_.shadowColor="#4aa8ff",_.shadowBlur=8,_.strokeRect(6,6,244,148),x(_,84,28,88,56,20),_.stroke(),_.beginPath(),_.arc(110,56,6,0,7),_.arc(146,56,6,0,7),_.stroke(),x(_,96,92,64,40,12),_.stroke(),_.beginPath(),_.moveTo(96,106),_.lineTo(60,126),_.moveTo(160,106),_.lineTo(196,126),_.stroke(),_.beginPath(),_.arc(30,30,12,0,7),_.stroke();let T=new Kt(v);return T.colorSpace=Et,T})(),oe=[],be=0;for(let[v,_]of[[-9,-17],[-6,9],[6,3.5],[17,8.5],[22,10],[-20,4],[-17,19.5],[26,3],[-28,4],[27,22],[8,-17.5],[-27,22],[17,-15],[22,-18]]){if(be>=8||!ye(v,_,1.5))continue;be++;let T=Math.atan2(-v,-_)+(Math.abs(v)<1,0),N=new _t;N.position.set(v,0,_),N.rotation.y=T,n.add(N);let I=new te(new Tt(2.2,.85,.9,3,.08),l("#4f6fd0"));I.position.y=.43,I.castShadow=I.receiveShadow=!0,N.add(I);let F=new te(new Tt(2.3,.08,1,2,.03),he);F.position.y=.88,N.add(F);let Z=new te(new Ht(1,.62),new Xt({map:re}));Z.position.set(-.5,1.35,.05),Z.rotation.y=Math.PI,N.add(Z);let $=new te(new Tt(1.08,.7,.06,2,.02),J);$.position.set(-.5,1.35,.09),N.add($);let me=new te(new Ht(.7,.55),new Xt({map:re,transparent:!0,opacity:.55,depthWrite:!1,side:Dn}));me.position.set(.55,1.5,0),N.add(me),oe.push({hl:me,y:1.5,ph:v});for(let Ae=0;Ae<3;Ae++){let Ke=new te(new it(.04,.04,.2,8),l(["#ffc15e","#ff8fa3","#7bdcb5"][Ae]));Ke.position.set(.1+Ae*.12,1.02,-.2),N.add(Ke)}m(v-1.15,v+1.15,_-1.15,_+1.15)}s.push((v,_)=>{for(let T of oe)T.hl.position.y=T.y+Math.sin(_*1.6+T.ph)*.05,T.hl.material.opacity=.45+Math.sin(_*3+T.ph)*.1});let O=(()=>{let v=document.createElement("canvas");v.width=v.height=128;let _=v.getContext("2d");_.fillStyle="#4a6fd6",_.fillRect(0,0,128,128),_.fillStyle="#f2c14e",_.fillRect(0,0,128,14),_.fillRect(0,114,128,14),_.strokeStyle="#e9f0ff",_.lineWidth=6,_.lineCap="round",x(_,38,38,52,38,14),_.stroke(),_.fillStyle="#e9f0ff",_.beginPath(),_.arc(54,56,5,0,7),_.arc(74,56,5,0,7),_.fill(),_.beginPath(),_.moveTo(64,38),_.lineTo(64,28),_.stroke();let T=new Kt(v);return T.colorSpace=Et,T})(),le=0;for(let[v,_]of[[-30,10],[-30,11.2],[30,8],[30,9.2],[-31,-3],[30.5,-9],[30.5,-10.2],[-1.5,23.5],[1.2,23.5],[-30,24],[30,24.4],[14,24.5],[-14,24.5],[30.4,14],[-30.5,16]]){if(!ye(v,_,.6))continue;le++;let T=new te(new Tt(.95,.8,.95,3,.1),new _n({map:O,roughness:.4,metalness:.1}));T.position.set(v,.4,_),T.rotation.y=(v*7+_)%.5,T.castShadow=T.receiveShadow=!0,n.add(T),m(v-.5,v+.5,_-.5,_+.5)}{let v=0,_=7,T=()=>(_=_*16807%2147483647)/2147483647;for(let N=0;N<400&&v<46;N++){let I=q+3+T()*(Le-6),F=Y+3+T()*(He-6);if(!ye(I,F,.35))continue;v++;let Z=v%4;if(Z===0){let $=k(.22,.07,["#c9a05a","#8fb8ff","#e8eefc"][v%3],8,!0);$.rotation.x=-Math.PI/2,$.position.set(I,.05,F),n.add($)}else if(Z===1){let $=new te(new it(.07,.07,.22,6),J);$.rotation.z=Math.PI/2,$.position.set(I,.07,F),$.rotation.y=T()*3,n.add($)}else if(Z===2){let $=new te(new Gt(.12,.03,6,14,Math.PI*4/3),d("#c9a05a"));$.rotation.x=-Math.PI/2,$.position.set(I,.04,F),n.add($)}else{let $=new te(new Tt(.28,.05,.2,2,.015),l("#2a8f6a"));$.position.set(I,.03,F),$.rotation.y=T()*3,n.add($);let me=new te(new nt(.1,.03,.1),h("#7dffc9",.8));me.position.set(I,.07,F),n.add(me)}}}for(let[v,_]of[[-10,8],[9.5,20.5],[21,-9.5]]){let T=new te(new Ht(6,6),new Xt({map:(function(){let N=document.createElement("canvas");N.width=N.height=256;let I=N.getContext("2d");I.strokeStyle="#4f86ff",I.fillStyle="#4f86ff",I.globalAlpha=.5,I.lineWidth=12,I.beginPath(),I.arc(128,128,70,0,7),I.stroke();for(let Z=0;Z<12;Z++){let $=Z/12*6.283;I.save(),I.translate(128+Math.cos($)*92,128+Math.sin($)*92),I.rotate($),I.fillRect(-14,-12,28,24),I.restore()}I.beginPath(),I.arc(128,128,22,0,7),I.fill();let F=new Kt(N);return F.colorSpace=Et,F})(),transparent:!0,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.position.set(v,.014,_),n.add(T)}let ie=[];function Se(v){let _=new _t,T=l("#f6f8ff",{roughness:.25}),N=new te(new Tt(.42,.32,.36,3,.1),T);N.position.y=.4,_.add(N);let I=new te(new It(.22,18,14),T);I.position.y=.75,_.add(I);let F=document.createElement("canvas");F.width=128,F.height=96;let Z=F.getContext("2d");Z.fillStyle="#0b1026",x(Z,4,4,120,88,30),Z.fill(),Z.strokeStyle=v,Z.lineWidth=9,Z.lineCap="round",Z.shadowColor=v,Z.shadowBlur=10,Z.beginPath(),Z.arc(40,56,14,1.15*Math.PI,1.85*Math.PI),Z.stroke(),Z.beginPath(),Z.arc(88,56,14,1.15*Math.PI,1.85*Math.PI),Z.stroke();let $=new Kt(F);$.colorSpace=Et;let me=new te(new Ht(.3,.22),new Xt({map:$,transparent:!0}));me.position.set(0,.76,.2),_.add(me);for(let tt of[-1,1]){let lt=new te(new Tt(.12,.2,.5,2,.05),l("#2c3358"));lt.position.set(tt*.24,.12,0),_.add(lt)}let Ae=new te(new It(.04,8,8),h(v,1.6));Ae.position.set(.05,1.03,0),_.add(Ae);let Ke=new te(new it(.01,.01,.1,6),J);return Ke.position.set(.05,.96,0),_.add(Ke),_.scale.setScalar(1.25),n.add(_),_}{let v=0;for(let[_,T]of[[-12,-2],[12.5,1],[-22,12],[22,-5],[8,20.5],[-5,-15]]){if(!ye(_,T,2.2))continue;let N=Se(["#4aa8ff","#7dffc9","#ffb86b"][v%3]);ie.push({g:N,x:_,z:T,r:1.6+v%2*.5,sp:.35+v*.05,ph:v*1.7}),v++}}s.push((v,_)=>{for(let T of ie){let N=_*T.sp+T.ph;T.g.position.set(T.x+Math.cos(N)*T.r,Math.abs(Math.sin(_*6+T.ph))*.02,T.z+Math.sin(N)*T.r),T.g.rotation.y=Math.atan2(-Math.sin(N),Math.cos(N))}});{let v=new _t;v.position.set(0,ee-.4,10.5),v.rotation.x=Math.PI/2,n.add(v);let _=k(2.4,.4,"#e8eefc",20,!0);v.add(_),t.push({o:_,axis:"z",s:.12});let T=k(1,.4,"#c9a05a",10,!0);T.position.set(3.7,0,0),v.add(T),t.push({o:T,axis:"z",s:-.29})}return r.heightAt=(v,_,T,N)=>{let I=0;if(N)for(let F of r.risers)v>F.minX&&v<F.maxX&&_>F.minZ&&_<F.maxZ&&(I=Math.max(I,F.h));for(let F of r.ramps){if(!(v>F.minX&&v<F.maxX&&_>F.minZ&&_<F.maxZ))continue;if(F.flat){T>=F.needY&&(I=Math.max(I,F.h));continue}let Z=F.axis==="x"?(v-F.minX)/(F.maxX-F.minX):(_-F.minZ)/(F.maxZ-F.minZ);F.rev&&(Z=1-Z);let $=F.h0+(F.h1-F.h0)*Z;I=Math.max(I,$)}return I},r.animate=(v,_)=>{for(let T of r.stars)for(let N of T.ms)N.rotation.y+=v*2,N.position.y=T.y0+Math.sin(_*2.5+T.id)*.12;for(let T of r.pickups)for(let N=0;N<2;N++)T.gs[N].rotation.y+=v*1.2,T.gs[N].position.y=T.base-.25+Math.sin(_*2+T.x)*.12,T.ics[N].position.y=1+Math.sin(_*3+T.z)*.08;for(let T of s)T(v,_);r.water&&(r.water.material.emissiveIntensity=.45+Math.sin(_*1.5)*.12)},r}function pu(n,e,t,i=.5){let s=!1;for(let r=0;r<3;r++)for(let a of e){if(a.step&&t)continue;let o=n.y||0;if(a.up&&o<1.5||a.lo&&o>1.5)continue;let c=Math.max(a.minX,Math.min(n.x,a.maxX)),l=Math.max(a.minZ,Math.min(n.z,a.maxZ)),u=n.x-c,h=n.z-l,d=u*u+h*h;if(d<i*i){if(d>1e-8){let f=Math.sqrt(d);n.x+=u/f*(i-f),n.z+=h/f*(i-f)}else{let f=n.x-a.minX,p=a.maxX-n.x,b=n.z-a.minZ,m=a.maxZ-n.z,g=Math.min(f,p,b,m);g===f?n.x=a.minX-i:g===p?n.x=a.maxX+i:g===b?n.z=a.minZ-i:n.z=a.maxZ+i}a.step&&(s=!0)}}return s}function Tm(n,e,t,i,s=10){let r=Math.sin(t),a=Math.cos(t),o=s;for(let c of i){if(c.step||c.up)continue;let l=-1e9,u=1e9;for(let[h,d,f,p]of[[n,r,c.minX,c.maxX],[e,a,c.minZ,c.maxZ]])if(Math.abs(d)<1e-9){if(h<f||h>p){l=1e9,u=-1e9;break}}else{let b=(f-h)/d,m=(p-h)/d;if(b>m){let g=b;b=m,m=g}l=Math.max(l,b),u=Math.min(u,m)}u>=l&&l>0&&l<o&&(o=l)}return o}var Uo=()=>X("#mg");function Yr(){Uo().classList.add("hidden"),Uo().innerHTML=""}function wd(n,e){Qe.badges.includes(n)||(Qe.badges.push(n),vt(),Zt(`\u{1F3C5} ${Qi[n].label} obtenu ! De nouvelles pi\xE8ces sont d\xE9bloqu\xE9es.`,6e3)),e&&e()}function Fo(n,e){Uo().classList.remove("hidden"),Uo().innerHTML=`<div class="box"><div class="ph"><h2>${n}</h2><button class="btn" id="mgX">\u2715</button></div><p style="margin:0 0 6px;line-height:1.4">${e}</p><div id="mgBody"></div></div>`,X("#mgX").onclick=Yr}function wm(n,e){n==="cables"?Cb(e):n==="wiring"?Pb(e):n==="kidwire"?Ab(e):n==="kidquiz"?Rb(e):Ib(e)}function Am(n,e){Qe.kidDone.includes(n)||(Qe.kidDone.push(n),Qe.bonus++,vt(),Zt("\u2B50 Tu as gagn\xE9 une \xE9toile !",4500)),e&&e()}function Ab(n){let e=[["\u{1F50B}","La batterie"],["\u{1F50C}","Le convertisseur"],["\u{1F9E0}","Le cerveau"],["\u2699\uFE0F","Les moteurs"]],t=["La batterie donne l'\xE9nergie.","Le convertisseur r\xE8gle l'\xE9nergie pour le cerveau.","Le cerveau donne les ordres aux moteurs."],i=0,s=-1,r="Touche les deux pi\xE8ces qui brillent \u2728";Fo("\u{1F50C} Relie les pi\xE8ces","Fais passer l'\xE9nergie d'une pi\xE8ce \xE0 l'autre ! Pas de pi\xE8ge : tu ne peux pas te tromper.");function a(){let o=i>=3;X("#mgBody").innerHTML=`<div class="kidchain">${e.map((c,l)=>`
      <button class="kpiece ${!o&&(l===i||l===i+1)?"glow":""} ${l===s?"pick":""}" data-i="${l}"><span>${c[0]}</span><small>${c[1]}</small></button>${l<3?`<i class="klink ${l<i?"on":""}"></i>`:""}`).join("")}</div>
      <div class="fb ${o?"ok":""}">${o?"\u{1F389} Bravo ! Toute l'\xE9nergie circule : le robot s'allume !":r}</div>
      ${o?'<div class="row"><button class="btn go" id="kwOk">\u2B50 Terminer</button></div>':""}`,o&&(X("#kwOk").onclick=()=>{Yr(),Am("kidwire",n)}),document.querySelectorAll(".kpiece").forEach(c=>c.onclick=()=>{if(i>=3)return;let l=+c.dataset.i;if(l!==i&&l!==i+1){r="Essaie plut\xF4t une pi\xE8ce qui brille \u2728",s=-1,a();return}if(s<0){s=l,r="Et maintenant, touche l'autre pi\xE8ce qui brille !",a();return}if(s===l){s=-1,r="Touche les deux pi\xE8ces qui brillent \u2728",a();return}r="\u2705 "+t[i],i++,s=-1,a()})}a()}function Rb(n){let e=[{q:"Quelle pi\xE8ce donne l'\xE9nergie au robot ?",a:"\u{1F50B}",o:["\u{1F50B}","\u{1F9E0}","\u{1F50A}"],ok:"Oui ! La batterie, c'est le ventre \xE0 \xE9nergie."},{q:"Quelle pi\xE8ce pense et donne les ordres ?",a:"\u{1F9E0}",o:["\u2699\uFE0F","\u{1F9E0}","\u{1F50B}"],ok:"Exact ! Le cerveau pense pour le robot."},{q:"Quelle pi\xE8ce fait tourner les roues ?",a:"\u2699\uFE0F",o:["\u2699\uFE0F","\u{1F50A}","\u{1F50C}"],ok:"Bravo ! Les moteurs font tourner les roues."},{q:"Quelle pi\xE8ce permet au robot de parler ?",a:"\u{1F50A}",o:["\u{1F4CF}","\u{1F50A}","\u{1F50B}"],ok:"Super ! Le haut-parleur fait parler le robot."},{q:"Quelle pi\xE8ce voit les murs devant le robot ?",a:"\u{1F4CF}",o:["\u{1F4CF}","\u{1F9E0}","\u2699\uFE0F"],ok:"Oui ! Le capteur de distance voit les murs, comme les yeux d'une chauve-souris."}],t=0,i="";Fo("\u2753 \xC0 quoi \xE7a sert ?","Touche la bonne image. Pas de souci si tu te trompes : tu peux r\xE9essayer !");function s(){if(t>=e.length){X("#mgBody").innerHTML='<div class="fb ok"><b>\u{1F389} Bravo, tu connais bien les pi\xE8ces !</b></div><div class="row"><button class="btn go" id="kqOk">\u2B50 Terminer</button></div>',X("#kqOk").onclick=()=>{Yr(),Am("kidquiz",n)};return}let r=e[t];X("#mgBody").innerHTML=`<div class="dots">${e.map((a,o)=>`<i class="${o<t?"ok":o===t?"cur":""}"></i>`).join("")}</div>
      <p style="font-size:18px;font-weight:700">${r.q}</p>
      <div class="kidchoices">${r.o.map(a=>`<button class="kchoice" data-o="${a}">${a}</button>`).join("")}</div>
      <div class="fb" id="kqFb">${i}</div>`,document.querySelectorAll(".kchoice").forEach(a=>a.onclick=()=>{a.dataset.o===r.a?(a.classList.add("good"),X("#kqFb").className="fb ok",X("#kqFb").textContent="\u2705 "+r.ok,i="",setTimeout(()=>{t++,s()},1700)):(a.classList.add("wrong"),X("#kqFb").textContent="Presque ! Essaie une autre image \u{1F60A}")})}s()}function Cb(n){let e=[{q:"Une petite LED consomme <b>0,02 A</b>.",a:.02},{q:"Deux moteurs 6 V consomment <b>0,6 A chacun</b> : <b>1,2 A</b> au total.",a:1.2},{q:"Un convertisseur 5 V doit fournir <b>3 A</b> \xE0 un robot \xE0 jambes.",a:3},{q:"Deux moteurs 12 V consomment <b>1,2 A chacun</b> : <b>2,4 A</b> au total.",a:2.4},{q:"Un gros robot tire <b>7 A</b> de sa batterie.",a:7}],t=["fin","moyen","gros"],i=0,s=0,r=!1,a=[];Fo("\u{1F9F5} Quel c\xE2ble ?","Un fil trop fin <b>chauffe</b> quand trop de courant le traverse. Un fil trop gros marche, mais il est <b>lourd</b> et inutile. Choisis le <b>plus fin qui suffit</b> !");function o(){if(i>=e.length){let l=s>=4;X("#mgBody").innerHTML=`<div class="fb ${l?"ok":"ko"}"><b>${l?"\u{1F389} Bravo !":"Presque !"}</b> ${s}/${e.length} bonnes r\xE9ponses. ${l?"Tu connais la r\xE8gle : le courant d\xE9cide de la section du fil.":"Il en faut au moins 4. R\xE9essaie !"}</div><div class="row"><button class="btn go" id="mgOk">${l?"Continuer":"\u21BB R\xE9essayer"}</button></div>`,X("#mgOk").onclick=()=>{l?(Yr(),wd("cables",n)):(i=0,s=0,a.length=0,o())};return}let c=e[i];X("#mgBody").innerHTML=`<div class="dots">${e.map((l,u)=>`<i class="${a[u]||(u===i?"cur":"")}"></i>`).join("")}</div>
      <p style="font-size:16px;line-height:1.4">${c.q}</p>
      <div class="wires">${t.map(l=>{let u=ei[l];return`<button class="wirebtn" data-k="${l}" style="--h:${l==="fin"?5:l==="moyen"?11:20}px">${u.label}<div class="w"></div><small>supporte ${u.maxA} A</small></button>`}).join("")}</div>
      <div class="fb" id="fb">Quel fil choisis-tu ?</div><div class="row" id="nx"></div>`,r=!1,document.querySelectorAll(".wirebtn").forEach(l=>l.onclick=()=>{if(r)return;r=!0;let u=ei[l.dataset.k],h=t.find(f=>ei[f].maxA>=c.a),d=X("#fb");l.dataset.k===h?(s++,a[i]="ok",d.className="fb ok",d.innerHTML=`\u2705 Exact ! ${c.a} A passent dans un fil qui en supporte ${u.maxA} A : c'est le plus fin qui suffit.`):u.maxA<c.a?(a[i]="ko",l.classList.add("hot"),d.className="fb ko",d.innerHTML=`\u{1F525} Le fil chauffe ! Il ne supporte que ${u.maxA} A et ${c.a} A le traversent. Il fallait le fil \xAB ${ei[h].label} \xBB.`):(a[i]="ko",d.className="fb ko",d.innerHTML=`\u2696\uFE0F \xC7a marche, mais ce fil est trop gros : plus lourd et plus cher. \xAB ${ei[h].label} \xBB suffisait.`),X("#nx").innerHTML='<button class="btn main" id="nb">Suivant \u25B6</button>',X("#nb").onclick=()=>{i++,o()}})}o()}function Pb(n){let e=pi[Ce.battery]||pi.aa4,t=mi[Ce.motors]||mi.dc6,i=ts[Ce.buck]||ts.buck1,s=String(e.volt).replace(".",","),r=String(t.volt),a=t.volt/e.volt,o=a>1.3?`\u26A0\uFE0F Tes moteurs (${r} V) ont besoin de plus de tension que ta batterie (${s} V) : ils tourneront trop mollement.`:a<.77?`\u26A0\uFE0F Ta batterie (${s} V) pousse plus fort que ce que supportent tes moteurs (${r} V) : ils chaufferaient. Dans l'atelier, le jeu te le signale.`:`\u2705 Batterie (${s} V) et moteurs (${r} V) sont bien assortis.`,c=[{title:"Allume le moteur",learn:`Tension U = ${s} V (la \xAB pouss\xE9e \xBB). Chaque moteur consomme I = ${t.amp} A (le \xAB d\xE9bit \xBB). La puissance est P = U \xD7 I = ${s} \xD7 ${t.amp} \u2248 ${(e.volt*t.amp).toFixed(1)} W par moteur. Le courant fait une boucle : + \u2192 moteur \u2192 \u2212. Si la boucle est coup\xE9e, rien ne tourne.`,tip:`<b>Ta batterie :</b> ${e.label} (${e.mah} mAh). <b>Tes moteurs :</b> ${t.label}.<br>${o}<br>Une batterie a un <b>+</b> (rouge) et un <b>\u2212</b> (noir). Le courant part du + et revient au \u2212.`,terms:[{id:"b+",n:"BAT+",o:"Batterie",x:60,y:60,c:"#ff6b6b"},{id:"b-",n:"BAT\u2212",o:"Batterie",x:60,y:140,c:"#33406b"},{id:"m+",n:"M+",o:"Moteur",x:320,y:60,c:"#ff6b6b"},{id:"m-",n:"M\u2212",o:"Moteur",x:320,y:140,c:"#33406b"}],nets:{P:["b+","m+"],N:["b-","m-"]},boxes:[[20,30,80,140,`\u{1F50B} ${s} V`],[280,30,80,140,`\u2699\uFE0F ${r} V`]]},{title:"Alimente le cerveau",learn:`Le cerveau (microcontr\xF4leur) est fragile : 5 V exactement. Ta batterie donne ${s} V, donc ${(e.volt/5).toFixed(1).replace(".",",")} fois trop. Le convertisseur \xAB buck \xBB baisse la tension. R\xE8gle d'or : toujours + avec +, \u2212 avec \u2212, et la masse (GND) est le \xAB retour \xBB commun du courant.`,tip:`Ta batterie donne <b>${s} V</b> mais le cerveau ne supporte que <b>5 V</b> : il faut passer par le <b>convertisseur</b> (${i.label}), qui transforme la tension. Entr\xE9e = c\xF4t\xE9 batterie (IN), sortie = 5 V + GND.`,terms:[{id:"b+",n:"BAT+",o:"Batterie",x:40,y:50,c:"#ff6b6b"},{id:"b-",n:"BAT\u2212",o:"Batterie",x:40,y:150,c:"#33406b"},{id:"i+",n:"IN+",o:"Convertisseur",x:150,y:50,c:"#ff6b6b"},{id:"i-",n:"IN\u2212",o:"Convertisseur",x:150,y:150,c:"#33406b"},{id:"o5",n:"5V",o:"Convertisseur",x:220,y:50,c:"#ff9f43"},{id:"og",n:"GND",o:"Convertisseur",x:220,y:150,c:"#4a90d9"},{id:"c5",n:"5V",o:"Cerveau",x:335,y:50,c:"#ff9f43"},{id:"cg",n:"GND",o:"Cerveau",x:335,y:150,c:"#4a90d9"}],nets:{P:["b+","i+"],N:["b-","i-"],V:["o5","c5"],G:["og","cg"]},boxes:[[10,25,60,150,`\u{1F50B} ${s} V`],[125,25,120,150,"\u{1F50C} Convertisseur"],[310,25,50,150,"\u{1F9E0}"]]},{title:"Le robot complet",learn:"Tout le robot : la batterie alimente en parall\xE8le (1) les moteurs, directement, et (2) le convertisseur, qui alimente cerveau et capteur en 5 V. Tous les \u2212 sont reli\xE9s (masse commune). Le fil SIG n'apporte pas d'\xE9nergie : il transporte une information (la distance mesur\xE9e) vers le cerveau. En vrai, on ajoute aussi un <b>fusible</b> sur le +, qui fond si le courant devient dangereux.",tip:"Les moteurs se branchent <b>directement</b> sur la batterie (ils sont costauds). Le cerveau et le capteur passent par le 5 V. Le capteur envoie son <b>signal</b> (SIG) au cerveau.",terms:[{id:"b+",n:"BAT+",o:"Batterie",x:30,y:40,c:"#ff6b6b"},{id:"b-",n:"BAT\u2212",o:"Batterie",x:30,y:150,c:"#33406b"},{id:"i+",n:"IN+",o:"Convertisseur",x:120,y:40,c:"#ff6b6b"},{id:"i-",n:"IN\u2212",o:"Convertisseur",x:120,y:150,c:"#33406b"},{id:"o5",n:"5V",o:"Convertisseur",x:190,y:40,c:"#ff9f43"},{id:"og",n:"GND",o:"Convertisseur",x:190,y:150,c:"#4a90d9"},{id:"c5",n:"5V",o:"Cerveau",x:270,y:40,c:"#ff9f43"},{id:"cg",n:"GND",o:"Cerveau",x:270,y:150,c:"#4a90d9"},{id:"cs",n:"SIG",o:"Cerveau",x:270,y:95,c:"#3ecf8e"},{id:"s5",n:"5V",o:"Capteur",x:350,y:40,c:"#ff9f43"},{id:"sg",n:"GND",o:"Capteur",x:350,y:150,c:"#4a90d9"},{id:"ss",n:"SIG",o:"Capteur",x:350,y:95,c:"#3ecf8e"},{id:"m+",n:"M+",o:"Moteurs",x:60,y:200,c:"#ff6b6b"},{id:"m-",n:"M\u2212",o:"Moteurs",x:120,y:200,c:"#33406b"}],nets:{P:["b+","i+","m+"],N:["b-","i-","m-"],V:["o5","c5","s5"],G:["og","cg","sg"],S:["cs","ss"]},boxes:[[5,20,50,150,"\u{1F50B}"],[100,20,110,150,"\u{1F50C}"],[245,20,50,150,"\u{1F9E0}"],[325,20,50,150,"\u{1F4CF}"],[40,180,110,40,"\u2699\uFE0F Moteurs"]]}],l=0,u=[],h=null,d=[];Fo("\u{1F50C} Brancher","Relie les bornes qui vont ensemble : touche une borne, puis l'autre. Attention aux erreurs : le jeu t'explique ce qui se passerait en vrai !");let f=(y,w)=>Object.keys(y.nets).find(M=>y.nets[M].includes(w));function p(y,w,M){let C=f(y,w.id),R=f(y,M.id),x=new Set([C,R]);return x.has("P")&&x.has("N")?"\u{1F4A5} <b>Court-circuit !</b> Tu relies le + au \u2212 sans rien entre les deux : un \xE9norme courant passe, les fils chauffent et \xE7a peut prendre feu.":w.o===M.o?"Ces deux bornes sont sur le m\xEAme composant : il n'y a rien \xE0 relier ici.":x.has("P")&&(x.has("V")||x.has("S"))?"\u{1F525} <b>Surtension !</b> La batterie envoie 6 V, mais le cerveau et les capteurs ne supportent que 5 V. Il faut passer par le convertisseur.":x.has("V")&&x.has("G")||x.has("V")&&x.has("N")?"\u{1F4A5} <b>Court-circuit !</b> Le 5 V reli\xE9 \xE0 la masse (GND) sans rien entre les deux.":x.has("S")?"\u{1F4E1} Le fil de <b>signal</b> (SIG) sert \xE0 envoyer une information, pas du courant : il va du capteur au cerveau, pas ailleurs.":"\u2194\uFE0F <b>Polarit\xE9 invers\xE9e !</b> Un + doit aller avec un +, un \u2212 avec un \u2212. Sinon le moteur tourne \xE0 l'envers ou le circuit ne marche pas, et l'\xE9lectronique peut \xEAtre ab\xEEm\xE9e."}function b(y){return Object.values(y.nets).every(w=>{let M={};w.forEach(R=>M[R]=R);let C=R=>M[R]===R?R:M[R]=C(M[R]);return u.filter(R=>w.includes(R[0])&&w.includes(R[1])).forEach(R=>{M[C(R[0])]=C(R[1])}),new Set(w.map(C)).size===1})}function m(y){for(let w of Object.values(y.nets)){let M={};w.forEach(E=>M[E]=E);let C=E=>M[E]===E?E:M[E]=C(M[E]);u.filter(E=>w.includes(E[0])&&w.includes(E[1])).forEach(E=>{M[C(E[0])]=C(E[1])});let R={};for(let E of w){let U=C(E);(R[U]=R[U]||[]).push(E)}let x=Object.values(R);if(x.length>1)return[x[0][0],x[1][0]]}return null}function g(y,w){let M=c[l],C=l===2?235:195,R=x=>M.terms.find(E=>E.id===x);X("#mgBody").innerHTML=`<div class="dots">${c.map((x,E)=>`<i class="${E<l?"ok":E===l?"cur":""}"></i>`).join("")}</div>
      <b>Niveau ${l+1} : ${M.title}</b><div style="font-size:13px;margin:4px 0">${M.tip}</div>
      <svg class="board" viewBox="0 0 380 ${C}">
        ${M.boxes.map(x=>`<rect x="${x[0]}" y="${x[1]}" width="${x[2]}" height="${x[3]}" rx="12" fill="#fff" stroke="#9aa5c7" stroke-width="2"/><text x="${x[0]+x[2]/2}" y="${x[1]+14}" text-anchor="middle">${x[4]}</text>`).join("")}
        ${u.map(x=>`<line x1="${R(x[0]).x}" y1="${R(x[0]).y}" x2="${R(x[1]).x}" y2="${R(x[1]).y}" stroke="${R(x[0]).c}" stroke-width="5" stroke-linecap="round"/>`).join("")}
        ${M.terms.map(x=>`<circle class="term ${h===x.id?"sel":""} ${d.includes(x.id)?"hint":""}" data-id="${x.id}" cx="${x.x}" cy="${x.y}" r="11" fill="${x.c}"/><text x="${x.x}" y="${x.y+25}" text-anchor="middle" style="font-size:10px">${x.n}</text>`).join("")}
      </svg>
      <div class="legend"><span><i style="background:#ff6b6b"></i>+ batterie</span><span><i style="background:#33406b"></i>\u2212 batterie</span><span><i style="background:#ff9f43"></i>5 V</span><span><i style="background:#4a90d9"></i>GND (masse)</span><span><i style="background:#3ecf8e"></i>signal</span></div>
      <div class="fb ${w||""}" id="fb">${y||"Touche une borne pour commencer."}</div>
      <div class="row" style="margin-top:0"><button class="btn" id="wHint">\u{1F4A1} Indice</button><button class="btn" id="wClr">\u{1F5D1} Effacer les fils</button></div>
      <details class="learn"><summary><b>\u{1F393} Ce qu'il faut comprendre</b></summary><div>${M.learn}</div></details>`,document.querySelectorAll(".term").forEach(x=>x.addEventListener("click",()=>{let E=R(x.dataset.id);if(!h){h=E.id,g(`Borne ${E.o} ${E.n} choisie. Relie-la \xE0 quelle autre borne ?`);return}if(h===E.id){h=null,g();return}let U=R(h);h=null,d=[],f(M,U.id)===f(M,E.id)?(u.some(L=>L[0]===U.id&&L[1]===E.id||L[0]===E.id&&L[1]===U.id)||u.push([U.id,E.id]),b(M)?l===c.length-1?(g("\u{1F389} Tout est branch\xE9 correctement : le robot s'allume ! "+M.learn,"ok"),X("#mgBody").insertAdjacentHTML("beforeend",'<div class="row"><button class="btn go" id="wDone">Terminer</button></div>'),X("#wDone").onclick=()=>{Yr(),wd("wiring",n)}):(g("\u2705 Circuit complet ! "+M.learn,"ok"),X("#mgBody").insertAdjacentHTML("beforeend",'<div class="row"><button class="btn main" id="wNext">Niveau suivant \u25B6</button></div>'),X("#wNext").onclick=()=>{l++,u=[],g()}):g(`\u2705 Bon branchement : ${U.o} ${U.n} \u2194 ${E.o} ${E.n}. `+{P:"Le + circule de la batterie vers ce composant.",N:"Le \u2212 ram\xE8ne le courant \xE0 la batterie : la boucle se ferme.",V:"Le convertisseur donne 5 V \xE0 ce composant.",G:"La masse (GND) est le retour commun du courant.",S:"Le signal part du capteur vers le cerveau."}[f(M,U.id)]+" Continue !","ok")):g(p(M,U,E),"ko")})),X("#wClr").onclick=()=>{u=[],h=null,d=[],g()},X("#wHint").onclick=()=>{let x=m(M);if(!x){g("Tout est d\xE9j\xE0 reli\xE9 !","ok");return}d=x;let E=R(x[0]),U=R(x[1]);g(`\u{1F4A1} Relie <b>${E.o} ${E.n}</b> \xE0 <b>${U.o} ${U.n}</b> : ${f(M,x[0])==="P"?"c'est le + qui part de la batterie.":f(M,x[0])==="N"?"c'est le retour (\u2212) vers la batterie.":f(M,x[0])==="V"?"c'est le 5 V qui alimente le composant.":f(M,x[0])==="G"?"c'est la masse commune (GND).":"c'est le fil de signal."}`)}}g()}function Ib(n){Fo("\u{1F525} Souder","Pour souder, on chauffe la pastille <b>et</b> le fil <b>ensemble</b>, puis on fait fondre l'\xE9tain. <b>Maintiens</b> ta pression sur une pastille pour chauffer : rel\xE2che quand la jauge est dans la <b>zone verte</b> (l'\xE9tain fond alors parfaitement).");let e=3,t=Array(e).fill("todo"),i=0,s=-1,r=0,a=0,o=[58,82],c="Maintiens le doigt (ou la souris) sur une pastille.",l="";function u(){X("#mgBody").innerHTML=`<div class="gauge"><div class="zone" style="left:${o[0]}%;width:${o[1]-o[0]}%"></div><div class="fill" id="gFill" style="width:${i}%"></div></div>
      <div class="small">\u{1F321}\uFE0F Temp\xE9rature du fer : trop froid \u25C2 zone verte \u25B8 trop chaud</div>
      <div class="pads">${t.map((f,p)=>`<div class="pad ${f==="ok"?"done":f==="cold"?"cold":f==="burn"?"burn":""} ${s===p?"heat":""}" data-i="${p}">${f==="ok"?"\u2728":f==="cold"?"\u{1F9CA}":f==="burn"?"\u{1F4A8}":"\u{1F525}"}</div>`).join("")}</div>
      <div class="fb ${l}" id="fb">${c}</div>
      <div class="row" style="margin-top:0"><button class="btn" id="sRe">\u21BB Recommencer</button></div>
      <div class="small">Une bonne soudure est <b>brillante</b> et en forme de petit c\xF4ne. Terne = soudure froide (mauvais contact). Noire = pastille br\xFBl\xE9e.</div>`,document.querySelectorAll(".pad").forEach(f=>{f.addEventListener("pointerdown",b=>{let m=+f.dataset.i;t[m]!=="ok"&&(b.preventDefault(),s=m,i=0,a=performance.now(),f.classList.add("heat"),f.setPointerCapture(b.pointerId),h())});let p=()=>{s<0||d()};f.addEventListener("pointerup",p),f.addEventListener("pointercancel",p)}),X("#sRe").onclick=()=>{t=Array(e).fill("todo"),i=0,s=-1,c="On recommence !",l="",o=[58,82],u()}}function h(){cancelAnimationFrame(r),r=requestAnimationFrame(f=>{if(s<0||Uo().classList.contains("hidden"))return;let p=Math.min(.05,(f-a)/1e3);a=f,i=Math.min(115,i+p*32);let b=X("#gFill");b&&(b.style.width=Math.min(100,i)+"%"),h()})}function d(){let f=s;if(s=-1,cancelAnimationFrame(r),i>=o[0]&&i<=o[1]?(t[f]="ok",c="\u2705 Soudure brillante et bien accroch\xE9e !",l="ok",o=[50+Math.random()*12,78+Math.random()*8]):i<o[0]?(t[f]="cold",c="\u{1F9CA} <b>Soudure froide</b> : tu as rel\xE2ch\xE9 trop t\xF4t, l'\xE9tain n'a pas bien fondu. Elle a l'air d'accrocher mais le contact est mauvais. Touche la pastille pour recommencer.",l="ko"):(t[f]="burn",c="\u{1F4A8} <b>Pastille br\xFBl\xE9e</b> : trop de chaleur trop longtemps, le cuivre se d\xE9colle. Touche la pastille pour recommencer.",l="ko"),i=0,t.every(p=>p==="ok")){u(),X("#fb").className="fb ok",X("#fb").innerHTML="\u{1F389} Les 3 soudures sont parfaites !",X("#mgBody").insertAdjacentHTML("beforeend",'<div class="row"><button class="btn go" id="sDone">Terminer</button></div>'),X("#sDone").onclick=()=>{Yr(),wd("soudure",n)};return}u(),document.querySelectorAll(".pad").forEach(p=>{let b=+p.dataset.i;(t[b]==="cold"||t[b]==="burn")&&p.addEventListener("pointerdown",()=>{t[b]="todo"},{capture:!0})})}u()}var Oo="outside",js="",Rd=()=>{},Rm={chassis:n=>`\u2696\uFE0F ${n.weight} kg`,body:n=>`\u2696\uFE0F ${n.weight} kg`,head:n=>`\u2696\uFE0F ${n.weight} kg`,eyes:()=>"",arms:n=>n.weight?`\u2696\uFE0F ${n.weight} kg`:"",battery:n=>`${en(n.volt)} V \xB7 ${n.mah} mAh`,motors:n=>`${n.volt} V \xB7 ${n.amp} A`,buck:n=>`5 V \xB7 ${n.amp} A max`,brain:n=>`${n.amp} A`,wire:n=>`max ${n.maxA} A`,modules:n=>`${n.amp} A`},mu={chassis:es,body:du,head:Io,eyes:fu,arms:Lo,battery:pi,motors:mi,buck:ts,brain:$r,wire:ei,modules:Xr},Cd=["battery","motors","buck","brain","wire"],xi=()=>Rt.kid,Ks=(n,e)=>{let t=mu[n][e];return xi()&&t.kidLabel||t.label};function bn(n,e){let t=mu[n];return'<div class="cards">'+Object.entries(t).map(([i,s])=>{let r=!Ys(s,Qe,xi()),a=n==="modules"?Ce.modules.includes(i):Ce[n]===i,o=!xi()&&a&&e&&e.bad[{battery:"battery",motors:"motors",buck:"buck",wire:"wire"}[n]],c=r?s.find&&!Qe.found.includes(s.find)?"\xC0 trouver dans le labo":"Brevet : "+Qi[s.unlock].label:xi()?"":Rm[n]?Rm[n](s):"";return`<button class="card ${a?"sel":""} ${r?"locked":""} ${o?"bad":""}" data-f="${n}" data-k="${i}"><span class="ic">${r?"\u{1F512}":s.icon}</span><b>${Ks(n,i)}</b><small>${c}</small></button>`}).join("")+"</div>"}function Lb(n){let e=n.servo,t=n.bad,i=c=>c?"#ff6b6b":"#3ecf8e",s=(c,l,u,h,d,f,p)=>`<rect x="${c}" y="${l}" width="${u}" height="${h}" rx="8" fill="${p?"#ffe3e3":"#fff"}" stroke="${p?"#ff6b6b":"#33406b"}" stroke-width="2.5"/><text x="${c+u/2}" y="${l+15}" text-anchor="middle">${d}</text><text x="${c+u/2}" y="${l+28}" text-anchor="middle" style="font-weight:400">${f}</text>`,r=(c,l,u,h,d,f,p,b)=>`<line x1="${c}" y1="${l}" x2="${u}" y2="${h}" stroke="${i(d)}" stroke-width="${d?4:3}" stroke-linecap="round"/>${f?`<text x="${p}" y="${b}" text-anchor="middle" style="font-size:9px">${f}</text>`:""}`,a=pi[Ce.battery],o=mi[Ce.motors];return`<svg class="sch" viewBox="0 0 380 150" role="img" aria-label="Sch\xE9ma \xE9lectrique du robot">
    ${s(8,55,76,40,"\u{1F50B} Batterie",en(a.volt)+" V",t.battery)}
    ${s(118,8,82,40,"\u{1F50C} Convertisseur","\u2192 5 V \xB7 "+n.bu+" A max",t.buck)}
    ${s(232,8,62,40,"\u{1F9E0} Cerveau",Ce.brain==="ai"?"IA":"micro",!1)}
    ${s(310,8,62,40,"\u{1F9E9} Modules",Ce.modules.length+" install\xE9(s)",!1)}
    ${s(118,100,120,40,e?"\u{1F9BF} 4 servomoteurs":"\u2699\uFE0F 2 moteurs",e?"5 V (via convertisseur)":o.volt+" V",t.motors)}
    ${r(84,68,118,30,t.wire,"",0,0)}${r(200,28,232,28,!1)}${r(294,28,310,28,!1)}
    ${e?r(160,48,160,100,t.buck):r(84,82,118,118,t.wire||t.motors,en(a.volt)+" V",96,108)}
    <text x="190" y="82" text-anchor="middle">fil principal : ${en(n.iBatt)} A / ${n.wire} A max</text>
  </svg>`}function Db(){let n=(t,i)=>`<div class="kp"><span>${t}</span><small>${i}</small><i>\u2705</i></div>`,e=es[Ce.chassis].servo?n("\u{1F9BF}","Jambes"):n("\u2699\uFE0F",Ks("motors",Ce.motors));return`<div class="kidflow">${n("\u{1F50B}",Ks("battery",Ce.battery))}<b>\u279C</b>${n("\u{1F50C}",Ks("buck",Ce.buck))}<b>\u279C</b>${n("\u{1F9E0}",Ks("brain",Ce.brain))}<b>\u279C</b>${e}</div>`}function Ad(n,e,t){let i=n<=e+1e-9;return`<div class="m">${t} : ${en(n)} / ${en(e)}<div class="bar"><i class="${i?"ok":"bad"}" style="width:${Math.min(100,n/e*100)}%"></i></div></div>`}function Nb(n){if(xi())return'<div class="m kidok">\u2705 Tout marche ensemble : le robot est pr\xEAt \xE0 jouer !</div>';let e="";return n.servo||(e+=`<div class="m">\u26A1 Tension : batterie ${en(pi[Ce.battery].volt)} V \u2192 moteurs ${mi[Ce.motors].volt} V ${n.bad.motors?"\u274C":"\u2705"}</div>`),e+=Ad(n.i5,n.bu,"\u{1F50C} Courant en 5 V (convertisseur)")+Ad(n.iBatt,n.wire,"\u{1F9F5} Courant dans le fil principal (A)")+Ad(n.weight,n.load,"\u2696\uFE0F Poids (kg)"),e+=`<div class="m">\u{1F50B} Autonomie estim\xE9e : environ ${Math.round(n.autonomy)} min \xB7 \u{1F3C3} vitesse : ${en(n.speed)}</div>`,e+=n.ok?'<div class="m">\u2705 Toutes les pi\xE8ces fonctionnent ensemble !</div>':n.problems.map(t=>`<div class="warn"><b>${t.icon} ${t.title}</b>${t.why}<br><i>\u{1F4A1} ${t.fix}</i></div>`).join(""),e+=n.warnings.map(t=>`<div class="note">\u2139\uFE0F ${t}</div>`).join(""),e}function Pd(){return qr.map(n=>{let e=Ms[n],t=Ce.pers[n];return`<div class="pers">
      <div class="prow"><span class="pl" title="${e.opp}">${e.oppIcon}<small>${e.opp}</small></span>
        <input type="range" class="persRange" data-k="${n}" min="0" max="100" step="1" value="${t}" aria-label="${e.label} / ${e.opp}">
        <span class="pr" title="${e.label}">${e.icon}<small>${e.label}</small></span></div>
      <div class="pdesc" data-k="${n}">${Sd(n,t)}</div></div>`}).join("")}function Ub(n){if(Oo==="outside")return`<h3>Nom</h3><input id="nameIn" maxlength="14" autocomplete="off" value="${Ce.name.replace(/"/g,"")}">
      <h3>Ch\xE2ssis (comment il se d\xE9place)</h3>${bn("chassis")}
      <h3>Corps</h3>${bn("body")}<h3>T\xEAte</h3>${bn("head")}<h3>Yeux</h3>${bn("eyes")}<h3>Bras</h3>${bn("arms")}
      <h3>Couleur principale</h3><div class="cards" style="gap:9px">${Po.map(e=>`<button class="sw ${Ce.color===e?"sel":""}" data-color="${e}" style="background:${e}" aria-label="couleur"></button>`).join("")}</div>
      <h3>Couleur des d\xE9tails</h3><div class="cards" style="gap:9px">${Po.map(e=>`<button class="sw ${Ce.color2===e?"sel":""}" data-color2="${e}" style="background:${e}" aria-label="couleur"></button>`).join("")}</div>`;if(Oo==="inside"){if(xi()){let t=i=>Qe.kidDone.includes(i)?"\u2B50":"";return`<div class="note kidhelp">\u{1F9D2} Touche une pi\xE8ce pour savoir \xE0 quoi elle sert. Les autres pi\xE8ces s'arrangent toutes seules pour que \xE7a marche !</div>
        <h3>Ton robot, vu de l'int\xE9rieur</h3>${Db()}
        <h3>Batterie</h3>${bn("battery")}
        ${n.servo?"":`<h3>Moteurs</h3>${bn("motors")}`}
        <h3>Convertisseur</h3>${bn("buck")}<h3>Cerveau</h3>${bn("brain")}<h3>Fil</h3>${bn("wire")}
        <h3>Capteurs et modules</h3>${bn("modules")}
        <h3>Petits jeux \u2B50</h3><div class="row" style="margin-top:0">
          <button class="btn go" data-mg="kidwire">\u{1F50C} Relie les pi\xE8ces ${t("kidwire")}</button>
          <button class="btn go" data-mg="kidquiz">\u2753 \xC0 quoi \xE7a sert ? ${t("kidquiz")}</button></div>`}let e=(t,i)=>`<button class="btn ${Qe.badges.includes(i)?"go":""}" data-mg="${t}">${Qi[i].icon} ${t==="cables"?"Quel c\xE2ble ?":t==="wiring"?"Brancher":"Souder"} ${Qe.badges.includes(i)?"\u2713":""}</button>`;return`<h3>Sch\xE9ma \xE9lectrique</h3>${Lb(n)}
      <h3>Batterie</h3>${bn("battery",n)}
      ${n.servo?'<div class="note">\u{1F9BF} Les jambes utilisent 4 servomoteurs aliment\xE9s en 5 V par le convertisseur : les moteurs 6 V / 12 V ne servent pas.</div>':`<h3>Moteurs</h3>${bn("motors",n)}`}
      <h3>Convertisseur</h3>${bn("buck",n)}<h3>Cerveau</h3>${bn("brain",n)}<h3>Fil principal</h3>${bn("wire",n)}
      <h3>Modules (clique pour installer)</h3>${bn("modules",n)}
      <h3>Mini-jeux : passe tes brevets \u{1F3C5}</h3><div class="row" style="margin-top:0">${e("cables","cables")}${e("wiring","wiring")}${e("soudure","soudure")}</div>
      <div class="note">Chaque brevet d\xE9bloque de nouvelles pi\xE8ces. Le brevet d'\xE9volution se gagne dans la salle de programmation.</div>`}return`<h3>Personnalit\xE9</h3><div class="note" style="margin-top:0">D\xE9place chaque curseur quand tu veux, m\xEAme en jouant (bouton \u{1F3AD} en haut). Vers la gauche : le contraire du trait. Vers la droite : le trait.</div>
    <div id="persBox">${Pd()}</div>
    <div class="note">Toutes les combinaisons sont possibles : m\xEAme un robot tr\xE8s bougon reste adorable \u{1F496}. Appuie sur \xAB Blague \xBB pour le voir en action !</div>`}function Ss(){let n=gi(Ce);return document.querySelectorAll("#tabs .btn").forEach(e=>e.classList.toggle("on",e.dataset.tab===Oo)),X("#tabBody").innerHTML=Ub(n),X("#infoBox").innerHTML=js||(xi()?"\u{1F446} Touche une pi\xE8ce pour savoir \xE0 quoi elle sert !":"\u{1F446} Touche une pi\xE8ce pour savoir \xE0 quoi elle sert et pourquoi on la choisit.<br><small>\u2696\uFE0F poids \xB7 \u26A1 courant \xB7 V = volts (la pouss\xE9e) \xB7 A = amp\xE8res (la quantit\xE9 de courant)</small>"),X("#meter").innerHTML=Nb(n),X("#btnOk").disabled=!n.ok,n}function Fb(n,e){let t=mu[n][e],i=!Ys(t,Qe,xi());if(xi()){js=`<b>${t.icon} ${Ks(n,e)}</b><br>${t.kid||t.desc}`;return}js=`<b>${t.icon} ${t.label}</b><br>${t.desc}<br><i>${t.why||""}</i>`+(t.fn?`<br>\u27A1\uFE0F D\xE9bloque <code>${t.fn}</code> en Python.`:"")+(i?`<br>\u{1F512} <b>Verrouill\xE9</b> : ${ym(t,Qe)}`:"")}function Ob(n){let e={};if(Cd.forEach(s=>e[s]=Ce[s]),!Js(Ce,Qe,!0,n))return;let i=Cd.filter(s=>s!==n&&Ce[s]!==e[s]&&!(s==="motors"&&es[Ce.chassis].servo));i.length&&(js+=`<br><br>\u{1F527} <b>J'ai adapt\xE9 :</b> ${i.map(s=>Ks(s,Ce[s])).join(", ")}, pour que tout marche ensemble.`)}function Cm(n,e){Oo=n||"outside",js="",Rd=e||(()=>{}),Ss()}function Pm(){js="",Ss()}function Im(){X("#tabs").addEventListener("click",n=>{let e=n.target.closest("[data-tab]");e&&(Oo=e.dataset.tab,js="",Ss(),X("#builder").scrollTop=0)}),X("#tabBody").addEventListener("input",n=>{n.target.id==="nameIn"&&(Ce.name=n.target.value.slice(0,14),vt())}),X("#tabBody").addEventListener("click",n=>{let e=n.target.closest(".card[data-f]");if(e){let r=e.dataset.f,a=e.dataset.k,o=mu[r][a];if(Fb(r,a),!Ys(o,Qe,xi())){Ss();return}r==="modules"?Ce.modules=Ce.modules.includes(a)?Ce.modules.filter(c=>c!==a):[...Ce.modules,a]:Ce[r]=a,xi()&&Ob(Cd.includes(r)?r:null),ut.rebuildRobot(),Ss(),vt(),Rd();return}let t=n.target.closest("[data-color]");if(t){Ce.color=t.dataset.color,ut.rebuildRobot(),Ss(),vt();return}let i=n.target.closest("[data-color2]");if(i){Ce.color2=i.dataset.color2,ut.rebuildRobot(),Ss(),vt();return}let s=n.target.closest("[data-mg]");s&&wm(s.dataset.mg,()=>{Ss(),vt(),Rd()})}),X("#btnTry").addEventListener("click",()=>ut.tryGag()),document.addEventListener("input",n=>{let e=n.target.closest&&n.target.closest(".persRange");if(!e)return;let t=e.dataset.k;Ce.pers[t]=+e.value,document.querySelectorAll(`.pdesc[data-k="${t}"]`).forEach(i=>i.textContent=Sd(t,Ce.pers[t])),document.querySelectorAll(`.persRange[data-k="${t}"]`).forEach(i=>{i!==e&&(i.value=e.value)}),vt(),ut.persChanged&&ut.persChanged(!1)}),document.addEventListener("change",n=>{n.target.closest&&n.target.closest(".persRange")&&ut.persChanged&&ut.persChanged(!0)})}var Es=null,yu=!1,ns="",Vn=null,Bb=0,kb=!0,Go=!1,ko=0,zo="fast",ws=null,Ud=1;function Bo(){let n=X("#pyState");n.textContent=ns?"\u26A0\uFE0F Python indisponible":yu?"\u{1F40D} Python pr\xEAt":"\u23F3 Python se r\xE9veille\u2026",n.title=ns}function Jr(){if(!Es){try{Es=new Worker("pyworker.js",{type:"module"})}catch(n){ns=String(n.message||n),Bo();return}Es.onmessage=n=>{let e=n.data;e.type==="ready"?(yu=!0,Bo()):e.type==="fatal"?Vn?(Vn.reject(new Error(e.msg)),Vn=null):(ns=e.msg,Bo()):e.type==="result"&&Vn&&Vn.id===e.id&&(clearTimeout(Vn.timer),Vn.resolve(e),Vn=null)},Es.onerror=n=>{ns=n.message||"Erreur du moteur Python",Bo(),Vn&&(Vn.reject(new Error(ns)),Vn=null)},Es.postMessage({type:"init"}),Bo()}}function zb(){try{Es.terminate()}catch{}Es=null,yu=!1,ns="",Jr()}function Hb(n,e,t){return new Promise((i,s)=>{let r=++Bb;Vn={id:r,resolve:i,reject:s,timer:setTimeout(()=>{Vn=null,zb(),s(new Error("timeout"))},1e4)},Es.postMessage({type:"run",id:r,code:n,world:e,caps:t})})}function Lm(n){let e=n.type,t=n.msg||"";if(e==="SyntaxError"||e==="IndentationError"||e==="TabError")return/expected ':'/.test(t)?"Il manque les deux-points \xAB : \xBB \xE0 la fin de cette ligne.":/unexpected indent/.test(t)?"Cette ligne est d\xE9cal\xE9e sans raison : v\xE9rifie les espaces au d\xE9but.":/expected an indented block/.test(t)?"Apr\xE8s les deux-points \xAB : \xBB, il faut au moins une ligne d\xE9cal\xE9e de 4 espaces.":/unindent does not match/.test(t)?"Le d\xE9calage de cette ligne ne correspond \xE0 aucune ligne au-dessus.":/never closed|unterminated|EOL|EOF/.test(t)?"Une parenth\xE8se ou un guillemet n'est pas ferm\xE9.":"Python ne comprend pas cette ligne. V\xE9rifie les parenth\xE8ses, les guillemets et les deux-points.";if(e==="NameError"){let i=/name '(\w+)'/.exec(t);return`Je ne connais pas \xAB ${i?i[1]:"?"} \xBB. V\xE9rifie l'orthographe, ou cr\xE9e-le d'abord (variable avec =, fonction avec def).`}return e==="ZeroDivisionError"?"On ne peut pas diviser par z\xE9ro !":e==="Stop"?"Ton programme est trop long ou ne s'arr\xEAte jamais (limite : 500 actions). V\xE9rifie ta boucle !":e==="RobotError"||e==="ImportError"||e==="ModuleNotFoundError"||(e==="TypeError"||e==="ValueError")&&/\(\)/.test(t)&&/[éèà]/.test(t)?t:`${e} : ${t}`}var Id=[];function Ho(n,e){X("#codeArea").classList.toggle("hidden",n),X("#codeView").classList.toggle("hidden",!n),n&&(Id=e.split(`
`),X("#codeView").innerHTML=Id.map((t,i)=>`<span class="ln" data-n="${i+1}"><i>${i+1}</i>${t.replace(/&/g,"&amp;").replace(/</g,"&lt;")||" "}</span>`).join("")),X("#trace").classList.toggle("hidden",!n)}function Dm(n,e="cur"){let t=X("#codeView");t.querySelectorAll(".ln.cur,.ln.err").forEach(s=>s.classList.remove("cur","err"));let i=t.querySelector(`.ln[data-n="${n}"]`);i&&(i.classList.add(e),i.scrollIntoView({block:"nearest"}))}function Gb(n){return n=n.trim(),/^for\s/.test(n)?"\u{1F501} Boucle <code>for</code> : le robot va r\xE9p\xE9ter les lignes d\xE9cal\xE9es en dessous.":/^while\s/.test(n)?"\u{1F504} Boucle <code>while</code> : on teste la condition. Tant qu'elle est vraie, on recommence.":/^if\s/.test(n)||/^elif\s/.test(n)?"\u2753 Test <code>if</code> : on regarde si la condition est vraie pour d\xE9cider quoi faire.":/^def\s/.test(n)?"\u{1F4E6} D\xE9finition d'une fonction : on la range dans la m\xE9moire, mais elle ne s'ex\xE9cute pas encore.":/^[A-Za-z_]\w*\s*=/.test(n)?"\u{1F3F7}\uFE0F Variable : on range une valeur dans une bo\xEEte avec un nom.":`\u25B6 J'ex\xE9cute : <code>${n.replace(/</g,"&lt;")}</code>`}function Vb(n){Dm(n.l);let e=Id[n.l-1]||"",t;n.k==="call"?t=`\u{1F4DE} <b>J'appelle la fonction ${n.f}()</b> : le robot saute dedans.`:n.k==="return"?t=`\u21A9\uFE0F <b>Fin de ${n.f==="programme"?"le programme":n.f+"()"}</b>${n.r!==void 0&&n.r!=="None"?" \xB7 renvoie "+n.r:""}.`:n.k==="act"?t=`\u{1F916} Le robot ex\xE9cute <code>${n.n}(${(n.g||[]).map(s=>typeof s=="string"?'"'+s+'"':s).join(", ")})</code>`:n.k==="sense"?t=`\u{1F4E1} Capteur <code>${n.n}()</code> r\xE9pond : <b>${n.r===!0?"oui":n.r===!1?"non":String(n.r).replace(".",",")}</b>`:t=Gb(e),X("#trEvent").innerHTML=`<small>ligne ${n.l}</small> \xB7 ${t}`,X("#trStack").innerHTML=(n.s||["programme"]).map((s,r,a)=>`<span class="st ${r===a.length-1?"top":""}">${s==="programme"?"\u{1F4C4} programme":"\u{1F4E6} "+s+"()"}</span>`).reverse().join("");let i=Object.entries(n.v||{});X("#trVars").innerHTML=i.length?i.map(([s,r])=>`<div><code>${s} = ${String(r).replace(/</g,"&lt;")}</code></div>`).join(""):"<small>aucune pour l'instant</small>"}function Wb(n){let e=X("#trLog");e.insertAdjacentHTML("beforeend",`<div>${n.n}(${(n.g||[]).map(t=>typeof t=="string"?'"'+t+'"':t).join(", ")})</div>`),e.scrollTop=e.scrollHeight}var _u=[{id:"m1",title:"Premiers pas",goal:"Donner un ordre au robot avec une fonction.",text:"Fais avancer le robot de 3 pas.",expect:"Le robot avance de <b>3 pas</b> en ligne droite. Le jeu v\xE9rifie que le total des pas avanc\xE9s est \u2265 3.",tpl:`# Une fonction s'appelle avec des parenth\xE8ses.
# Entre les parenth\xE8ses : le nombre de pas.
avancer(???)`,hint:"avancer(3)",ok:n=>n.moves>=3,miss:n=>`Le robot n'a avanc\xE9 que de ${n.moves} pas. Il en faut 3 : \xE9cris avancer(3).`},{id:"m2",title:"La boucle magique",goal:"R\xE9p\xE9ter une action sans recopier le code (boucle for).",text:"Dessine un carr\xE9 avec une boucle <code>for</code> (au lieu de recopier 4 fois).",expect:"Le robot dessine un <b>carr\xE9</b> : <b>4</b> c\xF4t\xE9s (avancer) et <b>3 virages au moins</b>, avec un <code>for</code> dans ton code.",tpl:`# Un carr\xE9 = 4 fois : avancer puis tourner \xE0 droite
for i in range(???):
    avancer(2)
    ???()          # tourner_droite`,hint:`for i in range(4):
    avancer(2)
    tourner_droite()`,ok:n=>n.stats.for>=1&&n.moves>=4&&n.turns>=3,miss:n=>n.stats.for<1?"Il manque une boucle for : \xE9cris \xAB for i in range(4): \xBB puis d\xE9cale les lignes de 4 espaces.":n.turns<3?`Il faut tourner \xE0 chaque coin (au moins 3 virages), tu en as ${n.turns}. Ajoute tourner_droite() DANS la boucle.`:`Il faut au moins 4 pas avanc\xE9s, tu en as ${n.moves}.`},{id:"m3",title:"Ma premi\xE8re fonction",goal:"Donner un nom \xE0 un groupe d'ordres (def), puis le r\xE9utiliser.",text:"Cr\xE9e une fonction avec <code>def</code> et appelle-la <b>2 fois</b>. Regarde bien la pile d'appels en pas \xE0 pas !",expect:"Ton code contient un <code>def</code> et <b>appelle ta fonction 2 fois</b> (le robot dessine 2 carr\xE9s). Utilise \u{1F463} Pas \xE0 pas pour voir la \xAB pile d'appels \xBB.",tpl:`def carre():              # d\xE9finir = cr\xE9er le nom
    for i in range(4):
        avancer(1)
        tourner_droite()

???()                     # appel n\xB01
???()                     # appel n\xB02`,hint:`def carre():
    for i in range(4):
        avancer(1)
        tourner_droite()

carre()
carre()`,ok:n=>n.stats.def>=1&&n.userCalls>=2,miss:n=>n.stats.def<1?"Il manque \xAB def nom(): \xBB pour cr\xE9er ta fonction.":`Ta fonction n'a \xE9t\xE9 appel\xE9e que ${n.userCalls} fois. D\xE9finir ne suffit pas : il faut l'appeler 2 fois (\xE9cris carre() deux fois, sans \xAB def \xBB).`},{id:"m4",title:"Le robot parle",goal:"Utiliser le haut-parleur et une action sp\xE9ciale.",text:"Fais dire quelque chose \xE0 ton robot, puis lance sa blague.",expect:"Une bulle appara\xEEt avec ton texte, puis le robot fait sa blague. Le jeu v\xE9rifie <code>dire(...)</code> \u2265 1 fois et <code>blague()</code> \u2265 1 fois.",tpl:`dire("???")      # le texte entre guillemets
???()           # la blague`,need:"speaker",hint:`dire("Salut !")
blague()`,ok:n=>n.calls.dire>=1&&n.gags>=1,miss:n=>n.calls.dire<1?'Il manque dire("un texte") avec des guillemets.':"Il manque blague() (avec les parenth\xE8ses)."},{id:"m5",title:"Arr\xEAte-toi avant le mur",goal:"Lire un capteur et d\xE9cider (while + condition).",text:"Avec le capteur de distance, avance tant que le mur est loin. Place d'abord le robot sur la piste (\u{1F4CD}).",expect:"Le robot <b>avance par pas de 1</b> tant que <code>distance() &gt; 1</code> et <b>s'arr\xEAte devant le mur</b> sans le cogner. Au moins 3 pas, 2 lectures du capteur.",tpl:`# tant que (while) le mur est \xE0 plus de 1 pas : avancer
while distance() ??? 1:    # > ou < ?
    avancer(1)`,need:"distance",hint:`while distance() > 1:
    avancer(1)`,ok:n=>n.stats.while>=1&&n.senses.distance>=2&&n.moves>=3&&!n.blocked,miss:n=>n.senses.distance<2?"Le capteur n'a pas \xE9t\xE9 lu : utilise distance() dans la condition du while.":n.blocked?"Le robot a cogn\xE9 le mur : arr\xEAte-toi plus t\xF4t (condition distance() > 1).":n.moves<3?`Le robot n'a avanc\xE9 que de ${n.moves} pas : replace-le sur la piste avec \u{1F4CD}.`:"Utilise une boucle while."},{id:"m6",title:"Cogne et recule",goal:"Utiliser un capteur \xAB tout ou rien \xBB (touche() est Vrai ou Faux).",text:"Avec le capteur de toucher : avance jusqu'\xE0 toucher le mur, puis recule.",expect:"Le robot avance, <b>touche</b> le mur (<code>touche()</code> devient Vrai), puis <b>recule</b> d'au moins une fois.",tpl:`while not ???():      # tant que le robot ne touche pas
    avancer(1)
reculer(2)`,need:"touch",hint:`while not touche():
    avancer(1)
reculer(2)`,ok:n=>n.touched&&n.backs>=1,miss:n=>n.touched?"Il manque reculer(...) apr\xE8s la boucle.":"Le robot n'a pas touch\xE9 le mur : place-le sur la piste (\u{1F4CD}) face au mur."}],Xb={speaker:"un haut-parleur",distance:"un capteur de distance",touch:"un capteur de toucher"};function Nm(){let n=_u.find(s=>!Qe.missions.includes(s.id)),e=Qe.missions.length,t=Zr(Ce);X("#mission").innerHTML=n?`\u{1F3AF} <b>Mission ${e+1}/${_u.length} : ${n.title}</b>
       <div class="goal"><b>But :</b> ${n.goal}<br>${n.text}</div>
       <div class="expect"><b>Ce qui est attendu :</b> ${n.expect}</div>
       <b style="font-size:12px">Squelette \xE0 compl\xE9ter (remplace les <code>???</code>) :</b><code class="tpl">${n.tpl.replace(/</g,"&lt;").replace(/\?\?\?/g,"<b>???</b>")}</code>
       <div class="row" style="margin:4px 0 0"><button class="btn mini" id="tplBtn">\u{1F4CB} Mettre le squelette dans l'\xE9diteur</button></div>
       ${n.need&&!t[n.need]?`<br>\u{1F512} Il te faut <b>${Xb[n.need]}</b> : installe-le \xE0 l'\xE9tabli (onglet Int\xE9rieur).`:""}
       <details><summary style="cursor:pointer;opacity:.75">Un indice ? (solution)</summary><code style="white-space:pre-wrap;display:block">${n.hint}</code></details>`:"\u{1F3C6} <b>Toutes les missions sont r\xE9ussies !</b> Va \xE0 la station d'\xE9volution \u{1F9EC}, ou invente tes propres programmes.";let i=X("#tplBtn");i&&(i.onclick=()=>{vu(!1);let s=X("#codeArea");s.value=n.tpl+`
`,kt.code=s.value,vt(),nn("Compl\xE8te les ??? puis appuie sur \u25B6 Lancer."),s.focus()})}var Ld=[{id:"k1",title:"Avance !",text:"Appuie sur \xAB avancer \xBB deux fois, puis sur \u25B6.",ok:n=>n.moves>=2},{id:"k2",title:"Tourne !",text:"Fais avancer le robot, puis tourner \xE0 droite.",ok:n=>n.moves>=1&&n.turns>=1},{id:"k3",title:"Le carr\xE9 magique",text:"Utilise \xAB \u{1F501} r\xE9p\xE9ter \xBB pour faire un carr\xE9 : avancer + tourner, 4 fois !",ok:n=>n.stats.for>=1&&n.moves>=4&&n.turns>=3},{id:"k4",title:"Le robot parle",text:"Fais dire quelque chose au robot, puis fais-lui faire une blague.",ok:n=>n.calls.dire>=1&&n.gags>=1}];function Um(){let n=Ld.find(t=>!Qe.kidMissions.includes(t.id)),e=Qe.kidMissions.length;X("#kidMission").innerHTML=n?`\u{1F3AF} <b>D\xE9fi ${e+1}/${Ld.length} : ${n.title}</b><br>${n.text}`:"\u{1F3C6} <b>Tous les d\xE9fis sont r\xE9ussis !</b> Invente tes propres programmes."}function qb(n){let e=n.events,t=n.actions,i={stats:n.stats,moves:t.filter(r=>r.name==="avancer").reduce((r,a)=>r+a.n,0),turns:t.filter(r=>r.t==="turn").length,backs:t.filter(r=>r.name==="reculer").length,gags:t.filter(r=>r.t==="gag").length,blocked:t.some(r=>r.blocked),userCalls:e.filter(r=>r.k==="call"&&r.f!=="programme").length,calls:n.stats.calls||{},senses:{distance:e.filter(r=>r.n==="distance"&&r.k==="sense").length},touched:e.some(r=>r.n==="touche"&&r.r===!0)},s=!1;if(Rt.kid){for(let r of Ld)!Qe.kidMissions.includes(r.id)&&r.ok(i)&&(Qe.kidMissions.push(r.id),Qe.bonus++,s=!0,Zt(`\u2B50 D\xE9fi \xAB ${r.title} \xBB r\xE9ussi : une \xE9toile !`,5e3));Um()}else{for(let a of _u)!Qe.missions.includes(a.id)&&a.ok(i)&&(Qe.missions.push(a.id),s=!0,Zt(`\u{1F389} Mission \xAB ${a.title} \xBB r\xE9ussie !`,5e3));let r=_u.find(a=>!Qe.missions.includes(a.id));!s&&r&&(!r.need||Zr(Ce)[r.need])&&nn(`\u2705 Le programme a tourn\xE9, mais la mission \xAB ${r.title} \xBB n'est pas encore r\xE9ussie. ${r.miss(i)}`),Nm()}ut.react("success"),s&&ut.refreshStars(),vt()}var $b=n=>new Promise(e=>setTimeout(e,n));function Zb(n){return new Promise(e=>{ws=()=>{ws=null,e()},X("#paceNext").classList.remove("hidden")}).then(()=>{X("#paceNext").classList.toggle("hidden",zo!=="manual")})}function xu(n){zo=n,X("#paceFast").classList.toggle("on",n==="fast"),X("#paceSlow").classList.toggle("on",n==="slow"),X("#paceNext").classList.toggle("hidden",n!=="manual"),n!=="manual"&&ws&&ws()}function nn(n,e=!1){let t=X("#codeMsg");t.textContent=n,t.className=e?"err":""}function Dd(){Go=!1,X("#runBtn").disabled=!1,X("#slowBtn").disabled=!1,X("#stepBtn").disabled=!1}function Ts(n){ko++,ws&&ws(),ut.cancelAction(),Go&&(Dd(),n||nn("\u25A0 Programme arr\xEAt\xE9."))}async function gu(n){if(Go)return;if(!yu){nn(ns?"Le moteur Python n'a pas pu d\xE9marrer : ouvre le jeu avec l'application install\xE9e (voir le mode d'emploi).":"\u23F3 Python se r\xE9veille, patiente quelques secondes\u2026",!!ns);return}let e=Rt.kid,t,i=null;if(e){let o=jb();t=o.src,i=o.map,Nd(null)}else t=X("#codeArea").value,kt.code=t;if(vt(),!t.trim()){nn(e?"Ajoute d'abord des images avec les gros boutons !":"Il n'y a rien \xE0 faire ! Ajoute une instruction avec les boutons.",!0);return}Go=!0,X("#runBtn").disabled=X("#slowBtn").disabled=X("#stepBtn").disabled=!0,nn("\u2699\uFE0F Je r\xE9fl\xE9chis\u2026");let s;try{s=await Hb(t,ut.worldSnapshot(),Zr(Ce))}catch(o){Dd(),e&&ut.react("error"),nn(o.message==="timeout"?"Le programme a mis trop de temps (boucle infinie ?). Python red\xE9marre, r\xE9essaie dans quelques secondes.":"Erreur interne : "+o.message,!0);return}let r=++ko;xu(n),nn(""),e||Ho(!0,t),X("#trLog").innerHTML="",X("#trEvent").innerHTML="",X("#trStack").innerHTML="",X("#trVars").innerHTML="";let a=s.events;for(let o=0;o<a.length;o++){if(r!==ko)return;let c=a[o];if(e?(c.k==="line"||c.k==="act")&&Nd(i[c.l-1]):(zo!=="fast"||c.k==="act"||o===a.length-1)&&Vb(c),c.k==="act"&&(e||Wb(c),await ut.playAction(s.actions[c.a]),r!==ko)||(zo==="manual"?await Zb(r):zo==="slow"&&await $b(c.k==="line"?380:120),r!==ko))return}if(Dd(),s.trunc&&X("#trLog").insertAdjacentHTML("beforeend","<div>\u2026 (suivi limit\xE9 aux 3000 premi\xE8res \xE9tapes)</div>"),s.out&&s.out.length&&X("#trLog").insertAdjacentHTML("beforeend",s.out.map(o=>`<div>\u{1F5A8}\uFE0F ${o.replace(/</g,"&lt;")}</div>`).join("")),s.err){if(ut.react("error"),e){nn("Oups ! Le robot n'a pas compris. Essaie autrement \u{1F60A}",!0);return}Dm(s.err.line,"err"),nn(`Ligne ${s.err.line} : ${Lm(s.err)}`,!0),X("#trEvent").innerHTML=`\u274C <b>Stop !</b> ${Lm(s.err)}`}else nn(e?"\u2705 Bravo, le robot a tout fait !":"\u2705 Programme termin\xE9 !"),qb(s)}function Yb(){let n=Zr(Ce),e=X("#palette"),t=(i,s,r)=>`<button class="btn" data-ins="${i.replace(/"/g,"&quot;")}" ${r?`disabled title="Pi\xE8ce \xE0 installer \xE0 l'\xE9tabli"`:""}>${s}</button>`;e.innerHTML=`<label style="font-size:13px">n = <input type="number" id="nIn" min="1" max="9" value="${Ud}"></label>
    ${t("avancer(N)","\u2B06 avancer")}${t("reculer(N)","\u2B07 reculer")}${t("tourner_gauche()","\u21BA gauche")}${t("tourner_droite()","\u21BB droite")}${t("attendre(N)","\u23F1 attendre")}${t("blague()","\u{1F3AD} blague")}
    ${t('dire("Salut !")',"\u{1F4AC} dire",!n.speaker)}${t(`while distance() > 1:
    avancer(1)`,"\u{1F4CF} jusqu'au mur",!n.distance)}${t(`while not touche():
    avancer(1)`,"\u{1F91A} jusqu'au choc",!n.touch)}
    <details><summary>\u{1F6E0} Outils : r\xE9p\xE9ter, cr\xE9er une fonction</summary>
      <div style="margin-top:6px"><button class="btn" id="repBtn">\u{1F501} R\xE9p\xE9ter</button> les <input type="number" id="repK" min="1" max="9" value="2"> derni\xE8res lignes <input type="number" id="repN" min="2" max="20" value="4"> fois</div>
      <div style="margin-top:6px"><button class="btn" id="fnBtn">\u{1F4E6} Cr\xE9er une fonction</button> avec les <input type="number" id="fnK" min="1" max="9" value="2"> derni\xE8res lignes, nomm\xE9e <input class="t" id="fnName" value="mon_action" maxlength="20"></div></div>
    </details>`}function Jb(n){let t=X("#codeArea").value.split(`
`);for(;t.length&&!t[t.length-1].trim();)t.pop();let i=0,s=t.length;for(;s>0&&i<n;)s--,t[s].trim()&&!t[s].trim().startsWith("#")&&i++;if(i<n)return null;let r=t.slice(s);return r.some(a=>/^\s/.test(a))||r.some(a=>/^(for|while|if|def)\s/.test(a.trim()))?{bad:!0}:{head:t.slice(0,s),part:r.filter(a=>a.trim())}}function Kb(n){let e=X("#codeArea"),t=e.value;t&&!t.endsWith(`
`)&&(t+=`
`),e.value=t+n+`
`,e.scrollTop=e.scrollHeight,kt.code=e.value,vt(),nn("")}X("#palette").addEventListener("input",n=>{n.target.id==="nIn"&&(Ud=Math.max(1,Math.min(9,parseInt(n.target.value)||1)))});X("#palette").addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled)return;let t=X("#codeArea");if(e.id==="repBtn"||e.id==="fnBtn"){let i=Math.max(1,Math.min(9,parseInt(X(e.id==="repBtn"?"#repK":"#fnK").value)||1)),s=Jb(i);if(!s){nn(`Il n'y a pas ${i} ligne(s) \xE0 utiliser.`,!0);return}if(s.bad){nn("Ces lignes sont d\xE9j\xE0 dans une boucle ou une fonction : choisis des lignes simples.",!0);return}let r;if(e.id==="repBtn"){let a=Math.max(2,Math.min(20,parseInt(X("#repN").value)||2));r=s.head.concat([`for i in range(${a}):`],s.part.map(o=>"    "+o.trim()))}else{let a=(X("#fnName").value||"mon_action").toLowerCase().replace(/[^a-z0-9_]/g,"_");/^[a-z_]/.test(a)||(a="f_"+a),r=s.head.concat([`def ${a}():`],s.part.map(o=>"    "+o.trim()),["",`${a}()`])}t.value=r.join(`
`)+`
`,kt.code=t.value,vt(),nn("");return}e.dataset.ins&&Kb(e.dataset.ins.replace("N",Ud))});function vu(n){kb=n,X("#codeArea").readOnly=n,X("#modeDisc").classList.toggle("on",n),X("#modeCode").classList.toggle("on",!n),X("#palette").classList.toggle("hidden",!n),X("#undoBtn").classList.toggle("hidden",!n)}function Fm(){Fd(),X("#codePanel").classList.remove("hidden"),Jr()}function Fd(){Ts(!0),Nm(),Yb(),Ho(!1),X("#codeArea").value=kt.code,nn(""),Um(),Wo(),Xo()}function Om(){Ts(!0),X("#codePanel").classList.add("hidden")}var Vo=["Coucou !","Bravo !","Youpi !","Je suis content !"],Od={avancer:{ic:"\u2B06\uFE0F",lab:"avancer",n:!0,py:n=>`avancer(${n})`},reculer:{ic:"\u2B07\uFE0F",lab:"reculer",n:!0,py:n=>`reculer(${n})`},gauche:{ic:"\u21BA",lab:"gauche",py:()=>"tourner_gauche()"},droite:{ic:"\u21BB",lab:"droite",py:()=>"tourner_droite()"},attendre:{ic:"\u23F1\uFE0F",lab:"attendre",n:!0,py:n=>`attendre(${n})`},blague:{ic:"\u{1F3AD}",lab:"blague",py:()=>"blague()"},dire:{ic:"\u{1F4AC}",lab:"dire",py:(n,e)=>`dire("${Vo[(e.t||0)%Vo.length]}")`,need:"speaker"},mur:{ic:"\u{1F4CF}",lab:"jusqu'au mur",py:()=>`while distance() > 1:
    avancer(1)`,need:"distance"}},Fn=null;function jb(){let n=[],e=[],t=(i,s,r)=>i.split(`
`).forEach(a=>{n.push(r+a),e.push(s)});return(function i(s,r,a){s.forEach((o,c)=>{let l=a+c;if(o.rep)t(`for i in range(${o.rep}):`,l,r),o.body.length?i(o.body,r+"    ",l+"."):t("pass",l,r+"    ");else{let u=Od[o.c];if(!u)return;let h=u.n?1:o.n||1;for(let d=0;d<h;d++)t(u.py(o.n||1,o),l,r)}})})(kt.kidSeq,"",""),{src:n.length?n.join(`
`)+`
`:"",map:e}}var Qb=n=>{let e=kt.kidSeq,t=null;for(let i of String(n).split(".")){if(t=e[+i],!t)return null;e=t.body||[]}return t};function Nd(n){if(document.querySelectorAll("#kidSeq .tile.cur").forEach(t=>t.classList.remove("cur")),n==null)return;let e=document.querySelector(`#kidSeq [data-id="${n}"]`);e&&(e.classList.add("cur"),e.scrollIntoView({block:"nearest",inline:"nearest"}))}function Wo(){let n=Zr(Ce);X("#kidPal").innerHTML=Object.entries(Od).filter(([,e])=>!e.need||n[e.need]).map(([e,t])=>`<button class="kbtn" data-kc="${e}"><span>${t.ic}</span>${t.lab}</button>`).join("")+'<button class="kbtn rep" data-kc="__rep"><span>\u{1F501}</span>r\xE9p\xE9ter</button>'+(Fn!==null?'<button class="kbtn endrep" data-kc="__end"><span>\u2714\uFE0F</span>fin du bloc</button>':"")}function Xo(){let n=(e,t)=>{if(e.rep)return`<div class="tile block ${Fn===+t?"open":""}" data-id="${t}"><div class="bh"><button class="num" data-act="rep" data-id="${t}">\u{1F501} \xD7${e.rep}</button><button class="x" data-act="del" data-id="${t}">\u2715</button></div><div class="bb">${e.body.map((r,a)=>n(r,t+"."+a)).join("")||"<small>\u2190 ajoute des images ici</small>"}</div></div>`;let i=Od[e.c];if(!i)return"";let s=e.c==="dire"?`\u201C${Vo[(e.t||0)%Vo.length]}\u201D`:i.n?`\xD7${e.n||1}`:"";return`<div class="tile" data-id="${t}"><button class="face" data-act="${i.n?"n":e.c==="dire"?"say":"none"}" data-id="${t}"><span>${i.ic}</span><small>${i.lab} ${s}</small></button><button class="x" data-act="del" data-id="${t}">\u2715</button></div>`};X("#kidSeq").innerHTML=kt.kidSeq.length?kt.kidSeq.map((e,t)=>n(e,""+t)).join(""):'<div class="kempty">\u{1F447} Touche les gros boutons pour fabriquer ton programme !</div>'}function eM(n){if(n==="__end"){Fn=null,Wo(),Xo();return}let e=n==="__rep"?{rep:2,body:[]}:{c:n,n:1,t:0},t=Fn!==null&&kt.kidSeq[Fn]?kt.kidSeq[Fn].body:kt.kidSeq;if(n==="__rep"&&t!==kt.kidSeq){nn("Termine d'abord le bloc en cours avec \xAB fin du bloc \xBB.",!0);return}t.push(e),n==="__rep"&&(Fn=kt.kidSeq.length-1),nn(""),vt(),Wo(),Xo()}function tM(n,e){let t=Qb(e);if(t){if(n==="n")t.n=(t.n||1)%5+1;else if(n==="rep")t.rep=t.rep%6+1;else if(n==="say")t.t=((t.t||0)+1)%Vo.length;else if(n==="del"){let i=String(e).split("."),s=+i.pop(),r=kt.kidSeq;i.forEach(a=>{r=r[+a].body}),r.splice(s,1),Fn!==null&&!kt.kidSeq[Fn]?Fn=null:Fn!==null&&i.length===0&&s<Fn&&Fn--}vt(),Wo(),Xo()}}function Bm(){X("#kidPal").addEventListener("click",n=>{let e=n.target.closest("[data-kc]");e&&eM(e.dataset.kc)}),X("#kidSeq").addEventListener("click",n=>{let e=n.target.closest("[data-act]");e&&e.dataset.act!=="none"&&tM(e.dataset.act,e.dataset.id)}),X("#kidRun").onclick=()=>gu("slow"),X("#kidStop").onclick=()=>{Ts(),Nd(null)},X("#kidClear").onclick=()=>{Ts(!0),kt.kidSeq=[],Fn=null,vt(),nn(""),Wo(),Xo()},X("#codeClose").onclick=()=>ut.closeTerminal(),X("#runBtn").onclick=()=>gu("fast"),X("#slowBtn").onclick=()=>gu("slow"),X("#stepBtn").onclick=()=>gu("manual"),X("#stopBtn").onclick=()=>{Ts(),Ho(!1)},X("#paceFast").onclick=()=>xu("fast"),X("#paceSlow").onclick=()=>xu("slow"),X("#paceNext").onclick=()=>{ws&&ws()},X("#modeDisc").onclick=()=>vu(!0),X("#modeCode").onclick=()=>{vu(!1),X("#codeArea").focus()},X("#clearBtn").onclick=()=>{Ts(!0),Ho(!1),X("#codeArea").value="",kt.code="",vt(),nn("")},X("#undoBtn").onclick=()=>{let n=X("#codeArea"),e=n.value.split(`
`);for(;e.length&&!e[e.length-1].trim();)e.pop();e.pop(),n.value=e.length?e.join(`
`)+`
`:"",kt.code=n.value,vt()},X("#resetPos").onclick=()=>ut.resetPos(),X("#codeView").onclick=()=>{Go||Ho(!1)},X("#codeArea").addEventListener("input",n=>{kt.code=n.target.value,vt()}),X("#codeArea").addEventListener("keydown",n=>{if(n.key==="Tab"&&!n.target.readOnly){n.preventDefault();let e=n.target,t=e.selectionStart;e.value=e.value.slice(0,t)+"    "+e.value.slice(e.selectionEnd),e.selectionStart=e.selectionEnd=t+4}}),vu(!0),xu("fast")}function km(n){let e={x:n.x,z:n.z,yaw:n.yaw},t=[],i=!1,s=r=>(t.push(r),t.length-1);return{p:e,actions:t,count:()=>t.length,move(r,a){let o=r,c=0,l=!1,u=Math.sin(e.yaw)*a,h=Math.cos(e.yaw)*a;for(;o>1e-9;){let d=Math.min(.05,o),f=e.x,p=e.z;e.x+=u*d,e.z+=h*d,pu(e,n.colliders,n.canStep);let b=Math.hypot(e.x-f,e.z-p);if(c+=b,o-=d,b<d*.25){l=!0;break}}return i=l,s({t:"move",name:a>0?"avancer":"reculer",n:Math.round(c*1e3)/1e3,x:e.x,z:e.z,yaw:e.yaw,blocked:l})},turn(r){return e.yaw+=r*Math.PI/2,s({t:"turn",dir:r,x:e.x,z:e.z,yaw:e.yaw})},wait(r){return s({t:"wait",s:r})},say(r){return s({t:"say",text:r})},gag(){return s({t:"gag"})},distance(){return Math.max(0,Math.round((Tm(e.x,e.z,e.yaw,n.colliders,10)-.5)*10)/10)},touch(){return i}}}var nM=()=>[{minX:-7,maxX:7,minZ:-7,maxZ:-6},{minX:-7,maxX:7,minZ:6,maxZ:7},{minX:-7,maxX:-6,minZ:-7,maxZ:7},{minX:6,maxX:7,minZ:-7,maxZ:7}];function iM(){let n=new Set(["0,4","0,3","1,3","1,2","2,2","2,1","3,1","3,0","4,0"]),e=[{minX:-7,maxX:7,minZ:-7,maxZ:-5},{minX:-7,maxX:7,minZ:5,maxZ:7},{minX:-7,maxX:-5,minZ:-7,maxZ:7},{minX:5,maxX:7,minZ:-7,maxZ:7}];for(let t=0;t<5;t++)for(let i=0;i<5;i++)n.has(t+","+i)||e.push({minX:-5+t*2+.03,maxX:-3+t*2-.03,minZ:-5+i*2+.03,maxZ:-3+i*2-.03});return e}var Su=[{id:"coin",name:"Le coin",start:{x:-4.5,z:4.5,yaw:Math.PI/2},goal:{x:4.5,z:-4.5},colliders:nM().concat([{minX:-1.5,maxX:1.5,minZ:-3.2,maxZ:0},{minX:2,maxX:3.2,minZ:.5,maxZ:6}])},{id:"escalier",name:"L'escalier",start:{x:-4,z:4,yaw:Math.PI},goal:{x:4,z:-4},colliders:iM()}],sM=n=>Math.max(1,Math.min(10,n)),Ni=n=>n.c==="A"?`avancer(${n.n})`:n.c==="L"?"tourner_gauche()":"tourner_droite()",Hm=n=>n.map(Ni).join(`
`)+`
`;function rM(n){let i=new Float32Array(576).fill(1e9),s=(c,l)=>{let u=-6+(c+.5)*.5,h=-6+(l+.5)*.5;return!n.colliders.some(d=>u>d.minX-.5&&u<d.maxX+.5&&h>d.minZ-.5&&h<d.maxZ+.5)},r=Math.min(23,Math.floor((n.goal.x+6)/.5)),a=Math.min(23,Math.floor((n.goal.z+6)/.5)),o=[[r,a]];i[a*24+r]=0;for(let c=0;c<o.length;c++){let[l,u]=o[c];for(let[h,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=l+h,p=u+d;f<0||p<0||f>=24||p>=24||i[p*24+f]<1e9||!s(f,p)||(i[p*24+f]=i[u*24+l]+.5,o.push([f,p]))}}return(c,l)=>{let u=Math.max(0,Math.min(23,Math.floor((c+6)/.5))),h=Math.max(0,Math.min(23,Math.floor((l+6)/.5))),d=i[h*24+u];if(d>=1e9)for(let[f,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let b=u+f,m=h+p;b>=0&&m>=0&&b<24&&m<24&&(d=Math.min(d,i[m*24+b]+.5))}return Math.min(d,60)}}function zm(n,e,t){let i=km({x:e.start.x,z:e.start.z,yaw:e.start.yaw,colliders:e.colliders,canStep:!0}),s=[{x:e.start.x,z:e.start.z}],r=0,a=0;for(let f of n){let p=f.c==="A"?i.actions[i.move(f.n,1)]:(f.c==="L"?i.turn(1):i.turn(-1),null);p&&p.blocked&&(r++,a+=f.n-p.n),s.push({x:i.p.x,z:i.p.z})}let o=t(i.p.x,i.p.z),c=Math.hypot(i.p.x-e.goal.x,i.p.z-e.goal.z),l=c<1.3&&r===0,u=t(i.p.x+Math.sin(i.p.yaw)*1.2,i.p.z+Math.cos(i.p.yaw)*1.2),h=Math.max(-1,Math.min(1,o-u))*.4;return{fit:-o+h-1*r-.3*a-.01*n.length+(l?100-n.length:0),dist:l?0:c<1.3?Math.max(o,.5):o,blocked:r,reached:l,path:s}}var As=n=>Math.floor(Math.random()*n),aM=n=>Math.random()<.6?Math.max(0,n-1-As(3)):As(n),Bd=n=>n[As(n.length)];function bu(n){let e=n.map(s=>({...s})),t,i=As(10);if(i<3&&e.length<24){let s=Math.random()<.6?e.length:As(e.length+1),r=Bd([{c:"A",n:1+As(6)},{c:"L"},{c:"R"}]);e.splice(s,0,r),t=`a ajout\xE9 <code>${Ni(r)}</code> \xE0 la ligne ${s+1}`}else if(i<5&&e.length>1){let s=aM(e.length),r=e.splice(s,1)[0];t=`a supprim\xE9 <code>${Ni(r)}</code> (ligne ${s+1})`}else if(i<9){let s=e.map((o,c)=>o.c==="A"?c:-1).filter(o=>o>=0);if(!s.length)return bu(n);let r=Math.random()<.6?s[s.length-1-As(Math.min(2,s.length))]:Bd(s),a=Ni(e[r]);e[r].n=sM(e[r].n+Bd([-3,-2,-1,1,2,3])),t=`a chang\xE9 <code>${a}</code> en <code>${Ni(e[r])}</code> (ligne ${r+1})`}else if(e.length>1){let s=As(e.length-1);[e[s],e[s+1]]=[e[s+1],e[s]],t=`a \xE9chang\xE9 les lignes ${s+1} et ${s+2}`}else return bu(n);return{prog:e,desc:t}}var Mu=class{constructor(e){this.a=e,this.field=rM(e),this.gen=0,this.tries=0,this.log=[],this.ghosts=[],this.best={prog:[{c:"A",n:1}]},Object.assign(this.best,zm(this.best.prog,e,this.field)),this.changed=[],this.stale=0}step(e){this.gen++;let t=null;for(let i=0;i<e;i++){let s=bu(this.best.prog),r=Math.min(.7,.12+this.stale*.02);for(;Math.random()<r&&s.desc.length<160;){let o=bu(s.prog);s={prog:o.prog,desc:s.desc+" puis "+o.desc}}let a=zm(s.prog,this.a,this.field);this.tries++,(!t||a.fit>t.fit)&&(t={...a,prog:s.prog,desc:s.desc})}if(t.fit>this.best.fit+1e-9){let i=this.best.dist;return this.ghosts.push(this.best.path),this.ghosts.length>8&&this.ghosts.shift(),this.log.push({gen:this.gen,desc:t.desc,from:i,to:t.dist,blocked:t.blocked,reached:t.reached,len:t.prog.length}),this.changed=oM(this.best.prog,t.prog),this.best={prog:t.prog,fit:t.fit,dist:t.dist,blocked:t.blocked,reached:t.reached,path:t.path},this.stale=0,!0}return this.stale++,!1}};function oM(n,e){let t=n.map(Ni),i=[],s=new Array(t.length).fill(!1);return e.forEach((r,a)=>{let o=Ni(r),c=t.findIndex((l,u)=>!s[u]&&l===o);c>=0?s[c]=!0:i.push(a)}),i}function Gm(n){let e=n.map(Ni);function t(i){let s=null;for(let r=1;r<=6;r++)for(let a=0;a+2*r<=i.length;a++){let o=1;for(;a+(o+1)*r<=i.length&&i.slice(a+o*r,a+(o+1)*r).every((l,u)=>l===i[a+u]);)o++;let c=r*(o-1)-1;o>=2&&c>0&&(!s||c>s.save)&&(s={s:a,L:r,reps:o,save:c})}return s?t(i.slice(0,s.s)).concat([`for i in range(${s.reps}):`],i.slice(s.s,s.s+s.L).map(r=>"    "+r),t(i.slice(s.s+s.L*s.reps))):i.slice()}return t(e).join(`
`)+`
`}var Ft=null,$o=0,Ui=0;var er=24,lM=7,ni=n=>(n+lM)*er;function Wm(){return Ce.brain==="ai"||Rt.kid?30:8}function Zo(){is(),Ft=new Mu(Su[$o])}function Xm(){let n=X("#evoCv");if(!n)return;let e=n.getContext("2d"),t=Ft.a;e.clearRect(0,0,n.width,n.height),e.fillStyle="#eef4ff",e.fillRect(0,0,n.width,n.height),e.fillStyle="#9aa5c7";for(let s of t.colliders)e.fillRect(ni(s.minX),ni(s.minZ),(s.maxX-s.minX)*er,(s.maxZ-s.minZ)*er);Ft.ghosts.forEach((s,r)=>Vm(e,s,`rgba(110,198,255,${.12+r*.05})`,2)),Vm(e,Ft.best.path,Ft.best.reached?"#3ecf8e":"#ff8fa3",4),e.fillStyle="#6ec6ff",e.beginPath(),e.arc(ni(t.start.x),ni(t.start.z),9,0,7),e.fill(),e.font="22px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u{1F3C1}",ni(t.goal.x),ni(t.goal.z));let i=Ft.best.path[Ft.best.path.length-1];e.fillText("\u{1F916}",ni(i.x),ni(i.z))}function Vm(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.lineJoin="round",n.beginPath(),e.forEach((s,r)=>r?n.lineTo(ni(s.x),ni(s.z)):n.moveTo(ni(s.x),ni(s.z))),n.stroke()}function qo(){let n=Ft.best;X("#evo").innerHTML=`
    <div class="ph"><b style="font-size:20px">\u{1F9EC} Le robot apprend tout seul</b><span><button class="modeSwitch btn"></button> <button class="btn" id="evoX">\u2715</button></span></div>
    <div class="kidhelp note">Le robot ne conna\xEEt pas le chemin. Il essaie, se trompe, et recommence en s'am\xE9liorant, jusqu'au drapeau \u{1F3C1} !</div>
    <canvas id="evoCv" width="${14*er}" height="${14*er}" style="width:100%;max-width:336px;display:block;margin:8px auto;border-radius:14px;border:3px solid var(--ink)"></canvas>
    <div class="m" style="text-align:center">${n.reached?"\u{1F389} Il a trouv\xE9 le chemin !":`Essai num\xE9ro <b>${Ft.gen}</b>\u2026`}</div>
    <div class="row" style="justify-content:center">
      <button class="btn go kbig" id="evoGo" ${n.reached?"disabled":""}>${Ui?"\u23F8 Pause":"\u25B6 Regarde-le apprendre !"}</button>
      <button class="btn kbig" id="evoRe">\u21BB Recommencer</button></div>
    <div class="tabs">${Su.map((e,t)=>`<button class="btn ${t===$o?"on":""}" data-lvl="${t}">${t===0?"\u{1F7E2} Facile":"\u{1F7E0} Un peu plus dur"}</button>`).join("")}</div>`,Xm(),X("#evoX").onclick=()=>ut.closeEvo(),X("#evoRe").onclick=()=>{Zo(),qo()},X("#evoGo").onclick=()=>{Ui?(is(),qo()):(Ui=setInterval(()=>{Eu(1),Ft.best.reached&&is()},120),qo())},document.querySelectorAll("[data-lvl]").forEach(e=>e.onclick=()=>{$o=+e.dataset.lvl,Zo(),qo()}),n.reached&&!Qe.kidDone.includes("kidevo")&&(Qe.kidDone.push("kidevo"),Qe.bonus++,vt(),Zt("\u2B50 Il a trouv\xE9 le chemin tout seul : une \xE9toile !",5e3),ut.react("success"),ut.refreshStars())}function Qs(){if(Rt.kid)return qo();let n=Ce.brain==="ai",e=Ft.best,t=e.prog.map(Ni);X("#evo").innerHTML=`
    <div class="ph"><b style="font-size:20px">\u{1F9EC} Station d'\xE9volution</b><span><button class="modeSwitch btn"></button> <button class="btn" id="evoX">\u2715</button></span></div>
    <div class="tabs">${Su.map((i,s)=>`<button class="btn ${s===$o?"on":""}" data-lvl="${s}">Niveau ${s+1} \xB7 ${i.name}</button>`).join("")}</div>
    <div class="note" style="margin:0 0 8px">Le robot ne sait pas o\xF9 est le chemin. Il <b>essaie des petites variantes</b> de son programme (<i>mutations</i>), <b>note</b> chaque essai (distance restante jusqu'au \u{1F3C1} en suivant les couloirs, moins une p\xE9nalit\xE9 s'il se cogne) et <b>garde le meilleur</b> (<i>s\xE9lection</i>). Comme dans la nature, g\xE9n\xE9ration apr\xE8s g\xE9n\xE9ration !</div>
    <canvas id="evoCv" width="${14*er}" height="${14*er}" style="width:100%;max-width:336px;display:block;margin:0 auto;border-radius:14px;border:3px solid var(--ink)"></canvas>
    <div class="m" style="text-align:center">G\xE9n\xE9ration <b>${Ft.gen}</b> \xB7 essais test\xE9s <b>${Ft.tries}</b> \xB7 distance restante <b>${e.reached?"0 \u{1F389}":en(e.dist)+" m"}</b></div>
    <div class="row" style="margin-top:0;justify-content:center">
      <button class="btn main" id="evoStep">\u25B6 G\xE9n\xE9ration suivante</button><button class="btn" id="evo10">\u23E9 \xD710</button>
      <button class="btn ${Ui?"on":""}" id="evoAuto" ${n?"":"disabled"}>\u{1F916} ${Ui?"Pause":"Auto"}</button><button class="btn" id="evoRe">\u21BB Recommencer</button></div>
    <div class="small" style="text-align:center;margin-top:4px">${n?"\u{1F916} Ton mini-ordinateur IA teste 30 id\xE9es par g\xE9n\xE9ration et peut tourner tout seul.":`\u{1F9E0} Ton micro-contr\xF4leur teste ${Wm()} id\xE9es par g\xE9n\xE9ration. Un mini-ordinateur IA irait bien plus vite (\xE0 d\xE9bloquer avec le brevet d'\xE9volution).`}</div>
    <h3>Programme du robot (Python)</h3>
    <pre style="margin:0;background:#1f2540;color:#b5ffcf;border-radius:12px;padding:8px 10px;font:13px/1.5 Consolas,monospace;user-select:text">${t.map((i,s)=>Ft.changed.includes(s)?`<span style="background:#3b4a8c;color:#fff">${i}</span>`:i).join(`
`)}</pre>
    <div class="small">La ligne surlign\xE9e est celle que le robot vient de modifier.</div>
    <div id="evoDone"></div>
    <h3>Journal : ce qu'il a am\xE9lior\xE9, et comment</h3>
    <div id="evoLog" style="font-size:13px;line-height:1.45;max-height:170px;overflow:auto">${cM()}</div>`,Xm(),hM(),uM()}function cM(){return Ft.log.length?Ft.log.slice().reverse().map(n=>`<div style="margin-bottom:4px">\u{1F9EC} <b>G\xE9n. ${n.gen}</b> : il ${n.desc}.<br>&nbsp;&nbsp;&nbsp;<small>${n.reached?"\u{1F3C1} Il atteint le drapeau sans se cogner !":`distance ${en(n.from)} m \u2192 <b>${en(n.to)} m</b>${n.blocked?` \xB7 ${n.blocked} choc(s)`:""}`}</small></div>`).join(""):"<i>Rien pour l'instant. Appuie sur \xAB G\xE9n\xE9ration suivante \xBB.</i>"}function uM(){if(!Ft.best.reached){X("#evoDone").innerHTML="";return}Qe.badges.includes("evolution")||(Qe.badges.push("evolution"),vt(),Zt("\u{1F3C5} Brevet d'\xE9volution obtenu ! Le mini-ordinateur IA est d\xE9bloqu\xE9 dans l'atelier.",7e3),ut.cheer());let n=Hm(Ft.best.prog),e=Gm(Ft.best.prog),t=n===e;X("#evoDone").innerHTML=`<div class="fb ok" style="background:#dcf7e6;border-radius:12px;padding:8px 10px;margin-top:8px"><b>\u{1F389} Objectif atteint en ${Ft.gen} g\xE9n\xE9rations (${Ft.tries} essais) !</b><br>
    ${t?"Ce programme est d\xE9j\xE0 bien rang\xE9.":"Regarde : il y a des r\xE9p\xE9titions. Un programmeur les range dans une <b>boucle</b> pour obtenir le m\xEAme r\xE9sultat avec moins de lignes :"}
    ${t?"":`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0"><pre style="margin:0;background:#1f2540;color:#b5ffcf;border-radius:10px;padding:6px 8px;font:12px/1.4 Consolas,monospace">${n}</pre><pre style="margin:0;background:#1f2540;color:#b5ffcf;border-radius:10px;padding:6px 8px;font:12px/1.4 Consolas,monospace">${e}</pre></div><small>\xC0 gauche : ${n.trim().split(`
`).length} lignes \xB7 \xE0 droite : ${e.trim().split(`
`).length} lignes</small>`}
    <div class="row"><button class="btn go" id="evoCopy">\u{1F4CB} Envoyer au terminal</button></div></div>`,X("#evoCopy").onclick=()=>{kt.code=`# Programme trouv\xE9 par \xE9volution \u{1F9EC}
`+e,vt(),Zt("Programme copi\xE9 dans le terminal !"),ut.closeEvo(),ut.openTerminal()}}function hM(){X("#evoX").onclick=()=>ut.closeEvo(),X("#evoStep").onclick=()=>{is(),Eu(1)},X("#evo10").onclick=()=>{is(),Eu(10)},X("#evoRe").onclick=()=>{Zo(),Qs()},X("#evoAuto").onclick=()=>{Ui?(is(),Qs()):Ce.brain==="ai"&&(Ui=setInterval(()=>{Eu(1,!0),Ft.best.reached&&is()},140),Qs())},document.querySelectorAll("[data-lvl]").forEach(n=>n.onclick=()=>{$o=+n.dataset.lvl,Zo(),Qs()})}function Eu(n){for(let e=0;e<n&&!Ft.best.reached;e++)Ft.step(Wm());Qs()}function is(){Ui&&(clearInterval(Ui),Ui=0)}function qm(){Ft&&!X("#evo").classList.contains("hidden")&&(is(),Qs())}function $m(){Ft||Zo(),Qs(),X("#evo").classList.remove("hidden")}function Zm(){is(),X("#evo").classList.add("hidden")}var kd=n=>n*n*(3-2*n),Wn=n=>Math.sin(Math.PI*Math.min(1,Math.max(0,n))),Ym={dance:(n,e)=>{e.ry=n*Math.PI*4,e.y=Math.abs(Math.sin(n*Math.PI*6))*.28,e.rz=Math.sin(n*Math.PI*8)*.12,e.ant=Math.sin(n*50)*.4,e.sy=Math.sin(n*Math.PI*12)*.05,e.arm=Math.sin(n*40)*.9},wave:(n,e)=>{let t=Wn(n*1.1);e.armR=(2.3+Math.sin(n*34)*.45)*t,e.hrz=.22*t,e.y=Math.abs(Math.sin(n*Math.PI*4))*.07,e.ant=Math.sin(n*30)*.5,e.rz=Math.sin(n*8)*.05},bounce:(n,e)=>{e.y=Math.abs(Math.sin(n*Math.PI*4))*.5,e.sy=Math.sin(n*Math.PI*8)*.08,e.ant=Math.sin(n*30)*.3,e.arm=Math.sin(n*30)*.8},cheer:(n,e)=>{e.y=Math.abs(Math.sin(n*Math.PI*5))*.35,e.arm=2.4*Wn(n*1.2)+Math.sin(n*40)*.2,e.ant=Math.sin(n*40)*.5,e.ry=Math.sin(n*Math.PI*2)*.5},sway:(n,e)=>{e.rz=Math.sin(n*Math.PI*2)*.12,e.hrz=Math.sin(n*Math.PI*2+1)*.1,e.eye=.35,e.ant=Math.sin(n*6)*.2,e.sy=Math.sin(n*Math.PI*2)*.02},yawn:(n,e)=>{e.hrx=-.45*Wn(n*1.3),e.sy=-.05*Wn(n),e.eye=1-.85*Wn(n*1.2),e.ant=-.5*Wn(n)},trip:(n,e)=>{let t=n<.3?kd(n/.3):n<.7?1:1-kd((n-.7)/.3);e.rx=t*1.4,e.hrx=-t*.6,e.ant=-t*.7,e.y=-t*.05,e.arm=t*1.2},wobble:(n,e)=>{e.rz=Math.sin(n*Math.PI*7)*.25*(1-n*.5),e.ry=Math.sin(n*Math.PI*3)*.6,e.hrz=Math.sin(n*Math.PI*9)*.3,e.arm=Math.sin(n*25)*.8,e.ant=Math.sin(n*30)*.6},oops:(n,e)=>{let t=Wn(n*1.2);e.y=.2*Wn(n*3),e.hrx=.5*t,e.arm=1.6*t,e.sy=-.08*t,e.eye=1.3},salute:(n,e)=>{let t=Wn(n*1.2);e.armR=2*t,e.hrx=-.12*t,e.sy=.04*t},nod:(n,e)=>{e.hrx=Math.sin(n*Math.PI*4)*.25,e.ant=Math.sin(n*20)*.3},grumble:(n,e)=>{e.rz=Math.sin(n*60)*.045,e.hrx=.28,e.sy=-.05,e.ant=-.4,e.arm=-.3,e.eye=.7},stomp:(n,e)=>{let t=Math.sin(n*Math.PI*6);e.y=Math.max(0,t)*.12,e.rz=t*.1,e.hrx=.2,e.arm=.5,e.eye=.7},shy:(n,e)=>{let t=Wn(n*1.1);e.blush=t,e.hrz=Math.sin(n*Math.PI*3)*.2,e.ry=Math.sin(n*Math.PI*2)*.35,e.hrx=.25*t,e.armR=.9*t,e.armL=.9*t,e.ant=Math.sin(n*14)*.3,e.y=Math.abs(Math.sin(n*Math.PI*3))*.05},bow:(n,e)=>{let t=Wn(n);e.rx=.55*t,e.hrx=.2*t,e.blush=.8*t,e.ant=-.3*t},inspect:(n,e)=>{e.hry=Math.sin(n*Math.PI*2)*.8,e.hrz=Math.sin(n*Math.PI*4)*.25,e.ant=Math.sin(n*20)*.5,e.rx=.12,e.eye=1.25},peek:(n,e)=>{let t=Wn(n*1.1);e.rx=.45*t,e.hrx=-.2*t,e.y=.06*t,e.ant=Math.sin(n*25)*.5,e.eye=1.3,e.hry=Math.sin(n*Math.PI*2)*.35},lookaround:(n,e)=>{e.hry=Math.sin(n*Math.PI*2)*.9,e.ant=-.3,e.sy=-.03,e.hrx=.1},spin:(n,e)=>{e.ry=kd(n)*Math.PI*2,e.hrz=Math.sin(n*Math.PI*6)*.3,e.ant=Math.sin(n*30)*.5,e.arm=Math.sin(n*20)*.6},poke:(n,e)=>{let t=Wn(n);e.rx=.35*t,e.armR=1.1*t,e.hrx=.15*t,e.eye=1.2}};var Tu=class extends zs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new nt;e.deleteAttribute("uv");let t=new _n({side:yn}),i=new _n,s=new so(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new te(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ba(e,i,6),o=new an;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new te(e,Kr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new te(e,Kr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new te(e,Kr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new te(e,Kr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new te(e,Kr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new te(e,Kr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Kr(n){return new Qa({color:0,emissive:16777215,emissiveIntensity:n})}var jr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dM=new Gs(-1,1,1,-1,0,1),zd=class extends on{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}},fM=new zd,Rs=class{constructor(e){this._mesh=new te(fM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Qr=class extends Xn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ji.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Rs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Yo=class extends Xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wu=class extends Xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Au=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new pe);this._width=i.width,this._height=i.height,t=new Jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qr(jr),this.copyPass.material.blending=Zi,this.timer=new ao}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Yo!==void 0&&(a instanceof Yo?i=!0:a instanceof wu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ru=class extends Xn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Jm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ea=class n extends Xn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Jt(r,a,{type:ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Jt(r,a,{type:ln,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Jt(r,a,{type:ln,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Jm;this.highPassUniforms=ji.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ji.clone(jr.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:jr.vertexShader,fragmentShader:jr.fragmentShader,premultipliedAlpha:!0,blending:co,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new Xt,this._fsQuad=new Rs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new gn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new gn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ea.BlurDirectionX=new pe(1,0);ea.BlurDirectionY=new pe(0,1);var Jo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Cu=class extends Xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ji.clone(Jo.uniforms),this.material=new Nr({name:Jo.name,uniforms:this.uniforms,vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader}),this._fsQuad=new Rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===go?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===po&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pM={hearts:"\u{1F496}",stars:"\u2B50",anger:"\u{1F4A2}",zzz:"\u{1F4A4}",note:"\u{1F3B5}",sparkle:"\u2728",sweat:"\u{1F4A7}"},Hd={},Iu=null,Pu=[];function Km(n){Iu=n}function mM(n){if(Hd[n])return Hd[n];let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d");t.font="70px serif",t.textAlign="center",t.textBaseline="middle",t.fillText(pM[n]||"\u2728",48,54);let i=new Kt(e);return i.colorSpace=Et,Hd[n]=new Ii({map:i,transparent:!0,depthWrite:!1})}function Ko(n,e,t,i,s=4){if(Iu)for(let r=0;r<s;r++){let a=new qi(mM(n).clone());a.position.set(e+(Math.random()-.5)*.5,t,i+(Math.random()-.5)*.5);let o=.28+Math.random()*.18;a.scale.set(o,o,1),Iu.add(a);let c=n==="anger"?.2:.7+Math.random()*.5;Pu.push({s:a,vx:(Math.random()-.5)*.6,vy:c,vz:(Math.random()-.5)*.6,life:0,max:1.3+Math.random()*.7,size:o})}}function jm(n){for(let e=Pu.length-1;e>=0;e--){let t=Pu[e];t.life+=n,t.s.position.x+=t.vx*n,t.s.position.y+=t.vy*n,t.s.position.z+=t.vz*n;let i=t.life/t.max;t.s.material.opacity=i<.7?1:Math.max(0,1-(i-.7)/.3);let s=t.size*(1+Math.sin(Math.min(1,i*3)*Math.PI)*.2);t.s.scale.set(s,s,1),i>=1&&(Iu.remove(t.s),t.s.material.dispose(),Pu.splice(e,1))}}var Qm=n=>(Ce.pers[n]-50)/50,sn=n=>Math.max(0,Qm(n)),tr=n=>Math.max(0,-Qm(n)),$e=(n,e,t,i="happy",s=null)=>({p:n,d:e,say:t,mood:i,fx:s}),gM={jovial:{pro:[[$e("dance",2.2,"Youhou ! On danse !","happy","note")],[$e("wave",1.8,"Coucou ! \u{1F44B}","happy","hearts")],[$e("bounce",1.6,"Quelle belle journ\xE9e !","happy","sparkle"),$e("wave",1.4,"Coucou toi !","happy","hearts")],[$e("spin",1.6,"Wouiiii !","happy","stars")]],opp:[[$e("sway",2.6,"Hmmm\u2026 tout est tranquille.","neutral")],[$e("yawn",2.4,"Haaa\u2026 un petit somme ?","neutral","zzz")]]},maladroit:{pro:[[$e("trip",1.8,"Oups ! Je n'ai rien vu venir\u2026","surprised","stars")],[$e("wobble",2,"Wow\u2026 je tiens\u2026 presque !","surprised","sweat"),$e("oops",1.4,"\xC7a va, \xE7a va !","happy")],[$e("oops",1.5,"Oh non, j'ai fait une b\xEAtise !","surprised","sweat"),$e("shy",1.6,"Hihi\u2026 pardon !","happy","hearts")]],opp:[[$e("salute",1.8,"Mouvement parfait !","happy","sparkle")],[$e("nod",1.6,"Tout est bien rang\xE9.","neutral")]]},bougon:{pro:[[$e("grumble",1.8,"Grrr\u2026 pfff.","grumpy","anger"),$e("shy",1.6,"\u2026bon, \xE7a va. Je t'aime bien quand m\xEAme.","happy","hearts")],[$e("stomp",1.8,"Tout est trop bruyant ici !","grumpy","anger"),$e("shy",1.6,"(Mais je suis content que tu sois l\xE0.)","happy","hearts")]],opp:[[$e("bow",1.8,"Merci beaucoup, tu es gentil !","happy","hearts")],[$e("shy",2,"Tu es mon meilleur ami !","happy","hearts")]]},curieux:{pro:[[$e("inspect",2.4,"Oh ? C'est quoi, \xE7a ?","surprised","sparkle")],[$e("peek",2,"Je veux tout voir de pr\xE8s !","surprised","stars")]],opp:[[$e("lookaround",2.4,"Je regarde bien avant d'avancer\u2026","neutral")],[$e("nod",1.6,"Prudence, prudence.","neutral")]]}},xM=[[$e("spin",1.6,"Bip bop !","happy","sparkle")],[$e("nod",1.4,"Tout va bien.","happy")]],vM={obstacle:{base:[[$e("oops",1.2,"A\xEFe ! Un obstacle !","surprised")]],jovial:{pro:[[$e("bounce",1.2,"Oh ! Un mur ! On en fait le tour !","happy","sparkle")]],opp:[[$e("sway",1.4,"Hmm\u2026 calmement, calmement.","neutral")]]},maladroit:{pro:[[$e("trip",1.5,"Boum ! Je n'ai pas vu le mur !","surprised","stars")]],opp:[[$e("nod",1.3,"Obstacle rep\xE9r\xE9, je le contourne.","neutral")]]},bougon:{pro:[[$e("stomp",1.5,"Pfff ! Qui a mis \xE7a l\xE0 ?!","grumpy","anger")]],opp:[[$e("bow",1.3,"Pardon, mur, je ne voulais pas te d\xE9ranger.","happy")]]},curieux:{pro:[[$e("poke",1.4,"Oh, c'est quoi ce truc ?","surprised","sparkle")]],opp:[[$e("lookaround",1.5,"Je regarde comment passer.","neutral")]]}},error:{base:[[$e("oops",1.4,"Oups, il y a une erreur dans mon programme.","surprised","sweat")]],jovial:{pro:[[$e("wave",1.5,"Pas grave ! On r\xE9essaie !","happy","hearts")]],opp:[[$e("yawn",1.6,"Hmm\u2026 on r\xE9essaiera plus tard.","neutral")]]},maladroit:{pro:[[$e("wobble",1.6,"Encore une gaffe ! Hihi.","surprised","sweat")]],opp:[[$e("nod",1.4,"Je corrige \xE7a tout de suite.","neutral")]]},bougon:{pro:[[$e("grumble",1.6,"Grrr\u2026 encore une erreur !","grumpy","anger")]],opp:[[$e("shy",1.6,"Ce n'est rien, on y arrivera ensemble.","happy","hearts")]]},curieux:{pro:[[$e("inspect",1.8,"Int\xE9ressant\u2026 qu'est-ce qui a bloqu\xE9 ?","surprised","sparkle")]],opp:[[$e("lookaround",1.6,"Relisons doucement.","neutral")]]}},success:{base:[[$e("cheer",1.8,"Bravo ! On a r\xE9ussi !","happy","stars")]],jovial:{pro:[[$e("dance",2.2,"On a r\xE9ussi ! On danse !","happy","note")]],opp:[[$e("sway",1.8,"Voil\xE0. C'est bien.","happy","sparkle")]]},maladroit:{pro:[[$e("cheer",1.4,"Ouiii ! Euh\u2026 o\xF9 est ma jambe ?","happy","stars"),$e("trip",1.4,"A\xEFe ! Mais on a r\xE9ussi !","happy","sparkle")]],opp:[[$e("salute",1.6,"Ex\xE9cution parfaite.","happy","sparkle")]]},bougon:{pro:[[$e("grumble",1.2,"Pfff\u2026 pas mal, je suppose.","grumpy","anger"),$e("shy",1.6,"\u2026en fait, je suis tr\xE8s content !","happy","hearts")]],opp:[[$e("bow",1.6,"Merci mille fois !","happy","hearts")]]},curieux:{pro:[[$e("peek",1.6,"\xC7a marche ! Je veux le refaire !","happy","stars")]],opp:[[$e("nod",1.4,"R\xE9sultat v\xE9rifi\xE9.","happy")]]}}};function nr(){return sn("bougon")>.6?"neutral":sn("jovial")>.15||tr("bougon")>.3?"happy":"neutral"}function e0(n){let e=n.reduce((i,s)=>i+s[0],0),t=Math.random()*e;for(let[i,s]of n)if(t-=i,t<=0)return s;return n[n.length-1][1]}var Lu=n=>n[Math.floor(Math.random()*n.length)];function Gd(n){return n[n.length-1].mood==="grumpy"?n.concat([$e("shy",1.5,"\u2026pardon, je suis un peu grognon.","happy","hearts")]):n}function t0(){let n=[[.12,null]];for(let t of qr)n.push([sn(t),[t,"pro"]]),n.push([tr(t)*.7,[t,"opp"]]);let e=e0(n);return Gd(Lu(e?gM[e[0]][e[1]]:xM))}function n0(n){let e=vM[n],t=[[.15,null]];for(let r of qr)t.push([sn(r),[r,"pro"]]),t.push([tr(r)*.7,[r,"opp"]]);let i=e0(t),s=Lu(i?e[i[0]][i[1]]:e.base);return Gd(s)}function Vd(){let n=qr.map(e=>{let t=Ce.pers[e];return Math.abs(t-50)<10?null:t>50?`${Ms[e].icon} ${Ms[e].label}`:`${Ms[e].oppIcon} ${Ms[e].opp}`}).filter(Boolean);return n.length?n.join(" \xB7 "):"\u{1F60A} \xC9quilibr\xE9"}var Gu=!1;try{Gu=!!localStorage.getItem("robolabo_v2")}catch{}xm();for(let n of[0,1])Un.i=n,Ed(Ce,Qe,Co,Rt.kid);Un.i=0;document.body.classList.toggle("kid",Rt.kid);var rn;try{rn=new ou({antialias:!0})}catch(n){throw document.body.insertAdjacentHTML("beforeend",`<div id="fail">\u{1F622} Ton appareil n'arrive pas \xE0 afficher la 3D.<br>Mets \xE0 jour ton navigateur ou ta carte graphique.</div>`),n}rn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));rn.shadowMap.enabled=!0;rn.shadowMap.type=gc;X("#stage").appendChild(rn.domElement);var hn=new zs;hn.background=new Ze("#bcd2f0");hn.fog=new La("#d9e6fb",55,150);try{let n=new Vr(rn);hn.environment=n.fromScene(new Tu,.04).texture,hn.environmentIntensity=.55}catch{}var ir=[new vn(55,1,.1,200),new vn(55,1,.1,200)];ir[0].layers.enable(1);ir[1].layers.enable(2);var el=n=>tn.split?{x:n?Math.floor(innerWidth/2):0,w:n?innerWidth-Math.floor(innerWidth/2):Math.floor(innerWidth/2),h:innerHeight}:{x:0,w:innerWidth,h:innerHeight};function Vu(){rn.setSize(innerWidth,innerHeight),ir.forEach((n,e)=>{let t=el(e);n.aspect=t.w/t.h,n.updateProjectionMatrix()}),ii&&ii.setSize(innerWidth,innerHeight)}var ii=null,ta=null,_M=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<700,jo=()=>Rt.quality||(_M?"low":"high");function Wu(){if(ii=null,jo()==="high"&&!tn.split)try{let t=new Jt(innerWidth,innerHeight,{type:ln,samples:4});ii=new Au(rn,t),ii.addPass(new Ru(hn,ir[0])),ii.addPass(new ea(new pe(innerWidth,innerHeight),.55,.45,1.45)),ta=new Qr({uniforms:{tDiffuse:{value:null},sat:{value:1},con:{value:1},vig:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float sat; uniform float con; uniform float vig; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722)); c.rgb = mix(vec3(l), c.rgb, sat); c.rgb = (c.rgb - 0.18) * con + 0.18; float d = distance(vUv, vec2(0.5)); c.rgb *= 1.0 - vig * smoothstep(0.35, 0.85, d); gl_FragColor = c; }"}),ii.addPass(ta),ii.addPass(new Cu),ii.setSize(innerWidth,innerHeight)}catch{ii=null}let n=jo()==="high";Zd.intensity=n?.62:1.1,_i.intensity=n?.85:1.4,hn.environmentIntensity=n?.35:.55;for(let t of Yt.glowList||[])t.m.emissiveIntensity=t.base*(n?3.2:1);yM();let e=X("#btnQual");e&&(e.textContent=jo()==="high"?"\u2728 Graphismes : beaux":"\u{1F343} Graphismes : l\xE9gers")}var r0=()=>Rt.style||"real";function yM(){let n=r0()==="real",e=jo()==="high";rn.toneMapping=n?Ws:jn,rn.toneMappingExposure=n?1.05:1;let t={};for(let s of Yt.matList||[])s.m.color.copy(s.c),n&&(s.m.color.getHSL(t),s.m.color.setHSL(t.h,t.s*.5,t.l*.93));hn.background.set(n?"#7f93ad":"#bcd2f0"),hn.fog.color.set(n?"#9fb0c6":"#d9e6fb"),n?(Zd.intensity=e?.5:.85,_i.color.set("#fff1e0"),hn.environmentIntensity=e?.3:.45):_i.color.set("#ffffff"),ta&&(ta.uniforms.sat.value=n?.82:1,ta.uniforms.con.value=n?1.12:1,ta.uniforms.vig.value=n?.35:0),hn.traverse(s=>{s.material&&(Array.isArray(s.material)?s.material:[s.material]).forEach(r=>r.needsUpdate=!0)});let i=X("#btnStyle");i&&(i.textContent=n?"\u{1F3AC} Style : r\xE9aliste":"\u{1F9F8} Style : mignon")}addEventListener("resize",Vu);Vu();var Zd=new to(16777215,16766704,1.1);hn.add(Zd);var _i=new ro(16777215,1.4);_i.castShadow=!0;_i.shadow.mapSize.set(2048,2048);Object.assign(_i.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:60});_i.shadow.bias=-5e-4;hn.add(_i);hn.add(_i.target);var Yt=Em(hn);Wu();{let n=X("#btnStyle");n&&(n.onclick=()=>{Rt.style=r0()==="real"?"cute":"real",vt(),location.reload()})}{let n=X("#btnQual");n&&(n.onclick=()=>{Rt.quality=jo()==="high"?"low":"high",vt(),Wu()})}Km(hn);var{colliders:Yd,spots:bM}=Yt,Cs=n=>tn.split?[[-1.4,.9],[1.4,.9]][n]:[0,0],MM=n=>Object.assign({x:0,z:0,yaw:Math.PI,y:0,speed:0,drove:!1,phase:0,battery:1,idle:0,mood:"happy",rig:null,gag:null,blink:0,nextBlink:2,say:null,stumble:12,bump:0,lastStepMsg:-99,emptyWarn:!1,perf:null,auto:null,blockT:0,reactCd:0},{x:Cs(n)[0],z:Cs(n)[1]}),qt=[0,1].map(n=>({i:n,R:MM(n),cam:ir[n],camPos:new z(0,3,7),camTarget:new z(0,1,0),vOff:{x:0,y:0},mode:"title",codeOpen:!1,evoOpen:!1,orbit:.6,camYaw:Math.PI,camOff:0,dragging:!1,nearSpot:null,task:null,once:!1,pad:{x:0,y:0,a:!1,x2:!1,y2:!1},ui:null})),a0=n=>({hint:X("#hint"+n),btnUse:X("#btnUse"+n),battFill:X("#battFill"+n),hudName:X("#hudName"+n),stars:X("#stars"+n),badges:X("#badges"+n),bubble:X("#bubble"+n)});qt[0].ui=a0("");qt[1].ui=a0("2");var wt,V,na,Xd,qd,ss,Rn,bi,ri,sa,Fi,si,ra,Ps,An,qn,vi;function o0(n){wt=n,Un.i=n.i,V=n.R,na=n.cam,Xd=n.camPos,qd=n.camTarget,ss=n.vOff,Rn=n.mode,bi=n.codeOpen,ri=n.evoOpen,sa=n.orbit,Fi=n.camYaw,si=n.camOff,ra=n.dragging,Ps=n.nearSpot,An=n.task,qn=n.ui,vi=n.pad}function Xu(){wt.mode=Rn,wt.codeOpen=bi,wt.evoOpen=ri,wt.orbit=sa,wt.camYaw=Fi,wt.camOff=si,wt.dragging=ra,wt.nearSpot=Ps,wt.task=An}function tl(n){wt&&wt.i===n||(wt&&Xu(),o0(qt[n]))}function Ot(n,e){let t=wt.i;tl(n);try{return e()}finally{tl(t)}}o0(qt[0]);var la=()=>tn.split?[0,1]:[0];function $n(){return Xu(),qt.findIndex(n=>la().includes(n.i)&&(n.mode==="builder"||n.codeOpen||n.evoOpen))}function sr(n){V.mood=n;let e=Td[n]||"#5ee9ff";V.rig.ledMat.color.set(e),V.rig.ledMat.emissive.set(e),V.rig.face.update(n,1,0,0)}function ca(){V.rig&&hn.remove(V.rig.root),V.rig=Mm(Ce),hn.add(V.rig.root),V.perf=gi(Ce),sr(nr())}ca();function as(n,e=2.5){V.say={text:n,t:e},qn.bubble.textContent=n}function yi(n){V.gag||(V.gag={segs:n||t0(),i:0,t:0},l0())}function l0(){let n=V.gag.segs[V.gag.i];sr(n.mood),as(n.say,n.d+.3),n.fx&&Ko(n.fx,V.x,V.rig.height*.9+V.y,V.z,n.fx==="hearts"||n.fx==="stars"?5:3)}function SM(n,e){let t=V.gag;if(!t)return;let i=t.segs[t.i];t.t+=n,Ym[i.p](Gn(t.t/i.d,0,1),e),t.t>=i.d&&(t.i++,t.t=0,t.i>=t.segs.length?(V.gag=null,sr(nr())):l0())}function Uu(n){Rt.kid&&n==="error"&&(n="obstacle"),!(Rn!=="play"&&!(bi||ri))&&(V.reactCd>0&&n==="obstacle"||(V.reactCd=3,V.gag=null,yi(n0(n))))}var $d=0,Fu=0,ia=new z,On={},aa={x:0,y:0},EM=n=>n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"),c0="ontouchstart"in window||navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches;c0&&document.body.classList.add("touch");var Qo=()=>Rn==="builder"||bi||ri;var u0=()=>!X("#mg").classList.contains("hidden"),h0=()=>u0()&&$n()===wt.i,Ou=()=>es[Ce.chassis].canStep;function Jd(n,e){let t=V.x,i=V.z;V.x+=Math.sin(V.yaw)*n,V.z+=Math.cos(V.yaw)*n;let s=pu(V,Yd,Ou()),r=Math.hypot(V.x-t,V.z-i)*Math.sign(n);V.phase+=Math.abs(r)*3.2;for(let a of V.rig.parts.wheels)a.rotation.x+=r/V.rig.wheelR;return V.speed=Zs(V.speed,r/Math.max(e,.001),.4),V.drove=!0,Math.abs(r)>5e-4&&(V.battery=Math.max(0,V.battery-e/(Math.max(5,V.perf.autonomy)*60/12))),s&&!Ou()&&performance.now()/1e3-V.lastStepMsg>7&&(V.lastStepMsg=performance.now()/1e3,as("Les roues ne passent pas la marche ! Il me faudrait des chenilles ou des jambes\u2026",4)),Math.abs(r)}var TM=()=>Yt.heightAt(V.x,V.z,V.y,Ou()),d0=()=>V.battery>0?1:.25;function wM(n){let e=!tn.split||wt.i===0,t=!tn.split||wt.i===1,i=wt.i===0?aa.x:0,s=wt.i===0?aa.y:0,r=e&&(On.z||On.w)||t&&On.arrowup,a=e&&On.s||t&&On.arrowdown,o=e&&(On.q||On.a)||t&&On.arrowleft,c=e&&On.d||t&&On.arrowright,l=Gn((r?1:0)-(a?.6:0)-s-vi.y,-.6,1),u=Gn((o?1:0)-(c?1:0)-i-vi.x,-1,1);V.yaw+=u*n*2.4;let h=0;Math.abs(l)>.05&&(h=Jd(l*V.perf.speed*d0()*n,n)),V.battery<=0&&!V.emptyWarn&&(V.emptyWarn=!0,as("Batterie vide ! Retourne sur la plateforme de l'atelier pour recharger.",4)),V.battery>.2&&(V.emptyWarn=!1);let d=Math.abs(l)*V.perf.speed*n;return d>.02&&h<d*.3&&l>.3?(V.blockT+=n,V.blockT>.4&&(V.blockT=0,V.bump=.4,Uu("obstacle"))):V.blockT=0,sn("maladroit")>.25&&Math.abs(l)>.3&&(V.stumble-=n,V.stumble<0&&(V.stumble=Zs(50,12,sn("maladroit"))*(.7+Math.random()*.6),yi([{p:"trip",d:1.6,say:"Oups !",mood:"surprised",fx:"stars"},{p:"shy",d:1.2,say:"Hihi, \xE7a va !",mood:"happy",fx:"hearts"}]))),Math.abs(l)>.05||Math.abs(u)>.05}function AM(){let n=sn("curieux"),e=sn("maladroit"),t=.35+sn("jovial")+tr("jovial")*.5,i=[[n,"explore"],[e,"betise"],[t,"gag"]],s=i.reduce((c,l)=>c+l[0],0),r=Math.random()*s,a="gag";for(let[c,l]of i)if(r-=c,r<=0){a=l;break}if(a==="gag"||!Yt.props.length){yi();return}let o=Yt.props.slice().sort((c,l)=>Math.hypot(c.x-V.x,c.z-V.z)-Math.hypot(l.x-V.x,l.z-V.z)).slice(0,3)[Math.floor(Math.random()*3)]||Yt.props[0];V.auto={kind:a,prop:o,t:0},as(a==="explore"?"Oh, qu'est-ce que c'est ?":"H\xE9, je vais ranger \xE7a\u2026 \u{1F607}",2)}function RM(n){let e=V.auto,t=e.prop;e.t+=n;let i=t.x-V.x,s=t.z-V.z,r=Math.hypot(i,s),a=Math.atan2(i,s),o=yd(V.yaw,a);if(V.yaw+=Gn(o,-n*2.4,n*2.4),r>1.12&&Math.abs(o)<.7&&Jd(Math.min(V.perf.speed*.55*n,r-1),n),(r<=1.15||e.t>14)&&(V.auto=null,r<=1.3)){let c=i/(r||1),l=s/(r||1);e.kind==="explore"?(t.vx+=c*2.2,t.vz+=l*2.2,yi([{p:"poke",d:1.4,say:"Oh ! \xC7a bouge !",mood:"surprised",fx:"sparkle"},{p:"inspect",d:1.6,say:"Fascinant\u2026",mood:"surprised",fx:"stars"}])):(t.vx+=c*5,t.vz+=l*5,yi([{p:"trip",d:1.6,say:"Oups ! Je l'ai fait tomber\u2026",mood:"surprised",fx:"sweat"},{p:"shy",d:1.6,say:"Pardon ! Je vais le remettre.",mood:"happy",fx:"hearts"}]))}}ut.playAction=n=>new Promise(e=>{if(An){let i=An.res;An=null,i()}let t={a:n,res:e,t:0,remain:0,dir:1};n.t==="move"?(t.remain=n.n,t.dir=n.name==="reculer"?-1:1):n.t==="turn"?(t.remain=Math.PI/2,t.dir=n.dir):n.t==="wait"?t.t=n.s:n.t==="say"?(as(n.text,2.4),t.t=2.4):n.t==="gag"&&(V.gag=null,yi()),An=t});ut.cancelAction=()=>{if(An){let n=An.res;An=null,n()}};function CM(n){let e=An,t=e.a,i=()=>{t.x!==void 0&&(V.x=t.x,V.z=t.z,V.yaw=t.yaw),t.blocked&&(V.bump=.45,V.reactCd=0,Uu("obstacle"));let s=e.res;An=null,s()};if(t.t==="move"){let s=Math.min(e.remain,2.6*d0()*n);Jd(s*e.dir,n),e.remain-=s,e.remain<=.001&&i()}else if(t.t==="turn"){let s=Math.min(e.remain,3.2*n);V.yaw+=s*e.dir,e.remain-=s,e.remain<=.001&&i()}else t.t==="wait"||t.t==="say"?(e.t-=n,e.t<=0&&i()):t.t==="gag"&&V.gag||i()}Object.assign(ut,{rebuildRobot:ca,refreshMood:()=>sr(nr()),cheer:()=>Uu("success"),tryGag:()=>{V.auto=null,yi()},say:as,react:Uu,refreshStars:()=>{qn.stars.textContent=gm()},persChanged:n=>{V.gag||sr(nr());let e=X("#persSum");e&&(e.textContent="Caract\xE8re actuel : "+Vd()),n&&!V.gag&&!An&&yi()},worldSnapshot:()=>({x:V.x,z:V.z,yaw:V.yaw,colliders:Yd,canStep:Ou()}),resetPos:()=>{ut.cancelAction(),V.x=2.6,V.z=-10,V.yaw=Math.PI,si=0},openTerminal:()=>ku(),closeTerminal:()=>qu(),openEvolution:()=>p0(),closeEvo:()=>$u()});function ua(n){Rn=n,Is(),n!=="play"&&qn.hint.classList.add("hidden"),n==="play"&&(qn.hudName.textContent=Ce.name||"Robot",Kd())}function Is(){setTimeout(()=>m0(),0),Xu();let n=tn.split,e=$n();X("#splash").classList.toggle("hidden",qt[0].mode!=="title"),X("#builder").classList.toggle("hidden",!la().some(s=>qt[s].mode==="builder")),X("#hud").classList.toggle("hidden",qt[0].mode!=="play"),X("#hud2").classList.toggle("hidden",!(n&&qt[1].mode==="play")),document.body.classList.toggle("split",n);for(let s of["#builder","#codePanel","#evo","#mg"]){let r=X(s);r.classList.remove("p0","p1"),n&&e>=0&&r.classList.add("p"+e)}document.body.classList.toggle("kid",e>=0?Pt[e].kid:n?!1:Pt[0].kid);let t=X("#keysHint");t&&(t.textContent=n?"J1 : ZQSD \xB7 Espace blague \xB7 E interagir   |   J2 : fl\xE8ches \xB7 Maj droite blague \xB7 Entr\xE9e interagir":"ZQSD / fl\xE8ches : bouger \xB7 Espace : blague \xB7 E : interagir \xB7 glisser : cam\xE9ra \xB7 manette : stick + A");let i=X("#btnSplit");i&&(i.textContent=n?"\u{1F464} Jouer seul":"\u{1F465} Jouer \xE0 2")}function Kd(){ut.refreshStars(),qn.badges.classList.toggle("hidden",Rt.kid),qn.badges.textContent=Object.keys(Qi).filter(n=>Qe.badges.includes(n)).map(n=>Qi[n].icon).join(" ")||"\u{1F3C5} \u2014",qn.badges.title="Tes brevets"}function jd(){let n=$n();return n>=0&&n!==wt.i?(Zt("L'autre joueur utilise un panneau. Attends qu'il ait fini \u{1F609}",3e3),!1):!0}function rs(n){jd()&&(bi&&qu(),ri&&$u(),ut.cancelAction(),Rn==="title"&&(V.x=Cs(wt.i)[0],V.z=Cs(wt.i)[1],V.yaw=Math.PI),V.gag=null,sr(nr()),V.perf=gi(Ce),Cm(n,()=>{V.perf=gi(Ce)}),ua("builder"))}function f0(){if(!gi(Ce).ok)return;Ce.name.trim()||(Ce.name="Bolt"),V.gag=null,V.perf=gi(Ce),sr(nr()),vt(),ua("play"),Fi=V.yaw,si=0,wt.once||(wt.once=!0,Zt("Explore le labo ! La salle de programmation est au nord \u{1F9ED} (\u2753 pour l'aide)",6500)),as(`Salut, je suis ${Ce.name} !`,3);let n=Bu.shift();n!==void 0&&setTimeout(()=>Ot(n,()=>rs("outside")),400)}var Bu=[];function ku(){jd()&&(ri&&$u(),bi=!0,Is(),(V.z>-9||Math.hypot(V.x-0,V.z+17.9)<3.5)&&(ut.resetPos(),ku.told||(ku.told=!0,Zt("Ton robot est replac\xE9 sur la piste d'essai \u{1F4CD} (le bouton \u{1F4CD} le replace quand tu veux).",5e3))),Fm())}function qu(){bi=!1,Om(),Is()}function p0(){jd()&&(bi&&qu(),ri=!0,Is(),$m())}function $u(){ri=!1,Zm(),Kd(),Is()}function Zu(){if(Rn!=="play"||!Ps||bi||ri||h0())return;let n=Ps.type;n==="terminal"?ku():n==="evolve"?p0():n==="pad"?rs("outside"):n==="bench"?rs("inside"):n==="update"&&LM(Ps)}var PM=["Une mise \xE0 jour (firmware) corrige des bogues ou ajoute des fonctions sans changer les pi\xE8ces du robot.","Une version \xAB v1.2 \xBB : le 1 = grosse version, le 2 = petite am\xE9lioration.","Un bogue (bug), c'est une erreur dans un programme. Beaucoup de mises \xE0 jour servent \xE0 les corriger.","En intelligence artificielle, on met \xE0 jour le \xAB mod\xE8le \xBB quand on lui apprend de nouvelles choses.","Un capteur donne des mesures (distance, toucher) ; c'est le programme qui d\xE9cide quoi en faire."],IM=["Une mise \xE0 jour, c'est comme donner une nouvelle astuce au robot \u2728","Les robots ont un cerveau qui suit des ordres, un peu comme une recette \u{1F370}","Le capteur de distance voit les murs, comme les yeux d'une chauve-souris \u{1F987}","Les moteurs font tourner les roues et les rails \u2699\uFE0F"],Wd=0;function LM(n){if(V.gag||An)return;V.battery=1,Wd++;let e=Rt.kid?IM:PM;yi([{p:"spin",d:1.8,say:`Mise \xE0 jour v1.${Wd}\u2026 installation !`,mood:"surprised",fx:"sparkle"},{p:"cheer",d:1.5,say:"Je me sens plus malin !",mood:"happy",fx:"stars"}]),Zt("\u2B06\uFE0F "+e[(Wd-1)%e.length],7e3)}var Yu=()=>{Rn==="play"&&!V.gag&&!An&&yi()};X("#btnStart").onclick=()=>Ot(0,()=>{Jr(),Gu?(ua("play"),Fi=V.yaw,as(`Re-salut, c'est ${Ce.name} !`,3)):rs("outside")});X("#btnStart2").onclick=()=>{Jr(),tf()};X("#btnSplit").onclick=()=>{tn.split?b0():tf()};X("#btnEdit").onclick=()=>Ot(0,()=>{Jr(),rs("outside")});X("#btnReset").onclick=()=>{if(confirm("Effacer ta partie (robot, brevets, \xE9toiles, missions, programme) et recommencer \xE0 z\xE9ro ?")){vm(),Gu=!1,Yt.resetStars();for(let n of la())Ot(n,()=>{ca(),ut.refreshStars()});Zt("Nouvelle partie !")}};X("#btnOk").onclick=f0;X("#btnRobot").onclick=()=>Ot(0,()=>rs("outside"));X("#btnRobot2").onclick=()=>Ot(1,()=>rs("outside"));X("#btnHelp").onclick=()=>X("#help").classList.toggle("hidden");X("#helpClose").onclick=()=>X("#help").classList.add("hidden");X("#btnGag").onclick=()=>Ot(0,Yu);X("#btnUse").onclick=()=>Ot(0,Zu);X("#btnGag2").onclick=()=>Ot(1,Yu);X("#btnUse2").onclick=()=>Ot(1,Zu);function Qd(n,e){Rt.kid=n;{let t=$n();(t<0||t===wt.i)&&Ts(!0)}if(n){for(let t of["speaker","dist"])Ce.modules.includes(t)||Ce.modules.push(t);Js(Ce,Qe,!0,null)}else Ed(Ce,Qe,Co,!1),gi(Ce).ok||Js(Ce,Qe,!1,null);ca(),vt(),Is(),Ju(),e||Zt(n?"\u{1F9D2} Mode enfant : tout est en images, et les pi\xE8ces s'arrangent toutes seules !":"\u{1F9D1} Mode adulte : vrai Python et vraie \xE9lectricit\xE9. Les brevets d\xE9bloquent les pi\xE8ces.",5e3)}function m0(){document.querySelectorAll(".modeSwitch").forEach(n=>{let e=n.dataset.p!==void 0?+n.dataset.p:$n()>=0?$n():0;n.textContent=Pt[e].kid?"\u{1F9D1} Passer en mode adulte":"\u{1F9D2} Passer en mode enfant"})}function Ju(){m0(),Kd(),Rn==="builder"&&Pm(),bi&&Fd(),ri&&qm()}ut.toggleKid=()=>Qd(!Rt.kid);document.addEventListener("click",n=>{let e=n.target.closest(".modeSwitch");if(!e)return;let t=e.dataset.p!==void 0?+e.dataset.p:$n()>=0?$n():0;Ot(t,()=>Qd(!Rt.kid))});if(Rt.kid){for(let n of["speaker","dist"])Ce.modules.includes(n)||Ce.modules.push(n);Js(Ce,Qe,!0,null),ca()}function ef(n){let e=X("#persPanel"),t=n!==void 0?n:e.classList.contains("hidden");e.classList.remove("p0","p1"),tn.split&&e.classList.add("p"+wt.i),e.classList.toggle("hidden",!t),t&&(X("#persName").textContent=Ce.name||"Robot",X("#persBody").innerHTML=Pd(),X("#persSum").textContent="Caract\xE8re actuel : "+Vd())}X("#btnPers").onclick=()=>Ot(0,()=>ef());X("#btnPers2").onclick=()=>Ot(1,()=>ef());X("#persClose").onclick=()=>ef(!1);X("#kidPos").onclick=()=>Ot($n()>=0?$n():0,()=>ut.resetPos());Im();Bm();var Du=(n,e)=>{!la().includes(n)||u0()&&$n()===n||Ot(n,()=>e==="gag"?Yu():Zu())};addEventListener("keydown",n=>{if(EM(n.target))return;let e=n.key.toLowerCase();On[e]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(e)&&n.preventDefault(),e===" "&&Du(0,"gag"),e==="e"&&Du(0,"act"),tn.split&&((n.code==="ShiftRight"||n.code==="Numpad0")&&Du(1,"gag"),(n.code==="Enter"||n.code==="NumpadEnter")&&Du(1,"act")),e==="f11"&&window.roboApp&&(n.preventDefault(),window.roboApp.fullscreen())});addEventListener("keyup",n=>{On[n.key.toLowerCase()]=!1});addEventListener("blur",()=>{for(let n in On)On[n]=!1});var nl=rn.domElement,zu=!1;nl.addEventListener("pointerdown",n=>{Fu=tn.split&&n.clientX>innerWidth/2?1:0,zu=!0,Ot(Fu,()=>{ra=!0}),$d=n.clientX,nl.setPointerCapture(n.pointerId)});nl.addEventListener("pointermove",n=>{if(!zu)return;let e=n.clientX-$d;$d=n.clientX,Ot(Fu,()=>{Rn==="play"?si=Gn(si-e*.008,-Math.PI,Math.PI):sa-=e*.01})});var g0=()=>{zu&&(zu=!1,Ot(Fu,()=>{ra=!1}))};nl.addEventListener("pointerup",g0);nl.addEventListener("pointercancel",g0);var oa=X("#joy"),x0=X("#knob"),Hu=null;function v0(n){let e=oa.getBoundingClientRect(),t=(n.clientX-(e.left+e.width/2))/(e.width/2),i=(n.clientY-(e.top+e.height/2))/(e.height/2),s=Math.hypot(t,i);s>1&&(t/=s,i/=s),aa.x=Math.abs(t)<.15?0:t,aa.y=Math.abs(i)<.15?0:i,x0.style.transform=`translate(calc(-50% + ${t*38}px), calc(-50% + ${i*38}px))`}oa.addEventListener("pointerdown",n=>{Hu=n.pointerId,oa.setPointerCapture(n.pointerId),v0(n)});oa.addEventListener("pointermove",n=>{n.pointerId===Hu&&v0(n)});var _0=n=>{n.pointerId===Hu&&(Hu=null,aa.x=aa.y=0,x0.style.transform="translate(-50%,-50%)")};oa.addEventListener("pointerup",_0);oa.addEventListener("pointercancel",_0);function DM(){let n=navigator.getGamepads?Array.from(navigator.getGamepads()||[]).filter(e=>e&&e.connected):[];for(let e of la()){let t=qt[e].pad;t.x=t.y=0;let i=n[e];i&&Ot(e,()=>{let s=o=>Math.abs(o)<.2?0:o;vi.x=s(i.axes[0]||0),vi.y=s(i.axes[1]||0);let r=s(i.axes[2]||0);r&&Rn==="play"&&(si=Gn(si-r*.05,-Math.PI,Math.PI));let a=o=>!!(i.buttons[o]&&i.buttons[o].pressed);a(0)&&!vi.a&&Zu(),vi.a=a(0),(a(1)||a(2))&&!vi.x2&&Yu(),vi.x2=a(1)||a(2),a(3)&&!vi.y2&&Rn==="play"&&!Qo()&&rs("outside"),vi.y2=a(3)})}}var i0=new oo;function NM(n,e){let t={y:0,rx:0,ry:0,rz:0,hrx:0,hry:0,hrz:0,ant:0,sy:0,arm:0,armL:0,armR:0,eye:1,blush:0},i=qn.bubble;if(V.drove=!1,V.reactCd=Math.max(0,V.reactCd-n),Rn==="play"){let c=!1;if(An?CM(n):!V.gag&&!h0()&&!ri&&(c=wM(n),c&&(V.auto=null),V.auto&&RM(n)),Math.hypot(V.x,V.z)<1.8&&(V.battery=Math.min(1,V.battery+n*.25)),!V.drove&&!V.gag&&!An&&!V.auto&&!Qo()){V.idle+=n;let f=Gn(Math.max(sn("curieux"),sn("maladroit"),sn("jovial")),0,1);V.idle>Zs(26,8,f)&&(V.idle=-Math.random()*4,AM())}else V.drove&&(V.idle=0);let l=null,u=1e9;for(let f of bM){let p=Math.hypot(V.x-f.x,V.z-f.z);p<f.r&&p<u&&(f.lvl===void 0||Math.abs((V.y||0)-f.lvl)<1.6)&&(l=f,u=p)}Ps=l;let h=qn.hint;if(l&&!Qo()){let f=Rt.kid&&l.kid?l.kid:typeof l.text=="function"?l.text():l.text;h.classList.remove("hidden"),h.innerHTML=`<b>${l.title}</b>${f}${l.hint?`<br><small>${c0?"Appuie sur le bouton":"Appuie sur E"} : ${l.hint}</small>`:""}`}else h.classList.add("hidden");let d=qn.btnUse;l&&l.hint&&!Qo()?(d.classList.remove("hidden"),d.textContent=l.hint):d.classList.add("hidden"),qn.battFill.style.width=V.battery*100+"%",qn.battFill.style.background=V.battery>.3?"var(--ok)":V.battery>.1?"var(--sun)":"var(--bad)",Yt.updateStars(n,e,V,f=>{Qe.collected.push(f.id),vt(),ut.refreshStars(),Ko("stars",V.x,1.2+V.y,V.z,8),Zt(`\u2B50 \xC9toile trouv\xE9e ! (${Qe.collected.length}/${Yt.stars.length} dans le labo)`,3500)},wt.i),Yt.updateProps(n,V),Yt.updatePickups(n,e,V,f=>{Qe.found.push(f.id),vt(),Ko("sparkle",V.x,1.3+V.y,V.z,8),Zt(Rt.kid?`\u{1F381} Tu as trouv\xE9 : ${f.name} !`:`\u{1F381} Pi\xE8ce trouv\xE9e : ${f.name} ! Va \xE0 l'\xE9tabli pour l'installer (si ton brevet le permet).`,6e3),V.gag=null,yi([{p:"cheer",d:1.6,say:`J'ai trouv\xE9 : ${f.name} !`,mood:"happy",fx:"stars"}])},wt.i),Ps&&Ps.type==="charge"&&V.battery<1&&(V.battery=Math.min(1,V.battery+n*.45),Math.random()<n*6&&Ko("sparkle",V.x,1+V.y,V.z,1))}V.drove||(V.speed*=.8),V.y=Zs(V.y,TM(),Math.min(1,n*10));let s=Gn(Math.abs(V.speed)/3,0,1);if(V.rig.parts.legs.forEach((c,l)=>{c.rotation.x=Math.sin(V.phase+(l?Math.PI:0))*.6*s}),Ce.chassis==="legs"&&(t.y+=Math.abs(Math.sin(V.phase))*.05*s),t.sy+=Math.sin(e*2)*.012,!V.gag){let c=sn("jovial"),l=tr("jovial"),u=sn("bougon"),h=sn("curieux"),d=tr("curieux"),f=sn("maladroit");t.y+=Math.abs(Math.sin(e*3))*.035*c,t.arm+=Math.sin(e*2)*.12*c,t.sy+=Math.sin(e*1.2)*.02*l,t.hrx+=.14*u,t.arm-=.15*u,t.hrz+=Math.sin(e*.7)*.15*h,t.hry+=Math.sin(e*.45)*.35*h,t.hry+=Math.sin(e*.3)*.08*d,t.rz+=Math.sin(e*1.3)*.035*f}V.bump>0&&(V.bump-=n,t.rz+=Math.sin(e*60)*.2*V.bump,t.rx-=.2*V.bump),SM(n,t);let r=V.rig;r.root.position.set(V.x,0,V.z),r.root.rotation.y=V.yaw,r.model.position.y=V.y+t.y,r.model.rotation.set(t.rx,t.ry,t.rz),r.model.scale.set(1-t.sy*.5,1+t.sy,1-t.sy*.5),r.head.rotation.set(t.hrx,t.hry,t.hrz),r.ant.rotation.z=t.ant+Math.sin(e*3)*.08,r.parts.arms.forEach((c,l)=>{c.rotation.z=c.userData.base+(t.arm+(l?t.armR:t.armL))*(l?1:-1)}),V.nextBlink-=n;let a=1;V.nextBlink<0&&(V.blink=.14,V.nextBlink=2+Math.random()*3),V.blink>0&&(V.blink-=n,a=.1);let o=Math.sin(e*.9)*sn("curieux")+(V.gag?0:Math.sin(e*.35)*.3*sn("curieux"));r.face.update(V.mood,a*Gn(t.eye,.05,1.3),Gn(o,-1,1),t.blush+(V.mood==="happy"?.25*sn("jovial"):0)),V.say&&(V.say.t-=n,V.say.t<=0?(V.say=null,i.classList.add("hidden")):(ia.set(V.x,r.height+V.y,V.z).project(na),ia.z<1?(i.classList.remove("hidden"),i.style.left=el(wt.i).x+(ia.x+1)/2*el(wt.i).w+"px",i.style.top=(1-ia.y)/2*innerHeight+"px"):i.classList.add("hidden")))}function UM(n,e){jm(n),Yt.animate(n,e);for(let t of Yt.spinners)t.o.rotation[t.axis]+=n*t.s;Yt.padRing.position.y=.12+Math.sin(e*2)*.03,Yt.termGlow.scale.setScalar(1+Math.sin(e*3)*.04),Yt.benchGlow.scale.setScalar(1+Math.sin(e*3+1)*.04),Yt.flag.rotation.y=Math.sin(e*3)*.2,Yt.evoOrb.scale.setScalar(1+Math.sin(e*3)*.08)}function FM(n){let e=el(wt.i),t=e.w,i=e.h,s=t>i*1.05&&t>760,r=0,a=0;Rn==="title"?s?r=-.17*t:a=-.2*i:Qo()&&(s?r=.19*t:a=.24*i),ss.x=Zs(ss.x,r,Math.min(1,n*4)),ss.y=Zs(ss.y,a,Math.min(1,n*4)),Math.abs(ss.x)<.5&&Math.abs(ss.y)<.5?na.clearViewOffset():na.setViewOffset(t,i,ss.x,ss.y,t,i);let o,c,l,u,h,d;if(Rn==="play")ra||(si*=1-Math.min(1,n*.8)),Fi+=yd(Fi,V.yaw+si)*Math.min(1,n*3),o=V.x-Math.sin(Fi)*5.4,c=V.y+3.5,l=V.z-Math.cos(Fi)*5.4,u=V.x,h=V.y+.9,d=V.z;else{ra||(sa+=n*.3);let b=5.2;o=V.x+Math.sin(sa)*b,c=2.4,l=V.z+Math.cos(sa)*b,u=V.x,h=1,d=V.z}let f=Yt.bounds;o=Gn(o,f.x0+1.2,f.x1-1.2),l=Gn(l,f.z0+1.2,f.z1-1.2),c=Math.min(c,f.h-1.6);for(let b=0;b<12&&Yd.some(m=>m.tall&&o>m.minX-.4&&o<m.maxX+.4&&l>m.minZ-.4&&l<m.maxZ+.4);b++)o=u+(o-u)*.82,l=d+(l-d)*.82;{let b=Yt.deck;b&&V.y<1.5&&o>b.minX-.4&&o<b.maxX+.4&&l>b.minZ-.4&&l<b.maxZ+.4&&(c=Math.min(c,b.h-.7))}let p=Math.min(1,n*6);Xd.lerp(ia.set(o,c,l),p),qd.lerp(ia.set(u,h,d),p),na.position.copy(Xd),na.lookAt(qd)}var s0=n=>{let e=qt[n].R;_i.position.set(e.x+10,22,e.z+8),_i.target.position.set(e.x,0,e.z)};function OM(){if(!tn.split){rn.setScissorTest(!1),rn.setViewport(0,0,innerWidth,innerHeight),s0(0),ii?ii.render():rn.render(hn,ir[0]);return}rn.setScissorTest(!0);for(let n of[0,1]){let e=el(n);rn.setViewport(e.x,0,e.w,e.h),rn.setScissor(e.x,0,e.w,e.h),s0(n),rn.render(hn,ir[n])}rn.setScissorTest(!1),rn.setViewport(0,0,innerWidth,innerHeight)}function y0(){requestAnimationFrame(y0);let n=Math.min(i0.getDelta(),.05),e=i0.elapsedTime;DM();for(let i of la())tl(i),NM(n,e),FM(n);UM(n,e);let t=$n();tl(t>=0?t:0),OM()}qt[0].camPos.set(0,3,7);qt[0].camTarget.set(0,1,0);qt[1].camPos.set(0,3,7);qt[1].camTarget.set(0,1,0);function tf(){if(tn.split)return;Xu();let n=qt[0].mode;tn.split=!0,Wu(),Vu(),Ot(1,()=>{n==="play"||n==="builder"?(V.x=qt[0].R.x+1.6,V.z=qt[0].R.z+.6):(V.x=Cs(1)[0],V.z=Cs(1)[1]),V.yaw=Math.PI,V.rig||ca(),V.rig.root.visible=!0,Fi=V.yaw,si=0}),n==="title"&&Ot(0,()=>{V.x=Cs(0)[0],V.z=Cs(0)[1]});let e=[];for(let t of[0,1])qt[t].mode==="play"||qt[t].mode==="builder"||(Pt[t].saved&&(t!==0||Gu)?Ot(t,()=>{ua("play"),Fi=V.yaw,as(`Re-salut, c'est ${Ce.name} !`,3)}):e.push(t));Bu.length=0,e.slice(1).forEach(t=>Bu.push(t)),e.length&&Ot(e[0],()=>rs("outside")),Is(),Ju(),vt(),Zt("\u{1F465} Deux joueurs ! Chacun a son robot, sa progression et son mode enfant/adulte.",5e3)}function b0(){if(!tn.split)return;$n()===1&&Ot(1,()=>{bi&&qu(),ri&&$u(),Rn==="builder"&&(gi(Ce).ok||Js(Ce,Qe,!1,null),f0())}),Bu.length=0,Ot(1,()=>ua("play")),tn.split=!1,qt[1].R.rig&&(qt[1].R.rig.root.visible=!1),Wu(),Vu(),Is(),Ju(),vt()}ua("title");Ju();y0();var Nu=null;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Nu=n,X("#btnInstall").classList.remove("hidden")});X("#btnInstall").onclick=async()=>{Nu&&(Nu.prompt(),Nu=null,X("#btnInstall").classList.add("hidden"))};"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&navigator.serviceWorker.register("sw.js").catch(()=>{});window.__robo={cfg:Ce,progress:Qe,R:V,store:kt,settings:Rt,W:Yt,setKid:Qd,setCamOff:n=>{si=n},PS:qt,ctx:tn,players:Pt,enableSplit:tf,disableSplit:b0,withP:Ot,bindP:tl};})();
