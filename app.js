(()=>{var Ud=0,fu=1,Fd=2;var da=1,cl=2,sr=3,Oi=0,Zt=1,Jn=2,us=0,rr=1,pu=2,mu=3,gu=4,Od=5;var hs=100,Bd=101,kd=102,zd=103,Gd=104,Hd=200,Vd=201,Wd=202,Xd=203,xu=204,_u=205,qd=206,$d=207,Yd=208,Zd=209,Jd=210,Kd=211,jd=212,Qd=213,ef=214,wo=0,To=1,Ao=2,Xs=3,Ro=4,Co=5,Io=6,Po=7,vu=0,tf=1,nf=2,Kn=0,yu=1,bu=2,Mu=3,Su=4,Eu=5,wu=6,Tu=7;var Au=300,ds=301,ar=302,ul=303,hl=304,qs=1e3,Xn=1001,Lo=1002,Vt=1003,sf=1004;var fa=1005;var on=1006,dl=1007;var xi=1008;var un=1009,Ru=1010,Cu=1011,or=1012,fl=1013,On=1014,Bn=1015,kn=1016,pl=1017,ml=1018,fs=1020,Iu=35902,Pu=35899,Lu=1021,Du=1022,zn=1023,di=1026,_i=1027,Nu=1028,gl=1029,Bi=1030,xl=1031;var _l=1033,pa=33776,ma=33777,ga=33778,xa=33779,vl=35840,yl=35841,bl=35842,Ml=35843,Sl=36196,El=37492,wl=37496,Tl=37488,Al=37489,_a=37490,Rl=37491,Cl=37808,Il=37809,Pl=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,kl=37818,zl=37819,Gl=37820,Hl=37821,Vl=36492,Wl=36494,Xl=36495,ql=36283,$l=36284,va=36285,Yl=36286;var Pr=2300,Do=2301,So=2302,tu=2303,nu=2400,iu=2401,su=2402;var rf=3200;var Zl=0,af=1,vi="",Ft="srgb",Lr="srgb-linear",Dr="linear",dt="srgb";var Eo=7680;var of=519,lf=512,cf=513,uf=514,Uu=515,hf=516,df=517,Fu=518,Ou=519,Bu=35044;var ku="300 es",En=2e3,$s=2001;function hm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ff(){let n=Nr("canvas");return n.style.display="block",n}var id={},Ys=null;function Ur(...n){let e="THREE."+n.shift();Ys?Ys("log",e,...n):console.log(e,...n)}function pf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=pf(n);let e="THREE."+n.shift();if(Ys)Ys("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ve(...n){n=pf(n);let e="THREE."+n.shift();if(Ys)Ys("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ls(...n){let e=n.join(" ");e in id||(id[e]=!0,He(...n))}function mf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var gf={[wo]:wo,[Ao]:Io,[Ro]:Ro,[Xs]:Co,[To]:To,[Io]:Ao,[Po]:Po,[Co]:Xs},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,No=180/Math.PI;function ki(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function fm(n,e){return(n%e+e)%e}function Ic(n,e,t){return(1-t)*n+t*e}function xf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(n,e){if(e.constructor===Float32Array)return n;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vf(n,e){if(e.constructor===Float32Array)return n;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xu=class Xu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xu.prototype.isVector2=!0;var ue=Xu,$n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],h=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||c!==d||l!==h||u!==p){let m=c*d+l*h+u*p+f*_;m<0&&(d=-d,h=-h,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),w=Math.sin(b);g=Math.sin(g*b)/w,o=Math.sin(o*b)/w,c=c*g+d*o,l=l*g+h*o,u=u*g+p*o,f=f*g+_*o}else{c=c*g+d*o,l=l*g+h*o,u=u*g+p*o,f=f*g+_*o;let b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[a],d=r[a+1],h=r[a+2],p=r[a+3];return e[t]=o*p+u*f+c*h-l*d,e[t+1]=c*p+u*d+l*f-o*h,e[t+2]=l*p+u*h+o*d-c*f,e[t+3]=u*p-o*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),f=o(r/2),d=c(i/2),h=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*u*f+l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f+d*h*p;break;case"YZX":this._x=d*u*f+l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f-d*h*p;break;case"XZY":this._x=d*u*f-l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f+d*h*p;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qu=class qu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*u,this.y=i+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qu.prototype.isVector3=!0;var O=qu,Pc=new O,sd=new $n,$u=class $u{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],p=i[8],_=s[0],m=s[3],g=s[6],b=s[1],w=s[4],S=s[7],P=s[2],C=s[5],x=s[8];return r[0]=a*_+o*b+c*P,r[3]=a*m+o*w+c*C,r[6]=a*g+o*S+c*x,r[1]=l*_+u*b+f*P,r[4]=l*m+u*w+f*C,r[7]=l*g+u*S+f*x,r[2]=d*_+h*b+p*P,r[5]=d*m+h*w+p*C,r[8]=d*g+h*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,d=o*c-u*r,h=l*r-a*c,p=t*f+i*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*l-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$u.prototype.isMatrix3=!0;var qe=$u,Lc=new qe,rd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:e,whitePoint:i,transfer:Dr,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var lt=pm();function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var As,Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{As===void 0&&(As=Nr("canvas")),As.width=e.width,As.height=e.height;let s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=As}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hi(t[i]/255)*255):t[i]=hi(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dc(s[a].image)):r.push(Dc(s[a]))}else r=Dc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Dc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var gm=0,Nc=new O,ln=class n extends qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xn,s=Xn,r=on,a=xi,o=zn,c=un,l=n.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ki(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Au;ln.DEFAULT_ANISOTROPY=1;var Yu=class Yu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,S=(h+1)/2,P=(g+1)/2,C=(u+d)/4,x=(f+_)/4,E=(p+m)/4;return w>S&&w>P?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=C/i,r=x/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=E/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=x/r,s=E/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-_)/b,this.z=(d-u)/b,this.w=Math.acos((l+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yu.prototype.isVector4=!0;var wt=Yu,Fo=class extends qn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Fo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fr=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ll=class ll{constructor(e,t,i,s,r,a,o,c,l,u,f,d,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,f,d,h,p,_,m)}set(e,t,i,s,r,a,o,c,l,u,f,d,h,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),a=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*f,p=o*u,_=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+p*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=p+h*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,p=l*u,_=l*f;t[0]=d+_*o,t[4]=p*o-h,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-p,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,p=l*u,_=l*f;t[0]=d-_*o,t[4]=-a*f,t[8]=p+h*o,t[1]=h+p*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,h=a*f,p=o*u,_=o*f;t[0]=c*u,t[4]=p*l-h,t[8]=d*l+_,t[1]=c*f,t[5]=_*l+d,t[9]=h*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,h=a*l,p=o*c,_=o*l;t[0]=c*u,t[4]=_-d*f,t[8]=p*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*f+p,t[10]=d-_*f}else if(e.order==="XZY"){let d=a*c,h=a*l,p=o*c,_=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+_,t[5]=a*u,t[9]=h*f-p,t[2]=p*f-h,t[6]=o*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,_m)}lookAt(e,t,i){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ai.crossVectors(i,fn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ai.crossVectors(i,fn)),Ai.normalize(),Ka.crossVectors(fn,Ai),s[0]=Ai.x,s[4]=Ka.x,s[8]=fn.x,s[1]=Ai.y,s[5]=Ka.y,s[9]=fn.y,s[2]=Ai.z,s[6]=Ka.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],p=i[2],_=i[6],m=i[10],g=i[14],b=i[3],w=i[7],S=i[11],P=i[15],C=s[0],x=s[4],E=s[8],z=s[12],N=s[1],M=s[5],R=s[9],I=s[13],T=s[2],D=s[6],B=s[10],W=s[14],j=s[3],Y=s[7],k=s[11],G=s[15];return r[0]=a*C+o*N+c*T+l*j,r[4]=a*x+o*M+c*D+l*Y,r[8]=a*E+o*R+c*B+l*k,r[12]=a*z+o*I+c*W+l*G,r[1]=u*C+f*N+d*T+h*j,r[5]=u*x+f*M+d*D+h*Y,r[9]=u*E+f*R+d*B+h*k,r[13]=u*z+f*I+d*W+h*G,r[2]=p*C+_*N+m*T+g*j,r[6]=p*x+_*M+m*D+g*Y,r[10]=p*E+_*R+m*B+g*k,r[14]=p*z+_*I+m*W+g*G,r[3]=b*C+w*N+S*T+P*j,r[7]=b*x+w*M+S*D+P*Y,r[11]=b*E+w*R+S*B+P*k,r[15]=b*z+w*I+S*W+P*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],p=e[3],_=e[7],m=e[11],g=e[15],b=c*h-l*d,w=o*h-l*f,S=o*d-c*f,P=a*h-l*u,C=a*d-c*u,x=a*f-o*u;return t*(_*b-m*w+g*S)-i*(p*b-m*P+g*C)+s*(p*w-_*P+g*x)-r*(p*S-_*C+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],p=e[12],_=e[13],m=e[14],g=e[15],b=t*o-i*a,w=t*c-s*a,S=t*l-r*a,P=i*c-s*o,C=i*l-r*o,x=s*l-r*c,E=u*_-f*p,z=u*m-d*p,N=u*g-h*p,M=f*m-d*_,R=f*g-h*_,I=d*g-h*m,T=b*I-w*R+S*M+P*N-C*z+x*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/T;return e[0]=(o*I-c*R+l*M)*D,e[1]=(s*R-i*I-r*M)*D,e[2]=(_*x-m*C+g*P)*D,e[3]=(d*C-f*x-h*P)*D,e[4]=(c*N-a*I-l*z)*D,e[5]=(t*I-s*N+r*z)*D,e[6]=(m*S-p*x-g*w)*D,e[7]=(u*x-d*S+h*w)*D,e[8]=(a*R-o*N+l*E)*D,e[9]=(i*N-t*R-r*E)*D,e[10]=(p*C-_*S+g*b)*D,e[11]=(f*S-u*C-h*b)*D,e[12]=(o*z-a*M-c*E)*D,e[13]=(t*M-i*z+s*E)*D,e[14]=(_*w-p*P-m*b)*D,e[15]=(u*P-f*w+d*b)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,d=r*l,h=r*u,p=r*f,_=a*u,m=a*f,g=o*f,b=c*l,w=c*u,S=c*f,P=i.x,C=i.y,x=i.z;return s[0]=(1-(_+g))*P,s[1]=(h+S)*P,s[2]=(p-w)*P,s[3]=0,s[4]=(h-S)*C,s[5]=(1-(d+g))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(p+w)*x,s[9]=(m-b)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),c=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let l=1/a,u=1/o,f=1/c;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=u,Pn.elements[5]*=u,Pn.elements[6]*=u,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,t.setFromRotationMatrix(Pn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=En,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===En)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===$s)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=En,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===En)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===$s)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ll.prototype.isMatrix4=!0;var bt=ll,Rs=new O,Pn=new bt,xm=new O(0,0,0),_m=new O(1,1,1),Ai=new O,Ka=new O,fn=new O,od=new bt,ld=new $n,fi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(od,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vm=0,cd=new O,Cs=new $n,ri=new bt,ja=new O,br=new O,ym=new O,bm=new $n,ud=new O(1,0,0),hd=new O(0,1,0),dd=new O(0,0,1),fd={type:"added"},Mm={type:"removed"},Is={type:"childadded",child:null},Uc={type:"childremoved",child:null},Yt=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new fi,i=new $n,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new qe}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(hd,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(hd,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ja.copy(e):ja.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(br,ja,this.up):ri.lookAt(ja,br,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(ri),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),Is.child=e,this.dispatchEvent(Is),Is.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mm),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new O(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sm={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;l.inputState.pinching&&d>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Fc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=fm(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fc(a,r,e+1/3),this.g=Fc(a,r,e),this.b=Fc(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=yf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return lt.workingToColorSpace(tn.copy(this),e),Math.round(nt(tn.r*255,0,255))*65536+Math.round(nt(tn.g*255,0,255))*256+Math.round(nt(tn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(tn.copy(this),t);let i=tn.r,s=tn.g,r=tn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ft){lt.workingToColorSpace(tn.copy(this),e);let t=tn.r,i=tn.g,s=tn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Qa);let i=Ic(Ri.h,Qa.h,t),s=Ic(Ri.s,Qa.s,t),r=Ic(Ri.l,Qa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ye;Ye.NAMES=yf;var Br=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new O,ai=new O,Oc=new O,oi=new O,Ps=new O,Ls=new O,pd=new O,Bc=new O,kc=new O,zc=new O,Gc=new wt,Hc=new wt,Vc=new wt,ui=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ln.subVectors(s,t),ai.subVectors(i,t),Oc.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(ai),c=Ln.dot(Oc),l=ai.dot(ai),u=ai.dot(Oc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(l*c-o*u)*d,p=(a*u-o*c)*d;return r.set(1-h-p,p,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(a,oi.y),c.addScaledVector(o,oi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Gc.setScalar(0),Hc.setScalar(0),Vc.setScalar(0),Gc.fromBufferAttribute(e,t),Hc.fromBufferAttribute(e,i),Vc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gc,r.x),a.addScaledVector(Hc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(e,t,i,s){return Ln.subVectors(i,t),ai.subVectors(e,t),Ln.cross(ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Ln.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,i),Ls.subVectors(r,i),Bc.subVectors(e,i);let c=Ps.dot(Bc),l=Ls.dot(Bc);if(c<=0&&l<=0)return t.copy(i);kc.subVectors(e,s);let u=Ps.dot(kc),f=Ls.dot(kc);if(u>=0&&f<=u)return t.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Ps,a);zc.subVectors(e,r);let h=Ps.dot(zc),p=Ls.dot(zc);if(p>=0&&h<=p)return t.copy(r);let _=h*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Ls,o);let m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return pd.subVectors(r,s),o=(f-u)/(f-u+(h-p)),t.copy(s).addScaledVector(pd,o);let g=1/(m+_+d);return a=_*g,o=d*g,t.copy(i).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),to.subVectors(this.max,Mr),Ds.subVectors(e.a,Mr),Ns.subVectors(e.b,Mr),Us.subVectors(e.c,Mr),Ci.subVectors(Ns,Ds),Ii.subVectors(Us,Ns),is.subVectors(Ds,Us);let t=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-is.z,is.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,is.z,0,-is.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-is.y,is.x,0];return!Wc(t,Ds,Ns,Us,to)||(t=[1,0,0,0,1,0,0,0,1],!Wc(t,Ds,Ns,Us,to))?!1:(no.crossVectors(Ci,Ii),t=[no.x,no.y,no.z],Wc(t,Ds,Ns,Us,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new O,new O,new O,new O,new O,new O,new O,new O],Dn=new O,eo=new Li,Ds=new O,Ns=new O,Us=new O,Ci=new O,Ii=new O,is=new O,Mr=new O,to=new O,no=new O,ss=new O;function Wc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ss.fromArray(n,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ut=new O,io=new ue,Em=0,Un=class extends qn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bu,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_f(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vf(e,this.array)}};var zr=class extends Un{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gr=class extends Un{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ct=class extends Un{constructor(e,t,i){super(new Float32Array(e),t,i)}},wm=new Li,Sr=new O,Xc=new O,Ks=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Sr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(Xc)),this.expandByPoint(Sr.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tm=0,Sn=new bt,qc=new Yt,Fs=new O,pn=new Li,Er=new Li,Ht=new O,gn=class n extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hm(e)?Gr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(pn.min,Er.min),pn.expandByPoint(Ht),Ht.addVectors(pn.max,Er.max),pn.expandByPoint(Ht)):(pn.expandByPoint(Er.min),pn.expandByPoint(Er.max))}pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ht.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(e,l),Ht.add(Fs)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new O,c[z]=new O;let u=new O,f=new O,d=new O,h=new ue,p=new ue,_=new ue,m=new O,g=new O;function b(z,N,M){l[z]=l[N]=l[M]=1,u.fromBufferAttribute(i,z),f.fromBufferAttribute(i,N),d.fromBufferAttribute(i,M),h.fromBufferAttribute(r,z),p.fromBufferAttribute(r,N),_.fromBufferAttribute(r,M),f.sub(u),d.sub(u),p.sub(h),_.sub(h);let R=1/(p.x*_.y-_.x*p.y);isFinite(R)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(R),o[z].add(m),o[N].add(m),o[M].add(m),c[z].add(g),c[N].add(g),c[M].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let z=0,N=w.length;z<N;++z){let M=w[z],R=M.start,I=M.count;for(let T=R,D=R+I;T<D;T+=3)b(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let S=new O,P=new O,C=new O,x=new O;function E(z){C.fromBufferAttribute(s,z),x.copy(C);let N=o[z];S.copy(N),S.sub(C.multiplyScalar(C.dot(N))).normalize(),P.crossVectors(x,N);let R=P.dot(c[z])<0?-1:1;a.setXYZW(z,S.x,S.y,S.z,R)}for(let z=0,N=i.count;z<N;++z)l[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,u=new O,f=new O;if(e)for(let d=0,h=e.count;d<h;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u),h=0,p=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?h=c[_]*o.data.stride+o.offset:h=c[_]*u;for(let g=0;g<u;g++)d[p++]=l[h++]}return new Un(d,u,f)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=e(d,i);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function md(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ki()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var an=new O,Hr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Jl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_f(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vf(e,this.data.array)}},$c=new O,Am=new O,Rm=new qe,Nn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$c.subVectors(i,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rm.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cm=0,pi=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=rr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=_u,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Nn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},js=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Os,wr=new O,Bs=new O,ks=new O,zs=new ue,Tr=new ue,bf=new bt,so=new O,Ar=new O,ro=new O,gd=new ue,Yc=new ue,xd=new ue,Vr=class extends Yt{constructor(e=new js){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new gn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bo(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Hr(i,3,0,!1)),Os.setAttribute("uv",new Hr(i,2,3,!1))}this.geometry=Os,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),bf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-ks.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ao(so.set(-.5,-.5,0),ks,a,Bs,s,r),ao(Ar.set(.5,-.5,0),ks,a,Bs,s,r),ao(ro.set(.5,.5,0),ks,a,Bs,s,r),gd.set(0,0),Yc.set(1,0),xd.set(1,1);let o=e.ray.intersectTriangle(so,Ar,ro,!1,wr);if(o===null&&(ao(Ar.set(-.5,.5,0),ks,a,Bs,s,r),Yc.set(0,1),o=e.ray.intersectTriangle(so,ro,Ar,!1,wr),o===null))return;let c=e.ray.origin.distanceTo(wr);c<e.near||c>e.far||t.push({distance:c,point:wr.clone(),uv:ui.getInterpolation(wr,so,Ar,ro,gd,Yc,xd,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ao(n,e,t,i,s,r){zs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Tr.x=r*zs.x-s*zs.y,Tr.y=s*zs.x+r*zs.y):Tr.copy(zs),n.copy(e),n.x+=Tr.x,n.y+=Tr.y,n.applyMatrix4(bf)}var ci=new O,Zc=new O,oo=new O,lo=new O,ko=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(Zc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),c=-lo.dot(oo),l=lo.lengthSq(),u=Math.abs(1-a*a),f,d,h,p;if(u>0)if(f=a*c-o,d=a*o-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let _=1/u;f*=_,d*=_,h=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zc).addScaledVector(oo,d),h}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=i.x-a.x,b=i.y-a.y,w=i.z-a.z,S=Math.abs(c),P=Math.abs(l),C=Math.abs(u),x,E,z,N,M,R,I,T,D,B,W,j;if(S>=P&&S>=C?(z=c,R=f,D=p,j=g,c>=0?(x=l,E=u,N=d,M=h,I=_,T=m,B=b,W=w):(x=u,E=l,N=h,M=d,I=m,T=_,B=w,W=b)):P>=C?(z=l,R=d,D=_,j=b,l>=0?(x=u,E=c,N=h,M=f,I=m,T=p,B=w,W=g):(x=c,E=u,N=f,M=h,I=p,T=m,B=g,W=w)):(z=u,R=h,D=m,j=w,u>=0?(x=c,E=l,N=f,M=d,I=p,T=_,B=g,W=b):(x=l,E=c,N=d,M=f,I=_,T=p,B=b,W=g)),z===0)return null;let Y=x/z,k=E/z,G=1/z,se=N-Y*R,ce=M-k*R,J=I-Y*D,ae=T-k*D,Te=B-Y*j,Ne=W-k*j,Se=Te*ae-Ne*J,Oe=se*Ne-ce*Te,St=J*ce-ae*se;if(s){if(Se<0||Oe<0||St<0)return null}else if((Se<0||Oe<0||St<0)&&(Se>0||Oe>0||St>0))return null;let Ge=Se+Oe+St;if(Ge===0)return null;let Qe=G*(Se*R+Oe*D+St*j);return(Ge>0?Qe<0:Qe>0)?null:this.at(Qe/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=new bt,rs=new ko,co=new Ks,vd=new O,uo=new O,ho=new O,fo=new O,Jc=new O,po=new O,yd=new O,mo=new O,ze=class extends Yt{constructor(e=new gn,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(Jc.fromBufferAttribute(f,e),a?po.addScaledVector(Jc,u):po.addScaledVector(Jc.sub(t),u))}t.add(po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(co.containsPoint(rs.origin)===!1&&(rs.intersectSphere(co,vd)===null||rs.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(_d.copy(r).invert(),rs.copy(e.ray).applyMatrix4(_d),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,h.start),w=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let S=b,P=w;S<P;S+=3){let C=o.getX(S),x=o.getX(S+1),E=o.getX(S+2);s=go(this,g,e,i,l,u,f,C,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let b=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=go(this,a,e,i,l,u,f,b,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,h.start),w=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let S=b,P=w;S<P;S+=3){let C=S,x=S+1,E=S+2;s=go(this,g,e,i,l,u,f,C,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let b=m,w=m+1,S=m+2;s=go(this,a,e,i,l,u,f,b,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Im(n,e,t,i,s,r,a,o){let c;if(e.side===Zt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Oi,o),c===null)return null;mo.copy(o),mo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(mo);return l<t.near||l>t.far?null:{distance:l,point:mo.clone(),object:n}}function go(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,uo),n.getVertexPosition(c,ho),n.getVertexPosition(l,fo);let u=Im(n,e,t,i,uo,ho,fo,yd);if(u){let f=new O;ui.getBarycoord(yd,uo,ho,fo,f),s&&(u.uv=ui.getInterpolatedAttribute(s,o,c,l,f,new ue)),r&&(u.uv1=ui.getInterpolatedAttribute(r,o,c,l,f,new ue)),a&&(u.normal=ui.getInterpolatedAttribute(a,o,c,l,f,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};ui.getNormal(uo,ho,fo,d.normal),u.face=d,u.barycoord=f}return u}var zo=class extends ln{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Vt,u=Vt,f,d){super(null,a,o,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=new Ks,Pm=new ue(.5,.5),xo=new O,Di=class{constructor(e=new Nn,t=new Nn,i=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=En,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],h=r[7],p=r[8],_=r[9],m=r[10],g=r[11],b=r[12],w=r[13],S=r[14],P=r[15];if(s[0].setComponents(l-a,h-u,g-p,P-b).normalize(),s[1].setComponents(l+a,h+u,g+p,P+b).normalize(),s[2].setComponents(l+o,h+f,g+_,P+w).normalize(),s[3].setComponents(l-o,h-f,g-_,P-w).normalize(),i)s[4].setComponents(c,d,m,S).normalize(),s[5].setComponents(l-c,h-d,g-m,P-S).normalize();else if(s[4].setComponents(l-c,h-d,g-m,P-S).normalize(),t===En)s[5].setComponents(l+c,h+d,g+m,P+S).normalize();else if(t===$s)s[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=Pm.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bd=new bt,Go=class n{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Di),i[s].setFromProjectionMatrix(bd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Wr=class extends ln{constructor(e=[],t=ds,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yn=class extends ln{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends ln{constructor(e,t,i=On,s,r,a,o=Vt,c=Vt,l,u=di,f=1){if(u!==di&&u!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xr=class extends mi{constructor(e,t=On,i=ds,s,r,a=Vt,o=Vt,c,l=di){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},It=class n extends gn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2));function p(_,m,g,b,w,S,P,C,x,E,z){let N=S/x,M=P/E,R=S/2,I=P/2,T=C/2,D=x+1,B=E+1,W=0,j=0,Y=new O;for(let k=0;k<B;k++){let G=k*M-I;for(let se=0;se<D;se++){let ce=se*N-R;Y[_]=ce*b,Y[m]=G*w,Y[g]=T,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=C>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(se/x),f.push(1-k/E),W+=1}}for(let k=0;k<E;k++)for(let G=0;G<x;G++){let se=d+G+D*k,ce=d+G+D*(k+1),J=d+(G+1)+D*(k+1),ae=d+(G+1)+D*k;c.push(se,ce,ae),c.push(ce,J,ae),j+=6}o.addGroup(h,j,z),h+=j,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Tt=class n extends gn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],p=0,_=[],m=i/2,g=0;b(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ct(f,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(h,2));function b(){let S=new O,P=new O,C=0,x=(t-e)/i;for(let E=0;E<=r;E++){let z=[],N=E/r,M=N*(t-e)+e;for(let R=0;R<=s;R++){let I=R/s,T=I*c+o,D=Math.sin(T),B=Math.cos(T);P.x=M*D,P.y=-N*i+m,P.z=M*B,f.push(P.x,P.y,P.z),S.set(D,x,B).normalize(),d.push(S.x,S.y,S.z),h.push(I,1-N),z.push(p++)}_.push(z)}for(let E=0;E<s;E++)for(let z=0;z<r;z++){let N=_[z][E],M=_[z+1][E],R=_[z+1][E+1],I=_[z][E+1];(e>0||z!==0)&&(u.push(N,M,I),C+=3),(t>0||z!==r-1)&&(u.push(M,R,I),C+=3)}l.addGroup(g,C,0),g+=C}function w(S){let P=p,C=new ue,x=new O,E=0,z=S===!0?e:t,N=S===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*N,0),d.push(0,N,0),h.push(.5,.5),p++;let M=p;for(let R=0;R<=s;R++){let T=R/s*c+o,D=Math.cos(T),B=Math.sin(T);x.x=z*B,x.y=m*N,x.z=z*D,f.push(x.x,x.y,x.z),d.push(0,N,0),C.x=D*.5+.5,C.y=B*.5*N+.5,h.push(C.x,C.y),p++}for(let R=0;R<s;R++){let I=P+R,T=M+R;S===!0?u.push(T,T+1,I):u.push(T+1,T,I),E+=3}l.addGroup(g,E,S===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$r=class n extends Tt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,h=(a-u)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ue:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],a=[],o=new O,c=new bt;for(let h=0;h<=e;h++){let p=h/e;s[h]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(nt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,p))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(nt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],h*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends xn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ho=class extends Qs{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zu(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,h=(o-a)/u-(c-a)/(u+f)+(c-o)/f;d*=u,h*=u,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Md=new O,Sd=new O,Kc=new zu,jc=new zu,Qc=new zu,Vo=class extends xn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Sd.subVectors(s[0],s[1]).add(s[0]),l=Sd);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Md.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Md),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Kc.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,p,_,m),jc.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,p,_,m),Qc.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),jc.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Qc.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(Kc.calc(c),jc.calc(c),Qc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ed(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Lm(n,e){let t=1-n;return t*t*e}function Dm(n,e){return 2*(1-n)*n*e}function Nm(n,e){return n*n*e}function Cr(n,e,t,i){return Lm(n,e)+Dm(n,t)+Nm(n,i)}function Um(n,e){let t=1-n;return t*t*t*e}function Fm(n,e){let t=1-n;return 3*t*t*n*e}function Om(n,e){return 3*(1-n)*n*n*e}function Bm(n,e){return n*n*n*e}function Ir(n,e,t,i,s){return Um(n,e)+Fm(n,t)+Om(n,i)+Bm(n,s)}var Yr=class extends xn{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wo=class extends xn{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y),Ir(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends xn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends xn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends xn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Cr(e,s.x,r.x,a.x),Cr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends xn{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Cr(e,s.x,r.x,a.x),Cr(e,s.y,r.y,a.y),Cr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Ed(o,c.x,l.x,u.x,f.x),Ed(o,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},ru=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:Vo,CubicBezierCurve:Yr,CubicBezierCurve3:Wo,EllipseCurve:Qs,LineCurve:Zr,LineCurve3:Xo,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:qo,SplineCurve:Kr}),$o=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ru[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ru[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jr=class extends $o{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Zr(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Jr(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Yr(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Kr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Qs(e,t,i,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},er=class extends jr{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new jr().fromJSON(s))}return this}};function km(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Mf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Wm(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let u=o,f=c;for(let d=t;d<s;d+=t){let h=n[d],p=n[d+1];h<o&&(o=h),p<c&&(c=p),h>u&&(u=h),p>f&&(f=p)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return Qr(r,a,t,o,c,l,0),a}function Mf(n,e,t,i,s){let r;if(s===tg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=wd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=wd(a/i|0,n[a],n[a+1],r);return r&&tr(r,r.next)&&(ta(r),r=r.next),r}function cs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(tr(t,t.next)||Rt(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Qr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Zm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Gm(n,i,s,r):zm(n)){e.push(c.i,n.i,l.i),ta(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Hm(cs(n),e),Qr(n,e,t,i,s,r,2)):a===2&&Vm(n,e,t,i,s,r):Qr(cs(n),e,t,i,s,r,1);break}}}function zm(n){let e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),f=Math.min(o,c,l),d=Math.max(s,r,a),h=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&Rr(s,o,r,c,a,l,p.x,p.y)&&Rt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,f=r.y,d=a.y,h=Math.min(o,c,l),p=Math.min(u,f,d),_=Math.max(o,c,l),m=Math.max(u,f,d),g=au(h,p,e,t,i),b=au(_,m,e,t,i),w=n.prevZ,S=n.nextZ;for(;w&&w.z>=g&&S&&S.z<=b;){if(w.x>=h&&w.x<=_&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&Rr(o,u,c,f,l,d,w.x,w.y)&&Rt(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=h&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Rr(o,u,c,f,l,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=g;){if(w.x>=h&&w.x<=_&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&Rr(o,u,c,f,l,d,w.x,w.y)&&Rt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=b;){if(S.x>=h&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Rr(o,u,c,f,l,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Hm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!tr(i,s)&&Ef(i,t,t.next,s)&&ea(i,s)&&ea(s,i)&&(e.push(i.i,t.i,s.i),ta(t),ta(t.next),t=n=s),t=t.next}while(t!==n);return cs(t)}function Vm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jm(a,o)){let c=wf(a,o);a=cs(a,a.next),c=cs(c,c.next),Qr(a,e,t,i,s,r,0),Qr(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Wm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Mf(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Km(l))}s.sort(Xm);for(let r=0;r<s.length;r++)t=qm(s[r],t);return t}function Xm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function qm(n,e){let t=$m(n,e);if(!t)return e;let i=wf(t,n);return cs(i,i.next),cs(t,t.next)}function $m(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(tr(n,t))return t;do{if(tr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Sf(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);ea(t,n)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Ym(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Ym(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function Zm(n,e,t,i){let s=n;do s.z===0&&(s.z=au(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jm(s)}function Jm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function au(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Km(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Sf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Rr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Sf(n,e,t,i,s,r,a,o)}function jm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Qm(n,e)&&(ea(n,e)&&ea(e,n)&&eg(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||tr(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function tr(n,e){return n.x===e.x&&n.y===e.y}function Ef(n,e,t,i){let s=vo(Rt(n,e,t)),r=vo(Rt(n,e,i)),a=vo(Rt(t,i,n)),o=vo(Rt(t,i,e));return!!(s!==r&&a!==o||s===0&&_o(n,t,e)||r===0&&_o(n,i,e)||a===0&&_o(t,n,i)||o===0&&_o(t,e,i))}function _o(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function vo(n){return n>0?1:n<0?-1:0}function Qm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ef(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ea(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function eg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function wf(n,e){let t=ou(n.i,n.x,n.y),i=ou(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function wd(n,e,t,i){let s=ou(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ta(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ou(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var lu=class{static triangulate(e,t,i=2){return km(e,t,i)}},os=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Td(e),Ad(i,e);let a=e.length;t.forEach(Td);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ad(i,t[c]);let o=lu.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Td(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ad(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var na=class n extends gn{constructor(e=new er([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:ng,w,S=!1,P,C,x,E;if(g){w=g.getSpacedPoints(u),S=!0,d=!1;let ie=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(u,ie),C=new O,x=new O,E=new O}d||(m=0,h=0,p=0,_=0);let z=o.extractPoints(l),N=z.shape,M=z.holes;if(!os.isClockWise(N)){N=N.reverse();for(let ie=0,pe=M.length;ie<pe;ie++){let he=M[ie];os.isClockWise(he)&&(M[ie]=he.reverse())}}function I(ie){let he=10000000000000001e-36,Re=ie[0];for(let Me=1;Me<=ie.length;Me++){let Ze=Me%ie.length,De=ie[Ze],st=De.x-Re.x,rt=De.y-Re.y,ut=st*st+rt*rt,F=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Re.x),Math.abs(Re.y)),Dt=he*F*F;if(ut<=Dt){ie.splice(Ze,1),Me--;continue}Re=De}}I(N),M.forEach(I);let T=M.length,D=N;for(let ie=0;ie<T;ie++){let pe=M[ie];N=N.concat(pe)}function B(ie,pe,he){return pe||Ve("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(pe,he)}let W=N.length;function j(ie,pe,he){let Re,Me,Ze,De=ie.x-pe.x,st=ie.y-pe.y,rt=he.x-ie.x,ut=he.y-ie.y,F=De*De+st*st,Dt=De*ut-st*rt;if(Math.abs(Dt)>Number.EPSILON){let tt=Math.sqrt(F),xt=Math.sqrt(rt*rt+ut*ut),ve=pe.x-st/tt,Pt=pe.y+De/tt,ke=he.x-ut/xt,Xe=he.y+rt/xt,A=((ke-ve)*ut-(Xe-Pt)*rt)/(De*ut-st*rt);Re=ve+De*A-ie.x,Me=Pt+st*A-ie.y;let v=Re*Re+Me*Me;if(v<=2)return new ue(Re,Me);Ze=Math.sqrt(v/2)}else{let tt=!1;De>Number.EPSILON?rt>Number.EPSILON&&(tt=!0):De<-Number.EPSILON?rt<-Number.EPSILON&&(tt=!0):Math.sign(st)===Math.sign(ut)&&(tt=!0),tt?(Re=-st,Me=De,Ze=Math.sqrt(F)):(Re=De,Me=st,Ze=Math.sqrt(F/2))}return new ue(Re/Ze,Me/Ze)}let Y=[];for(let ie=0,pe=D.length,he=pe-1,Re=ie+1;ie<pe;ie++,he++,Re++)he===pe&&(he=0),Re===pe&&(Re=0),Y[ie]=j(D[ie],D[he],D[Re]);let k=[],G,se=Y.concat();for(let ie=0,pe=T;ie<pe;ie++){let he=M[ie];G=[];for(let Re=0,Me=he.length,Ze=Me-1,De=Re+1;Re<Me;Re++,Ze++,De++)Ze===Me&&(Ze=0),De===Me&&(De=0),G[Re]=j(he[Re],he[Ze],he[De]);k.push(G),se=se.concat(G)}let ce;if(m===0)ce=os.triangulateShape(D,M);else{let ie=[],pe=[];for(let he=0;he<m;he++){let Re=he/m,Me=h*Math.cos(Re*Math.PI/2),Ze=p*Math.sin(Re*Math.PI/2)+_;for(let De=0,st=D.length;De<st;De++){let rt=B(D[De],Y[De],Ze);Oe(rt.x,rt.y,-Me),Re===0&&ie.push(rt)}for(let De=0,st=T;De<st;De++){let rt=M[De];G=k[De];let ut=[];for(let F=0,Dt=rt.length;F<Dt;F++){let tt=B(rt[F],G[F],Ze);Oe(tt.x,tt.y,-Me),Re===0&&ut.push(tt)}Re===0&&pe.push(ut)}}ce=os.triangulateShape(ie,pe)}let J=ce.length,ae=p+_;for(let ie=0;ie<W;ie++){let pe=d?B(N[ie],se[ie],ae):N[ie];S?(x.copy(P.normals[0]).multiplyScalar(pe.x),C.copy(P.binormals[0]).multiplyScalar(pe.y),E.copy(w[0]).add(x).add(C),Oe(E.x,E.y,E.z)):Oe(pe.x,pe.y,0)}for(let ie=1;ie<=u;ie++)for(let pe=0;pe<W;pe++){let he=d?B(N[pe],se[pe],ae):N[pe];S?(x.copy(P.normals[ie]).multiplyScalar(he.x),C.copy(P.binormals[ie]).multiplyScalar(he.y),E.copy(w[ie]).add(x).add(C),Oe(E.x,E.y,E.z)):Oe(he.x,he.y,f/u*ie)}for(let ie=m-1;ie>=0;ie--){let pe=ie/m,he=h*Math.cos(pe*Math.PI/2),Re=p*Math.sin(pe*Math.PI/2)+_;for(let Me=0,Ze=D.length;Me<Ze;Me++){let De=B(D[Me],Y[Me],Re);Oe(De.x,De.y,f+he)}for(let Me=0,Ze=M.length;Me<Ze;Me++){let De=M[Me];G=k[Me];for(let st=0,rt=De.length;st<rt;st++){let ut=B(De[st],G[st],Re);S?Oe(ut.x,ut.y+w[u-1].y,w[u-1].x+he):Oe(ut.x,ut.y,f+he)}}}Te(),Ne();function Te(){let ie=s.length/3;if(d){let pe=0,he=W*pe;for(let Re=0;Re<J;Re++){let Me=ce[Re];St(Me[2]+he,Me[1]+he,Me[0]+he)}pe=u+m*2,he=W*pe;for(let Re=0;Re<J;Re++){let Me=ce[Re];St(Me[0]+he,Me[1]+he,Me[2]+he)}}else{for(let pe=0;pe<J;pe++){let he=ce[pe];St(he[2],he[1],he[0])}for(let pe=0;pe<J;pe++){let he=ce[pe];St(he[0]+W*u,he[1]+W*u,he[2]+W*u)}}i.addGroup(ie,s.length/3-ie,0)}function Ne(){let ie=s.length/3,pe=0;Se(D,pe),pe+=D.length;for(let he=0,Re=M.length;he<Re;he++){let Me=M[he];Se(Me,pe),pe+=Me.length}i.addGroup(ie,s.length/3-ie,1)}function Se(ie,pe){let he=ie.length;for(;--he>=0;){let Re=he,Me=he-1;Me<0&&(Me=ie.length-1);for(let Ze=0,De=u+m*2;Ze<De;Ze++){let st=W*Ze,rt=W*(Ze+1),ut=pe+Re+st,F=pe+Me+st,Dt=pe+Me+rt,tt=pe+Re+rt;Ge(ut,F,Dt,tt)}}}function Oe(ie,pe,he){c.push(ie),c.push(pe),c.push(he)}function St(ie,pe,he){Qe(ie),Qe(pe),Qe(he);let Re=s.length/3,Me=b.generateTopUV(i,s,Re-3,Re-2,Re-1);it(Me[0]),it(Me[1]),it(Me[2])}function Ge(ie,pe,he,Re){Qe(ie),Qe(pe),Qe(Re),Qe(pe),Qe(he),Qe(Re);let Me=s.length/3,Ze=b.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);it(Ze[0]),it(Ze[1]),it(Ze[3]),it(Ze[1]),it(Ze[2]),it(Ze[3])}function Qe(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function it(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ig(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ru[s.type]().fromJSON(s)),new n(i,e.options)}},ng={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new ue(r,a),new ue(o,c),new ue(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[s*3],h=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-f),new ue(d,1-p),new ue(_,1-g)]:[new ue(o,1-c),new ue(u,1-f),new ue(h,1-p),new ue(m,1-g)]}};function ig(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Tn=class n extends gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,f=e/o,d=t/c,h=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let b=g*d-a;for(let w=0;w<l;w++){let S=w*f-r;p.push(S,-b,0),_.push(0,0,1),m.push(w/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){let w=b+l*g,S=b+l*(g+1),P=b+1+l*(g+1),C=b+1+l*g;h.push(w,S,C),h.push(S,P,C)}this.setIndex(h),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var mt=class n extends gn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new O,d=new O,h=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let b=[],w=g/i,S=a+w*o,P=e*Math.cos(S),C=Math.sqrt(e*e-P*P),x=0;g===0&&a===0?x=.5/t:g===i&&c===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let z=E/t,N=s+z*r;f.x=-C*Math.cos(N),f.y=P,f.z=C*Math.sin(N),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(z+x,1-w),b.push(l++)}u.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){let w=u[g][b+1],S=u[g][b],P=u[g+1][b],C=u[g+1][b+1];(g!==0||a>0)&&h.push(w,S,C),(g!==i-1||c<Math.PI)&&h.push(S,P,C)}this.setIndex(h),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fn=class n extends gn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],f=[],d=new O,h=new O,p=new O;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let g=0;g<=s;g++){let b=g/s*r;h.x=(e+t*Math.cos(m))*Math.cos(b),h.y=(e+t*Math.cos(m))*Math.sin(b),h.z=t*Math.sin(m),l.push(h.x,h.y,h.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,b=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,S=(s+1)*_+m;c.push(g,b,S),c.push(b,w,S)}this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ps(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Rd(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=ps(n[t]);for(let s in i)e[s]=i[s]}return e}function Rd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Tf={clone:ps,merge:sn},rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rg,this.fragmentShader=ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yo=class extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ia=class extends gi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zo=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ni=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends Ni{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=e,o=2*t-i;break;case su:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case iu:a=e,c=2*i-t;break;case su:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(i-t)/(s-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-h)*m+(1.5+h)*_+.5*p,S=h*m-h*_;for(let P=0;P!==o;++P)r[P]=g*a[u+P]+b*a[l+P]+w*a[c+P]+S*a[f+P];return r}},jo=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*u;return r}},Qo=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},el=class extends Ni{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*p;return r}let d=o*2,h=e-1;for(let p=0;p!==o;++p){let _=a[l+p],m=a[c+p],g=h*d+p*2,b=f[g],w=f[g+1],S=e*d+p*2,P=u[S],C=u[S+1],x=lg(i,t,b,P,s);r[p]=Af(x,_,w,C,m)}return r}};function Af(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function og(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function lg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Af(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=og(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var _n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),yo(e.settings)&&(i.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new el(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break;case tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;yo(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;yo(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ve("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ve("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&dm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===So,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*i,d=f-i,h=f+i;for(let p=0;p!==i;++p){let _=t[f+p];if(_!==t[d+p]||_!==t[h+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Id(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Do;var Ui=class extends _n{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Pr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};tl.prototype.ValueTypeName="color";var nl=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="number";var il=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)$n.slerpFlat(r,0,a,l-o,a,l,c);return r}},sa=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends _n{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Pr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],p=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rf=new rl,al=class{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ra=class extends nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eu=new bt,Pd=new O,Ld=new O,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pd),Ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bo=new O,Mo=new $n,Wn=new O,oa=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bo,Mo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,Mo,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(bo,Mo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,Mo,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new O,Dd=new ue,Nd=new ue,nn=class extends oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Nd),t.subVectors(Nd,Dd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cu=class extends aa{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},la=class extends nr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ca=class extends oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=class extends aa{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hs=-90,Vs=1,ir=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Hs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new nn(Hs,Vs,e,t);r.layers=this.layers,this.add(r);let a=new nn(Hs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new nn(Hs,Vs,e,t);o.layers=this.layers,this.add(o);let c=new nn(Hs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new nn(Hs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===En)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ol=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",cg=new RegExp("["+Hu+"]","g"),Vu="[^"+Hu+"]",ug="[^"+Hu.replace("\\.","")+"]",hg=/((?:WC+[\/:])*)/.source.replace("WC",Vu),dg=/(WCOD+)?/.source.replace("WCOD",ug),fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),mg=new RegExp("^"+hg+dg+fg+pg+"$"),gg=["material","materials","bones","map"],hu=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cg,"")}static parseTrackName(e){let t=mg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=hu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rb=new Float32Array(1);var ha=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,He("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Zu=class Zu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Zu.prototype.isMatrix2=!0;var du=Zu;function Wu(n,e,t,i){let s=xg(i);switch(t){case Lu:return n*e;case Nu:return n*e/s.components*s.byteLength;case gl:return n*e/s.components*s.byteLength;case Bi:return n*e*2/s.components*s.byteLength;case xl:return n*e*2/s.components*s.byteLength;case Du:return n*e*3/s.components*s.byteLength;case zn:return n*e*4/s.components*s.byteLength;case _l:return n*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:case Ml:return Math.max(n,16)*Math.max(e,8)/4;case vl:case bl:return Math.max(n,8)*Math.max(e,8)/2;case Sl:case El:case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wl:case _a:case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ql:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case va:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xg(n){switch(n){case un:case Ru:return{byteLength:1,components:1};case or:case Cu:case kn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case On:case fl:case Bn:return{byteLength:4,components:1};case Iu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function vg(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,u);else{f.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<f.length;h++){let p=f[d],_=f[h];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,f[d]=_)}f.length=d+1;for(let h=0,p=f.length;h<p;h++){let _=f[h];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vg=`#define PI 3.141592653589793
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
} // validated`,Wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,x0=`uniform sampler2D dfgLUT;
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
}`,_0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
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
#endif`,N0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sx=`float getShadowMask() {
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
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform float backgroundBlurriness;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#define LAMBERT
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,qx=`#define TOON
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
}`,$x=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,jx=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:yg,alphahash_pars_fragment:bg,alphamap_fragment:Mg,alphamap_pars_fragment:Sg,alphatest_fragment:Eg,alphatest_pars_fragment:wg,aomap_fragment:Tg,aomap_pars_fragment:Ag,batching_pars_vertex:Rg,batching_vertex:Cg,begin_vertex:Ig,beginnormal_vertex:Pg,bsdfs:Lg,iridescence_fragment:Dg,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Bg,color_fragment:kg,color_pars_fragment:zg,color_pars_vertex:Gg,color_vertex:Hg,common:Vg,defaultnormal_vertex:Wg,displacementmap_pars_vertex:Xg,displacementmap_vertex:qg,emissivemap_fragment:$g,emissivemap_pars_fragment:Yg,colorspace_fragment:Zg,colorspace_pars_fragment:Jg,envmap_fragment:Kg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Qg,envmap_pars_vertex:e0,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:o0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:u0,lights_toon_fragment:d0,lights_toon_pars_fragment:f0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:x0,lights_fragment_begin:_0,lights_fragment_maps:v0,lights_fragment_end:y0,lightprobes_pars_fragment:b0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:w0,map_fragment:T0,map_pars_fragment:A0,map_particle_fragment:R0,map_particle_pars_fragment:C0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:P0,morphinstance_vertex:L0,morphcolor_vertex:D0,morphnormal_vertex:N0,morphtarget_pars_vertex:U0,morphtarget_vertex:F0,normal_fragment_begin:O0,normal_fragment_maps:B0,normal_pars_fragment:k0,normal_pars_vertex:z0,normal_vertex:G0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:q0,opaque_fragment:$0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:K0,dithering_pars_fragment:j0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ax,skinning_vertex:ox,skinnormal_vertex:lx,specularmap_fragment:cx,specularmap_pars_fragment:ux,tonemapping_fragment:hx,tonemapping_pars_fragment:dx,transmission_fragment:fx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:xx,worldpos_vertex:_x,background_vert:vx,background_frag:yx,backgroundCube_vert:bx,backgroundCube_frag:Mx,cube_vert:Sx,cube_frag:Ex,depth_vert:wx,depth_frag:Tx,distance_vert:Ax,distance_frag:Rx,equirect_vert:Cx,equirect_frag:Ix,linedashed_vert:Px,linedashed_frag:Lx,meshbasic_vert:Dx,meshbasic_frag:Nx,meshlambert_vert:Ux,meshlambert_frag:Fx,meshmatcap_vert:Ox,meshmatcap_frag:Bx,meshnormal_vert:kx,meshnormal_frag:zx,meshphong_vert:Gx,meshphong_frag:Hx,meshphysical_vert:Vx,meshphysical_frag:Wx,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:$x,points_frag:Yx,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:Kx,sprite_frag:jx},we={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Qn={basic:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:sn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:sn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:sn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:sn([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:sn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:sn([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:sn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:sn([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:sn([we.common,we.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:sn([we.lights,we.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Qn.physical={uniforms:sn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Kl={r:0,b:0,g:0},Qx=new bt,Kf=new qe;Kf.set(-1,0,0,0,1,0,0,0,1);function e_(n,e,t,i,s,r){let a=new Ye(0),o=s===!0?0:1,c,l,u=null,f=0,d=null;function h(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let S=b.backgroundBlurriness>0;w=e.get(w,S)}return w}function p(b){let w=!1,S=h(b);S===null?m(a,o):S&&S.isColor&&(m(S,1),w=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,w){let S=h(w);S&&S.isCubeTexture?(l===void 0&&(l=new ze(new It(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:ps(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,C,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Kf),l.material.toneMapped=lt.getTransfer(S.colorSpace)!==dt,(u!==S||f!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ze(new Tn(2,2),new Zn({name:"BackgroundMaterial",uniforms:ps(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=lt.getTransfer(S.colorSpace)!==dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,w){b.getRGB(Kl,Gu(n)),t.buffers.color.setClear(Kl.r,Kl.g,Kl.b,w,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:_,dispose:g}}function t_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,R,I,T,D){let B=!1,W=f(M,T,I,R);r!==W&&(r=W,l(r.object)),B=h(M,T,I,D),B&&p(M,T,I,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,S(M,R,I,T),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,R,I,T){let D=T.wireframe===!0,B=i[R.id];B===void 0&&(B={},i[R.id]=B);let W=M.isInstancedMesh===!0?M.id:0,j=B[W];j===void 0&&(j={},B[W]=j);let Y=j[I.id];Y===void 0&&(Y={},j[I.id]=Y);let k=Y[D];return k===void 0&&(k=d(c()),Y[D]=k),k}function d(M){let R=[],I=[],T=[];for(let D=0;D<t;D++)R[D]=0,I[D]=0,T[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:T,object:M,attributes:{},index:null}}function h(M,R,I,T){let D=r.attributes,B=R.attributes,W=0,j=I.getAttributes();for(let Y in j)if(j[Y].location>=0){let G=D[Y],se=B[Y];if(se===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),G===void 0||G.attribute!==se||se&&G.data!==se.data)return!0;W++}return r.attributesNum!==W||r.index!==T}function p(M,R,I,T){let D={},B=R.attributes,W=0,j=I.getAttributes();for(let Y in j)if(j[Y].location>=0){let G=B[Y];G===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(G=M.instanceColor));let se={};se.attribute=G,G&&G.data&&(se.data=G.data),D[Y]=se,W++}r.attributes=D,r.attributesNum=W,r.index=T}function _(){let M=r.newAttributes;for(let R=0,I=M.length;R<I;R++)M[R]=0}function m(M){g(M,0)}function g(M,R){let I=r.newAttributes,T=r.enabledAttributes,D=r.attributeDivisors;I[M]=1,T[M]===0&&(n.enableVertexAttribArray(M),T[M]=1),D[M]!==R&&(n.vertexAttribDivisor(M,R),D[M]=R)}function b(){let M=r.newAttributes,R=r.enabledAttributes;for(let I=0,T=R.length;I<T;I++)R[I]!==M[I]&&(n.disableVertexAttribArray(I),R[I]=0)}function w(M,R,I,T,D,B,W){W===!0?n.vertexAttribIPointer(M,R,I,D,B):n.vertexAttribPointer(M,R,I,T,D,B)}function S(M,R,I,T){_();let D=T.attributes,B=I.getAttributes(),W=R.defaultAttributeValues;for(let j in B){let Y=B[j];if(Y.location>=0){let k=D[j];if(k===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(k=M.instanceColor)),k!==void 0){let G=k.normalized,se=k.itemSize,ce=e.get(k);if(ce===void 0)continue;let J=ce.buffer,ae=ce.type,Te=ce.bytesPerElement,Ne=ae===n.INT||ae===n.UNSIGNED_INT||k.gpuType===fl;if(k.isInterleavedBufferAttribute){let Se=k.data,Oe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,St=k.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ge=0;Ge<Y.locationSize;Ge++)g(Y.location+Ge,Se.meshPerAttribute);M.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ge=0;Ge<Y.locationSize;Ge++)m(Y.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ge=0;Ge<Y.locationSize;Ge++)w(Y.location+Ge,se/Y.locationSize,ae,G,Oe*Te,(St+se/Y.locationSize*Ge)*Te,Ne)}else{if(k.isInstancedBufferAttribute){for(let Se=0;Se<Y.locationSize;Se++)g(Y.location+Se,k.meshPerAttribute);M.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Se=0;Se<Y.locationSize;Se++)m(Y.location+Se);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Se=0;Se<Y.locationSize;Se++)w(Y.location+Se,se/Y.locationSize,ae,G,se*Te,se/Y.locationSize*Se*Te,Ne)}}else if(W!==void 0){let G=W[j];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(Y.location,G);break;case 3:n.vertexAttrib3fv(Y.location,G);break;case 4:n.vertexAttrib4fv(Y.location,G);break;default:n.vertexAttrib1fv(Y.location,G)}}}}b()}function P(){z();for(let M in i){let R=i[M];for(let I in R){let T=R[I];for(let D in T){let B=T[D];for(let W in B)u(B[W].object),delete B[W];delete T[D]}}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let I in R){let T=R[I];for(let D in T){let B=T[D];for(let W in B)u(B[W].object),delete B[W];delete T[D]}}delete i[M.id]}function x(M){for(let R in i){let I=i[R];for(let T in I){let D=I[T];if(D[M.id]===void 0)continue;let B=D[M.id];for(let W in B)u(B[W].object),delete B[W];delete D[M.id]}}}function E(M){for(let R in i){let I=i[R],T=M.isInstancedMesh===!0?M.id:0,D=I[T];if(D!==void 0){for(let B in D){let W=D[B];for(let j in W)u(W[j].object),delete W[j];delete D[B]}delete I[T],Object.keys(I).length===0&&delete i[R]}}}function z(){N(),a=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function n_(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let h=0;h<u;h++)d+=l[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function i_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==zn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==un&&x!==Bn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(He("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:S,maxSamples:P,samples:C}}function s_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Nn,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let b=r?0:i,w=b*4,S=g.clippingState||null;c.value=S,S=u(p,d,w,h);for(let P=0;P!==w;++P)S[P]=t[P];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=h+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=h;w!==_;++w,S+=4)a.copy(f[w]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ma=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new It(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:us});r.uniforms.tEquirect.value=t;let a=new ze(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=on),new ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Cf=256,r_=3,a_=20,jf=256,Qf=16,o_=3,l_=new O,c_=new Ye,Ql=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ir(1,10,null),this._boxMesh=new ze(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=l_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,h=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(c_));let m=new ir(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=h,c.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cf,xf(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===ar?this._setSize(e.image.length===0?Cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=If(e,!1,!1),i=Math.log2(e)-r_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=If(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=u_(),this._integrationMaterial=h_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-o_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=d_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function If(n,e,t){return new Ma(n,{minFilter:xi,generateMipmaps:e,type:kn,colorSpace:Lr,depthBuffer:t})}function Sa(n,e,t){return new Zn({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Zt,blending:us,depthTest:!1,depthWrite:!1})}function u_(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function h_(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function d_(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a_}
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
	`)}function Pf(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lf(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function f_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===ul||h===hl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ma(p.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===ul||h===hl,_=h===ds||h===ar;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ql(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return p&&b&&b.height>0||_&&b&&c(b)?(i===null&&(i=new Ql(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,h){return h===ul?d.mapping=ds:h===hl&&(d.mapping=ar),d}function c(d){let h=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&h++;return h===p}function l(d){let h=d.target;h.removeEventListener("dispose",l);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function p_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ls("WebGLRenderer: "+i+" extension not supported."),s}}}function m_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?Gr:zr,S=new w(Math.ceil(b/3)*6,1),P=S.array;if(_!==null){let x=_.array;g=_.version;for(let E=0,z=0;E<b;E+=3){let N=x[E+0],M=x[E+1],R=x[E+2];P[z++]=N,P[z++]=M,P[z++]=M,P[z++]=R,P[z++]=R,P[z++]=N}}else{g=m.version;for(let x=0,E=0;x<b;x+=3){let z=x+0,N=x+1,M=x+2;P[E++]=z,P[E++]=N,P[E++]=N,P[E++]=M,P[E++]=M,P[E++]=z}}S.version=g;let C=r.get(p);C&&e.remove(C),r.set(p,S)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function h(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:h}}function g_(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function l(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,f*a,h),t.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,h);let _=0;for(let m=0;m<h;m++)_+=d[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function x_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function __(n,e,t){let i=new WeakMap,s=new wt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let z=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;h===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let S=o.attributes.position.count*w,P=1;S>e.maxTextureSize&&(P=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let C=new Float32Array(S*P*4*f),x=new Fr(C,S,P,f);x.type=Bn,x.needsUpdate=!0;let E=w*4;for(let N=0;N<f;N++){let M=m[N],R=g[N],I=b[N],T=S*P*4*N;for(let D=0;D<M.count;D++){let B=D*E;h===!0&&(s.fromBufferAttribute(M,D),C[T+B+0]=s.x,C[T+B+1]=s.y,C[T+B+2]=s.z,C[T+B+3]=0),p===!0&&(s.fromBufferAttribute(R,D),C[T+B+4]=s.x,C[T+B+5]=s.y,C[T+B+6]=s.z,C[T+B+7]=0),_===!0&&(s.fromBufferAttribute(I,D),C[T+B+8]=s.x,C[T+B+9]=s.y,C[T+B+10]=s.z,C[T+B+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new ue(S,P)},i.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];let p=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function v_(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var y_={[yu]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[Su]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function b_(n,e,t,i,s,r){let a=new mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new gn;u.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let f=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(u,f),h=new ca(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,b=null,w=[],S=!1;this.setSize=function(P,C){a.setSize(P,C),o!==null&&o.setSize(P,C),c!==null&&c.setSize(P,C);for(let x=0;x<w.length;x++){let E=w[x];E.setSize&&E.setSize(P,C)}},this.setEffects=function(P){w=P,S=w.length>0&&w[0].isRenderPass===!0;let C=a.width,x=a.height;w.length>0&&o===null&&(o=new mn(C,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new mn(C,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(z=>z.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new mi(C,x),r===!0&&(l.format=_i,l.type=fs)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let z=0;z<w.length;z++){let N=w[z];N.setSize&&N.setSize(C,x),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(P,C){if(m||P.toneMapping===Kn&&w.length===0)return!1;if(b=C,C!==null){let x=C.width,E=C.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return S===!1&&P.setRenderTarget(a),g=P.toneMapping,P.toneMapping=Kn,!0},this.hasRenderPass=function(){return S},this.end=function(P,C){P.toneMapping=g,m=!0;let x=a,E=o;for(let z=0;z<w.length;z++){let N=w[z];N.enabled!==!1&&(N.render(P,E,x,C),N.needsSwap!==!1&&(x=E,E=E===o?c:o))}if(p!==P.outputColorSpace||_!==P.toneMapping){p=P.outputColorSpace,_=P.toneMapping,f.defines={},lt.getTransfer(p)===dt&&(f.defines.SRGB_TRANSFER="");let z=y_[_];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,P.setRenderTarget(b),P.render(d,h),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ep=new ln,tp=new mi(1,1),np=new Xr(1),ip=new Fr,sp=new Oo,rp=new Wr,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function cr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function tc(n,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function M_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function T_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Of.set(i),n.uniformMatrix2fv(this.addr,!1,Of),kt(t,i)}}function A_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Ff.set(i),n.uniformMatrix3fv(this.addr,!1,Ff),kt(t,i)}}function R_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Uf.set(i),n.uniformMatrix4fv(this.addr,!1,Uf),kt(t,i)}}function C_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function D_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function nc(n){return n.version===0&&(n.compareFunction=Ou,n.needsUpdate=!0),n}function O_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nc(tp):r=ep,t.setTexture2D(e||r,s)}function B_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sp,s)}function k_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nc(np):r=rp,t.setTextureCube(e||r,s)}function z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ip,s)}function G_(n){switch(n){case 5126:return M_;case 35664:return S_;case 35665:return E_;case 35666:return w_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return I_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return N_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return z_}}function H_(n,e){n.uniform1fv(this.addr,e)}function V_(n,e){let t=cr(e,this.size,2);n.uniform2fv(this.addr,t)}function W_(n,e){let t=cr(e,this.size,3);n.uniform3fv(this.addr,t)}function X_(n,e){let t=cr(e,this.size,4);n.uniform4fv(this.addr,t)}function q_(n,e){let t=cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $_(n,e){let t=cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Y_(n,e){let t=cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Z_(n,e){n.uniform1iv(this.addr,e)}function J_(n,e){n.uniform2iv(this.addr,e)}function K_(n,e){n.uniform3iv(this.addr,e)}function j_(n,e){n.uniform4iv(this.addr,e)}function Q_(n,e){n.uniform1uiv(this.addr,e)}function ev(n,e){n.uniform2uiv(this.addr,e)}function tv(n,e){n.uniform3uiv(this.addr,e)}function nv(n,e){n.uniform4uiv(this.addr,e)}function iv(n,e,t){let i=this.cache,s=e.length,r=tc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nc(tp):a=ep;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function sv(n,e,t){let i=this.cache,s=e.length,r=tc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sp,r[a])}function rv(n,e,t){let i=this.cache,s=e.length,r=tc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nc(np):a=rp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function av(n,e,t){let i=this.cache,s=e.length,r=tc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ip,r[a])}function ov(n){switch(n){case 5126:return H_;case 35664:return V_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return $_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return K_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}var ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=G_(t.type)}},Qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ov(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function Bf(n,e){n.seq.push(e),n.map[e.id]=e}function lv(n,e,t){let i=n.name,s=i.length;for(Ju.lastIndex=0;;){let r=Ju.exec(i),a=Ju.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bf(t,l===void 0?new ju(o,n,e):new Qu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new eh(o),Bf(t,f)),t=f}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);lv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function kf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var cv=37297,uv=0;function hv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var zf=new qe;function dv(n){lt._getMatrix(zf,lt.workingColorSpace,n);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Dr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hv(n.getShaderSource(e),o)}else return r}function fv(n,e){let t=dv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pv={[yu]:"Linear",[bu]:"Reinhard",[Mu]:"Cineon",[Su]:"ACESFilmic",[wu]:"AgX",[Tu]:"Neutral",[Eu]:"Custom"};function mv(n,e){let t=pv[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new O;function gv(){lt.getLuminanceCoefficients(jl);let n=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function _v(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ba(n){return n!==""}function Hf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(n){return n.replace(yv,bv)}function bv(n,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return th(t)}var Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(n){return n.replace(Mv,Sv)}function Sv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Ev={[da]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function wv(n){return Ev[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tv={[ar]:"ENVMAP_MODE_REFRACTION"};function Av(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rv={[vu]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function Cv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Rv[n.combine]||"ENVMAP_BLENDING_NONE"}function Iv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=wv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Av(t),f=Cv(t),d=xv(t),h=_v(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ba).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(_=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?je.tonemapping_pars_fragment:"",t.toneMapping!==Kn?mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,fv("linearToOutputTexel",t.outputColorSpace),gv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),a=th(a),a=Hf(a,t),a=Vf(a,t),o=th(o),o=Hf(o,t),o=Vf(o,t),a=Wf(a),o=Wf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+_+a,w=g+m+o,S=kf(s,s.VERTEX_SHADER,b),P=kf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,P),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(N){if(n.debug.checkShaderErrors){let M=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(P)||"",T=M.trim(),D=R.trim(),B=I.trim(),W=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,P);else{let Y=Gf(s,S,"vertex"),k=Gf(s,P,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+T+`
`+Y+`
`+k)}else T!==""?He("WebGLProgram: Program Info Log:",T):(D===""||B==="")&&(j=!1);j&&(N.diagnostics={runnable:W,programLog:T,vertexShader:{log:D,prefix:_},fragmentShader:{log:B,prefix:m}})}s.deleteShader(S),s.deleteShader(P),x=new lr(s,p),E=vv(s,p)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(p,cv)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=P,this}var Pv=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ih(e),t.set(e,i)),i}},ih=class{constructor(e){this.id=Pv++,this.code=e,this.usedTimes=0}};function Lv(n){return n===Bi||n===_a||n===va}function Dv(n,e,t,i,s,r){let a=new Or,o=new nh,c=new Set,l=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,E,z,N,M,R){let I=N.fog,T=M.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||D,B),j=d[x.type],Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&He("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let k=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,G=k!==void 0?k.length:0,se=0;T.morphAttributes.position!==void 0&&(se=1),T.morphAttributes.normal!==void 0&&(se=2),T.morphAttributes.color!==void 0&&(se=3);let ce,J,ae,Te;if(j){let Ee=Qn[j];ce=Ee.vertexShader,J=Ee.fragmentShader}else{ce=x.vertexShader,J=x.fragmentShader;let Ee=o.getVertexShaderStage(x),pt=o.getFragmentShaderStage(x);o.update(x,Ee,pt),ae=Ee.id,Te=pt.id}let Ne=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Oe=M.isInstancedMesh===!0,St=M.isBatchedMesh===!0,Ge=!!x.map,Qe=!!x.matcap,it=!!W,ie=it&&W.isPMREMTexture===!0,pe=!!x.aoMap,he=!!x.lightMap,Re=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,Ze=!!x.displacementMap,De=!!x.emissiveMap,st=!!x.metalnessMap,rt=!!x.roughnessMap,ut=x.anisotropy>0,F=x.clearcoat>0,Dt=x.diffuseRoughness>0,tt=x.dispersion>0,xt=x.retroreflectivity>0,ve=x.iridescence>0,Pt=x.sheen>0,ke=x.transmission>0,Xe=ut&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,v=F&&!!x.clearcoatNormalMap,q=F&&!!x.clearcoatRoughnessMap,re=Dt&&!!x.diffuseRoughnessMap,ne=ve&&!!x.iridescenceMap,de=ve&&!!x.iridescenceThicknessMap,ye=Pt&&!!x.sheenColorMap,Q=Pt&&!!x.sheenRoughnessMap,ee=!!x.specularMap,me=!!x.specularColorMap,L=!!x.specularIntensityMap,te=ke&&!!x.transmissionMap,K=ke&&!!x.thicknessMap,ge=!!x.gradientMap,le=!!x.alphaMap,fe=x.alphaTest>0,Ue=!!x.alphaHash,Ke=!!x.extensions,oe=Kn;x.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Be=ie?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Je={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:J,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:St,batchingColor:St&&M._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&M.instanceColor!==null,instancingMorph:Oe&&M.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ge,matcap:Qe,envMap:it,envMapMode:it&&W.mapping,envMapPMREM:ie,envMapMaxLod:ie?Be.length-1:null,envMapSize:ie?Be[0].width:null,aoMap:pe,lightMap:he,bumpMap:Re,normalMap:Me,displacementMap:Ze,emissiveMap:De,normalMapObjectSpace:Me&&x.normalMapType===af,normalMapTangentSpace:Me&&x.normalMapType===Zl,packedNormalMap:Me&&x.normalMapType===Zl&&Lv(x.normalMap.format),metalnessMap:st,roughnessMap:rt,anisotropy:ut,anisotropyMap:Xe,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:q,diffuseRoughness:Dt,diffuseRoughnessMap:re,dispersion:tt,retroreflection:xt,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:de,sheen:Pt,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:me,specularIntensityMap:L,transmission:ke,transmissionMap:te,thicknessMap:K,gradientMap:ge,opaque:x.transparent===!1&&x.blending===rr&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:fe,alphaHash:Ue,combine:x.combine,mapUv:Ge&&h(x.map.channel),aoMapUv:pe&&h(x.aoMap.channel),lightMapUv:he&&h(x.lightMap.channel),bumpMapUv:Re&&h(x.bumpMap.channel),normalMapUv:Me&&h(x.normalMap.channel),displacementMapUv:Ze&&h(x.displacementMap.channel),emissiveMapUv:De&&h(x.emissiveMap.channel),metalnessMapUv:st&&h(x.metalnessMap.channel),roughnessMapUv:rt&&h(x.roughnessMap.channel),anisotropyMapUv:Xe&&h(x.anisotropyMap.channel),clearcoatMapUv:A&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&h(x.sheenRoughnessMap.channel),specularMapUv:ee&&h(x.specularMap.channel),specularColorMapUv:me&&h(x.specularColorMap.channel),specularIntensityMapUv:L&&h(x.specularIntensityMap.channel),transmissionMapUv:te&&h(x.transmissionMap.channel),thicknessMapUv:K&&h(x.thicknessMap.channel),alphaMapUv:le&&h(x.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Me||ut),vertexNormals:!!T.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!T.attributes.uv&&(Ge||le),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||T.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:M.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:se,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:R.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ge&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)E.push(z),E.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let E=d[x.type],z;if(E){let N=Qn[E];z=Tf.clone(N.uniforms)}else z=x.uniforms;return z}function w(x,E){let z=u.get(E);return z!==void 0?++z.usedTimes:(z=new Iv(n,E,x,s),l.push(z),u.set(E,z)),z}function S(x){if(--x.usedTimes===0){let E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function C(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:b,acquireProgram:w,releaseProgram:S,releaseShaderCache:P,programs:l,dispose:C}}function Nv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Uv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $f(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,p,_,m,g){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:h,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},n[e]=b):(b.id=d.id,b.object=d,b.geometry=h,b.material=p,b.materialVariant=a(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=m,b.group=g),e++,b}function c(d,h,p,_,m,g,b){b.reversedDepth===!0&&(m=-m);let w=o(d,h,p,_,m,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):t.push(w)}function l(d,h,p,_,m,g){let b=o(d,h,p,_,m,g);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,h){t.length>1&&t.sort(d||Uv),i.length>1&&i.sort(h||qf),s.length>1&&s.sort(h||qf)}function f(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function Fv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new $f,n.set(i,[a])):s>=r.length?(a=new $f,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ov(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ye};break;case"SpotLight":t={position:new O,direction:new O,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Bv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var kv=0;function zv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gv(n){let e=new Ov,t=Bv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new bt,a=new bt;function o(l){let u=0,f=0,d=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let h=0,p=0,_=0,m=0,g=0,b=0,w=0,S=0,P=0,C=0,x=0,E=0,z=0,N=0;l.sort(zv);for(let R=0,I=l.length;R<I;R++){let T=l[R],D=T.color,B=T.intensity,W=T.distance,j=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Bi?j=T.shadow.map.texture:j=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=D.r*B,f+=D.g*B,d+=D.b*B;else if(T.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(T.sh.coefficients[Y],B);N++}else if(T.isSunLight){let Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let k=T.shadow,G=t.get(T);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=G,i.sunShadowMap[p]=j;let se=k.getViewportCount();for(let ce=0;ce<se;ce++)i.sunShadowMatrix[_+ce]=k.getMatrix(ce),i.sunShadowCascade[_+ce]=k._cascadeData[ce];_+=se,p++}i.sun[h]=Y,h++}else if(T.isDirectionalLight){let Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let k=T.shadow,G=t.get(T);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=j,i.directionalShadowMatrix[m]=T.shadow.matrix,P++}i.directional[m]=Y,m++}else if(T.isSpotLight){let Y=e.get(T);Y.position.setFromMatrixPosition(T.matrixWorld),Y.color.copy(D).multiplyScalar(B),Y.distance=W,Y.coneCos=Math.cos(T.angle),Y.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Y.decay=T.decay,i.spot[b]=Y;let k=T.shadow;if(T.map&&(i.spotLightMap[E]=T.map,E++,k.updateMatrices(T),T.castShadow&&z++),i.spotLightMatrix[b]=k.matrix,T.castShadow){let G=t.get(T);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,i.spotShadow[b]=G,i.spotShadowMap[b]=j,x++}b++}else if(T.isRectAreaLight){let Y=e.get(T);Y.color.copy(D).multiplyScalar(B),Y.halfWidth.set(T.width*.5,0,0),Y.halfHeight.set(0,T.height*.5,0),i.rectArea[w]=Y,w++}else if(T.isPointLight){let Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),Y.distance=T.distance,Y.decay=T.decay,T.castShadow){let k=T.shadow,G=t.get(T);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,G.shadowCameraNear=k.camera.near,G.shadowCameraFar=k.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=T.shadow.matrix,C++}i.point[g]=Y,g++}else if(T.isHemisphereLight){let Y=e.get(T);Y.skyColor.copy(T.color).multiplyScalar(B),Y.groundColor.copy(T.groundColor).multiplyScalar(B),i.hemi[S]=Y,S++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let M=i.hash;(M.sunLength!==h||M.directionalLength!==m||M.pointLength!==g||M.spotLength!==b||M.rectAreaLength!==w||M.hemiLength!==S||M.numSunShadows!==p||M.numDirectionalShadows!==P||M.numPointShadows!==C||M.numSpotShadows!==x||M.numSpotMaps!==E||M.numLightProbes!==N)&&(i.sun.length=h,i.directional.length=m,i.spot.length=b,i.rectArea.length=w,i.point.length=g,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=N,M.sunLength=h,M.directionalLength=m,M.pointLength=g,M.spotLength=b,M.rectAreaLength=w,M.hemiLength=S,M.numSunShadows=p,M.numDirectionalShadows=P,M.numPointShadows=C,M.numSpotShadows=x,M.numSpotMaps=E,M.numLightProbes=N,i.version=kv++)}function c(l,u){let f=0,d=0,h=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let b=0,w=l.length;b<w;b++){let S=l[b];if(S.isSunLight){let P=i.sun[f];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let P=i.directional[d];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),d++}else if(S.isSpotLight){let P=i.spot[p];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let P=i.rectArea[_];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let P=i.point[h];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){let P=i.hemi[m];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Yf(n){let e=new Gv(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Hv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yf(n),e.set(s,[o])):r>=a.length?(o=new Yf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`,Xv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],qv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Zf=new bt,ya=new O,Ku=new O;function $v(n,e,t){let i=new Di,s=new ue,r=new ue,a=new wt,o=new Zo,c=new Jo,l={},u=t.maxTextureSize,f={[Oi]:Zt,[Zt]:Oi,[Jn]:Jn},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Vv,fragmentShader:Wv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new gn;p.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let g=this.type;this.render=function(C,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===cl&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),R=n.state;R.setBlending(us),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(D=>D.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,D=C.length;T<D;T++){let B=C[T],W=B.shadow;if(W===void 0){He("WebGLShadowMap:",B,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();s.multiply(j),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,W.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||I===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===sr){if(B.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new mn(s.x,s.y,{format:Bi,type:kn,minFilter:on,magFilter:on,generateMipmaps:!1}),W.map.texture.name=B.name+".shadowMap",W.map.depthTexture=new mi(s.x,s.y,Bn),W.map.depthTexture.name=B.name+".shadowMapDepth",W.map.depthTexture.format=di,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vt,W.map.depthTexture.magFilter=Vt}else B.isPointLight?(W.map=new Ma(s.x),W.map.depthTexture=new Xr(s.x,On)):(W.map=new mn(s.x,s.y),W.map.depthTexture=new mi(s.x,s.y,On)),W.map.depthTexture.name=B.name+".shadowMap",W.map.depthTexture.format=di,this.type===da?(W.map.depthTexture.compareFunction=Y?Fu:Uu,W.map.depthTexture.minFilter=on,W.map.depthTexture.magFilter=on):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vt,W.map.depthTexture.magFilter=Vt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let k=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();B.isPointLight!==!0&&W.updateMatrices(B,E);let G=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let se=0;se<k;se++){let ce=W.getCamera(se);if(B.isPointLight){let J=W.camera,ae=W.matrix,Te=B.distance||J.far;Te!==J.far&&(J.far=Te,J.updateProjectionMatrix()),ya.setFromMatrixPosition(B.matrixWorld),J.position.copy(ya),Ku.copy(J.position),Ku.add(Xv[se]),J.up.copy(qv[se]),J.lookAt(Ku),J.updateMatrixWorld(),ae.makeTranslation(-ya.x,-ya.y,-ya.z),Zf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Zf,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,se),n.clear();else{se===0&&(n.setRenderTarget(W.map),n.clear());let J=W.getViewport(se);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),R.viewport(a)}i=W.getFrustum(se),S(x,E,ce,B,G,this.type)}W.isPointLightShadow!==!0&&this.type===sr&&b(W,E),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(z,N,M)};function b(C,x){let E=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null?C.mapPass=new mn(s.x,s.y,{format:Bi,type:kn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(x,null,E,d,_,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(x,null,E,h,_,null)}function w(C,x,E,z){let N=null,M=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(M!==void 0)N=M;else if(N=E.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=N.uuid,I=x.uuid,T=l[R];T===void 0&&(T={},l[R]=T);let D=T[I];D===void 0&&(D=N.clone(),T[I]=D,x.addEventListener("dispose",P)),N=D}if(N.visible=x.visible,N.wireframe=x.wireframe,z===sr?N.side=x.shadowSide!==null?x.shadowSide:x.side:N.side=x.shadowSide!==null?x.shadowSide:f[x.side],N.alphaMap=x.alphaMap,N.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,N.map=x.map,N.clipShadows=x.clipShadows,N.clippingPlanes=x.clippingPlanes,N.clipIntersection=x.clipIntersection,N.displacementMap=x.displacementMap,N.displacementScale=x.displacementScale,N.displacementBias=x.displacementBias,N.wireframeLinewidth=x.wireframeLinewidth,N.linewidth=x.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let R=n.properties.get(N);R.light=E}return N}function S(C,x,E,z,N,M){if(C.visible===!1)return;if(C.layers.test(N)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===sr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);let T=e.update(C),D=C.material;if(Array.isArray(D)){let B=T.groups;for(let W=0,j=B.length;W<j;W++){let Y=B[W],k=D[Y.materialIndex];if(k&&k.visible){let G=w(C,k,z,M);C.onBeforeShadow(n,C,x,E,T,G,Y),n.renderBufferDirect(E,null,T,G,C,Y),C.onAfterShadow(n,C,x,E,T,G,Y)}}}else if(D.visible){let B=w(C,D,z,M);C.onBeforeShadow(n,C,x,E,T,B,null),n.renderBufferDirect(E,null,T,B,C,null),C.onAfterShadow(n,C,x,E,T,B,null)}}let I=C.children;for(let T=0,D=I.length;T<D;T++)S(I[T],x,E,z,N,M)}function P(C){C.target.removeEventListener("dispose",P);for(let E in l){let z=l[E],N=C.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function Yv(n,e){function t(){let L=!1,te=new wt,K=null,ge=new wt(0,0,0,0);return{setMask:function(le){K!==le&&!L&&(n.colorMask(le,le,le,le),K=le)},setLocked:function(le){L=le},setClear:function(le,fe,Ue,Ke,oe){oe===!0&&(le*=Ke,fe*=Ke,Ue*=Ke),te.set(le,fe,Ue,Ke),ge.equals(te)===!1&&(n.clearColor(le,fe,Ue,Ke),ge.copy(te))},reset:function(){L=!1,K=null,ge.set(-1,0,0,0)}}}function i(){let L=!1,te=!1,K=null,ge=null,le=null;return{setReversed:function(fe){if(te!==fe){let Ue=e.get("EXT_clip_control");fe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),te=fe;let Ke=le;le=null,this.setClear(Ke)}},getReversed:function(){return te},setTest:function(fe){fe?Se(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(fe){K!==fe&&!L&&(n.depthMask(fe),K=fe)},setFunc:function(fe){if(te&&(fe=gf[fe]),ge!==fe){switch(fe){case wo:n.depthFunc(n.NEVER);break;case To:n.depthFunc(n.ALWAYS);break;case Ao:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case Ro:n.depthFunc(n.EQUAL);break;case Co:n.depthFunc(n.GEQUAL);break;case Io:n.depthFunc(n.GREATER);break;case Po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=fe}},setLocked:function(fe){L=fe},setClear:function(fe){le!==fe&&(le=fe,te&&(fe=1-fe),n.clearDepth(fe))},reset:function(){L=!1,K=null,ge=null,le=null,te=!1}}}function s(){let L=!1,te=null,K=null,ge=null,le=null,fe=null,Ue=null,Ke=null,oe=null;return{setTest:function(Be){L||(Be?Se(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(Be){te!==Be&&!L&&(n.stencilMask(Be),te=Be)},setFunc:function(Be,Je,Ee){(K!==Be||ge!==Je||le!==Ee)&&(n.stencilFunc(Be,Je,Ee),K=Be,ge=Je,le=Ee)},setOp:function(Be,Je,Ee){(fe!==Be||Ue!==Je||Ke!==Ee)&&(n.stencilOp(Be,Je,Ee),fe=Be,Ue=Je,Ke=Ee)},setLocked:function(Be){L=Be},setClear:function(Be){oe!==Be&&(n.clearStencil(Be),oe=Be)},reset:function(){L=!1,te=null,K=null,ge=null,le=null,fe=null,Ue=null,Ke=null,oe=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],_=null,m=!1,g=null,b=null,w=null,S=null,P=null,C=null,x=null,E=new Ye(0,0,0),z=0,N=!1,M=null,R=null,I=null,T=null,D=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=j>=2);let k=null,G={},se=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),J=new wt().fromArray(se),ae=new wt().fromArray(ce);function Te(L,te,K,ge){let le=new Uint8Array(4),fe=n.createTexture();n.bindTexture(L,fe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<K;Ue++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(te+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return fe}let Ne={};Ne[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),a.setFunc(Xs),Re(!1),Me(fu),Se(n.CULL_FACE),pe(us);function Se(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Oe(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function St(L,te){return d[L]!==te?(n.bindFramebuffer(L,te),d[L]=te,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Ge(L,te){let K=p,ge=!1;if(L){K=h.get(te),K===void 0&&(K=[],h.set(te,K));let le=L.textures;if(K.length!==le.length||K[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ue=le.length;fe<Ue;fe++)K[fe]=n.COLOR_ATTACHMENT0+fe;K.length=le.length,ge=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ge=!0);ge&&n.drawBuffers(K)}function Qe(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let it={[hs]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[kd]:n.FUNC_REVERSE_SUBTRACT};it[zd]=n.MIN,it[Gd]=n.MAX;let ie={[Hd]:n.ZERO,[Vd]:n.ONE,[Wd]:n.SRC_COLOR,[xu]:n.SRC_ALPHA,[Jd]:n.SRC_ALPHA_SATURATE,[Yd]:n.DST_COLOR,[qd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[_u]:n.ONE_MINUS_SRC_ALPHA,[Zd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[Qd]:n.CONSTANT_ALPHA,[ef]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(L,te,K,ge,le,fe,Ue,Ke,oe,Be){if(L===us){m===!0&&(Oe(n.BLEND),m=!1);return}if(m===!1&&(Se(n.BLEND),m=!0),L!==Od){if(L!==g||Be!==N){if((b!==hs||P!==hs)&&(n.blendEquation(n.FUNC_ADD),b=hs,P=hs),Be)switch(L){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pu:n.blendFunc(n.ONE,n.ONE);break;case mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ve("WebGLState: Invalid blending: ",L);break}else switch(L){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",L);break}w=null,S=null,C=null,x=null,E.set(0,0,0),z=0,g=L,N=Be}return}le=le||te,fe=fe||K,Ue=Ue||ge,(te!==b||le!==P)&&(n.blendEquationSeparate(it[te],it[le]),b=te,P=le),(K!==w||ge!==S||fe!==C||Ue!==x)&&(n.blendFuncSeparate(ie[K],ie[ge],ie[fe],ie[Ue]),w=K,S=ge,C=fe,x=Ue),(Ke.equals(E)===!1||oe!==z)&&(n.blendColor(Ke.r,Ke.g,Ke.b,oe),E.copy(Ke),z=oe),g=L,N=!1}function he(L,te){L.side===Jn?Oe(n.CULL_FACE):Se(n.CULL_FACE);let K=L.side===Zt;te&&(K=!K),Re(K),L.blending===rr&&L.transparent===!1?pe(us):pe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ge=L.stencilWrite;o.setTest(ge),ge&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),De(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(L){M!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),M=L)}function Me(L){L!==Ud?(Se(n.CULL_FACE),L!==R&&(L===fu?n.cullFace(n.BACK):L===Fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),R=L}function Ze(L){L!==I&&(W&&n.lineWidth(L),I=L)}function De(L,te,K){L?(Se(n.POLYGON_OFFSET_FILL),(T!==te||D!==K)&&(T=te,D=K,a.getReversed()&&(te=-te,K=-K),n.polygonOffset(te,K))):Oe(n.POLYGON_OFFSET_FILL)}function st(L){L?Se(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function rt(L){L===void 0&&(L=n.TEXTURE0+B-1),k!==L&&(n.activeTexture(L),k=L)}function ut(L,te,K){K===void 0&&(k===null?K=n.TEXTURE0+B-1:K=k);let ge=G[K];ge===void 0&&(ge={type:void 0,texture:void 0},G[K]=ge),(ge.type!==L||ge.texture!==te)&&(k!==K&&(n.activeTexture(K),k=K),n.bindTexture(L,te||Ne[L]),ge.type=L,ge.texture=te)}function F(){let L=G[k];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function tt(){try{n.compressedTexImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function xt(){try{n.texSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ve(){try{n.texSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Pt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Xe(){try{n.texStorage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function v(){try{n.texImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function q(){try{n.texImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function re(L){return f[L]!==void 0?f[L]:n.getParameter(L)}function ne(L,te){f[L]!==te&&(n.pixelStorei(L,te),f[L]=te)}function de(L){J.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function ye(L){ae.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ae.copy(L))}function Q(L,te){let K=l.get(te);K===void 0&&(K=new WeakMap,l.set(te,K));let ge=K.get(L);ge===void 0&&(ge=n.getUniformBlockIndex(te,L.name),n.uniformBlockBinding(te,ge,ge),K.set(L,ge))}function ee(L,te,K){let le=l.get(te).get(L);c[le]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,K),c[le]=K)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},k=null,G={},d={},c={},h=new WeakMap,p=[],_=null,m=!1,g=null,b=null,w=null,S=null,P=null,C=null,x=null,E=new Ye(0,0,0),z=0,N=!1,M=null,R=null,I=null,T=null,D=null,J.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Oe,bindFramebuffer:St,drawBuffers:Ge,useProgram:Qe,setBlending:pe,setMaterial:he,setFlipSided:Re,setCullFace:Me,setLineWidth:Ze,setPolygonOffset:De,setScissorTest:st,activeTexture:rt,bindTexture:ut,unbindTexture:F,compressedTexImage2D:Dt,compressedTexImage3D:tt,texImage2D:v,texImage3D:q,pixelStorei:ne,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Xe,texStorage3D:A,texSubImage2D:xt,texSubImage3D:ve,compressedTexSubImage2D:Pt,compressedTexSubImage3D:ke,scissor:de,viewport:ye,reset:me}}function Zv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return m?new OffscreenCanvas(A,v):Nr("canvas")}function b(A,v,q){let re=1,ne=Xe(A);if((ne.width>q||ne.height>q)&&(re=q/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let de=Math.floor(re*ne.width),ye=Math.floor(re*ne.height);d===void 0&&(d=g(de,ye));let Q=v?g(de,ye):d;return Q.width=de,Q.height=ye,Q.getContext("2d").drawImage(A,0,0,de,ye),He("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+de+"x"+ye+")."),Q}else return"data"in A&&He("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function w(A){return A.generateMipmaps}function S(A){n.generateMipmap(A)}function P(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(A,v,q,re,ne,de=!1){if(A!==null){if(n[A]!==void 0)return n[A];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ye;re&&(ye=e.get("EXT_texture_norm16"),ye||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8),q===n.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),q===n.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),v===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),v===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8),q===n.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),q===n.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(q===n.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),q===n.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){let ee=de?Dr:lt.getTransfer(ne);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=ee===dt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),q===n.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(A,v){let q;return A?v===null||v===On||v===fs?q=n.DEPTH24_STENCIL8:v===Bn?q=n.DEPTH32F_STENCIL8:v===or&&(q=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===On||v===fs?q=n.DEPTH_COMPONENT24:v===Bn?q=n.DEPTH_COMPONENT32F:v===or&&(q=n.DEPTH_COMPONENT16),q}function E(A,v){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Vt&&A.minFilter!==on?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function z(A){let v=new WeakRef(A);i.get(A).__ref=v,p.add(v),_.register(A,v,v)}function N(A){let v=i.get(A).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function M(A){I(A.target)}function R(A){T(A.target)}function I(A){A.removeEventListener("dispose",M),N(A),B(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function T(A){A.removeEventListener("dispose",R),N(A),j(A)}function D(){for(let A of p){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?T(v):I(v))}p.clear(),f.clear()}function B(A){let v=i.get(A);if(v.__webglInit===void 0)return;let q=A.source,re=h.get(q);if(re){let ne=re[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&W(A),Object.keys(re).length===0&&h.delete(q)}i.remove(A)}function W(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let q=A.source,re=h.get(q);delete re[v.__cacheKey],a.memory.textures--}function j(A){let v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let q=A.depthTexture;if(q&&q.renderTarget===A&&I(q),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let de=0;de<v.__webglFramebuffer[ne].length;de++)n.deleteFramebuffer(v.__webglFramebuffer[ne][de]);else n.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[ne]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let re=A.textures;for(let ne=0,de=re.length;ne<de;ne++){let ye=i.get(re[ne]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(re[ne])}i.remove(A)}let Y=0;function k(){Y=0}function G(){return Y}function se(A){Y=A}function ce(){let A=Y;return A>=s.maxTextures&&He("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function J(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ae(A,v){let q=i.get(A);if(A.isVideoTexture&&Pt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){let re=A.image;if(re===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{he(q,A,v);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+v)}function Te(A,v){let q=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){he(q,A,v);return}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+v)}function Ne(A,v){let q=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){he(q,A,v);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+v)}function Se(A,v){let q=i.get(A);if(A.version>0&&q.__version!==A.version){Re(q,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+v)}let Oe={[qs]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[Lo]:n.MIRRORED_REPEAT},St={[Vt]:n.NEAREST,[sf]:n.NEAREST_MIPMAP_NEAREST,[fa]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[dl]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},Ge={[lf]:n.NEVER,[Ou]:n.ALWAYS,[cf]:n.LESS,[Uu]:n.LEQUAL,[uf]:n.EQUAL,[Fu]:n.GEQUAL,[hf]:n.GREATER,[df]:n.NOTEQUAL};function Qe(A,v){if(v.type===Bn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===on||v.magFilter===dl||v.magFilter===fa||v.magFilter===xi||v.minFilter===on||v.minFilter===dl||v.minFilter===fa||v.minFilter===xi)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Oe[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Oe[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Oe[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,St[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,St[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Vt||v.minFilter!==fa&&v.minFilter!==xi||v.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function it(A,v){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",M),z(v));let re=v.source,ne=h.get(re);ne===void 0&&(ne={},h.set(re,ne));let de=J(v);if(de!==A.__cacheKey){ne[de]===void 0&&(ne[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ne[de].usedTimes++;let ye=ne[A.__cacheKey];ye!==void 0&&(ne[A.__cacheKey].usedTimes--,ye.usedTimes===0&&W(v)),A.__cacheKey=de,A.__webglTexture=ne[de].texture}return q}function ie(A,v,q){return Math.floor(Math.floor(A/q)/v)}function pe(A,v,q,re){let de=A.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,q,re,v.data);else{de.sort((L,te)=>L.start-te.start);let ye=0;for(let L=1;L<de.length;L++){let te=de[ye],K=de[L],ge=te.start+te.count,le=ie(K.start,v.width,4),fe=ie(te.start,v.width,4);K.start<=ge+1&&le===fe&&ie(K.start+K.count-1,v.width,4)===le?te.count=Math.max(te.count,K.start+K.count-te.start):(++ye,de[ye]=K)}de.length=ye+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let L=0,te=de.length;L<te;L++){let K=de[L],ge=Math.floor(K.start/4),le=Math.ceil(K.count/4),fe=ge%v.width,Ue=Math.floor(ge/v.width),Ke=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(n.TEXTURE_2D,0,fe,Ue,Ke,oe,q,re,v.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function he(A,v,q){let re=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=n.TEXTURE_3D);let ne=it(A,v),de=v.source;t.bindTexture(re,A.__webglTexture,n.TEXTURE0+q);let ye=i.get(de);if(de.version!==ye.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let oe=lt.getPrimaries(lt.workingColorSpace),Be=v.colorSpace===vi?null:lt.getPrimaries(v.colorSpace),Je=v.colorSpace===vi||oe===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=b(v.image,!1,s.maxTextureSize);ee=ke(v,ee);let me=r.convert(v.format,v.colorSpace),L=r.convert(v.type),te=C(v.internalFormat,me,L,v.normalized,v.colorSpace,v.isVideoTexture);Qe(re,v);let K,ge=v.mipmaps,le=v.isVideoTexture!==!0,fe=ye.__version===void 0||ne===!0,Ue=de.dataReady,Ke=E(v,ee);if(v.isDepthTexture)te=x(v.format===_i,v.type),fe&&(le?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,me,L,null));else if(v.isDataTexture)if(ge.length>0){le&&fe&&t.texStorage2D(n.TEXTURE_2D,Ke,te,ge[0].width,ge[0].height);for(let oe=0,Be=ge.length;oe<Be;oe++)K=ge[oe],le?Ue&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,me,L,K.data):t.texImage2D(n.TEXTURE_2D,oe,te,K.width,K.height,0,me,L,K.data);v.generateMipmaps=!1}else le?(fe&&t.texStorage2D(n.TEXTURE_2D,Ke,te,ee.width,ee.height),Ue&&pe(v,ee,me,L)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,me,L,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){le&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,te,ge[0].width,ge[0].height,ee.depth);for(let oe=0,Be=ge.length;oe<Be;oe++)if(K=ge[oe],v.format!==zn)if(me!==null)if(le){if(Ue)if(v.layerUpdates.size>0){let Je=Wu(K.width,K.height,v.format,v.type);for(let Ee of v.layerUpdates){let pt=K.data.subarray(Ee*Je/K.data.BYTES_PER_ELEMENT,(Ee+1)*Je/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ee,K.width,K.height,1,me,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,ee.depth,me,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,te,K.width,K.height,ee.depth,0,K.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,ee.depth,me,L,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,te,K.width,K.height,ee.depth,0,me,L,K.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{le&&fe&&t.texStorage2D(n.TEXTURE_2D,Ke,te,ge[0].width,ge[0].height);for(let oe=0,Be=ge.length;oe<Be;oe++)K=ge[oe],v.format!==zn?me!==null?le?Ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,me,K.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,te,K.width,K.height,0,K.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ue&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,me,L,K.data):t.texImage2D(n.TEXTURE_2D,oe,te,K.width,K.height,0,me,L,K.data)}else if(v.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,te,ee.width,ee.height,ee.depth),Ue)if(v.layerUpdates.size>0){let oe=Wu(ee.width,ee.height,v.format,v.type);for(let Be of v.layerUpdates){let Je=ee.data.subarray(Be*oe/ee.data.BYTES_PER_ELEMENT,(Be+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,ee.width,ee.height,1,me,L,Je)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,L,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,me,L,ee.data);else if(v.isData3DTexture)le?(fe&&t.texStorage3D(n.TEXTURE_3D,Ke,te,ee.width,ee.height,ee.depth),Ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,L,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,me,L,ee.data);else if(v.isFramebufferTexture){if(fe)if(le)t.texStorage2D(n.TEXTURE_2D,Ke,te,ee.width,ee.height);else{let oe=ee.width,Be=ee.height;for(let Je=0;Je<Ke;Je++)t.texImage2D(n.TEXTURE_2D,Je,te,oe,Be,0,me,L,null),oe>>=1,Be>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),f.add(v),oe.onpaint=Be=>{let Je=Be.changedElements;for(let Ee of f)Je.includes(Ee.image)&&(Ee.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Je=n.RGBA,Ee=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Je,Ee,pt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(le&&fe){let oe=Xe(ge[0]);t.texStorage2D(n.TEXTURE_2D,Ke,te,oe.width,oe.height)}for(let oe=0,Be=ge.length;oe<Be;oe++)K=ge[oe],le?Ue&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me,L,K):t.texImage2D(n.TEXTURE_2D,oe,te,me,L,K);v.generateMipmaps=!1}else if(le){if(fe){let oe=Xe(ee);t.texStorage2D(n.TEXTURE_2D,Ke,te,oe.width,oe.height)}Ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,L,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,me,L,ee);w(v)&&v.mipmapsAutoUpdate===!0&&S(re),ye.__version=de.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Re(A,v,q){if(v.image.length!==6)return;let re=it(A,v),ne=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+q);let de=i.get(ne);if(ne.version!==de.__version||re===!0){t.activeTexture(n.TEXTURE0+q);let ye=lt.getPrimaries(lt.workingColorSpace),Q=v.colorSpace===vi?null:lt.getPrimaries(v.colorSpace),ee=v.colorSpace===vi||ye===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let me=v.isCompressedTexture||v.image[0].isCompressedTexture,L=v.image[0]&&v.image[0].isDataTexture,te=[];for(let Ee=0;Ee<6;Ee++)!me&&!L?te[Ee]=b(v.image[Ee],!0,s.maxCubemapSize):te[Ee]=L?v.image[Ee].image:v.image[Ee],te[Ee]=ke(v,te[Ee]);let K=te[0],ge=r.convert(v.format,v.colorSpace),le=r.convert(v.type),fe=C(v.internalFormat,ge,le,v.normalized,v.colorSpace),Ue=v.isVideoTexture!==!0,Ke=de.__version===void 0||re===!0,oe=ne.dataReady,Be=E(v,K);Qe(n.TEXTURE_CUBE_MAP,v);let Je;if(v.isDepthTexture){if(fe=x(v.format===_i,v.type),Ke)if(Ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,K.width,K.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,K.width,K.height,0,ge,le,null)}else if(me){Ue&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,fe,K.width,K.height);for(let Ee=0;Ee<6;Ee++){Je=te[Ee].mipmaps;for(let pt=0;pt<Je.length;pt++){let zt=Je[pt];v.format!==zn?ge!==null?Ue?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,0,0,zt.width,zt.height,ge,zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,fe,zt.width,zt.height,0,zt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,0,0,zt.width,zt.height,ge,le,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,fe,zt.width,zt.height,0,ge,le,zt.data)}}}else{if(Je=v.mipmaps,Ue&&Ke){Je.length>0&&Be++;let Ee=Xe(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,fe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(L){Ue?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,te[Ee].width,te[Ee].height,ge,le,te[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,te[Ee].width,te[Ee].height,0,ge,le,te[Ee].data);for(let pt=0;pt<Je.length;pt++){let wi=Je[pt].image[Ee].image;Ue?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,0,0,wi.width,wi.height,ge,le,wi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,fe,wi.width,wi.height,0,ge,le,wi.data)}}else{Ue?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ge,le,te[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,ge,le,te[Ee]);for(let pt=0;pt<Je.length;pt++){let zt=Je[pt];Ue?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,0,0,ge,le,zt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,fe,ge,le,zt.image[Ee])}}}w(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),de.__version=ne.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Me(A,v,q,re,ne,de){let ye=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),ee=C(q.internalFormat,ye,Q,q.normalized,q.colorSpace),me=i.get(v),L=i.get(q);if(L.__renderTarget=v,!me.__hasExternalTextures){let te=Math.max(1,v.width>>de),K=Math.max(1,v.height>>de);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,de,ee,te,K,v.depth,0,ye,Q,null):t.texImage2D(ne,de,ee,te,K,0,ye,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ve(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ne,L.__webglTexture,0,xt(v)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ne,L.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(A,v,q){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let re=v.depthTexture,ne=re&&re.isDepthTexture?re.type:null,de=x(v.stencilBuffer,ne),ye=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(v),de,v.width,v.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(v),de,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,de,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,A)}else{let re=v.textures;for(let ne=0;ne<re.length;ne++){let de=re[ne],ye=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),ee=C(de.internalFormat,ye,Q,de.normalized,de.colorSpace);ve(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(v),ee,v.width,v.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(v),ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ee,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(A,v,q){let re=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(v.depthTexture);ne.__renderTarget=v;let de=re?v.depthTexture.image[0]:v.depthTexture.image;(!ne.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),re?Se(v.depthTexture,0):ae(v.depthTexture,0);let ye=ne.__webglTexture,Q=xt(v),ee=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,me=v.depthTexture.format===_i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===di)ve(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,ye,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,ye,0);else if(v.depthTexture.format===_i)ve(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,ye,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(A){let v=i.get(A),q=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let re=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let ne=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),v.__depthDisposeCallback=ne}v.__boundDepthTexture=re}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(q)for(let re=0;re<6;re++)De(v.__webglFramebuffer[re],A,re);else A.texture.mipmaps.length>0?De(v.__webglFramebuffer[0],A,0):De(v.__webglFramebuffer,A,0);else if(q){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=n.createRenderbuffer(),Ze(v.__webglDepthbuffer[re],A,!1);else{let ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,de)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ze(v.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(A,v,q){let re=i.get(A);v!==void 0&&Me(re.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&st(A)}function ut(A){let v=A.texture,q=i.get(A),re=i.get(v);A.addEventListener("dispose",R),z(A);let ne=A.textures,de=A.isWebGLCubeRenderTarget===!0,ye=ne.length>1;if(ye||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=v.version,a.memory.textures++),de){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let ee=0;ee<v.mipmaps.length;ee++)q.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else q.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(v.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)q.__webglFramebuffer[Q]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ye)for(let Q=0,ee=ne.length;Q<ee;Q++){let me=i.get(ne[Q]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ve(A)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let ee=ne[Q];q.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let me=r.convert(ee.format,ee.colorSpace),L=r.convert(ee.type),te=C(ee.internalFormat,me,L,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),K=xt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,te,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(q.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Me(q.__webglFramebuffer[Q][ee],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Me(q.__webglFramebuffer[Q],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,ee=ne.length;Q<ee;Q++){let me=ne[Q],L=i.get(me),te=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,L.__webglTexture),Qe(te,me),Me(q.__webglFramebuffer,A,me,n.COLOR_ATTACHMENT0+Q,te,0),w(me)&&S(te)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),Qe(Q,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Me(q.__webglFramebuffer[ee],A,v,n.COLOR_ATTACHMENT0,Q,ee);else Me(q.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,Q,0);w(v)?S(Q):v.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&st(A)}function F(A){let v=A.textures;for(let q=0,re=v.length;q<re;q++){let ne=v[q];if(w(ne)&&ne.mipmapsAutoUpdate===!0){let de=P(A),ye=i.get(ne).__webglTexture;t.bindTexture(de,ye),S(de),t.unbindTexture()}}}let Dt=[];function tt(A){if(A.samples>0){if(ve(A)===!1){let v=A.textures,q=A.width,re=A.height,ne=n.COLOR_BUFFER_BIT,de=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(A),Q=v.length>1;if(Q)for(let me=0;me<v.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let me=0;me<v.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let L=i.get(v[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,q,re,0,0,q,re,ne,n.NEAREST),c===!0&&(Dt.length=0,Dt.push(n.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Dt.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let me=0;me<v.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let L=i.get(v[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function ve(A){let v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Pt(A){let v=a.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function ke(A,v){let q=A.colorSpace,re=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==Lr&&q!==vi&&(lt.getTransfer(q)===dt?(re!==zn||ne!==un)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",q)),v}function Xe(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=ce,this.resetTextureUnits=k,this.getTextureUnits=G,this.setTextureUnits=se,this.setTexture2D=ae,this.setTexture2DArray=Te,this.setTexture3D=Ne,this.setTextureCube=Se,this.rebindTextures=rt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ve,this.dispose=D}function Jv(n,e){function t(i,s=vi){let r,a=lt.getTransfer(s);if(i===un)return n.UNSIGNED_BYTE;if(i===pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ru)return n.BYTE;if(i===Cu)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===On)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Lu)return n.ALPHA;if(i===Du)return n.RGB;if(i===zn)return n.RGBA;if(i===di)return n.DEPTH_COMPONENT;if(i===_i)return n.DEPTH_STENCIL;if(i===Nu)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===Bi)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===_l)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===xa)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===yl||i===bl||i===Ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===El||i===wl||i===Tl||i===Al||i===_a||i===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sl||i===El)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tl)return r.COMPRESSED_R11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_a)return r.COMPRESSED_RG11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Gl||i===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Wl||i===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vl)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===$l||i===va||i===Yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:Kv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends qn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,p=null,_=typeof XRWebGLBinding!="undefined",m=new sh,g={},b=t.getContextAttributes(),w=null,S=null,P=[],C=[],x=new ue,E=null,z=null,N=new nn;N.viewport=new wt;let M=new nn;M.viewport=new wt;let R=[N,M],I=new ol,T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ae=P[J];return ae===void 0&&(ae=new Js,P[J]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(J){let ae=P[J];return ae===void 0&&(ae=new Js,P[J]=ae),ae.getGripSpace()},this.getHand=function(J){let ae=P[J];return ae===void 0&&(ae=new Js,P[J]=ae),ae.getHandSpace()};function B(J){let ae=C.indexOf(J.inputSource);if(ae===-1)return;let Te=P[ae];Te!==void 0&&(Te.update(J.inputSource,J.frame,l||a),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let J=0;J<P.length;J++){let ae=C[J];ae!==null&&(C[J]=null,P[J].disconnect(ae))}T=null,D=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(w),h=null,d=null,f=null,s=null,S=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),z!==null){let J=z.camera;J.fov=z.fov,J.zoom=z.zoom,J.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ne=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=b.stencil?_i:di,Ne=b.stencil?fs:On);let Oe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new mn(d.textureWidth,d.textureHeight,{format:zn,type:un,depthTexture:new mi(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new mn(h.framebufferWidth,h.framebufferHeight,{format:zn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(J){for(let ae=0;ae<J.removed.length;ae++){let Te=J.removed[ae],Ne=C.indexOf(Te);Ne>=0&&(C[Ne]=null,P[Ne].disconnect(Te))}for(let ae=0;ae<J.added.length;ae++){let Te=J.added[ae],Ne=C.indexOf(Te);if(Ne===-1){for(let Oe=0;Oe<P.length;Oe++)if(Oe>=C.length){C.push(Te),Ne=Oe;break}else if(C[Oe]===null){C[Oe]=Te,Ne=Oe;break}if(Ne===-1)break}let Se=P[Ne];Se&&Se.connect(Te)}}function Y(J,ae){ae===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ae.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ae=J.near,Te=J.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),I.near=M.near=N.near=ae,I.far=M.far=N.far=Te,(T!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),T=I.near,D=I.far),I.layers.mask=J.layers.mask|6,N.layers.mask=I.layers.mask&-5,M.layers.mask=I.layers.mask&-3;let Ne=J.parent,Se=I.cameras;Y(I,Ne);for(let Oe=0;Oe<Se.length;Oe++)Y(Se[Oe],Ne);I.projectionMatrix.copy(N.projectionMatrix),I.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&J.isPerspectiveCamera&&(z={camera:J,fov:J.fov,zoom:J.zoom}),k(J,I,Ne)};function k(J,ae,Te){Te===null?J.matrix.copy(ae.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(ae.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=No*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(J){return g[J]};let G=null;function se(J,ae){if(u=ae.getViewerPose(l||a),p=ae,u!==null){let Te=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let Ne=!1;Te.length!==I.cameras.length&&(I.cameras.length=0,Ne=!0);for(let Ge=0;Ge<Te.length;Ge++){let Qe=Te[Ge],it=null;if(h!==null)it=h.getViewport(Qe);else{let pe=f.getViewSubImage(d,Qe);it=pe.viewport,Ge===0&&(e.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(S))}let ie=R[Ge];ie===void 0&&(ie=new nn,ie.layers.enable(Ge),ie.viewport=new wt,R[Ge]=ie),ie.matrix.fromArray(Qe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Qe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(it.x,it.y,it.width,it.height),Ge===0&&(I.matrix.copy(ie.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ne===!0&&I.cameras.push(ie)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Ge=f.getDepthInformation(Te[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,s.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Ge=0;Ge<Te.length;Ge++){let Qe=Te[Ge].camera;if(Qe){let it=g[Qe];it||(it=new qr,g[Qe]=it);let ie=f.getCameraImage(Qe);it.sourceTexture=ie}}}}for(let Te=0;Te<P.length;Te++){let Ne=C[Te],Se=P[Te];Ne!==null&&Se!==void 0&&Se.update(Ne,ae,l||a)}G&&G(J,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let ce=new Jf;ce.setAnimationLoop(se),this.setAnimationLoop=function(J){G=J},this.dispose=function(){}}},Qv=new bt,ap=new qe;ap.set(-1,0,0,0,1,0,0,0,1);function ey(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Gu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&h(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,b,w):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Zt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Zt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),w=b.envMap,S=b.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ap),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,b,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ty(n,e,t,i){let s={},r={};function a(b,w){let S=w.program;i.uniformBlockBinding(b,S,s[b.id])}function o(b,w){let S=s[b.id];S===void 0&&(p(b),S=c(b),s[b.id]=S,b.addEventListener("dispose",m));let P=w.program;i.updateUBOMapping(b,P);let C=e.render.frame;r[b.id]!==C&&(l(b),r[b.id]=C)}function c(b){let w=n.createBuffer(),S=b.__size,P=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,P),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(b){let w=s[b.id],S=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let C=0,x=S.length;C<x;C++){let E=S[C];if(Array.isArray(E))for(let z=0,N=E.length;z<N;z++)u(E[z],C,z,P);else u(E,C,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,w,S,P){if(d(b,w,S,P)===!0){let C=b.__offset,x=b.value;if(Array.isArray(x)){let E=0;for(let z=0;z<x.length;z++){let N=x[z],M=_(N,!0);f(N,b.__data,E),E+=M.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,b.__data)}}function f(b,w,S){typeof b=="number"||typeof b=="boolean"?w[S]=b:b.isMatrix3?(w[S]=b.elements[0],w[S+1]=b.elements[1],w[S+2]=b.elements[2],w[S+3]=0,w[S+4]=b.elements[3],w[S+5]=b.elements[4],w[S+6]=b.elements[5],w[S+7]=0,w[S+8]=b.elements[6],w[S+9]=b.elements[7],w[S+10]=b.elements[8],w[S+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-S),S):b.toArray(w,S)}function d(b,w,S,P){let C=b.value,x=w+"_"+S;if(Array.isArray(C)){P[x]===void 0&&(P[x]=[]);let E=P[x],z=!1;for(let N=0;N<C.length;N++)h(C[N],E,N)===!0&&(z=!0);return z}return h(C,P,x)}function h(b,w,S){if(w[S]===void 0)return typeof b=="number"||typeof b=="boolean"?w[S]=b:ArrayBuffer.isView(b)?w[S]=b.slice():w[S]=b.clone(),!0;{let P=w[S];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return w[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function p(b){let w=b.uniforms,S=0,P=16;for(let x=0,E=w.length;x<E;x++){let z=Array.isArray(w[x])?w[x]:[w[x]];for(let N=0,M=z.length;N<M;N++){let R=z[N],I=Array.isArray(R.value)?R.value:[R.value],T=Array.isArray(w[x])||Array.isArray(R.value),D=S;for(let W=0,j=I.length;W<j;W++){let Y=I[W],k=_(Y,T),G=S%P,se=G%k.boundary,ce=G+se;S+=se,ce!==0&&P-ce<k.storage&&(S+=P-ce),W===0&&(D=S),S+=k.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((S-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let C=S%P;return C>0&&(S+=P-C),b.__size=S,b.__cache={},this}function _(b,w){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):He("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){let w=b.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function iy(){return jn===null&&(jn=new zo(ny,16,16,Bi,kn),jn.name="DFG_LUT",jn.minFilter=on,jn.magFilter=on,jn.wrapS=Xn,jn.wrapT=Xn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var ec=class{constructor(e={}){let{canvas:t=ff(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=un}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=h,m=new Set([_l,xl,gl]),g=new Set([un,On,or,fs,pl,ml]),b=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},P=null,C=null,x=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,M=!1,R=null,I=null,T=null,D=null;this._outputColorSpace=Ft;let B=0,W=0,j=null,Y=-1,k=null,G=new wt,se=new wt,ce=null,J=new Ye(0),ae=0,Te=t.width,Ne=t.height,Se=1,Oe=null,St=null,Ge=new wt(0,0,Te,Ne),Qe=new wt(0,0,Te,Ne),it=!1,ie=new Di,pe=new Go,he=!1,Re=!1,Me=new bt,Ze=new O,De=new wt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ut(){return j===null?Se:1}let F=i;function Dt(y,U){return t.getContext(y,U)}let tt,xt,ve,Pt,ke,Xe,A,v,q,re,ne,de,ye,Q,ee,me,L,te,K,ge,le,fe,Ue;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){let U="webgl2";if(F=Dt(U,y),F===null)throw Dt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(y){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ve("WebGLRenderer: "+y.message),y}function Ke(){tt=new p_(F),tt.init(),le=new Jv(F,tt),xt=new i_(F,tt,e,le),ve=new Yv(F,tt),xt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),I=F.createFramebuffer(),T=F.createFramebuffer(),D=F.createFramebuffer(),Pt=new x_(F),ke=new Nv,Xe=new Zv(F,tt,ve,ke,xt,le,Pt),A=new f_(N),v=new vg(F),fe=new t_(F,v),q=new m_(F,v,Pt,fe),re=new v_(F,q,v,fe,Pt),te=new __(F,xt,Xe),ee=new s_(ke),ne=new Dv(N,A,tt,xt,fe,ee),de=new ey(N,ke),ye=new Fv,Q=new Hv(tt),L=new e_(N,A,ve,re,p,c),me=new $v(N,re,xt),Ue=new ty(F,Pt,xt,ve),K=new n_(F,tt,Pt),ge=new g_(F,tt,Pt),Pt.programs=ne.programs,N.capabilities=xt,N.extensions=tt,N.properties=ke,N.renderLists=ye,N.shadowMap=me,N.state=ve,N.info=Pt}_!==un&&(z=new b_(_,t.width,t.height,o,s,r));let oe=new rh(N,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=tt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=tt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(y){y!==void 0&&(Se=y,this.setSize(Te,Ne,!1))},this.getSize=function(y){return y.set(Te,Ne)},this.setSize=function(y,U,Z=!0){if(oe.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=y,Ne=U,t.width=Math.floor(y*Se),t.height=Math.floor(U*Se),Z===!0&&(t.style.width=y+"px",t.style.height=U+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Te*Se,Ne*Se).floor()},this.setDrawingBufferSize=function(y,U,Z){Te=y,Ne=U,Se=Z,t.width=Math.floor(y*Z),t.height=Math.floor(U*Z),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(_===un){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(G)},this.getViewport=function(y){return y.copy(Ge)},this.setViewport=function(y,U,Z,X){y.isVector4?Ge.set(y.x,y.y,y.z,y.w):Ge.set(y,U,Z,X),ve.viewport(G.copy(Ge).multiplyScalar(ut()).round())},this.getScissor=function(y){return y.copy(Qe)},this.setScissor=function(y,U,Z,X){y.isVector4?Qe.set(y.x,y.y,y.z,y.w):Qe.set(y,U,Z,X),ve.scissor(se.copy(Qe).multiplyScalar(ut()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(y){ve.setScissorTest(it=y)},this.setOpaqueSort=function(y){Oe=y},this.setTransparentSort=function(y){St=y},this.getClearColor=function(y){return y.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,Z=!0){let X=0;if(y){let $=!1;if(j!==null){let be=j.texture.format;$=m.has(be)}if($){let be=j.texture.type,Ce=g.has(be),_e=L.getClearColor(),Ae=L.getClearAlpha(),Le=_e.r,$e=_e.g,at=_e.b;Ce?(b[0]=Le,b[1]=$e,b[2]=at,b[3]=Ae,F.clearBufferuiv(F.COLOR,0,b)):(w[0]=Le,w[1]=$e,w[2]=at,w[3]=Ae,F.clearBufferiv(F.COLOR,0,w))}else X|=F.COLOR_BUFFER_BIT}U&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),R=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),L.dispose(),ye.dispose(),Q.dispose(),Xe.dispose(),ke.dispose(),A.dispose(),re.dispose(),q.dispose(),fe.dispose(),Ue.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",$h),oe.removeEventListener("sessionend",Yh),es.stop()};function Be(y){y.preventDefault(),Ur("WebGLRenderer: Context Lost."),M=!0}function Je(){Ur("WebGLRenderer: Context Restored."),M=!1;let y=Pt.autoReset,U=me.enabled,Z=me.autoUpdate,X=me.needsUpdate,$=me.type;Ke(),Pt.autoReset=y,me.enabled=U,me.autoUpdate=Z,me.needsUpdate=X,me.type=$}function Ee(y){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function pt(y){let U=y.target;U.removeEventListener("dispose",pt),zt(U)}function zt(y){wi(y),ke.remove(y)}function wi(y){let U=ke.get(y).programs;U!==void 0&&(U.forEach(function(Z){ne.releaseProgram(Z)}),y.isShaderMaterial&&ne.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,Z,X,$,be){U===null&&(U=st);let Ce=$.isMesh&&$.matrixWorld.determinantAffine()<0,_e=lm(y,U,Z,X,$);ve.setMaterial(X,Ce);let Ae=Z.index,Le=1;if(X.wireframe===!0){if(Ae=q.getWireframeAttribute(Z),Ae===void 0)return;Le=2}let $e=Z.drawRange,at=Z.attributes.position,Ie=$e.start*Le,ot=($e.start+$e.count)*Le;be!==null&&(Ie=Math.max(Ie,be.start*Le),ot=Math.min(ot,(be.start+be.count)*Le)),Ae!==null?(Ie=Math.max(Ie,0),ot=Math.min(ot,Ae.count)):at!=null&&(Ie=Math.max(Ie,0),ot=Math.min(ot,at.count));let Nt=ot-Ie;if(Nt<0||Nt===1/0)return;fe.setup($,X,_e,Z,Ae);let yt,_t=K;if(Ae!==null&&(yt=v.get(Ae),_t=ge,_t.setIndex(yt)),$.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*ut()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if($.isLine){let jt=X.linewidth;jt===void 0&&(jt=1),ve.setLineWidth(jt*ut()),$.isLineSegments?_t.setMode(F.LINES):$.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else $.isPoints?_t.setMode(F.POINTS):$.isSprite&&_t.setMode(F.TRIANGLES);if($.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))_t.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let jt=$._multiDrawStarts,Pe=$._multiDrawCounts,rn=$._multiDrawCount,ht=Ae?v.get(Ae).bytesPerElement:1,ts=ke.get(X).currentProgram.getUniforms();for(let Qt=0;Qt<rn;Qt++)ts.setValue(F,"_gl_DrawID",Qt),_t.render(jt[Qt]/ht,Pe[Qt])}else if($.isInstancedMesh)_t.renderInstances(Ie,Nt,$.count);else if(Z.isInstancedBufferGeometry){let jt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pe=Math.min(Z.instanceCount,jt);_t.renderInstances(Ie,Nt,Pe)}else _t.render(Ie,Nt)};function qh(y,U,Z,X){R!==null&&y.isNodeMaterial&&R.setObject(X,y),he===!0&&ee.setState(y,Z,!1),y.transparent===!0&&y.side===Jn&&y.forceSinglePass===!1?(y.side=Zt,y.needsUpdate=!0,yr(y,U,X),y.side=Oi,y.needsUpdate=!0,yr(y,U,X),y.side=Jn):yr(y,U,X)}this.compile=function(y,U,Z=null){Z===null&&(Z=y),R!==null&&R.renderStart(y,U,Z),C=Q.get(Z),C.init(U),E.push(C),Z.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),y!==Z&&y.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),C.setupLights(),R!==null&&R.updateLights(C.state.lightsArray),Re=this.localClippingEnabled,he=ee.init(this.clippingPlanes,Re),he===!0&&ee.setGlobalState(this.clippingPlanes,U),R!==null&&me.render(C.state.shadowsArray,Z,U);let X=new Set;return y.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let be=$.material;if(be)if(Array.isArray(be))for(let Ce=0;Ce<be.length;Ce++){let _e=be[Ce];qh(_e,Z,U,$),X.add(_e)}else qh(be,Z,U,$),X.add(be)}),C=E.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(y,U,Z=null){let X=this.compile(y,U,Z);return new Promise($=>{function be(){if(X.forEach(function(Ce){let Ae=ke.get(Ce).currentProgram;(Ae===void 0||Ae.isReady())&&X.delete(Ce)}),X.size===0){$(y);return}setTimeout(be,10)}tt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Ac=null;function am(y){Ac&&Ac(y)}function $h(){es.stop()}function Yh(){es.start()}let es=new Jf;es.setAnimationLoop(am),typeof self!="undefined"&&es.setContext(self),this.setAnimationLoop=function(y){Ac=y,oe.setAnimationLoop(y),y===null?es.stop():es.start()},oe.addEventListener("sessionstart",$h),oe.addEventListener("sessionend",Yh),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R!==null&&R.renderStart(y,U);let Z=oe.enabled===!0&&oe.isPresenting===!0,X=z!==null&&(j===null||Z)&&z.begin(N,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),y.isScene===!0&&y.onBeforeRender(N,y,U,j),C=Q.get(y,E.length),C.init(U),C.state.textureUnits=Xe.getTextureUnits(),E.push(C),Me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pe.setFromArrayCamera(U):ie.setFromProjectionMatrix(Me,En,U.reversedDepth),Re=this.localClippingEnabled,he=ee.init(this.clippingPlanes,Re),P=ye.get(y,x.length),P.init(),x.push(P),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ce=N.xr.getDepthSensingMesh();Ce!==null&&Rc(Ce,U,-1/0,N.sortObjects)}Rc(y,U,0,N.sortObjects),P.finish(),R!==null&&R.updateLights(C.state.lightsArray),N.sortObjects===!0&&P.sort(Oe,St),rt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,rt&&L.addToRenderList(P,y),this.info.autoReset===!0&&this.info.reset(),he===!0&&ee.beginShadows();let $=C.state.shadowsArray;if(me.render($,y,U),he===!0&&ee.endShadows(),(X&&z.hasRenderPass())===!1){let Ce=P.opaque,_e=P.transmissive;if(C.setupLights(),U.isArrayCamera){let Ae=U.cameras;if(_e.length>0)for(let Le=0,$e=Ae.length;Le<$e;Le++){let at=Ae[Le];Jh(Ce,_e,y,at)}rt&&L.render(y);for(let Le=0,$e=Ae.length;Le<$e;Le++){let at=Ae[Le];Zh(P,y,at,at.viewport)}}else _e.length>0&&Jh(Ce,_e,y,U),rt&&L.render(y),Zh(P,y,U)}j!==null&&W===0&&(Xe.updateMultisampleRenderTarget(j),Xe.updateRenderTargetMipmap(j)),X&&z.end(N),y.isScene===!0&&y.onAfterRender(N,y,U),fe.resetDefaultState(),Y=-1,k=null,E.pop(),E.length>0?(C=E[E.length-1],Xe.setTextureUnits(C.state.textureUnits),he===!0&&ee.setGlobalState(N.clippingPlanes,C.state.camera)):C=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,R!==null&&R.renderEnd()};function Rc(y,U,Z,X){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)C.pushLight(y),y.castShadow&&C.pushShadow(y);else if(y.isSprite){let Ce=U.isArrayCamera?pe:ie;if(!y.frustumCulled||y.intersectsFrustum(Ce)){X&&De.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Me);let _e=re.update(y),Ae=y.material;Ae.visible&&P.push(y,_e,Ae,Z,De.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Ce=U.isArrayCamera?pe:ie;if(!y.frustumCulled||y.intersectsFrustum(Ce)){let _e=re.update(y),Ae=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),De.copy(y.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),De.copy(_e.boundingSphere.center)),De.applyMatrix4(y.matrixWorld).applyMatrix4(Me)),Array.isArray(Ae)){let Le=_e.groups;for(let $e=0,at=Le.length;$e<at;$e++){let Ie=Le[$e],ot=Ae[Ie.materialIndex];ot&&ot.visible&&P.push(y,_e,ot,Z,De.z,Ie,U)}}else Ae.visible&&P.push(y,_e,Ae,Z,De.z,null,U)}}}let be=y.children;for(let Ce=0,_e=be.length;Ce<_e;Ce++)Rc(be[Ce],U,Z,X)}function Zh(y,U,Z,X){let{opaque:$,transmissive:be,transparent:Ce}=y;C.setupLightsView(Z),he===!0&&ee.setGlobalState(N.clippingPlanes,Z),X&&ve.viewport(G.copy(X)),$.length>0&&Za($,U,Z),be.length>0&&Za(be,U,Z),Ce.length>0&&Za(Ce,U,Z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Jh(y,U,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[X.id]===void 0){let Ie=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[X.id]=new mn(1,1,{generateMipmaps:!0,type:Ie?kn:un,minFilter:xi,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let be=C.state.transmissionRenderTarget[X.id],Ce=X.viewport||G;be.setSize(Ce.z*N.transmissionResolutionScale,Ce.w*N.transmissionResolutionScale);let _e=N.getRenderTarget(),Ae=N.getActiveCubeFace(),Le=N.getActiveMipmapLevel();N.setRenderTarget(be),N.getClearColor(J),ae=N.getClearAlpha(),ae<1&&N.setClearColor(16777215,.5),N.clear(),rt&&L.render(Z);let $e=N.toneMapping;N.toneMapping=Kn;let at=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),C.setupLightsView(X),he===!0&&ee.setGlobalState(N.clippingPlanes,X),Za(y,Z,X),Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ot=0,Nt=U.length;ot<Nt;ot++){let yt=U[ot],{object:_t,geometry:jt,material:Pe,group:rn}=yt;if(Pe.side===Jn&&_t.layers.test(X.layers)){let ht=Pe.side;Pe.side=Zt,Pe.needsUpdate=!0,Kh(_t,Z,X,jt,Pe,rn),Pe.side=ht,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be))}N.setRenderTarget(_e,Ae,Le),N.setClearColor(J,ae),at!==void 0&&(X.viewport=at),N.toneMapping=$e}function Za(y,U,Z){let X=U.isScene===!0?U.overrideMaterial:null;for(let $=0,be=y.length;$<be;$++){let Ce=y[$],{object:_e,geometry:Ae,group:Le}=Ce,$e=Ce.material;$e.allowOverride===!0&&X!==null&&($e=X),_e.layers.test(Z.layers)&&Kh(_e,U,Z,Ae,$e,Le)}}function Kh(y,U,Z,X,$,be){R!==null&&$.isNodeMaterial&&R.setObject(y,$),y.onBeforeRender(N,U,Z,X,$,be),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),$.onBeforeRender(N,U,Z,X,y,be),$.transparent===!0&&$.side===Jn&&$.forceSinglePass===!1?($.side=Zt,$.needsUpdate=!0,N.renderBufferDirect(Z,U,X,$,y,be),$.side=Oi,$.needsUpdate=!0,N.renderBufferDirect(Z,U,X,$,y,be),$.side=Jn):N.renderBufferDirect(Z,U,X,$,y,be),y.onAfterRender(N,U,Z,X,$,be)}function jh(y){let U=0;for(let Z of y)Z.texture!==null&&U++;return U}function yr(y,U,Z){U.isScene!==!0&&(U=st);let X=ke.get(y),$=C.state.lights,be=C.state.shadowsArray,Ce=$.state.version,_e=ne.getParameters(y,$.state,be,U,Z,C.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(_e),Le=X.programs;X.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;let $e=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;X.envMap=A.get(y.envMap||X.environment,$e),X.envMapRotation=X.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Le===void 0&&(y.addEventListener("dispose",pt),Le=new Map,X.programs=Le,X.programVariants=new Map);let at=Le.get(Ae);if(at!==void 0){if(X.currentProgram===at&&X.lightsStateVersion===Ce)return ed(y,_e),at}else _e.uniforms=ne.getUniforms(y),R!==null&&y.isNodeMaterial&&R.build(y,Z,_e),y.onBeforeCompile(_e,N),at=ne.acquireProgram(_e,Ae),Le.set(Ae,at),X.uniforms=_e.uniforms;let Ie=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ie.clippingPlanes=ee.uniform),ed(y,_e),X.needsLights=um(y),X.lightsStateVersion=Ce,X.needsLights&&(Ie.ambientLightColor.value=$.state.ambient,Ie.lightProbe.value=$.state.probe,Ie.sunLights.value=$.state.sun,Ie.sunLightShadows.value=$.state.sunShadow,Ie.directionalLights.value=$.state.directional,Ie.directionalLightShadows.value=$.state.directionalShadow,Ie.spotLights.value=$.state.spot,Ie.spotLightShadows.value=$.state.spotShadow,Ie.rectAreaLights.value=$.state.rectArea,Ie.ltc_1.value=$.state.rectAreaLTC1,Ie.ltc_2.value=$.state.rectAreaLTC2,Ie.pointLights.value=$.state.point,Ie.pointLightShadows.value=$.state.pointShadow,Ie.hemisphereLights.value=$.state.hemi,Ie.sunShadowMatrix.value=$.state.sunShadowMatrix,Ie.sunShadowCascade.value=$.state.sunShadowCascade,Ie.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ie.spotLightMatrix.value=$.state.spotLightMatrix,Ie.spotLightMap.value=$.state.spotLightMap,Ie.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=jh(C.state.lightProbeGridArray),X.currentProgram=at,X.uniformsList=null,at}function om(y,U,Z,X,$){let be=ke.get(y),Ce=be.currentProgram.id+","+X+","+$,_e=be.programVariants.get(Ce);return _e===void 0?(_e=yr(y,U,Z),be.programVariants.set(Ce,_e)):(be.currentProgram=_e,be.uniformsList=null,be.outputColorSpace=X,be.toneMapping=$),_e}function Qh(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=lr.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function ed(y,U){let Z=ke.get(y);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function lm(y,U,Z,X,$){U.isScene!==!0&&(U=st),Xe.resetTextureUnits();let be=U.fog,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,_e=j===null?N.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:lt.workingColorSpace,Ae=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Le=A.get(X.envMap||Ce,Ae),$e=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,at=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,Nt=!!Z.morphAttributes.color,yt=Kn;X.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(yt=N.toneMapping);let _t=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,jt=_t!==void 0?_t.length:0,Pe=ke.get(X),rn=C.state.lights;if(he===!0&&(Re===!0||y!==k)){let At=y===k&&X.id===Y;ee.setState(X,y,At)}let ht=!1,ts=!1;X.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==rn.state.version||$.isBatchedMesh&&Pe.batching===!1||!$.isBatchedMesh&&Pe.batching===!0||$.isBatchedMesh&&Pe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Pe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Pe.instancing===!1||!$.isInstancedMesh&&Pe.instancing===!0||$.isSkinnedMesh&&Pe.skinning===!1||!$.isSkinnedMesh&&Pe.skinning===!0||$.isInstancedMesh&&Pe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Pe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Pe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Pe.instancingMorph===!1&&$.morphTexture!==null||Pe.envMap!==Le||X.fog===!0&&Pe.fog!==be||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==$e||Pe.vertexTangents!==at||Pe.morphTargets!==Ie||Pe.morphNormals!==ot||Pe.morphColors!==Nt||Pe.morphTargetsCount!==jt||Pe.numLightProbeGrids!==jh(C.state.lightProbeGridArray)?ht=!0:(Pe.outputColorSpace!==_e||Pe.toneMapping!==yt)&&(ts=!0):(ht=!0,Pe.__version=X.version);let Qt=Pe.currentProgram;(ht===!0||ts===!0)&&(Qt=ts===!0?om(X,U,$,_e,yt):yr(X,U,$),R&&X.isNodeMaterial&&R.onUpdateProgram(X,Qt,Pe));let Ja=!1,Ti=!1,ns=!1,ct=Qt.getUniforms(),$t=Pe.uniforms;if(ve.useProgram(Qt.program)&&(Ja=!0,Ti=!0,ns=!0),X.id!==Y&&(Y=X.id,Ti=!0),Ja||k!==y){ve.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ct.setValue(F,"projectionMatrix",y.projectionMatrix),ct.setValue(F,"viewMatrix",y.matrixWorldInverse);let Gt=ct.map.cameraPosition;Gt!==void 0&&Gt.setValue(F,Ze.setFromMatrixPosition(y.matrixWorld)),xt.logarithmicDepthBuffer&&ct.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ct.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),k!==y&&(k=y,Ti=!0,ns=!0)}if(Pe.needsLights&&(rn.state.sunShadowMap.length>0&&ct.setValue(F,"sunShadowMap",rn.state.sunShadowMap,Xe),rn.state.directionalShadowMap.length>0&&ct.setValue(F,"directionalShadowMap",rn.state.directionalShadowMap,Xe),rn.state.spotShadowMap.length>0&&ct.setValue(F,"spotShadowMap",rn.state.spotShadowMap,Xe),rn.state.pointShadowMap.length>0&&ct.setValue(F,"pointShadowMap",rn.state.pointShadowMap,Xe)),$.isSkinnedMesh){ct.setOptional(F,$,"bindMatrix"),ct.setOptional(F,$,"bindMatrixInverse");let At=$.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ct.setValue(F,"boneTexture",At.boneTexture,Xe))}$.isBatchedMesh&&(ct.setOptional(F,$,"batchingTexture"),ct.setValue(F,"batchingTexture",$._matricesTexture,Xe),ct.setOptional(F,$,"batchingIdTexture"),ct.setValue(F,"batchingIdTexture",$._indirectTexture,Xe),ct.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&ct.setValue(F,"batchingColorTexture",$._colorsTexture,Xe));let In=Z.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&te.update($,Z,Qt),(Ti||Pe.receiveShadow!==$.receiveShadow)&&(Pe.receiveShadow=$.receiveShadow,ct.setValue(F,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&($t.envMapIntensity.value=U.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=iy()),Ti){if(ct.setValue(F,"toneMappingExposure",N.toneMappingExposure),Pe.needsLights&&cm($t,ns),be&&X.fog===!0&&de.refreshFogUniforms($t,be),de.refreshMaterialUniforms($t,X,Se,Ne,C.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let At=S,Gt=0;for(let si of C.state.lightProbeGridArray)si.texture!==null&&(At.textures[Gt]=si.texture,At.min[Gt]=si.boundingBox.min,At.max[Gt]=si.boundingBox.max,At.resolution[Gt]=si.resolution,Gt++);for(let si in At)At[si].length=Gt;$t.probesSH.value=At.textures,$t.probesMin.value=At.min,$t.probesMax.value=At.max,$t.probesResolution.value=At.resolution}lr.upload(F,Qh(Pe),$t,Xe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(lr.upload(F,Qh(Pe),$t,Xe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ct.setValue(F,"center",$.center),ct.setValue(F,"modelViewMatrix",$.modelViewMatrix),ct.setValue(F,"normalMatrix",$.normalMatrix),ct.setValue(F,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let At=X.uniformsGroups;for(let Gt=0,si=At.length;Gt<si;Gt++){let nd=At[Gt];Ue.update(nd,Qt),Ue.bind(nd,Qt)}}return Qt}function cm(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function um(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,U,Z){let X=ke.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ke.get(y.texture).__webglTexture=U,ke.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let Z=ke.get(y);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,Z=0){j=y,B=U,W=Z;let X=null,$=!1,be=!1;if(y){let _e=ke.get(y);if(_e.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),G.copy(y.viewport),se.copy(y.scissor),ce=y.scissorTest,ve.viewport(G),ve.scissor(se),ve.setScissorTest(ce),Y=-1;return}else if(_e.__webglFramebuffer===void 0)Xe.setupRenderTarget(y);else if(_e.__hasExternalTextures)Xe.rebindTextures(y,ke.get(y.texture).__webglTexture,ke.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let $e=y.depthTexture;if(_e.__boundDepthTexture!==$e){if($e!==null&&ke.has($e)&&(y.width!==$e.image.width||y.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(y)}}let Ae=y.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(be=!0);let Le=ke.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?X=Le[U][Z]:X=Le[U],$=!0):y.samples>0&&Xe.useMultisampledRTT(y)===!1?X=ke.get(y).__webglMultisampledFramebuffer:Array.isArray(Le)?X=Le[Z]:X=Le,G.copy(y.viewport),se.copy(y.scissor),ce=y.scissorTest}else G.copy(Ge).multiplyScalar(Se).floor(),se.copy(Qe).multiplyScalar(Se).floor(),ce=it;if(Z!==0&&(X=I),ve.bindFramebuffer(F.FRAMEBUFFER,X)&&ve.drawBuffers(y,X),ve.viewport(G),ve.scissor(se),ve.setScissorTest(ce),$){let _e=ke.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,Z)}else if(be){let _e=U;for(let Ae=0;Ae<y.textures.length;Ae++){let Le=ke.get(y.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Le.__webglTexture,Z,_e)}}else if(y!==null&&Z!==0){let _e=ke.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,Z)}Y=-1};function td(y){let U=ke.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=xt.textureFormatReadable(y.format),U.__typeReadable=xt.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,Z,X,$,be,Ce,_e=0){if(!(y&&y.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ke.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){ve.bindFramebuffer(F.FRAMEBUFFER,Ae);try{let Le=y.textures[_e],$e=Le.format,at=Le.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let Ie=td(Le);if(Ie.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-X&&Z>=0&&Z<=y.height-$&&F.readPixels(U,Z,X,$,le.convert($e),le.convert(at),be)}finally{let Le=j!==null?ke.get(j).__webglFramebuffer:null;ve.bindFramebuffer(F.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(y,U,Z,X,$,be,Ce,_e=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ke.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(U>=0&&U<=y.width-X&&Z>=0&&Z<=y.height-$){ve.bindFramebuffer(F.FRAMEBUFFER,Ae);let Le=y.textures[_e],$e=Le.format,at=Le.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let Ie=td(Le);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ot),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),F.readPixels(U,Z,X,$,le.convert($e),le.convert(at),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Nt=j!==null?ke.get(j).__webglFramebuffer:null;ve.bindFramebuffer(F.FRAMEBUFFER,Nt);let yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await mf(F,yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ot),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ot),F.deleteSync(yt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,Z=0){let X=Math.pow(2,-Z),$=Math.floor(y.image.width*X),be=Math.floor(y.image.height*X),Ce=U!==null?U.x:0,_e=U!==null?U.y:0;Xe.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Ce,_e,$,be),ve.unbindTexture()},this.copyTextureToTexture=function(y,U,Z=null,X=null,$=0,be=0){let Ce,_e,Ae,Le,$e,at,Ie,ot,Nt,yt=y.isCompressedTexture?y.mipmaps[be]:y.image;if(Z!==null)Ce=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Le=Z.min.x,$e=Z.min.y,at=Z.isBox3?Z.min.z:0;else{let ct=Math.pow(2,-$);Ce=Math.floor(yt.width*ct),_e=Math.floor(yt.height*ct),y.isDataArrayTexture?Ae=yt.depth:y.isData3DTexture?Ae=Math.floor(yt.depth*ct):Ae=1,Le=0,$e=0,at=0}X!==null?(Ie=X.x,ot=X.y,Nt=X.z):(Ie=0,ot=0,Nt=0);let _t=le.convert(U.format),jt=le.convert(U.type),Pe;U.isData3DTexture?(Xe.setTexture3D(U,0),Pe=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xe.setTexture2DArray(U,0),Pe=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(U,0),Pe=F.TEXTURE_2D),ve.activeTexture(F.TEXTURE0),ve.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let rn=ve.getParameter(F.UNPACK_ROW_LENGTH),ht=ve.getParameter(F.UNPACK_IMAGE_HEIGHT),ts=ve.getParameter(F.UNPACK_SKIP_PIXELS),Qt=ve.getParameter(F.UNPACK_SKIP_ROWS),Ja=ve.getParameter(F.UNPACK_SKIP_IMAGES);ve.pixelStorei(F.UNPACK_ROW_LENGTH,yt.width),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt.height),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,Le),ve.pixelStorei(F.UNPACK_SKIP_ROWS,$e),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,at);let Ti=y.isDataArrayTexture||y.isData3DTexture,ns=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let ct=ke.get(y),$t=ke.get(U),In=ke.get(ct.__renderTarget),At=ke.get($t.__renderTarget);ve.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Gt=0;Gt<Ae;Gt++)Ti&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(y).__webglTexture,$,at+Gt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(U).__webglTexture,be,Nt+Gt)),F.blitFramebuffer(Le,$e,Le+Ce,$e+_e,Ie,ot,Ie+Ce,ot+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||y.isRenderTargetTexture||ke.has(y)){let ct=ke.get(y),$t=ke.get(U);ve.bindFramebuffer(F.READ_FRAMEBUFFER,T),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let In=0;In<Ae;In++)Ti?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ct.__webglTexture,$,at+In):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,$),ns?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.__webglTexture,be,Nt+In):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$t.__webglTexture,be),$!==0?F.blitFramebuffer(Le,$e,Le+Ce,$e+_e,Ie,ot,Ie+Ce,ot+_e,F.COLOR_BUFFER_BIT,F.NEAREST):ns?F.copyTexSubImage3D(Pe,be,Ie,ot,Nt+In,Le,$e,Ce,_e):F.copyTexSubImage2D(Pe,be,Ie,ot,Le,$e,Ce,_e);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ns?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Pe,be,Ie,ot,Nt,Ce,_e,Ae,_t,jt,yt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,be,Ie,ot,Nt,Ce,_e,Ae,_t,yt.data):F.texSubImage3D(Pe,be,Ie,ot,Nt,Ce,_e,Ae,_t,jt,yt):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,be,Ie,ot,Ce,_e,_t,jt,yt.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,be,Ie,ot,yt.width,yt.height,_t,yt.data):F.texSubImage2D(F.TEXTURE_2D,be,Ie,ot,Ce,_e,_t,jt,yt);ve.pixelStorei(F.UNPACK_ROW_LENGTH,rn),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,ts),ve.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,Ja),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Pe),ve.unbindTexture()},this.initRenderTarget=function(y){ke.get(y).__webglFramebuffer===void 0&&Xe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Xe.setTextureCube(y,0):y.isData3DTexture?Xe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Xe.setTexture2DArray(y,0):Xe.setTexture2D(y,0),ve.unbindTexture()},this.resetState=function(){B=0,W=0,j=null,ve.reset(),fe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var V=n=>document.querySelector(n),Gn=(n,e,t)=>Math.max(e,Math.min(t,n)),ms=(n,e,t)=>n+(e-n)*t,Ot=n=>(Math.round(n*10)/10).toString().replace(".",",");function ah(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}var ur={name:"Bolt",chassis:"wheels",body:"box",head:"sphere",eyes:"round",arms:"none",color:"#4cc9ff",color2:"#ffd23f",pers:{jovial:75,maladroit:40,bougon:30,curieux:60},battery:"aa4",motors:"dc6",buck:"buck1",brain:"mcu",wire:"fin",modules:[]},op=n=>JSON.parse(JSON.stringify(n)),xe=op(ur),Lt={kid:!1},We={badges:[],missions:[],kidMissions:[],collected:[],bonus:0,kidDone:[]},ft={code:`# Bienvenue ! Utilise les boutons ou \xE9cris du Python.
`,kidSeq:[]},et={},lp=()=>We.collected.length+We.bonus,oh="robolabo_v2";function gt(){try{localStorage.setItem(oh,JSON.stringify({cfg:xe,settings:Lt,progress:We,code:ft.code,kidSeq:ft.kidSeq}))}catch{}}function cp(){try{let n=localStorage.getItem(oh);if(!n)return!1;let e=JSON.parse(n);if(Object.assign(xe,e.cfg||{}),Array.isArray(xe.traits)){let t={jovial:50,maladroit:50,bougon:50,curieux:50};xe.traits.forEach(i=>{i in t&&(t[i]=85)}),xe.pers=t,delete xe.traits}return xe.pers=Object.assign({},ur.pers,xe.pers||{}),e.settings&&Object.assign(Lt,e.settings),e.progress&&Object.assign(We,e.progress),typeof e.code=="string"&&(ft.code=e.code),Array.isArray(e.kidSeq)&&(ft.kidSeq=e.kidSeq),!0}catch{return!1}}function up(){Object.assign(xe,op(ur)),Object.assign(We,{badges:[],missions:[],kidMissions:[],collected:[],bonus:0,kidDone:[]}),ft.code=`# Bienvenue ! Utilise les boutons ou \xE9cris du Python.
`,ft.kidSeq=[];try{localStorage.removeItem(oh)}catch{}}function Wt(n,e=4500){let t=V("#toast");t.textContent=n,t.classList.remove("hidden"),clearTimeout(Wt.t),Wt.t=setTimeout(()=>t.classList.add("hidden"),e)}var yi={wiring:{icon:"\u{1F50C}",label:"Brevet de c\xE2blage",how:"R\xE9ussis le mini-jeu \xAB Brancher \xBB (onglet Int\xE9rieur de l'atelier)."},cables:{icon:"\u{1F9F5}",label:"Brevet des c\xE2bles",how:"R\xE9ussis le mini-jeu \xAB Quel c\xE2ble ? \xBB (onglet Int\xE9rieur de l'atelier)."},soudure:{icon:"\u{1F525}",label:"Brevet de soudure",how:"R\xE9ussis le mini-jeu \xAB Souder \xBB (onglet Int\xE9rieur de l'atelier)."},evolution:{icon:"\u{1F9EC}",label:"Brevet d'\xE9volution",how:"Fais \xE9voluer un programme jusqu'\xE0 l'arriv\xE9e dans la station d'\xE9volution (salle de programmation)."}},zi={wheels:{icon:"\u{1F6DE}",label:"Roues",weight:2,load:10.5,speed:4.2,servo:!1,canStep:!1,desc:"Les roues roulent vite et sans effort sur un sol plat.",why:"Elles ne peuvent pas monter une marche, et supportent un poids moyen.",kid:"Les roues roulent vite sur le sol lisse !"},tracks:{icon:"\u2699\uFE0F",label:"Chenilles",weight:3,load:12,speed:3.2,servo:!1,canStep:!0,desc:"Deux bandes de caoutchouc, comme sur un petit tank : elles r\xE9partissent le poids et grimpent les obstacles.",why:"Plus lentes que les roues, mais tr\xE8s costaudes : elles portent beaucoup et passent les marches.",kid:"Les chenilles grimpent sur les marches !"},legs:{icon:"\u{1F9BF}",label:"Jambes",weight:3,load:12,speed:3,servo:!0,canStep:!0,desc:"Deux jambes articul\xE9es par des servomoteurs (des moteurs qui tournent d'un angle pr\xE9cis).",why:"Elles enjambent les marches, mais demandent beaucoup de courant sur le circuit 5 V.",kid:"Les jambes marchent et enjambent les obstacles !"}},rc={box:{icon:"\u{1F7EB}",label:"Corps carr\xE9",weight:1,desc:"Un corps en forme de caisse arrondie : facile \xE0 fixer les pi\xE8ces dedans.",kid:"Un corps tout carr\xE9 et costaud."},round:{icon:"\u{1F95A}",label:"Corps rond",weight:1,desc:"Un corps en forme d'\u0153uf : tout doux et plus mignon !",kid:"Un corps tout rond et doux."}},ac={cube:{icon:"\u{1F7E6}",label:"T\xEAte carr\xE9e",weight:1,desc:"Une t\xEAte cubique : l\xE9g\xE8re. C'est l\xE0 que se trouvent les yeux et les capteurs.",kid:"Une t\xEAte carr\xE9e comme un cube."},sphere:{icon:"\u{1F535}",label:"T\xEAte ronde",weight:1,desc:"Une t\xEAte ronde, expressive et l\xE9g\xE8re.",kid:"Une t\xEAte ronde comme une balle."},dome:{icon:"\u{1F7E0}",label:"T\xEAte d\xF4me",weight:2,desc:"Une grande t\xEAte avec plus de place pour les capteurs, mais plus lourde.",kid:"Une grande t\xEAte pleine de place."}},lh={round:{icon:"\u{1F440}",label:"Deux yeux",desc:"Deux yeux ronds avec des pupilles qui bougent.",kid:"Deux yeux pour tout regarder."},cyclops:{icon:"\u{1F441}\uFE0F",label:"Un grand \u0153il",desc:"Un seul grand \u0153il au centre : tr\xE8s expressif !",kid:"Un seul grand \u0153il rigolo."},visor:{icon:"\u{1F576}\uFE0F",label:"Visi\xE8re LED",desc:"Une visi\xE8re avec des yeux lumineux (LED) dont la couleur change selon l'humeur.",kid:"Des yeux lumineux qui changent de couleur !"}},oc={none:{icon:"\u{1F6AB}",label:"Pas de bras",weight:0,desc:"Pas de bras : plus l\xE9ger.",kid:"Pas de bras."},claw:{icon:"\u{1F980}",label:"Pinces",weight:1,desc:"Deux petits bras avec des pinces pour attraper des objets.",kid:"Des pinces pour attraper !"},hand:{icon:"\u{1F590}\uFE0F",label:"Mains rondes",weight:1,desc:"Deux bras avec des petites mains rondes, pour saluer.",kid:"Des mains pour dire coucou !"}},Ea=["#ff6fa5","#ffd23f","#3ee6b0","#4cc9ff","#b69cff","#ffffff","#ff9f43","#9aa5c7"],Gi={jovial:{icon:"\u{1F604}",label:"Jovial",oppIcon:"\u{1F60C}",opp:"Calme",mood:"happy",desc:"Il danse, saute et fait coucou pour un rien.",steps:["Tr\xE8s calme : il adore se reposer et r\xEAvasser.","Plut\xF4t calme : il aime la tranquillit\xE9.","Humeur \xE9gale, ni trop calme ni trop joyeux.","Plut\xF4t joyeux : de petites danses de temps en temps.","Super joyeux : danses, coucous et sauts partout !"]},maladroit:{icon:"\u{1F974}",label:"Maladroit",oppIcon:"\u{1F3AF}",opp:"Adroit",mood:"neutral",desc:"Il tr\xE9buche, cogne les objets et fait des b\xEAtises (toujours sans m\xE9chancet\xE9).",steps:["Tr\xE8s adroit : tout est pr\xE9cis et bien rang\xE9.","Plut\xF4t adroit : il fait attention \xE0 ses gestes.","Ni adroit ni maladroit.","Un peu maladroit : il tr\xE9buche parfois.","Tr\xE8s maladroit : b\xEAtises et gaffes garanties !"]},bougon:{icon:"\u{1F624}",label:"Bougon",oppIcon:"\u{1F970}",opp:"Doux",mood:"grumpy",desc:"Il r\xE2le un peu quand il se trompe ou se cogne\u2026 mais au fond il t'adore.",steps:["Tr\xE8s doux : il remercie et fait des c\xE2lins.","Plut\xF4t doux et poli.","Ni bougon ni doux.","Un peu bougon : il r\xE2le de temps en temps.","Tr\xE8s bougon : il grogne, mais il est trop attachant !"]},curieux:{icon:"\u{1F9D0}",label:"Curieux",oppIcon:"\u{1F422}",opp:"Prudent",mood:"neutral",desc:"Il touche \xE0 tout et va regarder de pr\xE8s tout ce qui l'intrigue.",steps:["Tr\xE8s prudent : il regarde bien avant d'avancer.","Plut\xF4t prudent : il reste pr\xE8s de toi.","Ni curieux ni prudent.","Plut\xF4t curieux : il va voir ce qui l'intrigue.","Tr\xE8s curieux : il touche \xE0 tout dans le labo !"]}},hr=["jovial","maladroit","bougon","curieux"],ch=(n,e)=>Gi[n].steps[Math.min(4,Math.floor(e/20.001))],xs={aa4:{icon:"\u{1F50B}",label:"4 piles AA \xB7 6 V",kidLabel:"Petite batterie",volt:6,mah:2e3,weight:1,desc:"Quatre piles rechargeables qui donnent 6 volts. La tension (V) est la \xAB pouss\xE9e \xBB du courant.",why:"Petite et l\xE9g\xE8re, elle convient aux moteurs 6 V.",kid:"La batterie, c'est le ventre \xE0 \xE9nergie du robot. Petite = l\xE9g\xE8re !"},li2s:{icon:"\u{1F50B}",label:"Li-ion 2 \xE9l\xE9ments \xB7 7,4 V",kidLabel:"Batterie moyenne",volt:7.4,mah:2200,weight:2,unlock:"wiring",desc:"Une batterie lithium-ion de deux \xE9l\xE9ments : 7,4 V.",why:"Plus de tension, donc plus de puissance, mais attention aux moteurs 6 V.",kid:"Une batterie un peu plus costaude."},li3s:{icon:"\u{1F50B}",label:"Li-ion 3 \xE9l\xE9ments \xB7 11,1 V",kidLabel:"Grosse batterie",volt:11.1,mah:3e3,weight:3,unlock:"wiring",desc:"Une grosse batterie lithium-ion de trois \xE9l\xE9ments : 11,1 V.",why:"Faite pour les moteurs 12 V. Elle est lourde.",kid:"La tr\xE8s grosse batterie : \xE9norm\xE9ment d'\xE9nergie !"}},_s={dc6:{icon:"\u2699\uFE0F",label:"Moteurs 6 V",kidLabel:"Petits moteurs",volt:6,amp:.6,weight:.5,speed:1,desc:"Deux moteurs \xE0 courant continu pr\xE9vus pour 6 V. Chacun consomme 0,6 A (amp\xE8re = quantit\xE9 de courant).",why:"\xC9conomes mais pas tr\xE8s rapides.",kid:"Les moteurs font tourner les roues."},dc12:{icon:"\u2699\uFE0F",label:"Moteurs 12 V",kidLabel:"Gros moteurs",volt:12,amp:1.2,weight:1,speed:1.35,unlock:"cables",desc:"Deux moteurs costauds pr\xE9vus pour 12 V. Chacun consomme 1,2 A.",why:"Rapides et puissants, mais ils demandent une grosse batterie et un c\xE2ble \xE9pais.",kid:"De gros moteurs tr\xE8s puissants !"}},sc={volt:5,amp:.5,weight:.3,count:4},Ta={buck1:{icon:"\u{1F50C}",label:"Convertisseur 5 V \xB7 1 A",kidLabel:"Petit convertisseur",amp:1,weight:.5,desc:"Un convertisseur \xAB buck \xBB transforme la tension de la batterie en 5 V stables pour le cerveau et les capteurs.",why:"Il ne peut fournir que 1 A au maximum.",kid:"Il r\xE8gle l'\xE9nergie pour que le cerveau ne soit pas fatigu\xE9."},buck3:{icon:"\u{1F50C}",label:"Convertisseur 5 V \xB7 3 A",kidLabel:"Grand convertisseur",amp:3,weight:1,desc:"M\xEAme r\xF4le, mais capable de fournir jusqu'\xE0 3 A.",why:"Plus lourd, mais indispensable pour des jambes ou une carte IA.",kid:"Un grand convertisseur pour beaucoup d'\xE9nergie."}},Aa={mcu:{icon:"\u{1F9E0}",label:"Micro-contr\xF4leur",kidLabel:"Petit cerveau",amp:.1,weight:.3,desc:"Un tout petit ordinateur qui lit les capteurs et commande les moteurs. Il ex\xE9cute ton programme Python.",why:"Tr\xE8s \xE9conome : 0,1 A seulement.",kid:"Le cerveau pense et donne les ordres."},ai:{icon:"\u{1F916}",label:"Mini-ordinateur IA",kidLabel:"Cerveau intelligent",amp:1.2,weight:.8,unlock:"evolution",desc:"Un vrai mini-ordinateur capable de faire tourner de l'intelligence artificielle : le robot apprend et s'am\xE9liore.",why:"Puissant mais gourmand : 1,2 A, il lui faut un bon convertisseur.",kid:"Un cerveau tr\xE8s malin qui apprend vite !"}},Hn={fin:{icon:"\u{1F9F5}",label:"Fil fin \xB7 0,25 mm\xB2",kidLabel:"Fil fin",maxA:2,weight:.2,desc:"Un fil fin et l\xE9ger.",why:"Il supporte 2 amp\xE8res au maximum. Au-del\xE0, il chauffe.",kid:"Les fils portent l'\xE9nergie, comme des tuyaux."},moyen:{icon:"\u{1F9F5}",label:"Fil moyen \xB7 0,5 mm\xB2",kidLabel:"Fil moyen",maxA:5,weight:.4,desc:"Un fil de section moyenne.",why:"Il supporte 5 amp\xE8res au maximum.",kid:"Un tuyau un peu plus large."},gros:{icon:"\u{1F9F5}",label:"Gros fil \xB7 1 mm\xB2",kidLabel:"Gros fil",maxA:10,weight:.8,unlock:"cables",desc:"Un gros fil \xE9pais, qui laisse passer beaucoup de courant.",why:"Il supporte 10 amp\xE8res, mais il est plus lourd.",kid:"Un tr\xE8s gros tuyau pour beaucoup de courant."}},wa={speaker:{icon:"\u{1F50A}",label:"Haut-parleur + \xE9cran",kidLabel:"Haut-parleur",amp:.15,weight:.2,unlock:"wiring",fn:"dire()",desc:"Permet au robot de parler : il d\xE9bloque la fonction dire() en Python.",why:"Consomme 0,15 A.",kid:"Pour que le robot puisse parler."},dist:{icon:"\u{1F4CF}",label:"Capteur de distance",kidLabel:"\u0152il \xE0 distance",amp:.05,weight:.1,unlock:"soudure",fn:"distance()",desc:"Il envoie un signal et mesure le temps de retour, comme une chauve-souris. Il d\xE9bloque distance() en Python.",why:"Ses minuscules fils se soudent : il faut le brevet de soudure.",kid:"Il voit les murs devant le robot !"},touch:{icon:"\u{1F91A}",label:"Capteur de toucher",kidLabel:"Capteur de toucher",amp:.02,weight:.1,unlock:"soudure",fn:"touche()",desc:"Un bouton qui sent quand le robot se cogne. Il d\xE9bloque touche() en Python.",why:"Consomme tr\xE8s peu : 0,02 A.",kid:"Il sent quand le robot se cogne."}},hp=(n,e)=>n.reduce((t,i)=>t+e(i),0),gs=(n,e,t)=>t||!n.unlock||e.badges.includes(n.unlock);function Ra(n){return{speaker:n.modules.includes("speaker"),distance:n.modules.includes("dist"),touch:n.modules.includes("touch"),ai:n.brain==="ai"}}function uh(n,e,t,i){let s={chassis:zi,body:rc,head:ac,eyes:lh,arms:oc,battery:xs,motors:_s,buck:Ta,brain:Aa,wire:Hn};for(let r in s)(!s[r][n[r]]||!gs(s[r][n[r]],e,i))&&(n[r]=t[r]);n.modules=(n.modules||[]).filter(r=>wa[r]&&gs(wa[r],e,i)),Ea.includes(n.color)||(n.color=t.color),Ea.includes(n.color2)||(n.color2=t.color2),n.pers=Object.assign({},t.pers,n.pers||{})}function ei(n){let e=zi[n.chassis],t=_s[n.motors],i=xs[n.battery],s=Ta[n.buck],r=Aa[n.brain],a=Hn[n.wire],o=n.modules.map(w=>wa[w]),c=e.servo,l=e.weight+ac[n.head].weight+rc[n.body].weight+oc[n.arms].weight+i.weight+s.weight+r.weight+a.weight+(c?sc.weight*sc.count:t.weight*2)+hp(o,w=>w.weight),u=r.amp+hp(o,w=>w.amp)+(c?sc.amp*sc.count:0),f=c?0:t.amp*2,d=f+u*5/i.volt/.85,h=c?1:i.volt/t.volt,p=[],_=[],m={};!c&&h>1.3&&(m.motors=m.battery=1,p.push({icon:"\u{1F525}",title:"Moteurs en surtension",why:`Tes moteurs sont pr\xE9vus pour ${t.volt} V mais la batterie envoie ${Ot(i.volt)} V. Trop de tension = trop de courant : ils surchauffent et br\xFBlent.`,fix:`Choisis une batterie de ${t.volt} V environ, ou des moteurs plus costauds.`})),!c&&h<.85&&(m.motors=m.battery=1,p.push({icon:"\u{1F40C}",title:"Moteurs sous-aliment\xE9s",why:`Les moteurs ont besoin de ${t.volt} V mais la batterie ne donne que ${Ot(i.volt)} V : ils n'ont pas assez de force pour d\xE9marrer.`,fix:`Choisis une batterie plus puissante (environ ${t.volt} V).`})),u>s.amp&&(m.buck=1,p.push({icon:"\u26A1",title:"Convertisseur 5 V trop faible",why:`Le cerveau, les capteurs${c?" et les servomoteurs":""} demandent ${Ot(u)} A en 5 V, mais ce convertisseur ne peut en fournir que ${s.amp} A. Il chaufferait et couperait.`,fix:"Prends le convertisseur 3 A, ou retire un module."})),d>a.maxA&&(m.wire=1,p.push({icon:"\u{1F9EF}",title:"C\xE2ble trop fin",why:`Il passe environ ${Ot(d)} A dans le c\xE2ble principal, mais ce fil ne supporte que ${a.maxA} A. Un fil trop fin chauffe, comme le filament d'une ampoule.`,fix:"Choisis un c\xE2ble plus gros."})),l>e.load&&(m.weight=1,p.push({icon:"\u2696\uFE0F",title:"Robot trop lourd",why:`Ton robot p\xE8se ${Ot(l)} kg mais ce ch\xE2ssis ne peut porter que ${Ot(e.load)} kg : il ne pourrait pas avancer.`,fix:"Choisis des pi\xE8ces plus l\xE9g\xE8res (batterie plus petite, moins de bras\u2026) ou un ch\xE2ssis plus costaud."})),!c&&h>1.05&&h<=1.3&&_.push("Les moteurs re\xE7oivent un peu plus de volts que pr\xE9vu : ils iront plus vite mais chaufferont un peu.");let g=i.mah/1e3/d*60;g<20&&_.push(`Autonomie courte (${Math.round(g)} min) : la batterie se videra vite.`);let b=e.speed*(c?1:t.speed*(h>1.05?1.08:1));return{ok:p.length===0,problems:p,warnings:_,bad:m,weight:l,load:e.load,i5:u,motorA:f,iBatt:d,bu:s.amp,wire:a.maxA,autonomy:g,speed:b,ratio:h,servo:c}}function dr(n,e,t,i){let s=["battery","motors","buck","brain","wire"],r={battery:xs,motors:_s,buck:Ta,brain:Aa,wire:Hn},a=l=>Object.keys(r[l]).filter(u=>gs(r[l][u],e,t)),o=s.map(l=>n[l]),c=null;return(function l(u,f){if(u===s.length){let d={...n};s.forEach((_,m)=>{d[_]=f[m]});let h=ei(d);if(!h.ok)return;let p=0;s.forEach((_,m)=>{f[m]!==o[m]&&(p+=_===i?100:1)}),p+=h.weight*.01,(!c||p<c.score)&&(c={score:p,pick:f.slice()});return}for(let d of a(s[u]))f[u]=d,l(u+1,f)})(0,[]),c?(s.forEach((l,u)=>{n[l]=c.pick[u]}),!0):!1}var Ca=new O;function An(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ca.copy(e),Ca[i]=0,Ca.normalize();let l=.5*a/(a+o),u=1-Ca.angleTo(n)/c;return Math.sign(Ca[t])===1?u*l:o/(a+o)+l+l*(1-u)}var Jt=class n extends It{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new O,l=new O,u=new O(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,_=new O,m=.5/a;for(let g=0,b=0;g<f.length;g+=3,b+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[g+0]=u.x*Math.sign(c.x)+l.x*r,f[g+1]=u.y*Math.sign(c.y)+l.y*r,f[g+2]=u.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),h[b+0]=An(_,l,"z","y",r,i),h[b+1]=1-An(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),h[b+0]=1-An(_,l,"z","y",r,i),h[b+1]=1-An(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),h[b+0]=1-An(_,l,"x","z",r,e),h[b+1]=An(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),h[b+0]=1-An(_,l,"x","z",r,e),h[b+1]=1-An(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),h[b+0]=1-An(_,l,"x","y",r,e),h[b+1]=1-An(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),h[b+0]=An(_,l,"x","y",r,e),h[b+1]=1-An(_,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function vs(n,e,t){if(n==="cube")return .36;let i=n==="sphere"?[.4,.4,.4]:[.5,.375,.5],s=1-(e/i[0])**2-(t/i[1])**2;return i[2]*Math.sqrt(Math.max(s,.02))}function fp(n){let e=new vt,t=new vt;e.add(t);let i=(k,G={})=>new ia({color:k,roughness:.35,metalness:0,clearcoat:.8,clearcoatRoughness:.2,...G}),s=i(n.color),r=i("#3a3f5c"),a=i("#ffffff"),o=i(n.color2),c=i("#232846"),l=(k,G,se,ce=0,J=0,ae=0)=>{let Te=new ze(k,G);return Te.position.set(ce,J,ae),Te.castShadow=!0,se.add(Te),Te},u={wheels:[],legs:[],arms:[]},f,d=.22;if(n.chassis==="wheels"){f=.58;for(let k of[-1,1])for(let G of[-1,1]){let se=new vt;se.position.set(k*.5,.22,G*.3),t.add(se);let ce=l(new Tt(.22,.22,.16,20),r,se);ce.rotation.z=Math.PI/2,l(new It(.05,.3,.05),o,se,k*.09,0,0),u.wheels.push(se)}}else if(n.chassis==="tracks"){f=.68,d=.15;for(let k of[-1,1]){l(new Jt(.3,.38,1.25,3,.12),r,t,k*.55,.2,0);for(let G of[-.43,-.14,.14,.43]){let se=new vt;se.position.set(k*.7,.2,G),t.add(se);let ce=l(new Tt(.15,.15,.05,16),o,se);ce.rotation.z=Math.PI/2,l(new It(.06,.2,.04),r,se,0,0,0),u.wheels.push(se)}for(let G=0;G<8;G++)l(new It(.32,.05,.08),r,t,k*.55,0,-.55+G*.157).position.y=.01}}else{f=.98;for(let k of[-1,1]){let G=new vt;G.position.set(k*.26,.62,0),t.add(G),l(new Tt(.075,.075,.5,12),r,G,0,-.27,0),l(new Jt(.28,.12,.42,3,.04),o,G,0,-.58,.07),u.legs.push(G)}}let h,p,_;n.body==="round"?(l(new mt(.5,32,24),s,t,0,f,0).scale.set(.92,.62,.86),h=.46,p=.43,_=.31):(l(new Jt(.86,.56,.8,4,.16),s,t,0,f,0),h=.43,p=.4,_=.28),l(new Jt(.4,.22,.04,3,.02),a,t,0,f,p-.005),l(new mt(.04,8,8),i("#ff6b6b"),t,-.1,f,p+.03),l(new mt(.04,8,8),i("#3ecf8e"),t,0,f,p+.03),l(new mt(.04,8,8),i("#ffc15e"),t,.1,f,p+.03);let m={aa4:[.4,.28,.14],li2s:[.56,.4,.2],li3s:[.72,.5,.3]}[n.battery]||[.4,.28,.14];if(l(new Jt(m[0],m[1],m[2],3,.04),o,t,0,f,-p-m[2]/2+.03),l(new It(.12,.05,.05),r,t,0,f+m[1]/2+.02,-p-m[2]/2),n.arms!=="none")for(let k of[-1,1]){let G=new vt;if(G.position.set(k*(h+.04),f+.08,0),G.rotation.z=k*.18,G.userData.base=k*.18,t.add(G),l(new mt(.07,12,10),r,G),l(new Tt(.045,.045,.4,10),r,G,0,-.22,0),n.arms==="claw")for(let se of[-1,1]){let ce=l(new It(.045,.16,.06),o,G,se*.045,-.5,0);ce.rotation.z=se*-.25}else l(new mt(.1,14,12),o,G,0,-.47,0);u.arms.push(G)}let g=new vt;g.position.y=f+_,t.add(g),l(new Tt(.1,.13,.14,12),r,g,0,.04,0);let b=.1,w,S,P;if(n.head==="cube")w=.36,S=.36,P=.72,l(new Jt(.72,.72,.72,4,.14),s,g,0,b+w,0);else if(n.head==="sphere")w=.4,S=.4,P=.8,l(new mt(.4,32,24),s,g,0,b+w,0);else{w=.375,S=.5,P=.75;let k=l(new mt(.5,32,24),s,g,0,b+w,0);k.scale.y=.75}for(let k of[-1,1]){let G=l(new Tt(.11,.11,.08,16),o,g,k*(S+.02),b+w,0);G.rotation.z=Math.PI/2}let C=[],x=[],E=new gi({color:"#7df9ff",emissive:"#4cd9ff",emissiveIntensity:1.2});if(n.eyes==="cyclops"){let k=new vt;k.position.set(0,b+w+.05,vs(n.head,0,.05)-.02);let G=l(new mt(.16,20,16),a,k);G.scale.z=.55;let se=l(new mt(.09,14,12),c,k,0,0,.06);se.scale.z=.6,l(new mt(.026,8,8),a,k,.03,.04,.11),g.add(k),C.push(k),x.push(se)}else if(n.eyes==="visor"){l(new Jt(.54,.18,.07,3,.05),c,g,0,b+w+.05,vs(n.head,0,.05)+0);for(let k of[-1,1]){let G=new vt;G.position.set(k*.13,b+w+.05,vs(n.head,k*.13,.05)+.035);let se=new ze(new mt(.06,14,10),E);se.scale.set(1,1.25,.45),G.add(se),g.add(G),C.push(G)}}else for(let k of[-1,1]){let G=new vt;G.position.set(k*.17,b+w+.04,vs(n.head,k*.17,.04)-.02);let se=l(new mt(.11,16,12),a,G);se.scale.z=.55;let ce=l(new mt(.06,12,10),c,G,0,0,.045);ce.scale.z=.6,l(new mt(.018,8,8),a,G,.02,.025,.08),g.add(G),C.push(G),x.push(ce)}let z=n.eyes==="cyclops"?.1:.17,N=new vt;N.position.set(0,b+w-.16,vs(n.head,0,-.16)+.005),g.add(N);let M=l(new Fn(.07,.014,6,14,Math.PI),c,N,0,.04,0);M.rotation.z=Math.PI;let R=l(new Fn(.07,.014,6,14,Math.PI),c,N,0,-.04,0),I=l(new It(.1,.022,.02),c,N),T=l(new mt(.04,12,10),c,N);T.scale.set(1,1.25,.5);let D=[];for(let k of[-1,1]){let G=l(new It(.14,.03,.025),c,g,k*z,b+w+.2,vs(n.head,k*z,.2)+.005);G.userData.y=G.position.y,D.push(G)}let B=new wn({color:"#ff7aa2",transparent:!0,opacity:.55}),W=[];for(let k of[-1,1]){let G=l(new mt(.065,10,8),B,g,k*.28,b+w-.08,vs(n.head,k*.28,-.08)-.005);G.scale.set(1,.6,.3),G.castShadow=!1,W.push(G)}let j=new vt;j.position.set(0,b+P-.02,0),g.add(j),l(new Tt(.015,.015,.25,8),r,j,0,.125,0),l(new mt(.06,12,10),o,j,0,.28,0);let Y=f+_+b+P+.4;return{root:e,model:t,head:g,eyes:C,pupils:x,mouth:{smile:M,frown:R,flat:I,open:T},brows:D,ant:j,parts:u,wheelR:d,ledMat:E,blushMat:B,height:Y,eyeScale:1}}function pp(n){let e=[],t=[],i=[],s={colliders:e,spinners:t,spots:i},r=(M,R={})=>new gi({color:M,roughness:.45,metalness:.05,...R});function a(M,R,I){let T=document.createElement("canvas");T.width=T.height=128;let D=T.getContext("2d");D.fillStyle=M,D.fillRect(0,0,128,128),D.fillStyle="rgba(0,0,0,.045)",D.fillRect(64,0,64,64),D.fillRect(0,64,64,64),D.strokeStyle="rgba(255,255,255,.55)",D.lineWidth=4,D.strokeRect(2,2,124,124);let B=new Yn(T);return B.wrapS=B.wrapT=qs,B.repeat.set(R/2,I/2),B.colorSpace=Ft,B}function o(M,R,I,T,D){let B=new ze(new Tn(I,T),new gi({map:a(D,I,T),roughness:.9}));B.rotation.x=-Math.PI/2,B.position.set(M,0,R),B.receiveShadow=!0,n.add(B)}function c(M,R,I,T,D,B,W,j=!0,Y={}){let k=new ze(new Jt(T,D,B,3,Math.min(T,D,B)*.18),r(W));return k.position.set(M,R,I),k.castShadow=!0,k.receiveShadow=!0,n.add(k),j&&e.push({minX:M-T/2,maxX:M+T/2,minZ:I-B/2,maxZ:I+B/2,...Y}),k}function l(M,R,I,T,D){let j=R===T,Y=(M+I)/2,k=(R+T)/2,G=j?Math.abs(I-M)+.4:.4,se=j?.4:Math.abs(T-R)+.4,ce=new ze(new It(G,2.6,se),r(D));ce.position.set(Y,2.6/2,k),ce.castShadow=!0,ce.receiveShadow=!0,n.add(ce);let J=new ze(new It(G+.02,.12,se+.02),r("#ffffff"));J.position.set(Y,2.6+.06,k),n.add(J),e.push({minX:Y-G/2,maxX:Y+G/2,minZ:k-se/2,maxZ:k+se/2})}function u(M,R,I,T,D,B){M.beginPath(),M.moveTo(R+B,I),M.arcTo(R+T,I,R+T,I+D,B),M.arcTo(R+T,I+D,R,I+D,B),M.arcTo(R,I+D,R,I,B),M.arcTo(R,I,R+T,I,B),M.closePath()}function f(M,R,I,T,D,B=3,W=.9,j={}){let k=Math.round(B*200),G=Math.round(W*200),se=document.createElement("canvas");se.width=k,se.height=G;let ce=se.getContext("2d");ce.fillStyle=j.bg||"#fffdf8",u(ce,5,5,k-10,G-10,28),ce.fill(),ce.lineWidth=8,ce.strokeStyle=j.border||"#ff8fa3",ce.stroke(),ce.fillStyle="#33406b",ce.textAlign="center",ce.textBaseline="middle";let J=M.split(`
`),ae=Math.min(j.fs||60,(G-24)/(J.length*1.2));ce.font=`bold ${ae}px "Trebuchet MS", sans-serif`,J.forEach((Se,Oe)=>ce.fillText(Se,k/2,G/2+(Oe-(J.length-1)/2)*ae*1.2));let Te=new Yn(se);Te.colorSpace=Ft,Te.anisotropy=4;let Ne=new ze(new Tn(B,W),new wn({map:Te,transparent:!0}));Ne.position.set(R,I,T),Ne.rotation.y=D,n.add(Ne)}function d(M){let R=document.createElement("canvas");R.width=512,R.height=256;let I=R.getContext("2d");I.fillStyle="#16203a",I.fillRect(0,0,512,256),I.font="bold 30px Consolas, monospace",I.fillStyle="#8dffb8",M.forEach((D,B)=>I.fillText(D,24,50+B*40));let T=new Yn(R);return T.colorSpace=Ft,T}function h(M,R,I,T=10){let D=new vt,B=r(I),W=new ze(new Tt(M,M,R,24),B);W.rotation.x=Math.PI/2,W.castShadow=!0,D.add(W);for(let Y=0;Y<T;Y++){let k=Y/T*Math.PI*2,G=new ze(new It(M*.35,M*.38,R),B);G.position.set(Math.cos(k)*M*1.05,Math.sin(k)*M*1.05,0),G.rotation.z=k,G.castShadow=!0,D.add(G)}let j=new ze(new Tt(M*.3,M*.3,R+.02,16),r("#ffffff"));return j.rotation.x=Math.PI/2,D.add(j),D}function p(M,R){let I=new ze(new Tt(.35,.28,.5,16),r("#ff9f7a"));I.position.set(M,.25,R),I.castShadow=!0,n.add(I);let T=new ze(new mt(.5,16,12),r("#5fd08a"));T.position.set(M,.85,R),T.scale.y=1.1,T.castShadow=!0,n.add(T),e.push({minX:M-.4,maxX:M+.4,minZ:R-.4,maxZ:R+.4})}let _=(M,R,I,T,D,B="info",W,j)=>i.push({x:M,z:R,r:I,title:T,text:D,type:B,hint:W,kid:j}),m=(M,R,I,T,D=0)=>(M.position.set(R,I,T),M.rotation.y=D,M),g=(M,R,I)=>{n.add(M),t.push({o:M,axis:R,s:I})},b=new ze(new Tn(300,300),r("#8fd0ff",{roughness:1}));b.rotation.x=-Math.PI/2,b.position.y=-.02,b.receiveShadow=!0,n.add(b);let w=1.7;o(0,0,14,14,"#ffc6a8"),o(14,0,14,14,"#a9dcff"),o(0,-14,14,14,"#9ff0c4"),o(-14,0,14,14,"#ffe27a"),l(-7,7,7,7,"#ff9fb8"),l(-7,-7,-w,-7,"#ff9fb8"),l(w,-7,7,-7,"#ff9fb8"),l(-7,-7,-7,-w,"#ff9fb8"),l(-7,w,-7,7,"#ff9fb8"),l(7,-7,7,-w,"#ff9fb8"),l(7,w,7,7,"#ff9fb8"),l(7,-7,21,-7,"#7cc8ff"),l(7,7,21,7,"#7cc8ff"),l(21,-7,21,7,"#7cc8ff"),l(-7,-21,-7,-7,"#5fdca0"),l(7,-21,7,-7,"#5fdca0"),l(-7,-21,7,-21,"#5fdca0"),l(-21,-7,-7,-7,"#ffcf4d"),l(-21,7,-7,7,"#ffcf4d"),l(-21,-7,-21,7,"#ffcf4d");let S=new ze(new Tt(1.7,1.7,.1,40),r("#9fe8ff",{emissive:"#4cc9f0",emissiveIntensity:.35}));S.position.y=.05,S.receiveShadow=!0,n.add(S),s.padRing=new ze(new Fn(1.7,.06,8,48),r("#ffffff",{emissive:"#ffffff",emissiveIntensity:.6})),s.padRing.rotation.x=Math.PI/2,s.padRing.position.y=.12,n.add(s.padRing),_(0,0,1.9,"\u{1F6E0}\uFE0F Plateforme d'atelier","Ton robot se recharge ici \u26A1. Tu peux aussi changer son apparence (ext\xE9rieur) et son caract\xE8re.","pad","Modifier l'ext\xE9rieur","Ton robot se recharge ici \u26A1 Tu peux changer sa t\xEAte, ses couleurs et son caract\xE8re !"),c(-4.8,.5,-5.6,3.2,1,1.2,"#c99b6d"),c(-5.4,1.15,-5.6,.5,.3,.5,"#ff8fa3",!1),c(-4.6,1.12,-5.6,.4,.24,.6,"#6ec6ff",!1),c(-3.9,1.1,-5.7,.3,.2,.3,"#ffc15e",!1),s.benchGlow=new ze(new Fn(1,.045,8,36),r("#ffc15e",{emissive:"#ffc15e",emissiveIntensity:.7})),s.benchGlow.rotation.x=Math.PI/2,s.benchGlow.position.set(-4.8,.06,-3.9),n.add(s.benchGlow),_(-4.8,-3.9,1.9,"\u{1F529} L'\xE9tabli","C'est ici qu'on ouvre le robot ! Batterie, moteurs, convertisseur, cerveau, c\xE2bles : chaque pi\xE8ce a son r\xF4le. Et c'est l\xE0 que tu passes tes brevets (mini-jeux de c\xE2bles, de branchement et de soudure).","bench","Ouvrir l'int\xE9rieur du robot","C'est l'\xE9tabli ! Regarde ce qu'il y a dans le ventre du robot. Les pi\xE8ces s'arrangent toutes seules \u{1F527}"),c(4.8,.8,-5.9,3.2,1.6,.7,"#e3d3f5");for(let M=0;M<3;M++){let R=new ze(new Tt(.22,.22,.14,16),r("#3a3f5c"));R.rotation.z=Math.PI/2,R.position.set(3.9+M*.4,1.76,-5.8),R.castShadow=!0,n.add(R)}c(5.4,1.75,-5.7,.4,.3,.3,"#ffd166",!1),_(4.8,-4.7,1.8,"\u{1F4E6} L'\xE9tag\xE8re \xE0 pi\xE8ces","Roues, chenilles, jambes, batteries\u2026 Chaque pi\xE8ce a un poids \u2696\uFE0F et une consommation \u26A1. Le robot ne marche que si toutes les pi\xE8ces s'entendent bien !"),p(-6.2,-6.2),p(6.2,6.2),p(-6.2,6.2),p(6.2,-6.2),g(m(h(.7,.12,"#ffc15e"),-3,1.6,6.7),"z",.8),g(m(h(.5,.12,"#ff8fa3",8),-1.65,1.35,6.7),"z",-1.1),f("Atelier de montage",0,1.9,6.78,Math.PI,3.6,.9),f("\u2191 Programmation",-4.4,1.7,-6.78,0,3,.8,{border:"#7bdcb5"}),f("Capteurs \u2192",6.78,1.7,-4.4,-Math.PI/2,3,.8,{border:"#6ec6ff"}),f("\u2190 Essais",-6.78,1.7,-4.4,Math.PI/2,3,.8,{border:"#ffc15e"}),f("Salle des capteurs",7.22,1.9,4.2,Math.PI/2,3.6,.9,{border:"#6ec6ff"}),f("Les capteurs sont les sens du robot",14,2,-6.78,0,5.2,.8,{border:"#6ec6ff",fs:44});let P=(M,R)=>()=>(xe.modules.includes(M)?"\u2705 Install\xE9 sur ton robot.":"\u{1F512} Pas encore install\xE9 : va \xE0 l'\xE9tabli, onglet Int\xE9rieur.")+" "+R,C=[{x:10.5,key:"dist",title:"\u{1F4CF} Capteur de distance",text:P("dist","Il envoie un signal et mesure le temps de retour, comme une chauve-souris. En Python : distance()."),make(){let M=new vt;M.add(new ze(new Jt(.6,.3,.25,3,.05),r("#3a8dde")));for(let R of[-1,1]){let I=new ze(new Tt(.11,.11,.12,16),r("#fff"));I.rotation.x=Math.PI/2,I.position.set(R*.18,0,.14),M.add(I)}return M}},{x:13,key:"touch",title:"\u{1F91A} Capteur de toucher",text:P("touch","Un bouton qui s'enfonce quand le robot se cogne. En Python : touche()."),make(){let M=new vt;M.add(new ze(new Tt(.28,.28,.14,20),r("#ccd2ea")));let R=new ze(new Tt(.2,.2,.18,20),r("#ff6b6b"));return R.position.y=.12,M.add(R),M}},{x:15.5,key:"speaker",title:"\u{1F50A} Haut-parleur + \xE9cran",text:P("speaker",'Il fait parler le robot. En Python : dire("Salut").'),make(){let M=new vt;M.add(new ze(new Jt(.5,.5,.22,3,.05),r("#555b7a")));let R=new ze(new Tt(.17,.17,.06,20),r("#ffd166"));return R.rotation.x=Math.PI/2,R.position.z=.13,M.add(R),M}},{x:18,key:"cam",title:"\u{1F4F7} Cam\xE9ra (bient\xF4t)",text:()=>"Elle capte la lumi\xE8re pour que le robot \xAB voie \xBB les couleurs et les formes. Avec l'IA, il pourra reconna\xEEtre des objets. Pas encore disponible dans cette version.",make(){let M=new vt;M.add(new ze(new Jt(.55,.38,.38,3,.06),r("#555b7a")));let R=new ze(new Tt(.14,.17,.2,18),r("#9fd6ff"));return R.rotation.x=Math.PI/2,R.position.z=.28,M.add(R),M}}];for(let M of C){c(M.x,.4,-5.2,1.4,.8,1,"#ffffff");let R=M.make();R.position.set(M.x,1.3,-5.2),R.traverse(I=>{I.isMesh&&(I.castShadow=!0)}),g(R,"y",.8),_(M.x,-3.8,1.7,M.title,M.text)}p(20,6),p(20,-6.2),f("Salle de programmation",0,1.9,-20.78,0,4.4,.9,{border:"#7bdcb5"}),f("Atelier \u2193",6.78,1.7,-8.6,-Math.PI/2,2.4,.8,{border:"#ff8fa3"}),c(0,.5,-19.8,3.4,1,.9,"#8f9bd1"),c(0,1.85,-20.3,3.2,1.7,.2,"#2c3556",!1);let x=new ze(new Tn(2.9,1.4),new wn({map:d(["def carre():","    for i in range(4):","        avancer(1)","        tourner_droite()"])}));x.position.set(0,1.85,-20.19),n.add(x),s.termGlow=new ze(new Fn(1.2,.05,8,40),r("#8dffb8",{emissive:"#8dffb8",emissiveIntensity:.7})),s.termGlow.rotation.x=Math.PI/2,s.termGlow.position.set(0,.06,-17.9),n.add(s.termGlow),_(0,-17.9,2.2,"\u{1F4BB} Le terminal","Ici on parle au robot en vrai Python ! Un programme est une liste d'ordres suivis un par un. Tu pourras m\xEAme voir, pas \xE0 pas, ce que fait le robot dans sa \xAB t\xEAte \xBB.","terminal","Ouvrir le terminal","L'ordinateur du robot ! Appuie sur des images pour lui dire quoi faire : z\xE9ro \xE9criture !"),c(-4.6,.45,-18.2,2.4,.9,1.1,"#d8c8f5");{let M=new ze(new Tn(1,.6),new wn({map:d(["avancer(1)","attendre(2)","blague()"])}));M.position.set(-4.6,1.35,-18.3),n.add(M),c(-4.6,1.35,-18.4,1.1,.7,.1,"#2c3556",!1)}c(4.6,.45,-18.2,2.4,.9,1.1,"#c9f0dd"),s.evoOrb=new ze(new mt(.42,24,18),r("#9ff5c8",{emissive:"#5ee6a8",emissiveIntensity:.8,transparent:!0,opacity:.85})),s.evoOrb.position.set(4.6,1.65,-18.2),n.add(s.evoOrb),s.helix=new vt,s.helix.position.set(4.6,1.65,-18.2);for(let M=0;M<14;M++)for(let R of[0,Math.PI]){let I=new ze(new mt(.07,8,8),r(R?"#ff8fa3":"#ffd166"));I.position.set(Math.cos(M*.5+R)*.7,(M-7)*.1,Math.sin(M*.5+R)*.7),s.helix.add(I)}n.add(s.helix),t.push({o:s.helix,axis:"y",s:1.1}),_(4.6,-16.6,2.3,"\u{1F9EC} Station d'\xE9volution","Ici le robot essaie des centaines d'id\xE9es tout seul et garde les meilleures, comme dans la nature ! Tu verras exactement ce qu'il a chang\xE9, et pourquoi.","evolve","Ouvrir la station d'\xE9volution","Ici le robot apprend tout seul \xE0 trouver son chemin. Regarde-le essayer !");for(let M=-9.2;M>-20.4;M-=1.2){let R=new ze(new Tn(.18,.55),new wn({color:"#ffc15e"}));R.rotation.x=-Math.PI/2,R.position.set(2.6,.015,M),n.add(R)}f("Piste d'essai (\u{1F4CD} y replace ton robot)",5.9,1.5,-10.4,-Math.PI/2,3.6,.8,{border:"#ffc15e",fs:36}),g(m(h(.8,.12,"#7bdcb5"),-5.2,1.9,-20.7),"z",.6),g(m(h(.55,.12,"#ffc15e",8),-3.95,1.55,-20.7),"z",-.85),p(-6.2,-8),p(6.2,-8),f("Salle d'essais",-7.22,1.9,4.2,Math.PI/2*-1,3.2,.9,{border:"#ffc15e"}),f("Slalom : \xE9vite les plots !",-12,1.9,6.78,Math.PI,4.4,.8,{border:"#ffc15e",fs:44});for(let[M,R]of[[-10,-3],[-11.8,2],[-13.4,-2.5]]){let I=new ze(new $r(.4,.9,16),r("#ff8a3d"));I.position.set(M,.45,R),I.castShadow=!0,n.add(I);let T=new ze(new It(.8,.08,.8),r("#ffffff"));T.position.set(M,.04,R),n.add(T),e.push({minX:M-.35,maxX:M+.35,minZ:R-.35,maxZ:R+.35})}_(-10.5,0,2,"\u{1F9E1} Le slalom","Contourne les plots sans les toucher. Plus ton robot est petit et agile, plus c'est facile !"),c(-15.5,.125,0,1.2,.25,14,"#ffd166",!0,{step:!0,h:.25});for(let M=-6.5;M<7;M+=1.4){let R=new ze(new It(1.22,.255,.35),r("#33406b"));R.position.set(-15.5,.125,M),n.add(R)}_(-14.4,0,2.2,"\u{1F6A7} La marche","Une marche de 25 cm barre la salle. Les roues ne la montent pas, mais les chenilles et les jambes, si ! Essaie les trois."),f("Zone chenilles et jambes \u2192",-14,1.8,6.78,Math.PI,4.2,.8,{border:"#ffc15e",fs:44});let E=new ze(new Tt(.05,.05,2,8),r("#ffffff"));E.position.set(-19,1,0),n.add(E),s.flag=new ze(new It(.9,.55,.05),r("#ff8fa3")),s.flag.position.set(-18.55,1.7,0),n.add(s.flag),_(-19,0,2.4,"\u{1F3C1} Bravo !","Tu as franchi la marche : seul un robot \xE0 chenilles ou \xE0 jambes pouvait venir jusqu'ici."),g(m(h(.9,.12,"#ff8fa3"),-20.7,1.6,-4,Math.PI/2),"z",.7),p(-20,6),p(-20,-6);{let M=document.createElement("canvas");M.width=4,M.height=256;let R=M.getContext("2d"),I=R.createLinearGradient(0,0,0,256);I.addColorStop(0,"#6a8bff"),I.addColorStop(.5,"#b7a6ff"),I.addColorStop(.8,"#ffc6e0"),I.addColorStop(1,"#fff0d8"),R.fillStyle=I,R.fillRect(0,0,4,256);let T=new Yn(M);T.colorSpace=Ft;let D=new ze(new mt(120,24,16),new wn({map:T,side:Zt,fog:!1}));D.position.set(0,10,-7),n.add(D)}s.floaters=[];{let M=["#ff6fa5","#ffd23f","#3ee6b0","#4cc9ff","#b69cff","#ff9f43"];for(let R=0;R<26;R++){let I=R/26*Math.PI*2+R%3*.2,T=34+R%5*7,D=R%3,B=M[R%M.length],W=D===0?new mt(1.2+R%4*.5,20,14):D===1?new Fn(1.6,.45,12,28):new Jt(2,2,2,3,.4),j=new ze(W,r(B,{emissive:B,emissiveIntensity:.25}));j.position.set(Math.cos(I)*T,6+R%7*3.2,-7+Math.sin(I)*T),n.add(j),s.floaters.push({m:j,y0:j.position.y,ph:R*1.3,rs:.2+R%4*.1})}}for(let[M,R,I]of[[0,0,"#ffd0b0"],[14,0,"#bfe6ff"],[0,-14,"#b8f5d6"],[-14,0,"#fff0a8"]]){let T=new la(I,.6,16,1.5);T.position.set(M,4.5,R),n.add(T)}s.props=[];function z(M,R,I,T){let D=I==="ball"?.42:.38,B=new ze(I==="ball"?new mt(D,24,18):new Jt(D*2,D*2,D*2,3,.14),r(T,{roughness:.3}));B.castShadow=!0,B.receiveShadow=!0,B.position.set(M,D,R),n.add(B),s.props.push({m:B,x:M,z:R,vx:0,vz:0,r:D,kind:I,home:{x:M,z:R}})}return z(2.5,3,"ball","#ff6fa5"),z(-3,3.5,"cube","#ffd23f"),z(4.2,1,"cube","#3ee6b0"),z(11,2.5,"ball","#b69cff"),z(-9,-4.5,"ball","#4cc9ff"),z(-4,-11,"cube","#ff9f43"),z(3.5,-12,"ball","#ffd23f"),s.updateProps=(M,R)=>{for(let I of s.props){let T=I.x-R.x,D=I.z-R.z,B=Math.hypot(T,D),W=.5+I.r;if(B<W&&B>1e-4){let k=W-B;I.x+=T/B*k,I.z+=D/B*k,I.vx+=T/B*(Math.abs(R.speed)*.6+.8),I.vz+=D/B*(Math.abs(R.speed)*.6+.8)}I.x+=I.vx*M,I.z+=I.vz*M;let j=Math.pow(.05,M);I.vx*=j,I.vz*=j;for(let k of e){if(k.step)continue;let G=Math.max(k.minX,Math.min(I.x,k.maxX)),se=Math.max(k.minZ,Math.min(I.z,k.maxZ)),ce=I.x-G,J=I.z-se,ae=Math.hypot(ce,J);ae<I.r&&ae>1e-6&&(I.x+=ce/ae*(I.r-ae),I.z+=J/ae*(I.r-ae),I.vx*=-.3,I.vz*=-.3)}I.m.position.set(I.x,I.r,I.z);let Y=Math.hypot(I.vx,I.vz);I.kind==="ball"?(I.m.rotation.x+=I.vz*M/I.r,I.m.rotation.z-=I.vx*M/I.r):I.m.rotation.y+=(I.vx-I.vz)*M*.3}},s.stars=[],[[0,4.5],[-5.5,.5],[5.5,3],[11,-3],[17.5,3],[2.6,-10.5],[-4.4,-15],[4.6,-14],[-10.5,4.5],[-12.5,-4.5],[-17.5,3]].forEach(([M,R],I)=>{let T=new er,D=5,B=.42,W=.2;for(let G=0;G<D*2;G++){let se=-Math.PI/2+G*Math.PI/D,ce=G%2?W:B,J=Math.cos(se)*ce,ae=Math.sin(se)*ce;G?T.lineTo(J,ae):T.moveTo(J,ae)}T.closePath();let j=new na(T,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3});j.translate(0,0,-.08);let Y=new ze(j,r("#ffd23f",{emissive:"#ffb800",emissiveIntensity:.55,roughness:.25}));Y.position.set(M,1,R),Y.castShadow=!0,n.add(Y);let k={m:Y,x:M,z:R,id:I,y0:1,got:We.collected.includes(I)};k.got&&(Y.visible=!1),s.stars.push(k)}),s.updateStars=(M,R,I,T)=>{for(let D of s.stars)D.got||(D.m.rotation.y+=M*2,D.m.position.y=D.y0+Math.sin(R*2.5+D.id)*.12,Math.hypot(I.x-D.x,I.z-D.z)<.95&&(D.got=!0,D.m.visible=!1,T(D)));for(let D of s.floaters)D.m.position.y=D.y0+Math.sin(R*.6+D.ph)*.8,D.m.rotation.y+=M*D.rs,D.m.rotation.x+=M*D.rs*.5},s.resetStars=()=>{for(let M of s.stars)M.got=We.collected.includes(M.id),M.m.visible=!M.got},s}function lc(n,e,t,i=.5){let s=!1;for(let r=0;r<3;r++)for(let a of e){if(a.step&&t)continue;let o=Math.max(a.minX,Math.min(n.x,a.maxX)),c=Math.max(a.minZ,Math.min(n.z,a.maxZ)),l=n.x-o,u=n.z-c,f=l*l+u*u;if(f<i*i){if(f>1e-8){let d=Math.sqrt(f);n.x+=l/d*(i-d),n.z+=u/d*(i-d)}else{let d=n.x-a.minX,h=a.maxX-n.x,p=n.z-a.minZ,_=a.maxZ-n.z,m=Math.min(d,h,p,_);m===d?n.x=a.minX-i:m===h?n.x=a.maxX+i:m===p?n.z=a.minZ-i:n.z=a.maxZ+i}a.step&&(s=!0)}}return s}function mp(n,e,t,i,s=10){let r=Math.sin(t),a=Math.cos(t),o=s;for(let c of i){if(c.step)continue;let l=-1e9,u=1e9;for(let[f,d,h,p]of[[n,r,c.minX,c.maxX],[e,a,c.minZ,c.maxZ]])if(Math.abs(d)<1e-9){if(f<h||f>p){l=1e9,u=-1e9;break}}else{let _=(h-f)/d,m=(p-f)/d;if(_>m){let g=_;_=m,m=g}l=Math.max(l,_),u=Math.min(u,m)}u>=l&&l>0&&l<o&&(o=l)}return o}var Ia=()=>V("#mg");function fr(){Ia().classList.add("hidden"),Ia().innerHTML=""}function hh(n,e){We.badges.includes(n)||(We.badges.push(n),gt(),Wt(`\u{1F3C5} ${yi[n].label} obtenu ! De nouvelles pi\xE8ces sont d\xE9bloqu\xE9es.`,6e3)),e&&e()}function Pa(n,e){Ia().classList.remove("hidden"),Ia().innerHTML=`<div class="box"><div class="ph"><h2>${n}</h2><button class="btn" id="mgX">\u2715</button></div><p style="margin:0 0 6px;line-height:1.4">${e}</p><div id="mgBody"></div></div>`,V("#mgX").onclick=fr}function gp(n,e){n==="cables"?ay(e):n==="wiring"?oy(e):n==="kidwire"?sy(e):n==="kidquiz"?ry(e):ly(e)}function xp(n,e){We.kidDone.includes(n)||(We.kidDone.push(n),We.bonus++,gt(),Wt("\u2B50 Tu as gagn\xE9 une \xE9toile !",4500)),e&&e()}function sy(n){let e=[["\u{1F50B}","La batterie"],["\u{1F50C}","Le convertisseur"],["\u{1F9E0}","Le cerveau"],["\u2699\uFE0F","Les moteurs"]],t=["La batterie donne l'\xE9nergie.","Le convertisseur r\xE8gle l'\xE9nergie pour le cerveau.","Le cerveau donne les ordres aux moteurs."],i=0,s=-1,r="Touche les deux pi\xE8ces qui brillent \u2728";Pa("\u{1F50C} Relie les pi\xE8ces","Fais passer l'\xE9nergie d'une pi\xE8ce \xE0 l'autre ! Pas de pi\xE8ge : tu ne peux pas te tromper.");function a(){let o=i>=3;V("#mgBody").innerHTML=`<div class="kidchain">${e.map((c,l)=>`
      <button class="kpiece ${!o&&(l===i||l===i+1)?"glow":""} ${l===s?"pick":""}" data-i="${l}"><span>${c[0]}</span><small>${c[1]}</small></button>${l<3?`<i class="klink ${l<i?"on":""}"></i>`:""}`).join("")}</div>
      <div class="fb ${o?"ok":""}">${o?"\u{1F389} Bravo ! Toute l'\xE9nergie circule : le robot s'allume !":r}</div>
      ${o?'<div class="row"><button class="btn go" id="kwOk">\u2B50 Terminer</button></div>':""}`,o&&(V("#kwOk").onclick=()=>{fr(),xp("kidwire",n)}),document.querySelectorAll(".kpiece").forEach(c=>c.onclick=()=>{if(i>=3)return;let l=+c.dataset.i;if(l!==i&&l!==i+1){r="Essaie plut\xF4t une pi\xE8ce qui brille \u2728",s=-1,a();return}if(s<0){s=l,r="Et maintenant, touche l'autre pi\xE8ce qui brille !",a();return}if(s===l){s=-1,r="Touche les deux pi\xE8ces qui brillent \u2728",a();return}r="\u2705 "+t[i],i++,s=-1,a()})}a()}function ry(n){let e=[{q:"Quelle pi\xE8ce donne l'\xE9nergie au robot ?",a:"\u{1F50B}",o:["\u{1F50B}","\u{1F9E0}","\u{1F50A}"],ok:"Oui ! La batterie, c'est le ventre \xE0 \xE9nergie."},{q:"Quelle pi\xE8ce pense et donne les ordres ?",a:"\u{1F9E0}",o:["\u2699\uFE0F","\u{1F9E0}","\u{1F50B}"],ok:"Exact ! Le cerveau pense pour le robot."},{q:"Quelle pi\xE8ce fait tourner les roues ?",a:"\u2699\uFE0F",o:["\u2699\uFE0F","\u{1F50A}","\u{1F50C}"],ok:"Bravo ! Les moteurs font tourner les roues."},{q:"Quelle pi\xE8ce permet au robot de parler ?",a:"\u{1F50A}",o:["\u{1F4CF}","\u{1F50A}","\u{1F50B}"],ok:"Super ! Le haut-parleur fait parler le robot."},{q:"Quelle pi\xE8ce voit les murs devant le robot ?",a:"\u{1F4CF}",o:["\u{1F4CF}","\u{1F9E0}","\u2699\uFE0F"],ok:"Oui ! Le capteur de distance voit les murs, comme les yeux d'une chauve-souris."}],t=0,i="";Pa("\u2753 \xC0 quoi \xE7a sert ?","Touche la bonne image. Pas de souci si tu te trompes : tu peux r\xE9essayer !");function s(){if(t>=e.length){V("#mgBody").innerHTML='<div class="fb ok"><b>\u{1F389} Bravo, tu connais bien les pi\xE8ces !</b></div><div class="row"><button class="btn go" id="kqOk">\u2B50 Terminer</button></div>',V("#kqOk").onclick=()=>{fr(),xp("kidquiz",n)};return}let r=e[t];V("#mgBody").innerHTML=`<div class="dots">${e.map((a,o)=>`<i class="${o<t?"ok":o===t?"cur":""}"></i>`).join("")}</div>
      <p style="font-size:18px;font-weight:700">${r.q}</p>
      <div class="kidchoices">${r.o.map(a=>`<button class="kchoice" data-o="${a}">${a}</button>`).join("")}</div>
      <div class="fb" id="kqFb">${i}</div>`,document.querySelectorAll(".kchoice").forEach(a=>a.onclick=()=>{a.dataset.o===r.a?(a.classList.add("good"),V("#kqFb").className="fb ok",V("#kqFb").textContent="\u2705 "+r.ok,i="",setTimeout(()=>{t++,s()},1700)):(a.classList.add("wrong"),V("#kqFb").textContent="Presque ! Essaie une autre image \u{1F60A}")})}s()}function ay(n){let e=[{q:"Une petite LED consomme <b>0,02 A</b>.",a:.02},{q:"Deux moteurs 6 V consomment <b>0,6 A chacun</b> : <b>1,2 A</b> au total.",a:1.2},{q:"Un convertisseur 5 V doit fournir <b>3 A</b> \xE0 un robot \xE0 jambes.",a:3},{q:"Deux moteurs 12 V consomment <b>1,2 A chacun</b> : <b>2,4 A</b> au total.",a:2.4},{q:"Un gros robot tire <b>7 A</b> de sa batterie.",a:7}],t=["fin","moyen","gros"],i=0,s=0,r=!1,a=[];Pa("\u{1F9F5} Quel c\xE2ble ?","Un fil trop fin <b>chauffe</b> quand trop de courant le traverse. Un fil trop gros marche, mais il est <b>lourd</b> et inutile. Choisis le <b>plus fin qui suffit</b> !");function o(){if(i>=e.length){let l=s>=4;V("#mgBody").innerHTML=`<div class="fb ${l?"ok":"ko"}"><b>${l?"\u{1F389} Bravo !":"Presque !"}</b> ${s}/${e.length} bonnes r\xE9ponses. ${l?"Tu connais la r\xE8gle : le courant d\xE9cide de la section du fil.":"Il en faut au moins 4. R\xE9essaie !"}</div><div class="row"><button class="btn go" id="mgOk">${l?"Continuer":"\u21BB R\xE9essayer"}</button></div>`,V("#mgOk").onclick=()=>{l?(fr(),hh("cables",n)):(i=0,s=0,a.length=0,o())};return}let c=e[i];V("#mgBody").innerHTML=`<div class="dots">${e.map((l,u)=>`<i class="${a[u]||(u===i?"cur":"")}"></i>`).join("")}</div>
      <p style="font-size:16px;line-height:1.4">${c.q}</p>
      <div class="wires">${t.map(l=>{let u=Hn[l];return`<button class="wirebtn" data-k="${l}" style="--h:${l==="fin"?5:l==="moyen"?11:20}px">${u.label}<div class="w"></div><small>supporte ${u.maxA} A</small></button>`}).join("")}</div>
      <div class="fb" id="fb">Quel fil choisis-tu ?</div><div class="row" id="nx"></div>`,r=!1,document.querySelectorAll(".wirebtn").forEach(l=>l.onclick=()=>{if(r)return;r=!0;let u=Hn[l.dataset.k],f=t.find(h=>Hn[h].maxA>=c.a),d=V("#fb");l.dataset.k===f?(s++,a[i]="ok",d.className="fb ok",d.innerHTML=`\u2705 Exact ! ${c.a} A passent dans un fil qui en supporte ${u.maxA} A : c'est le plus fin qui suffit.`):u.maxA<c.a?(a[i]="ko",l.classList.add("hot"),d.className="fb ko",d.innerHTML=`\u{1F525} Le fil chauffe ! Il ne supporte que ${u.maxA} A et ${c.a} A le traversent. Il fallait le fil \xAB ${Hn[f].label} \xBB.`):(a[i]="ko",d.className="fb ko",d.innerHTML=`\u2696\uFE0F \xC7a marche, mais ce fil est trop gros : plus lourd et plus cher. \xAB ${Hn[f].label} \xBB suffisait.`),V("#nx").innerHTML='<button class="btn main" id="nb">Suivant \u25B6</button>',V("#nb").onclick=()=>{i++,o()}})}o()}function oy(n){let e=[{title:"Allume le moteur",tip:"Une pile a un <b>+</b> (rouge) et un <b>\u2212</b> (noir). Le courant part du + et revient au \u2212.",terms:[{id:"b+",n:"BAT+",o:"Batterie",x:60,y:60,c:"#ff6b6b"},{id:"b-",n:"BAT\u2212",o:"Batterie",x:60,y:140,c:"#33406b"},{id:"m+",n:"M+",o:"Moteur",x:320,y:60,c:"#ff6b6b"},{id:"m-",n:"M\u2212",o:"Moteur",x:320,y:140,c:"#33406b"}],nets:{P:["b+","m+"],N:["b-","m-"]},boxes:[[20,30,80,140,"\u{1F50B} Batterie 6 V"],[280,30,80,140,"\u2699\uFE0F Moteur 6 V"]]},{title:"Alimente le cerveau",tip:"Le cerveau ne supporte que <b>5 V</b>. La batterie donne 6 V : il faut passer par le <b>convertisseur</b>, qui transforme la tension.",terms:[{id:"b+",n:"BAT+",o:"Batterie",x:40,y:50,c:"#ff6b6b"},{id:"b-",n:"BAT\u2212",o:"Batterie",x:40,y:150,c:"#33406b"},{id:"i+",n:"IN+",o:"Convertisseur",x:150,y:50,c:"#ff6b6b"},{id:"i-",n:"IN\u2212",o:"Convertisseur",x:150,y:150,c:"#33406b"},{id:"o5",n:"5V",o:"Convertisseur",x:220,y:50,c:"#ff9f43"},{id:"og",n:"GND",o:"Convertisseur",x:220,y:150,c:"#4a90d9"},{id:"c5",n:"5V",o:"Cerveau",x:335,y:50,c:"#ff9f43"},{id:"cg",n:"GND",o:"Cerveau",x:335,y:150,c:"#4a90d9"}],nets:{P:["b+","i+"],N:["b-","i-"],V:["o5","c5"],G:["og","cg"]},boxes:[[10,25,60,150,"\u{1F50B} 6 V"],[125,25,120,150,"\u{1F50C} Convertisseur"],[310,25,50,150,"\u{1F9E0}"]]},{title:"Le robot complet",tip:"Les moteurs se branchent <b>directement</b> sur la batterie (ils sont costauds). Le cerveau et le capteur passent par le 5 V. Le capteur envoie son <b>signal</b> (SIG) au cerveau.",terms:[{id:"b+",n:"BAT+",o:"Batterie",x:30,y:40,c:"#ff6b6b"},{id:"b-",n:"BAT\u2212",o:"Batterie",x:30,y:150,c:"#33406b"},{id:"i+",n:"IN+",o:"Convertisseur",x:120,y:40,c:"#ff6b6b"},{id:"i-",n:"IN\u2212",o:"Convertisseur",x:120,y:150,c:"#33406b"},{id:"o5",n:"5V",o:"Convertisseur",x:190,y:40,c:"#ff9f43"},{id:"og",n:"GND",o:"Convertisseur",x:190,y:150,c:"#4a90d9"},{id:"c5",n:"5V",o:"Cerveau",x:270,y:40,c:"#ff9f43"},{id:"cg",n:"GND",o:"Cerveau",x:270,y:150,c:"#4a90d9"},{id:"cs",n:"SIG",o:"Cerveau",x:270,y:95,c:"#3ecf8e"},{id:"s5",n:"5V",o:"Capteur",x:350,y:40,c:"#ff9f43"},{id:"sg",n:"GND",o:"Capteur",x:350,y:150,c:"#4a90d9"},{id:"ss",n:"SIG",o:"Capteur",x:350,y:95,c:"#3ecf8e"},{id:"m+",n:"M+",o:"Moteurs",x:60,y:200,c:"#ff6b6b"},{id:"m-",n:"M\u2212",o:"Moteurs",x:120,y:200,c:"#33406b"}],nets:{P:["b+","i+","m+"],N:["b-","i-","m-"],V:["o5","c5","s5"],G:["og","cg","sg"],S:["cs","ss"]},boxes:[[5,20,50,150,"\u{1F50B}"],[100,20,110,150,"\u{1F50C}"],[245,20,50,150,"\u{1F9E0}"],[325,20,50,150,"\u{1F4CF}"],[40,180,110,40,"\u2699\uFE0F Moteurs"]]}],t=0,i=[],s=null;Pa("\u{1F50C} Brancher","Relie les bornes qui vont ensemble : touche une borne, puis l'autre. Attention aux erreurs : le jeu t'explique ce qui se passerait en vrai !");let r=(l,u)=>Object.keys(l.nets).find(f=>l.nets[f].includes(u));function a(l,u,f){let d=r(l,u.id),h=r(l,f.id),p=new Set([d,h]);return p.has("P")&&p.has("N")?"\u{1F4A5} <b>Court-circuit !</b> Tu relies le + au \u2212 sans rien entre les deux : un \xE9norme courant passe, les fils chauffent et \xE7a peut prendre feu.":u.o===f.o?"Ces deux bornes sont sur le m\xEAme composant : il n'y a rien \xE0 relier ici.":p.has("P")&&(p.has("V")||p.has("S"))?"\u{1F525} <b>Surtension !</b> La batterie envoie 6 V, mais le cerveau et les capteurs ne supportent que 5 V. Il faut passer par le convertisseur.":p.has("V")&&p.has("G")||p.has("V")&&p.has("N")?"\u{1F4A5} <b>Court-circuit !</b> Le 5 V reli\xE9 \xE0 la masse (GND) sans rien entre les deux.":p.has("S")?"\u{1F4E1} Le fil de <b>signal</b> (SIG) sert \xE0 envoyer une information, pas du courant : il va du capteur au cerveau, pas ailleurs.":"\u2194\uFE0F <b>Polarit\xE9 invers\xE9e !</b> Un + doit aller avec un +, un \u2212 avec un \u2212. Sinon le moteur tourne \xE0 l'envers ou le circuit ne marche pas, et l'\xE9lectronique peut \xEAtre ab\xEEm\xE9e."}function o(l){return Object.values(l.nets).every(u=>{let f={};u.forEach(h=>f[h]=h);let d=h=>f[h]===h?h:f[h]=d(f[h]);return i.filter(h=>u.includes(h[0])&&u.includes(h[1])).forEach(h=>{f[d(h[0])]=d(h[1])}),new Set(u.map(d)).size===1})}function c(l,u){let f=e[t],d=t===2?235:195,h=p=>f.terms.find(_=>_.id===p);V("#mgBody").innerHTML=`<div class="dots">${e.map((p,_)=>`<i class="${_<t?"ok":_===t?"cur":""}"></i>`).join("")}</div>
      <b>Niveau ${t+1} : ${f.title}</b><div style="font-size:13px;margin:4px 0">${f.tip}</div>
      <svg class="board" viewBox="0 0 380 ${d}">
        ${f.boxes.map(p=>`<rect x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}" rx="12" fill="#fff" stroke="#9aa5c7" stroke-width="2"/><text x="${p[0]+p[2]/2}" y="${p[1]+14}" text-anchor="middle">${p[4]}</text>`).join("")}
        ${i.map(p=>`<line x1="${h(p[0]).x}" y1="${h(p[0]).y}" x2="${h(p[1]).x}" y2="${h(p[1]).y}" stroke="${h(p[0]).c}" stroke-width="5" stroke-linecap="round"/>`).join("")}
        ${f.terms.map(p=>`<circle class="term ${s===p.id?"sel":""}" data-id="${p.id}" cx="${p.x}" cy="${p.y}" r="11" fill="${p.c}"/><text x="${p.x}" y="${p.y+25}" text-anchor="middle" style="font-size:10px">${p.n}</text>`).join("")}
      </svg>
      <div class="fb ${u||""}" id="fb">${l||"Touche une borne pour commencer."}</div>
      <div class="row" style="margin-top:0"><button class="btn" id="wClr">\u{1F5D1} Effacer les fils</button></div>`,document.querySelectorAll(".term").forEach(p=>p.addEventListener("click",()=>{let _=h(p.dataset.id);if(!s){s=_.id,c(`Borne ${_.o} ${_.n} choisie. Relie-la \xE0 quelle autre borne ?`);return}if(s===_.id){s=null,c();return}let m=h(s);s=null,r(f,m.id)===r(f,_.id)?(i.some(g=>g[0]===m.id&&g[1]===_.id||g[0]===_.id&&g[1]===m.id)||i.push([m.id,_.id]),o(f)?t===e.length-1?(c("\u{1F389} Tout est branch\xE9 correctement : le robot s'allume !","ok"),V("#mgBody").insertAdjacentHTML("beforeend",'<div class="row"><button class="btn go" id="wDone">Terminer</button></div>'),V("#wDone").onclick=()=>{fr(),hh("wiring",n)}):(c("\u2705 Circuit complet !","ok"),V("#mgBody").insertAdjacentHTML("beforeend",'<div class="row"><button class="btn main" id="wNext">Niveau suivant \u25B6</button></div>'),V("#wNext").onclick=()=>{t++,i=[],c()}):c("\u2705 Bon branchement ! Continue.","ok")):c(a(f,m,_),"ko")})),V("#wClr").onclick=()=>{i=[],s=null,c()}}c()}function ly(n){Pa("\u{1F525} Souder","Pour souder, on chauffe la pastille <b>et</b> le fil <b>ensemble</b>, puis on fait fondre l'\xE9tain. <b>Maintiens</b> ta pression sur une pastille pour chauffer : rel\xE2che quand la jauge est dans la <b>zone verte</b> (l'\xE9tain fond alors parfaitement).");let e=3,t=Array(e).fill("todo"),i=0,s=-1,r=0,a=0,o=[58,82],c="Maintiens le doigt (ou la souris) sur une pastille.",l="";function u(){V("#mgBody").innerHTML=`<div class="gauge"><div class="zone" style="left:${o[0]}%;width:${o[1]-o[0]}%"></div><div class="fill" id="gFill" style="width:${i}%"></div></div>
      <div class="small">\u{1F321}\uFE0F Temp\xE9rature du fer : trop froid \u25C2 zone verte \u25B8 trop chaud</div>
      <div class="pads">${t.map((h,p)=>`<div class="pad ${h==="ok"?"done":h==="cold"?"cold":h==="burn"?"burn":""} ${s===p?"heat":""}" data-i="${p}">${h==="ok"?"\u2728":h==="cold"?"\u{1F9CA}":h==="burn"?"\u{1F4A8}":"\u{1F525}"}</div>`).join("")}</div>
      <div class="fb ${l}" id="fb">${c}</div>
      <div class="row" style="margin-top:0"><button class="btn" id="sRe">\u21BB Recommencer</button></div>
      <div class="small">Une bonne soudure est <b>brillante</b> et en forme de petit c\xF4ne. Terne = soudure froide (mauvais contact). Noire = pastille br\xFBl\xE9e.</div>`,document.querySelectorAll(".pad").forEach(h=>{h.addEventListener("pointerdown",_=>{let m=+h.dataset.i;t[m]!=="ok"&&(_.preventDefault(),s=m,i=0,a=performance.now(),h.classList.add("heat"),h.setPointerCapture(_.pointerId),f())});let p=()=>{s<0||d()};h.addEventListener("pointerup",p),h.addEventListener("pointercancel",p)}),V("#sRe").onclick=()=>{t=Array(e).fill("todo"),i=0,s=-1,c="On recommence !",l="",o=[58,82],u()}}function f(){cancelAnimationFrame(r),r=requestAnimationFrame(h=>{if(s<0||Ia().classList.contains("hidden"))return;let p=Math.min(.05,(h-a)/1e3);a=h,i=Math.min(115,i+p*32);let _=V("#gFill");_&&(_.style.width=Math.min(100,i)+"%"),f()})}function d(){let h=s;if(s=-1,cancelAnimationFrame(r),i>=o[0]&&i<=o[1]?(t[h]="ok",c="\u2705 Soudure brillante et bien accroch\xE9e !",l="ok",o=[50+Math.random()*12,78+Math.random()*8]):i<o[0]?(t[h]="cold",c="\u{1F9CA} <b>Soudure froide</b> : tu as rel\xE2ch\xE9 trop t\xF4t, l'\xE9tain n'a pas bien fondu. Elle a l'air d'accrocher mais le contact est mauvais. Touche la pastille pour recommencer.",l="ko"):(t[h]="burn",c="\u{1F4A8} <b>Pastille br\xFBl\xE9e</b> : trop de chaleur trop longtemps, le cuivre se d\xE9colle. Touche la pastille pour recommencer.",l="ko"),i=0,t.every(p=>p==="ok")){u(),V("#fb").className="fb ok",V("#fb").innerHTML="\u{1F389} Les 3 soudures sont parfaites !",V("#mgBody").insertAdjacentHTML("beforeend",'<div class="row"><button class="btn go" id="sDone">Terminer</button></div>'),V("#sDone").onclick=()=>{fr(),hh("soudure",n)};return}u(),document.querySelectorAll(".pad").forEach(p=>{let _=+p.dataset.i;(t[_]==="cold"||t[_]==="burn")&&p.addEventListener("pointerdown",()=>{t[_]="todo"},{capture:!0})})}u()}var La="outside",bs="",fh=()=>{},_p={chassis:n=>`\u2696\uFE0F ${n.weight} kg`,body:n=>`\u2696\uFE0F ${n.weight} kg`,head:n=>`\u2696\uFE0F ${n.weight} kg`,eyes:()=>"",arms:n=>n.weight?`\u2696\uFE0F ${n.weight} kg`:"",battery:n=>`${Ot(n.volt)} V \xB7 ${n.mah} mAh`,motors:n=>`${n.volt} V \xB7 ${n.amp} A`,buck:n=>`5 V \xB7 ${n.amp} A max`,brain:n=>`${n.amp} A`,wire:n=>`max ${n.maxA} A`,modules:n=>`${n.amp} A`},cc={chassis:zi,body:rc,head:ac,eyes:lh,arms:oc,battery:xs,motors:_s,buck:Ta,brain:Aa,wire:Hn,modules:wa},ph=["battery","motors","buck","brain","wire"],Vn=()=>Lt.kid,ys=(n,e)=>{let t=cc[n][e];return Vn()&&t.kidLabel||t.label};function Kt(n,e){let t=cc[n];return'<div class="cards">'+Object.entries(t).map(([i,s])=>{let r=!gs(s,We,Vn()),a=n==="modules"?xe.modules.includes(i):xe[n]===i,o=!Vn()&&a&&e&&e.bad[{battery:"battery",motors:"motors",buck:"buck",wire:"wire"}[n]],c=r?"Brevet : "+yi[s.unlock].label:Vn()?"":_p[n]?_p[n](s):"";return`<button class="card ${a?"sel":""} ${r?"locked":""} ${o?"bad":""}" data-f="${n}" data-k="${i}"><span class="ic">${r?"\u{1F512}":s.icon}</span><b>${ys(n,i)}</b><small>${c}</small></button>`}).join("")+"</div>"}function cy(n){let e=n.servo,t=n.bad,i=c=>c?"#ff6b6b":"#3ecf8e",s=(c,l,u,f,d,h,p)=>`<rect x="${c}" y="${l}" width="${u}" height="${f}" rx="8" fill="${p?"#ffe3e3":"#fff"}" stroke="${p?"#ff6b6b":"#33406b"}" stroke-width="2.5"/><text x="${c+u/2}" y="${l+15}" text-anchor="middle">${d}</text><text x="${c+u/2}" y="${l+28}" text-anchor="middle" style="font-weight:400">${h}</text>`,r=(c,l,u,f,d,h,p,_)=>`<line x1="${c}" y1="${l}" x2="${u}" y2="${f}" stroke="${i(d)}" stroke-width="${d?4:3}" stroke-linecap="round"/>${h?`<text x="${p}" y="${_}" text-anchor="middle" style="font-size:9px">${h}</text>`:""}`,a=xs[xe.battery],o=_s[xe.motors];return`<svg class="sch" viewBox="0 0 380 150" role="img" aria-label="Sch\xE9ma \xE9lectrique du robot">
    ${s(8,55,76,40,"\u{1F50B} Batterie",Ot(a.volt)+" V",t.battery)}
    ${s(118,8,82,40,"\u{1F50C} Convertisseur","\u2192 5 V \xB7 "+n.bu+" A max",t.buck)}
    ${s(232,8,62,40,"\u{1F9E0} Cerveau",xe.brain==="ai"?"IA":"micro",!1)}
    ${s(310,8,62,40,"\u{1F9E9} Modules",xe.modules.length+" install\xE9(s)",!1)}
    ${s(118,100,120,40,e?"\u{1F9BF} 4 servomoteurs":"\u2699\uFE0F 2 moteurs",e?"5 V (via convertisseur)":o.volt+" V",t.motors)}
    ${r(84,68,118,30,t.wire,"",0,0)}${r(200,28,232,28,!1)}${r(294,28,310,28,!1)}
    ${e?r(160,48,160,100,t.buck):r(84,82,118,118,t.wire||t.motors,Ot(a.volt)+" V",96,108)}
    <text x="190" y="82" text-anchor="middle">fil principal : ${Ot(n.iBatt)} A / ${n.wire} A max</text>
  </svg>`}function uy(){let n=(t,i)=>`<div class="kp"><span>${t}</span><small>${i}</small><i>\u2705</i></div>`,e=zi[xe.chassis].servo?n("\u{1F9BF}","Jambes"):n("\u2699\uFE0F",ys("motors",xe.motors));return`<div class="kidflow">${n("\u{1F50B}",ys("battery",xe.battery))}<b>\u279C</b>${n("\u{1F50C}",ys("buck",xe.buck))}<b>\u279C</b>${n("\u{1F9E0}",ys("brain",xe.brain))}<b>\u279C</b>${e}</div>`}function dh(n,e,t){let i=n<=e+1e-9;return`<div class="m">${t} : ${Ot(n)} / ${Ot(e)}<div class="bar"><i class="${i?"ok":"bad"}" style="width:${Math.min(100,n/e*100)}%"></i></div></div>`}function hy(n){if(Vn())return'<div class="m kidok">\u2705 Tout marche ensemble : le robot est pr\xEAt \xE0 jouer !</div>';let e="";return n.servo||(e+=`<div class="m">\u26A1 Tension : batterie ${Ot(xs[xe.battery].volt)} V \u2192 moteurs ${_s[xe.motors].volt} V ${n.bad.motors?"\u274C":"\u2705"}</div>`),e+=dh(n.i5,n.bu,"\u{1F50C} Courant en 5 V (convertisseur)")+dh(n.iBatt,n.wire,"\u{1F9F5} Courant dans le fil principal (A)")+dh(n.weight,n.load,"\u2696\uFE0F Poids (kg)"),e+=`<div class="m">\u{1F50B} Autonomie estim\xE9e : environ ${Math.round(n.autonomy)} min \xB7 \u{1F3C3} vitesse : ${Ot(n.speed)}</div>`,e+=n.ok?'<div class="m">\u2705 Toutes les pi\xE8ces fonctionnent ensemble !</div>':n.problems.map(t=>`<div class="warn"><b>${t.icon} ${t.title}</b>${t.why}<br><i>\u{1F4A1} ${t.fix}</i></div>`).join(""),e+=n.warnings.map(t=>`<div class="note">\u2139\uFE0F ${t}</div>`).join(""),e}function mh(){return hr.map(n=>{let e=Gi[n],t=xe.pers[n];return`<div class="pers">
      <div class="prow"><span class="pl" title="${e.opp}">${e.oppIcon}<small>${e.opp}</small></span>
        <input type="range" class="persRange" data-k="${n}" min="0" max="100" step="1" value="${t}" aria-label="${e.label} / ${e.opp}">
        <span class="pr" title="${e.label}">${e.icon}<small>${e.label}</small></span></div>
      <div class="pdesc" data-k="${n}">${ch(n,t)}</div></div>`}).join("")}function dy(n){if(La==="outside")return`<h3>Nom</h3><input id="nameIn" maxlength="14" autocomplete="off" value="${xe.name.replace(/"/g,"")}">
      <h3>Ch\xE2ssis (comment il se d\xE9place)</h3>${Kt("chassis")}
      <h3>Corps</h3>${Kt("body")}<h3>T\xEAte</h3>${Kt("head")}<h3>Yeux</h3>${Kt("eyes")}<h3>Bras</h3>${Kt("arms")}
      <h3>Couleur principale</h3><div class="cards" style="gap:9px">${Ea.map(e=>`<button class="sw ${xe.color===e?"sel":""}" data-color="${e}" style="background:${e}" aria-label="couleur"></button>`).join("")}</div>
      <h3>Couleur des d\xE9tails</h3><div class="cards" style="gap:9px">${Ea.map(e=>`<button class="sw ${xe.color2===e?"sel":""}" data-color2="${e}" style="background:${e}" aria-label="couleur"></button>`).join("")}</div>`;if(La==="inside"){if(Vn()){let t=i=>We.kidDone.includes(i)?"\u2B50":"";return`<div class="note kidhelp">\u{1F9D2} Touche une pi\xE8ce pour savoir \xE0 quoi elle sert. Les autres pi\xE8ces s'arrangent toutes seules pour que \xE7a marche !</div>
        <h3>Ton robot, vu de l'int\xE9rieur</h3>${uy()}
        <h3>Batterie</h3>${Kt("battery")}
        ${n.servo?"":`<h3>Moteurs</h3>${Kt("motors")}`}
        <h3>Convertisseur</h3>${Kt("buck")}<h3>Cerveau</h3>${Kt("brain")}<h3>Fil</h3>${Kt("wire")}
        <h3>Capteurs et modules</h3>${Kt("modules")}
        <h3>Petits jeux \u2B50</h3><div class="row" style="margin-top:0">
          <button class="btn go" data-mg="kidwire">\u{1F50C} Relie les pi\xE8ces ${t("kidwire")}</button>
          <button class="btn go" data-mg="kidquiz">\u2753 \xC0 quoi \xE7a sert ? ${t("kidquiz")}</button></div>`}let e=(t,i)=>`<button class="btn ${We.badges.includes(i)?"go":""}" data-mg="${t}">${yi[i].icon} ${t==="cables"?"Quel c\xE2ble ?":t==="wiring"?"Brancher":"Souder"} ${We.badges.includes(i)?"\u2713":""}</button>`;return`<h3>Sch\xE9ma \xE9lectrique</h3>${cy(n)}
      <h3>Batterie</h3>${Kt("battery",n)}
      ${n.servo?'<div class="note">\u{1F9BF} Les jambes utilisent 4 servomoteurs aliment\xE9s en 5 V par le convertisseur : les moteurs 6 V / 12 V ne servent pas.</div>':`<h3>Moteurs</h3>${Kt("motors",n)}`}
      <h3>Convertisseur</h3>${Kt("buck",n)}<h3>Cerveau</h3>${Kt("brain",n)}<h3>Fil principal</h3>${Kt("wire",n)}
      <h3>Modules (clique pour installer)</h3>${Kt("modules",n)}
      <h3>Mini-jeux : passe tes brevets \u{1F3C5}</h3><div class="row" style="margin-top:0">${e("cables","cables")}${e("wiring","wiring")}${e("soudure","soudure")}</div>
      <div class="note">Chaque brevet d\xE9bloque de nouvelles pi\xE8ces. Le brevet d'\xE9volution se gagne dans la salle de programmation.</div>`}return`<h3>Personnalit\xE9</h3><div class="note" style="margin-top:0">D\xE9place chaque curseur quand tu veux, m\xEAme en jouant (bouton \u{1F3AD} en haut). Vers la gauche : le contraire du trait. Vers la droite : le trait.</div>
    <div id="persBox">${mh()}</div>
    <div class="note">Toutes les combinaisons sont possibles : m\xEAme un robot tr\xE8s bougon reste adorable \u{1F496}. Appuie sur \xAB Blague \xBB pour le voir en action !</div>`}function Hi(){let n=ei(xe);return document.querySelectorAll("#tabs .btn").forEach(e=>e.classList.toggle("on",e.dataset.tab===La)),V("#tabBody").innerHTML=dy(n),V("#infoBox").innerHTML=bs||(Vn()?"\u{1F446} Touche une pi\xE8ce pour savoir \xE0 quoi elle sert !":"\u{1F446} Touche une pi\xE8ce pour savoir \xE0 quoi elle sert et pourquoi on la choisit.<br><small>\u2696\uFE0F poids \xB7 \u26A1 courant \xB7 V = volts (la pouss\xE9e) \xB7 A = amp\xE8res (la quantit\xE9 de courant)</small>"),V("#meter").innerHTML=hy(n),V("#btnOk").disabled=!n.ok,n}function fy(n,e){let t=cc[n][e],i=!gs(t,We,Vn());if(Vn()){bs=`<b>${t.icon} ${ys(n,e)}</b><br>${t.kid||t.desc}`;return}bs=`<b>${t.icon} ${t.label}</b><br>${t.desc}<br><i>${t.why||""}</i>`+(t.fn?`<br>\u27A1\uFE0F D\xE9bloque <code>${t.fn}</code> en Python.`:"")+(i?`<br>\u{1F512} <b>Verrouill\xE9</b> : ${yi[t.unlock].how}`:"")}function py(n){let e={};if(ph.forEach(s=>e[s]=xe[s]),!dr(xe,We,!0,n))return;let i=ph.filter(s=>s!==n&&xe[s]!==e[s]&&!(s==="motors"&&zi[xe.chassis].servo));i.length&&(bs+=`<br><br>\u{1F527} <b>J'ai adapt\xE9 :</b> ${i.map(s=>ys(s,xe[s])).join(", ")}, pour que tout marche ensemble.`)}function vp(n,e){La=n||"outside",bs="",fh=e||(()=>{}),Hi()}function yp(){bs="",Hi()}function bp(){V("#tabs").addEventListener("click",n=>{let e=n.target.closest("[data-tab]");e&&(La=e.dataset.tab,bs="",Hi(),V("#builder").scrollTop=0)}),V("#tabBody").addEventListener("input",n=>{n.target.id==="nameIn"&&(xe.name=n.target.value.slice(0,14),gt())}),V("#tabBody").addEventListener("click",n=>{let e=n.target.closest(".card[data-f]");if(e){let r=e.dataset.f,a=e.dataset.k,o=cc[r][a];if(fy(r,a),!gs(o,We,Vn())){Hi();return}r==="modules"?xe.modules=xe.modules.includes(a)?xe.modules.filter(c=>c!==a):[...xe.modules,a]:xe[r]=a,Vn()&&py(ph.includes(r)?r:null),et.rebuildRobot(),Hi(),gt(),fh();return}let t=n.target.closest("[data-color]");if(t){xe.color=t.dataset.color,et.rebuildRobot(),Hi(),gt();return}let i=n.target.closest("[data-color2]");if(i){xe.color2=i.dataset.color2,et.rebuildRobot(),Hi(),gt();return}let s=n.target.closest("[data-mg]");s&&gp(s.dataset.mg,()=>{Hi(),gt(),fh()})}),V("#btnTry").addEventListener("click",()=>et.tryGag()),document.addEventListener("input",n=>{let e=n.target.closest&&n.target.closest(".persRange");if(!e)return;let t=e.dataset.k;xe.pers[t]=+e.value,document.querySelectorAll(`.pdesc[data-k="${t}"]`).forEach(i=>i.textContent=ch(t,xe.pers[t])),document.querySelectorAll(`.persRange[data-k="${t}"]`).forEach(i=>{i!==e&&(i.value=e.value)}),gt(),et.persChanged&&et.persChanged(!1)}),document.addEventListener("change",n=>{n.target.closest&&n.target.closest(".persRange")&&et.persChanged&&et.persChanged(!0)})}var Vi=null,dc=!1,bi="",vn=null,my=0,gy=!0,Oa=!1,Na=0,Ua="fast",Xi=null,Mh=1;function Da(){let n=V("#pyState");n.textContent=bi?"\u26A0\uFE0F Python indisponible":dc?"\u{1F40D} Python pr\xEAt":"\u23F3 Python se r\xE9veille\u2026",n.title=bi}function Ga(){if(!Vi){try{Vi=new Worker("pyworker.js",{type:"module"})}catch(n){bi=String(n.message||n),Da();return}Vi.onmessage=n=>{let e=n.data;e.type==="ready"?(dc=!0,Da()):e.type==="fatal"?vn?(vn.reject(new Error(e.msg)),vn=null):(bi=e.msg,Da()):e.type==="result"&&vn&&vn.id===e.id&&(clearTimeout(vn.timer),vn.resolve(e),vn=null)},Vi.onerror=n=>{bi=n.message||"Erreur du moteur Python",Da(),vn&&(vn.reject(new Error(bi)),vn=null)},Vi.postMessage({type:"init"}),Da()}}function xy(){try{Vi.terminate()}catch{}Vi=null,dc=!1,bi="",Ga()}function _y(n,e,t){return new Promise((i,s)=>{let r=++my;vn={id:r,resolve:i,reject:s,timer:setTimeout(()=>{vn=null,xy(),s(new Error("timeout"))},1e4)},Vi.postMessage({type:"run",id:r,code:n,world:e,caps:t})})}function Mp(n){let e=n.type,t=n.msg||"";if(e==="SyntaxError"||e==="IndentationError"||e==="TabError")return/expected ':'/.test(t)?"Il manque les deux-points \xAB : \xBB \xE0 la fin de cette ligne.":/unexpected indent/.test(t)?"Cette ligne est d\xE9cal\xE9e sans raison : v\xE9rifie les espaces au d\xE9but.":/expected an indented block/.test(t)?"Apr\xE8s les deux-points \xAB : \xBB, il faut au moins une ligne d\xE9cal\xE9e de 4 espaces.":/unindent does not match/.test(t)?"Le d\xE9calage de cette ligne ne correspond \xE0 aucune ligne au-dessus.":/never closed|unterminated|EOL|EOF/.test(t)?"Une parenth\xE8se ou un guillemet n'est pas ferm\xE9.":"Python ne comprend pas cette ligne. V\xE9rifie les parenth\xE8ses, les guillemets et les deux-points.";if(e==="NameError"){let i=/name '(\w+)'/.exec(t);return`Je ne connais pas \xAB ${i?i[1]:"?"} \xBB. V\xE9rifie l'orthographe, ou cr\xE9e-le d'abord (variable avec =, fonction avec def).`}return e==="ZeroDivisionError"?"On ne peut pas diviser par z\xE9ro !":e==="Stop"?"Ton programme est trop long ou ne s'arr\xEAte jamais (limite : 500 actions). V\xE9rifie ta boucle !":e==="RobotError"||e==="ImportError"||e==="ModuleNotFoundError"||(e==="TypeError"||e==="ValueError")&&/\(\)/.test(t)&&/[éèà]/.test(t)?t:`${e} : ${t}`}var xh=[];function Fa(n,e){V("#codeArea").classList.toggle("hidden",n),V("#codeView").classList.toggle("hidden",!n),n&&(xh=e.split(`
`),V("#codeView").innerHTML=xh.map((t,i)=>`<span class="ln" data-n="${i+1}"><i>${i+1}</i>${t.replace(/&/g,"&amp;").replace(/</g,"&lt;")||" "}</span>`).join("")),V("#trace").classList.toggle("hidden",!n)}function Sp(n,e="cur"){let t=V("#codeView");t.querySelectorAll(".ln.cur,.ln.err").forEach(s=>s.classList.remove("cur","err"));let i=t.querySelector(`.ln[data-n="${n}"]`);i&&(i.classList.add(e),i.scrollIntoView({block:"nearest"}))}function vy(n){return n=n.trim(),/^for\s/.test(n)?"\u{1F501} Boucle <code>for</code> : le robot va r\xE9p\xE9ter les lignes d\xE9cal\xE9es en dessous.":/^while\s/.test(n)?"\u{1F504} Boucle <code>while</code> : on teste la condition. Tant qu'elle est vraie, on recommence.":/^if\s/.test(n)||/^elif\s/.test(n)?"\u2753 Test <code>if</code> : on regarde si la condition est vraie pour d\xE9cider quoi faire.":/^def\s/.test(n)?"\u{1F4E6} D\xE9finition d'une fonction : on la range dans la m\xE9moire, mais elle ne s'ex\xE9cute pas encore.":/^[A-Za-z_]\w*\s*=/.test(n)?"\u{1F3F7}\uFE0F Variable : on range une valeur dans une bo\xEEte avec un nom.":`\u25B6 J'ex\xE9cute : <code>${n.replace(/</g,"&lt;")}</code>`}function yy(n){Sp(n.l);let e=xh[n.l-1]||"",t;n.k==="call"?t=`\u{1F4DE} <b>J'appelle la fonction ${n.f}()</b> : le robot saute dedans.`:n.k==="return"?t=`\u21A9\uFE0F <b>Fin de ${n.f==="programme"?"le programme":n.f+"()"}</b>${n.r!==void 0&&n.r!=="None"?" \xB7 renvoie "+n.r:""}.`:n.k==="act"?t=`\u{1F916} Le robot ex\xE9cute <code>${n.n}(${(n.g||[]).map(s=>typeof s=="string"?'"'+s+'"':s).join(", ")})</code>`:n.k==="sense"?t=`\u{1F4E1} Capteur <code>${n.n}()</code> r\xE9pond : <b>${n.r===!0?"oui":n.r===!1?"non":String(n.r).replace(".",",")}</b>`:t=vy(e),V("#trEvent").innerHTML=`<small>ligne ${n.l}</small> \xB7 ${t}`,V("#trStack").innerHTML=(n.s||["programme"]).map((s,r,a)=>`<span class="st ${r===a.length-1?"top":""}">${s==="programme"?"\u{1F4C4} programme":"\u{1F4E6} "+s+"()"}</span>`).reverse().join("");let i=Object.entries(n.v||{});V("#trVars").innerHTML=i.length?i.map(([s,r])=>`<div><code>${s} = ${String(r).replace(/</g,"&lt;")}</code></div>`).join(""):"<small>aucune pour l'instant</small>"}function by(n){let e=V("#trLog");e.insertAdjacentHTML("beforeend",`<div>${n.n}(${(n.g||[]).map(t=>typeof t=="string"?'"'+t+'"':t).join(", ")})</div>`),e.scrollTop=e.scrollHeight}var _h=[{id:"m1",title:"Premiers pas",text:"Fais avancer le robot de 3 pas.",hint:"avancer(3)",ok:n=>n.moves>=3},{id:"m2",title:"La boucle magique",text:"Dessine un carr\xE9 avec une boucle <code>for</code> (au lieu de recopier 4 fois).",hint:`for i in range(4):
    avancer(2)
    tourner_droite()`,ok:n=>n.stats.for>=1&&n.moves>=4&&n.turns>=3},{id:"m3",title:"Ma premi\xE8re fonction",text:"Cr\xE9e une fonction avec <code>def</code> et appelle-la <b>2 fois</b>. Regarde bien la pile d'appels en pas \xE0 pas !",hint:`def carre():
    for i in range(4):
        avancer(1)
        tourner_droite()

carre()
carre()`,ok:n=>n.stats.def>=1&&n.userCalls>=2},{id:"m4",title:"Le robot parle",text:"Fais dire quelque chose \xE0 ton robot, puis lance sa blague.",hint:`dire("Salut !")
blague()`,need:"speaker",ok:n=>n.calls.dire>=1&&n.gags>=1},{id:"m5",title:"Arr\xEAte-toi avant le mur",text:"Avec le capteur de distance, avance tant que le mur est loin. Place d'abord le robot sur la piste (\u{1F4CD}).",hint:`while distance() > 1:
    avancer(1)`,need:"distance",ok:n=>n.stats.while>=1&&n.senses.distance>=2&&n.moves>=3&&!n.blocked},{id:"m6",title:"Cogne et recule",text:"Avec le capteur de toucher : avance jusqu'\xE0 toucher le mur, puis recule.",hint:`while not touche():
    avancer(1)
reculer(2)`,need:"touch",ok:n=>n.touched&&n.backs>=1}],My={speaker:"un haut-parleur",distance:"un capteur de distance",touch:"un capteur de toucher"};function Ep(){let n=_h.find(i=>!We.missions.includes(i.id)),e=We.missions.length,t=Ra(xe);V("#mission").innerHTML=n?`\u{1F3AF} <b>Mission ${e+1}/${_h.length} : ${n.title}</b><br>${n.text}${n.need&&!t[n.need]?`<br>\u{1F512} Il te faut <b>${My[n.need]}</b> : installe-le \xE0 l'\xE9tabli (onglet Int\xE9rieur).`:""}<details><summary style="cursor:pointer;opacity:.75">Un indice ?</summary><code style="white-space:pre-wrap;display:block">${n.hint}</code></details>`:"\u{1F3C6} <b>Toutes les missions sont r\xE9ussies !</b> Va \xE0 la station d'\xE9volution \u{1F9EC}, ou invente tes propres programmes."}var vh=[{id:"k1",title:"Avance !",text:"Appuie sur \xAB avancer \xBB deux fois, puis sur \u25B6.",ok:n=>n.moves>=2},{id:"k2",title:"Tourne !",text:"Fais avancer le robot, puis tourner \xE0 droite.",ok:n=>n.moves>=1&&n.turns>=1},{id:"k3",title:"Le carr\xE9 magique",text:"Utilise \xAB \u{1F501} r\xE9p\xE9ter \xBB pour faire un carr\xE9 : avancer + tourner, 4 fois !",ok:n=>n.stats.for>=1&&n.moves>=4&&n.turns>=3},{id:"k4",title:"Le robot parle",text:"Fais dire quelque chose au robot, puis fais-lui faire une blague.",ok:n=>n.calls.dire>=1&&n.gags>=1}];function wp(){let n=vh.find(t=>!We.kidMissions.includes(t.id)),e=We.kidMissions.length;V("#kidMission").innerHTML=n?`\u{1F3AF} <b>D\xE9fi ${e+1}/${vh.length} : ${n.title}</b><br>${n.text}`:"\u{1F3C6} <b>Tous les d\xE9fis sont r\xE9ussis !</b> Invente tes propres programmes."}function Sy(n){let e=n.events,t=n.actions,i={stats:n.stats,moves:t.filter(r=>r.name==="avancer").reduce((r,a)=>r+a.n,0),turns:t.filter(r=>r.t==="turn").length,backs:t.filter(r=>r.name==="reculer").length,gags:t.filter(r=>r.t==="gag").length,blocked:t.some(r=>r.blocked),userCalls:e.filter(r=>r.k==="call"&&r.f!=="programme").length,calls:n.stats.calls||{},senses:{distance:e.filter(r=>r.n==="distance"&&r.k==="sense").length},touched:e.some(r=>r.n==="touche"&&r.r===!0)},s=!1;if(Lt.kid){for(let r of vh)!We.kidMissions.includes(r.id)&&r.ok(i)&&(We.kidMissions.push(r.id),We.bonus++,s=!0,Wt(`\u2B50 D\xE9fi \xAB ${r.title} \xBB r\xE9ussi : une \xE9toile !`,5e3));wp()}else{for(let r of _h)!We.missions.includes(r.id)&&r.ok(i)&&(We.missions.push(r.id),s=!0,Wt(`\u{1F389} Mission \xAB ${r.title} \xBB r\xE9ussie !`,5e3));Ep()}et.react("success"),s&&et.refreshStars(),gt()}var Ey=n=>new Promise(e=>setTimeout(e,n));function wy(n){return new Promise(e=>{Xi=()=>{Xi=null,e()},V("#paceNext").classList.remove("hidden")}).then(()=>{V("#paceNext").classList.toggle("hidden",Ua!=="manual")})}function hc(n){Ua=n,V("#paceFast").classList.toggle("on",n==="fast"),V("#paceSlow").classList.toggle("on",n==="slow"),V("#paceNext").classList.toggle("hidden",n!=="manual"),n!=="manual"&&Xi&&Xi()}function Xt(n,e=!1){let t=V("#codeMsg");t.textContent=n,t.className=e?"err":""}function yh(){Oa=!1,V("#runBtn").disabled=!1,V("#slowBtn").disabled=!1,V("#stepBtn").disabled=!1}function Wi(n){Na++,Xi&&Xi(),et.cancelAction(),Oa&&(yh(),n||Xt("\u25A0 Programme arr\xEAt\xE9."))}async function uc(n){if(Oa)return;if(!dc){Xt(bi?"Le moteur Python n'a pas pu d\xE9marrer : ouvre le jeu avec l'application install\xE9e (voir le mode d'emploi).":"\u23F3 Python se r\xE9veille, patiente quelques secondes\u2026",!!bi);return}let e=Lt.kid,t,i=null;if(e){let o=Cy();t=o.src,i=o.map,bh(null)}else t=V("#codeArea").value,ft.code=t;if(gt(),!t.trim()){Xt(e?"Ajoute d'abord des images avec les gros boutons !":"Il n'y a rien \xE0 faire ! Ajoute une instruction avec les boutons.",!0);return}Oa=!0,V("#runBtn").disabled=V("#slowBtn").disabled=V("#stepBtn").disabled=!0,Xt("\u2699\uFE0F Je r\xE9fl\xE9chis\u2026");let s;try{s=await _y(t,et.worldSnapshot(),Ra(xe))}catch(o){yh(),e&&et.react("error"),Xt(o.message==="timeout"?"Le programme a mis trop de temps (boucle infinie ?). Python red\xE9marre, r\xE9essaie dans quelques secondes.":"Erreur interne : "+o.message,!0);return}let r=++Na;hc(n),Xt(""),e||Fa(!0,t),V("#trLog").innerHTML="",V("#trEvent").innerHTML="",V("#trStack").innerHTML="",V("#trVars").innerHTML="";let a=s.events;for(let o=0;o<a.length;o++){if(r!==Na)return;let c=a[o];if(e?(c.k==="line"||c.k==="act")&&bh(i[c.l-1]):(Ua!=="fast"||c.k==="act"||o===a.length-1)&&yy(c),c.k==="act"&&(e||by(c),await et.playAction(s.actions[c.a]),r!==Na)||(Ua==="manual"?await wy(r):Ua==="slow"&&await Ey(c.k==="line"?380:120),r!==Na))return}if(yh(),s.trunc&&V("#trLog").insertAdjacentHTML("beforeend","<div>\u2026 (suivi limit\xE9 aux 3000 premi\xE8res \xE9tapes)</div>"),s.out&&s.out.length&&V("#trLog").insertAdjacentHTML("beforeend",s.out.map(o=>`<div>\u{1F5A8}\uFE0F ${o.replace(/</g,"&lt;")}</div>`).join("")),s.err){if(et.react("error"),e){Xt("Oups ! Le robot n'a pas compris. Essaie autrement \u{1F60A}",!0);return}Sp(s.err.line,"err"),Xt(`Ligne ${s.err.line} : ${Mp(s.err)}`,!0),V("#trEvent").innerHTML=`\u274C <b>Stop !</b> ${Mp(s.err)}`}else Xt(e?"\u2705 Bravo, le robot a tout fait !":"\u2705 Programme termin\xE9 !"),Sy(s)}function Ty(){let n=Ra(xe),e=V("#palette"),t=(i,s,r)=>`<button class="btn" data-ins="${i.replace(/"/g,"&quot;")}" ${r?`disabled title="Pi\xE8ce \xE0 installer \xE0 l'\xE9tabli"`:""}>${s}</button>`;e.innerHTML=`<label style="font-size:13px">n = <input type="number" id="nIn" min="1" max="9" value="${Mh}"></label>
    ${t("avancer(N)","\u2B06 avancer")}${t("reculer(N)","\u2B07 reculer")}${t("tourner_gauche()","\u21BA gauche")}${t("tourner_droite()","\u21BB droite")}${t("attendre(N)","\u23F1 attendre")}${t("blague()","\u{1F3AD} blague")}
    ${t('dire("Salut !")',"\u{1F4AC} dire",!n.speaker)}${t(`while distance() > 1:
    avancer(1)`,"\u{1F4CF} jusqu'au mur",!n.distance)}${t(`while not touche():
    avancer(1)`,"\u{1F91A} jusqu'au choc",!n.touch)}
    <details><summary>\u{1F6E0} Outils : r\xE9p\xE9ter, cr\xE9er une fonction</summary>
      <div style="margin-top:6px"><button class="btn" id="repBtn">\u{1F501} R\xE9p\xE9ter</button> les <input type="number" id="repK" min="1" max="9" value="2"> derni\xE8res lignes <input type="number" id="repN" min="2" max="20" value="4"> fois</div>
      <div style="margin-top:6px"><button class="btn" id="fnBtn">\u{1F4E6} Cr\xE9er une fonction</button> avec les <input type="number" id="fnK" min="1" max="9" value="2"> derni\xE8res lignes, nomm\xE9e <input class="t" id="fnName" value="mon_action" maxlength="20"></div></div>
    </details>`}function Ay(n){let t=V("#codeArea").value.split(`
`);for(;t.length&&!t[t.length-1].trim();)t.pop();let i=0,s=t.length;for(;s>0&&i<n;)s--,t[s].trim()&&!t[s].trim().startsWith("#")&&i++;if(i<n)return null;let r=t.slice(s);return r.some(a=>/^\s/.test(a))||r.some(a=>/^(for|while|if|def)\s/.test(a.trim()))?{bad:!0}:{head:t.slice(0,s),part:r.filter(a=>a.trim())}}function Ry(n){let e=V("#codeArea"),t=e.value;t&&!t.endsWith(`
`)&&(t+=`
`),e.value=t+n+`
`,e.scrollTop=e.scrollHeight,ft.code=e.value,gt(),Xt("")}V("#palette").addEventListener("input",n=>{n.target.id==="nIn"&&(Mh=Math.max(1,Math.min(9,parseInt(n.target.value)||1)))});V("#palette").addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled)return;let t=V("#codeArea");if(e.id==="repBtn"||e.id==="fnBtn"){let i=Math.max(1,Math.min(9,parseInt(V(e.id==="repBtn"?"#repK":"#fnK").value)||1)),s=Ay(i);if(!s){Xt(`Il n'y a pas ${i} ligne(s) \xE0 utiliser.`,!0);return}if(s.bad){Xt("Ces lignes sont d\xE9j\xE0 dans une boucle ou une fonction : choisis des lignes simples.",!0);return}let r;if(e.id==="repBtn"){let a=Math.max(2,Math.min(20,parseInt(V("#repN").value)||2));r=s.head.concat([`for i in range(${a}):`],s.part.map(o=>"    "+o.trim()))}else{let a=(V("#fnName").value||"mon_action").toLowerCase().replace(/[^a-z0-9_]/g,"_");/^[a-z_]/.test(a)||(a="f_"+a),r=s.head.concat([`def ${a}():`],s.part.map(o=>"    "+o.trim()),["",`${a}()`])}t.value=r.join(`
`)+`
`,ft.code=t.value,gt(),Xt("");return}e.dataset.ins&&Ry(e.dataset.ins.replace("N",Mh))});function gh(n){gy=n,V("#codeArea").readOnly=n,V("#modeDisc").classList.toggle("on",n),V("#modeCode").classList.toggle("on",!n),V("#palette").classList.toggle("hidden",!n),V("#undoBtn").classList.toggle("hidden",!n)}function Tp(){Sh(),V("#codePanel").classList.remove("hidden"),Ga()}function Sh(){Wi(!0),Ep(),Ty(),Fa(!1),V("#codeArea").value=ft.code,Xt(""),wp(),ka(),za()}function Ap(){Wi(!0),V("#codePanel").classList.add("hidden")}var Ba=["Coucou !","Bravo !","Youpi !","Je suis content !"],Eh={avancer:{ic:"\u2B06\uFE0F",lab:"avancer",n:!0,py:n=>`avancer(${n})`},reculer:{ic:"\u2B07\uFE0F",lab:"reculer",n:!0,py:n=>`reculer(${n})`},gauche:{ic:"\u21BA",lab:"gauche",py:()=>"tourner_gauche()"},droite:{ic:"\u21BB",lab:"droite",py:()=>"tourner_droite()"},attendre:{ic:"\u23F1\uFE0F",lab:"attendre",n:!0,py:n=>`attendre(${n})`},blague:{ic:"\u{1F3AD}",lab:"blague",py:()=>"blague()"},dire:{ic:"\u{1F4AC}",lab:"dire",py:(n,e)=>`dire("${Ba[(e.t||0)%Ba.length]}")`,need:"speaker"},mur:{ic:"\u{1F4CF}",lab:"jusqu'au mur",py:()=>`while distance() > 1:
    avancer(1)`,need:"distance"}},hn=null;function Cy(){let n=[],e=[],t=(i,s,r)=>i.split(`
`).forEach(a=>{n.push(r+a),e.push(s)});return(function i(s,r,a){s.forEach((o,c)=>{let l=a+c;if(o.rep)t(`for i in range(${o.rep}):`,l,r),o.body.length?i(o.body,r+"    ",l+"."):t("pass",l,r+"    ");else{let u=Eh[o.c];if(!u)return;let f=u.n?1:o.n||1;for(let d=0;d<f;d++)t(u.py(o.n||1,o),l,r)}})})(ft.kidSeq,"",""),{src:n.length?n.join(`
`)+`
`:"",map:e}}var Iy=n=>{let e=ft.kidSeq,t=null;for(let i of String(n).split(".")){if(t=e[+i],!t)return null;e=t.body||[]}return t};function bh(n){if(document.querySelectorAll("#kidSeq .tile.cur").forEach(t=>t.classList.remove("cur")),n==null)return;let e=document.querySelector(`#kidSeq [data-id="${n}"]`);e&&(e.classList.add("cur"),e.scrollIntoView({block:"nearest",inline:"nearest"}))}function ka(){let n=Ra(xe);V("#kidPal").innerHTML=Object.entries(Eh).filter(([,e])=>!e.need||n[e.need]).map(([e,t])=>`<button class="kbtn" data-kc="${e}"><span>${t.ic}</span>${t.lab}</button>`).join("")+'<button class="kbtn rep" data-kc="__rep"><span>\u{1F501}</span>r\xE9p\xE9ter</button>'+(hn!==null?'<button class="kbtn endrep" data-kc="__end"><span>\u2714\uFE0F</span>fin du bloc</button>':"")}function za(){let n=(e,t)=>{if(e.rep)return`<div class="tile block ${hn===+t?"open":""}" data-id="${t}"><div class="bh"><button class="num" data-act="rep" data-id="${t}">\u{1F501} \xD7${e.rep}</button><button class="x" data-act="del" data-id="${t}">\u2715</button></div><div class="bb">${e.body.map((r,a)=>n(r,t+"."+a)).join("")||"<small>\u2190 ajoute des images ici</small>"}</div></div>`;let i=Eh[e.c];if(!i)return"";let s=e.c==="dire"?`\u201C${Ba[(e.t||0)%Ba.length]}\u201D`:i.n?`\xD7${e.n||1}`:"";return`<div class="tile" data-id="${t}"><button class="face" data-act="${i.n?"n":e.c==="dire"?"say":"none"}" data-id="${t}"><span>${i.ic}</span><small>${i.lab} ${s}</small></button><button class="x" data-act="del" data-id="${t}">\u2715</button></div>`};V("#kidSeq").innerHTML=ft.kidSeq.length?ft.kidSeq.map((e,t)=>n(e,""+t)).join(""):'<div class="kempty">\u{1F447} Touche les gros boutons pour fabriquer ton programme !</div>'}function Py(n){if(n==="__end"){hn=null,ka(),za();return}let e=n==="__rep"?{rep:2,body:[]}:{c:n,n:1,t:0},t=hn!==null&&ft.kidSeq[hn]?ft.kidSeq[hn].body:ft.kidSeq;if(n==="__rep"&&t!==ft.kidSeq){Xt("Termine d'abord le bloc en cours avec \xAB fin du bloc \xBB.",!0);return}t.push(e),n==="__rep"&&(hn=ft.kidSeq.length-1),Xt(""),gt(),ka(),za()}function Ly(n,e){let t=Iy(e);if(t){if(n==="n")t.n=(t.n||1)%5+1;else if(n==="rep")t.rep=t.rep%6+1;else if(n==="say")t.t=((t.t||0)+1)%Ba.length;else if(n==="del"){let i=String(e).split("."),s=+i.pop(),r=ft.kidSeq;i.forEach(a=>{r=r[+a].body}),r.splice(s,1),hn!==null&&!ft.kidSeq[hn]?hn=null:hn!==null&&i.length===0&&s<hn&&hn--}gt(),ka(),za()}}function Rp(){V("#kidPal").addEventListener("click",n=>{let e=n.target.closest("[data-kc]");e&&Py(e.dataset.kc)}),V("#kidSeq").addEventListener("click",n=>{let e=n.target.closest("[data-act]");e&&e.dataset.act!=="none"&&Ly(e.dataset.act,e.dataset.id)}),V("#kidRun").onclick=()=>uc("slow"),V("#kidStop").onclick=()=>{Wi(),bh(null)},V("#kidClear").onclick=()=>{Wi(!0),ft.kidSeq=[],hn=null,gt(),Xt(""),ka(),za()},V("#codeClose").onclick=()=>et.closeTerminal(),V("#runBtn").onclick=()=>uc("fast"),V("#slowBtn").onclick=()=>uc("slow"),V("#stepBtn").onclick=()=>uc("manual"),V("#stopBtn").onclick=()=>{Wi(),Fa(!1)},V("#paceFast").onclick=()=>hc("fast"),V("#paceSlow").onclick=()=>hc("slow"),V("#paceNext").onclick=()=>{Xi&&Xi()},V("#modeDisc").onclick=()=>gh(!0),V("#modeCode").onclick=()=>{gh(!1),V("#codeArea").focus()},V("#clearBtn").onclick=()=>{Wi(!0),Fa(!1),V("#codeArea").value="",ft.code="",gt(),Xt("")},V("#undoBtn").onclick=()=>{let n=V("#codeArea"),e=n.value.split(`
`);for(;e.length&&!e[e.length-1].trim();)e.pop();e.pop(),n.value=e.length?e.join(`
`)+`
`:"",ft.code=n.value,gt()},V("#resetPos").onclick=()=>et.resetPos(),V("#codeView").onclick=()=>{Oa||Fa(!1)},V("#codeArea").addEventListener("input",n=>{ft.code=n.target.value,gt()}),V("#codeArea").addEventListener("keydown",n=>{if(n.key==="Tab"&&!n.target.readOnly){n.preventDefault();let e=n.target,t=e.selectionStart;e.value=e.value.slice(0,t)+"    "+e.value.slice(e.selectionEnd),e.selectionStart=e.selectionEnd=t+4}}),gh(!0),hc("fast")}function Cp(n){let e={x:n.x,z:n.z,yaw:n.yaw},t=[],i=!1,s=r=>(t.push(r),t.length-1);return{p:e,actions:t,count:()=>t.length,move(r,a){let o=r,c=0,l=!1,u=Math.sin(e.yaw)*a,f=Math.cos(e.yaw)*a;for(;o>1e-9;){let d=Math.min(.05,o),h=e.x,p=e.z;e.x+=u*d,e.z+=f*d,lc(e,n.colliders,n.canStep);let _=Math.hypot(e.x-h,e.z-p);if(c+=_,o-=d,_<d*.25){l=!0;break}}return i=l,s({t:"move",name:a>0?"avancer":"reculer",n:Math.round(c*1e3)/1e3,x:e.x,z:e.z,yaw:e.yaw,blocked:l})},turn(r){return e.yaw+=r*Math.PI/2,s({t:"turn",dir:r,x:e.x,z:e.z,yaw:e.yaw})},wait(r){return s({t:"wait",s:r})},say(r){return s({t:"say",text:r})},gag(){return s({t:"gag"})},distance(){return Math.max(0,Math.round((mp(e.x,e.z,e.yaw,n.colliders,10)-.5)*10)/10)},touch(){return i}}}var Dy=()=>[{minX:-7,maxX:7,minZ:-7,maxZ:-6},{minX:-7,maxX:7,minZ:6,maxZ:7},{minX:-7,maxX:-6,minZ:-7,maxZ:7},{minX:6,maxX:7,minZ:-7,maxZ:7}];function Ny(){let n=new Set(["0,4","0,3","1,3","1,2","2,2","2,1","3,1","3,0","4,0"]),e=[{minX:-7,maxX:7,minZ:-7,maxZ:-5},{minX:-7,maxX:7,minZ:5,maxZ:7},{minX:-7,maxX:-5,minZ:-7,maxZ:7},{minX:5,maxX:7,minZ:-7,maxZ:7}];for(let t=0;t<5;t++)for(let i=0;i<5;i++)n.has(t+","+i)||e.push({minX:-5+t*2+.03,maxX:-3+t*2-.03,minZ:-5+i*2+.03,maxZ:-3+i*2-.03});return e}var mc=[{id:"coin",name:"Le coin",start:{x:-4.5,z:4.5,yaw:Math.PI/2},goal:{x:4.5,z:-4.5},colliders:Dy().concat([{minX:-1.5,maxX:1.5,minZ:-3.2,maxZ:0},{minX:2,maxX:3.2,minZ:.5,maxZ:6}])},{id:"escalier",name:"L'escalier",start:{x:-4,z:4,yaw:Math.PI},goal:{x:4,z:-4},colliders:Ny()}],Uy=n=>Math.max(1,Math.min(10,n)),ti=n=>n.c==="A"?`avancer(${n.n})`:n.c==="L"?"tourner_gauche()":"tourner_droite()",Pp=n=>n.map(ti).join(`
`)+`
`;function Fy(n){let i=new Float32Array(576).fill(1e9),s=(c,l)=>{let u=-6+(c+.5)*.5,f=-6+(l+.5)*.5;return!n.colliders.some(d=>u>d.minX-.5&&u<d.maxX+.5&&f>d.minZ-.5&&f<d.maxZ+.5)},r=Math.min(23,Math.floor((n.goal.x+6)/.5)),a=Math.min(23,Math.floor((n.goal.z+6)/.5)),o=[[r,a]];i[a*24+r]=0;for(let c=0;c<o.length;c++){let[l,u]=o[c];for(let[f,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=l+f,p=u+d;h<0||p<0||h>=24||p>=24||i[p*24+h]<1e9||!s(h,p)||(i[p*24+h]=i[u*24+l]+.5,o.push([h,p]))}}return(c,l)=>{let u=Math.max(0,Math.min(23,Math.floor((c+6)/.5))),f=Math.max(0,Math.min(23,Math.floor((l+6)/.5))),d=i[f*24+u];if(d>=1e9)for(let[h,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let _=u+h,m=f+p;_>=0&&m>=0&&_<24&&m<24&&(d=Math.min(d,i[m*24+_]+.5))}return Math.min(d,60)}}function Ip(n,e,t){let i=Cp({x:e.start.x,z:e.start.z,yaw:e.start.yaw,colliders:e.colliders,canStep:!0}),s=[{x:e.start.x,z:e.start.z}],r=0,a=0;for(let h of n){let p=h.c==="A"?i.actions[i.move(h.n,1)]:(h.c==="L"?i.turn(1):i.turn(-1),null);p&&p.blocked&&(r++,a+=h.n-p.n),s.push({x:i.p.x,z:i.p.z})}let o=t(i.p.x,i.p.z),c=Math.hypot(i.p.x-e.goal.x,i.p.z-e.goal.z),l=c<1.3&&r===0,u=t(i.p.x+Math.sin(i.p.yaw)*1.2,i.p.z+Math.cos(i.p.yaw)*1.2),f=Math.max(-1,Math.min(1,o-u))*.4;return{fit:-o+f-1*r-.3*a-.01*n.length+(l?100-n.length:0),dist:l?0:c<1.3?Math.max(o,.5):o,blocked:r,reached:l,path:s}}var qi=n=>Math.floor(Math.random()*n),Oy=n=>Math.random()<.6?Math.max(0,n-1-qi(3)):qi(n),wh=n=>n[qi(n.length)];function fc(n){let e=n.map(s=>({...s})),t,i=qi(10);if(i<3&&e.length<24){let s=Math.random()<.6?e.length:qi(e.length+1),r=wh([{c:"A",n:1+qi(6)},{c:"L"},{c:"R"}]);e.splice(s,0,r),t=`a ajout\xE9 <code>${ti(r)}</code> \xE0 la ligne ${s+1}`}else if(i<5&&e.length>1){let s=Oy(e.length),r=e.splice(s,1)[0];t=`a supprim\xE9 <code>${ti(r)}</code> (ligne ${s+1})`}else if(i<9){let s=e.map((o,c)=>o.c==="A"?c:-1).filter(o=>o>=0);if(!s.length)return fc(n);let r=Math.random()<.6?s[s.length-1-qi(Math.min(2,s.length))]:wh(s),a=ti(e[r]);e[r].n=Uy(e[r].n+wh([-3,-2,-1,1,2,3])),t=`a chang\xE9 <code>${a}</code> en <code>${ti(e[r])}</code> (ligne ${r+1})`}else if(e.length>1){let s=qi(e.length-1);[e[s],e[s+1]]=[e[s+1],e[s]],t=`a \xE9chang\xE9 les lignes ${s+1} et ${s+2}`}else return fc(n);return{prog:e,desc:t}}var pc=class{constructor(e){this.a=e,this.field=Fy(e),this.gen=0,this.tries=0,this.log=[],this.ghosts=[],this.best={prog:[{c:"A",n:1}]},Object.assign(this.best,Ip(this.best.prog,e,this.field)),this.changed=[],this.stale=0}step(e){this.gen++;let t=null;for(let i=0;i<e;i++){let s=fc(this.best.prog),r=Math.min(.7,.12+this.stale*.02);for(;Math.random()<r&&s.desc.length<160;){let o=fc(s.prog);s={prog:o.prog,desc:s.desc+" puis "+o.desc}}let a=Ip(s.prog,this.a,this.field);this.tries++,(!t||a.fit>t.fit)&&(t={...a,prog:s.prog,desc:s.desc})}if(t.fit>this.best.fit+1e-9){let i=this.best.dist;return this.ghosts.push(this.best.path),this.ghosts.length>8&&this.ghosts.shift(),this.log.push({gen:this.gen,desc:t.desc,from:i,to:t.dist,blocked:t.blocked,reached:t.reached,len:t.prog.length}),this.changed=By(this.best.prog,t.prog),this.best={prog:t.prog,fit:t.fit,dist:t.dist,blocked:t.blocked,reached:t.reached,path:t.path},this.stale=0,!0}return this.stale++,!1}};function By(n,e){let t=n.map(ti),i=[],s=new Array(t.length).fill(!1);return e.forEach((r,a)=>{let o=ti(r),c=t.findIndex((l,u)=>!s[u]&&l===o);c>=0?s[c]=!0:i.push(a)}),i}function Lp(n){let e=n.map(ti);function t(i){let s=null;for(let r=1;r<=6;r++)for(let a=0;a+2*r<=i.length;a++){let o=1;for(;a+(o+1)*r<=i.length&&i.slice(a+o*r,a+(o+1)*r).every((l,u)=>l===i[a+u]);)o++;let c=r*(o-1)-1;o>=2&&c>0&&(!s||c>s.save)&&(s={s:a,L:r,reps:o,save:c})}return s?t(i.slice(0,s.s)).concat([`for i in range(${s.reps}):`],i.slice(s.s,s.s+s.L).map(r=>"    "+r),t(i.slice(s.s+s.L*s.reps))):i.slice()}return t(e).join(`
`)+`
`}var Mt=null,Va=0,ni=0;var Ss=24,ky=7,Rn=n=>(n+ky)*Ss;function Np(){return xe.brain==="ai"||Lt.kid?30:8}function Wa(){Mi(),Mt=new pc(mc[Va])}function Up(){let n=V("#evoCv");if(!n)return;let e=n.getContext("2d"),t=Mt.a;e.clearRect(0,0,n.width,n.height),e.fillStyle="#eef4ff",e.fillRect(0,0,n.width,n.height),e.fillStyle="#9aa5c7";for(let s of t.colliders)e.fillRect(Rn(s.minX),Rn(s.minZ),(s.maxX-s.minX)*Ss,(s.maxZ-s.minZ)*Ss);Mt.ghosts.forEach((s,r)=>Dp(e,s,`rgba(110,198,255,${.12+r*.05})`,2)),Dp(e,Mt.best.path,Mt.best.reached?"#3ecf8e":"#ff8fa3",4),e.fillStyle="#6ec6ff",e.beginPath(),e.arc(Rn(t.start.x),Rn(t.start.z),9,0,7),e.fill(),e.font="22px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u{1F3C1}",Rn(t.goal.x),Rn(t.goal.z));let i=Mt.best.path[Mt.best.path.length-1];e.fillText("\u{1F916}",Rn(i.x),Rn(i.z))}function Dp(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.lineJoin="round",n.beginPath(),e.forEach((s,r)=>r?n.lineTo(Rn(s.x),Rn(s.z)):n.moveTo(Rn(s.x),Rn(s.z))),n.stroke()}function Ha(){let n=Mt.best;V("#evo").innerHTML=`
    <div class="ph"><b style="font-size:20px">\u{1F9EC} Le robot apprend tout seul</b><span><button class="modeSwitch btn"></button> <button class="btn" id="evoX">\u2715</button></span></div>
    <div class="kidhelp note">Le robot ne conna\xEEt pas le chemin. Il essaie, se trompe, et recommence en s'am\xE9liorant, jusqu'au drapeau \u{1F3C1} !</div>
    <canvas id="evoCv" width="${14*Ss}" height="${14*Ss}" style="width:100%;max-width:336px;display:block;margin:8px auto;border-radius:14px;border:3px solid var(--ink)"></canvas>
    <div class="m" style="text-align:center">${n.reached?"\u{1F389} Il a trouv\xE9 le chemin !":`Essai num\xE9ro <b>${Mt.gen}</b>\u2026`}</div>
    <div class="row" style="justify-content:center">
      <button class="btn go kbig" id="evoGo" ${n.reached?"disabled":""}>${ni?"\u23F8 Pause":"\u25B6 Regarde-le apprendre !"}</button>
      <button class="btn kbig" id="evoRe">\u21BB Recommencer</button></div>
    <div class="tabs">${mc.map((e,t)=>`<button class="btn ${t===Va?"on":""}" data-lvl="${t}">${t===0?"\u{1F7E2} Facile":"\u{1F7E0} Un peu plus dur"}</button>`).join("")}</div>`,Up(),V("#evoX").onclick=()=>et.closeEvo(),V("#evoRe").onclick=()=>{Wa(),Ha()},V("#evoGo").onclick=()=>{ni?(Mi(),Ha()):(ni=setInterval(()=>{gc(1),Mt.best.reached&&Mi()},120),Ha())},document.querySelectorAll("[data-lvl]").forEach(e=>e.onclick=()=>{Va=+e.dataset.lvl,Wa(),Ha()}),n.reached&&!We.kidDone.includes("kidevo")&&(We.kidDone.push("kidevo"),We.bonus++,gt(),Wt("\u2B50 Il a trouv\xE9 le chemin tout seul : une \xE9toile !",5e3),et.react("success"),et.refreshStars())}function Ms(){if(Lt.kid)return Ha();let n=xe.brain==="ai",e=Mt.best,t=e.prog.map(ti);V("#evo").innerHTML=`
    <div class="ph"><b style="font-size:20px">\u{1F9EC} Station d'\xE9volution</b><span><button class="modeSwitch btn"></button> <button class="btn" id="evoX">\u2715</button></span></div>
    <div class="tabs">${mc.map((i,s)=>`<button class="btn ${s===Va?"on":""}" data-lvl="${s}">Niveau ${s+1} \xB7 ${i.name}</button>`).join("")}</div>
    <div class="note" style="margin:0 0 8px">Le robot ne sait pas o\xF9 est le chemin. Il <b>essaie des petites variantes</b> de son programme (<i>mutations</i>), <b>note</b> chaque essai (distance restante jusqu'au \u{1F3C1} en suivant les couloirs, moins une p\xE9nalit\xE9 s'il se cogne) et <b>garde le meilleur</b> (<i>s\xE9lection</i>). Comme dans la nature, g\xE9n\xE9ration apr\xE8s g\xE9n\xE9ration !</div>
    <canvas id="evoCv" width="${14*Ss}" height="${14*Ss}" style="width:100%;max-width:336px;display:block;margin:0 auto;border-radius:14px;border:3px solid var(--ink)"></canvas>
    <div class="m" style="text-align:center">G\xE9n\xE9ration <b>${Mt.gen}</b> \xB7 essais test\xE9s <b>${Mt.tries}</b> \xB7 distance restante <b>${e.reached?"0 \u{1F389}":Ot(e.dist)+" m"}</b></div>
    <div class="row" style="margin-top:0;justify-content:center">
      <button class="btn main" id="evoStep">\u25B6 G\xE9n\xE9ration suivante</button><button class="btn" id="evo10">\u23E9 \xD710</button>
      <button class="btn ${ni?"on":""}" id="evoAuto" ${n?"":"disabled"}>\u{1F916} ${ni?"Pause":"Auto"}</button><button class="btn" id="evoRe">\u21BB Recommencer</button></div>
    <div class="small" style="text-align:center;margin-top:4px">${n?"\u{1F916} Ton mini-ordinateur IA teste 30 id\xE9es par g\xE9n\xE9ration et peut tourner tout seul.":`\u{1F9E0} Ton micro-contr\xF4leur teste ${Np()} id\xE9es par g\xE9n\xE9ration. Un mini-ordinateur IA irait bien plus vite (\xE0 d\xE9bloquer avec le brevet d'\xE9volution).`}</div>
    <h3>Programme du robot (Python)</h3>
    <pre style="margin:0;background:#1f2540;color:#b5ffcf;border-radius:12px;padding:8px 10px;font:13px/1.5 Consolas,monospace;user-select:text">${t.map((i,s)=>Mt.changed.includes(s)?`<span style="background:#3b4a8c;color:#fff">${i}</span>`:i).join(`
`)}</pre>
    <div class="small">La ligne surlign\xE9e est celle que le robot vient de modifier.</div>
    <div id="evoDone"></div>
    <h3>Journal : ce qu'il a am\xE9lior\xE9, et comment</h3>
    <div id="evoLog" style="font-size:13px;line-height:1.45;max-height:170px;overflow:auto">${zy()}</div>`,Up(),Hy(),Gy()}function zy(){return Mt.log.length?Mt.log.slice().reverse().map(n=>`<div style="margin-bottom:4px">\u{1F9EC} <b>G\xE9n. ${n.gen}</b> : il ${n.desc}.<br>&nbsp;&nbsp;&nbsp;<small>${n.reached?"\u{1F3C1} Il atteint le drapeau sans se cogner !":`distance ${Ot(n.from)} m \u2192 <b>${Ot(n.to)} m</b>${n.blocked?` \xB7 ${n.blocked} choc(s)`:""}`}</small></div>`).join(""):"<i>Rien pour l'instant. Appuie sur \xAB G\xE9n\xE9ration suivante \xBB.</i>"}function Gy(){if(!Mt.best.reached){V("#evoDone").innerHTML="";return}We.badges.includes("evolution")||(We.badges.push("evolution"),gt(),Wt("\u{1F3C5} Brevet d'\xE9volution obtenu ! Le mini-ordinateur IA est d\xE9bloqu\xE9 dans l'atelier.",7e3),et.cheer());let n=Pp(Mt.best.prog),e=Lp(Mt.best.prog),t=n===e;V("#evoDone").innerHTML=`<div class="fb ok" style="background:#dcf7e6;border-radius:12px;padding:8px 10px;margin-top:8px"><b>\u{1F389} Objectif atteint en ${Mt.gen} g\xE9n\xE9rations (${Mt.tries} essais) !</b><br>
    ${t?"Ce programme est d\xE9j\xE0 bien rang\xE9.":"Regarde : il y a des r\xE9p\xE9titions. Un programmeur les range dans une <b>boucle</b> pour obtenir le m\xEAme r\xE9sultat avec moins de lignes :"}
    ${t?"":`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0"><pre style="margin:0;background:#1f2540;color:#b5ffcf;border-radius:10px;padding:6px 8px;font:12px/1.4 Consolas,monospace">${n}</pre><pre style="margin:0;background:#1f2540;color:#b5ffcf;border-radius:10px;padding:6px 8px;font:12px/1.4 Consolas,monospace">${e}</pre></div><small>\xC0 gauche : ${n.trim().split(`
`).length} lignes \xB7 \xE0 droite : ${e.trim().split(`
`).length} lignes</small>`}
    <div class="row"><button class="btn go" id="evoCopy">\u{1F4CB} Envoyer au terminal</button></div></div>`,V("#evoCopy").onclick=()=>{ft.code=`# Programme trouv\xE9 par \xE9volution \u{1F9EC}
`+e,gt(),Wt("Programme copi\xE9 dans le terminal !"),et.closeEvo(),et.openTerminal()}}function Hy(){V("#evoX").onclick=()=>et.closeEvo(),V("#evoStep").onclick=()=>{Mi(),gc(1)},V("#evo10").onclick=()=>{Mi(),gc(10)},V("#evoRe").onclick=()=>{Wa(),Ms()},V("#evoAuto").onclick=()=>{ni?(Mi(),Ms()):xe.brain==="ai"&&(ni=setInterval(()=>{gc(1,!0),Mt.best.reached&&Mi()},140),Ms())},document.querySelectorAll("[data-lvl]").forEach(n=>n.onclick=()=>{Va=+n.dataset.lvl,Wa(),Ms()})}function gc(n){for(let e=0;e<n&&!Mt.best.reached;e++)Mt.step(Np());Ms()}function Mi(){ni&&(clearInterval(ni),ni=0)}function Fp(){Mt&&!V("#evo").classList.contains("hidden")&&(Mi(),Ms())}function Op(){Mt||Wa(),Ms(),V("#evo").classList.remove("hidden")}function Bp(){Mi(),V("#evo").classList.add("hidden")}var Th=n=>n*n*(3-2*n),yn=n=>Math.sin(Math.PI*Math.min(1,Math.max(0,n))),kp={dance:(n,e)=>{e.ry=n*Math.PI*4,e.y=Math.abs(Math.sin(n*Math.PI*6))*.28,e.rz=Math.sin(n*Math.PI*8)*.12,e.ant=Math.sin(n*50)*.4,e.sy=Math.sin(n*Math.PI*12)*.05,e.arm=Math.sin(n*40)*.9},wave:(n,e)=>{let t=yn(n*1.1);e.armR=(2.3+Math.sin(n*34)*.45)*t,e.hrz=.22*t,e.y=Math.abs(Math.sin(n*Math.PI*4))*.07,e.ant=Math.sin(n*30)*.5,e.rz=Math.sin(n*8)*.05},bounce:(n,e)=>{e.y=Math.abs(Math.sin(n*Math.PI*4))*.5,e.sy=Math.sin(n*Math.PI*8)*.08,e.ant=Math.sin(n*30)*.3,e.arm=Math.sin(n*30)*.8},cheer:(n,e)=>{e.y=Math.abs(Math.sin(n*Math.PI*5))*.35,e.arm=2.4*yn(n*1.2)+Math.sin(n*40)*.2,e.ant=Math.sin(n*40)*.5,e.ry=Math.sin(n*Math.PI*2)*.5},sway:(n,e)=>{e.rz=Math.sin(n*Math.PI*2)*.12,e.hrz=Math.sin(n*Math.PI*2+1)*.1,e.eye=.35,e.ant=Math.sin(n*6)*.2,e.sy=Math.sin(n*Math.PI*2)*.02},yawn:(n,e)=>{e.hrx=-.45*yn(n*1.3),e.sy=-.05*yn(n),e.eye=1-.85*yn(n*1.2),e.ant=-.5*yn(n)},trip:(n,e)=>{let t=n<.3?Th(n/.3):n<.7?1:1-Th((n-.7)/.3);e.rx=t*1.4,e.hrx=-t*.6,e.ant=-t*.7,e.y=-t*.05,e.arm=t*1.2},wobble:(n,e)=>{e.rz=Math.sin(n*Math.PI*7)*.25*(1-n*.5),e.ry=Math.sin(n*Math.PI*3)*.6,e.hrz=Math.sin(n*Math.PI*9)*.3,e.arm=Math.sin(n*25)*.8,e.ant=Math.sin(n*30)*.6},oops:(n,e)=>{let t=yn(n*1.2);e.y=.2*yn(n*3),e.hrx=.5*t,e.arm=1.6*t,e.sy=-.08*t,e.eye=1.3},salute:(n,e)=>{let t=yn(n*1.2);e.armR=2*t,e.hrx=-.12*t,e.sy=.04*t},nod:(n,e)=>{e.hrx=Math.sin(n*Math.PI*4)*.25,e.ant=Math.sin(n*20)*.3},grumble:(n,e)=>{e.rz=Math.sin(n*60)*.045,e.hrx=.28,e.sy=-.05,e.ant=-.4,e.arm=-.3,e.eye=.7},stomp:(n,e)=>{let t=Math.sin(n*Math.PI*6);e.y=Math.max(0,t)*.12,e.rz=t*.1,e.hrx=.2,e.arm=.5,e.eye=.7},shy:(n,e)=>{let t=yn(n*1.1);e.blush=t,e.hrz=Math.sin(n*Math.PI*3)*.2,e.ry=Math.sin(n*Math.PI*2)*.35,e.hrx=.25*t,e.armR=.9*t,e.armL=.9*t,e.ant=Math.sin(n*14)*.3,e.y=Math.abs(Math.sin(n*Math.PI*3))*.05},bow:(n,e)=>{let t=yn(n);e.rx=.55*t,e.hrx=.2*t,e.blush=.8*t,e.ant=-.3*t},inspect:(n,e)=>{e.hry=Math.sin(n*Math.PI*2)*.8,e.hrz=Math.sin(n*Math.PI*4)*.25,e.ant=Math.sin(n*20)*.5,e.rx=.12,e.eye=1.25},peek:(n,e)=>{let t=yn(n*1.1);e.rx=.45*t,e.hrx=-.2*t,e.y=.06*t,e.ant=Math.sin(n*25)*.5,e.eye=1.3,e.hry=Math.sin(n*Math.PI*2)*.35},lookaround:(n,e)=>{e.hry=Math.sin(n*Math.PI*2)*.9,e.ant=-.3,e.sy=-.03,e.hrx=.1},spin:(n,e)=>{e.ry=Th(n)*Math.PI*2,e.hrz=Math.sin(n*Math.PI*6)*.3,e.ant=Math.sin(n*30)*.5,e.arm=Math.sin(n*20)*.6},poke:(n,e)=>{let t=yn(n);e.rx=.35*t,e.armR=1.1*t,e.hrx=.15*t,e.eye=1.2}};var Vy={hearts:"\u{1F496}",stars:"\u2B50",anger:"\u{1F4A2}",zzz:"\u{1F4A4}",note:"\u{1F3B5}",sparkle:"\u2728",sweat:"\u{1F4A7}"},Ah={},_c=null,xc=[];function zp(n){_c=n}function Wy(n){if(Ah[n])return Ah[n];let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d");t.font="70px serif",t.textAlign="center",t.textBaseline="middle",t.fillText(Vy[n]||"\u2728",48,54);let i=new Yn(e);return i.colorSpace=Ft,Ah[n]=new js({map:i,transparent:!0,depthWrite:!1})}function Rh(n,e,t,i,s=4){if(_c)for(let r=0;r<s;r++){let a=new Vr(Wy(n).clone());a.position.set(e+(Math.random()-.5)*.5,t,i+(Math.random()-.5)*.5);let o=.28+Math.random()*.18;a.scale.set(o,o,1),_c.add(a);let c=n==="anger"?.2:.7+Math.random()*.5;xc.push({s:a,vx:(Math.random()-.5)*.6,vy:c,vz:(Math.random()-.5)*.6,life:0,max:1.3+Math.random()*.7,size:o})}}function Gp(n){for(let e=xc.length-1;e>=0;e--){let t=xc[e];t.life+=n,t.s.position.x+=t.vx*n,t.s.position.y+=t.vy*n,t.s.position.z+=t.vz*n;let i=t.life/t.max;t.s.material.opacity=i<.7?1:Math.max(0,1-(i-.7)/.3);let s=t.size*(1+Math.sin(Math.min(1,i*3)*Math.PI)*.2);t.s.scale.set(s,s,1),i>=1&&(_c.remove(t.s),t.s.material.dispose(),xc.splice(e,1))}}var Hp=n=>(xe.pers[n]-50)/50,qt=n=>Math.max(0,Hp(n)),Es=n=>Math.max(0,-Hp(n)),Fe=(n,e,t,i="happy",s=null)=>({p:n,d:e,say:t,mood:i,fx:s}),Xy={jovial:{pro:[[Fe("dance",2.2,"Youhou ! On danse !","happy","note")],[Fe("wave",1.8,"Coucou ! \u{1F44B}","happy","hearts")],[Fe("bounce",1.6,"Quelle belle journ\xE9e !","happy","sparkle"),Fe("wave",1.4,"Coucou toi !","happy","hearts")],[Fe("spin",1.6,"Wouiiii !","happy","stars")]],opp:[[Fe("sway",2.6,"Hmmm\u2026 tout est tranquille.","neutral")],[Fe("yawn",2.4,"Haaa\u2026 un petit somme ?","neutral","zzz")]]},maladroit:{pro:[[Fe("trip",1.8,"Oups ! Je n'ai rien vu venir\u2026","surprised","stars")],[Fe("wobble",2,"Wow\u2026 je tiens\u2026 presque !","surprised","sweat"),Fe("oops",1.4,"\xC7a va, \xE7a va !","happy")],[Fe("oops",1.5,"Oh non, j'ai fait une b\xEAtise !","surprised","sweat"),Fe("shy",1.6,"Hihi\u2026 pardon !","happy","hearts")]],opp:[[Fe("salute",1.8,"Mouvement parfait !","happy","sparkle")],[Fe("nod",1.6,"Tout est bien rang\xE9.","neutral")]]},bougon:{pro:[[Fe("grumble",1.8,"Grrr\u2026 pfff.","grumpy","anger"),Fe("shy",1.6,"\u2026bon, \xE7a va. Je t'aime bien quand m\xEAme.","happy","hearts")],[Fe("stomp",1.8,"Tout est trop bruyant ici !","grumpy","anger"),Fe("shy",1.6,"(Mais je suis content que tu sois l\xE0.)","happy","hearts")]],opp:[[Fe("bow",1.8,"Merci beaucoup, tu es gentil !","happy","hearts")],[Fe("shy",2,"Tu es mon meilleur ami !","happy","hearts")]]},curieux:{pro:[[Fe("inspect",2.4,"Oh ? C'est quoi, \xE7a ?","surprised","sparkle")],[Fe("peek",2,"Je veux tout voir de pr\xE8s !","surprised","stars")]],opp:[[Fe("lookaround",2.4,"Je regarde bien avant d'avancer\u2026","neutral")],[Fe("nod",1.6,"Prudence, prudence.","neutral")]]}},qy=[[Fe("spin",1.6,"Bip bop !","happy","sparkle")],[Fe("nod",1.4,"Tout va bien.","happy")]],$y={obstacle:{base:[[Fe("oops",1.2,"A\xEFe ! Un obstacle !","surprised")]],jovial:{pro:[[Fe("bounce",1.2,"Oh ! Un mur ! On en fait le tour !","happy","sparkle")]],opp:[[Fe("sway",1.4,"Hmm\u2026 calmement, calmement.","neutral")]]},maladroit:{pro:[[Fe("trip",1.5,"Boum ! Je n'ai pas vu le mur !","surprised","stars")]],opp:[[Fe("nod",1.3,"Obstacle rep\xE9r\xE9, je le contourne.","neutral")]]},bougon:{pro:[[Fe("stomp",1.5,"Pfff ! Qui a mis \xE7a l\xE0 ?!","grumpy","anger")]],opp:[[Fe("bow",1.3,"Pardon, mur, je ne voulais pas te d\xE9ranger.","happy")]]},curieux:{pro:[[Fe("poke",1.4,"Oh, c'est quoi ce truc ?","surprised","sparkle")]],opp:[[Fe("lookaround",1.5,"Je regarde comment passer.","neutral")]]}},error:{base:[[Fe("oops",1.4,"Oups, il y a une erreur dans mon programme.","surprised","sweat")]],jovial:{pro:[[Fe("wave",1.5,"Pas grave ! On r\xE9essaie !","happy","hearts")]],opp:[[Fe("yawn",1.6,"Hmm\u2026 on r\xE9essaiera plus tard.","neutral")]]},maladroit:{pro:[[Fe("wobble",1.6,"Encore une gaffe ! Hihi.","surprised","sweat")]],opp:[[Fe("nod",1.4,"Je corrige \xE7a tout de suite.","neutral")]]},bougon:{pro:[[Fe("grumble",1.6,"Grrr\u2026 encore une erreur !","grumpy","anger")]],opp:[[Fe("shy",1.6,"Ce n'est rien, on y arrivera ensemble.","happy","hearts")]]},curieux:{pro:[[Fe("inspect",1.8,"Int\xE9ressant\u2026 qu'est-ce qui a bloqu\xE9 ?","surprised","sparkle")]],opp:[[Fe("lookaround",1.6,"Relisons doucement.","neutral")]]}},success:{base:[[Fe("cheer",1.8,"Bravo ! On a r\xE9ussi !","happy","stars")]],jovial:{pro:[[Fe("dance",2.2,"On a r\xE9ussi ! On danse !","happy","note")]],opp:[[Fe("sway",1.8,"Voil\xE0. C'est bien.","happy","sparkle")]]},maladroit:{pro:[[Fe("cheer",1.4,"Ouiii ! Euh\u2026 o\xF9 est ma jambe ?","happy","stars"),Fe("trip",1.4,"A\xEFe ! Mais on a r\xE9ussi !","happy","sparkle")]],opp:[[Fe("salute",1.6,"Ex\xE9cution parfaite.","happy","sparkle")]]},bougon:{pro:[[Fe("grumble",1.2,"Pfff\u2026 pas mal, je suppose.","grumpy","anger"),Fe("shy",1.6,"\u2026en fait, je suis tr\xE8s content !","happy","hearts")]],opp:[[Fe("bow",1.6,"Merci mille fois !","happy","hearts")]]},curieux:{pro:[[Fe("peek",1.6,"\xC7a marche ! Je veux le refaire !","happy","stars")]],opp:[[Fe("nod",1.4,"R\xE9sultat v\xE9rifi\xE9.","happy")]]}}};function ws(){return qt("bougon")>.6?"neutral":qt("jovial")>.15||Es("bougon")>.3?"happy":"neutral"}function Vp(n){let e=n.reduce((i,s)=>i+s[0],0),t=Math.random()*e;for(let[i,s]of n)if(t-=i,t<=0)return s;return n[n.length-1][1]}var vc=n=>n[Math.floor(Math.random()*n.length)];function Ch(n){return n[n.length-1].mood==="grumpy"?n.concat([Fe("shy",1.5,"\u2026pardon, je suis un peu grognon.","happy","hearts")]):n}function Wp(){let n=[[.12,null]];for(let t of hr)n.push([qt(t),[t,"pro"]]),n.push([Es(t)*.7,[t,"opp"]]);let e=Vp(n);return Ch(vc(e?Xy[e[0]][e[1]]:qy))}function Xp(n){let e=$y[n],t=[[.15,null]];for(let r of hr)t.push([qt(r),[r,"pro"]]),t.push([Es(r)*.7,[r,"opp"]]);let i=Vp(t),s=vc(i?e[i[0]][i[1]]:e.base);return Ch(s)}function Ih(){let n=hr.map(e=>{let t=xe.pers[e];return Math.abs(t-50)<10?null:t>50?`${Gi[e].icon} ${Gi[e].label}`:`${Gi[e].oppIcon} ${Gi[e].opp}`}).filter(Boolean);return n.length?n.join(" \xB7 "):"\u{1F60A} \xC9quilibr\xE9"}var Fh=!1;try{Fh=!!localStorage.getItem("robolabo_v2")}catch{}cp();uh(xe,We,ur,Lt.kid);document.body.classList.toggle("kid",Lt.kid);var Ki;try{Ki=new ec({antialias:!0})}catch(n){throw document.body.insertAdjacentHTML("beforeend",`<div id="fail">\u{1F622} Ton appareil n'arrive pas \xE0 afficher la 3D.<br>Mets \xE0 jour ton navigateur ou ta carte graphique.</div>`),n}Ki.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ki.shadowMap.enabled=!0;Ki.shadowMap.type=cl;V("#stage").appendChild(Ki.domElement);var ii=new kr;ii.background=new Ye("#cdb8ff");ii.fog=new Br("#e4d6ff",45,120);var Yi=new nn(55,1,.1,200);function Yp(){Ki.setSize(innerWidth,innerHeight),Yi.aspect=innerWidth/innerHeight,Yi.updateProjectionMatrix()}addEventListener("resize",Yp);Yp();ii.add(new ra(16777215,16766704,1.1));var Zi=new ua(16777215,1.4);Zi.castShadow=!0;Zi.shadow.mapSize.set(2048,2048);Object.assign(Zi.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:60});Zi.shadow.bias=-5e-4;ii.add(Zi);ii.add(Zi.target);var cn=pp(ii);zp(ii);var{colliders:Oh,spots:Yy}=cn,H={x:0,z:0,yaw:Math.PI,y:0,speed:0,drove:!1,phase:0,battery:1,idle:0,mood:"happy",rig:null,gag:null,blink:0,nextBlink:2,say:null,stumble:12,bump:0,lastStepMsg:-99,emptyWarn:!1,perf:null,auto:null,blockT:0,reactCd:0},qp={happy:"#4cd9ff",neutral:"#4cd9ff",grumpy:"#ff9a5a",surprised:"#fff176",sad:"#7aa8ff"};function Ts(n){let e=H.rig;H.mood=n,e.mouth.smile.visible=n==="happy",e.mouth.frown.visible=n==="grumpy"||n==="sad",e.mouth.flat.visible=n==="neutral",e.mouth.open.visible=n==="surprised";let t={happy:[0,.02],neutral:[0,0],grumpy:[.45,-.02],surprised:[0,.05],sad:[-.35,0]}[n];e.brows[0].rotation.z=-t[0],e.brows[1].rotation.z=t[0],e.brows[0].position.y=e.brows[1].position.y=e.brows[0].userData.y+t[1],e.eyeScale=n==="grumpy"?.7:n==="surprised"?1.2:1,e.ledMat.color.set(qp[n]),e.ledMat.emissive.set(qp[n])}function Ya(){H.rig&&ii.remove(H.rig.root),H.rig=fp(xe),ii.add(H.rig.root),H.perf=ei(xe),Ts(ws())}Ya();var pr=V("#bubble");function ji(n,e=2.5){H.say={text:n,t:e},pr.textContent=n}function Si(n){H.gag||(H.gag={segs:n||Wp(),i:0,t:0},Zp())}function Zp(){let n=H.gag.segs[H.gag.i];Ts(n.mood),ji(n.say,n.d+.3),n.fx&&Rh(n.fx,H.x,H.rig.height*.9+H.y,H.z,n.fx==="hearts"||n.fx==="stars"?5:3)}function Zy(n,e){let t=H.gag;if(!t)return;let i=t.segs[t.i];t.t+=n,kp[i.p](Gn(t.t/i.d,0,1),e),t.t>=i.d&&(t.i++,t.t=0,t.i>=t.segs.length?(H.gag=null,Ts(ws())):Zp())}function Mc(n){Lt.kid&&n==="error"&&(n="obstacle"),!(Mn!=="play"&&!(Qi||Ei))&&(H.reactCd>0&&n==="obstacle"||(H.reactCd=3,H.gag=null,Si(Xp(n))))}var Mn="title",Qi=!1,Ei=!1,yc=.6,mr=Math.PI,Ji=0,qa=!1,Ph=0,Lh=null,$i={x:0,y:0},Dh=new O(0,3,7),Nh=new O(0,1,0),gr=new O,dn={},xr={x:0,y:0},Cn={x:0,y:0,a:!1,x2:!1,y2:!1},Jy=n=>n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"),Jp="ontouchstart"in window||navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches;Jp&&document.body.classList.add("touch");var Xa=()=>Mn==="builder"||Qi||Ei;var Bh=()=>!V("#mg").classList.contains("hidden"),Sc=()=>zi[xe.chassis].canStep;function kh(n,e){let t=H.x,i=H.z;H.x+=Math.sin(H.yaw)*n,H.z+=Math.cos(H.yaw)*n;let s=lc(H,Oh,Sc()),r=Math.hypot(H.x-t,H.z-i)*Math.sign(n);H.phase+=Math.abs(r)*3.2;for(let a of H.rig.parts.wheels)a.rotation.x+=r/H.rig.wheelR;return H.speed=ms(H.speed,r/Math.max(e,.001),.4),H.drove=!0,Math.abs(r)>5e-4&&(H.battery=Math.max(0,H.battery-e/(Math.max(5,H.perf.autonomy)*60/12))),s&&!Sc()&&performance.now()/1e3-H.lastStepMsg>7&&(H.lastStepMsg=performance.now()/1e3,ji("Les roues ne passent pas la marche ! Il me faudrait des chenilles ou des jambes\u2026",4)),Math.abs(r)}var Ky=()=>{if(!Sc())return 0;for(let n of Oh)if(n.step&&H.x>n.minX&&H.x<n.maxX&&H.z>n.minZ&&H.z<n.maxZ)return n.h;return 0},Kp=()=>H.battery>0?1:.25;function jy(n){let e=dn.z||dn.w||dn.arrowup,t=dn.s||dn.arrowdown,i=dn.q||dn.a||dn.arrowleft,s=dn.d||dn.arrowright,r=Gn((e?1:0)-(t?.6:0)-xr.y-Cn.y,-.6,1),a=Gn((i?1:0)-(s?1:0)-xr.x-Cn.x,-1,1);H.yaw+=a*n*2.4;let o=0;Math.abs(r)>.05&&(o=kh(r*H.perf.speed*Kp()*n,n)),H.battery<=0&&!H.emptyWarn&&(H.emptyWarn=!0,ji("Batterie vide ! Retourne sur la plateforme de l'atelier pour recharger.",4)),H.battery>.2&&(H.emptyWarn=!1);let c=Math.abs(r)*H.perf.speed*n;return c>.02&&o<c*.3&&r>.3?(H.blockT+=n,H.blockT>.4&&(H.blockT=0,H.bump=.4,Mc("obstacle"))):H.blockT=0,qt("maladroit")>.25&&Math.abs(r)>.3&&(H.stumble-=n,H.stumble<0&&(H.stumble=ms(50,12,qt("maladroit"))*(.7+Math.random()*.6),Si([{p:"trip",d:1.6,say:"Oups !",mood:"surprised",fx:"stars"},{p:"shy",d:1.2,say:"Hihi, \xE7a va !",mood:"happy",fx:"hearts"}]))),Math.abs(r)>.05||Math.abs(a)>.05}function Qy(){let n=qt("curieux"),e=qt("maladroit"),t=.35+qt("jovial")+Es("jovial")*.5,i=[[n,"explore"],[e,"betise"],[t,"gag"]],s=i.reduce((c,l)=>c+l[0],0),r=Math.random()*s,a="gag";for(let[c,l]of i)if(r-=c,r<=0){a=l;break}if(a==="gag"||!cn.props.length){Si();return}let o=cn.props.slice().sort((c,l)=>Math.hypot(c.x-H.x,c.z-H.z)-Math.hypot(l.x-H.x,l.z-H.z)).slice(0,3)[Math.floor(Math.random()*3)]||cn.props[0];H.auto={kind:a,prop:o,t:0},ji(a==="explore"?"Oh, qu'est-ce que c'est ?":"H\xE9, je vais ranger \xE7a\u2026 \u{1F607}",2)}function eb(n){let e=H.auto,t=e.prop;e.t+=n;let i=t.x-H.x,s=t.z-H.z,r=Math.hypot(i,s),a=Math.atan2(i,s),o=ah(H.yaw,a);if(H.yaw+=Gn(o,-n*2.4,n*2.4),r>1.12&&Math.abs(o)<.7&&kh(Math.min(H.perf.speed*.55*n,r-1),n),(r<=1.15||e.t>14)&&(H.auto=null,r<=1.3)){let c=i/(r||1),l=s/(r||1);e.kind==="explore"?(t.vx+=c*2.2,t.vz+=l*2.2,Si([{p:"poke",d:1.4,say:"Oh ! \xC7a bouge !",mood:"surprised",fx:"sparkle"},{p:"inspect",d:1.6,say:"Fascinant\u2026",mood:"surprised",fx:"stars"}])):(t.vx+=c*5,t.vz+=l*5,Si([{p:"trip",d:1.6,say:"Oups ! Je l'ai fait tomber\u2026",mood:"surprised",fx:"sweat"},{p:"shy",d:1.6,say:"Pardon ! Je vais le remettre.",mood:"happy",fx:"hearts"}]))}}var bn=null;et.playAction=n=>new Promise(e=>{if(bn){let i=bn.res;bn=null,i()}let t={a:n,res:e,t:0,remain:0,dir:1};n.t==="move"?(t.remain=n.n,t.dir=n.name==="reculer"?-1:1):n.t==="turn"?(t.remain=Math.PI/2,t.dir=n.dir):n.t==="wait"?t.t=n.s:n.t==="say"?(ji(n.text,2.4),t.t=2.4):n.t==="gag"&&(H.gag=null,Si()),bn=t});et.cancelAction=()=>{if(bn){let n=bn.res;bn=null,n()}};function tb(n){let e=bn,t=e.a,i=()=>{t.x!==void 0&&(H.x=t.x,H.z=t.z,H.yaw=t.yaw),t.blocked&&(H.bump=.45,H.reactCd=0,Mc("obstacle"));let s=e.res;bn=null,s()};if(t.t==="move"){let s=Math.min(e.remain,2.6*Kp()*n);kh(s*e.dir,n),e.remain-=s,e.remain<=.001&&i()}else if(t.t==="turn"){let s=Math.min(e.remain,3.2*n);H.yaw+=s*e.dir,e.remain-=s,e.remain<=.001&&i()}else t.t==="wait"||t.t==="say"?(e.t-=n,e.t<=0&&i()):t.t==="gag"&&H.gag||i()}Object.assign(et,{rebuildRobot:Ya,refreshMood:()=>Ts(ws()),cheer:()=>Mc("success"),tryGag:()=>{H.auto=null,Si()},say:ji,react:Mc,refreshStars:()=>{V("#stars").textContent=lp()},persChanged:n=>{H.gag||Ts(ws());let e=V("#persSum");e&&(e.textContent="Caract\xE8re actuel : "+Ih()),n&&!H.gag&&!bn&&Si()},worldSnapshot:()=>({x:H.x,z:H.z,yaw:H.yaw,colliders:Oh,canStep:Sc()}),resetPos:()=>{et.cancelAction(),H.x=2.6,H.z=-10,H.yaw=Math.PI,Ji=0},openTerminal:()=>Ec(),closeTerminal:()=>Gh(),openEvolution:()=>jp(),closeEvo:()=>Hh()});function Tc(n){Mn=n,V("#splash").classList.toggle("hidden",n!=="title"),V("#builder").classList.toggle("hidden",n!=="builder"),V("#hud").classList.toggle("hidden",n!=="play"),n!=="play"&&(V("#hint").classList.add("hidden"),V("#persPanel").classList.add("hidden")),n==="play"&&(V("#hudName").textContent=xe.name||"Robot",zh())}function zh(){et.refreshStars(),V("#badges").classList.toggle("hidden",Lt.kid),V("#badges").textContent=Object.keys(yi).filter(n=>We.badges.includes(n)).map(n=>yi[n].icon).join(" ")||"\u{1F3C5} \u2014",V("#badges").title="Tes brevets"}function _r(n){Qi&&Gh(),Ei&&Hh(),et.cancelAction(),Mn==="title"&&(H.x=0,H.z=0,H.yaw=Math.PI),H.gag=null,Ts(ws()),H.perf=ei(xe),vp(n,()=>{H.perf=ei(xe)}),Tc("builder")}function Uh(){ei(xe).ok&&(xe.name.trim()||(xe.name="Bolt"),H.gag=null,H.perf=ei(xe),Ts(ws()),gt(),Tc("play"),mr=H.yaw,Ji=0,Uh.once||(Uh.once=!0,Wt("Explore le labo ! La salle de programmation est au nord \u{1F9ED} (\u2753 pour l'aide)",6500)),ji(`Salut, je suis ${xe.name} !`,3))}function Ec(){Ei&&Hh(),Qi=!0,(H.z>-9||Math.hypot(H.x-0,H.z+17.9)<3.5)&&(et.resetPos(),Ec.told||(Ec.told=!0,Wt("Ton robot est replac\xE9 sur la piste d'essai \u{1F4CD} (le bouton \u{1F4CD} le replace quand tu veux).",5e3))),Tp()}function Gh(){Qi=!1,Ap()}function jp(){Qi&&Gh(),Ei=!0,Op()}function Hh(){Ei=!1,Bp(),zh()}function Vh(){if(Mn!=="play"||!Lh||Qi||Ei||Bh())return;let n=Lh.type;n==="terminal"?Ec():n==="evolve"?jp():n==="pad"?_r("outside"):n==="bench"&&_r("inside")}var Wh=()=>{Mn==="play"&&!H.gag&&!bn&&Si()};V("#btnStart").onclick=()=>{Ga(),Fh?(Tc("play"),mr=H.yaw,ji(`Re-salut, c'est ${xe.name} !`,3)):_r("outside")};V("#btnEdit").onclick=()=>{Ga(),_r("outside")};V("#btnReset").onclick=()=>{confirm("Effacer ta partie (robot, brevets, \xE9toiles, missions, programme) et recommencer \xE0 z\xE9ro ?")&&(up(),Fh=!1,cn.resetStars(),et.refreshStars(),Ya(),Wt("Nouvelle partie !"))};V("#btnOk").onclick=Uh;V("#btnRobot").onclick=()=>_r("outside");V("#btnHelp").onclick=()=>V("#help").classList.toggle("hidden");V("#helpClose").onclick=()=>V("#help").classList.add("hidden");V("#btnGag").onclick=Wh;V("#btnUse").onclick=Vh;function Xh(n,e){if(Lt.kid=n,document.body.classList.toggle("kid",n),Wi(!0),n){for(let t of["speaker","dist"])xe.modules.includes(t)||xe.modules.push(t);dr(xe,We,!0,null)}else uh(xe,We,ur,!1),ei(xe).ok||dr(xe,We,!1,null);Ya(),gt(),Qp(),e||Wt(n?"\u{1F9D2} Mode enfant : tout est en images, et les pi\xE8ces s'arrangent toutes seules !":"\u{1F9D1} Mode adulte : vrai Python et vraie \xE9lectricit\xE9. Les brevets d\xE9bloquent les pi\xE8ces.",5e3)}function Qp(){document.querySelectorAll(".modeSwitch").forEach(n=>{n.textContent=Lt.kid?"\u{1F9D1} Passer en mode adulte":"\u{1F9D2} Passer en mode enfant"}),zh(),Mn==="builder"&&yp(),Qi&&Sh(),Ei&&Fp()}et.toggleKid=()=>Xh(!Lt.kid);document.addEventListener("click",n=>{n.target.closest(".modeSwitch")&&Xh(!Lt.kid)});if(Lt.kid){for(let n of["speaker","dist"])xe.modules.includes(n)||xe.modules.push(n);dr(xe,We,!0,null),Ya()}function em(n){let e=V("#persPanel"),t=n!==void 0?n:e.classList.contains("hidden");e.classList.toggle("hidden",!t),t&&(V("#persName").textContent=xe.name||"Robot",V("#persBody").innerHTML=mh(),V("#persSum").textContent="Caract\xE8re actuel : "+Ih())}V("#btnPers").onclick=()=>em();V("#persClose").onclick=()=>em(!1);V("#kidPos").onclick=()=>et.resetPos();bp();Rp();addEventListener("keydown",n=>{if(Jy(n.target))return;let e=n.key.toLowerCase();dn[e]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(e)&&n.preventDefault(),!Bh()&&(e===" "&&Wh(),e==="e"&&Vh(),e==="f11"&&window.roboApp&&(n.preventDefault(),window.roboApp.fullscreen()))});addEventListener("keyup",n=>{dn[n.key.toLowerCase()]=!1});addEventListener("blur",()=>{for(let n in dn)dn[n]=!1});var $a=Ki.domElement;$a.addEventListener("pointerdown",n=>{qa=!0,Ph=n.clientX,$a.setPointerCapture(n.pointerId)});$a.addEventListener("pointermove",n=>{if(!qa)return;let e=n.clientX-Ph;Ph=n.clientX,Mn==="play"?Ji=Gn(Ji-e*.008,-Math.PI,Math.PI):yc-=e*.01});var tm=()=>{qa=!1};$a.addEventListener("pointerup",tm);$a.addEventListener("pointercancel",tm);var vr=V("#joy"),nm=V("#knob"),wc=null;function im(n){let e=vr.getBoundingClientRect(),t=(n.clientX-(e.left+e.width/2))/(e.width/2),i=(n.clientY-(e.top+e.height/2))/(e.height/2),s=Math.hypot(t,i);s>1&&(t/=s,i/=s),xr.x=Math.abs(t)<.15?0:t,xr.y=Math.abs(i)<.15?0:i,nm.style.transform=`translate(calc(-50% + ${t*38}px), calc(-50% + ${i*38}px))`}vr.addEventListener("pointerdown",n=>{wc=n.pointerId,vr.setPointerCapture(n.pointerId),im(n)});vr.addEventListener("pointermove",n=>{n.pointerId===wc&&im(n)});var sm=n=>{n.pointerId===wc&&(wc=null,xr.x=xr.y=0,nm.style.transform="translate(-50%,-50%)")};vr.addEventListener("pointerup",sm);vr.addEventListener("pointercancel",sm);function nb(){Cn.x=Cn.y=0;let e=(navigator.getGamepads?Array.from(navigator.getGamepads()||[]):[]).find(r=>r&&r.connected);if(!e)return;let t=r=>Math.abs(r)<.2?0:r;Cn.x=t(e.axes[0]||0),Cn.y=t(e.axes[1]||0);let i=t(e.axes[2]||0);i&&Mn==="play"&&(Ji=Gn(Ji-i*.05,-Math.PI,Math.PI));let s=r=>!!(e.buttons[r]&&e.buttons[r].pressed);s(0)&&!Cn.a&&Vh(),Cn.a=s(0),(s(1)||s(2))&&!Cn.x2&&Wh(),Cn.x2=s(1)||s(2),s(3)&&!Cn.y2&&Mn==="play"&&!Xa()&&_r("outside"),Cn.y2=s(3)}var $p=new ha;function ib(n,e){let t={y:0,rx:0,ry:0,rz:0,hrx:0,hry:0,hrz:0,ant:0,sy:0,arm:0,armL:0,armR:0,eye:1,blush:0};if(H.drove=!1,nb(),H.reactCd=Math.max(0,H.reactCd-n),Mn==="play"){let o=!1;if(bn?tb(n):!H.gag&&!Bh()&&!Ei&&(o=jy(n),o&&(H.auto=null),H.auto&&eb(n)),Math.hypot(H.x,H.z)<1.8&&(H.battery=Math.min(1,H.battery+n*.25)),!H.drove&&!H.gag&&!bn&&!H.auto&&!Xa()){H.idle+=n;let d=Gn(Math.max(qt("curieux"),qt("maladroit"),qt("jovial")),0,1);H.idle>ms(26,8,d)&&(H.idle=-Math.random()*4,Qy())}else H.drove&&(H.idle=0);let c=null,l=1e9;for(let d of Yy){let h=Math.hypot(H.x-d.x,H.z-d.z);h<d.r&&h<l&&(c=d,l=h)}Lh=c;let u=V("#hint");if(c&&!Xa()){let d=Lt.kid&&c.kid?c.kid:typeof c.text=="function"?c.text():c.text;u.classList.remove("hidden"),u.innerHTML=`<b>${c.title}</b>${d}${c.hint?`<br><small>${Jp?"Appuie sur le bouton":"Appuie sur E"} : ${c.hint}</small>`:""}`}else u.classList.add("hidden");let f=V("#btnUse");c&&c.hint&&!Xa()?(f.classList.remove("hidden"),f.textContent=c.hint):f.classList.add("hidden"),V("#battFill").style.width=H.battery*100+"%",V("#battFill").style.background=H.battery>.3?"var(--ok)":H.battery>.1?"var(--sun)":"var(--bad)",cn.updateStars(n,e,H,d=>{We.collected.push(d.id),gt(),et.refreshStars(),Rh("stars",H.x,1.2+H.y,H.z,8),Wt(`\u2B50 \xC9toile trouv\xE9e ! (${We.collected.length}/${cn.stars.length} dans le labo)`,3500)}),cn.updateProps(n,H)}Gp(n),H.drove||(H.speed*=.8),H.y=ms(H.y,Ky(),Math.min(1,n*12));let i=Gn(Math.abs(H.speed)/3,0,1);if(H.rig.parts.legs.forEach((o,c)=>{o.rotation.x=Math.sin(H.phase+(c?Math.PI:0))*.6*i}),xe.chassis==="legs"&&(t.y+=Math.abs(Math.sin(H.phase))*.05*i),t.sy+=Math.sin(e*2)*.012,!H.gag){let o=qt("jovial"),c=Es("jovial"),l=qt("bougon"),u=qt("curieux"),f=Es("curieux"),d=qt("maladroit");t.y+=Math.abs(Math.sin(e*3))*.035*o,t.arm+=Math.sin(e*2)*.12*o,t.sy+=Math.sin(e*1.2)*.02*c,t.hrx+=.14*l,t.arm-=.15*l,t.hrz+=Math.sin(e*.7)*.15*u,t.hry+=Math.sin(e*.45)*.35*u,t.hry+=Math.sin(e*.3)*.08*f,t.rz+=Math.sin(e*1.3)*.035*d}H.bump>0&&(H.bump-=n,t.rz+=Math.sin(e*60)*.2*H.bump,t.rx-=.2*H.bump),Zy(n,t);let s=H.rig;s.root.position.set(H.x,0,H.z),s.root.rotation.y=H.yaw,s.model.position.y=H.y+t.y,s.model.rotation.set(t.rx,t.ry,t.rz),s.model.scale.set(1-t.sy*.5,1+t.sy,1-t.sy*.5),s.head.rotation.set(t.hrx,t.hry,t.hrz),s.ant.rotation.z=t.ant+Math.sin(e*3)*.08,s.parts.arms.forEach((o,c)=>{o.rotation.z=o.userData.base+(t.arm+(c?t.armR:t.armL))*(c?1:-1)}),s.blushMat.opacity=Gn(.5+t.blush*.5,0,1),H.nextBlink-=n;let r=1;H.nextBlink<0&&(H.blink=.14,H.nextBlink=2+Math.random()*3),H.blink>0&&(H.blink-=n,r=.1),s.eyes.forEach(o=>{o.scale.y=s.eyeScale*r*Gn(t.eye,.05,1.4)});let a=Math.sin(e*.9)*.025*qt("curieux");s.pupils.forEach(o=>{o.position.x=a});for(let o of cn.spinners)o.o.rotation[o.axis]+=n*o.s;cn.padRing.position.y=.12+Math.sin(e*2)*.03,cn.termGlow.scale.setScalar(1+Math.sin(e*3)*.04),cn.benchGlow.scale.setScalar(1+Math.sin(e*3+1)*.04),cn.flag.rotation.y=Math.sin(e*3)*.2,cn.evoOrb.scale.setScalar(1+Math.sin(e*3)*.08),H.say&&(H.say.t-=n,H.say.t<=0?(H.say=null,pr.classList.add("hidden")):(gr.set(H.x,s.height+H.y,H.z).project(Yi),gr.z<1?(pr.classList.remove("hidden"),pr.style.left=(gr.x+1)/2*innerWidth+"px",pr.style.top=(1-gr.y)/2*innerHeight+"px"):pr.classList.add("hidden")))}function sb(n){let e=innerWidth,t=innerHeight,i=e>t*1.05&&e>760,s=0,r=0;Mn==="title"?i?s=-.17*e:r=-.2*t:Xa()&&(i?s=.19*e:r=.24*t),$i.x=ms($i.x,s,Math.min(1,n*4)),$i.y=ms($i.y,r,Math.min(1,n*4)),Math.abs($i.x)<.5&&Math.abs($i.y)<.5?Yi.clearViewOffset():Yi.setViewOffset(e,t,$i.x,$i.y,e,t);let a,o,c,l,u,f;if(Mn==="play")qa||(Ji*=1-Math.min(1,n*.8)),mr+=ah(mr,H.yaw+Ji)*Math.min(1,n*3),a=H.x-Math.sin(mr)*5.4,o=H.y+3.5,c=H.z-Math.cos(mr)*5.4,l=H.x,u=H.y+.9,f=H.z;else{qa||(yc+=n*.3);let h=5.2;a=H.x+Math.sin(yc)*h,o=2.4,c=H.z+Math.cos(yc)*h,l=H.x,u=1,f=H.z}let d=Math.min(1,n*6);Dh.lerp(gr.set(a,o,c),d),Nh.lerp(gr.set(l,u,f),d),Yi.position.copy(Dh),Yi.lookAt(Nh),Zi.position.set(H.x+10,22,H.z+8),Zi.target.position.set(H.x,0,H.z)}function rm(){requestAnimationFrame(rm);let n=Math.min($p.getDelta(),.05);ib(n,$p.elapsedTime),sb(n),Ki.render(ii,Yi)}Dh.set(0,3,7);Nh.set(0,1,0);Tc("title");Qp();rm();var bc=null;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),bc=n,V("#btnInstall").classList.remove("hidden")});V("#btnInstall").onclick=async()=>{bc&&(bc.prompt(),bc=null,V("#btnInstall").classList.add("hidden"))};"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&navigator.serviceWorker.register("sw.js").catch(()=>{});window.__robo={cfg:xe,progress:We,R:H,store:ft,settings:Lt,W:cn,setKid:Xh};})();
