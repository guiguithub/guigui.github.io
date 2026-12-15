(()=>{var _f=0,sh=1,vf=2;var ka=1,Zl=2,_r=3,Qi=0,ln=1,yn=2,Ri=0,vr=1,za=2,rh=3,ah=4,yf=5;var ws=100,bf=101,Mf=102,Sf=103,Ef=104,Tf=200,wf=201,Af=202,Rf=203,oh=204,lh=205,Cf=206,Pf=207,If=208,Lf=209,Df=210,Nf=211,Uf=212,Ff=213,Of=214,hl=0,dl=1,fl=2,sr=3,pl=4,ml=5,gl=6,xl=7,Yl=0,Bf=1,kf=2,ui=0,Ha=1,Ga=2,Va=3,Wa=4,Xa=5,qa=6,$a=7;var ch=300,As=301,yr=302,Jl=303,Kl=304,Ms=1e3,ni=1001,_l=1002,nn=1003,zf=1004;var Za=1005;var _n=1006,jl=1007;var Ci=1008;var bn=1009,uh=1010,hh=1011,br=1012,Ql=1013,Zn=1014,Bn=1015,Kt=1016,ec=1017,tc=1018,Rs=1020,dh=35902,fh=35899,ph=1021,mh=1022,Yn=1023,Ti=1026,Pi=1027,nc=1028,ic=1029,es=1030,sc=1031;var rc=1033,Ya=33776,Ja=33777,Ka=33778,ja=33779,ac=35840,oc=35841,lc=35842,cc=35843,uc=36196,hc=37492,dc=37496,fc=37488,pc=37489,Qa=37490,mc=37491,gc=37808,xc=37809,_c=37810,vc=37811,yc=37812,bc=37813,Mc=37814,Sc=37815,Ec=37816,Tc=37817,wc=37818,Ac=37819,Rc=37820,Cc=37821,Pc=36492,Ic=36494,Lc=36495,Dc=36283,Nc=36284,eo=36285,Uc=36286;var na=2300,vl=2301,cl=2302,qu=2303,$u=2400,Zu=2401,Yu=2402;var Hf=3200;var to=0,Gf=1,Ii="",bt="srgb",ia="srgb-linear",sa="linear",vt="srgb";var ul=7680;var Vf=519,Wf=512,Xf=513,qf=514,gh=515,$f=516,Zf=517,xh=518,_h=519,vh=35044;var yh="300 es",Fn=2e3,rr=2001;function Ym(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Jm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yf(){let n=ra("canvas");return n.style.display="block",n}var Od={},ar=null;function aa(...n){let e="THREE."+n.shift();ar?ar("log",e,...n):console.log(e,...n)}function Jf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=Jf(n);let e="THREE."+n.shift();if(ar)ar("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=Jf(n);let e="THREE."+n.shift();if(ar)ar("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function bs(...n){let e=n.join(" ");e in Od||(Od[e]=!0,Ye(...n))}function Kf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var jf={[hl]:hl,[fl]:gl,[pl]:pl,[sr]:ml,[dl]:dl,[gl]:fl,[xl]:xl,[ml]:sr},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yu=Math.PI/180,yl=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Km(n,e){return(n%e+e)%e}function bu(n,e,t){return(1-t)*n+t*e}function Qf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ep(n,e){if(e.constructor===Float32Array)return n;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function tp(n,e){if(e.constructor===Float32Array)return n;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var wh=class wh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wh.prototype.isVector2=!0;var pe=wh,ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],M=r[a+3];if(h!==M||l!==f||c!==d||u!==m){let g=l*f+c*d+u*m+h*M;g<0&&(f=-f,d=-d,m=-m,M=-M,g=-g);let x=1-o;if(g<.9995){let y=Math.acos(g),A=Math.sin(y);x=Math.sin(x*y)/A,o=Math.sin(o*y)/A,l=l*x+f*o,c=c*x+d*o,u=u*x+m*o,h=h*x+M*o}else{l=l*x+f*o,c=c*x+d*o,u=u*x+m*o,h=h*x+M*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-o*d,e[t+2]=c*m+u*d+o*f-l*h,e[t+3]=u*m-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mu.copy(this).projectOnVector(e),this.sub(Mu)}reflect(e){return this.sub(Mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var z=Ah,Mu=new z,Bd=new ri,Rh=class Rh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],M=s[0],g=s[3],x=s[6],y=s[1],A=s[4],E=s[7],D=s[2],R=s[5],v=s[8];return r[0]=a*M+o*y+l*D,r[3]=a*g+o*A+l*R,r[6]=a*x+o*E+l*v,r[1]=c*M+u*y+h*D,r[4]=c*g+u*A+h*R,r[7]=c*x+u*E+h*v,r[2]=f*M+d*y+m*D,r[5]=f*g+d*A+m*R,r[8]=f*x+d*E+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=h*M,e[1]=(s*c-u*i)*M,e[2]=(o*i-s*a)*M,e[3]=f*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Su.makeScale(e,t)),this}rotate(e){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var je=Rh,Su=new je,kd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jm(){let n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:kd,fromXYZ:zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:kd,fromXYZ:zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),n}var ht=jm();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=ra("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qm=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Eu(s[a].image)):r.push(Eu(s[a]))}else r=Eu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Eu(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var e0=0,Tu=new z,vn=class n extends si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,r=_n,a=Ci,o=Yn,l=bn,c=n.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ts(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case _l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case _l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=ch;vn.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],M=l[2],g=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,E=(d+1)/2,D=(x+1)/2,R=(u+f)/4,v=(h+M)/4,w=(m+g)/4;return A>E&&A>D?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=R/i,r=v/i):E>D?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=w/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=v/r,s=w/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-M)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var Ut=Ch,Ml=class extends si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends Ml{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $l=class $l{constructor(e,t,i,s,r,a,o,l,c,u,h,f,d,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,d,m,M,g)}set(e,t,i,s,r,a,o,l,c,u,h,f,d,m,M,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=d,x[7]=m,x[11]=M,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $l().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,m=o*u,M=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,M=c*h;t[0]=f+M*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,M=c*h;t[0]=f-M*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,m=o*u,M=o*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,m=o*l,M=o*c;t[0]=l*u,t[4]=M-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-M*h}else if(e.order==="XZY"){let f=a*l,d=a*c,m=o*l,M=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,i){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Gi.crossVectors(i,wn),Gi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Gi.crossVectors(i,wn)),Gi.normalize(),Oo.crossVectors(wn,Gi),s[0]=Gi.x,s[4]=Oo.x,s[8]=wn.x,s[1]=Gi.y,s[5]=Oo.y,s[9]=wn.y,s[2]=Gi.z,s[6]=Oo.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],M=i[6],g=i[10],x=i[14],y=i[3],A=i[7],E=i[11],D=i[15],R=s[0],v=s[4],w=s[8],O=s[12],I=s[1],B=s[5],F=s[9],k=s[13],N=s[2],X=s[6],j=s[10],J=s[14],fe=s[3],te=s[7],le=s[11],de=s[15];return r[0]=a*R+o*I+l*N+c*fe,r[4]=a*v+o*B+l*X+c*te,r[8]=a*w+o*F+l*j+c*le,r[12]=a*O+o*k+l*J+c*de,r[1]=u*R+h*I+f*N+d*fe,r[5]=u*v+h*B+f*X+d*te,r[9]=u*w+h*F+f*j+d*le,r[13]=u*O+h*k+f*J+d*de,r[2]=m*R+M*I+g*N+x*fe,r[6]=m*v+M*B+g*X+x*te,r[10]=m*w+M*F+g*j+x*le,r[14]=m*O+M*k+g*J+x*de,r[3]=y*R+A*I+E*N+D*fe,r[7]=y*v+A*B+E*X+D*te,r[11]=y*w+A*F+E*j+D*le,r[15]=y*O+A*k+E*J+D*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],M=e[7],g=e[11],x=e[15],y=l*d-c*f,A=o*d-c*h,E=o*f-l*h,D=a*d-c*u,R=a*f-l*u,v=a*h-o*u;return t*(M*y-g*A+x*E)-i*(m*y-g*D+x*R)+s*(m*A-M*D+x*v)-r*(m*E-M*R+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],M=e[13],g=e[14],x=e[15],y=t*o-i*a,A=t*l-s*a,E=t*c-r*a,D=i*l-s*o,R=i*c-r*o,v=s*c-r*l,w=u*M-h*m,O=u*g-f*m,I=u*x-d*m,B=h*g-f*M,F=h*x-d*M,k=f*x-d*g,N=y*k-A*F+E*B+D*I-R*O+v*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return e[0]=(o*k-l*F+c*B)*X,e[1]=(s*F-i*k-r*B)*X,e[2]=(M*v-g*R+x*D)*X,e[3]=(f*R-h*v-d*D)*X,e[4]=(l*I-a*k-c*O)*X,e[5]=(t*k-s*I+r*O)*X,e[6]=(g*E-m*v-x*A)*X,e[7]=(u*v-f*E+d*A)*X,e[8]=(a*F-o*I+c*w)*X,e[9]=(i*I-t*F-r*w)*X,e[10]=(m*R-M*E+x*y)*X,e[11]=(h*E-u*R-d*y)*X,e[12]=(o*O-a*B-l*w)*X,e[13]=(t*B-i*O+s*w)*X,e[14]=(M*A-m*D-g*y)*X,e[15]=(u*D-h*A+f*y)*X,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,m=r*h,M=a*u,g=a*h,x=o*h,y=l*c,A=l*u,E=l*h,D=i.x,R=i.y,v=i.z;return s[0]=(1-(M+x))*D,s[1]=(d+E)*D,s[2]=(m-A)*D,s[3]=0,s[4]=(d-E)*R,s[5]=(1-(f+x))*R,s[6]=(g+y)*R,s[7]=0,s[8]=(m+A)*v,s[9]=(g-y)*v,s[10]=(1-(f+M))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,u=1/o,h=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,t.setFromRotationMatrix(Wn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Fn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===Fn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===rr)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Fn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===Fn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===rr)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};$l.prototype.isMatrix4=!0;var Tt=$l,zs=new z,Wn=new Tt,t0=new z(0,0,0),n0=new z(1,1,1),Gi=new z,Oo=new z,wn=new z,Hd=new Tt,Gd=new ri,ai=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,Vd=new z,Hs=new ri,_i=new Tt,Bo=new z,Wr=new z,s0=new z,r0=new ri,Wd=new z(1,0,0),Xd=new z(0,1,0),qd=new z(0,0,1),$d={type:"added"},a0={type:"removed"},Gs={type:"childadded",child:null},wu={type:"childremoved",child:null},Yt=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new ai,i=new ri,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new je}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(qd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Wr,Bo,this.up):_i.lookAt(Bo,Wr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(_i),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($d),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a0),wu.child=e,this.dispatchEvent(wu),wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($d),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new z(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},o0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,i),x=this._getHandJoint(c,M);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Au(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Km(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Au(a,r,e+1/3),this.g=Au(a,r,e),this.b=Au(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ht.workingToColorSpace(fn.copy(this),e),Math.round(dt(fn.r*255,0,255))*65536+Math.round(dt(fn.g*255,0,255))*256+Math.round(dt(fn.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=bt){ht.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(ko);let i=bu(Vi.h,ko.h,t),s=bu(Vi.s,ko.s,t),r=bu(Vi.l,ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Ve;Ve.NAMES=np;var ca=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ss=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new z,vi=new z,Ru=new z,yi=new z,Vs=new z,Ws=new z,Zd=new z,Cu=new z,Pu=new z,Iu=new z,Lu=new Ut,Du=new Ut,Nu=new Ut,Si=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xn.subVectors(s,t),vi.subVectors(i,t),Ru.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(vi),l=Xn.dot(Ru),c=vi.dot(vi),u=vi.dot(Ru),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Lu.setScalar(0),Du.setScalar(0),Nu.setScalar(0),Lu.fromBufferAttribute(e,t),Du.fromBufferAttribute(e,i),Nu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lu,r.x),a.addScaledVector(Du,r.y),a.addScaledVector(Nu,r.z),a}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),vi.subVectors(e,t),Xn.cross(vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Xn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Ws.subVectors(r,i),Cu.subVectors(e,i);let l=Vs.dot(Cu),c=Ws.dot(Cu);if(l<=0&&c<=0)return t.copy(i);Pu.subVectors(e,s);let u=Vs.dot(Pu),h=Ws.dot(Pu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Vs,a);Iu.subVectors(e,r);let d=Vs.dot(Iu),m=Ws.dot(Iu);if(m>=0&&d<=m)return t.copy(r);let M=d*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ws,o);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Zd.subVectors(r,s),o=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Zd,o);let x=1/(g+M+f);return a=M*x,o=f*x,t.copy(i).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),Ho.subVectors(this.max,Xr),Xs.subVectors(e.a,Xr),qs.subVectors(e.b,Xr),$s.subVectors(e.c,Xr),Wi.subVectors(qs,Xs),Xi.subVectors($s,qs),xs.subVectors(Xs,$s);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-xs.z,xs.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,xs.z,0,-xs.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-xs.y,xs.x,0];return!Uu(t,Xs,qs,$s,Ho)||(t=[1,0,0,0,1,0,0,0,1],!Uu(t,Xs,qs,$s,Ho))?!1:(Go.crossVectors(Wi,Xi),t=[Go.x,Go.y,Go.z],Uu(t,Xs,qs,$s,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new z,new z,new z,new z,new z,new z,new z,new z],qn=new z,zo=new oi,Xs=new z,qs=new z,$s=new z,Wi=new z,Xi=new z,xs=new z,Xr=new z,Ho=new z,Go=new z,_s=new z;function Uu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){_s.fromArray(n,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),u=i.dot(_s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Wt=new z,Vo=new pe,l0=0,On=class extends si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vh,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ep(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tp(e,this.array)}};var ua=class extends On{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ha=class extends On{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends On{constructor(e,t,i){super(new Float32Array(e),t,i)}},c0=new oi,qr=new z,Fu=new z,$i=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):c0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Fu)),this.expandByPoint(qr.copy(e.center).sub(Fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},u0=0,Un=new Tt,Ou=new Yt,Zs=new z,An=new oi,$r=new oi,tn=new z,Jt=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ym(e)?ha:ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Ou.lookAt(e),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(An.min,$r.min),An.expandByPoint(tn),tn.addVectors(An.max,$r.max),An.expandByPoint(tn)):(An.expandByPoint($r.min),An.expandByPoint($r.max))}An.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)tn.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),tn.add(Zs)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new On(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new z,l[O]=new z;let u=new z,h=new z,f=new z,d=new pe,m=new pe,M=new pe,g=new z,x=new z;function y(O,I,B){c[O]=c[I]=c[B]=1,u.fromBufferAttribute(i,O),h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,B),d.fromBufferAttribute(r,O),m.fromBufferAttribute(r,I),M.fromBufferAttribute(r,B),h.sub(u),f.sub(u),m.sub(d),M.sub(d);let F=1/(m.x*M.y-M.x*m.y);isFinite(F)&&(g.copy(h).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(F),x.copy(f).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(F),o[O].add(g),o[I].add(g),o[B].add(g),l[O].add(x),l[I].add(x),l[B].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let O=0,I=A.length;O<I;++O){let B=A[O],F=B.start,k=B.count;for(let N=F,X=F+k;N<X;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let E=new z,D=new z,R=new z,v=new z;function w(O){R.fromBufferAttribute(s,O),v.copy(R);let I=o[O];E.copy(I),E.sub(R.multiplyScalar(R.dot(I))).normalize(),D.crossVectors(v,I);let F=D.dot(l[O])<0?-1:1;a.setXYZW(O,E.x,E.y,E.z,F)}for(let O=0,I=i.count;O<I;++O)c[O]&&w(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new On(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let x=0;x<u;x++)f[m++]=c[d++]}return new On(f,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},El=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vh,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Yd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var xn=new z,da=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new On(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ep(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tp(e,this.data.array)}},Bu=new z,h0=new z,d0=new je,$n=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Bu.subVectors(i,t).cross(h0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||d0.getNormalMatrix(e),s=this.coplanarPoint(Bu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},f0=0,li=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=vr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $n().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ys,Zr=new z,Js=new z,Ks=new z,js=new pe,Yr=new pe,ip=new Tt,Wo=new z,Jr=new z,Xo=new z,Jd=new pe,ku=new pe,Kd=new pe,wi=class extends Yt{constructor(e=new ci){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new Jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new El(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new da(i,3,0,!1)),Ys.setAttribute("uv",new da(i,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;qo(Wo.set(-.5,-.5,0),Ks,a,Js,s,r),qo(Jr.set(.5,-.5,0),Ks,a,Js,s,r),qo(Xo.set(.5,.5,0),Ks,a,Js,s,r),Jd.set(0,0),ku.set(1,0),Kd.set(1,1);let o=e.ray.intersectTriangle(Wo,Jr,Xo,!1,Zr);if(o===null&&(qo(Jr.set(-.5,.5,0),Ks,a,Js,s,r),ku.set(0,1),o=e.ray.intersectTriangle(Wo,Xo,Jr,!1,Zr),o===null))return;let l=e.ray.origin.distanceTo(Zr);l<e.near||l>e.far||t.push({distance:l,point:Zr.clone(),uv:Si.getInterpolation(Zr,Wo,Jr,Xo,Jd,ku,Kd,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function qo(n,e,t,i,s,r){js.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Yr.x=r*js.x-s*js.y,Yr.y=s*js.x+r*js.y):Yr.copy(js),n.copy(e),n.x+=Yr.x,n.y+=Yr.y,n.applyMatrix4(ip)}var Mi=new z,zu=new z,$o=new z,Zo=new z,Tl=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){zu.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Zo.copy(this.origin).sub(zu);let r=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=Zo.dot(this.direction),l=-Zo.dot($o),c=Zo.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let M=1/u;h*=M,f*=M,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zu).addScaledVector($o,f),d}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,M=t.y-a.y,g=t.z-a.z,x=i.x-a.x,y=i.y-a.y,A=i.z-a.z,E=Math.abs(l),D=Math.abs(c),R=Math.abs(u),v,w,O,I,B,F,k,N,X,j,J,fe;if(E>=D&&E>=R?(O=l,F=h,X=m,fe=x,l>=0?(v=c,w=u,I=f,B=d,k=M,N=g,j=y,J=A):(v=u,w=c,I=d,B=f,k=g,N=M,j=A,J=y)):D>=R?(O=c,F=f,X=M,fe=y,c>=0?(v=u,w=l,I=d,B=h,k=g,N=m,j=A,J=x):(v=l,w=u,I=h,B=d,k=m,N=g,j=x,J=A)):(O=u,F=d,X=g,fe=A,u>=0?(v=l,w=c,I=h,B=f,k=m,N=M,j=x,J=y):(v=c,w=l,I=f,B=h,k=M,N=m,j=y,J=x)),O===0)return null;let te=v/O,le=w/O,de=1/O,De=I-te*F,ze=B-le*F,ae=k-te*X,Re=N-le*X,Pe=j-te*fe,Ge=J-le*fe,Te=Pe*Re-Ge*ae,se=De*Ge-ze*Pe,We=ae*ze-Re*De;if(s){if(Te<0||se<0||We<0)return null}else if((Te<0||se<0||We<0)&&(Te>0||se>0||We>0))return null;let Xe=Te+se+We;if(Xe===0)return null;let it=de*(Te*F+se*X+We*fe);return(Xe>0?it<0:it>0)?null:this.at(it/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jd=new Tt,vs=new Tl,Yo=new $i,Qd=new z,Jo=new z,Ko=new z,jo=new z,Hu=new z,Qo=new z,ef=new z,el=new z,Q=class extends Yt{constructor(e=new Jt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Hu.fromBufferAttribute(h,e),a?Qo.addScaledVector(Hu,u):Qo.addScaledVector(Hu.sub(t),u))}t.add(Qo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Yo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Yo,Qd)===null||vs.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&(jd.copy(r).invert(),vs.copy(e.ray).applyMatrix4(jd),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=f.length;m<M;m++){let g=f[m],x=a[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let E=y,D=A;E<D;E+=3){let R=o.getX(E),v=o.getX(E+1),w=o.getX(E+2);s=tl(this,x,e,i,c,u,h,R,v,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=m,x=M;g<x;g+=3){let y=o.getX(g),A=o.getX(g+1),E=o.getX(g+2);s=tl(this,a,e,i,c,u,h,y,A,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=f.length;m<M;m++){let g=f[m],x=a[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let E=y,D=A;E<D;E+=3){let R=E,v=E+1,w=E+2;s=tl(this,x,e,i,c,u,h,R,v,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=m,x=M;g<x;g+=3){let y=g,A=g+1,E=g+2;s=tl(this,a,e,i,c,u,h,y,A,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function p0(n,e,t,i,s,r,a,o){let l;if(e.side===ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Qi,o),l===null)return null;el.copy(o),el.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:n}}function tl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Jo),n.getVertexPosition(l,Ko),n.getVertexPosition(c,jo);let u=p0(n,e,t,i,Jo,Ko,jo,ef);if(u){let h=new z;Si.getBarycoord(ef,Jo,Ko,jo,h),s&&(u.uv=Si.getInterpolatedAttribute(s,o,l,c,h,new pe)),r&&(u.uv1=Si.getInterpolatedAttribute(r,o,l,c,h,new pe)),a&&(u.normal=Si.getInterpolatedAttribute(a,o,l,c,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};Si.getNormal(Jo,Ko,jo,f.normal),u.face=f,u.barycoord=h}return u}var fa=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=nn,u=nn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pa=class extends On{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new Tt,tf=new Tt,nl=[],nf=new oi,m0=new Tt,Kr=new Q,jr=new $i,ma=class extends Q{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,m0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),nf.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),jr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),tf.multiplyMatrices(i,Qs),Kr.matrixWorld=tf,Kr.raycast(e,nl);for(let a=0,o=nl.length;a<o;a++){let l=nl[a];l.instanceId=r,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,nc,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ys=new $i,g0=new pe(.5,.5),il=new z,Zi=class{constructor(e=new $n,t=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],M=r[9],g=r[10],x=r[11],y=r[12],A=r[13],E=r[14],D=r[15];if(s[0].setComponents(c-a,d-u,x-m,D-y).normalize(),s[1].setComponents(c+a,d+u,x+m,D+y).normalize(),s[2].setComponents(c+o,d+h,x+M,D+A).normalize(),s[3].setComponents(c-o,d-h,x-M,D-A).normalize(),i)s[4].setComponents(l,f,g,E).normalize(),s[5].setComponents(c-l,d-f,x-g,D-E).normalize();else if(s[4].setComponents(c-l,d-f,x-g,D-E).normalize(),t===Fn)s[5].setComponents(c+l,d+f,x+g,D+E).normalize();else if(t===rr)s[5].setComponents(l,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=g0.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(il.x=s.normal.x>0?e.max.x:e.min.x,il.y=s.normal.y>0?e.max.y:e.min.y,il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sf=new Tt,wl=class n{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];sf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zi),i[s].setFromProjectionMatrix(sf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ga=class extends vn{constructor(e=[],t=As,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gt=class extends vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends vn{constructor(e,t,i=Zn,s,r,a,o=nn,l=nn,c,u=Ti,h=1){if(u!==Ti&&u!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xa=class extends Ai{constructor(e,t=Zn,i=As,s,r,a=nn,o=nn,l,c=Ti){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_a=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qe=class n extends Jt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2));function m(M,g,x,y,A,E,D,R,v,w,O){let I=E/v,B=D/w,F=E/2,k=D/2,N=R/2,X=v+1,j=w+1,J=0,fe=0,te=new z;for(let le=0;le<j;le++){let de=le*B-k;for(let De=0;De<X;De++){let ze=De*I-F;te[M]=ze*y,te[g]=de*A,te[x]=N,c.push(te.x,te.y,te.z),te[M]=0,te[g]=0,te[x]=R>0?1:-1,u.push(te.x,te.y,te.z),h.push(De/v),h.push(1-le/w),J+=1}}for(let le=0;le<w;le++)for(let de=0;de<v;de++){let De=f+de+X*le,ze=f+de+X*(le+1),ae=f+(de+1)+X*(le+1),Re=f+(de+1)+X*le;l.push(De,ze,Re),l.push(ze,ae,Re),fe+=6}o.addGroup(d,fe,O),d+=fe,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},va=class n extends Jt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=i*2+r,M=s+1,g=new z,x=new z;for(let y=0;y<=m;y++){let A=0,E=0,D=0,R=0;if(y<=i){let O=y/i,I=O*Math.PI/2;E=-u-e*Math.cos(I),D=e*Math.sin(I),R=-e*Math.cos(I),A=O*h}else if(y<=i+r){let O=(y-i)/r;E=-u+O*t,D=e,R=0,A=h+O*f}else{let O=(y-i-r)/i,I=O*Math.PI/2;E=u+e*Math.sin(I),D=e*Math.cos(I),R=e*Math.sin(I),A=h+f+O*h}let v=Math.max(0,Math.min(1,A/d)),w=0;y===0?w=.5/s:y===m&&(w=-.5/s);for(let O=0;O<=s;O++){let I=O/s,B=I*Math.PI*2,F=Math.sin(B),k=Math.cos(B);x.x=-D*k,x.y=E,x.z=D*F,o.push(x.x,x.y,x.z),g.set(-D*k,R,D*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(I+w,v)}if(y>0){let O=(y-1)*M;for(let I=0;I<s;I++){let B=O+I,F=O+I+1,k=y*M+I,N=y*M+I+1;a.push(B,F,k),a.push(F,N,k)}}}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},cr=class n extends Jt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new z,u=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},et=class n extends Jt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,M=[],g=i/2,x=0;y(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function y(){let E=new z,D=new z,R=0,v=(t-e)/i;for(let w=0;w<=r;w++){let O=[],I=w/r,B=I*(t-e)+e;for(let F=0;F<=s;F++){let k=F/s,N=k*l+o,X=Math.sin(N),j=Math.cos(N);D.x=B*X,D.y=-I*i+g,D.z=B*j,h.push(D.x,D.y,D.z),E.set(X,v,j).normalize(),f.push(E.x,E.y,E.z),d.push(k,1-I),O.push(m++)}M.push(O)}for(let w=0;w<s;w++)for(let O=0;O<r;O++){let I=M[O][w],B=M[O+1][w],F=M[O+1][w+1],k=M[O][w+1];(e>0||O!==0)&&(u.push(I,B,k),R+=3),(t>0||O!==r-1)&&(u.push(B,F,k),R+=3)}c.addGroup(x,R,0),x+=R}function A(E){let D=m,R=new pe,v=new z,w=0,O=E===!0?e:t,I=E===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,g*I,0),f.push(0,I,0),d.push(.5,.5),m++;let B=m;for(let F=0;F<=s;F++){let N=F/s*l+o,X=Math.cos(N),j=Math.sin(N);v.x=O*j,v.y=g*I,v.z=O*X,h.push(v.x,v.y,v.z),f.push(0,I,0),R.x=X*.5+.5,R.y=j*.5*I+.5,d.push(R.x,R.y),m++}for(let F=0;F<s;F++){let k=D+F,N=B+F;E===!0?u.push(N,N+1,k):u.push(N+1,N,k),w+=3}c.addGroup(x,w,E===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class n extends et{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Al=class n extends Jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let A=new z,E=new z,D=new z;for(let R=0;R<t.length;R+=3)d(t[R+0],A),d(t[R+1],E),d(t[R+2],D),l(A,E,D,y)}function l(y,A,E,D){let R=D+1,v=[];for(let w=0;w<=R;w++){v[w]=[];let O=y.clone().lerp(E,w/R),I=A.clone().lerp(E,w/R),B=R-w;for(let F=0;F<=B;F++)F===0&&w===R?v[w][F]=O:v[w][F]=O.clone().lerp(I,F/B)}for(let w=0;w<R;w++)for(let O=0;O<2*(R-w)-1;O++){let I=Math.floor(O/2);O%2===0?(f(v[w][I+1]),f(v[w+1][I]),f(v[w][I])):(f(v[w][I+1]),f(v[w+1][I+1]),f(v[w+1][I]))}}function c(y){let A=new z;for(let E=0;E<r.length;E+=3)A.x=r[E+0],A.y=r[E+1],A.z=r[E+2],A.normalize().multiplyScalar(y),r[E+0]=A.x,r[E+1]=A.y,r[E+2]=A.z}function u(){let y=new z;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let E=g(y)/2/Math.PI+.5,D=x(y)/Math.PI+.5;a.push(E,1-D)}m(),h()}function h(){for(let y=0;y<a.length;y+=6){let A=a[y+0],E=a[y+2],D=a[y+4],R=Math.max(A,E,D),v=Math.min(A,E,D);R>.9&&v<.1&&(A<.2&&(a[y+0]+=1),E<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,A){let E=y*3;A.x=e[E+0],A.y=e[E+1],A.z=e[E+2]}function m(){let y=new z,A=new z,E=new z,D=new z,R=new pe,v=new pe,w=new pe;for(let O=0,I=0;O<r.length;O+=9,I+=6){y.set(r[O+0],r[O+1],r[O+2]),A.set(r[O+3],r[O+4],r[O+5]),E.set(r[O+6],r[O+7],r[O+8]),R.set(a[I+0],a[I+1]),v.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),D.copy(y).add(A).add(E).divideScalar(3);let B=g(D);M(R,I+0,y,B),M(v,I+2,A,B),M(w,I+4,E,B)}}function M(y,A,E,D){D<0&&y.x===1&&(a[A]=y.x-1),E.x===0&&E.z===0&&(a[A]=D/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new Tt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Rn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends hr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var rf=new z,af=new z,Gu=new bh,Vu=new bh,Wu=new bh,Cl=class extends Rn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(af.subVectors(s[0],s[1]).add(s[0]),c=af);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(rf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),Gu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,M,g),Vu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,M,g),Wu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,M,g)}else this.curveType==="catmullrom"&&(Gu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Vu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Wu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Gu.calc(l),Vu.calc(l),Wu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function of(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function x0(n,e){let t=1-n;return t*t*e}function _0(n,e){return 2*(1-n)*n*e}function v0(n,e){return n*n*e}function ea(n,e,t,i){return x0(n,e)+_0(n,t)+v0(n,i)}function y0(n,e){let t=1-n;return t*t*t*e}function b0(n,e){let t=1-n;return 3*t*t*n*e}function M0(n,e){return 3*(1-n)*n*n*e}function S0(n,e){return n*n*n*e}function ta(n,e,t,i,s){return y0(n,e)+b0(n,t)+M0(n,i)+S0(n,s)}var ya=class extends Rn{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(e,s.x,r.x,a.x,o.x),ta(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends Rn{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(e,s.x,r.x,a.x,o.x),ta(e,s.y,r.y,a.y,o.y),ta(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Rn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends Rn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Rn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ea(e,s.x,r.x,a.x),ea(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends Rn{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ea(e,s.x,r.x,a.x),ea(e,s.y,r.y,a.y),ea(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(of(o,l.x,c.x,u.x,h.x),of(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Cl,CubicBezierCurve:ya,CubicBezierCurve3:Pl,EllipseCurve:hr,LineCurve:ba,LineCurve3:Il,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:Ll,SplineCurve:Sa}),Dl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ju[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ju[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ea=class extends Dl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ba(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ma(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ya(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new hr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yi=class extends Ea{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ea().fromJSON(s))}return this}};function E0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=sp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=C0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ta(r,a,t,o,l,c,0),a}function sp(n,e,t,i,s){let r;if(s===z0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=lf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=lf(a/i|0,n[a],n[a+1],r);return r&&dr(r,r.next)&&(Aa(r),r=r.next),r}function Es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(dr(t,t.next)||kt(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ta(n,e,t,i,s,r,a){if(!n)return;!a&&r&&N0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?w0(n,i,s,r):T0(n)){e.push(l.i,n.i,c.i),Aa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=A0(Es(n),e),Ta(n,e,t,i,s,r,2)):a===2&&R0(n,e,t,i,s,r):Ta(Es(n),e,t,i,s,r,1);break}}}function T0(n){let e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Qr(s,o,r,l,a,c,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function w0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(u,h,f),M=Math.max(o,l,c),g=Math.max(u,h,f),x=Ku(d,m,e,t,i),y=Ku(M,g,e,t,i),A=n.prevZ,E=n.nextZ;for(;A&&A.z>=x&&E&&E.z<=y;){if(A.x>=d&&A.x<=M&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Qr(o,u,l,h,c,f,A.x,A.y)&&kt(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=d&&E.x<=M&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Qr(o,u,l,h,c,f,E.x,E.y)&&kt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=x;){if(A.x>=d&&A.x<=M&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Qr(o,u,l,h,c,f,A.x,A.y)&&kt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=y;){if(E.x>=d&&E.x<=M&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Qr(o,u,l,h,c,f,E.x,E.y)&&kt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function A0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!dr(i,s)&&ap(i,t,t.next,s)&&wa(i,s)&&wa(s,i)&&(e.push(i.i,t.i,s.i),Aa(t),Aa(t.next),t=n=s),t=t.next}while(t!==n);return Es(t)}function R0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&O0(a,o)){let l=op(a,o);a=Es(a,a.next),l=Es(l,l.next),Ta(a,e,t,i,s,r,0),Ta(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function C0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=sp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(F0(c))}s.sort(P0);for(let r=0;r<s.length;r++)t=I0(s[r],t);return t}function P0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function I0(n,e){let t=L0(n,e);if(!t)return e;let i=op(t,n);return Es(i,i.next),Es(t,t.next)}function L0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(dr(n,t))return t;do{if(dr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&rp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);wa(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&D0(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function D0(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function N0(n,e,t,i){let s=n;do s.z===0&&(s.z=Ku(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,U0(s)}function U0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ku(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function F0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function rp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Qr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&rp(n,e,t,i,s,r,a,o)}function O0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!B0(n,e)&&(wa(n,e)&&wa(e,n)&&k0(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||dr(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function dr(n,e){return n.x===e.x&&n.y===e.y}function ap(n,e,t,i){let s=rl(kt(n,e,t)),r=rl(kt(n,e,i)),a=rl(kt(t,i,n)),o=rl(kt(t,i,e));return!!(s!==r&&a!==o||s===0&&sl(n,t,e)||r===0&&sl(n,i,e)||a===0&&sl(t,n,i)||o===0&&sl(t,e,i))}function sl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function rl(n){return n>0?1:n<0?-1:0}function B0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ap(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function wa(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function k0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function op(n,e){let t=ju(n.i,n.x,n.y),i=ju(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function lf(n,e,t,i){let s=ju(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ju(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Qu=class{static triangulate(e,t,i=2){return E0(e,t,i)}},ii=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];cf(e),uf(i,e);let a=e.length;t.forEach(cf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,uf(i,t[l]);let o=Qu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function uf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var fr=class n extends Jt{constructor(e=new Yi([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:H0,A,E=!1,D,R,v,w;if(x){A=x.getSpacedPoints(u),E=!0,f=!1;let ne=x.isCatmullRomCurve3?x.closed:!1;D=x.computeFrenetFrames(u,ne),R=new z,v=new z,w=new z}f||(g=0,d=0,m=0,M=0);let O=o.extractPoints(c),I=O.shape,B=O.holes;if(!ii.isClockWise(I)){I=I.reverse();for(let ne=0,xe=B.length;ne<xe;ne++){let _e=B[ne];ii.isClockWise(_e)&&(B[ne]=_e.reverse())}}function k(ne){let _e=10000000000000001e-36,Ie=ne[0];for(let ye=1;ye<=ne.length;ye++){let Ke=ye%ne.length,Oe=ne[Ke],lt=Oe.x-Ie.x,ct=Oe.y-Ie.y,gt=lt*lt+ct*ct,G=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ie.x),Math.abs(Ie.y)),Lt=_e*G*G;if(gt<=Lt){ne.splice(Ke,1),ye--;continue}Ie=Oe}}k(I),B.forEach(k);let N=B.length,X=I;for(let ne=0;ne<N;ne++){let xe=B[ne];I=I.concat(xe)}function j(ne,xe,_e){return xe||Je("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(xe,_e)}let J=I.length;function fe(ne,xe,_e){let Ie,ye,Ke,Oe=ne.x-xe.x,lt=ne.y-xe.y,ct=_e.x-ne.x,gt=_e.y-ne.y,G=Oe*Oe+lt*lt,Lt=Oe*gt-lt*ct;if(Math.abs(Lt)>Number.EPSILON){let rt=Math.sqrt(G),at=Math.sqrt(ct*ct+gt*gt),Se=xe.x-lt/rt,Dt=xe.y+Oe/rt,ke=_e.x-gt/at,Ze=_e.y+ct/at,P=((ke-Se)*gt-(Ze-Dt)*ct)/(Oe*gt-lt*ct);Ie=Se+Oe*P-ne.x,ye=Dt+lt*P-ne.y;let S=Ie*Ie+ye*ye;if(S<=2)return new pe(Ie,ye);Ke=Math.sqrt(S/2)}else{let rt=!1;Oe>Number.EPSILON?ct>Number.EPSILON&&(rt=!0):Oe<-Number.EPSILON?ct<-Number.EPSILON&&(rt=!0):Math.sign(lt)===Math.sign(gt)&&(rt=!0),rt?(Ie=-lt,ye=Oe,Ke=Math.sqrt(G)):(Ie=Oe,ye=lt,Ke=Math.sqrt(G/2))}return new pe(Ie/Ke,ye/Ke)}let te=[];for(let ne=0,xe=X.length,_e=xe-1,Ie=ne+1;ne<xe;ne++,_e++,Ie++)_e===xe&&(_e=0),Ie===xe&&(Ie=0),te[ne]=fe(X[ne],X[_e],X[Ie]);let le=[],de,De=te.concat();for(let ne=0,xe=N;ne<xe;ne++){let _e=B[ne];de=[];for(let Ie=0,ye=_e.length,Ke=ye-1,Oe=Ie+1;Ie<ye;Ie++,Ke++,Oe++)Ke===ye&&(Ke=0),Oe===ye&&(Oe=0),de[Ie]=fe(_e[Ie],_e[Ke],_e[Oe]);le.push(de),De=De.concat(de)}let ze;if(g===0)ze=ii.triangulateShape(X,B);else{let ne=[],xe=[];for(let _e=0;_e<g;_e++){let Ie=_e/g,ye=d*Math.cos(Ie*Math.PI/2),Ke=m*Math.sin(Ie*Math.PI/2)+M;for(let Oe=0,lt=X.length;Oe<lt;Oe++){let ct=j(X[Oe],te[Oe],Ke);se(ct.x,ct.y,-ye),Ie===0&&ne.push(ct)}for(let Oe=0,lt=N;Oe<lt;Oe++){let ct=B[Oe];de=le[Oe];let gt=[];for(let G=0,Lt=ct.length;G<Lt;G++){let rt=j(ct[G],de[G],Ke);se(rt.x,rt.y,-ye),Ie===0&&gt.push(rt)}Ie===0&&xe.push(gt)}}ze=ii.triangulateShape(ne,xe)}let ae=ze.length,Re=m+M;for(let ne=0;ne<J;ne++){let xe=f?j(I[ne],De[ne],Re):I[ne];E?(v.copy(D.normals[0]).multiplyScalar(xe.x),R.copy(D.binormals[0]).multiplyScalar(xe.y),w.copy(A[0]).add(v).add(R),se(w.x,w.y,w.z)):se(xe.x,xe.y,0)}for(let ne=1;ne<=u;ne++)for(let xe=0;xe<J;xe++){let _e=f?j(I[xe],De[xe],Re):I[xe];E?(v.copy(D.normals[ne]).multiplyScalar(_e.x),R.copy(D.binormals[ne]).multiplyScalar(_e.y),w.copy(A[ne]).add(v).add(R),se(w.x,w.y,w.z)):se(_e.x,_e.y,h/u*ne)}for(let ne=g-1;ne>=0;ne--){let xe=ne/g,_e=d*Math.cos(xe*Math.PI/2),Ie=m*Math.sin(xe*Math.PI/2)+M;for(let ye=0,Ke=X.length;ye<Ke;ye++){let Oe=j(X[ye],te[ye],Ie);se(Oe.x,Oe.y,h+_e)}for(let ye=0,Ke=B.length;ye<Ke;ye++){let Oe=B[ye];de=le[ye];for(let lt=0,ct=Oe.length;lt<ct;lt++){let gt=j(Oe[lt],de[lt],Ie);E?se(gt.x,gt.y+A[u-1].y,A[u-1].x+_e):se(gt.x,gt.y,h+_e)}}}Pe(),Ge();function Pe(){let ne=s.length/3;if(f){let xe=0,_e=J*xe;for(let Ie=0;Ie<ae;Ie++){let ye=ze[Ie];We(ye[2]+_e,ye[1]+_e,ye[0]+_e)}xe=u+g*2,_e=J*xe;for(let Ie=0;Ie<ae;Ie++){let ye=ze[Ie];We(ye[0]+_e,ye[1]+_e,ye[2]+_e)}}else{for(let xe=0;xe<ae;xe++){let _e=ze[xe];We(_e[2],_e[1],_e[0])}for(let xe=0;xe<ae;xe++){let _e=ze[xe];We(_e[0]+J*u,_e[1]+J*u,_e[2]+J*u)}}i.addGroup(ne,s.length/3-ne,0)}function Ge(){let ne=s.length/3,xe=0;Te(X,xe),xe+=X.length;for(let _e=0,Ie=B.length;_e<Ie;_e++){let ye=B[_e];Te(ye,xe),xe+=ye.length}i.addGroup(ne,s.length/3-ne,1)}function Te(ne,xe){let _e=ne.length;for(;--_e>=0;){let Ie=_e,ye=_e-1;ye<0&&(ye=ne.length-1);for(let Ke=0,Oe=u+g*2;Ke<Oe;Ke++){let lt=J*Ke,ct=J*(Ke+1),gt=xe+Ie+lt,G=xe+ye+lt,Lt=xe+ye+ct,rt=xe+Ie+ct;Xe(gt,G,Lt,rt)}}}function se(ne,xe,_e){l.push(ne),l.push(xe),l.push(_e)}function We(ne,xe,_e){it(ne),it(xe),it(_e);let Ie=s.length/3,ye=y.generateTopUV(i,s,Ie-3,Ie-2,Ie-1);st(ye[0]),st(ye[1]),st(ye[2])}function Xe(ne,xe,_e,Ie){it(ne),it(xe),it(Ie),it(xe),it(_e),it(Ie);let ye=s.length/3,Ke=y.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);st(Ke[0]),st(Ke[1]),st(Ke[3]),st(Ke[1]),st(Ke[2]),st(Ke[3])}function it(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function st(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return G0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ju[s.type]().fromJSON(s)),new n(i,e.options)}},H0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],M=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-h),new pe(f,1-m),new pe(M,1-x)]:[new pe(o,1-l),new pe(u,1-h),new pe(d,1-m),new pe(g,1-x)]}};function G0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ra=class n extends Al{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ft=class n extends Jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],m=[],M=[],g=[];for(let x=0;x<u;x++){let y=x*f-a;for(let A=0;A<c;A++){let E=A*h-r;m.push(E,-y,0),M.push(0,0,1),g.push(A/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let A=y+c*x,E=y+c*(x+1),D=y+1+c*(x+1),R=y+1+c*x;d.push(A,E,R),d.push(E,D,R)}this.setIndex(d),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(M,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ca=class n extends Jt{constructor(e=new Yi([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(a,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;ii.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,x=m.length;g<x;g++){let y=m[g];ii.isClockWise(y)===!0&&(m[g]=y.reverse())}let M=ii.triangulateShape(d,m);for(let g=0,x=m.length;g<x;g++){let y=m[g];d=d.concat(y)}for(let g=0,x=d.length;g<x;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,x=M.length;g<x;g++){let y=M[g],A=y[0]+h,E=y[1]+h,D=y[2]+h;i.push(A,E,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return V0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function V0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var wt=class n extends Jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new z,f=new z,d=[],m=[],M=[],g=[];for(let x=0;x<=i;x++){let y=[],A=x/i,E=a+A*o,D=e*Math.cos(E),R=Math.sqrt(e*e-D*D),v=0;x===0&&a===0?v=.5/t:x===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let O=w/t,I=s+O*r;h.x=-R*Math.cos(I),h.y=D,h.z=R*Math.sin(I),m.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),g.push(O+v,1-A),y.push(c++)}u.push(y)}for(let x=0;x<i;x++)for(let y=0;y<t;y++){let A=u[x][y+1],E=u[x][y],D=u[x+1][y],R=u[x+1][y+1];(x!==0||a>0)&&d.push(A,E,R),(x!==i-1||l<Math.PI)&&d.push(E,D,R)}this.setIndex(d),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(M,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ot=class n extends Jt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new z,d=new z,m=new z;for(let M=0;M<=i;M++){let g=a+M/i*o;for(let x=0;x<=s;x++){let y=x/s*r;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(x/s),h.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=s;g++){let x=(s+1)*M+g-1,y=(s+1)*(M-1)+g-1,A=(s+1)*(M-1)+g,E=(s+1)*M+g;l.push(x,y,E),l.push(y,A,E)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(hf(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(hf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=Cs(n[t]);for(let s in i)e[s]=i[s]}return e}function hf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function W0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Li={clone:Cs,merge:mn},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=W0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pr=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mr=class extends on{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pa=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nl=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ul=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function er(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function al(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends Ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zu:r=e,o=2*t-i;break;case Yu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zu:a=e,l=2*i-t;break;case Yu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),M=m*m,g=M*m,x=-f*g+2*f*M-f*m,y=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*m+1,A=(-1-d)*g+(1.5+d)*M+.5*m,E=d*g-d*M;for(let D=0;D!==o;++D)r[D]=x*a[u+D]+y*a[c+D]+A*a[l+D]+E*a[h+D];return r}},Ol=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Bl=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kl=class extends Ji{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(s-t),M=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*m;return r}let f=o*2,d=e-1;for(let m=0;m!==o;++m){let M=a[c+m],g=a[l+m],x=d*f+m*2,y=h[x],A=h[x+1],E=e*f+m*2,D=u[E],R=u[E+1],v=Z0(i,t,y,D,s);r[m]=lp(v,M,A,R,g)}return r}};function lp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function $0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Z0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=lp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=$0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=er(t,this.TimeBufferType),this.values=er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:er(e.times,Array),values:er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),al(e.settings)&&(i.settings={inTangents:er(e.settings.inTangents,Array),outTangents:er(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case vl:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break;case qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;al(this.settings)&&(df(this.settings.inTangents,e),df(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;al(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Jm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let M=t[h+m];if(M!==t[f+m]||M!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function df(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ff(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=vl;var Ki=class extends Cn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=na;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};zl.prototype.ValueTypeName="color";var Hl=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};Hl.prototype.ValueTypeName="number";var Gl=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ia=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Cn{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=na;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};Vl.prototype.ValueTypeName="vector";var Wl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new Wl,Xl=class{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},La=class extends gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xu=new Tt,pf=new z,mf=new z,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(pf),mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===rr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ol=new z,ll=new ri,ti=new z,Na=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ol,ll,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ol,ll,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qi=new z,gf=new pe,xf=new pe,pn=class extends Na{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,gf,xf),t.subVectors(xf,gf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var eh=class extends Da{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},Ua=class extends gr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends Na{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends Da{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var tr=-90,nr=1,xr=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new pn(tr,nr,e,t);r.layers=this.layers,this.add(r);let a=new pn(tr,nr,e,t);a.layers=this.layers,this.add(a);let o=new pn(tr,nr,e,t);o.layers=this.layers,this.add(o);let l=new pn(tr,nr,e,t);l.layers=this.layers,this.add(l);let c=new pn(tr,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ql=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Y0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Y0(){this._document.hidden===!1&&this.reset()}var Sh="\\[\\]\\.:\\/",J0=new RegExp("["+Sh+"]","g"),Eh="[^"+Sh+"]",K0="[^"+Sh.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Q0=/(WCOD+)?/.source.replace("WCOD",K0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),ng=new RegExp("^"+j0+Q0+eg+tg+"$"),ig=["material","materials","bones","map"],nh=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=nh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);var Ba=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ye("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Ph=class Ph{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ph.prototype.isMatrix2=!0;var ih=Ph;function Th(n,e,t,i){let s=sg(i);switch(t){case ph:return n*e;case nc:return n*e/s.components*s.byteLength;case ic:return n*e/s.components*s.byteLength;case es:return n*e*2/s.components*s.byteLength;case sc:return n*e*2/s.components*s.byteLength;case mh:return n*e*3/s.components*s.byteLength;case Yn:return n*e*4/s.components*s.byteLength;case rc:return n*e*4/s.components*s.byteLength;case Ya:case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(n,16)*Math.max(e,8)/4;case ac:case lc:return Math.max(n,8)*Math.max(e,8)/2;case uc:case hc:case fc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dc:case Qa:case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dc:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case eo:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sg(n){switch(n){case bn:case uh:return{byteLength:1,components:1};case br:case hh:case Kt:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case Zn:case Ql:case Bn:return{byteLength:4,components:1};case dh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ip(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ag(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],M=h[d];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,h[f]=M)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let M=h[d];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`uniform sampler2D dfgLUT;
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
}`,rx=`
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,v_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,E_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,A_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,C_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,D_=`#define TOON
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
}`,N_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,k_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:og,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:ug,alphatest_fragment:hg,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:xg,beginnormal_vertex:_g,bsdfs:vg,iridescence_fragment:yg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Tg,color_fragment:wg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Ug,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:kg,envmap_pars_fragment:zg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:jg,envmap_vertex:Gg,fog_vertex:Vg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Zg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Kg,lights_toon_fragment:Qg,lights_toon_pars_fragment:ex,lights_phong_fragment:tx,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ax,lights_fragment_end:ox,lightprobes_pars_fragment:lx,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:dx,map_fragment:fx,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:_x,morphinstance_vertex:vx,morphcolor_vertex:yx,morphnormal_vertex:bx,morphtarget_pars_vertex:Mx,morphtarget_vertex:Sx,normal_fragment_begin:Ex,normal_fragment_maps:Tx,normal_pars_fragment:wx,normal_pars_vertex:Ax,normal_vertex:Rx,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:Nx,packing:Ux,premultiplied_alpha_fragment:Fx,project_vertex:Ox,dithering_fragment:Bx,dithering_pars_fragment:kx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Wx,shadowmask_pars_fragment:Xx,skinbase_vertex:qx,skinning_pars_vertex:$x,skinning_vertex:Zx,skinnormal_vertex:Yx,specularmap_fragment:Jx,specularmap_pars_fragment:Kx,tonemapping_fragment:jx,tonemapping_pars_fragment:Qx,transmission_fragment:e_,transmission_pars_fragment:t_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:a_,background_frag:o_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:u_,cube_frag:h_,depth_vert:d_,depth_frag:f_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:x_,linedashed_vert:__,linedashed_frag:v_,meshbasic_vert:y_,meshbasic_frag:b_,meshlambert_vert:M_,meshlambert_frag:S_,meshmatcap_vert:E_,meshmatcap_frag:T_,meshnormal_vert:w_,meshnormal_frag:A_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:L_,meshtoon_frag:D_,points_vert:N_,points_frag:U_,shadow_vert:F_,shadow_frag:O_,sprite_vert:B_,sprite_frag:k_},Ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},di={basic:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:mn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:mn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:mn([Ce.points,Ce.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:mn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:mn([Ce.common,Ce.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:mn([Ce.sprite,Ce.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:mn([Ce.common,Ce.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:mn([Ce.lights,Ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};di.physical={uniforms:mn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Oc={r:0,b:0,g:0},z_=new Tt,Lp=new je;Lp.set(-1,0,0,0,1,0,0,0,1);function H_(n,e,t,i,s,r){let a=new Ve(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){let E=y.backgroundBlurriness>0;A=e.get(A,E)}return A}function m(y){let A=!1,E=d(y);E===null?g(a,o):E&&E.isColor&&(g(E,1),A=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(y,A){let E=d(A);E&&E.isCubeTexture?(c===void 0&&(c=new Q(new Qe(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Cs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(A.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lp),c.material.toneMapped=ht.getTransfer(E.colorSpace)!==vt,(u!==E||h!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,h=E.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Q(new Ft(2,2),new sn({name:"BackgroundMaterial",uniforms:Cs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ht.getTransfer(E.colorSpace)!==vt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,A){y.getRGB(Oc,Mh(n)),t.buffers.color.setClear(Oc.r,Oc.g,Oc.b,A,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,A=1){a.set(y),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:m,addToRenderList:M,dispose:x}}function G_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(B,F,k,N,X){let j=!1,J=h(B,N,k,F);r!==J&&(r=J,c(r.object)),j=d(B,N,k,X),j&&m(B,N,k,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,E(B,F,k,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function h(B,F,k,N){let X=N.wireframe===!0,j=i[F.id];j===void 0&&(j={},i[F.id]=j);let J=B.isInstancedMesh===!0?B.id:0,fe=j[J];fe===void 0&&(fe={},j[J]=fe);let te=fe[k.id];te===void 0&&(te={},fe[k.id]=te);let le=te[X];return le===void 0&&(le=f(l()),te[X]=le),le}function f(B){let F=[],k=[],N=[];for(let X=0;X<t;X++)F[X]=0,k[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:N,object:B,attributes:{},index:null}}function d(B,F,k,N){let X=r.attributes,j=F.attributes,J=0,fe=k.getAttributes();for(let te in fe)if(fe[te].location>=0){let de=X[te],De=j[te];if(De===void 0&&(te==="instanceMatrix"&&B.instanceMatrix&&(De=B.instanceMatrix),te==="instanceColor"&&B.instanceColor&&(De=B.instanceColor)),de===void 0||de.attribute!==De||De&&de.data!==De.data)return!0;J++}return r.attributesNum!==J||r.index!==N}function m(B,F,k,N){let X={},j=F.attributes,J=0,fe=k.getAttributes();for(let te in fe)if(fe[te].location>=0){let de=j[te];de===void 0&&(te==="instanceMatrix"&&B.instanceMatrix&&(de=B.instanceMatrix),te==="instanceColor"&&B.instanceColor&&(de=B.instanceColor));let De={};De.attribute=de,de&&de.data&&(De.data=de.data),X[te]=De,J++}r.attributes=X,r.attributesNum=J,r.index=N}function M(){let B=r.newAttributes;for(let F=0,k=B.length;F<k;F++)B[F]=0}function g(B){x(B,0)}function x(B,F){let k=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;k[B]=1,N[B]===0&&(n.enableVertexAttribArray(B),N[B]=1),X[B]!==F&&(n.vertexAttribDivisor(B,F),X[B]=F)}function y(){let B=r.newAttributes,F=r.enabledAttributes;for(let k=0,N=F.length;k<N;k++)F[k]!==B[k]&&(n.disableVertexAttribArray(k),F[k]=0)}function A(B,F,k,N,X,j,J){J===!0?n.vertexAttribIPointer(B,F,k,X,j):n.vertexAttribPointer(B,F,k,N,X,j)}function E(B,F,k,N){M();let X=N.attributes,j=k.getAttributes(),J=F.defaultAttributeValues;for(let fe in j){let te=j[fe];if(te.location>=0){let le=X[fe];if(le===void 0&&(fe==="instanceMatrix"&&B.instanceMatrix&&(le=B.instanceMatrix),fe==="instanceColor"&&B.instanceColor&&(le=B.instanceColor)),le!==void 0){let de=le.normalized,De=le.itemSize,ze=e.get(le);if(ze===void 0)continue;let ae=ze.buffer,Re=ze.type,Pe=ze.bytesPerElement,Ge=Re===n.INT||Re===n.UNSIGNED_INT||le.gpuType===Ql;if(le.isInterleavedBufferAttribute){let Te=le.data,se=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,We=le.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Xe=0;Xe<te.locationSize;Xe++)x(te.location+Xe,Te.meshPerAttribute);B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Xe=0;Xe<te.locationSize;Xe++)g(te.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Xe=0;Xe<te.locationSize;Xe++)A(te.location+Xe,De/te.locationSize,Re,de,se*Pe,(We+De/te.locationSize*Xe)*Pe,Ge)}else{if(le.isInstancedBufferAttribute){for(let Te=0;Te<te.locationSize;Te++)x(te.location+Te,le.meshPerAttribute);B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Te=0;Te<te.locationSize;Te++)g(te.location+Te);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Te=0;Te<te.locationSize;Te++)A(te.location+Te,De/te.locationSize,Re,de,De*Pe,De/te.locationSize*Te*Pe,Ge)}}else if(J!==void 0){let de=J[fe];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(te.location,de);break;case 3:n.vertexAttrib3fv(te.location,de);break;case 4:n.vertexAttrib4fv(te.location,de);break;default:n.vertexAttrib1fv(te.location,de)}}}}y()}function D(){O();for(let B in i){let F=i[B];for(let k in F){let N=F[k];for(let X in N){let j=N[X];for(let J in j)u(j[J].object),delete j[J];delete N[X]}}delete i[B]}}function R(B){if(i[B.id]===void 0)return;let F=i[B.id];for(let k in F){let N=F[k];for(let X in N){let j=N[X];for(let J in j)u(j[J].object),delete j[J];delete N[X]}}delete i[B.id]}function v(B){for(let F in i){let k=i[F];for(let N in k){let X=k[N];if(X[B.id]===void 0)continue;let j=X[B.id];for(let J in j)u(j[J].object),delete j[J];delete X[B.id]}}}function w(B){for(let F in i){let k=i[F],N=B.isInstancedMesh===!0?B.id:0,X=k[N];if(X!==void 0){for(let j in X){let J=X[j];for(let fe in J)u(J[fe].object),delete J[fe];delete X[j]}delete k[N],Object.keys(k).length===0&&delete i[F]}}}function O(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:I,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function V_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Yn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==bn&&v!==Bn&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:E,maxSamples:D,samples:R}}function X_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $n,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,M=h.clipIntersection,g=h.clipShadows,x=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,A=y*4,E=x.clippingState||null;l.value=E,E=u(m,f,A,d);for(let D=0;D!==A;++D)E[D]=t[D];x.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let M=h!==null?h.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let x=d+M*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let A=0,E=d;A!==M;++A,E+=4)a.copy(h[A]).applyMatrix4(y,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}var so=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ri});r.uniforms.tEquirect.value=t;let a=new Q(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=_n),new xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},up=256,q_=3,$_=20,Dp=256,Np=16,Z_=3,Y_=new z,J_=new Ve,Sr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Q(new Qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Y_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(J_));let g=new xr(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,Qf(e))}_fromTexture(e,t){e.mapping===As||e.mapping===yr?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=hp(e,!1,!1),i=Math.log2(e)-q_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===As||e.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=K_(),this._integrationMaterial=j_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Np);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Z_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Dp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Q_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function hp(n,e,t){return new so(n,{minFilter:Ci,generateMipmaps:e,type:Kt,colorSpace:ia,depthBuffer:t})}function ro(n,e,t){return new sn({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:ln,blending:Ri,depthTest:!1,depthWrite:!1})}function K_(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function j_(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Np}},`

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
	`)}function Q_(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function dp(){return ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fp(){return ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ev(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Jl||d===Kl)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let M=new so(m.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Jl||d===Kl,M=d===As||d===yr;if(m||M){let g=t.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Sr(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return m&&y&&y.height>0||M&&y&&l(y)?(i===null&&(i=new Sr(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===Jl?f.mapping=As:d===Kl&&(f.mapping=yr),f}function l(f){let d=0,m=6;for(let M=0;M<m;M++)f[M]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function tv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&bs("WebGLRenderer: "+i+" extension not supported."),s}}}function nv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(e.remove(M),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(m){let M=m.attributes;for(let g in M)e.update(M[g],n.ARRAY_BUFFER)}function h(m){let M=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let y=M!==null?M.array.length:g.array.length/3-1,A=g.count>=65535?ha:ua,E=new A(Math.ceil(y/3)*6,1),D=E.array;if(M!==null){let v=M.array;x=M.version;for(let w=0,O=0;w<y;w+=3){let I=v[w+0],B=v[w+1],F=v[w+2];D[O++]=I,D[O++]=B,D[O++]=B,D[O++]=F,D[O++]=F,D[O++]=I}}else{x=g.version;for(let v=0,w=0;v<y;v+=3){let O=v+0,I=v+1,B=v+2;D[w++]=O,D[w++]=I,D[w++]=I,D[w++]=B,D[w++]=B,D[w++]=O}}E.version=x;let R=r.get(m);R&&e.remove(R),r.set(m,E)}function f(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function iv(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let M=0;for(let g=0;g<d;g++)M+=f[g];t.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function sv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rv(n,e,t){let i=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let O=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;d===!0&&(A=1),m===!0&&(A=2),M===!0&&(A=3);let E=o.attributes.position.count*A,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let R=new Float32Array(E*D*4*h),v=new oa(R,E,D,h);v.type=Bn,v.needsUpdate=!0;let w=A*4;for(let I=0;I<h;I++){let B=g[I],F=x[I],k=y[I],N=E*D*4*I;for(let X=0;X<B.count;X++){let j=X*w;d===!0&&(s.fromBufferAttribute(B,X),R[N+j+0]=s.x,R[N+j+1]=s.y,R[N+j+2]=s.z,R[N+j+3]=0),m===!0&&(s.fromBufferAttribute(F,X),R[N+j+4]=s.x,R[N+j+5]=s.y,R[N+j+6]=s.z,R[N+j+7]=0),M===!0&&(s.fromBufferAttribute(k,X),R[N+j+8]=s.x,R[N+j+9]=s.y,R[N+j+10]=s.z,R[N+j+11]=k.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new pe(E,D)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function av(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var ov={[Ha]:"LINEAR_TONE_MAPPING",[Ga]:"REINHARD_TONE_MAPPING",[Va]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[qa]:"AGX_TONE_MAPPING",[$a]:"NEUTRAL_TONE_MAPPING",[Xa]:"CUSTOM_TONE_MAPPING"};function lv(n,e,t,i,s,r){let a=new Ht(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Jt;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let h=new pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Q(u,h),d=new Ts(-1,1,1,-1,0,1),m=null,M=null,g=!1,x,y=null,A=[],E=!1;this.setSize=function(D,R){a.setSize(D,R),o!==null&&o.setSize(D,R),l!==null&&l.setSize(D,R);for(let v=0;v<A.length;v++){let w=A[v];w.setSize&&w.setSize(D,R)}},this.setEffects=function(D){A=D,E=A.length>0&&A[0].isRenderPass===!0;let R=a.width,v=a.height;A.length>0&&o===null&&(o=new Ht(R,v,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(R,v,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&A.some(O=>O.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ai(R,v),r===!0&&(c.format=Pi,c.type=Rs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let O=0;O<A.length;O++){let I=A[O];I.setSize&&I.setSize(R,v),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(D,R){if(g||D.toneMapping===ui&&A.length===0)return!1;if(y=R,R!==null){let v=R.width,w=R.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return E===!1&&D.setRenderTarget(a),x=D.toneMapping,D.toneMapping=ui,!0},this.hasRenderPass=function(){return E},this.end=function(D,R){D.toneMapping=x,g=!0;let v=a,w=o;for(let O=0;O<A.length;O++){let I=A[O];I.enabled!==!1&&(I.render(D,w,v,R),I.needsSwap!==!1&&(v=w,w=w===o?l:o))}if(m!==D.outputColorSpace||M!==D.toneMapping){m=D.outputColorSpace,M=D.toneMapping,h.defines={},ht.getTransfer(m)===vt&&(h.defines.SRGB_TRANSFER="");let O=ov[M];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,D.setRenderTarget(y),D.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Up=new vn,Fp=new Ai(1,1),Op=new xa(1),Bp=new oa,kp=new Sl,zp=new ga,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),_p=new Float32Array(4);function Er(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;_p.set(i),n.uniformMatrix2fv(this.addr,!1,_p),Qt(t,i)}}function pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;xp.set(i),n.uniformMatrix3fv(this.addr,!1,xp),Qt(t,i)}}function mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;gp.set(i),n.uniformMatrix4fv(this.addr,!1,gp),Qt(t,i)}}function gv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Hc(n){return n.version===0&&(n.compareFunction=_h,n.needsUpdate=!0),n}function Ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hc(Fp):r=Up,t.setTexture2D(e||r,s)}function Tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||kp,s)}function wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hc(Op):r=zp,t.setTextureCube(e||r,s)}function Av(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bp,s)}function Rv(n){switch(n){case 5126:return cv;case 35664:return uv;case 35665:return hv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return yv;case 36294:return bv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Av}}function Cv(n,e){n.uniform1fv(this.addr,e)}function Pv(n,e){let t=Er(e,this.size,2);n.uniform2fv(this.addr,t)}function Iv(n,e){let t=Er(e,this.size,3);n.uniform3fv(this.addr,t)}function Lv(n,e){let t=Er(e,this.size,4);n.uniform4fv(this.addr,t)}function Dv(n,e){let t=Er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nv(n,e){let t=Er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Uv(n,e){let t=Er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fv(n,e){n.uniform1iv(this.addr,e)}function Ov(n,e){n.uniform2iv(this.addr,e)}function Bv(n,e){n.uniform3iv(this.addr,e)}function kv(n,e){n.uniform4iv(this.addr,e)}function zv(n,e){n.uniform1uiv(this.addr,e)}function Hv(n,e){n.uniform2uiv(this.addr,e)}function Gv(n,e){n.uniform3uiv(this.addr,e)}function Vv(n,e){n.uniform4uiv(this.addr,e)}function Wv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Hc(Fp):a=Up;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Xv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kp,r[a])}function qv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Hc(Op):a=zp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $v(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bp,r[a])}function Zv(n){switch(n){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return kv;case 5125:return zv;case 36294:return Hv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return $v}}var Dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rv(t.type)}},Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zv(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function vp(n,e){n.seq.push(e),n.map[e.id]=e}function Yv(n,e,t){let i=n.name,s=i.length;for(Ih.lastIndex=0;;){let r=Ih.exec(i),a=Ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vp(t,c===void 0?new Dh(o,n,e):new Nh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Uh(o),vp(t,h)),t=h}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function yp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Jv=37297,Kv=0;function jv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var bp=new je;function Qv(n){ht._getMatrix(bp,ht.workingColorSpace,n);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jv(n.getShaderSource(e),o)}else return r}function ey(n,e){let t=Qv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ty={[Ha]:"Linear",[Ga]:"Reinhard",[Va]:"Cineon",[Wa]:"ACESFilmic",[qa]:"AgX",[$a]:"Neutral",[Xa]:"Custom"};function ny(n,e){let t=ty[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bc=new z;function iy(){ht.getLuminanceCoefficients(Bc);let n=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function ry(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ay(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function io(n){return n!==""}function Sp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ep(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(n){return n.replace(oy,ly)}function ly(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fh(t)}var cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(n){return n.replace(cy,uy)}function uy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var hy={[ka]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function dy(n){return hy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fy={[yr]:"ENVMAP_MODE_REFRACTION"};function py(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var my={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function gy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":my[n.combine]||"ENVMAP_BLENDING_NONE"}function xy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=dy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=py(t),h=gy(t),f=sy(t),d=ry(r),m=s.createProgram(),M,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(io).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(io).join(`
`),g.length>0&&(g+=`
`)):(M=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),g=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?ot.tonemapping_pars_fragment:"",t.toneMapping!==ui?ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,ey("linearToOutputTexel",t.outputColorSpace),iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),a=Fh(a),a=Sp(a,t),a=Ep(a,t),o=Fh(o),o=Sp(o,t),o=Ep(o,t),a=Tp(a),o=Tp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+M+a,A=x+g+o,E=yp(s,s.VERTEX_SHADER,y),D=yp(s,s.FRAGMENT_SHADER,A);s.attachShader(m,E),s.attachShader(m,D),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(I){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(D)||"",N=B.trim(),X=F.trim(),j=k.trim(),J=!0,fe=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,D);else{let te=Mp(s,E,"vertex"),le=Mp(s,D,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+te+`
`+le)}else N!==""?Ye("WebGLProgram: Program Info Log:",N):(X===""||j==="")&&(fe=!1);fe&&(I.diagnostics={runnable:J,programLog:N,vertexShader:{log:X,prefix:M},fragmentShader:{log:j,prefix:g}})}s.deleteShader(E),s.deleteShader(D),v=new Mr(s,m),w=ay(s,m)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,Jv)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=D,this}var _y=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bh(e),t.set(e,i)),i}},Bh=class{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}};function vy(n){return n===es||n===Qa||n===eo}function yy(n,e,t,i,s,r){let a=new la,o=new Oh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,w,O,I,B,F){let k=I.fog,N=B.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=e.get(v.envMap||X,j),fe=f[v.type],te=i.precision;v.precision!==null&&(te=i.getMaxPrecision(v.precision),te!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",te,"instead."));let le=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=le!==void 0?le.length:0,De=0;N.morphAttributes.position!==void 0&&(De=1),N.morphAttributes.normal!==void 0&&(De=2),N.morphAttributes.color!==void 0&&(De=3);let ze,ae,Re,Pe;if(fe){let he=di[fe];ze=he.vertexShader,ae=he.fragmentShader}else{ze=v.vertexShader,ae=v.fragmentShader;let he=o.getVertexShaderStage(v),$e=o.getFragmentShaderStage(v);o.update(v,he,$e),Re=he.id,Pe=$e.id}let Ge=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),se=B.isInstancedMesh===!0,We=B.isBatchedMesh===!0,Xe=!!v.map,it=!!v.matcap,st=!!J,ne=st&&J.isPMREMTexture===!0,xe=!!v.aoMap,_e=!!v.lightMap,Ie=!!v.bumpMap&&v.wireframe===!1,ye=!!v.normalMap,Ke=!!v.displacementMap,Oe=!!v.emissiveMap,lt=!!v.metalnessMap,ct=!!v.roughnessMap,gt=v.anisotropy>0,G=v.clearcoat>0,Lt=v.diffuseRoughness>0,rt=v.dispersion>0,at=v.retroreflectivity>0,Se=v.iridescence>0,Dt=v.sheen>0,ke=v.transmission>0,Ze=gt&&!!v.anisotropyMap,P=G&&!!v.clearcoatMap,S=G&&!!v.clearcoatNormalMap,$=G&&!!v.clearcoatRoughnessMap,me=Lt&&!!v.diffuseRoughnessMap,ce=Se&&!!v.iridescenceMap,ge=Se&&!!v.iridescenceThicknessMap,be=Dt&&!!v.sheenColorMap,re=Dt&&!!v.sheenRoughnessMap,oe=!!v.specularMap,ve=!!v.specularColorMap,p=!!v.specularIntensityMap,_=ke&&!!v.transmissionMap,b=ke&&!!v.thicknessMap,L=!!v.gradientMap,C=!!v.alphaMap,U=v.alphaTest>0,W=!!v.alphaHash,ee=!!v.extensions,Z=ui;v.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(Z=n.toneMapping);let ue=ne?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ae={shaderID:fe,shaderType:v.type,shaderName:v.name,vertexShader:ze,fragmentShader:ae,defines:v.defines,customVertexShaderID:Re,customFragmentShaderID:Pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:te,batching:We,batchingColor:We&&B._colorsTexture!==null,instancing:se,instancingColor:se&&B.instanceColor!==null,instancingMorph:se&&B.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xe,matcap:it,envMap:st,envMapMode:st&&J.mapping,envMapPMREM:ne,envMapMaxLod:ne?ue.length-1:null,envMapSize:ne?ue[0].width:null,aoMap:xe,lightMap:_e,bumpMap:Ie,normalMap:ye,displacementMap:Ke,emissiveMap:Oe,normalMapObjectSpace:ye&&v.normalMapType===Gf,normalMapTangentSpace:ye&&v.normalMapType===to,packedNormalMap:ye&&v.normalMapType===to&&vy(v.normalMap.format),metalnessMap:lt,roughnessMap:ct,anisotropy:gt,anisotropyMap:Ze,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:Lt,diffuseRoughnessMap:me,dispersion:rt,retroreflection:at,iridescence:Se,iridescenceMap:ce,iridescenceThicknessMap:ge,sheen:Dt,sheenColorMap:be,sheenRoughnessMap:re,specularMap:oe,specularColorMap:ve,specularIntensityMap:p,transmission:ke,transmissionMap:_,thicknessMap:b,gradientMap:L,opaque:v.transparent===!1&&v.blending===vr&&v.alphaToCoverage===!1,alphaMap:C,alphaTest:U,alphaHash:W,combine:v.combine,mapUv:Xe&&d(v.map.channel),aoMapUv:xe&&d(v.aoMap.channel),lightMapUv:_e&&d(v.lightMap.channel),bumpMapUv:Ie&&d(v.bumpMap.channel),normalMapUv:ye&&d(v.normalMap.channel),displacementMapUv:Ke&&d(v.displacementMap.channel),emissiveMapUv:Oe&&d(v.emissiveMap.channel),metalnessMapUv:lt&&d(v.metalnessMap.channel),roughnessMapUv:ct&&d(v.roughnessMap.channel),anisotropyMapUv:Ze&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(v.sheenRoughnessMap.channel),specularMapUv:oe&&d(v.specularMap.channel),specularColorMapUv:ve&&d(v.specularColorMap.channel),specularIntensityMapUv:p&&d(v.specularIntensityMap.channel),transmissionMapUv:_&&d(v.transmissionMap.channel),thicknessMapUv:b&&d(v.thicknessMap.channel),alphaMapUv:C&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ye||gt),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(Xe||C),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Te,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:De,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(he=>he.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Z,decodeVideoTexture:Xe&&v.map.isVideoTexture===!0&&ht.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&ht.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yn,flipSided:v.side===ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ee&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&v.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function M(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)w.push(O),w.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(g(w,v),x(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function x(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let w=f[v.type],O;if(w){let I=di[w];O=Li.clone(I.uniforms)}else O=v.uniforms;return O}function A(v,w){let O=u.get(w);return O!==void 0?++O.usedTimes:(O=new xy(n,w,v,s),c.push(O),u.set(w,O)),O}function E(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function D(v){o.remove(v)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:D,programs:c,dispose:R}}function by(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function My(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ap(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,M,g,x){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:x},n[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=a(f),y.groupOrder=M,y.renderOrder=f.renderOrder,y.z=g,y.group=x),e++,y}function l(f,d,m,M,g,x,y){y.reversedDepth===!0&&(g=-g);let A=o(f,d,m,M,g,x);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(f,d,m,M,g,x){let y=o(f,d,m,M,g,x);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||My),i.length>1&&i.sort(d||Ap),s.length>1&&s.sort(d||Ap)}function h(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Sy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Rp,n.set(i,[a])):s>=r.length?(a=new Rp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ey(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ve};break;case"SpotLight":t={position:new z,direction:new z,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Ty(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wy=0;function Ay(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ry(n){let e=new Ey,t=Ty(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Tt,a=new Tt;function o(c){let u=0,h=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,m=0,M=0,g=0,x=0,y=0,A=0,E=0,D=0,R=0,v=0,w=0,O=0,I=0;c.sort(Ay);for(let F=0,k=c.length;F<k;F++){let N=c[F],X=N.color,j=N.intensity,J=N.distance,fe=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===es?fe=N.shadow.map.texture:fe=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=X.r*j,h+=X.g*j,f+=X.b*j;else if(N.isLightProbe){for(let te=0;te<9;te++)i.probe[te].addScaledVector(N.sh.coefficients[te],j);I++}else if(N.isSunLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let le=N.shadow,de=t.get(N);de.shadowIntensity=le.intensity,de.shadowBias=le.bias,de.shadowNormalBias=le.normalBias,de.shadowRadius=le.radius,de.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),i.sunShadow[m]=de,i.sunShadowMap[m]=fe;let De=le.getViewportCount();for(let ze=0;ze<De;ze++)i.sunShadowMatrix[M+ze]=le.getMatrix(ze),i.sunShadowCascade[M+ze]=le._cascadeData[ze];M+=De,m++}i.sun[d]=te,d++}else if(N.isDirectionalLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let le=N.shadow,de=t.get(N);de.shadowIntensity=le.intensity,de.shadowBias=le.bias,de.shadowNormalBias=le.normalBias,de.shadowRadius=le.radius,de.shadowMapSize=le.mapSize,i.directionalShadow[g]=de,i.directionalShadowMap[g]=fe,i.directionalShadowMatrix[g]=N.shadow.matrix,D++}i.directional[g]=te,g++}else if(N.isSpotLight){let te=e.get(N);te.position.setFromMatrixPosition(N.matrixWorld),te.color.copy(X).multiplyScalar(j),te.distance=J,te.coneCos=Math.cos(N.angle),te.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),te.decay=N.decay,i.spot[y]=te;let le=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,le.updateMatrices(N),N.castShadow&&O++),i.spotLightMatrix[y]=le.matrix,N.castShadow){let de=t.get(N);de.shadowIntensity=le.intensity,de.shadowBias=le.bias,de.shadowNormalBias=le.normalBias,de.shadowRadius=le.radius,de.shadowMapSize=le.mapSize,i.spotShadow[y]=de,i.spotShadowMap[y]=fe,v++}y++}else if(N.isRectAreaLight){let te=e.get(N);te.color.copy(X).multiplyScalar(j),te.halfWidth.set(N.width*.5,0,0),te.halfHeight.set(0,N.height*.5,0),i.rectArea[A]=te,A++}else if(N.isPointLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),te.distance=N.distance,te.decay=N.decay,N.castShadow){let le=N.shadow,de=t.get(N);de.shadowIntensity=le.intensity,de.shadowBias=le.bias,de.shadowNormalBias=le.normalBias,de.shadowRadius=le.radius,de.shadowMapSize=le.mapSize,de.shadowCameraNear=le.camera.near,de.shadowCameraFar=le.camera.far,i.pointShadow[x]=de,i.pointShadowMap[x]=fe,i.pointShadowMatrix[x]=N.shadow.matrix,R++}i.point[x]=te,x++}else if(N.isHemisphereLight){let te=e.get(N);te.skyColor.copy(N.color).multiplyScalar(j),te.groundColor.copy(N.groundColor).multiplyScalar(j),i.hemi[E]=te,E++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let B=i.hash;(B.sunLength!==d||B.directionalLength!==g||B.pointLength!==x||B.spotLength!==y||B.rectAreaLength!==A||B.hemiLength!==E||B.numSunShadows!==m||B.numDirectionalShadows!==D||B.numPointShadows!==R||B.numSpotShadows!==v||B.numSpotMaps!==w||B.numLightProbes!==I)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=A,i.point.length=x,i.hemi.length=E,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-O,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=I,B.sunLength=d,B.directionalLength=g,B.pointLength=x,B.spotLength=y,B.rectAreaLength=A,B.hemiLength=E,B.numSunShadows=m,B.numDirectionalShadows=D,B.numPointShadows=R,B.numSpotShadows=v,B.numSpotMaps=w,B.numLightProbes=I,i.version=wy++)}function l(c,u){let h=0,f=0,d=0,m=0,M=0,g=0,x=u.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let E=c[y];if(E.isSunLight){let D=i.sun[h];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(x),h++}else if(E.isDirectionalLight){let D=i.directional[f];D.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),f++}else if(E.isSpotLight){let D=i.spot[m];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),m++}else if(E.isRectAreaLight){let D=i.rectArea[M];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let D=i.point[d];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(x),d++}else if(E.isHemisphereLight){let D=i.hemi[g];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function Cp(n){let e=new Ry(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cp(n),e.set(s,[o])):r>=a.length?(o=new Cp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`,Ly=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Dy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Pp=new Tt,no=new z,Lh=new z;function Ny(n,e,t){let i=new Zi,s=new pe,r=new pe,a=new Ut,o=new Nl,l=new Ul,c={},u=t.maxTextureSize,h={[Qi]:ln,[ln]:Qi,[yn]:yn},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Py,fragmentShader:Iy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Jt;m.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let x=this.type;this.render=function(R,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===Zl&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ka);let O=n.getRenderTarget(),I=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ri),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=x!==this.type;k&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=R.length;N<X;N++){let j=R[N],J=j.shadow;if(J===void 0){Ye("WebGLShadowMap:",j,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let fe=J.getFrameExtents();s.multiply(fe),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,J.mapSize.y=r.y));let te=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=te,J.map===null||k===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===_r){if(j.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Ht(s.x,s.y,{format:es,type:Kt,minFilter:_n,magFilter:_n,generateMipmaps:!1}),J.map.texture.name=j.name+".shadowMap",J.map.depthTexture=new Ai(s.x,s.y,Bn),J.map.depthTexture.name=j.name+".shadowMapDepth",J.map.depthTexture.format=Ti,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=nn,J.map.depthTexture.magFilter=nn}else j.isPointLight?(J.map=new so(s.x),J.map.depthTexture=new xa(s.x,Zn)):(J.map=new Ht(s.x,s.y),J.map.depthTexture=new Ai(s.x,s.y,Zn)),J.map.depthTexture.name=j.name+".shadowMap",J.map.depthTexture.format=Ti,this.type===ka?(J.map.depthTexture.compareFunction=te?xh:gh,J.map.depthTexture.minFilter=_n,J.map.depthTexture.magFilter=_n):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=nn,J.map.depthTexture.magFilter=nn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let le=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();j.isPointLight!==!0&&J.updateMatrices(j,w);let de=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let De=0;De<le;De++){let ze=J.getCamera(De);if(j.isPointLight){let ae=J.camera,Re=J.matrix,Pe=j.distance||ae.far;Pe!==ae.far&&(ae.far=Pe,ae.updateProjectionMatrix()),no.setFromMatrixPosition(j.matrixWorld),ae.position.copy(no),Lh.copy(ae.position),Lh.add(Ly[De]),ae.up.copy(Dy[De]),ae.lookAt(Lh),ae.updateMatrixWorld(),Re.makeTranslation(-no.x,-no.y,-no.z),Pp.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Pp,ae.coordinateSystem,ae.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,De),n.clear();else{De===0&&(n.setRenderTarget(J.map),n.clear());let ae=J.getViewport(De);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),F.viewport(a)}i=J.getFrustum(De),E(v,w,ze,j,de,this.type)}J.isPointLightShadow!==!0&&this.type===_r&&y(J,w),J.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(O,I,B)};function y(R,v){let w=e.update(M);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new Ht(s.x,s.y,{format:es,type:Kt}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(v,null,w,f,M,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(v,null,w,d,M,null)}function A(R,v,w,O){let I=null,B=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)I=B;else if(I=w.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=I.uuid,k=v.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let X=N[k];X===void 0&&(X=I.clone(),N[k]=X,v.addEventListener("dispose",D)),I=X}if(I.visible=v.visible,I.wireframe=v.wireframe,O===_r?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:h[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=n.properties.get(I);F.light=w}return I}function E(R,v,w,O,I,B){if(R.visible===!1)return;if(R.layers.test(I)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&B===_r)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let N=e.update(R),X=R.material;if(Array.isArray(X)){let j=N.groups;for(let J=0,fe=j.length;J<fe;J++){let te=j[J],le=X[te.materialIndex];if(le&&le.visible){let de=A(R,le,O,B);R.onBeforeShadow(n,R,v,w,N,de,te),n.renderBufferDirect(w,null,N,de,R,te),R.onAfterShadow(n,R,v,w,N,de,te)}}}else if(X.visible){let j=A(R,X,O,B);R.onBeforeShadow(n,R,v,w,N,j,null),n.renderBufferDirect(w,null,N,j,R,null),R.onAfterShadow(n,R,v,w,N,j,null)}}let k=R.children;for(let N=0,X=k.length;N<X;N++)E(k[N],v,w,O,I,B)}function D(R){R.target.removeEventListener("dispose",D);for(let w in c){let O=c[w],I=R.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function Uy(n,e){function t(){let p=!1,_=new Ut,b=null,L=new Ut(0,0,0,0);return{setMask:function(C){b!==C&&!p&&(n.colorMask(C,C,C,C),b=C)},setLocked:function(C){p=C},setClear:function(C,U,W,ee,Z){Z===!0&&(C*=ee,U*=ee,W*=ee),_.set(C,U,W,ee),L.equals(_)===!1&&(n.clearColor(C,U,W,ee),L.copy(_))},reset:function(){p=!1,b=null,L.set(-1,0,0,0)}}}function i(){let p=!1,_=!1,b=null,L=null,C=null;return{setReversed:function(U){if(_!==U){let W=e.get("EXT_clip_control");U?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),_=U;let ee=C;C=null,this.setClear(ee)}},getReversed:function(){return _},setTest:function(U){U?Te(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(U){b!==U&&!p&&(n.depthMask(U),b=U)},setFunc:function(U){if(_&&(U=jf[U]),L!==U){switch(U){case hl:n.depthFunc(n.NEVER);break;case dl:n.depthFunc(n.ALWAYS);break;case fl:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case pl:n.depthFunc(n.EQUAL);break;case ml:n.depthFunc(n.GEQUAL);break;case gl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}L=U}},setLocked:function(U){p=U},setClear:function(U){C!==U&&(C=U,_&&(U=1-U),n.clearDepth(U))},reset:function(){p=!1,b=null,L=null,C=null,_=!1}}}function s(){let p=!1,_=null,b=null,L=null,C=null,U=null,W=null,ee=null,Z=null;return{setTest:function(ue){p||(ue?Te(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(ue){_!==ue&&!p&&(n.stencilMask(ue),_=ue)},setFunc:function(ue,Ae,he){(b!==ue||L!==Ae||C!==he)&&(n.stencilFunc(ue,Ae,he),b=ue,L=Ae,C=he)},setOp:function(ue,Ae,he){(U!==ue||W!==Ae||ee!==he)&&(n.stencilOp(ue,Ae,he),U=ue,W=Ae,ee=he)},setLocked:function(ue){p=ue},setClear:function(ue){Z!==ue&&(n.clearStencil(ue),Z=ue)},reset:function(){p=!1,_=null,b=null,L=null,C=null,U=null,W=null,ee=null,Z=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],M=null,g=!1,x=null,y=null,A=null,E=null,D=null,R=null,v=null,w=new Ve(0,0,0),O=0,I=!1,B=null,F=null,k=null,N=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,fe=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(te)[1]),J=fe>=1):te.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),J=fe>=2);let le=null,de={},De=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),ae=new Ut().fromArray(De),Re=new Ut().fromArray(ze);function Pe(p,_,b,L){let C=new Uint8Array(4),U=n.createTexture();n.bindTexture(p,U),n.texParameteri(p,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(p,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let W=0;W<b;W++)p===n.TEXTURE_3D||p===n.TEXTURE_2D_ARRAY?n.texImage3D(_,0,n.RGBA,1,1,L,0,n.RGBA,n.UNSIGNED_BYTE,C):n.texImage2D(_+W,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,C);return U}let Ge={};Ge[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),a.setFunc(sr),Ie(!1),ye(sh),Te(n.CULL_FACE),xe(Ri);function Te(p){u[p]!==!0&&(n.enable(p),u[p]=!0)}function se(p){u[p]!==!1&&(n.disable(p),u[p]=!1)}function We(p,_){return f[p]!==_?(n.bindFramebuffer(p,_),f[p]=_,p===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_),p===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_),!0):!1}function Xe(p,_){let b=m,L=!1;if(p){b=d.get(_),b===void 0&&(b=[],d.set(_,b));let C=p.textures;if(b.length!==C.length||b[0]!==n.COLOR_ATTACHMENT0){for(let U=0,W=C.length;U<W;U++)b[U]=n.COLOR_ATTACHMENT0+U;b.length=C.length,L=!0}}else b[0]!==n.BACK&&(b[0]=n.BACK,L=!0);L&&n.drawBuffers(b)}function it(p){return M!==p?(n.useProgram(p),M=p,!0):!1}let st={[ws]:n.FUNC_ADD,[bf]:n.FUNC_SUBTRACT,[Mf]:n.FUNC_REVERSE_SUBTRACT};st[Sf]=n.MIN,st[Ef]=n.MAX;let ne={[Tf]:n.ZERO,[wf]:n.ONE,[Af]:n.SRC_COLOR,[oh]:n.SRC_ALPHA,[Df]:n.SRC_ALPHA_SATURATE,[If]:n.DST_COLOR,[Cf]:n.DST_ALPHA,[Rf]:n.ONE_MINUS_SRC_COLOR,[lh]:n.ONE_MINUS_SRC_ALPHA,[Lf]:n.ONE_MINUS_DST_COLOR,[Pf]:n.ONE_MINUS_DST_ALPHA,[Nf]:n.CONSTANT_COLOR,[Uf]:n.ONE_MINUS_CONSTANT_COLOR,[Ff]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(p,_,b,L,C,U,W,ee,Z,ue){if(p===Ri){g===!0&&(se(n.BLEND),g=!1);return}if(g===!1&&(Te(n.BLEND),g=!0),p!==yf){if(p!==x||ue!==I){if((y!==ws||D!==ws)&&(n.blendEquation(n.FUNC_ADD),y=ws,D=ws),ue)switch(p){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFunc(n.ONE,n.ONE);break;case rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",p);break}else switch(p){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rh:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",p);break}A=null,E=null,R=null,v=null,w.set(0,0,0),O=0,x=p,I=ue}return}C=C||_,U=U||b,W=W||L,(_!==y||C!==D)&&(n.blendEquationSeparate(st[_],st[C]),y=_,D=C),(b!==A||L!==E||U!==R||W!==v)&&(n.blendFuncSeparate(ne[b],ne[L],ne[U],ne[W]),A=b,E=L,R=U,v=W),(ee.equals(w)===!1||Z!==O)&&(n.blendColor(ee.r,ee.g,ee.b,Z),w.copy(ee),O=Z),x=p,I=!1}function _e(p,_){p.side===yn?se(n.CULL_FACE):Te(n.CULL_FACE);let b=p.side===ln;_&&(b=!b),Ie(b),p.blending===vr&&p.transparent===!1?xe(Ri):xe(p.blending,p.blendEquation,p.blendSrc,p.blendDst,p.blendEquationAlpha,p.blendSrcAlpha,p.blendDstAlpha,p.blendColor,p.blendAlpha,p.premultipliedAlpha),a.setFunc(p.depthFunc),a.setTest(p.depthTest),a.setMask(p.depthWrite),r.setMask(p.colorWrite);let L=p.stencilWrite;o.setTest(L),L&&(o.setMask(p.stencilWriteMask),o.setFunc(p.stencilFunc,p.stencilRef,p.stencilFuncMask),o.setOp(p.stencilFail,p.stencilZFail,p.stencilZPass)),Oe(p.polygonOffset,p.polygonOffsetFactor,p.polygonOffsetUnits),p.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(p){B!==p&&(p?n.frontFace(n.CW):n.frontFace(n.CCW),B=p)}function ye(p){p!==_f?(Te(n.CULL_FACE),p!==F&&(p===sh?n.cullFace(n.BACK):p===vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),F=p}function Ke(p){p!==k&&(J&&n.lineWidth(p),k=p)}function Oe(p,_,b){p?(Te(n.POLYGON_OFFSET_FILL),(N!==_||X!==b)&&(N=_,X=b,a.getReversed()&&(_=-_,b=-b),n.polygonOffset(_,b))):se(n.POLYGON_OFFSET_FILL)}function lt(p){p?Te(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function ct(p){p===void 0&&(p=n.TEXTURE0+j-1),le!==p&&(n.activeTexture(p),le=p)}function gt(p,_,b){b===void 0&&(le===null?b=n.TEXTURE0+j-1:b=le);let L=de[b];L===void 0&&(L={type:void 0,texture:void 0},de[b]=L),(L.type!==p||L.texture!==_)&&(le!==b&&(n.activeTexture(b),le=b),n.bindTexture(p,_||Ge[p]),L.type=p,L.texture=_)}function G(){let p=de[le];p!==void 0&&p.type!==void 0&&(n.bindTexture(p.type,null),p.type=void 0,p.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(p){Je("WebGLState:",p)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(p){Je("WebGLState:",p)}}function at(){try{n.texSubImage2D(...arguments)}catch(p){Je("WebGLState:",p)}}function Se(){try{n.texSubImage3D(...arguments)}catch(p){Je("WebGLState:",p)}}function Dt(){try{n.compressedTexSubImage2D(...arguments)}catch(p){Je("WebGLState:",p)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(p){Je("WebGLState:",p)}}function Ze(){try{n.texStorage2D(...arguments)}catch(p){Je("WebGLState:",p)}}function P(){try{n.texStorage3D(...arguments)}catch(p){Je("WebGLState:",p)}}function S(){try{n.texImage2D(...arguments)}catch(p){Je("WebGLState:",p)}}function $(){try{n.texImage3D(...arguments)}catch(p){Je("WebGLState:",p)}}function me(p){return h[p]!==void 0?h[p]:n.getParameter(p)}function ce(p,_){h[p]!==_&&(n.pixelStorei(p,_),h[p]=_)}function ge(p){ae.equals(p)===!1&&(n.scissor(p.x,p.y,p.z,p.w),ae.copy(p))}function be(p){Re.equals(p)===!1&&(n.viewport(p.x,p.y,p.z,p.w),Re.copy(p))}function re(p,_){let b=c.get(_);b===void 0&&(b=new WeakMap,c.set(_,b));let L=b.get(p);L===void 0&&(L=n.getUniformBlockIndex(_,p.name),n.uniformBlockBinding(_,L,L),b.set(p,L))}function oe(p,_,b){let C=c.get(_).get(p);l[C]!==b&&(n.bindBufferBase(n.UNIFORM_BUFFER,C,b),l[C]=b)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},le=null,de={},f={},l={},d=new WeakMap,m=[],M=null,g=!1,x=null,y=null,A=null,E=null,D=null,R=null,v=null,w=new Ve(0,0,0),O=0,I=!1,B=null,F=null,k=null,N=null,X=null,ae.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:se,bindFramebuffer:We,drawBuffers:Xe,useProgram:it,setBlending:xe,setMaterial:_e,setFlipSided:Ie,setCullFace:ye,setLineWidth:Ke,setPolygonOffset:Oe,setScissorTest:lt,activeTexture:ct,bindTexture:gt,unbindTexture:G,compressedTexImage2D:Lt,compressedTexImage3D:rt,texImage2D:S,texImage3D:$,pixelStorei:ce,getParameter:me,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:Ze,texStorage3D:P,texSubImage2D:at,texSubImage3D:Se,compressedTexSubImage2D:Dt,compressedTexSubImage3D:ke,scissor:ge,viewport:be,reset:ve}}function Fy(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,M=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return g?new OffscreenCanvas(P,S):ra("canvas")}function y(P,S,$){let me=1,ce=Ze(P);if((ce.width>$||ce.height>$)&&(me=$/Math.max(ce.width,ce.height)),me<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let ge=Math.floor(me*ce.width),be=Math.floor(me*ce.height);f===void 0&&(f=x(ge,be));let re=S?x(ge,be):f;return re.width=ge,re.height=be,re.getContext("2d").drawImage(P,0,0,ge,be),Ye("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ge+"x"+be+")."),re}else return"data"in P&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function A(P){return P.generateMipmaps}function E(P){n.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(P,S,$,me,ce,ge=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let be;me&&(be=e.get("EXT_texture_norm16"),be||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=S;if(S===n.RED&&($===n.FLOAT&&(re=n.R32F),$===n.HALF_FLOAT&&(re=n.R16F),$===n.UNSIGNED_BYTE&&(re=n.R8),$===n.UNSIGNED_SHORT&&be&&(re=be.R16_EXT),$===n.SHORT&&be&&(re=be.R16_SNORM_EXT)),S===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.R8UI),$===n.UNSIGNED_SHORT&&(re=n.R16UI),$===n.UNSIGNED_INT&&(re=n.R32UI),$===n.BYTE&&(re=n.R8I),$===n.SHORT&&(re=n.R16I),$===n.INT&&(re=n.R32I)),S===n.RG&&($===n.FLOAT&&(re=n.RG32F),$===n.HALF_FLOAT&&(re=n.RG16F),$===n.UNSIGNED_BYTE&&(re=n.RG8),$===n.UNSIGNED_SHORT&&be&&(re=be.RG16_EXT),$===n.SHORT&&be&&(re=be.RG16_SNORM_EXT)),S===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RG8UI),$===n.UNSIGNED_SHORT&&(re=n.RG16UI),$===n.UNSIGNED_INT&&(re=n.RG32UI),$===n.BYTE&&(re=n.RG8I),$===n.SHORT&&(re=n.RG16I),$===n.INT&&(re=n.RG32I)),S===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RGB8UI),$===n.UNSIGNED_SHORT&&(re=n.RGB16UI),$===n.UNSIGNED_INT&&(re=n.RGB32UI),$===n.BYTE&&(re=n.RGB8I),$===n.SHORT&&(re=n.RGB16I),$===n.INT&&(re=n.RGB32I)),S===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),$===n.UNSIGNED_INT&&(re=n.RGBA32UI),$===n.BYTE&&(re=n.RGBA8I),$===n.SHORT&&(re=n.RGBA16I),$===n.INT&&(re=n.RGBA32I)),S===n.RGB&&($===n.UNSIGNED_SHORT&&be&&(re=be.RGB16_EXT),$===n.SHORT&&be&&(re=be.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),S===n.RGBA){let oe=ge?sa:ht.getTransfer(ce);$===n.FLOAT&&(re=n.RGBA32F),$===n.HALF_FLOAT&&(re=n.RGBA16F),$===n.UNSIGNED_BYTE&&(re=oe===vt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&be&&(re=be.RGBA16_EXT),$===n.SHORT&&be&&(re=be.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(P,S){let $;return P?S===null||S===Zn||S===Rs?$=n.DEPTH24_STENCIL8:S===Bn?$=n.DEPTH32F_STENCIL8:S===br&&($=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zn||S===Rs?$=n.DEPTH_COMPONENT24:S===Bn?$=n.DEPTH_COMPONENT32F:S===br&&($=n.DEPTH_COMPONENT16),$}function w(P,S){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function O(P){let S=new WeakRef(P);i.get(P).__ref=S,m.add(S),M.register(P,S,S)}function I(P){let S=i.get(P).__ref;S!==void 0&&(m.delete(S),M.unregister(S))}function B(P){k(P.target)}function F(P){N(P.target)}function k(P){P.removeEventListener("dispose",B),I(P),j(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function N(P){P.removeEventListener("dispose",F),I(P),fe(P)}function X(){for(let P of m){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):k(S))}m.clear(),h.clear()}function j(P){let S=i.get(P);if(S.__webglInit===void 0)return;let $=P.source,me=d.get($);if(me){let ce=me[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&J(P),Object.keys(me).length===0&&d.delete($)}i.remove(P)}function J(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let $=P.source,me=d.get($);delete me[S.__cacheKey],a.memory.textures--}function fe(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&k($),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(S.__webglFramebuffer[ce]))for(let ge=0;ge<S.__webglFramebuffer[ce].length;ge++)n.deleteFramebuffer(S.__webglFramebuffer[ce][ge]);else n.deleteFramebuffer(S.__webglFramebuffer[ce]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ce])}else{if(Array.isArray(S.__webglFramebuffer))for(let ce=0;ce<S.__webglFramebuffer.length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[ce]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ce=0;ce<S.__webglColorRenderbuffer.length;ce++)S.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ce]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let me=P.textures;for(let ce=0,ge=me.length;ce<ge;ce++){let be=i.get(me[ce]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),a.memory.textures--),i.remove(me[ce])}i.remove(P)}let te=0;function le(){te=0}function de(){return te}function De(P){te=P}function ze(){let P=te;return P>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,P}function ae(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Re(P,S){let $=i.get(P);if(P.isVideoTexture&&Dt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let me=P.image;if(me===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{_e($,P,S);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+S)}function Pe(P,S){let $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){_e($,P,S);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+S)}function Ge(P,S){let $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){_e($,P,S);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+S)}function Te(P,S){let $=i.get(P);if(P.version>0&&$.__version!==P.version){Ie($,P,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+S)}let se={[Ms]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},We={[nn]:n.NEAREST,[zf]:n.NEAREST_MIPMAP_NEAREST,[Za]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[jl]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},Xe={[Wf]:n.NEVER,[_h]:n.ALWAYS,[Xf]:n.LESS,[gh]:n.LEQUAL,[qf]:n.EQUAL,[xh]:n.GEQUAL,[$f]:n.GREATER,[Zf]:n.NOTEQUAL};function it(P,S){if(S.type===Bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===_n||S.magFilter===jl||S.magFilter===Za||S.magFilter===Ci||S.minFilter===_n||S.minFilter===jl||S.minFilter===Za||S.minFilter===Ci)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,se[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,se[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,se[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,We[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,We[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Xe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==Za&&S.minFilter!==Ci||S.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function st(P,S){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",B),O(S));let me=S.source,ce=d.get(me);ce===void 0&&(ce={},d.set(me,ce));let ge=ae(S);if(ge!==P.__cacheKey){ce[ge]===void 0&&(ce[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ce[ge].usedTimes++;let be=ce[P.__cacheKey];be!==void 0&&(ce[P.__cacheKey].usedTimes--,be.usedTimes===0&&J(S)),P.__cacheKey=ge,P.__webglTexture=ce[ge].texture}return $}function ne(P,S,$){return Math.floor(Math.floor(P/$)/S)}function xe(P,S,$,me){let ge=P.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,$,me,S.data);else{ge.sort((p,_)=>p.start-_.start);let be=0;for(let p=1;p<ge.length;p++){let _=ge[be],b=ge[p],L=_.start+_.count,C=ne(b.start,S.width,4),U=ne(_.start,S.width,4);b.start<=L+1&&C===U&&ne(b.start+b.count-1,S.width,4)===C?_.count=Math.max(_.count,b.start+b.count-_.start):(++be,ge[be]=b)}ge.length=be+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let p=0,_=ge.length;p<_;p++){let b=ge[p],L=Math.floor(b.start/4),C=Math.ceil(b.count/4),U=L%S.width,W=Math.floor(L/S.width),ee=C,Z=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,U,W,ee,Z,$,me,S.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function _e(P,S,$){let me=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(me=n.TEXTURE_3D);let ce=st(P,S),ge=S.source;t.bindTexture(me,P.__webglTexture,n.TEXTURE0+$);let be=i.get(ge);if(ge.version!==be.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let Z=ht.getPrimaries(ht.workingColorSpace),ue=S.colorSpace===Ii?null:ht.getPrimaries(S.colorSpace),Ae=S.colorSpace===Ii||Z===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let oe=y(S.image,!1,s.maxTextureSize);oe=ke(S,oe);let ve=r.convert(S.format,S.colorSpace),p=r.convert(S.type),_=R(S.internalFormat,ve,p,S.normalized,S.colorSpace,S.isVideoTexture);it(me,S);let b,L=S.mipmaps,C=S.isVideoTexture!==!0,U=be.__version===void 0||ce===!0,W=ge.dataReady,ee=w(S,oe);if(S.isDepthTexture)_=v(S.format===Pi,S.type),U&&(C?t.texStorage2D(n.TEXTURE_2D,1,_,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,_,oe.width,oe.height,0,ve,p,null));else if(S.isDataTexture)if(L.length>0){C&&U&&t.texStorage2D(n.TEXTURE_2D,ee,_,L[0].width,L[0].height);for(let Z=0,ue=L.length;Z<ue;Z++)b=L[Z],C?W&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,b.width,b.height,ve,p,b.data):t.texImage2D(n.TEXTURE_2D,Z,_,b.width,b.height,0,ve,p,b.data);S.generateMipmaps=!1}else C?(U&&t.texStorage2D(n.TEXTURE_2D,ee,_,oe.width,oe.height),W&&xe(S,oe,ve,p)):t.texImage2D(n.TEXTURE_2D,0,_,oe.width,oe.height,0,ve,p,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){C&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ee,_,L[0].width,L[0].height,oe.depth);for(let Z=0,ue=L.length;Z<ue;Z++)if(b=L[Z],S.format!==Yn)if(ve!==null)if(C){if(W)if(S.layerUpdates.size>0){let Ae=Th(b.width,b.height,S.format,S.type);for(let he of S.layerUpdates){let $e=b.data.subarray(he*Ae/b.data.BYTES_PER_ELEMENT,(he+1)*Ae/b.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,he,b.width,b.height,1,ve,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,b.width,b.height,oe.depth,ve,b.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,_,b.width,b.height,oe.depth,0,b.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,b.width,b.height,oe.depth,ve,p,b.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,_,b.width,b.height,oe.depth,0,ve,p,b.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{C&&U&&t.texStorage2D(n.TEXTURE_2D,ee,_,L[0].width,L[0].height);for(let Z=0,ue=L.length;Z<ue;Z++)b=L[Z],S.format!==Yn?ve!==null?C?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,b.width,b.height,ve,b.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,_,b.width,b.height,0,b.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?W&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,b.width,b.height,ve,p,b.data):t.texImage2D(n.TEXTURE_2D,Z,_,b.width,b.height,0,ve,p,b.data)}else if(S.isDataArrayTexture)if(C){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ee,_,oe.width,oe.height,oe.depth),W)if(S.layerUpdates.size>0){let Z=Th(oe.width,oe.height,S.format,S.type);for(let ue of S.layerUpdates){let Ae=oe.data.subarray(ue*Z/oe.data.BYTES_PER_ELEMENT,(ue+1)*Z/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,oe.width,oe.height,1,ve,p,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ve,p,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,_,oe.width,oe.height,oe.depth,0,ve,p,oe.data);else if(S.isData3DTexture)C?(U&&t.texStorage3D(n.TEXTURE_3D,ee,_,oe.width,oe.height,oe.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ve,p,oe.data)):t.texImage3D(n.TEXTURE_3D,0,_,oe.width,oe.height,oe.depth,0,ve,p,oe.data);else if(S.isFramebufferTexture){if(U)if(C)t.texStorage2D(n.TEXTURE_2D,ee,_,oe.width,oe.height);else{let Z=oe.width,ue=oe.height;for(let Ae=0;Ae<ee;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,_,Z,ue,0,ve,p,null),Z>>=1,ue>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let Z=n.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),oe.parentNode!==Z){Z.appendChild(oe),h.add(S),Z.onpaint=ue=>{let Ae=ue.changedElements;for(let he of h)Ae.includes(he.image)&&(he.needsUpdate=!0)},Z.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{let Ae=n.RGBA,he=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ae,he,$e,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(L.length>0){if(C&&U){let Z=Ze(L[0]);t.texStorage2D(n.TEXTURE_2D,ee,_,Z.width,Z.height)}for(let Z=0,ue=L.length;Z<ue;Z++)b=L[Z],C?W&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,ve,p,b):t.texImage2D(n.TEXTURE_2D,Z,_,ve,p,b);S.generateMipmaps=!1}else if(C){if(U){let Z=Ze(oe);t.texStorage2D(n.TEXTURE_2D,ee,_,Z.width,Z.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,p,oe)}else t.texImage2D(n.TEXTURE_2D,0,_,ve,p,oe);A(S)&&S.mipmapsAutoUpdate===!0&&E(me),be.__version=ge.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ie(P,S,$){if(S.image.length!==6)return;let me=st(P,S),ce=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+$);let ge=i.get(ce);if(ce.version!==ge.__version||me===!0){t.activeTexture(n.TEXTURE0+$);let be=ht.getPrimaries(ht.workingColorSpace),re=S.colorSpace===Ii?null:ht.getPrimaries(S.colorSpace),oe=S.colorSpace===Ii||be===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ve=S.isCompressedTexture||S.image[0].isCompressedTexture,p=S.image[0]&&S.image[0].isDataTexture,_=[];for(let he=0;he<6;he++)!ve&&!p?_[he]=y(S.image[he],!0,s.maxCubemapSize):_[he]=p?S.image[he].image:S.image[he],_[he]=ke(S,_[he]);let b=_[0],L=r.convert(S.format,S.colorSpace),C=r.convert(S.type),U=R(S.internalFormat,L,C,S.normalized,S.colorSpace),W=S.isVideoTexture!==!0,ee=ge.__version===void 0||me===!0,Z=ce.dataReady,ue=w(S,b);it(n.TEXTURE_CUBE_MAP,S);let Ae;if(S.isDepthTexture){if(U=v(S.format===Pi,S.type),ee)if(W)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,b.width,b.height);else for(let he=0;he<6;he++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,U,b.width,b.height,0,L,C,null)}else if(ve){W&&ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,U,b.width,b.height);for(let he=0;he<6;he++){Ae=_[he].mipmaps;for(let $e=0;$e<Ae.length;$e++){let nt=Ae[$e];S.format!==Yn?L!==null?W?Z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,$e,0,0,nt.width,nt.height,L,nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,$e,U,nt.width,nt.height,0,nt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,$e,0,0,nt.width,nt.height,L,C,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,$e,U,nt.width,nt.height,0,L,C,nt.data)}}}else{if(Ae=S.mipmaps,W&&ee){Ae.length>0&&ue++;let he=Ze(_[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,U,he.width,he.height)}for(let he=0;he<6;he++)if(p){W?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,_[he].width,_[he].height,L,C,_[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,U,_[he].width,_[he].height,0,L,C,_[he].data);for(let $e=0;$e<Ae.length;$e++){let Nt=Ae[$e].image[he].image;W?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,$e+1,0,0,Nt.width,Nt.height,L,C,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,$e+1,U,Nt.width,Nt.height,0,L,C,Nt.data)}}else{W?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,L,C,_[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,U,L,C,_[he]);for(let $e=0;$e<Ae.length;$e++){let nt=Ae[$e];W?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,$e+1,0,0,L,C,nt.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,$e+1,U,L,C,nt.image[he])}}}A(S)&&S.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ge.__version=ce.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ye(P,S,$,me,ce,ge){let be=r.convert($.format,$.colorSpace),re=r.convert($.type),oe=R($.internalFormat,be,re,$.normalized,$.colorSpace),ve=i.get(S),p=i.get($);if(p.__renderTarget=S,!ve.__hasExternalTextures){let _=Math.max(1,S.width>>ge),b=Math.max(1,S.height>>ge);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ge,oe,_,b,S.depth,0,be,re,null):t.texImage2D(ce,ge,oe,_,b,0,be,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Se(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ce,p.__webglTexture,0,at(S)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ce,p.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(P,S,$){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let me=S.depthTexture,ce=me&&me.isDepthTexture?me.type:null,ge=v(S.stencilBuffer,ce),be=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(S),ge,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(S),ge,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ge,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,P)}else{let me=S.textures;for(let ce=0;ce<me.length;ce++){let ge=me[ce],be=r.convert(ge.format,ge.colorSpace),re=r.convert(ge.type),oe=R(ge.internalFormat,be,re,ge.normalized,ge.colorSpace);Se(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(S),oe,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(S),oe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,oe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(P,S,$){let me=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(S.depthTexture);ce.__renderTarget=S;let ge=me?S.depthTexture.image[0]:S.depthTexture.image;(!ce.__webglTexture||ge.width!==S.width||ge.height!==S.height)&&(ge.width=S.width,ge.height=S.height,S.depthTexture.needsUpdate=!0),me?Te(S.depthTexture,0):Re(S.depthTexture,0);let be=ce.__webglTexture,re=at(S),oe=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,ve=S.depthTexture.format===Pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ti)Se(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,oe,be,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ve,oe,be,0);else if(S.depthTexture.format===Pi)Se(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,oe,be,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ve,oe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(P){let S=i.get(P),$=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let me=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),me){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,me.removeEventListener("dispose",ce)};me.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=me}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let me=0;me<6;me++)Oe(S.__webglFramebuffer[me],P,me);else P.texture.mipmaps.length>0?Oe(S.__webglFramebuffer[0],P,0):Oe(S.__webglFramebuffer,P,0);else if($){S.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[me]),S.__webglDepthbuffer[me]===void 0)S.__webglDepthbuffer[me]=n.createRenderbuffer(),Ke(S.__webglDepthbuffer[me],P,!1);else{let ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ge)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ke(S.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(P,S,$){let me=i.get(P);S!==void 0&&ye(me.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&lt(P)}function gt(P){let S=P.texture,$=i.get(P),me=i.get(S);P.addEventListener("dispose",F),O(P);let ce=P.textures,ge=P.isWebGLCubeRenderTarget===!0,be=ce.length>1;if(be||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=S.version,a.memory.textures++),ge){$.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps.length>0){$.__webglFramebuffer[re]=[];for(let oe=0;oe<S.mipmaps.length;oe++)$.__webglFramebuffer[re][oe]=n.createFramebuffer()}else $.__webglFramebuffer[re]=n.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)$.__webglFramebuffer[re]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(be)for(let re=0,oe=ce.length;re<oe;re++){let ve=i.get(ce[re]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Se(P)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let re=0;re<ce.length;re++){let oe=ce[re];$.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[re]);let ve=r.convert(oe.format,oe.colorSpace),p=r.convert(oe.type),_=R(oe.internalFormat,ve,p,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),b=at(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,b,_,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,$.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke($.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),it(n.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)ye($.__webglFramebuffer[re][oe],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else ye($.__webglFramebuffer[re],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);A(S)?E(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(be){for(let re=0,oe=ce.length;re<oe;re++){let ve=ce[re],p=i.get(ve),_=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_,p.__webglTexture),it(_,ve),ye($.__webglFramebuffer,P,ve,n.COLOR_ATTACHMENT0+re,_,0),A(ve)&&E(_)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,me.__webglTexture),it(re,S),S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)ye($.__webglFramebuffer[oe],P,S,n.COLOR_ATTACHMENT0,re,oe);else ye($.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,re,0);A(S)?E(re):S.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&lt(P)}function G(P){let S=P.textures;for(let $=0,me=S.length;$<me;$++){let ce=S[$];if(A(ce)&&ce.mipmapsAutoUpdate===!0){let ge=D(P),be=i.get(ce).__webglTexture;t.bindTexture(ge,be),E(ge),t.unbindTexture()}}}let Lt=[];function rt(P){if(P.samples>0){if(Se(P)===!1){let S=P.textures,$=P.width,me=P.height,ce=n.COLOR_BUFFER_BIT,ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(P),re=S.length>1;if(re)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let p=i.get(S[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,p,0)}n.blitFramebuffer(0,0,$,me,0,0,$,me,ce,n.NEAREST),l===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Lt.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let p=i.get(S[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,p,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function at(P){return Math.min(s.maxSamples,P.samples)}function Se(P){let S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Dt(P){let S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function ke(P,S){let $=P.colorSpace,me=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==ia&&$!==Ii&&(ht.getTransfer($)===vt?(me!==Yn||ce!==bn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",$)),S}function Ze(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=le,this.getTextureUnits=de,this.setTextureUnits=De,this.setTexture2D=Re,this.setTexture2DArray=Pe,this.setTexture3D=Ge,this.setTextureCube=Te,this.rebindTextures=ct,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Se,this.dispose=X}function Oy(n,e){function t(i,s=Ii){let r,a=ht.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uh)return n.BYTE;if(i===hh)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===Zn)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Kt)return n.HALF_FLOAT;if(i===ph)return n.ALPHA;if(i===mh)return n.RGB;if(i===Yn)return n.RGBA;if(i===Ti)return n.DEPTH_COMPONENT;if(i===Pi)return n.DEPTH_STENCIL;if(i===nc)return n.RED;if(i===ic)return n.RED_INTEGER;if(i===es)return n.RG;if(i===sc)return n.RG_INTEGER;if(i===rc)return n.RGBA_INTEGER;if(i===Ya||i===Ja||i===Ka||i===ja)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===oc||i===lc||i===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===hc||i===dc||i===fc||i===pc||i===Qa||i===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===hc)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fc)return r.COMPRESSED_R11_EAC;if(i===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qa)return r.COMPRESSED_RG11_EAC;if(i===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gc||i===xc||i===_c||i===vc||i===yc||i===bc||i===Mc||i===Sc||i===Ec||i===Tc||i===wc||i===Ac||i===Rc||i===Cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ec)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pc||i===Ic||i===Lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Pc)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dc||i===Nc||i===eo||i===Uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new _a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new sn({vertexShader:By,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new Ft(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends si{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,M=typeof XRWebGLBinding!="undefined",g=new kh,x={},y=t.getContextAttributes(),A=null,E=null,D=[],R=[],v=new pe,w=null,O=null,I=new pn;I.viewport=new Ut;let B=new pn;B.viewport=new Ut;let F=[I,B],k=new ql,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Re=D[ae];return Re===void 0&&(Re=new lr,D[ae]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(ae){let Re=D[ae];return Re===void 0&&(Re=new lr,D[ae]=Re),Re.getGripSpace()},this.getHand=function(ae){let Re=D[ae];return Re===void 0&&(Re=new lr,D[ae]=Re),Re.getHandSpace()};function j(ae){let Re=R.indexOf(ae.inputSource);if(Re===-1)return;let Pe=D[Re];Pe!==void 0&&(Pe.update(ae.inputSource,ae.frame,c||a),Pe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function J(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",fe);for(let ae=0;ae<D.length;ae++){let Re=R[ae];Re!==null&&(R[ae]=null,D[ae].disconnect(Re))}N=null,X=null,g.reset();for(let ae in x)delete x[ae];if(e.setRenderTarget(A),d=null,f=null,h=null,s=null,E=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),O!==null){let ae=O.camera;ae.fov=O.fov,ae.zoom=O.zoom,ae.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",J),s.addEventListener("inputsourceschange",fe),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ge=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=y.stencil?Pi:Ti,Ge=y.stencil?Rs:Zn);let se={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Ht(f.textureWidth,f.textureHeight,{format:Yn,type:bn,depthTexture:new Ai(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Ht(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function fe(ae){for(let Re=0;Re<ae.removed.length;Re++){let Pe=ae.removed[Re],Ge=R.indexOf(Pe);Ge>=0&&(R[Ge]=null,D[Ge].disconnect(Pe))}for(let Re=0;Re<ae.added.length;Re++){let Pe=ae.added[Re],Ge=R.indexOf(Pe);if(Ge===-1){for(let se=0;se<D.length;se++)if(se>=R.length){R.push(Pe),Ge=se;break}else if(R[se]===null){R[se]=Pe,Ge=se;break}if(Ge===-1)break}let Te=D[Ge];Te&&Te.connect(Pe)}}function te(ae,Re){Re===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Re.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Re=ae.near,Pe=ae.far;g.texture!==null&&(g.depthNear>0&&(Re=g.depthNear),g.depthFar>0&&(Pe=g.depthFar)),k.near=B.near=I.near=Re,k.far=B.far=I.far=Pe,(N!==k.near||X!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),N=k.near,X=k.far),k.layers.mask=ae.layers.mask|6,I.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let Ge=ae.parent,Te=k.cameras;te(k,Ge);for(let se=0;se<Te.length;se++)te(Te[se],Ge);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&ae.isPerspectiveCamera&&(O={camera:ae,fov:ae.fov,zoom:ae.zoom}),le(ae,k,Ge)};function le(ae,Re,Pe){Pe===null?ae.matrix.copy(Re.matrixWorld):(ae.matrix.copy(Pe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Re.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Re.projectionMatrix),ae.projectionMatrixInverse.copy(Re.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=yl*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ae){l=ae,f!==null&&(f.fixedFoveation=ae),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(ae){return x[ae]};let de=null;function De(ae,Re){if(u=Re.getViewerPose(c||a),m=Re,u!==null){let Pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let Ge=!1;Pe.length!==k.cameras.length&&(k.cameras.length=0,Ge=!0);for(let Xe=0;Xe<Pe.length;Xe++){let it=Pe[Xe],st=null;if(d!==null)st=d.getViewport(it);else{let xe=h.getViewSubImage(f,it);st=xe.viewport,Xe===0&&(e.setRenderTargetTextures(E,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(E))}let ne=F[Xe];ne===void 0&&(ne=new pn,ne.layers.enable(Xe),ne.viewport=new Ut,F[Xe]=ne),ne.matrix.fromArray(it.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(it.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(st.x,st.y,st.width,st.height),Xe===0&&(k.matrix.copy(ne.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ge===!0&&k.cameras.push(ne)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=i.getBinding();let Xe=h.getDepthInformation(Pe[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,s.renderState)}if(Te&&Te.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Xe=0;Xe<Pe.length;Xe++){let it=Pe[Xe].camera;if(it){let st=x[it];st||(st=new _a,x[it]=st);let ne=h.getCameraImage(it);st.sourceTexture=ne}}}}for(let Pe=0;Pe<D.length;Pe++){let Ge=R[Pe],Te=D[Pe];Ge!==null&&Te!==void 0&&Te.update(Ge,Re,c||a)}de&&de(ae,Re),Re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Re}),m=null}let ze=new Ip;ze.setAnimationLoop(De),this.setAnimationLoop=function(ae){de=ae},this.dispose=function(){}}},zy=new Tt,Hp=new je;Hp.set(-1,0,0,0,1,0,0,0,1);function Hy(n,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Mh(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,A,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&d(g,x,E)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),M(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,y,A):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===ln&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===ln&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=e.get(x),A=y.envMap,E=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,A){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=A*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ln&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function M(g,x){let y=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(n,e,t,i){let s={},r={};function a(y,A){let E=A.program;i.uniformBlockBinding(y,E,s[y.id])}function o(y,A){let E=s[y.id];E===void 0&&(m(y),E=l(y),s[y.id]=E,y.addEventListener("dispose",g));let D=A.program;i.updateUBOMapping(y,D);let R=e.render.frame;r[y.id]!==R&&(c(y),r[y.id]=R)}function l(y){let A=n.createBuffer(),E=y.__size,D=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,E,D),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],E=y.uniforms,D=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let R=0,v=E.length;R<v;R++){let w=E[R];if(Array.isArray(w))for(let O=0,I=w.length;O<I;O++)u(w[O],R,O,D);else u(w,R,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,A,E,D){if(f(y,A,E,D)===!0){let R=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let O=0;O<v.length;O++){let I=v[O],B=M(I,!0);h(I,y.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,y.__data)}}function h(y,A,E){typeof y=="number"||typeof y=="boolean"?A[E]=y:y.isMatrix3?(A[E]=y.elements[0],A[E+1]=y.elements[1],A[E+2]=y.elements[2],A[E+3]=0,A[E+4]=y.elements[3],A[E+5]=y.elements[4],A[E+6]=y.elements[5],A[E+7]=0,A[E+8]=y.elements[6],A[E+9]=y.elements[7],A[E+10]=y.elements[8],A[E+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-E),E):y.toArray(A,E)}function f(y,A,E,D){let R=y.value,v=A+"_"+E;if(Array.isArray(R)){D[v]===void 0&&(D[v]=[]);let w=D[v],O=!1;for(let I=0;I<R.length;I++)d(R[I],w,I)===!0&&(O=!0);return O}return d(R,D,v)}function d(y,A,E){if(A[E]===void 0)return typeof y=="number"||typeof y=="boolean"?A[E]=y:ArrayBuffer.isView(y)?A[E]=y.slice():A[E]=y.clone(),!0;{let D=A[E];if(typeof y=="number"||typeof y=="boolean"){if(D!==y)return A[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(D.equals(y)===!1)return D.copy(y),!0}}return!1}function m(y){let A=y.uniforms,E=0,D=16;for(let v=0,w=A.length;v<w;v++){let O=Array.isArray(A[v])?A[v]:[A[v]];for(let I=0,B=O.length;I<B;I++){let F=O[I],k=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(A[v])||Array.isArray(F.value),X=E;for(let J=0,fe=k.length;J<fe;J++){let te=k[J],le=M(te,N),de=E%D,De=de%le.boundary,ze=de+De;E+=De,ze!==0&&D-ze<le.storage&&(E+=D-ze),J===0&&(X=E),E+=le.storage}let j=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new j((E-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}let R=E%D;return R>0&&(E+=D-R),y.__size=E,y.__cache={},this}function M(y,A){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(y){let A=y.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function Wy(){return hi===null&&(hi=new fa(Vy,16,16,es,Kt),hi.name="DFG_LUT",hi.minFilter=_n,hi.magFilter=_n,hi.wrapS=ni,hi.wrapT=ni,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var kc=class{constructor(e={}){let{canvas:t=Yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let M=d,g=new Set([rc,sc,ic]),x=new Set([bn,Zn,br,Rs,ec,tc]),y=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},D=null,R=null,v=[],w=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,F=null,k=null,N=null,X=null;this._outputColorSpace=bt;let j=0,J=0,fe=null,te=-1,le=null,de=new Ut,De=new Ut,ze=null,ae=new Ve(0),Re=0,Pe=t.width,Ge=t.height,Te=1,se=null,We=null,Xe=new Ut(0,0,Pe,Ge),it=new Ut(0,0,Pe,Ge),st=!1,ne=new Zi,xe=new wl,_e=!1,Ie=!1,ye=new Tt,Ke=new z,Oe=new Ut,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function gt(){return fe===null?Te:1}let G=i;function Lt(T,H){return t.getContext(T,H)}let rt,at,Se,Dt,ke,Ze,P,S,$,me,ce,ge,be,re,oe,ve,p,_,b,L,C,U,W;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",he,!1),G===null){let H="webgl2";if(G=Lt(H,T),G===null)throw Lt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(T){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Je("WebGLRenderer: "+T.message),T}function ee(){rt=new tv(G),rt.init(),C=new Oy(G,rt),at=new W_(G,rt,e,C),Se=new Uy(G,rt),at.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),k=G.createFramebuffer(),N=G.createFramebuffer(),X=G.createFramebuffer(),Dt=new sv(G),ke=new by,Ze=new Fy(G,rt,Se,ke,at,C,Dt),P=new ev(I),S=new ag(G),U=new G_(G,S),$=new nv(G,S,Dt,U),me=new av(G,$,S,U,Dt),_=new rv(G,at,Ze),oe=new X_(ke),ce=new yy(I,P,rt,at,U,oe),ge=new Hy(I,ke),be=new Sy,re=new Cy(rt),p=new H_(I,P,Se,me,m,l),ve=new Ny(I,me,at),W=new Gy(G,Dt,at,Se),b=new V_(G,rt,Dt),L=new iv(G,rt,Dt),Dt.programs=ce.programs,I.capabilities=at,I.extensions=rt,I.properties=ke,I.renderLists=be,I.shadowMap=ve,I.state=Se,I.info=Dt}M!==bn&&(O=new lv(M,t.width,t.height,o,s,r));let Z=new zh(I,G);this.xr=Z,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(T){T!==void 0&&(Te=T,this.setSize(Pe,Ge,!1))},this.getSize=function(T){return T.set(Pe,Ge)},this.setSize=function(T,H,ie=!0){if(Z.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=T,Ge=H,t.width=Math.floor(T*Te),t.height=Math.floor(H*Te),ie===!0&&(t.style.width=T+"px",t.style.height=H+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Pe*Te,Ge*Te).floor()},this.setDrawingBufferSize=function(T,H,ie){Pe=T,Ge=H,Te=ie,t.width=Math.floor(T*ie),t.height=Math.floor(H*ie),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(M===bn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(de)},this.getViewport=function(T){return T.copy(Xe)},this.setViewport=function(T,H,ie,Y){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,H,ie,Y),Se.viewport(de.copy(Xe).multiplyScalar(gt()).round())},this.getScissor=function(T){return T.copy(it)},this.setScissor=function(T,H,ie,Y){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,H,ie,Y),Se.scissor(De.copy(it).multiplyScalar(gt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(T){Se.setScissorTest(st=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){We=T},this.getClearColor=function(T){return T.copy(p.getClearColor())},this.setClearColor=function(){p.setClearColor(...arguments)},this.getClearAlpha=function(){return p.getClearAlpha()},this.setClearAlpha=function(){p.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,ie=!0){let Y=0;if(T){let K=!1;if(fe!==null){let we=fe.texture.format;K=g.has(we)}if(K){let we=fe.texture.type,Ne=x.has(we),Ee=p.getClearColor(),Le=p.getClearAlpha(),Be=Ee.r,tt=Ee.g,pt=Ee.b;Ne?(y[0]=Be,y[1]=tt,y[2]=pt,y[3]=Le,G.clearBufferuiv(G.COLOR,0,y)):(A[0]=Be,A[1]=tt,A[2]=pt,A[3]=Le,G.clearBufferiv(G.COLOR,0,A))}else Y|=G.COLOR_BUFFER_BIT}H&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",he,!1),p.dispose(),be.dispose(),re.dispose(),Ze.dispose(),ke.dispose(),P.dispose(),me.dispose(),$.dispose(),U.dispose(),W.dispose(),ce.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ad),Z.removeEventListener("sessionend",Rd),ps.stop()};function ue(T){T.preventDefault(),aa("WebGLRenderer: Context Lost."),B=!0}function Ae(){aa("WebGLRenderer: Context Restored."),B=!1;let T=Dt.autoReset,H=ve.enabled,ie=ve.autoUpdate,Y=ve.needsUpdate,K=ve.type;ee(),Dt.autoReset=T,ve.enabled=H,ve.autoUpdate=ie,ve.needsUpdate=Y,ve.type=K}function he(T){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $e(T){let H=T.target;H.removeEventListener("dispose",$e),nt(H)}function nt(T){Nt(T),ke.remove(T)}function Nt(T){let H=ke.get(T).programs;H!==void 0&&(H.forEach(function(ie){ce.releaseProgram(ie)}),T.isShaderMaterial&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,ie,Y,K,we){H===null&&(H=lt);let Ne=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ee=qm(T,H,ie,Y,K);Se.setMaterial(Y,Ne);let Le=ie.index,Be=1;if(Y.wireframe===!0){if(Le=$.getWireframeAttribute(ie),Le===void 0)return;Be=2}let tt=ie.drawRange,pt=ie.attributes.position,Ue=tt.start*Be,mt=(tt.start+tt.count)*Be;we!==null&&(Ue=Math.max(Ue,we.start*Be),mt=Math.min(mt,(we.start+we.count)*Be)),Le!==null?(Ue=Math.max(Ue,0),mt=Math.min(mt,Le.count)):pt!=null&&(Ue=Math.max(Ue,0),mt=Math.min(mt,pt.count));let Vt=mt-Ue;if(Vt<0||Vt===1/0)return;U.setup(K,Y,Ee,ie,Le);let Rt,At=b;if(Le!==null&&(Rt=S.get(Le),At=L,At.setIndex(Rt)),K.isMesh)Y.wireframe===!0?(Se.setLineWidth(Y.wireframeLinewidth*gt()),At.setMode(G.LINES)):At.setMode(G.TRIANGLES);else if(K.isLine){let un=Y.linewidth;un===void 0&&(un=1),Se.setLineWidth(un*gt()),K.isLineSegments?At.setMode(G.LINES):K.isLineLoop?At.setMode(G.LINE_LOOP):At.setMode(G.LINE_STRIP)}else K.isPoints?At.setMode(G.POINTS):K.isSprite&&At.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))At.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let un=K._multiDrawStarts,Fe=K._multiDrawCounts,gn=K._multiDrawCount,yt=Le?S.get(Le).bytesPerElement:1,ms=ke.get(Y).currentProgram.getUniforms();for(let hn=0;hn<gn;hn++)ms.setValue(G,"_gl_DrawID",hn),At.render(un[hn]/yt,Fe[hn])}else if(K.isInstancedMesh)At.renderInstances(Ue,Vt,K.count);else if(ie.isInstancedBufferGeometry){let un=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Fe=Math.min(ie.instanceCount,un);At.renderInstances(Ue,Vt,Fe)}else At.render(Ue,Vt)};function ei(T,H,ie,Y){F!==null&&T.isNodeMaterial&&F.setObject(Y,T),_e===!0&&oe.setState(T,ie,!1),T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,Vr(T,H,Y),T.side=Qi,T.needsUpdate=!0,Vr(T,H,Y),T.side=yn):Vr(T,H,Y)}this.compile=function(T,H,ie=null){ie===null&&(ie=T),F!==null&&F.renderStart(T,H,ie),R=re.get(ie),R.init(H),w.push(R),ie.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),T!==ie&&T.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),R.setupLights(),F!==null&&F.updateLights(R.state.lightsArray),Ie=this.localClippingEnabled,_e=oe.init(this.clippingPlanes,Ie),_e===!0&&oe.setGlobalState(this.clippingPlanes,H),F!==null&&ve.render(R.state.shadowsArray,ie,H);let Y=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let we=K.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let Ee=we[Ne];ei(Ee,ie,H,K),Y.add(Ee)}else ei(we,ie,H,K),Y.add(we)}),R=w.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(T,H,ie=null){let Y=this.compile(T,H,ie);return new Promise(K=>{function we(){if(Y.forEach(function(Ne){let Le=ke.get(Ne).currentProgram;(Le===void 0||Le.isReady())&&Y.delete(Ne)}),Y.size===0){K(T);return}setTimeout(we,10)}rt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Gr=null;function _u(T){Gr&&Gr(T)}function Ad(){ps.stop()}function Rd(){ps.start()}let ps=new Ip;ps.setAnimationLoop(_u),typeof self!="undefined"&&ps.setContext(self),this.setAnimationLoop=function(T){Gr=T,Z.setAnimationLoop(T),T===null?ps.stop():ps.start()},Z.addEventListener("sessionstart",Ad),Z.addEventListener("sessionend",Rd),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;F!==null&&F.renderStart(T,H);let ie=Z.enabled===!0&&Z.isPresenting===!0,Y=O!==null&&(fe===null||ie)&&O.begin(I,fe);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(H),H=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,H,fe),R=re.get(T,w.length),R.init(H),R.state.textureUnits=Ze.getTextureUnits(),w.push(R),ye.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?xe.setFromArrayCamera(H):ne.setFromProjectionMatrix(ye,Fn,H.reversedDepth),Ie=this.localClippingEnabled,_e=oe.init(this.clippingPlanes,Ie),D=be.get(T,v.length),D.init(),v.push(D),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){let Ne=I.xr.getDepthSensingMesh();Ne!==null&&vu(Ne,H,-1/0,I.sortObjects)}vu(T,H,0,I.sortObjects),D.finish(),F!==null&&F.updateLights(R.state.lightsArray),I.sortObjects===!0&&D.sort(se,We),ct=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ct&&p.addToRenderList(D,T),this.info.autoReset===!0&&this.info.reset(),_e===!0&&oe.beginShadows();let K=R.state.shadowsArray;if(ve.render(K,T,H),_e===!0&&oe.endShadows(),(Y&&O.hasRenderPass())===!1){let Ne=D.opaque,Ee=D.transmissive;if(R.setupLights(),H.isArrayCamera){let Le=H.cameras;if(Ee.length>0)for(let Be=0,tt=Le.length;Be<tt;Be++){let pt=Le[Be];Pd(Ne,Ee,T,pt)}ct&&p.render(T);for(let Be=0,tt=Le.length;Be<tt;Be++){let pt=Le[Be];Cd(D,T,pt,pt.viewport)}}else Ee.length>0&&Pd(Ne,Ee,T,H),ct&&p.render(T),Cd(D,T,H)}fe!==null&&J===0&&(Ze.updateMultisampleRenderTarget(fe),Ze.updateRenderTargetMipmap(fe)),Y&&O.end(I),T.isScene===!0&&T.onAfterRender(I,T,H),U.resetDefaultState(),te=-1,le=null,w.pop(),w.length>0?(R=w[w.length-1],Ze.setTextureUnits(R.state.textureUnits),_e===!0&&oe.setGlobalState(I.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?D=v[v.length-1]:D=null,F!==null&&F.renderEnd()};function vu(T,H,ie,Y){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)ie=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let Ne=H.isArrayCamera?xe:ne;if(!T.frustumCulled||T.intersectsFrustum(Ne)){Y&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);let Ee=me.update(T),Le=T.material;Le.visible&&D.push(T,Ee,Le,ie,Oe.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Ne=H.isArrayCamera?xe:ne;if(!T.frustumCulled||T.intersectsFrustum(Ne)){let Ee=me.update(T),Le=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Oe.copy(Ee.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(Le)){let Be=Ee.groups;for(let tt=0,pt=Be.length;tt<pt;tt++){let Ue=Be[tt],mt=Le[Ue.materialIndex];mt&&mt.visible&&D.push(T,Ee,mt,ie,Oe.z,Ue,H)}}else Le.visible&&D.push(T,Ee,Le,ie,Oe.z,null,H)}}}let we=T.children;for(let Ne=0,Ee=we.length;Ne<Ee;Ne++)vu(we[Ne],H,ie,Y)}function Cd(T,H,ie,Y){let{opaque:K,transmissive:we,transparent:Ne}=T;R.setupLightsView(ie),_e===!0&&oe.setGlobalState(I.clippingPlanes,ie),Y&&Se.viewport(de.copy(Y)),K.length>0&&Uo(K,H,ie),we.length>0&&Uo(we,H,ie),Ne.length>0&&Uo(Ne,H,ie),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Pd(T,H,ie,Y){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Y.id]===void 0){let Ue=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Y.id]=new Ht(1,1,{generateMipmaps:!0,type:Ue?Kt:bn,minFilter:Ci,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let we=R.state.transmissionRenderTarget[Y.id],Ne=Y.viewport||de;we.setSize(Ne.z*I.transmissionResolutionScale,Ne.w*I.transmissionResolutionScale);let Ee=I.getRenderTarget(),Le=I.getActiveCubeFace(),Be=I.getActiveMipmapLevel();I.setRenderTarget(we),I.getClearColor(ae),Re=I.getClearAlpha(),Re<1&&I.setClearColor(16777215,.5),I.clear(),ct&&p.render(ie);let tt=I.toneMapping;I.toneMapping=ui;let pt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),R.setupLightsView(Y),_e===!0&&oe.setGlobalState(I.clippingPlanes,Y),Uo(T,ie,Y),Ze.updateMultisampleRenderTarget(we),Ze.updateRenderTargetMipmap(we),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let mt=0,Vt=H.length;mt<Vt;mt++){let Rt=H[mt],{object:At,geometry:un,material:Fe,group:gn}=Rt;if(Fe.side===yn&&At.layers.test(Y.layers)){let yt=Fe.side;Fe.side=ln,Fe.needsUpdate=!0,Id(At,ie,Y,un,Fe,gn),Fe.side=yt,Fe.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ze.updateMultisampleRenderTarget(we),Ze.updateRenderTargetMipmap(we))}I.setRenderTarget(Ee,Le,Be),I.setClearColor(ae,Re),pt!==void 0&&(Y.viewport=pt),I.toneMapping=tt}function Uo(T,H,ie){let Y=H.isScene===!0?H.overrideMaterial:null;for(let K=0,we=T.length;K<we;K++){let Ne=T[K],{object:Ee,geometry:Le,group:Be}=Ne,tt=Ne.material;tt.allowOverride===!0&&Y!==null&&(tt=Y),Ee.layers.test(ie.layers)&&Id(Ee,H,ie,Le,tt,Be)}}function Id(T,H,ie,Y,K,we){F!==null&&K.isNodeMaterial&&F.setObject(T,K),T.onBeforeRender(I,H,ie,Y,K,we),T.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(I,H,ie,Y,T,we),K.transparent===!0&&K.side===yn&&K.forceSinglePass===!1?(K.side=ln,K.needsUpdate=!0,I.renderBufferDirect(ie,H,Y,K,T,we),K.side=Qi,K.needsUpdate=!0,I.renderBufferDirect(ie,H,Y,K,T,we),K.side=yn):I.renderBufferDirect(ie,H,Y,K,T,we),T.onAfterRender(I,H,ie,Y,K,we)}function Ld(T){let H=0;for(let ie of T)ie.texture!==null&&H++;return H}function Vr(T,H,ie){H.isScene!==!0&&(H=lt);let Y=ke.get(T),K=R.state.lights,we=R.state.shadowsArray,Ne=K.state.version,Ee=ce.getParameters(T,K.state,we,H,ie,R.state.lightProbeGridArray),Le=ce.getProgramCacheKey(Ee),Be=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let tt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=P.get(T.envMap||Y.environment,tt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",$e),Be=new Map,Y.programs=Be,Y.programVariants=new Map);let pt=Be.get(Le);if(pt!==void 0){if(Y.currentProgram===pt&&Y.lightsStateVersion===Ne)return Nd(T,Ee),pt}else Ee.uniforms=ce.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,ie,Ee),T.onBeforeCompile(Ee,I),pt=ce.acquireProgram(Ee,Le),Be.set(Le,pt),Y.uniforms=Ee.uniforms;let Ue=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=oe.uniform),Nd(T,Ee),Y.needsLights=Zm(T),Y.lightsStateVersion=Ne,Y.needsLights&&(Ue.ambientLightColor.value=K.state.ambient,Ue.lightProbe.value=K.state.probe,Ue.sunLights.value=K.state.sun,Ue.sunLightShadows.value=K.state.sunShadow,Ue.directionalLights.value=K.state.directional,Ue.directionalLightShadows.value=K.state.directionalShadow,Ue.spotLights.value=K.state.spot,Ue.spotLightShadows.value=K.state.spotShadow,Ue.rectAreaLights.value=K.state.rectArea,Ue.ltc_1.value=K.state.rectAreaLTC1,Ue.ltc_2.value=K.state.rectAreaLTC2,Ue.pointLights.value=K.state.point,Ue.pointLightShadows.value=K.state.pointShadow,Ue.hemisphereLights.value=K.state.hemi,Ue.sunShadowMatrix.value=K.state.sunShadowMatrix,Ue.sunShadowCascade.value=K.state.sunShadowCascade,Ue.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ue.spotLightMatrix.value=K.state.spotLightMatrix,Ue.spotLightMap.value=K.state.spotLightMap,Ue.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=Ld(R.state.lightProbeGridArray),Y.currentProgram=pt,Y.uniformsList=null,pt}function Xm(T,H,ie,Y,K){let we=ke.get(T),Ne=we.currentProgram.id+","+Y+","+K,Ee=we.programVariants.get(Ne);return Ee===void 0?(Ee=Vr(T,H,ie),we.programVariants.set(Ne,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=Y,we.toneMapping=K),Ee}function Dd(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Mr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Nd(T,H){let ie=ke.get(T);ie.outputColorSpace=H.outputColorSpace,ie.batching=H.batching,ie.batchingColor=H.batchingColor,ie.instancing=H.instancing,ie.instancingColor=H.instancingColor,ie.instancingMorph=H.instancingMorph,ie.skinning=H.skinning,ie.morphTargets=H.morphTargets,ie.morphNormals=H.morphNormals,ie.morphColors=H.morphColors,ie.morphTargetsCount=H.morphTargetsCount,ie.numClippingPlanes=H.numClippingPlanes,ie.numIntersection=H.numClipIntersection,ie.vertexAlphas=H.vertexAlphas,ie.vertexTangents=H.vertexTangents,ie.toneMapping=H.toneMapping}function qm(T,H,ie,Y,K){H.isScene!==!0&&(H=lt),Ze.resetTextureUnits();let we=H.fog,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Ee=fe===null?I.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ht.workingColorSpace,Le=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Be=P.get(Y.envMap||Ne,Le),tt=Y.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pt=!!ie.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ue=!!ie.morphAttributes.position,mt=!!ie.morphAttributes.normal,Vt=!!ie.morphAttributes.color,Rt=ui;Y.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Rt=I.toneMapping);let At=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,un=At!==void 0?At.length:0,Fe=ke.get(Y),gn=R.state.lights;if(_e===!0&&(Ie===!0||T!==le)){let Bt=T===le&&Y.id===te;oe.setState(Y,T,Bt)}let yt=!1,ms=!1;Y.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==gn.state.version||K.isBatchedMesh&&Fe.batching===!1||!K.isBatchedMesh&&Fe.batching===!0||K.isBatchedMesh&&Fe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Fe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Fe.instancing===!1||!K.isInstancedMesh&&Fe.instancing===!0||K.isSkinnedMesh&&Fe.skinning===!1||!K.isSkinnedMesh&&Fe.skinning===!0||K.isInstancedMesh&&Fe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Fe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Fe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Fe.instancingMorph===!1&&K.morphTexture!==null||Fe.envMap!==Be||Y.fog===!0&&Fe.fog!==we||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==tt||Fe.vertexTangents!==pt||Fe.morphTargets!==Ue||Fe.morphNormals!==mt||Fe.morphColors!==Vt||Fe.morphTargetsCount!==un||Fe.numLightProbeGrids!==Ld(R.state.lightProbeGridArray)?yt=!0:(Fe.outputColorSpace!==Ee||Fe.toneMapping!==Rt)&&(ms=!0):(yt=!0,Fe.__version=Y.version);let hn=Fe.currentProgram;(yt===!0||ms===!0)&&(hn=ms===!0?Xm(Y,H,K,Ee,Rt):Vr(Y,H,K),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,hn,Fe));let Fo=!1,Hi=!1,gs=!1,_t=hn.getUniforms(),an=Fe.uniforms;if(Se.useProgram(hn.program)&&(Fo=!0,Hi=!0,gs=!0),Y.id!==te&&(te=Y.id,Hi=!0),Fo||le!==T){Se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_t.setValue(G,"projectionMatrix",T.projectionMatrix),_t.setValue(G,"viewMatrix",T.matrixWorldInverse);let en=_t.map.cameraPosition;en!==void 0&&en.setValue(G,Ke.setFromMatrixPosition(T.matrixWorld)),at.logarithmicDepthBuffer&&_t.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_t.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),le!==T&&(le=T,Hi=!0,gs=!0)}if(Fe.needsLights&&(gn.state.sunShadowMap.length>0&&_t.setValue(G,"sunShadowMap",gn.state.sunShadowMap,Ze),gn.state.directionalShadowMap.length>0&&_t.setValue(G,"directionalShadowMap",gn.state.directionalShadowMap,Ze),gn.state.spotShadowMap.length>0&&_t.setValue(G,"spotShadowMap",gn.state.spotShadowMap,Ze),gn.state.pointShadowMap.length>0&&_t.setValue(G,"pointShadowMap",gn.state.pointShadowMap,Ze)),K.isSkinnedMesh){_t.setOptional(G,K,"bindMatrix"),_t.setOptional(G,K,"bindMatrixInverse");let Bt=K.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(G,"boneTexture",Bt.boneTexture,Ze))}K.isBatchedMesh&&(_t.setOptional(G,K,"batchingTexture"),_t.setValue(G,"batchingTexture",K._matricesTexture,Ze),_t.setOptional(G,K,"batchingIdTexture"),_t.setValue(G,"batchingIdTexture",K._indirectTexture,Ze),_t.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&_t.setValue(G,"batchingColorTexture",K._colorsTexture,Ze));let Vn=ie.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&_.update(K,ie,hn),(Hi||Fe.receiveShadow!==K.receiveShadow)&&(Fe.receiveShadow=K.receiveShadow,_t.setValue(G,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(an.envMapIntensity.value=H.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Wy()),Hi){if(_t.setValue(G,"toneMappingExposure",I.toneMappingExposure),Fe.needsLights&&$m(an,gs),we&&Y.fog===!0&&ge.refreshFogUniforms(an,we),ge.refreshMaterialUniforms(an,Y,Te,Ge,R.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Bt=E,en=0;for(let xi of R.state.lightProbeGridArray)xi.texture!==null&&(Bt.textures[en]=xi.texture,Bt.min[en]=xi.boundingBox.min,Bt.max[en]=xi.boundingBox.max,Bt.resolution[en]=xi.resolution,en++);for(let xi in Bt)Bt[xi].length=en;an.probesSH.value=Bt.textures,an.probesMin.value=Bt.min,an.probesMax.value=Bt.max,an.probesResolution.value=Bt.resolution}Mr.upload(G,Dd(Fe),an,Ze)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Mr.upload(G,Dd(Fe),an,Ze),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_t.setValue(G,"center",K.center),_t.setValue(G,"modelViewMatrix",K.modelViewMatrix),_t.setValue(G,"normalMatrix",K.normalMatrix),_t.setValue(G,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let Bt=Y.uniformsGroups;for(let en=0,xi=Bt.length;en<xi;en++){let Fd=Bt[en];W.update(Fd,hn),W.bind(Fd,hn)}}return hn}function $m(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Zm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(T,H,ie){let Y=ke.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ke.get(T.texture).__webglTexture=H,ke.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ie,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let ie=ke.get(T);ie.__webglFramebuffer=H,ie.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,ie=0){fe=T,j=H,J=ie;let Y=null,K=!1,we=!1;if(T){let Ee=ke.get(T);if(Ee.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(G.FRAMEBUFFER,Ee.__webglFramebuffer),de.copy(T.viewport),De.copy(T.scissor),ze=T.scissorTest,Se.viewport(de),Se.scissor(De),Se.setScissorTest(ze),te=-1;return}else if(Ee.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(Ee.__hasExternalTextures)Ze.rebindTextures(T,ke.get(T.texture).__webglTexture,ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let tt=T.depthTexture;if(Ee.__boundDepthTexture!==tt){if(tt!==null&&ke.has(tt)&&(T.width!==tt.image.width||T.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let Be=ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[H])?Y=Be[H][ie]:Y=Be[H],K=!0):T.samples>0&&Ze.useMultisampledRTT(T)===!1?Y=ke.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?Y=Be[ie]:Y=Be,de.copy(T.viewport),De.copy(T.scissor),ze=T.scissorTest}else de.copy(Xe).multiplyScalar(Te).floor(),De.copy(it).multiplyScalar(Te).floor(),ze=st;if(ie!==0&&(Y=k),Se.bindFramebuffer(G.FRAMEBUFFER,Y)&&Se.drawBuffers(T,Y),Se.viewport(de),Se.scissor(De),Se.setScissorTest(ze),K){let Ee=ke.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,ie)}else if(we){let Ee=H;for(let Le=0;Le<T.textures.length;Le++){let Be=ke.get(T.textures[Le]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Le,Be.__webglTexture,ie,Ee)}}else if(T!==null&&ie!==0){let Ee=ke.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,ie)}te=-1};function Ud(T){let H=ke.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=at.textureFormatReadable(T.format),H.__typeReadable=at.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,ie,Y,K,we,Ne,Ee=0){if(!(T&&T.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne],Array.isArray(Le)&&(Le=Le[0])),Le){Se.bindFramebuffer(G.FRAMEBUFFER,Le);try{let Be=T.textures[Ee],tt=Be.format,pt=Be.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let Ue=Ud(Be);if(Ue.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Y&&ie>=0&&ie<=T.height-K&&G.readPixels(H,ie,Y,K,C.convert(tt),C.convert(pt),we)}finally{let Be=fe!==null?ke.get(fe).__webglFramebuffer:null;Se.bindFramebuffer(G.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,H,ie,Y,K,we,Ne,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne],Array.isArray(Le)&&(Le=Le[0])),Le)if(H>=0&&H<=T.width-Y&&ie>=0&&ie<=T.height-K){Se.bindFramebuffer(G.FRAMEBUFFER,Le);let Be=T.textures[Ee],tt=Be.format,pt=Be.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let Ue=Ud(Be);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,mt),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(H,ie,Y,K,C.convert(tt),C.convert(pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Vt=fe!==null?ke.get(fe).__webglFramebuffer:null;Se.bindFramebuffer(G.FRAMEBUFFER,Vt);let Rt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Kf(G,Rt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,mt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(mt),G.deleteSync(Rt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,ie=0){let Y=Math.pow(2,-ie),K=Math.floor(T.image.width*Y),we=Math.floor(T.image.height*Y),Ne=H!==null?H.x:0,Ee=H!==null?H.y:0;Ze.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,ie,0,0,Ne,Ee,K,we),Se.unbindTexture()},this.copyTextureToTexture=function(T,H,ie=null,Y=null,K=0,we=0){let Ne,Ee,Le,Be,tt,pt,Ue,mt,Vt,Rt=T.isCompressedTexture?T.mipmaps[we]:T.image;if(ie!==null)Ne=ie.max.x-ie.min.x,Ee=ie.max.y-ie.min.y,Le=ie.isBox3?ie.max.z-ie.min.z:1,Be=ie.min.x,tt=ie.min.y,pt=ie.isBox3?ie.min.z:0;else{let _t=Math.pow(2,-K);Ne=Math.floor(Rt.width*_t),Ee=Math.floor(Rt.height*_t),T.isDataArrayTexture?Le=Rt.depth:T.isData3DTexture?Le=Math.floor(Rt.depth*_t):Le=1,Be=0,tt=0,pt=0}Y!==null?(Ue=Y.x,mt=Y.y,Vt=Y.z):(Ue=0,mt=0,Vt=0);let At=C.convert(H.format),un=C.convert(H.type),Fe;H.isData3DTexture?(Ze.setTexture3D(H,0),Fe=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ze.setTexture2DArray(H,0),Fe=G.TEXTURE_2D_ARRAY):(Ze.setTexture2D(H,0),Fe=G.TEXTURE_2D),Se.activeTexture(G.TEXTURE0),Se.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),Se.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Se.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let gn=Se.getParameter(G.UNPACK_ROW_LENGTH),yt=Se.getParameter(G.UNPACK_IMAGE_HEIGHT),ms=Se.getParameter(G.UNPACK_SKIP_PIXELS),hn=Se.getParameter(G.UNPACK_SKIP_ROWS),Fo=Se.getParameter(G.UNPACK_SKIP_IMAGES);Se.pixelStorei(G.UNPACK_ROW_LENGTH,Rt.width),Se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Rt.height),Se.pixelStorei(G.UNPACK_SKIP_PIXELS,Be),Se.pixelStorei(G.UNPACK_SKIP_ROWS,tt),Se.pixelStorei(G.UNPACK_SKIP_IMAGES,pt);let Hi=T.isDataArrayTexture||T.isData3DTexture,gs=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let _t=ke.get(T),an=ke.get(H),Vn=ke.get(_t.__renderTarget),Bt=ke.get(an.__renderTarget);Se.bindFramebuffer(G.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let en=0;en<Le;en++)Hi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(T).__webglTexture,K,pt+en),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(H).__webglTexture,we,Vt+en)),G.blitFramebuffer(Be,tt,Be+Ne,tt+Ee,Ue,mt,Ue+Ne,mt+Ee,G.DEPTH_BUFFER_BIT,G.NEAREST);Se.bindFramebuffer(G.READ_FRAMEBUFFER,null),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||ke.has(T)){let _t=ke.get(T),an=ke.get(H);Se.bindFramebuffer(G.READ_FRAMEBUFFER,N),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,X);for(let Vn=0;Vn<Le;Vn++)Hi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_t.__webglTexture,K,pt+Vn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_t.__webglTexture,K),gs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,an.__webglTexture,we,Vt+Vn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,an.__webglTexture,we),K!==0?G.blitFramebuffer(Be,tt,Be+Ne,tt+Ee,Ue,mt,Ue+Ne,mt+Ee,G.COLOR_BUFFER_BIT,G.NEAREST):gs?G.copyTexSubImage3D(Fe,we,Ue,mt,Vt+Vn,Be,tt,Ne,Ee):G.copyTexSubImage2D(Fe,we,Ue,mt,Be,tt,Ne,Ee);Se.bindFramebuffer(G.READ_FRAMEBUFFER,null),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else gs?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Fe,we,Ue,mt,Vt,Ne,Ee,Le,At,un,Rt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Fe,we,Ue,mt,Vt,Ne,Ee,Le,At,Rt.data):G.texSubImage3D(Fe,we,Ue,mt,Vt,Ne,Ee,Le,At,un,Rt):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,Ue,mt,Ne,Ee,At,un,Rt.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,Ue,mt,Rt.width,Rt.height,At,Rt.data):G.texSubImage2D(G.TEXTURE_2D,we,Ue,mt,Ne,Ee,At,un,Rt);Se.pixelStorei(G.UNPACK_ROW_LENGTH,gn),Se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yt),Se.pixelStorei(G.UNPACK_SKIP_PIXELS,ms),Se.pixelStorei(G.UNPACK_SKIP_ROWS,hn),Se.pixelStorei(G.UNPACK_SKIP_IMAGES,Fo),we===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Fe),Se.unbindTexture()},this.initRenderTarget=function(T){ke.get(T).__webglFramebuffer===void 0&&Ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ze.setTextureCube(T,0):T.isData3DTexture?Ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ze.setTexture2DArray(T,0):Ze.setTexture2D(T,0),Se.unbindTexture()},this.resetState=function(){j=0,J=0,fe=null,Se.reset(),U.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var q=n=>document.querySelector(n),Pn=(n,e,t)=>Math.max(e,Math.min(t,n)),Ps=(n,e,t)=>n+(e-n)*t,qt=n=>(Math.round(n*10)/10).toString().replace(".",",");function Hh(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}var Tr={name:"Bolt",chassis:"tracks",body:"box",head:"sphere",eyes:"round",arms:"none",color:"#ffffff",color2:"#3d7bf0",pers:{jovial:75,maladroit:40,bougon:30,curieux:60},battery:"aa4",motors:"dc6",buck:"buck1",brain:"mcu",wire:"fin",modules:[]},Gp=n=>JSON.parse(JSON.stringify(n)),Me=Gp(Tr),Ct={kid:!1},qe={badges:[],missions:[],kidMissions:[],collected:[],bonus:0,kidDone:[],found:[]},Et={code:`# Bienvenue ! Utilise les boutons ou \xE9cris du Python.
`,kidSeq:[]},ut={},Vp=()=>qe.collected.length+qe.bonus,Gh="robolabo_v2";function Mt(){try{localStorage.setItem(Gh,JSON.stringify({cfg:Me,settings:Ct,progress:qe,code:Et.code,kidSeq:Et.kidSeq}))}catch{}}function Wp(){try{let n=localStorage.getItem(Gh);if(!n)return!1;let e=JSON.parse(n);if(Object.assign(Me,e.cfg||{}),Array.isArray(Me.traits)){let t={jovial:50,maladroit:50,bougon:50,curieux:50};Me.traits.forEach(i=>{i in t&&(t[i]=85)}),Me.pers=t,delete Me.traits}return Me.pers=Object.assign({},Tr.pers,Me.pers||{}),e.settings&&Object.assign(Ct,e.settings),e.progress&&Object.assign(qe,e.progress),typeof e.code=="string"&&(Et.code=e.code),Array.isArray(e.kidSeq)&&(Et.kidSeq=e.kidSeq),!0}catch{return!1}}function Xp(){Object.assign(Me,Gp(Tr)),Object.assign(qe,{badges:[],missions:[],kidMissions:[],collected:[],bonus:0,kidDone:[],found:[]}),Et.code=`# Bienvenue ! Utilise les boutons ou \xE9cris du Python.
`,Et.kidSeq=[];try{localStorage.removeItem(Gh)}catch{}}function Xt(n,e=4500){let t=q("#toast");t.textContent=n,t.classList.remove("hidden"),clearTimeout(Xt.t),Xt.t=setTimeout(()=>t.classList.add("hidden"),e)}var Di={wiring:{icon:"\u{1F50C}",label:"Brevet de c\xE2blage",how:"R\xE9ussis le mini-jeu \xAB Brancher \xBB (onglet Int\xE9rieur de l'atelier)."},cables:{icon:"\u{1F9F5}",label:"Brevet des c\xE2bles",how:"R\xE9ussis le mini-jeu \xAB Quel c\xE2ble ? \xBB (onglet Int\xE9rieur de l'atelier)."},soudure:{icon:"\u{1F525}",label:"Brevet de soudure",how:"R\xE9ussis le mini-jeu \xAB Souder \xBB (onglet Int\xE9rieur de l'atelier)."},evolution:{icon:"\u{1F9EC}",label:"Brevet d'\xE9volution",how:"Fais \xE9voluer un programme jusqu'\xE0 l'arriv\xE9e dans la station d'\xE9volution (salle de programmation)."}},Ni={wheels:{icon:"\u{1F6DE}",label:"Roues",weight:2,load:10.5,speed:4.2,servo:!1,canStep:!1,desc:"Les roues roulent vite et sans effort sur un sol plat.",why:"Elles ne peuvent pas monter une marche, et supportent un poids moyen.",kid:"Les roues roulent vite sur le sol lisse !"},tracks:{icon:"\u{1F6E4}\uFE0F",label:"Rails (chenilles)",weight:3,load:12,speed:3.2,servo:!1,canStep:!0,desc:"Deux rails mobiles (des chenilles) : une bande de caoutchouc qui tourne autour de roues, comme sur un petit tank. Ils r\xE9partissent le poids et grimpent les obstacles.",why:"Plus lentes que les roues, mais tr\xE8s costaudes : elles portent beaucoup et passent les marches.",kid:"Les rails grimpent sur les bordures !"},legs:{icon:"\u{1F9BF}",label:"Jambes",weight:3,load:12,speed:3,servo:!0,canStep:!0,desc:"Deux jambes articul\xE9es par des servomoteurs (des moteurs qui tournent d'un angle pr\xE9cis).",why:"Elles enjambent les marches, mais demandent beaucoup de courant sur le circuit 5 V.",kid:"Les jambes marchent et enjambent les obstacles !"}},Wc={box:{icon:"\u{1F7EB}",label:"Corps rebondi",weight:1,desc:"Un corps en forme de caisse arrondie : facile \xE0 fixer les pi\xE8ces dedans.",kid:"Un corps tout carr\xE9 et costaud."},round:{icon:"\u{1F95A}",label:"Corps boule",weight:1,desc:"Un corps en forme d'\u0153uf : tout doux et plus mignon !",kid:"Un corps tout rond et doux."}},oo={cube:{icon:"\u{1F7E6}",label:"Casque carr\xE9",weight:1,desc:"Une t\xEAte cubique : l\xE9g\xE8re. C'est l\xE0 que se trouvent les yeux et les capteurs.",kid:"Une t\xEAte carr\xE9e comme un cube."},sphere:{icon:"\u{1F535}",label:"Casque rond",weight:1,desc:"Une t\xEAte ronde, expressive et l\xE9g\xE8re.",kid:"Une t\xEAte ronde comme une balle."},dome:{icon:"\u{1F7E0}",label:"Grand casque",weight:2,desc:"Une grande t\xEAte avec plus de place pour les capteurs, mais plus lourde.",kid:"Une grande t\xEAte pleine de place."}},Xc={round:{icon:"\u{1F440}",label:"Deux yeux ronds",desc:"Le visage est un \xE9cran : deux yeux lumineux dessin\xE9s dessus. Ils changent de forme selon son humeur.",kid:"Deux yeux lumineux qui montrent ce qu'il ressent."},cyclops:{icon:"\u{1F441}\uFE0F",label:"Un grand \u0153il",desc:"Un seul grand \u0153il lumineux au centre de l'\xE9cran : tr\xE8s expressif !",kid:"Un seul grand \u0153il rigolo."},visor:{icon:"\u{1F576}\uFE0F",label:"Yeux LED pixels",desc:"Des yeux faits de petits carr\xE9s lumineux (LED), comme sur un panneau d'affichage. La couleur change selon l'humeur.",kid:"Des yeux lumineux qui changent de couleur !"}},lo={none:{icon:"\u{1F6AB}",label:"Pas de bras",weight:0,desc:"Pas de bras : plus l\xE9ger.",kid:"Pas de bras."},claw:{icon:"\u{1F980}",label:"Pinces",weight:1,desc:"Deux petits bras avec des pinces pour attraper des objets.",kid:"Des pinces pour attraper !"},hand:{icon:"\u{1F590}\uFE0F",label:"Mains rondes",weight:1,desc:"Deux bras avec des petites mains rondes, pour saluer.",kid:"Des mains pour dire coucou !"}},ao=["#ff6fa5","#ffd23f","#3ee6b0","#4cc9ff","#b69cff","#ffffff","#ff9f43","#9aa5c7"],ns={jovial:{icon:"\u{1F604}",label:"Jovial",oppIcon:"\u{1F60C}",opp:"Calme",mood:"happy",desc:"Il danse, saute et fait coucou pour un rien.",steps:["Tr\xE8s calme : il adore se reposer et r\xEAvasser.","Plut\xF4t calme : il aime la tranquillit\xE9.","Humeur \xE9gale, ni trop calme ni trop joyeux.","Plut\xF4t joyeux : de petites danses de temps en temps.","Super joyeux : danses, coucous et sauts partout !"]},maladroit:{icon:"\u{1F974}",label:"Maladroit",oppIcon:"\u{1F3AF}",opp:"Adroit",mood:"neutral",desc:"Il tr\xE9buche, cogne les objets et fait des b\xEAtises (toujours sans m\xE9chancet\xE9).",steps:["Tr\xE8s adroit : tout est pr\xE9cis et bien rang\xE9.","Plut\xF4t adroit : il fait attention \xE0 ses gestes.","Ni adroit ni maladroit.","Un peu maladroit : il tr\xE9buche parfois.","Tr\xE8s maladroit : b\xEAtises et gaffes garanties !"]},bougon:{icon:"\u{1F624}",label:"Bougon",oppIcon:"\u{1F970}",opp:"Doux",mood:"grumpy",desc:"Il r\xE2le un peu quand il se trompe ou se cogne\u2026 mais au fond il t'adore.",steps:["Tr\xE8s doux : il remercie et fait des c\xE2lins.","Plut\xF4t doux et poli.","Ni bougon ni doux.","Un peu bougon : il r\xE2le de temps en temps.","Tr\xE8s bougon : il grogne, mais il est trop attachant !"]},curieux:{icon:"\u{1F9D0}",label:"Curieux",oppIcon:"\u{1F422}",opp:"Prudent",mood:"neutral",desc:"Il touche \xE0 tout et va regarder de pr\xE8s tout ce qui l'intrigue.",steps:["Tr\xE8s prudent : il regarde bien avant d'avancer.","Plut\xF4t prudent : il reste pr\xE8s de toi.","Ni curieux ni prudent.","Plut\xF4t curieux : il va voir ce qui l'intrigue.","Tr\xE8s curieux : il touche \xE0 tout dans le labo !"]}},Ar=["jovial","maladroit","bougon","curieux"],Vh=(n,e)=>ns[n].steps[Math.min(4,Math.floor(e/20.001))],is={aa4:{icon:"\u{1F50B}",label:"4 piles AA \xB7 6 V",kidLabel:"Petite batterie",volt:6,mah:2e3,weight:1,desc:"Quatre piles rechargeables qui donnent 6 volts. La tension (V) est la \xAB pouss\xE9e \xBB du courant.",why:"Petite et l\xE9g\xE8re, elle convient aux moteurs 6 V.",kid:"La batterie, c'est le ventre \xE0 \xE9nergie du robot. Petite = l\xE9g\xE8re !"},li2s:{icon:"\u{1F50B}",label:"Li-ion 2 \xE9l\xE9ments \xB7 7,4 V",kidLabel:"Batterie moyenne",volt:7.4,mah:2200,weight:2,unlock:"wiring",desc:"Une batterie lithium-ion de deux \xE9l\xE9ments : 7,4 V.",why:"Plus de tension, donc plus de puissance, mais attention aux moteurs 6 V.",kid:"Une batterie un peu plus costaude."},li3s:{icon:"\u{1F50B}",label:"Li-ion 3 \xE9l\xE9ments \xB7 11,1 V",kidLabel:"Grosse batterie",volt:11.1,mah:3e3,weight:3,unlock:"wiring",desc:"Une grosse batterie lithium-ion de trois \xE9l\xE9ments : 11,1 V.",why:"Faite pour les moteurs 12 V. Elle est lourde.",kid:"La tr\xE8s grosse batterie : \xE9norm\xE9ment d'\xE9nergie !"}},ss={dc6:{icon:"\u2699\uFE0F",label:"Moteurs 6 V",kidLabel:"Petits moteurs",volt:6,amp:.6,weight:.5,speed:1,desc:"Deux moteurs \xE0 courant continu pr\xE9vus pour 6 V. Chacun consomme 0,6 A (amp\xE8re = quantit\xE9 de courant).",why:"\xC9conomes mais pas tr\xE8s rapides.",kid:"Les moteurs font tourner les roues."},dc12:{icon:"\u2699\uFE0F",label:"Moteurs 12 V",kidLabel:"Gros moteurs",volt:12,amp:1.2,weight:1,speed:1.35,unlock:"cables",desc:"Deux moteurs costauds pr\xE9vus pour 12 V. Chacun consomme 1,2 A.",why:"Rapides et puissants, mais ils demandent une grosse batterie et un c\xE2ble \xE9pais.",kid:"De gros moteurs tr\xE8s puissants !"}},Vc={volt:5,amp:.5,weight:.3,count:4},Rr={buck1:{icon:"\u{1F50C}",label:"Convertisseur 5 V \xB7 1 A",kidLabel:"Petit convertisseur",amp:1,weight:.5,desc:"Un convertisseur \xAB buck \xBB transforme la tension de la batterie en 5 V stables pour le cerveau et les capteurs.",why:"Il ne peut fournir que 1 A au maximum.",kid:"Il r\xE8gle l'\xE9nergie pour que le cerveau ne soit pas fatigu\xE9."},buck3:{icon:"\u{1F50C}",label:"Convertisseur 5 V \xB7 3 A",kidLabel:"Grand convertisseur",amp:3,weight:1,desc:"M\xEAme r\xF4le, mais capable de fournir jusqu'\xE0 3 A.",why:"Plus lourd, mais indispensable pour des jambes ou une carte IA.",kid:"Un grand convertisseur pour beaucoup d'\xE9nergie."}},Cr={mcu:{icon:"\u{1F9E0}",label:"Micro-contr\xF4leur",kidLabel:"Petit cerveau",amp:.1,weight:.3,desc:"Un tout petit ordinateur qui lit les capteurs et commande les moteurs. Il ex\xE9cute ton programme Python.",why:"Tr\xE8s \xE9conome : 0,1 A seulement.",kid:"Le cerveau pense et donne les ordres."},ai:{icon:"\u{1F916}",label:"Mini-ordinateur IA",kidLabel:"Cerveau intelligent",amp:1.2,weight:.8,unlock:"evolution",desc:"Un vrai mini-ordinateur capable de faire tourner de l'intelligence artificielle : le robot apprend et s'am\xE9liore.",why:"Puissant mais gourmand : 1,2 A, il lui faut un bon convertisseur.",kid:"Un cerveau tr\xE8s malin qui apprend vite !"}},kn={fin:{icon:"\u{1F9F5}",label:"Fil fin \xB7 0,25 mm\xB2",kidLabel:"Fil fin",maxA:2,weight:.2,desc:"Un fil fin et l\xE9ger.",why:"Il supporte 2 amp\xE8res au maximum. Au-del\xE0, il chauffe.",kid:"Les fils portent l'\xE9nergie, comme des tuyaux."},moyen:{icon:"\u{1F9F5}",label:"Fil moyen \xB7 0,5 mm\xB2",kidLabel:"Fil moyen",maxA:5,weight:.4,desc:"Un fil de section moyenne.",why:"Il supporte 5 amp\xE8res au maximum.",kid:"Un tuyau un peu plus large."},gros:{icon:"\u{1F9F5}",label:"Gros fil \xB7 1 mm\xB2",kidLabel:"Gros fil",maxA:10,weight:.8,unlock:"cables",desc:"Un gros fil \xE9pais, qui laisse passer beaucoup de courant.",why:"Il supporte 10 amp\xE8res, mais il est plus lourd.",kid:"Un tr\xE8s gros tuyau pour beaucoup de courant."}},wr={speaker:{icon:"\u{1F50A}",label:"Haut-parleur + \xE9cran",kidLabel:"Haut-parleur",amp:.15,weight:.2,unlock:"wiring",fn:"dire()",desc:"Permet au robot de parler : il d\xE9bloque la fonction dire() en Python.",why:"Consomme 0,15 A.",kid:"Pour que le robot puisse parler."},dist:{icon:"\u{1F4CF}",label:"Capteur de distance",kidLabel:"\u0152il \xE0 distance",amp:.05,weight:.1,unlock:"soudure",fn:"distance()",desc:"Il envoie un signal et mesure le temps de retour, comme une chauve-souris. Il d\xE9bloque distance() en Python.",why:"Ses minuscules fils se soudent : il faut le brevet de soudure.",kid:"Il voit les murs devant le robot !"},touch:{icon:"\u{1F91A}",label:"Capteur de toucher",kidLabel:"Capteur de toucher",amp:.02,weight:.1,unlock:"soudure",fn:"touche()",desc:"Un bouton qui sent quand le robot se cogne. Il d\xE9bloque touche() en Python.",why:"Consomme tr\xE8s peu : 0,02 A.",kid:"Il sent quand le robot se cogne."}},qp=(n,e)=>n.reduce((t,i)=>t+e(i),0),co=[{id:"f_wheels",name:"Roues",icon:"\u{1F6DE}",gives:["chassis","wheels"],x:9.2,z:11.8,where:"juste au sud du tapis roulant, pr\xE8s du canal"},{id:"f_legs",name:"Jambes articul\xE9es",icon:"\u{1F9BF}",gives:["chassis","legs"],x:-19,z:-15,y:3,where:"\xE0 l'\xE9tage : prends la grande rampe \xE0 l'ouest"},{id:"f_claw",name:"Pinces",icon:"\u{1F980}",gives:["arms","claw"],x:25,z:-14,where:"au fond de la zone des capteurs, derri\xE8re les gros r\xE9servoirs"},{id:"f_hand",name:"Mains rondes",icon:"\u{1F590}\uFE0F",gives:["arms","hand"],x:28,z:5,where:"tout \xE0 l'est, pr\xE8s du grand rouage du mur"},{id:"f_dome",name:"Grand casque",icon:"\u{1F7E0}",gives:["head","dome"],x:-30,z:17,where:"au sud-ouest, tout au fond de la grande all\xE9e"},{id:"f_eyes",name:"Yeux sp\xE9ciaux",icon:"\u{1F441}\uFE0F",gives:[["eyes","cyclops"],["eyes","visor"]],x:5,z:-12.5,where:"pr\xE8s de la piste du terminal"},{id:"f_li2s",name:"Batterie moyenne",icon:"\u{1F50B}",gives:["battery","li2s"],x:-8,z:-20.5,where:"tout au nord-ouest, entre les baies de serveurs"},{id:"f_li3s",name:"Grosse batterie",icon:"\u{1F50B}",gives:["battery","li3s"],x:26,z:18,where:"au fond au sud-est : traverse le pont !"},{id:"f_dc12",name:"Moteurs 12 V",icon:"\u2699\uFE0F",gives:["motors","dc12"],x:-28,z:-6,where:"\xE0 l'ouest, au pied du grand mur de rouages"},{id:"f_buck3",name:"Convertisseur 3 A",icon:"\u{1F50C}",gives:["buck","buck3"],x:14,z:18,where:"au sud : traverse le pont"},{id:"f_ai",name:"Mini-ordinateur IA",icon:"\u{1F916}",gives:["brain","ai"],x:0,z:20,where:"tout au sud, de l'autre c\xF4t\xE9 du canal"},{id:"f_gros",name:"Gros fil",icon:"\u{1F9F5}",gives:["wire","gros"],x:-12,z:18,where:"au sud-ouest, de l'autre c\xF4t\xE9 du canal"},{id:"f_speaker",name:"Haut-parleur",icon:"\u{1F50A}",gives:["modules","speaker"],x:15.5,z:-2.6,where:"sur le socle de la zone des capteurs"},{id:"f_dist",name:"Capteur de distance",icon:"\u{1F4CF}",gives:["modules","dist"],x:10.5,z:-2.6,where:"sur le socle de la zone des capteurs"},{id:"f_touch",name:"Capteur de toucher",icon:"\u{1F91A}",gives:["modules","touch"],x:13,z:-2.6,where:"sur le socle de la zone des capteurs"}],Jn={};function Xy(){Jn.chassis=Ni,Jn.arms=lo,Jn.head=oo,Jn.eyes=Xc,Jn.battery=is,Jn.motors=ss,Jn.buck=Rr,Jn.brain=Cr,Jn.wire=kn,Jn.modules=wr;for(let n of co)for(let e of Array.isArray(n.gives[0])?n.gives:[n.gives])Jn[e[0]][e[1]].find=n.id}Xy();var Is=(n,e,t)=>t||(!n.find||(e.found||[]).includes(n.find))&&(!n.unlock||e.badges.includes(n.unlock));function $p(n,e){let t=[];if(n.find&&!(e.found||[]).includes(n.find)){let i=co.find(s=>s.id===n.find);t.push(`Trouve-la dans le labo : ${i.where}.`)}return n.unlock&&!e.badges.includes(n.unlock)&&t.push(Di[n.unlock].how),t.join(" ")}function uo(n){return{speaker:n.modules.includes("speaker"),distance:n.modules.includes("dist"),touch:n.modules.includes("touch"),ai:n.brain==="ai"}}function Wh(n,e,t,i){let s={chassis:Ni,body:Wc,head:oo,eyes:Xc,arms:lo,battery:is,motors:ss,buck:Rr,brain:Cr,wire:kn};for(let r in s)(!s[r][n[r]]||!Is(s[r][n[r]],e,i))&&(n[r]=t[r]);n.modules=(n.modules||[]).filter(r=>wr[r]&&Is(wr[r],e,i)),ao.includes(n.color)||(n.color=t.color),ao.includes(n.color2)||(n.color2=t.color2),n.pers=Object.assign({},t.pers,n.pers||{})}function fi(n){let e=Ni[n.chassis],t=ss[n.motors],i=is[n.battery],s=Rr[n.buck],r=Cr[n.brain],a=kn[n.wire],o=n.modules.map(A=>wr[A]),l=e.servo,c=e.weight+oo[n.head].weight+Wc[n.body].weight+lo[n.arms].weight+i.weight+s.weight+r.weight+a.weight+(l?Vc.weight*Vc.count:t.weight*2)+qp(o,A=>A.weight),u=r.amp+qp(o,A=>A.amp)+(l?Vc.amp*Vc.count:0),h=l?0:t.amp*2,f=h+u*5/i.volt/.85,d=l?1:i.volt/t.volt,m=[],M=[],g={};!l&&d>1.3&&(g.motors=g.battery=1,m.push({icon:"\u{1F525}",title:"Moteurs en surtension",why:`Tes moteurs sont pr\xE9vus pour ${t.volt} V mais la batterie envoie ${qt(i.volt)} V. Trop de tension = trop de courant : ils surchauffent et br\xFBlent.`,fix:`Choisis une batterie de ${t.volt} V environ, ou des moteurs plus costauds.`})),!l&&d<.85&&(g.motors=g.battery=1,m.push({icon:"\u{1F40C}",title:"Moteurs sous-aliment\xE9s",why:`Les moteurs ont besoin de ${t.volt} V mais la batterie ne donne que ${qt(i.volt)} V : ils n'ont pas assez de force pour d\xE9marrer.`,fix:`Choisis une batterie plus puissante (environ ${t.volt} V).`})),u>s.amp&&(g.buck=1,m.push({icon:"\u26A1",title:"Convertisseur 5 V trop faible",why:`Le cerveau, les capteurs${l?" et les servomoteurs":""} demandent ${qt(u)} A en 5 V, mais ce convertisseur ne peut en fournir que ${s.amp} A. Il chaufferait et couperait.`,fix:"Prends le convertisseur 3 A, ou retire un module."})),f>a.maxA&&(g.wire=1,m.push({icon:"\u{1F9EF}",title:"C\xE2ble trop fin",why:`Il passe environ ${qt(f)} A dans le c\xE2ble principal, mais ce fil ne supporte que ${a.maxA} A. Un fil trop fin chauffe, comme le filament d'une ampoule.`,fix:"Choisis un c\xE2ble plus gros."})),c>e.load&&(g.weight=1,m.push({icon:"\u2696\uFE0F",title:"Robot trop lourd",why:`Ton robot p\xE8se ${qt(c)} kg mais ce ch\xE2ssis ne peut porter que ${qt(e.load)} kg : il ne pourrait pas avancer.`,fix:"Choisis des pi\xE8ces plus l\xE9g\xE8res (batterie plus petite, moins de bras\u2026) ou un ch\xE2ssis plus costaud."})),!l&&d>1.05&&d<=1.3&&M.push("Les moteurs re\xE7oivent un peu plus de volts que pr\xE9vu : ils iront plus vite mais chaufferont un peu.");let x=i.mah/1e3/f*60;x<20&&M.push(`Autonomie courte (${Math.round(x)} min) : la batterie se videra vite.`);let y=e.speed*(l?1:t.speed*(d>1.05?1.08:1));return{ok:m.length===0,problems:m,warnings:M,bad:g,weight:c,load:e.load,i5:u,motorA:h,iBatt:f,bu:s.amp,wire:a.maxA,autonomy:x,speed:y,ratio:d,servo:l}}function Pr(n,e,t,i){let s=["battery","motors","buck","brain","wire"],r={battery:is,motors:ss,buck:Rr,brain:Cr,wire:kn},a=c=>Object.keys(r[c]).filter(u=>Is(r[c][u],e,t)),o=s.map(c=>n[c]),l=null;return(function c(u,h){if(u===s.length){let f={...n};s.forEach((M,g)=>{f[M]=h[g]});let d=fi(f);if(!d.ok)return;let m=0;s.forEach((M,g)=>{h[g]!==o[g]&&(m+=M===i?100:1)}),m+=d.weight*.01,(!l||m<l.score)&&(l={score:m,pick:h.slice()});return}for(let f of a(s[u]))h[u]=f,c(u+1,h)})(0,[]),l?(s.forEach((c,u)=>{n[c]=l.pick[u]}),!0):!1}var ho=new z;function zn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ho.copy(e),ho[i]=0,ho.normalize();let c=.5*a/(a+o),u=1-ho.angleTo(n)/l;return Math.sign(ho[t])===1?u*c:o/(a+o)+c+c*(1-u)}var St=class n extends Qe{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,u=new z(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,M=new z,g=.5/a;for(let x=0,y=0;x<h.length;x+=3,y+=2)switch(l.fromArray(h,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[x+0]=u.x*Math.sign(l.x)+c.x*r,h[x+1]=u.y*Math.sign(l.y)+c.y*r,h[x+2]=u.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/m)){case 0:M.set(1,0,0),d[y+0]=zn(M,c,"z","y",r,i),d[y+1]=1-zn(M,c,"y","z",r,t);break;case 1:M.set(-1,0,0),d[y+0]=1-zn(M,c,"z","y",r,i),d[y+1]=1-zn(M,c,"y","z",r,t);break;case 2:M.set(0,1,0),d[y+0]=1-zn(M,c,"x","z",r,e),d[y+1]=zn(M,c,"z","x",r,i);break;case 3:M.set(0,-1,0),d[y+0]=1-zn(M,c,"x","z",r,e),d[y+1]=1-zn(M,c,"z","x",r,i);break;case 4:M.set(0,0,1),d[y+0]=1-zn(M,c,"x","y",r,e),d[y+1]=1-zn(M,c,"y","x",r,t);break;case 5:M.set(0,0,-1),d[y+0]=zn(M,c,"x","y",r,e),d[y+1]=1-zn(M,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Xh={happy:"#3d8bff",neutral:"#3d8bff",grumpy:"#ffa45e",surprised:"#fff27a",sad:"#8fb1ff"};function qy(n){let i=document.createElement("canvas");i.width=384,i.height=256;let s=i.getContext("2d"),r=new Gt(i);r.colorSpace=bt,r.anisotropy=4;let a="",o=(u,h,f,d,m)=>{s.beginPath(),s.moveTo(u+m,h),s.arcTo(u+f,h,u+f,h+d,m),s.arcTo(u+f,h+d,u,h+d,m),s.arcTo(u,h+d,u,h,m),s.arcTo(u,h,u+f,h,m),s.closePath()};function l(u,h,f,d){s.clearRect(0,0,384,256),o(6,6,372,244,70),s.fillStyle="#0b1026",s.fill();let m=s.createLinearGradient(0,0,384,256);m.addColorStop(0,"rgba(255,255,255,.16)"),m.addColorStop(.35,"rgba(255,255,255,0)"),s.save(),o(6,6,372,244,70),s.clip(),s.fillStyle=m,s.fillRect(0,0,384,256),s.restore();let M=Xh[u]||"#5ee9ff";s.fillStyle=M,s.strokeStyle=M,s.shadowColor=M,s.shadowBlur=22,s.lineCap="round",s.lineJoin="round";let g=256*.44,x;n==="cyclops"?x=[{x:384/2+f*14,w:66,h:74}]:n==="visor"?x=[{x:384*.32+f*10,w:56,h:26,px:1},{x:384*.68+f*10,w:56,h:26,px:1}]:x=[{x:384*.32+f*12,w:38,h:56},{x:384*.68+f*12,w:38,h:56}],x.forEach((A,E)=>{let D=x.length===1||E===0?-1:1,R=A.h*Math.max(.06,h)*(u==="surprised"?1.25:1),v=A.w*(u==="surprised"?.95:1);s.save(),s.translate(A.x,g);let w=s.createRadialGradient(0,0,4,0,0,v*1.9);if(w.addColorStop(0,M+"55"),w.addColorStop(1,M+"00"),s.shadowBlur=0,s.fillStyle=w,s.beginPath(),s.arc(0,0,v*1.9,0,Math.PI*2),s.fill(),s.fillStyle=M,u==="happy"&&x.length===2){s.strokeStyle=M,s.lineWidth=A.px?13:15,s.shadowColor=M,s.shadowBlur=20,s.beginPath(),s.arc(0,R*.55,v*.95,1.12*Math.PI,1.88*Math.PI),s.stroke(),A.px&&(s.strokeStyle="rgba(0,0,0,.45)",s.setLineDash([3,5]),s.lineWidth=15,s.beginPath(),s.arc(0,R*.55,v*.95,1.12*Math.PI,1.88*Math.PI),s.stroke()),s.restore();return}if(A.px){let I=v*2/5;for(let B=0;B<5;B++){let F=R*(u==="happy"&&(B===0||B===4)?.6:1);s.fillRect(-v+B*I+2,-F,I-4,F*2)}}else{s.beginPath(),s.ellipse(0,0,v,R,0,0,Math.PI*2),s.clip();let O=D*(v+6),I=-D*(v+6);s.beginPath(),u==="grumpy"?(s.moveTo(O,-R*.55),s.lineTo(I,R*.1),s.lineTo(I,R+6),s.lineTo(O,R+6)):u==="sad"?(s.moveTo(O,-R*.05),s.lineTo(I,-R*.6),s.lineTo(I,R+6),s.lineTo(O,R+6)):u==="happy"?s.rect(-v-6,-R-6,v*2+12,R*1.3+6):s.rect(-v-6,-R-6,v*2+12,R*2+12),s.clip(),s.fillRect(-v-6,-R-6,v*2+12,R*2+12),h>.5&&u!=="happy"&&(s.fillStyle="rgba(255,255,255,.9)",s.beginPath(),s.arc(-v*.3,-R*.3,Math.max(3,v*.16),0,Math.PI*2),s.fill())}s.restore()}),s.shadowColor=M,s.shadowBlur=14,s.lineWidth=9,s.lineWidth=11,s.shadowBlur=16;let y=256*.78;s.beginPath(),u==="happy"?s.arc(384/2,y-18,0,0,0):u==="grumpy"||u==="sad"?s.arc(384/2,y+30,32,1.15*Math.PI,1.85*Math.PI):u==="surprised"?s.ellipse(384/2,y,16,22,0,0,Math.PI*2):(s.moveTo(384/2-22,y),s.lineTo(384/2+22,y)),s.stroke(),s.save(),s.shadowBlur=0,s.strokeStyle="rgba(8,12,34,.55)",s.lineWidth=2.2;for(let A=8;A<378;A+=7)s.beginPath(),s.moveTo(A,10),s.lineTo(A,246),s.stroke();for(let A=10;A<250;A+=7)s.beginPath(),s.moveTo(10,A),s.lineTo(374,A),s.stroke();if(s.restore(),d>.05){s.shadowBlur=0,s.fillStyle=`rgba(255,110,160,${.65*Math.min(1,d)})`;for(let A of[-1,1])s.beginPath(),s.ellipse(384/2+A*384*.37,256*.66,30,15,0,0,Math.PI*2),s.fill()}r.needsUpdate=!0}function c(u,h,f,d){let m=Math.round(h*6)/6,M=Math.round(f*5)/5,g=Math.round(d*4)/4,x=u+m+"|"+M+"|"+g;x!==a&&(a=x,l(u,m,M,g))}return l("happy",1,0,0),a="init",{tex:r,update:c}}function Yp(n){let e=new xt,t=new xt;e.add(t);let i=(F,k={})=>new mr({color:F,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.12,...k}),s=i(n.color),r=i(n.color2),a=i("#2c3358",{roughness:.45}),o=new mr({color:"#e8eef8",metalness:1,roughness:.18}),l=new on({color:"#7df9ff",emissive:"#4cd9ff",emissiveIntensity:1.4}),c=(F,k,N,X=0,j=0,J=0)=>{let fe=new Q(F,k);return fe.position.set(X,j,J),fe.castShadow=!0,N.add(fe),fe},u={wheels:[],legs:[],arms:[]},h,f=.22;if(n.chassis==="wheels"){h=.6;for(let F of[-1,1])for(let k of[-1,1]){let N=new xt;N.position.set(F*.5,.23,k*.3),t.add(N);let X=c(new et(.23,.23,.17,24),a,N);X.rotation.z=Math.PI/2;let j=c(new et(.13,.13,.19,20),r,N);j.rotation.z=Math.PI/2,c(new Qe(.05,.3,.05),o,N,F*.1,0,0),u.wheels.push(N)}}else if(n.chassis==="tracks"){h=.7,f=.15;for(let F of[-1,1]){c(new St(.32,.4,1.3,4,.15),a,t,F*.56,.21,0),c(new St(.2,.16,1,3,.07),r,t,F*.56,.46,0);for(let N of[-.45,-.15,.15,.45]){let X=new xt;X.position.set(F*.73,.2,N),t.add(X);let j=c(new et(.15,.15,.05,18),o,X);j.rotation.z=Math.PI/2,c(new Qe(.06,.2,.04),a,X),u.wheels.push(X)}for(let N=0;N<8;N++)c(new Qe(.36,.05,.08),a,t,F*.56,.01,-.55+N*.157);for(let N=0;N<9;N++)c(new Qe(.36,.05,.07),a,t,F*.56,.42,-.58+N*.145);let k=c(new et(.16,.16,.02,20),r,t,F*.745,.21,.45);k.rotation.z=Math.PI/2}}else{h=1;for(let F of[-1,1]){let k=new xt;k.position.set(F*.26,.66,0),t.add(k),c(new wt(.13,18,14),s,k,0,-.04,0),c(new Ot(.1,.025,8,20),o,k,0,-.17,0).rotation.x=Math.PI/2,c(new et(.075,.085,.3,14),a,k,0,-.28,0),c(new St(.3,.14,.44,4,.06),r,k,0,-.6,.07),u.legs.push(k)}}let d,m,M;n.body==="round"?(c(new wt(.5,36,28),s,t,0,h,0).scale.set(.94,.66,.88),d=.47,m=.44,M=.33):(c(new St(.88,.6,.8,5,.24),s,t,0,h,0),d=.44,m=.4,M=.3);let g=c(new St(.5,.34,.08,3,.04),o,t,0,h-.01,m-.02);c(new St(.42,.26,.05,3,.03),r,t,0,h-.01,m+.02),c(new St(.3,.06,.03,2,.02),l,t,0,h+.07,m+.05);{let F=document.createElement("canvas");F.width=F.height=64;let k=F.getContext("2d");k.fillStyle="#ffffff",k.beginPath(),k.arc(32,36,20,0,7),k.fill(),k.fillStyle="#16307a",k.beginPath(),k.arc(24,36,4.5,0,7),k.arc(40,36,4.5,0,7),k.fill(),k.fillRect(31,8,2,8),k.beginPath(),k.arc(32,8,3.5,0,7),k.fill();let N=new Gt(F);N.colorSpace=bt;let X=new Q(new Ft(.15,.15),new zt({map:N,transparent:!0}));X.position.set(0,h-.06,m+.052),t.add(X)}for(let F of[-.17,.17])c(new wt(.022,8,8),i(F<0?"#ff8a6b":"#3ecf8e"),t,F,h-.12,m+.05);let x={aa4:[.4,.28,.14],li2s:[.56,.4,.2],li3s:[.72,.5,.3]}[n.battery]||[.4,.28,.14];if(c(new St(x[0],x[1],x[2],3,.06),r,t,0,h,-m-x[2]/2+.03),c(new Qe(.12,.05,.05),o,t,0,h+x[1]/2+.02,-m-x[2]/2),n.arms!=="none")for(let F of[-1,1]){let k=new xt;if(k.position.set(F*(d+.04),h+.08,0),k.rotation.z=F*.18,k.userData.base=F*.18,t.add(k),c(new wt(.09,14,12),o,k),c(new va(.045,.2,6,12),a,k,0,-.2,0),c(new wt(.075,14,12),s,k,0,-.36,0),c(new Ot(.078,.016,8,16),r,k,0,-.36,0).rotation.x=Math.PI/2,n.arms==="claw")for(let N of[-1,1]){let X=c(new St(.05,.17,.07,3,.02),r,k,N*.05,-.52,0);X.rotation.z=N*-.25}else c(new wt(.11,16,14),r,k,0,-.5,0);u.arms.push(k)}let y=new xt;y.position.y=h+M,t.add(y),c(new et(.1,.13,.12,14),o,y,0,.04,0);let A=.1,E,D,R,v=qy(n.eyes),w=new zt({map:v.tex,transparent:!0,toneMapped:!1}),O=(F,k,N)=>new wt(F,32,24,Math.PI/2-k/2,k,Math.PI/2-N/2,N);if(n.head==="cube"){E=.36,D=.36,R=.72,c(new St(.72,.72,.72,5,.2),s,y,0,A+E,0);let F=new Q(new Ft(.58,.39),w);F.position.set(0,A+E+.02,.363),y.add(F)}else if(n.head==="sphere"){E=.4,D=.4,R=.8,c(new wt(.4,36,28),s,y,0,A+E,0);let F=new Q(O(.404,1.5,1),w);F.position.set(0,A+E,0),y.add(F)}else{E=.375,D=.5,R=.75;let F=c(new wt(.5,36,28),s,y,0,A+E,0);F.scale.y=.75;let k=new Q(O(.505,1.2,1),w);k.position.set(0,A+E,0),k.scale.y=.75,y.add(k)}for(let F of[-1,1]){let k=c(new et(.115,.115,.09,20),r,y,F*(D+.01),A+E,0);k.rotation.z=Math.PI/2;let N=c(new Ot(.115,.016,8,24),o,y,F*(D+.055),A+E,0);N.rotation.y=Math.PI/2}let I=new xt;I.position.set(.1,A+R-.03,0),y.add(I),c(new et(.014,.014,.2,8),o,I,0,.1,0),c(new wt(.06,16,12),l,I,0,.23,0);let B=h+M+A+R+.35;return{root:e,model:t,head:y,ant:I,parts:u,wheelR:f,ledMat:l,face:v,height:B}}var Jp={x0:-32,x1:32,z0:-22.5,z1:26,h:12};function Kp(n){let e=[],t=[],i=[],s=[],r={colliders:e,spinners:t,spots:i,bounds:Jp,ramps:[],risers:[]},a=(p,_={})=>new on({color:p,roughness:.45,metalness:.05,..._}),o=[];r.glowList=o;let l=(p,_=.8,b={})=>{let L=new on({color:p,emissive:p,emissiveIntensity:_,roughness:.4,...b});return _>=.9&&o.push({m:L,base:_}),L},c=(p="#b9c4dc")=>new on({color:p,roughness:.28,metalness:.8}),u=(p,_,b,L,C=0)=>(p.position.set(_,b,L),p.rotation.y=C,p),h=(p,_,b,L,C=!0)=>(p.position.set(_,b,L),p.castShadow=C,p.receiveShadow=!0,n.add(p),p),f=(p,_,b)=>{n.add(p),t.push({o:p,axis:_,s:b})},d=(p,_,b,L,C={})=>e.push({minX:p,maxX:_,minZ:b,maxZ:L,...C}),m=(p,_,b,L,C,U="info",W,ee)=>i.push({x:p,z:_,r:b,title:L,text:C,type:U,hint:W,kid:ee});function M(p,_,b,L=2){let C=document.createElement("canvas");C.width=C.height=128;let U=C.getContext("2d");U.fillStyle=p,U.fillRect(0,0,128,128),U.fillStyle="rgba(0,0,0,.04)",U.fillRect(64,0,64,64),U.fillRect(0,64,64,64),U.strokeStyle="rgba(255,255,255,.7)",U.lineWidth=4,U.strokeRect(2,2,124,124);let W=new Gt(C);return W.wrapS=W.wrapT=Ms,W.repeat.set(_/L,b/L),W.colorSpace=bt,W.anisotropy=4,W}function g(p,_,b,L,C,U=0){let W=new Q(new Ft(b,L),new on({map:M(C,b,L),roughness:.55}));return W.rotation.x=-Math.PI/2,W.position.set(p,U,_),W.receiveShadow=!0,n.add(W),W}function x(p,_,b,L,C,U=!1,W=.55){let ee=new Q(U?new cr(b,48):new Ft(b,L),new zt({color:C,transparent:!0,opacity:W,depthWrite:!1}));return ee.rotation.x=-Math.PI/2,ee.position.set(p,.012,_),n.add(ee),ee}function y(p,_,b,L,C,U,W,ee=!0,Z={}){let ue=new Q(new St(L,C,U,3,Math.min(L,C,U)*.18),a(W));return h(ue,p,_,b),ee&&d(p-L/2,p+L/2,b-U/2,b+U/2,Z),ue}function A(p,_,b,L,C,U,W=!0,ee){let Z=h(new Q(new et(L,L,C,28),ee||a(U)),p,_,b);return W&&d(p-L*.85,p+L*.85,b-L*.85,b+L*.85),Z}function E(p,_,b,L,C,U){p.beginPath(),p.moveTo(_+U,b),p.arcTo(_+L,b,_+L,b+C,U),p.arcTo(_+L,b+C,_,b+C,U),p.arcTo(_,b+C,_,b,U),p.arcTo(_,b,_+L,b,U),p.closePath()}function D(p,_,b,L,C=3,U=.9,W={}){let Z=Math.round(C*160),ue=Math.round(U*160),Ae=document.createElement("canvas");Ae.width=Z,Ae.height=ue;let he=Ae.getContext("2d");he.fillStyle=W.bg||"#fffdf8",E(he,5,5,Z-10,ue-10,28),he.fill(),he.lineWidth=8,he.strokeStyle=W.border||"#ff8fa3",he.stroke(),he.fillStyle="#2d3a8c",he.textAlign="center",he.textBaseline="middle";let $e=p.split(`
`),nt=Math.min(W.fs||52,(ue-24)/($e.length*1.2));he.font=`bold ${nt}px "Trebuchet MS", sans-serif`,$e.forEach((Gr,_u)=>he.fillText(Gr,Z/2,ue/2+(_u-($e.length-1)/2)*nt*1.2));let Nt=new Gt(Ae);Nt.colorSpace=bt,Nt.anisotropy=4;let ei=new wi(new ci({map:Nt,transparent:!0,fog:!1}));return ei.scale.set(C,U,1),ei.position.set(_,b,L),n.add(ei),ei}function R(p,_,b,L,C=3.2,U=3.4){h(new Q(new et(.07,.07,U,10),c("#8892ad")),_,U/2,b),d(_-.1,_+.1,b-.1,b+.1),D(p,_,U+.7,b,C*.62,.85*.62,{border:L})}function v(p){let _=document.createElement("canvas");_.width=512,_.height=256;let b=_.getContext("2d");b.fillStyle="#16203a",b.fillRect(0,0,512,256),b.font="bold 30px Consolas, monospace",b.fillStyle="#8dffb8",p.forEach((C,U)=>b.fillText(C,24,50+U*40));let L=new Gt(_);return L.colorSpace=bt,L}function w(p,_,b,L=10,C=!1){let U=new xt,W=C?c(b):a(b),ee=c("#e8eefc"),Z=l("#4aa8ff",1),ue=new Q(new Ot(p*.84,p*.13,10,44),W);ue.scale.z=Math.max(.4,_/(p*.26)),ue.castShadow=!0,U.add(ue);for(let $e=0;$e<L;$e++){let nt=$e/L*Math.PI*2,Nt=new Q(new Qe(p*.26,p*.3,_),W);Nt.position.set(Math.cos(nt)*p*1.02,Math.sin(nt)*p*1.02,0),Nt.rotation.z=nt,Nt.castShadow=!0,U.add(Nt)}for(let $e=0;$e<5;$e++){let nt=$e/5*Math.PI*2+.3,Nt=new Q(new Qe(p*.78,p*.11,_*.55),ee);Nt.position.set(Math.cos(nt)*p*.42,Math.sin(nt)*p*.42,0),Nt.rotation.z=nt,U.add(Nt)}for(let $e of[-1,1]){let nt=new Q(new Ot(p*.55,p*.025,6,40),Z);nt.position.z=$e*_*.36,U.add(nt)}let Ae=new Q(new et(p*.2,p*.2,_*1.2,20),ee);Ae.rotation.x=Math.PI/2,U.add(Ae);let he=new Q(new wt(p*.09,12,10),Z);return he.position.z=_*.62,U.add(he),U}function O(p,_,b,L,C,U,W){let ee=new xt,Z=w(L,.25,C,U,!0);return Z.rotation.x=Math.PI/2,ee.add(Z),ee.position.set(p,_,b),f(ee,"y",W),ee}function I(p,_,b,L,C,U,W,ee){let Z=w(C,.35,U,W,!0),ue=new xt;return ue.add(Z),ue.position.set(p,_,b),ue.rotation.y=L,n.add(ue),t.push({o:Z,axis:"z",s:ee}),ue}function B(p,_){h(new Q(new et(.35,.28,.5,16),a("#ff9f7a")),p,.25,_);let b=h(new Q(new wt(.5,16,12),a("#5fd08a")),p,.85,_);b.scale.y=1.1,d(p-.4,p+.4,_-.4,_+.4)}let{x0:F,x1:k,z0:N,z1:X,h:j}=Jp,J=(F+k)/2,fe=(N+X)/2,te=k-F,le=X-N;n.background=new Ve("#bcd2f0");{let p=g(J,fe,te,le,"#f4f7ff");p.material.roughness=.35,p.material.metalness=.05,p.material.envMapIntensity=1.2}x(0,0,8.5,0,"#4f86ff",!0,.55),x(15,-1,14,14,"#8fb8ff",!1,.35),x(1,-16,20,11,"#9db3ff",!1,.35),x(-14,3,14,12,"#b3c6ff",!1,.35),x(-20,-16,14,11,"#c4b4ff",!1,.35),x(0,20,60,8,"#c8d6ff",!1,.3);function de(p,_){let b=document.createElement("canvas");b.width=256,b.height=256;let L=b.getContext("2d");L.fillStyle=p,L.fillRect(0,0,256,256),L.strokeStyle="rgba(40,60,120,.22)",L.lineWidth=3,L.strokeRect(3,3,250,250),L.fillStyle="rgba(255,255,255,.35)",L.fillRect(14,14,228,90),L.fillStyle="rgba(40,60,120,.08)",L.fillRect(14,120,228,120),L.fillStyle="rgba(40,60,120,.3)";for(let[U,W]of[[10,10],[246,10],[10,246],[246,246]])L.beginPath(),L.arc(U,W,4,0,7),L.fill();let C=new Gt(b);return C.wrapS=C.wrapT=Ms,C.repeat.set(_,j/4),C.colorSpace=bt,C}function De(p,_,b,L,C,U){let W=new Q(new Ft(b,j),new on({map:de(C,U),roughness:.7}));W.position.set(p,j/2,_),W.rotation.y=L,W.receiveShadow=!0,n.add(W);let ee=Math.sin(L)*.06,Z=Math.cos(L)*.06,ue=Math.abs(Math.sin(L))>.5?[0,1]:[1,0],Ae=h(new Q(new Qe(ue[0]?b:.3,.9,ue[1]?b:.3),a("#3f66c8")),p+ee*3,.45,_+Z*3,!1),he=h(new Q(new Qe(ue[0]?b:.12,.18,ue[1]?b:.12),l("#4aa8ff",1.1)),p+ee*2,3.4,_+Z*2,!1);return W}De(J,N,te,0,"#f1f5ff",te/4),De(J,X,te,Math.PI,"#eef2ff",te/4),De(F,fe,le,Math.PI/2,"#f0f4ff",le/4),De(k,fe,le,-Math.PI/2,"#f3f1ff",le/4),d(F-2,k+2,N-2,N,{}),d(F-2,k+2,X,X+2,{}),d(F-2,F,N-2,X+2,{}),d(k,k+2,N-2,X+2,{});let ze=new Q(new Ft(te,le),a("#cfd9ee",{roughness:.9}));ze.rotation.x=Math.PI/2,ze.position.set(J,j,fe),n.add(ze);for(let p=F+8;p<k;p+=16)h(new Q(new Qe(.5,.6,le),c("#7d8bb0")),p,j-.3,fe,!1);for(let p=N+8;p<X;p+=12)h(new Q(new Qe(te,.4,.5),c("#7d8bb0")),J,j-.9,p,!1);for(let p=F+8;p<k;p+=16)for(let _=N+6;_<X;_+=12)h(new Q(new Qe(5,.1,2),l("#ffffff",1.4)),p,j-.06,_,!1);let ae=["#5ee9ff","#ff9fd0","#ffe36e","#9fffc9"];function Re(p,_,b,L,C){let U=new xt;U.add(new Q(new cr(.9,28),l(C,.6)));let W=new Q(new Ot(.95,.12,10,28),c());U.add(W),U.position.set(p,_,b),U.rotation.y=L,n.add(U)}function Pe(p,_,b,L,C,U,W,ee){let Z=new z(p,_,b),ue=new z(L,C,U),Ae=ue.clone().sub(Z),he=new Q(new et(W,W,Ae.length(),14),c(ee));he.position.copy(Z).add(ue).multiplyScalar(.5),he.quaternion.setFromUnitVectors(new z(0,1,0),Ae.normalize()),n.add(he)}let Ge=(()=>{let p=document.createElement("canvas");p.width=256,p.height=320;let _=p.getContext("2d"),b=_.createLinearGradient(0,0,0,320);b.addColorStop(0,"#2c58c8"),b.addColorStop(.6,"#79b7ff"),b.addColorStop(1,"#d9ecff"),_.fillStyle=b,_.fillRect(0,0,256,320),_.fillStyle="rgba(255,255,255,.8)";for(let U=0;U<26;U++)_.beginPath(),_.arc(Math.random()*256,Math.random()*150,Math.random()*1.6+.4,0,7),_.fill();let L=_.createRadialGradient(170,120,10,175,130,80);L.addColorStop(0,"#f1f7ff"),L.addColorStop(1,"#8fb2f0"),_.fillStyle=L,_.beginPath(),_.arc(175,130,70,0,7),_.fill(),_.fillStyle="rgba(255,255,255,.9)";for(let[U,W,ee]of[[60,250,38],[110,262,46],[30,270,30],[200,268,40]])_.beginPath(),_.arc(U,W,ee,0,7),_.fill();let C=new Gt(p);return C.colorSpace=bt,C})();function Te(p,_,b){let L=new xt,C=new Yi;C.moveTo(-1.5,0),C.lineTo(1.5,0),C.lineTo(1.5,3.2),C.absarc(0,3.2,1.5,0,Math.PI,!1),C.lineTo(-1.5,0);let U=new Ca(C),W=U.attributes.uv,ee=U.attributes.position;for(let Ae=0;Ae<W.count;Ae++)W.setXY(Ae,(ee.getX(Ae)+1.5)/3,ee.getY(Ae)/4.7);L.add(new Q(U,new zt({map:Ge,fog:!1})));let Z=new Q(new fr(C,{depth:.15,bevelEnabled:!1}),c("#dfe6f7"));Z.scale.set(1.08,1.03,1),Z.position.z=-.17,L.add(Z);let ue=new Q(new Ot(1.5,.05,8,30,Math.PI),l("#4aa8ff",1));ue.position.set(0,3.2,.05),L.add(ue),L.position.set(p,1.6,_),L.rotation.y=b,n.add(L)}for(let p of[-24,-8,8,24])Te(p,N+.12,0),Te(p,X-.12,Math.PI);for(let p of[-12,4,18])Te(F+.12,p,Math.PI/2),Te(k-.12,p,-Math.PI/2);Pe(F+1,9.5,N+.5,k-1,9.5,N+.5,.28,"#ffb36b"),Pe(F+1,10.2,N+.5,k-1,10.2,N+.5,.18,"#7ad7ff"),Pe(F+1,9.5,X-.5,k-1,9.5,X-.5,.28,"#ff9fc0"),Pe(F+.5,9.8,N+1,F+.5,9.8,X-1,.25,"#9fe8b0"),Pe(k-.5,9.8,N+1,k-.5,9.8,X-1,.25,"#c9b6ff"),I(-20,6.2,N+.3,0,3.4,"#c9a05a",14,.25),I(-13.3,6.9,N+.3,0,2.3,"#d8b46c",10,-.37),I(-8.2,5.6,N+.3,0,1.6,"#5b86e8",8,.53),I(14,6,N+.3,0,3.6,"#e9edf8",16,-.22),I(21.5,7.2,N+.3,0,2.4,"#b98d4a",10,.35),I(26.8,5.4,N+.3,0,1.6,"#c9a05a",8,-.52),I(F+.3,6,-8,Math.PI/2,4.2,"#d8b46c",18,.2),I(F+.3,7,1.2,Math.PI/2,2.6,"#5b86e8",12,-.33),I(F+.3,5.2,8,Math.PI/2,1.9,"#e9edf8",9,.45),I(k-.3,6,-10,-Math.PI/2,3.2,"#b98d4a",14,-.25),I(k-.3,6.8,-3.3,-Math.PI/2,2.2,"#c9a05a",10,.36),I(k-.3,5.8,3,-Math.PI/2,4,"#d8b46c",18,-.2),I(-18,6.5,X-.3,Math.PI,3.5,"#5b86e8",14,.24),I(-11,7.2,X-.3,Math.PI,2.2,"#e9edf8",9,-.38),I(16,6.4,X-.3,Math.PI,3.8,"#b98d4a",15,-.22),I(23.5,7.1,X-.3,Math.PI,2.5,"#c9a05a",10,.34);let se={minX:-27,maxX:-13,minZ:-21.5,maxZ:-10.5,h:3},We={minX:-13,maxX:-5,minZ:-16,maxZ:-13.4},Xe=a("#dfe6ff");h(new Q(new Qe(se.maxX-se.minX,.3,se.maxZ-se.minZ),Xe),(se.minX+se.maxX)/2,se.h-.15,(se.minZ+se.maxZ)/2),h(new Q(new Qe(se.maxX-se.minX+.1,.12,.3),l("#ffd23f",.7)),(se.minX+se.maxX)/2,se.h-.35,se.maxZ),it();function it(){let p=g((se.minX+se.maxX)/2,(se.minZ+se.maxZ)/2,se.maxX-se.minX-.4,se.maxZ-se.minZ-.4,"#d6c4ff",se.h+.01);p.receiveShadow=!0}for(let[p,_]of[[se.minX+.4,se.maxZ-.4],[se.maxX-.4,se.maxZ-.4],[se.maxX-.4,se.minZ+.4],[-20,se.maxZ-.4]])h(new Q(new et(.35,.35,se.h,16),c("#aab6d4")),p,se.h/2,_),d(p-.3,p+.3,_-.3,_+.3);{let p=We.maxX-We.minX,_=We.maxZ-We.minZ,b=Math.atan2(se.h,p),L=new Q(new Qe(Math.hypot(p,se.h),.2,_),a("#ffe9a8"));h(L,(We.minX+We.maxX)/2,se.h/2-.1,(We.minZ+We.maxZ)/2),L.rotation.z=-b;for(let C=0;C<7;C++){let U=new Q(new Qe(.14,.03,_-.3),l("#ffb347",.7)),W=We.maxX-.8-C*1;U.position.set(W,(We.maxX-W)/p*se.h+.02,(We.minZ+We.maxZ)/2),U.rotation.z=-b,n.add(U)}r.ramps.push({...We,axis:"x",rev:!0,h0:0,h1:se.h}),r.ramps.push({...se,flat:!0,needY:se.h-1.4});for(let C of[We.minZ-.1,We.maxZ+.1]){let U=new Q(new Qe(Math.hypot(p,se.h),.1,.1),l("#ff8fa3",.5));h(U,(We.minX+We.maxX)/2,se.h/2+.9,C,!1),U.rotation.z=-b,d(We.minX,We.maxX,C-.08,C+.08)}d(We.minX+.1,We.minX+.4,We.minZ,We.maxZ,{lo:!0})}let st=(p,_,b,L,C=!0)=>{let U=Math.max(Math.abs(b-p),.12),W=Math.max(Math.abs(L-_),.12);h(new Q(new Qe(U,.1,W),l("#5ee9ff",.6)),(p+b)/2,se.h+1,(_+L)/2,!1),h(new Q(new Qe(U,.9,W>.2?.06:W),a("#ffffff",{transparent:!0,opacity:.25})),(p+b)/2,se.h+.5,(_+L)/2,!1),d(Math.min(p,b)-.06,Math.max(p,b)+.06,Math.min(_,L)-.06,Math.max(_,L)+.06,{up:!0})};st(se.minX,se.maxZ,se.maxX,se.maxZ),st(se.maxX,se.minZ,se.maxX,We.minZ-.1),st(se.maxX,We.maxZ+.1,se.maxX,se.maxZ),y(-20.5,1.2,-16,5,2.4,3.2,"#9fb0e8",!0,{lo:!0}),h(new Q(new et(.4,.4,.5,18),l("#ff8fa3",.6)),-20.5,2.65,-16),y(-20,se.h+.5,-20.6,6,1,1.2,"#ffe9a8",!0,{up:!0});{let p=new Q(new Ft(5.6,1.8),new zt({map:v(["== LABO : ETAGE ==","robots : 1   pieces : ?","tout va bien :)"])}));p.position.set(-20,se.h+2.2,-21.35),n.add(p)}y(-25,se.h+.35,-13,1.2,.7,1.2,"#ff9fd0",!0,{up:!0}),m(-19.5,-15.5,3,"\u{1F3E2} L'\xE9tage","Tu as pris la rampe ! D'ici on voit tout le labo. Des pi\xE8ces rares se cachent parfois en hauteur\u2026","info",void 0,"Tu es \xE0 l'\xE9tage ! On voit tout le labo d'ici \u{1F440}"),R("\xC9tage \u2197",-9,-11.5,"#b69cff");let ne={z0:13,z1:15},xe=[[-13.5,-10.5],[13.5,16.5]];{let p=new Q(new Ft(te-.5,ne.z1-ne.z0),l("#4cc9ff",.55,{transparent:!0,opacity:.85}));p.rotation.x=-Math.PI/2,p.position.set(J,.03,(ne.z0+ne.z1)/2),n.add(p),r.water=p;for(let b of[ne.z0-.12,ne.z1+.12])h(new Q(new Qe(te-.5,.35,.24),a("#ffffff")),J,.17,b,!1);let _=F;for(let[b,L]of xe)d(_,b,ne.z0,ne.z1),_=L;d(_,k,ne.z0,ne.z1);for(let[b,L]of xe){let C=(b+L)/2,U=L-b;h(new Q(new Qe(U,.2,ne.z1-ne.z0+.4),a("#fff0c2")),C,.42,(ne.z0+ne.z1)/2);for(let[W,ee,Z]of[[ne.z0-1.8,ne.z0,1],[ne.z1,ne.z1+1.8,0]]){let ue=ee-W,Ae=Math.atan2(.5,ue)*(Z?1:-1),he=h(new Q(new Qe(U,.15,Math.hypot(ue,.5)),a("#ffe5a0")),C,.25,(W+ee)/2);he.rotation.x=Z?-Math.atan2(.5,ue):Math.atan2(.5,ue),r.ramps.push({minX:b,maxX:L,minZ:W,maxZ:ee,axis:"z",h0:Z?0:.5,h1:Z?.5:0})}r.ramps.push({minX:b,maxX:L,minZ:ne.z0,maxZ:ne.z1,axis:"z",h0:.5,h1:.5});for(let W of[b+.08,L-.08]){h(new Q(new Qe(.1,.1,ne.z1-ne.z0+3.6),l("#ff8fa3",.6)),W,1.1,(ne.z0+ne.z1)/2,!1);for(let ee of[ne.z0-1.7,ne.z0+.3,ne.z1-.3,ne.z1+1.7])h(new Q(new et(.05,.05,1.1,8),c()),W,.6,ee,!1);d(W-.08,W+.08,ne.z0-1.8,ne.z1+1.8)}}}R("Pont \u2192",-8.5,11,"#4cc9ff",2.4),R("\u2190 Pont",11,11,"#4cc9ff",2.4),m(-12,12,2.6,"\u{1F309} Le pont","Un pont en pente douce : pas d'escalier ici, seulement des rampes ! De l'autre c\xF4t\xE9 du canal, au sud, il y a des pi\xE8ces rares \xE0 trouver.","info",void 0,"Un pont pour traverser le canal. Il y a des tr\xE9sors de l'autre c\xF4t\xE9 !");let _e=h(new Q(new et(1.7,1.7,.1,40),l("#9fe8ff",.4,{roughness:.3})),0,.05,0,!1);r.padRing=new Q(new Ot(1.7,.06,8,48),l("#ffffff",.7)),r.padRing.rotation.x=Math.PI/2,r.padRing.position.y=.12,n.add(r.padRing),m(0,0,1.9,"\u{1F6E0}\uFE0F Plateforme d'atelier","Ton robot se recharge ici \u26A1. Tu peux aussi changer son apparence (ext\xE9rieur) et son caract\xE8re.","pad","Modifier l'ext\xE9rieur","Ton robot se recharge ici \u26A1 Tu peux changer ses couleurs et son caract\xE8re !"),y(-4.8,.5,-5.6,3.2,1,1.2,"#c99b6d"),y(-5.4,1.15,-5.6,.5,.3,.5,"#ff8fa3",!1),y(-4.6,1.12,-5.6,.4,.24,.6,"#6ec6ff",!1),y(-3.9,1.1,-5.7,.3,.2,.3,"#ffc15e",!1),r.benchGlow=new Q(new Ot(1,.045,8,36),l("#ffc15e",.8)),r.benchGlow.rotation.x=Math.PI/2,r.benchGlow.position.set(-4.8,.06,-3.9),n.add(r.benchGlow),m(-4.8,-3.9,1.9,"\u{1F529} L'\xE9tabli","C'est ici qu'on ouvre le robot ! Batterie, moteurs, convertisseur, cerveau, c\xE2bles : chaque pi\xE8ce a son r\xF4le. Et c'est l\xE0 que tu passes tes brevets (mini-jeux de c\xE2bles, de branchement et de soudure).","bench","Ouvrir l'int\xE9rieur du robot","C'est l'\xE9tabli ! Regarde ce qu'il y a dans le ventre du robot. Les pi\xE8ces s'arrangent toutes seules \u{1F527}"),y(4.8,.8,-5.9,3.2,1.6,.7,"#e3d3f5");for(let p=0;p<3;p++){let _=h(new Q(new et(.22,.22,.14,16),a("#3a3f5c")),3.9+p*.4,1.76,-5.8);_.rotation.z=Math.PI/2}y(5.4,1.75,-5.7,.4,.3,.3,"#ffd166",!1),m(4.8,-4.7,1.8,"\u{1F4E6} L'\xE9tag\xE8re \xE0 pi\xE8ces","Roues, rails, jambes, batteries\u2026 Chaque pi\xE8ce a un poids \u2696\uFE0F et une consommation \u26A1. Le robot ne marche que si toutes les pi\xE8ces s'entendent bien ! Les pi\xE8ces rares, il faut les trouver dans le labo.","info",void 0,"L'\xE9tag\xE8re des pi\xE8ces. Cherche les caisses qui brillent dans tout le labo !"),B(-7.5,-1.5),B(7.5,-1.5),B(-8,7.5),B(8,7.5),R("Atelier de montage",-3.4,6.4,"#ff8fa3",3.2,3.6);let Ie=[];function ye(p,_,b=0){y(p,.35,_,1.8,.7,1.2,"#7ad7ff");let L=h(new Q(new et(.16,.2,1.7,16),a("#ffffff")),p,1.55,_-.2),C=h(new Q(new Ra(.28),l("#ffe36e",1)),p,2.7,_-.2,!1);Ie.push(C);let U=h(new Q(new Ot(1.15,.05,8,40),l("#ffe36e",.8)),p,.07,_+1.4,!1);U.rotation.x=Math.PI/2,Ie.push(U),Pe(p,2.2,_-.2,p+.2,.9,_+.5,.05,"#2c3358"),m(p,_+1.4,1.6,"\u{1F50C} Station de recharge","Reste ici pour te recharger en quelques secondes \u26A1 (bien plus vite que sur la plateforme).","charge",void 0,"Reste ici : le robot se recharge tr\xE8s vite \u26A1")}ye(6.8,3.4),ye(-25,-3),ye(22,-2.5),ye(-3,19);function Ke(p,_){y(p,.45,_,2.2,.9,1.6,"#b69cff"),h(new Q(new et(.75,.75,1.9,28,1,!0),l("#d6c4ff",.5,{transparent:!0,opacity:.35,side:yn})),p,1.85,_,!1);let b=h(new Q(new ur(.3,.6,4),l("#5ee9ff",1)),p,1.8,_,!1);Ie.push(b);let L=new Q(new Ft(1.7,.8),new zt({map:v(["MISE A JOUR","v1.0 -> v1.1","  installer ?"])}));L.position.set(p,1,_+.81),n.add(L),m(p,_+1.7,1.7,"\u2B06\uFE0F Station de mise \xE0 jour","Ton robot installe une am\xE9lioration, comme un t\xE9l\xE9phone qui se met \xE0 jour ! Il apprend aussi un petit fait sur les robots.","update","Lancer la mise \xE0 jour","La machine de mise \xE0 jour : le robot devient un peu plus malin \u2728")}Ke(-6.5,4.5),Ke(20,20.5),s.push((p,_)=>{Ie.forEach((b,L)=>{b.rotation.y+=p*1.5,b.scale.setScalar(1+Math.sin(_*3+L)*.08)})}),R("Zone des capteurs \u2192",9,-8.8,"#6ec6ff",4.2);let Oe=(p,_)=>()=>(Me.modules.includes(p)?"\u2705 Install\xE9 sur ton robot.":"\u{1F512} Pas encore install\xE9 : va \xE0 l'\xE9tabli, onglet Int\xE9rieur.")+" "+_,lt=[{x:10.5,key:"dist",title:"\u{1F4CF} Capteur de distance",text:Oe("dist","Il envoie un signal et mesure le temps de retour, comme une chauve-souris. En Python : distance()."),make(){let p=new xt;p.add(new Q(new St(.6,.3,.25,3,.05),a("#3a8dde")));for(let _ of[-1,1]){let b=new Q(new et(.11,.11,.12,16),a("#fff"));b.rotation.x=Math.PI/2,b.position.set(_*.18,0,.14),p.add(b)}return p}},{x:13,key:"touch",title:"\u{1F91A} Capteur de toucher",text:Oe("touch","Un bouton qui s'enfonce quand le robot se cogne. En Python : touche()."),make(){let p=new xt;p.add(new Q(new et(.28,.28,.14,20),a("#ccd2ea")));let _=new Q(new et(.2,.2,.18,20),a("#ff6b6b"));return _.position.y=.12,p.add(_),p}},{x:15.5,key:"speaker",title:"\u{1F50A} Haut-parleur + \xE9cran",text:Oe("speaker",'Il fait parler le robot. En Python : dire("Salut").'),make(){let p=new xt;p.add(new Q(new St(.5,.5,.22,3,.05),a("#555b7a")));let _=new Q(new et(.17,.17,.06,20),a("#ffd166"));return _.rotation.x=Math.PI/2,_.position.z=.13,p.add(_),p}},{x:18,key:"cam",title:"\u{1F4F7} Cam\xE9ra (bient\xF4t)",text:()=>"Elle capte la lumi\xE8re pour que le robot \xAB voie \xBB les couleurs et les formes. Avec l'IA, il pourra reconna\xEEtre des objets. Pas encore disponible dans cette version.",make(){let p=new xt;p.add(new Q(new St(.55,.38,.38,3,.06),a("#555b7a")));let _=new Q(new et(.14,.17,.2,18),a("#9fd6ff"));return _.rotation.x=Math.PI/2,_.position.z=.28,p.add(_),p}}];for(let p of lt){y(p.x,.4,-5.2,1.4,.8,1,"#ffffff");let _=p.make();_.position.set(p.x,1.3,-5.2),_.traverse(b=>{b.isMesh&&(b.castShadow=!0)}),f(_,"y",.8),m(p.x,-3.8,1.7,p.title,p.text)}for(let[p,_,b]of[[22,-11,"#ffb3c7"],[25.5,-11,"#a8e6ff"],[24,8.5,"#c9f0dd"]])A(p,1.6,_,1.4,3.2,b),h(new Q(new Ot(1.42,.1,8,28),c()),p,2.4,_,!1).rotation.x=Math.PI/2,h(new Q(new wt(1.4,24,12,0,Math.PI*2,0,Math.PI/2),a(b)),p,3.2,_);Pe(22,3,-11,25.5,3,-11,.18,"#ffb36b"),y(12,.45,8.6,10,.5,1.4,"#5d6fb5");let ct=[];for(let p=0;p<7;p++){let _=h(new Q(new St(.5,.5,.5,3,.1),a(["#ff6fa5","#ffd23f","#3ee6b0","#b69cff"][p%4])),7.5+p*1.4,.95,8.6,!1);ct.push(_)}s.push(p=>{for(let _ of ct)_.position.x+=p*.7,_.position.x>16.8&&(_.position.x=7.2)}),R("Tapis roulant",12,6.3,"#7bdcb5",2.8),R("Programmation \u2191",-3.5,-12,"#7bdcb5",3.6),y(0,.5,-19.8,3.4,1,.9,"#8f9bd1"),y(0,1.85,-20.3,3.2,1.7,.2,"#2c3556",!1);{let p=new Q(new Ft(2.9,1.4),new zt({map:v(["def carre():","    for i in range(4):","        avancer(1)","        tourner_droite()"])}));p.position.set(0,1.85,-20.19),n.add(p)}r.termGlow=new Q(new Ot(1.2,.05,8,40),l("#8dffb8",.8)),r.termGlow.rotation.x=Math.PI/2,r.termGlow.position.set(0,.06,-17.9),n.add(r.termGlow),m(0,-17.9,2.2,"\u{1F4BB} Le terminal","Ici on parle au robot en vrai Python ! Un programme est une liste d'ordres suivis un par un. Tu pourras m\xEAme voir, pas \xE0 pas, ce que fait le robot dans sa \xAB t\xEAte \xBB.","terminal","Ouvrir le terminal","L'ordinateur du robot ! Appuie sur des images pour lui dire quoi faire : z\xE9ro \xE9criture !"),y(-4.6,.45,-18.2,2.4,.9,1.1,"#d8c8f5");{let p=new Q(new Ft(1,.6),new zt({map:v(["avancer(1)","attendre(2)","blague()"])}));p.position.set(-4.6,1.35,-18.3),n.add(p),y(-4.6,1.35,-18.4,1.1,.7,.1,"#2c3556",!1)}y(4.6,.45,-18.2,2.4,.9,1.1,"#c9f0dd"),r.evoOrb=h(new Q(new wt(.42,24,18),l("#9ff5c8",.9,{transparent:!0,opacity:.85})),4.6,1.65,-18.2,!1),r.helix=new xt,r.helix.position.set(4.6,1.65,-18.2);for(let p=0;p<14;p++)for(let _ of[0,Math.PI]){let b=new Q(new wt(.07,8,8),a(_?"#ff8fa3":"#ffd166"));b.position.set(Math.cos(p*.5+_)*.7,(p-7)*.1,Math.sin(p*.5+_)*.7),r.helix.add(b)}n.add(r.helix),t.push({o:r.helix,axis:"y",s:1.1}),m(4.6,-16.6,2.3,"\u{1F9EC} Station d'\xE9volution","Ici le robot essaie des centaines d'id\xE9es tout seul et garde les meilleures, comme dans la nature ! Tu verras exactement ce qu'il a chang\xE9, et pourquoi.","evolve","Ouvrir la station d'\xE9volution","Ici le robot apprend tout seul \xE0 trouver son chemin. Regarde-le essayer !");for(let p=-9.2;p>-22;p-=1.2){let _=new Q(new Ft(.18,.55),new zt({color:"#ffc15e"}));_.rotation.x=-Math.PI/2,_.position.set(2.6,.015,p),n.add(_)}D("Piste d'essai (\u{1F4CD} replace ton robot)",6.6,1.8,-9.6,3.8,.8,{border:"#ffc15e",fs:34});for(let[p,_]of[[-9.5,-19.5],[-11.8,-19.5],[10.5,-19],[12.8,-19],[15.1,-19]]){y(p,1.3,_,1.7,2.6,1.3,"#cfd8f5");for(let b=0;b<5;b++)h(new Q(new Qe(1.2,.08,.05),l(["#5ee9ff","#9fffc9","#ffe36e"][b%3],.9)),p,.6+b*.45,_+.68,!1)}A(-14.5,.4,-6,.9,.8,"#8892ad"),O(-14.5,1.1,-6,1.7,"#ffc15e",14,.5),O(-11.1,1.1,-6,1.1,"#7bdcb5",9,-.8),R("Zone d'essais",-9.5,.2,"#ffc15e",3.4);for(let[p,_]of[[-11,2.5],[-13.2,6],[-15.6,2.4],[-18,6]]){let b=h(new Q(new ur(.4,.9,16),a("#ff8a3d")),p,.45,_);h(new Q(new Qe(.8,.08,.8),a("#ffffff")),p,.04,_,!1),d(p-.35,p+.35,_-.35,_+.35)}m(-14.5,4.2,2.2,"\u{1F9E1} Le slalom","Contourne les plots sans les toucher. Plus ton robot est petit et agile, plus c'est facile !");{let p={minX:-29,maxX:-21,minZ:3,maxZ:11};h(new Q(new St(8,.25,8,3,.08),a("#ffd166")),-25,.125,7);for(let[b,L,C,U]of[[p.minX,p.maxX,p.minZ-.25,p.minZ+.25],[p.minX,p.maxX,p.maxZ-.25,p.maxZ+.25],[p.minX-.25,p.minX+.25,p.minZ,p.maxZ],[p.maxX-.25,p.maxX+.25,p.minZ,p.maxZ]])d(b,L,C,U,{step:!0,h:.25}),h(new Q(new Qe(L-b,.28,U-C),a("#33406b")),(b+L)/2,.14,(C+U)/2,!1);r.risers.push({...p,h:.25});let _=h(new Q(new et(.05,.05,2,8),a("#ffffff")),-25,1.25,9.5,!1);r.flag=h(new Q(new Qe(.9,.55,.05),a("#ff8fa3")),-24.55,2,9.5,!1),m(-25,7,3.2,"\u{1F6A7} La bordure","Une bordure de 25 cm entoure le podium. Les roues ne la montent pas, mais les rails et les jambes, si ! Essaie les trois.","info",void 0,"Les roues ne passent pas la bordure, mais les rails oui !"),m(-25,9.5,1.6,"\u{1F3C1} Bravo !","Tu as franchi la bordure : seul un robot \xE0 rails ou \xE0 jambes pouvait venir jusqu'ici."),R("Rails et jambes \u2192",-19,6,"#ffc15e",3.6)}A(-27.5,1.6,-3,.7,3.2,"#e8f4ff",!0,l("#9fe8ff",.5,{transparent:!0,opacity:.8}));for(let p=0;p<3;p++){let _=h(new Q(new Ot(.95,.07,8,24),c("#ffd23f")),-27.5,.7+p*.9,-3,!1);_.rotation.x=Math.PI/2,t.push({o:_,axis:"z",s:1+p*.5})}let gt=[];function G(p,_){y(p,1.5,_,2.4,3,2.4,"#ffb3c7");let b=h(new Q(new et(.2,.2,2.4,12),c()),p,2,_+1.25,!1),L=h(new Q(new Qe(1.3,.35,1.3),a("#5d6fb5")),p,.9,_+1.25,!1);gt.push({rod:b,head:L,x:p,ph:p*.3})}G(-30,-9),G(-30,-14),s.push((p,_)=>{for(let b of gt){let L=.9+(Math.sin(_*1.6+b.ph)*.5+.5)*1.1;b.head.position.y=L,b.rod.position.y=L+1.2}});{h(new Q(new et(3.4,3.6,.5,48),a("#eef2ff",{roughness:.3})),0,.25,10.5),h(new Q(new Ot(3.45,.07,8,64),l("#4aa8ff",1.2)),0,.52,10.5,!1).rotation.x=Math.PI/2;let b=new Q(new et(2.3,2.3,j-1,40,1,!0),new on({color:"#7fb4ff",transparent:!0,opacity:.22,roughness:.1,side:yn}));h(b,0,.5+(j-1)/2,10.5,!1);for(let Z of[.6,3.2,7.5,j-1.4])h(new Q(new et(2.55,2.55,.3,40),a("#f4f7ff",{roughness:.25})),0,Z,10.5,!1);for(let Z of[.8,3.4,7.7,j-1.2])h(new Q(new Ot(2.4,.06,8,56),l("#4aa8ff",1.4)),0,Z,10.5,!1).rotation.x=Math.PI/2;let L=document.createElement("canvas");L.width=L.height=256;let C=L.getContext("2d");C.strokeStyle="#8fd0ff",C.shadowColor="#4aa8ff",C.shadowBlur=14,C.lineWidth=7,C.lineCap="round",E(C,62,40,132,90,34),C.stroke(),C.beginPath(),C.arc(102,86,9,0,7),C.arc(154,86,9,0,7),C.stroke(),C.beginPath(),C.moveTo(128,40),C.lineTo(128,18),C.stroke(),C.beginPath(),C.arc(128,14,6,0,7),C.stroke(),E(C,84,140,88,66,24),C.stroke(),C.beginPath(),C.moveTo(84,165),C.lineTo(56,190),C.moveTo(172,165),C.lineTo(200,190),C.stroke();let U=new Gt(L);U.colorSpace=bt;let W=new wi(new ci({map:U,transparent:!0,fog:!1,depthWrite:!1}));W.scale.set(3.6,3.6,1),W.position.set(0,2.6,10.5),n.add(W);let ee=W.clone();ee.scale.set(5,5,1),ee.position.y=6.2,n.add(ee),s.push((Z,ue)=>{W.position.y=2.6+Math.sin(ue*1.4)*.15,ee.position.y=6.2+Math.sin(ue*1.1+1)*.2}),d(0-3.4,0+3.4,10.5-3.4,10.5+3.4,{tall:!0});for(let Z=0;Z<6;Z++){let ue=Z/6*Math.PI*2,Ae=w(1.5,.3,Z%2?"#d8b46c":"#c9a05a",12,!0),he=new xt;he.add(Ae),he.position.set(0+Math.cos(ue)*4.2,j-.5,10.5+Math.sin(ue)*4.2),he.rotation.x=Math.PI/2,n.add(he),t.push({o:Ae,axis:"z",s:(Z%2?-1:1)*.3})}h(new Q(new Ot(4.2,.18,8,64),l("#fff2c8",1)),0,j-1.2,10.5,!1).rotation.x=Math.PI/2,m(0,10.5-4.4,2.8,"\u{1F9EA} La grande tour","Au centre du labo, la tour montre un hologramme de robot. Plus tu am\xE9liores le tien, plus il ressemble \xE0 celui-ci !","info",void 0,"La grande tour du labo, avec un robot en hologramme \u2728")}for(let[p,_]of[[-16,2],[16,2],[-8,-8],[8,-8],[-22,14],[22,14],[0,22],[26,-8]]){h(new Q(new et(.02,.02,2.2,6),c()),p,j-1.1,_,!1),h(new Q(new wt(.4,14,10),a("#ffffff")),p,j-2.3,_,!1);let b=h(new Q(new wt(.55,14,10),a("#5fd08a")),p,j-2.7,_,!1);b.scale.y=1.2}R("Grande all\xE9e sud",0,17.2,"#ff8fa3",3.6);function Lt(p,_,b){y(p,.5,_,2,1,2,"#8892ad");let L=new xt;L.position.set(p,1,_),n.add(L);let C=new Q(new St(.5,3,.5,3,.15),a(b));C.position.set(0,1.5,0),C.castShadow=!0,L.add(C);let U=new xt;U.position.y=3,L.add(U);let W=new Q(new St(.4,2.4,.4,3,.12),a("#ffffff"));W.position.set(0,1,0),U.add(W);let ee=new Q(new wt(.3,16,12),l("#ffe36e",.8));ee.position.set(0,2.3,0),U.add(ee),s.push((Z,ue)=>{L.rotation.y=Math.sin(ue*.5+p)*1.2,U.rotation.z=.7+Math.sin(ue*.9+p)*.4})}Lt(18,-15.5,"#ff8fa3"),Lt(-3,12,"#7cc8ff"),Lt(-23,22,"#ffc15e"),y(7,1,7.2,2.4,2,2.2,"#c9b6ff"),O(7,2.4,7.2,1.2,"#ff8fa3",10,.6),y(28,1,12,2.4,2,2.4,"#ffd23f"),O(28,2.4,12,1.2,"#7cc8ff",10,-.6),y(-21,1,11.5,2.2,2,2.2,"#9fe8b0"),O(-21,2.4,11.5,1.1,"#ff9f43",9,.7);for(let[p,_,b,L,C]of[[26,21,2.2,3,"#ffb3c7"],[29,21,2,2,"#a8e6ff"],[8,22,2.4,2,"#fff0c2"],[-26,23,2.6,2,"#d6c4ff"],[-8,23,2,2.4,"#c9f0dd"],[-30,-15,1.6,4,"#a8e6ff"],[29.5,-19,1.8,2.4,"#ffd166"]])y(p,1,_,b,2,L,C);for(let[p,_]of[[-8,9.5],[-6.7,9.5],[16.5,5.2],[26.5,-3.5],[-15,18.5],[3.5,8.8]])y(p,.5,_,1.2,1,1.2,"#e9c892");y(-7.35,1.5,9.5,1.2,1,1.2,"#f1d9a6",!1);function rt(p,_,b){for(let C of[-1,1])h(new Q(new et(.3,.3,4,12),c(b)),p+C*1.7,2,_),d(p+C*1.7-.3,p+C*1.7+.3,_-.3,_+.3);let L=h(new Q(new Ot(1.7,.28,12,24,Math.PI),c(b)),p,4,_);L.rotation.z=0}rt(-18,16.6,"#ffb36b"),rt(10,22.5,"#7ad7ff");for(let[p,_]of[[-30,20],[30,24],[30,-8],[-30,12],[-30,-20.5],[0,24.5],[-11,-21],[14,-21.5]])B(p,_);r.props=[];function at(p,_,b,L){let C=b==="ball"?.42:.38,U=new Q(b==="ball"?new wt(C,24,18):new St(C*2,C*2,C*2,3,.14),a(L,{roughness:.3}));h(U,p,C,_),r.props.push({m:U,x:p,z:_,vx:0,vz:0,r:C,kind:b})}at(2.5,3,"ball","#ff6fa5"),at(-3,3.5,"cube","#ffd23f"),at(4.2,1,"cube","#3ee6b0"),at(12,2.5,"ball","#b69cff"),at(-9,-9,"ball","#4cc9ff"),at(-4,-11,"cube","#ff9f43"),at(7.5,-10,"ball","#ffd23f"),at(20,6,"cube","#ff6fa5"),at(-12,10,"ball","#3ee6b0"),at(9,20,"ball","#b69cff"),at(-20,19,"cube","#4cc9ff"),at(26,-7,"ball","#ff9f43"),r.updateProps=(p,_)=>{for(let b of r.props){let L=b.x-_.x,C=b.z-_.z,U=Math.hypot(L,C),W=.5+b.r;if(U<W&&U>1e-4&&Math.abs(_.y||0)<1.5){let Z=W-U;b.x+=L/U*Z,b.z+=C/U*Z,b.vx+=L/U*(Math.abs(_.speed)*.6+.8),b.vz+=C/U*(Math.abs(_.speed)*.6+.8)}b.x+=b.vx*p,b.z+=b.vz*p;let ee=Math.pow(.05,p);b.vx*=ee,b.vz*=ee;for(let Z of e){if(Z.step||Z.up)continue;let ue=Math.max(Z.minX,Math.min(b.x,Z.maxX)),Ae=Math.max(Z.minZ,Math.min(b.z,Z.maxZ)),he=b.x-ue,$e=b.z-Ae,nt=Math.hypot(he,$e);nt<b.r&&nt>1e-6&&(b.x+=he/nt*(b.r-nt),b.z+=$e/nt*(b.r-nt),b.vx*=-.3,b.vz*=-.3)}b.m.position.set(b.x,b.r,b.z),b.kind==="ball"?(b.m.rotation.x+=b.vz*p/b.r,b.m.rotation.z-=b.vx*p/b.r):b.m.rotation.y+=(b.vx-b.vz)*p*.3}},r.stars=[],[[0,5.5],[-8,1],[4.3,6.5],[11,-9],[19,2],[24,-7],[-8.5,-8.5,0],[-18,-18.5,3],[-25,6.5],[-29,-1],[-14,20.5],[12,20],[29,17.5],[29.5,-16],[8,-21]].forEach(([p,_,b=0],L)=>{let C=new Yi,U=5,W=.42,ee=.2;for(let he=0;he<U*2;he++){let $e=-Math.PI/2+he*Math.PI/U,nt=he%2?ee:W,Nt=Math.cos($e)*nt,ei=Math.sin($e)*nt;he?C.lineTo(Nt,ei):C.moveTo(Nt,ei)}C.closePath();let Z=new fr(C,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3});Z.translate(0,0,-.08);let ue=new Q(Z,a("#ffd23f",{emissive:"#ffb800",emissiveIntensity:.55,roughness:.25}));ue.position.set(p,b+1,_),ue.castShadow=!0,n.add(ue);let Ae={m:ue,x:p,z:_,id:L,y0:b+1,lvl:b,got:qe.collected.includes(L)};Ae.got&&(ue.visible=!1),r.stars.push(Ae)}),r.updateStars=(p,_,b,L)=>{for(let C of r.stars)C.got||(C.m.rotation.y+=p*2,C.m.position.y=C.y0+Math.sin(_*2.5+C.id)*.12,Math.hypot(b.x-C.x,b.z-C.z)<.95&&Math.abs((b.y||0)-C.lvl)<1.4&&(C.got=!0,C.m.visible=!1,L(C)))},r.resetStars=()=>{for(let p of r.stars)p.got=qe.collected.includes(p.id),p.m.visible=!p.got;r.resetPickups()},r.pickups=[];function Dt(p){let _=document.createElement("canvas");_.width=_.height=128;let b=_.getContext("2d");b.font="90px serif",b.textAlign="center",b.textBaseline="middle",b.fillText(p,64,70);let L=new Gt(_);return L.colorSpace=bt,L}for(let p of co){let _=new xt,b=p.y||0;_.position.set(p.x,b,p.z),_.add(Object.assign(new Q(new St(.7,.55,.7,3,.12),l("#ffe36e",.45,{roughness:.25})),{castShadow:!0}));let L=new Q(new Qe(.72,.12,.72),l("#ff8fa3",.7));_.add(L);let C=new Q(new et(.28,.5,4.5,16,1,!0),new zt({color:"#ffe36e",transparent:!0,opacity:.2,side:yn,depthWrite:!1,fog:!1}));C.position.y=2.2,_.add(C);let U=new wi(new ci({map:Dt(p.icon),transparent:!0,fog:!1}));U.scale.set(.8,.8,1),U.position.y=1,_.add(U),n.add(_);let W={g:_,ic:U,x:p.x,z:p.z,lvl:b,def:p,got:qe.found.includes(p.id),base:b+.5};_.visible=!W.got,r.pickups.push(W)}r.updatePickups=(p,_,b,L)=>{for(let C of r.pickups)C.got||(C.g.rotation.y+=p*1.2,C.g.position.y=C.base-.25+Math.sin(_*2+C.x)*.12,C.ic.position.y=1+Math.sin(_*3+C.z)*.08,Math.hypot(b.x-C.x,b.z-C.z)<1.1&&Math.abs((b.y||0)-C.lvl)<1.4&&(C.got=!0,C.g.visible=!1,L(C.def)))},r.resetPickups=()=>{for(let p of r.pickups)p.got=qe.found.includes(p.def.id),p.g.visible=!p.got};let ke=c("#e8eefc"),Ze=l("#4aa8ff",1.5),P=a("#f6f8ff",{roughness:.25});{let p=(se.minX+se.maxX)/2,_=(se.minZ+se.maxZ)/2,b=se.maxX-se.minX,L=se.maxZ-se.minZ;h(new Q(new Qe(b+.2,.12,L+.2),P),p,se.h-.36,_,!1),h(new Q(new Qe(b+.3,.07,.07),Ze),p,se.h-.3,se.maxZ+.12,!1),h(new Q(new Qe(.07,.07,L+.3),Ze),se.maxX+.12,se.h-.3,_,!1);for(let W=se.minX+.4;W<=se.maxX;W+=2)h(new Q(new et(.05,.05,1.05,8),ke),W,se.h+.52,se.maxZ,!1);for(let W=se.minZ+.4;W<=se.maxZ;W+=2)(W<We.minZ-.3||W>We.maxZ+.3)&&h(new Q(new et(.05,.05,1.05,8),ke),se.maxX,se.h+.52,W,!1);h(new Q(new Ot(2.4,.07,8,48),Ze),-20.5,se.h-.9,-16,!1).rotation.x=Math.PI/2;let C=(()=>{let W=document.createElement("canvas");W.width=W.height=256;let ee=W.getContext("2d");ee.strokeStyle="#7fb4ff",ee.lineWidth=10,ee.beginPath(),ee.arc(128,128,96,0,7),ee.stroke(),ee.lineWidth=22,ee.setLineDash([16,14]),ee.beginPath(),ee.arc(128,128,118,0,7),ee.stroke(),ee.setLineDash([]),ee.lineWidth=8,ee.beginPath(),ee.arc(128,128,40,0,7),ee.stroke();for(let ue=0;ue<6;ue++){let Ae=ue/6*6.283;ee.beginPath(),ee.moveTo(128+Math.cos(Ae)*44,128+Math.sin(Ae)*44),ee.lineTo(128+Math.cos(Ae)*92,128+Math.sin(Ae)*92),ee.stroke()}let Z=new Gt(W);return Z.colorSpace=bt,Z})(),U=new Q(new Ft(6,6),new zt({map:C,transparent:!0,opacity:.8,depthWrite:!1}));U.rotation.x=-Math.PI/2,U.position.set(-20,se.h+.03,-15.5),n.add(U);for(let[W,ee]of[[-25,-19.2],[-23,-19.2]])y(W,se.h+.3,ee,1.5,.6,.9,"#4f86ff",!0,{up:!0}),y(W,se.h+.75,ee-.35,1.5,.5,.2,"#6f9dff",!1);for(let[W,ee]of[[-26,-11.7],[-14.2,-20.5],[-26.2,-20.5]]){h(new Q(new et(.35,.28,.5,16),P),W,se.h+.25,ee);let Z=h(new Q(new wt(.55,14,10),a("#5fd08a")),W,se.h+.95,ee);Z.scale.y=1.2,d(W-.4,W+.4,ee-.4,ee+.4,{up:!0})}for(let W of[-24,-18,-15])h(new Q(new wt(.5,12,8),a("#4fbf7a")),W,se.h-.9,se.maxZ+.35,!1).scale.set(1.4,1,.8)}let S=(p,_)=>p>1.4&&p<3.8&&_<-7,$=(p,_,b)=>!(p<F+2+b||p>k-2-b||_<N+2+b||_>X-2-b||e.some(L=>p+b>L.minX&&p-b<L.maxX&&_+b>L.minZ&&_-b<L.maxZ)||i.some(L=>Math.hypot(L.x-p,L.z-_)<1.1+b)||r.stars.some(L=>Math.hypot(L.x-p,L.z-_)<1.4+b)||co.some(L=>Math.hypot(L.x-p,L.z-_)<1.6+b)||r.ramps.some(L=>p>L.minX-1-b&&p<L.maxX+1+b&&_>L.minZ-1-b&&_<L.maxZ+1+b)||_>11.5&&_<16.5||Math.hypot(p,_)<3+b||S(p,_)||p>1-b&&p<4.2+b&&_<-7||p>se.minX-1-b&&p<se.maxX+1+b&&_>se.minZ-1&&_<se.maxZ+1+b),me=(()=>{let p=document.createElement("canvas");p.width=256,p.height=160;let _=p.getContext("2d");_.fillStyle="#0c2a6b",_.fillRect(0,0,256,160),_.strokeStyle="#6fc3ff",_.lineWidth=3,_.shadowColor="#4aa8ff",_.shadowBlur=8,_.strokeRect(6,6,244,148),E(_,84,28,88,56,20),_.stroke(),_.beginPath(),_.arc(110,56,6,0,7),_.arc(146,56,6,0,7),_.stroke(),E(_,96,92,64,40,12),_.stroke(),_.beginPath(),_.moveTo(96,106),_.lineTo(60,126),_.moveTo(160,106),_.lineTo(196,126),_.stroke(),_.beginPath(),_.arc(30,30,12,0,7),_.stroke();let b=new Gt(p);return b.colorSpace=bt,b})(),ce=[],ge=0;for(let[p,_]of[[-9,-17],[-6,9],[6,3.5],[17,8.5],[22,10],[-20,4],[-17,19.5],[26,3],[-28,4],[27,22],[8,-17.5],[-27,22],[17,-15],[22,-18]]){if(ge>=8||!$(p,_,1.5))continue;ge++;let b=Math.atan2(-p,-_)+(Math.abs(p)<1,0),L=new xt;L.position.set(p,0,_),L.rotation.y=b,n.add(L);let C=new Q(new St(2.2,.85,.9,3,.08),a("#4f6fd0"));C.position.y=.43,C.castShadow=C.receiveShadow=!0,L.add(C);let U=new Q(new St(2.3,.08,1,2,.03),P);U.position.y=.88,L.add(U);let W=new Q(new Ft(1,.62),new zt({map:me}));W.position.set(-.5,1.35,.05),W.rotation.y=Math.PI,L.add(W);let ee=new Q(new St(1.08,.7,.06,2,.02),ke);ee.position.set(-.5,1.35,.09),L.add(ee);let Z=new Q(new Ft(.7,.55),new zt({map:me,transparent:!0,opacity:.55,depthWrite:!1,side:yn}));Z.position.set(.55,1.5,0),L.add(Z),ce.push({hl:Z,y:1.5,ph:p});for(let ue=0;ue<3;ue++){let Ae=new Q(new et(.04,.04,.2,8),a(["#ffc15e","#ff8fa3","#7bdcb5"][ue]));Ae.position.set(.1+ue*.12,1.02,-.2),L.add(Ae)}d(p-1.15,p+1.15,_-1.15,_+1.15)}s.push((p,_)=>{for(let b of ce)b.hl.position.y=b.y+Math.sin(_*1.6+b.ph)*.05,b.hl.material.opacity=.45+Math.sin(_*3+b.ph)*.1});let be=(()=>{let p=document.createElement("canvas");p.width=p.height=128;let _=p.getContext("2d");_.fillStyle="#4a6fd6",_.fillRect(0,0,128,128),_.fillStyle="#f2c14e",_.fillRect(0,0,128,14),_.fillRect(0,114,128,14),_.strokeStyle="#e9f0ff",_.lineWidth=6,_.lineCap="round",E(_,38,38,52,38,14),_.stroke(),_.fillStyle="#e9f0ff",_.beginPath(),_.arc(54,56,5,0,7),_.arc(74,56,5,0,7),_.fill(),_.beginPath(),_.moveTo(64,38),_.lineTo(64,28),_.stroke();let b=new Gt(p);return b.colorSpace=bt,b})(),re=0;for(let[p,_]of[[-30,10],[-30,11.2],[30,8],[30,9.2],[-31,-3],[30.5,-9],[30.5,-10.2],[-1.5,23.5],[1.2,23.5],[-30,24],[30,24.4],[14,24.5],[-14,24.5],[30.4,14],[-30.5,16]]){if(!$(p,_,.6))continue;re++;let b=new Q(new St(.95,.8,.95,3,.1),new on({map:be,roughness:.4,metalness:.1}));b.position.set(p,.4,_),b.rotation.y=(p*7+_)%.5,b.castShadow=b.receiveShadow=!0,n.add(b),d(p-.5,p+.5,_-.5,_+.5)}{let p=0,_=7,b=()=>(_=_*16807%2147483647)/2147483647;for(let L=0;L<400&&p<46;L++){let C=F+3+b()*(te-6),U=N+3+b()*(le-6);if(!$(C,U,.35))continue;p++;let W=p%4;if(W===0){let ee=w(.22,.07,["#c9a05a","#8fb8ff","#e8eefc"][p%3],8,!0);ee.rotation.x=-Math.PI/2,ee.position.set(C,.05,U),n.add(ee)}else if(W===1){let ee=new Q(new et(.07,.07,.22,6),ke);ee.rotation.z=Math.PI/2,ee.position.set(C,.07,U),ee.rotation.y=b()*3,n.add(ee)}else if(W===2){let ee=new Q(new Ot(.12,.03,6,14,Math.PI*4/3),c("#c9a05a"));ee.rotation.x=-Math.PI/2,ee.position.set(C,.04,U),n.add(ee)}else{let ee=new Q(new St(.28,.05,.2,2,.015),a("#2a8f6a"));ee.position.set(C,.03,U),ee.rotation.y=b()*3,n.add(ee);let Z=new Q(new Qe(.1,.03,.1),l("#7dffc9",.8));Z.position.set(C,.07,U),n.add(Z)}}}for(let[p,_]of[[-10,8],[9.5,20.5],[21,-9.5]]){let b=new Q(new Ft(6,6),new zt({map:(function(){let L=document.createElement("canvas");L.width=L.height=256;let C=L.getContext("2d");C.strokeStyle="#4f86ff",C.fillStyle="#4f86ff",C.globalAlpha=.5,C.lineWidth=12,C.beginPath(),C.arc(128,128,70,0,7),C.stroke();for(let W=0;W<12;W++){let ee=W/12*6.283;C.save(),C.translate(128+Math.cos(ee)*92,128+Math.sin(ee)*92),C.rotate(ee),C.fillRect(-14,-12,28,24),C.restore()}C.beginPath(),C.arc(128,128,22,0,7),C.fill();let U=new Gt(L);return U.colorSpace=bt,U})(),transparent:!0,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.set(p,.014,_),n.add(b)}let oe=[];function ve(p){let _=new xt,b=a("#f6f8ff",{roughness:.25}),L=new Q(new St(.42,.32,.36,3,.1),b);L.position.y=.4,_.add(L);let C=new Q(new wt(.22,18,14),b);C.position.y=.75,_.add(C);let U=document.createElement("canvas");U.width=128,U.height=96;let W=U.getContext("2d");W.fillStyle="#0b1026",E(W,4,4,120,88,30),W.fill(),W.strokeStyle=p,W.lineWidth=9,W.lineCap="round",W.shadowColor=p,W.shadowBlur=10,W.beginPath(),W.arc(40,56,14,1.15*Math.PI,1.85*Math.PI),W.stroke(),W.beginPath(),W.arc(88,56,14,1.15*Math.PI,1.85*Math.PI),W.stroke();let ee=new Gt(U);ee.colorSpace=bt;let Z=new Q(new Ft(.3,.22),new zt({map:ee,transparent:!0}));Z.position.set(0,.76,.2),_.add(Z);for(let he of[-1,1]){let $e=new Q(new St(.12,.2,.5,2,.05),a("#2c3358"));$e.position.set(he*.24,.12,0),_.add($e)}let ue=new Q(new wt(.04,8,8),l(p,1.6));ue.position.set(.05,1.03,0),_.add(ue);let Ae=new Q(new et(.01,.01,.1,6),ke);return Ae.position.set(.05,.96,0),_.add(Ae),_.scale.setScalar(1.25),n.add(_),_}{let p=0;for(let[_,b]of[[-12,-2],[12.5,1],[-22,12],[22,-5],[8,20.5],[-5,-15]]){if(!$(_,b,2.2))continue;let L=ve(["#4aa8ff","#7dffc9","#ffb86b"][p%3]);oe.push({g:L,x:_,z:b,r:1.6+p%2*.5,sp:.35+p*.05,ph:p*1.7}),p++}}s.push((p,_)=>{for(let b of oe){let L=_*b.sp+b.ph;b.g.position.set(b.x+Math.cos(L)*b.r,Math.abs(Math.sin(_*6+b.ph))*.02,b.z+Math.sin(L)*b.r),b.g.rotation.y=Math.atan2(-Math.sin(L),Math.cos(L))}});{let p=new xt;p.position.set(0,j-.4,10.5),p.rotation.x=Math.PI/2,n.add(p);let _=w(2.4,.4,"#e8eefc",20,!0);p.add(_),t.push({o:_,axis:"z",s:.12});let b=w(1,.4,"#c9a05a",10,!0);b.position.set(3.7,0,0),p.add(b),t.push({o:b,axis:"z",s:-.29})}return r.heightAt=(p,_,b,L)=>{let C=0;if(L)for(let U of r.risers)p>U.minX&&p<U.maxX&&_>U.minZ&&_<U.maxZ&&(C=Math.max(C,U.h));for(let U of r.ramps){if(!(p>U.minX&&p<U.maxX&&_>U.minZ&&_<U.maxZ))continue;if(U.flat){b>=U.needY&&(C=Math.max(C,U.h));continue}let W=U.axis==="x"?(p-U.minX)/(U.maxX-U.minX):(_-U.minZ)/(U.maxZ-U.minZ);U.rev&&(W=1-W);let ee=U.h0+(U.h1-U.h0)*W;C=Math.max(C,ee)}return C},r.animate=(p,_)=>{for(let b of s)b(p,_);r.water&&(r.water.material.emissiveIntensity=.45+Math.sin(_*1.5)*.12)},r}function qc(n,e,t,i=.5){let s=!1;for(let r=0;r<3;r++)for(let a of e){if(a.step&&t)continue;let o=n.y||0;if(a.up&&o<1.5||a.lo&&o>1.5)continue;let l=Math.max(a.minX,Math.min(n.x,a.maxX)),c=Math.max(a.minZ,Math.min(n.z,a.maxZ)),u=n.x-l,h=n.z-c,f=u*u+h*h;if(f<i*i){if(f>1e-8){let d=Math.sqrt(f);n.x+=u/d*(i-d),n.z+=h/d*(i-d)}else{let d=n.x-a.minX,m=a.maxX-n.x,M=n.z-a.minZ,g=a.maxZ-n.z,x=Math.min(d,m,M,g);x===d?n.x=a.minX-i:x===m?n.x=a.maxX+i:x===M?n.z=a.minZ-i:n.z=a.maxZ+i}a.step&&(s=!0)}}return s}function jp(n,e,t,i,s=10){let r=Math.sin(t),a=Math.cos(t),o=s;for(let l of i){if(l.step||l.up)continue;let c=-1e9,u=1e9;for(let[h,f,d,m]of[[n,r,l.minX,l.maxX],[e,a,l.minZ,l.maxZ]])if(Math.abs(f)<1e-9){if(h<d||h>m){c=1e9,u=-1e9;break}}else{let M=(d-h)/f,g=(m-h)/f;if(M>g){let x=M;M=g,g=x}c=Math.max(c,M),u=Math.min(u,g)}u>=c&&c>0&&c<o&&(o=c)}return o}var fo=()=>q("#mg");function Ir(){fo().classList.add("hidden"),fo().innerHTML=""}function qh(n,e){qe.badges.includes(n)||(qe.badges.push(n),Mt(),Xt(`\u{1F3C5} ${Di[n].label} obtenu ! De nouvelles pi\xE8ces sont d\xE9bloqu\xE9es.`,6e3)),e&&e()}function po(n,e){fo().classList.remove("hidden"),fo().innerHTML=`<div class="box"><div class="ph"><h2>${n}</h2><button class="btn" id="mgX">\u2715</button></div><p style="margin:0 0 6px;line-height:1.4">${e}</p><div id="mgBody"></div></div>`,q("#mgX").onclick=Ir}function Qp(n,e){n==="cables"?Yy(e):n==="wiring"?Jy(e):n==="kidwire"?$y(e):n==="kidquiz"?Zy(e):Ky(e)}function em(n,e){qe.kidDone.includes(n)||(qe.kidDone.push(n),qe.bonus++,Mt(),Xt("\u2B50 Tu as gagn\xE9 une \xE9toile !",4500)),e&&e()}function $y(n){let e=[["\u{1F50B}","La batterie"],["\u{1F50C}","Le convertisseur"],["\u{1F9E0}","Le cerveau"],["\u2699\uFE0F","Les moteurs"]],t=["La batterie donne l'\xE9nergie.","Le convertisseur r\xE8gle l'\xE9nergie pour le cerveau.","Le cerveau donne les ordres aux moteurs."],i=0,s=-1,r="Touche les deux pi\xE8ces qui brillent \u2728";po("\u{1F50C} Relie les pi\xE8ces","Fais passer l'\xE9nergie d'une pi\xE8ce \xE0 l'autre ! Pas de pi\xE8ge : tu ne peux pas te tromper.");function a(){let o=i>=3;q("#mgBody").innerHTML=`<div class="kidchain">${e.map((l,c)=>`
      <button class="kpiece ${!o&&(c===i||c===i+1)?"glow":""} ${c===s?"pick":""}" data-i="${c}"><span>${l[0]}</span><small>${l[1]}</small></button>${c<3?`<i class="klink ${c<i?"on":""}"></i>`:""}`).join("")}</div>
      <div class="fb ${o?"ok":""}">${o?"\u{1F389} Bravo ! Toute l'\xE9nergie circule : le robot s'allume !":r}</div>
      ${o?'<div class="row"><button class="btn go" id="kwOk">\u2B50 Terminer</button></div>':""}`,o&&(q("#kwOk").onclick=()=>{Ir(),em("kidwire",n)}),document.querySelectorAll(".kpiece").forEach(l=>l.onclick=()=>{if(i>=3)return;let c=+l.dataset.i;if(c!==i&&c!==i+1){r="Essaie plut\xF4t une pi\xE8ce qui brille \u2728",s=-1,a();return}if(s<0){s=c,r="Et maintenant, touche l'autre pi\xE8ce qui brille !",a();return}if(s===c){s=-1,r="Touche les deux pi\xE8ces qui brillent \u2728",a();return}r="\u2705 "+t[i],i++,s=-1,a()})}a()}function Zy(n){let e=[{q:"Quelle pi\xE8ce donne l'\xE9nergie au robot ?",a:"\u{1F50B}",o:["\u{1F50B}","\u{1F9E0}","\u{1F50A}"],ok:"Oui ! La batterie, c'est le ventre \xE0 \xE9nergie."},{q:"Quelle pi\xE8ce pense et donne les ordres ?",a:"\u{1F9E0}",o:["\u2699\uFE0F","\u{1F9E0}","\u{1F50B}"],ok:"Exact ! Le cerveau pense pour le robot."},{q:"Quelle pi\xE8ce fait tourner les roues ?",a:"\u2699\uFE0F",o:["\u2699\uFE0F","\u{1F50A}","\u{1F50C}"],ok:"Bravo ! Les moteurs font tourner les roues."},{q:"Quelle pi\xE8ce permet au robot de parler ?",a:"\u{1F50A}",o:["\u{1F4CF}","\u{1F50A}","\u{1F50B}"],ok:"Super ! Le haut-parleur fait parler le robot."},{q:"Quelle pi\xE8ce voit les murs devant le robot ?",a:"\u{1F4CF}",o:["\u{1F4CF}","\u{1F9E0}","\u2699\uFE0F"],ok:"Oui ! Le capteur de distance voit les murs, comme les yeux d'une chauve-souris."}],t=0,i="";po("\u2753 \xC0 quoi \xE7a sert ?","Touche la bonne image. Pas de souci si tu te trompes : tu peux r\xE9essayer !");function s(){if(t>=e.length){q("#mgBody").innerHTML='<div class="fb ok"><b>\u{1F389} Bravo, tu connais bien les pi\xE8ces !</b></div><div class="row"><button class="btn go" id="kqOk">\u2B50 Terminer</button></div>',q("#kqOk").onclick=()=>{Ir(),em("kidquiz",n)};return}let r=e[t];q("#mgBody").innerHTML=`<div class="dots">${e.map((a,o)=>`<i class="${o<t?"ok":o===t?"cur":""}"></i>`).join("")}</div>
      <p style="font-size:18px;font-weight:700">${r.q}</p>
      <div class="kidchoices">${r.o.map(a=>`<button class="kchoice" data-o="${a}">${a}</button>`).join("")}</div>
      <div class="fb" id="kqFb">${i}</div>`,document.querySelectorAll(".kchoice").forEach(a=>a.onclick=()=>{a.dataset.o===r.a?(a.classList.add("good"),q("#kqFb").className="fb ok",q("#kqFb").textContent="\u2705 "+r.ok,i="",setTimeout(()=>{t++,s()},1700)):(a.classList.add("wrong"),q("#kqFb").textContent="Presque ! Essaie une autre image \u{1F60A}")})}s()}function Yy(n){let e=[{q:"Une petite LED consomme <b>0,02 A</b>.",a:.02},{q:"Deux moteurs 6 V consomment <b>0,6 A chacun</b> : <b>1,2 A</b> au total.",a:1.2},{q:"Un convertisseur 5 V doit fournir <b>3 A</b> \xE0 un robot \xE0 jambes.",a:3},{q:"Deux moteurs 12 V consomment <b>1,2 A chacun</b> : <b>2,4 A</b> au total.",a:2.4},{q:"Un gros robot tire <b>7 A</b> de sa batterie.",a:7}],t=["fin","moyen","gros"],i=0,s=0,r=!1,a=[];po("\u{1F9F5} Quel c\xE2ble ?","Un fil trop fin <b>chauffe</b> quand trop de courant le traverse. Un fil trop gros marche, mais il est <b>lourd</b> et inutile. Choisis le <b>plus fin qui suffit</b> !");function o(){if(i>=e.length){let c=s>=4;q("#mgBody").innerHTML=`<div class="fb ${c?"ok":"ko"}"><b>${c?"\u{1F389} Bravo !":"Presque !"}</b> ${s}/${e.length} bonnes r\xE9ponses. ${c?"Tu connais la r\xE8gle : le courant d\xE9cide de la section du fil.":"Il en faut au moins 4. R\xE9essaie !"}</div><div class="row"><button class="btn go" id="mgOk">${c?"Continuer":"\u21BB R\xE9essayer"}</button></div>`,q("#mgOk").onclick=()=>{c?(Ir(),qh("cables",n)):(i=0,s=0,a.length=0,o())};return}let l=e[i];q("#mgBody").innerHTML=`<div class="dots">${e.map((c,u)=>`<i class="${a[u]||(u===i?"cur":"")}"></i>`).join("")}</div>
      <p style="font-size:16px;line-height:1.4">${l.q}</p>
      <div class="wires">${t.map(c=>{let u=kn[c];return`<button class="wirebtn" data-k="${c}" style="--h:${c==="fin"?5:c==="moyen"?11:20}px">${u.label}<div class="w"></div><small>supporte ${u.maxA} A</small></button>`}).join("")}</div>
      <div class="fb" id="fb">Quel fil choisis-tu ?</div><div class="row" id="nx"></div>`,r=!1,document.querySelectorAll(".wirebtn").forEach(c=>c.onclick=()=>{if(r)return;r=!0;let u=kn[c.dataset.k],h=t.find(d=>kn[d].maxA>=l.a),f=q("#fb");c.dataset.k===h?(s++,a[i]="ok",f.className="fb ok",f.innerHTML=`\u2705 Exact ! ${l.a} A passent dans un fil qui en supporte ${u.maxA} A : c'est le plus fin qui suffit.`):u.maxA<l.a?(a[i]="ko",c.classList.add("hot"),f.className="fb ko",f.innerHTML=`\u{1F525} Le fil chauffe ! Il ne supporte que ${u.maxA} A et ${l.a} A le traversent. Il fallait le fil \xAB ${kn[h].label} \xBB.`):(a[i]="ko",f.className="fb ko",f.innerHTML=`\u2696\uFE0F \xC7a marche, mais ce fil est trop gros : plus lourd et plus cher. \xAB ${kn[h].label} \xBB suffisait.`),q("#nx").innerHTML='<button class="btn main" id="nb">Suivant \u25B6</button>',q("#nb").onclick=()=>{i++,o()}})}o()}function Jy(n){let e=[{title:"Allume le moteur",tip:"Une pile a un <b>+</b> (rouge) et un <b>\u2212</b> (noir). Le courant part du + et revient au \u2212.",terms:[{id:"b+",n:"BAT+",o:"Batterie",x:60,y:60,c:"#ff6b6b"},{id:"b-",n:"BAT\u2212",o:"Batterie",x:60,y:140,c:"#33406b"},{id:"m+",n:"M+",o:"Moteur",x:320,y:60,c:"#ff6b6b"},{id:"m-",n:"M\u2212",o:"Moteur",x:320,y:140,c:"#33406b"}],nets:{P:["b+","m+"],N:["b-","m-"]},boxes:[[20,30,80,140,"\u{1F50B} Batterie 6 V"],[280,30,80,140,"\u2699\uFE0F Moteur 6 V"]]},{title:"Alimente le cerveau",tip:"Le cerveau ne supporte que <b>5 V</b>. La batterie donne 6 V : il faut passer par le <b>convertisseur</b>, qui transforme la tension.",terms:[{id:"b+",n:"BAT+",o:"Batterie",x:40,y:50,c:"#ff6b6b"},{id:"b-",n:"BAT\u2212",o:"Batterie",x:40,y:150,c:"#33406b"},{id:"i+",n:"IN+",o:"Convertisseur",x:150,y:50,c:"#ff6b6b"},{id:"i-",n:"IN\u2212",o:"Convertisseur",x:150,y:150,c:"#33406b"},{id:"o5",n:"5V",o:"Convertisseur",x:220,y:50,c:"#ff9f43"},{id:"og",n:"GND",o:"Convertisseur",x:220,y:150,c:"#4a90d9"},{id:"c5",n:"5V",o:"Cerveau",x:335,y:50,c:"#ff9f43"},{id:"cg",n:"GND",o:"Cerveau",x:335,y:150,c:"#4a90d9"}],nets:{P:["b+","i+"],N:["b-","i-"],V:["o5","c5"],G:["og","cg"]},boxes:[[10,25,60,150,"\u{1F50B} 6 V"],[125,25,120,150,"\u{1F50C} Convertisseur"],[310,25,50,150,"\u{1F9E0}"]]},{title:"Le robot complet",tip:"Les moteurs se branchent <b>directement</b> sur la batterie (ils sont costauds). Le cerveau et le capteur passent par le 5 V. Le capteur envoie son <b>signal</b> (SIG) au cerveau.",terms:[{id:"b+",n:"BAT+",o:"Batterie",x:30,y:40,c:"#ff6b6b"},{id:"b-",n:"BAT\u2212",o:"Batterie",x:30,y:150,c:"#33406b"},{id:"i+",n:"IN+",o:"Convertisseur",x:120,y:40,c:"#ff6b6b"},{id:"i-",n:"IN\u2212",o:"Convertisseur",x:120,y:150,c:"#33406b"},{id:"o5",n:"5V",o:"Convertisseur",x:190,y:40,c:"#ff9f43"},{id:"og",n:"GND",o:"Convertisseur",x:190,y:150,c:"#4a90d9"},{id:"c5",n:"5V",o:"Cerveau",x:270,y:40,c:"#ff9f43"},{id:"cg",n:"GND",o:"Cerveau",x:270,y:150,c:"#4a90d9"},{id:"cs",n:"SIG",o:"Cerveau",x:270,y:95,c:"#3ecf8e"},{id:"s5",n:"5V",o:"Capteur",x:350,y:40,c:"#ff9f43"},{id:"sg",n:"GND",o:"Capteur",x:350,y:150,c:"#4a90d9"},{id:"ss",n:"SIG",o:"Capteur",x:350,y:95,c:"#3ecf8e"},{id:"m+",n:"M+",o:"Moteurs",x:60,y:200,c:"#ff6b6b"},{id:"m-",n:"M\u2212",o:"Moteurs",x:120,y:200,c:"#33406b"}],nets:{P:["b+","i+","m+"],N:["b-","i-","m-"],V:["o5","c5","s5"],G:["og","cg","sg"],S:["cs","ss"]},boxes:[[5,20,50,150,"\u{1F50B}"],[100,20,110,150,"\u{1F50C}"],[245,20,50,150,"\u{1F9E0}"],[325,20,50,150,"\u{1F4CF}"],[40,180,110,40,"\u2699\uFE0F Moteurs"]]}],t=0,i=[],s=null;po("\u{1F50C} Brancher","Relie les bornes qui vont ensemble : touche une borne, puis l'autre. Attention aux erreurs : le jeu t'explique ce qui se passerait en vrai !");let r=(c,u)=>Object.keys(c.nets).find(h=>c.nets[h].includes(u));function a(c,u,h){let f=r(c,u.id),d=r(c,h.id),m=new Set([f,d]);return m.has("P")&&m.has("N")?"\u{1F4A5} <b>Court-circuit !</b> Tu relies le + au \u2212 sans rien entre les deux : un \xE9norme courant passe, les fils chauffent et \xE7a peut prendre feu.":u.o===h.o?"Ces deux bornes sont sur le m\xEAme composant : il n'y a rien \xE0 relier ici.":m.has("P")&&(m.has("V")||m.has("S"))?"\u{1F525} <b>Surtension !</b> La batterie envoie 6 V, mais le cerveau et les capteurs ne supportent que 5 V. Il faut passer par le convertisseur.":m.has("V")&&m.has("G")||m.has("V")&&m.has("N")?"\u{1F4A5} <b>Court-circuit !</b> Le 5 V reli\xE9 \xE0 la masse (GND) sans rien entre les deux.":m.has("S")?"\u{1F4E1} Le fil de <b>signal</b> (SIG) sert \xE0 envoyer une information, pas du courant : il va du capteur au cerveau, pas ailleurs.":"\u2194\uFE0F <b>Polarit\xE9 invers\xE9e !</b> Un + doit aller avec un +, un \u2212 avec un \u2212. Sinon le moteur tourne \xE0 l'envers ou le circuit ne marche pas, et l'\xE9lectronique peut \xEAtre ab\xEEm\xE9e."}function o(c){return Object.values(c.nets).every(u=>{let h={};u.forEach(d=>h[d]=d);let f=d=>h[d]===d?d:h[d]=f(h[d]);return i.filter(d=>u.includes(d[0])&&u.includes(d[1])).forEach(d=>{h[f(d[0])]=f(d[1])}),new Set(u.map(f)).size===1})}function l(c,u){let h=e[t],f=t===2?235:195,d=m=>h.terms.find(M=>M.id===m);q("#mgBody").innerHTML=`<div class="dots">${e.map((m,M)=>`<i class="${M<t?"ok":M===t?"cur":""}"></i>`).join("")}</div>
      <b>Niveau ${t+1} : ${h.title}</b><div style="font-size:13px;margin:4px 0">${h.tip}</div>
      <svg class="board" viewBox="0 0 380 ${f}">
        ${h.boxes.map(m=>`<rect x="${m[0]}" y="${m[1]}" width="${m[2]}" height="${m[3]}" rx="12" fill="#fff" stroke="#9aa5c7" stroke-width="2"/><text x="${m[0]+m[2]/2}" y="${m[1]+14}" text-anchor="middle">${m[4]}</text>`).join("")}
        ${i.map(m=>`<line x1="${d(m[0]).x}" y1="${d(m[0]).y}" x2="${d(m[1]).x}" y2="${d(m[1]).y}" stroke="${d(m[0]).c}" stroke-width="5" stroke-linecap="round"/>`).join("")}
        ${h.terms.map(m=>`<circle class="term ${s===m.id?"sel":""}" data-id="${m.id}" cx="${m.x}" cy="${m.y}" r="11" fill="${m.c}"/><text x="${m.x}" y="${m.y+25}" text-anchor="middle" style="font-size:10px">${m.n}</text>`).join("")}
      </svg>
      <div class="fb ${u||""}" id="fb">${c||"Touche une borne pour commencer."}</div>
      <div class="row" style="margin-top:0"><button class="btn" id="wClr">\u{1F5D1} Effacer les fils</button></div>`,document.querySelectorAll(".term").forEach(m=>m.addEventListener("click",()=>{let M=d(m.dataset.id);if(!s){s=M.id,l(`Borne ${M.o} ${M.n} choisie. Relie-la \xE0 quelle autre borne ?`);return}if(s===M.id){s=null,l();return}let g=d(s);s=null,r(h,g.id)===r(h,M.id)?(i.some(x=>x[0]===g.id&&x[1]===M.id||x[0]===M.id&&x[1]===g.id)||i.push([g.id,M.id]),o(h)?t===e.length-1?(l("\u{1F389} Tout est branch\xE9 correctement : le robot s'allume !","ok"),q("#mgBody").insertAdjacentHTML("beforeend",'<div class="row"><button class="btn go" id="wDone">Terminer</button></div>'),q("#wDone").onclick=()=>{Ir(),qh("wiring",n)}):(l("\u2705 Circuit complet !","ok"),q("#mgBody").insertAdjacentHTML("beforeend",'<div class="row"><button class="btn main" id="wNext">Niveau suivant \u25B6</button></div>'),q("#wNext").onclick=()=>{t++,i=[],l()}):l("\u2705 Bon branchement ! Continue.","ok")):l(a(h,g,M),"ko")})),q("#wClr").onclick=()=>{i=[],s=null,l()}}l()}function Ky(n){po("\u{1F525} Souder","Pour souder, on chauffe la pastille <b>et</b> le fil <b>ensemble</b>, puis on fait fondre l'\xE9tain. <b>Maintiens</b> ta pression sur une pastille pour chauffer : rel\xE2che quand la jauge est dans la <b>zone verte</b> (l'\xE9tain fond alors parfaitement).");let e=3,t=Array(e).fill("todo"),i=0,s=-1,r=0,a=0,o=[58,82],l="Maintiens le doigt (ou la souris) sur une pastille.",c="";function u(){q("#mgBody").innerHTML=`<div class="gauge"><div class="zone" style="left:${o[0]}%;width:${o[1]-o[0]}%"></div><div class="fill" id="gFill" style="width:${i}%"></div></div>
      <div class="small">\u{1F321}\uFE0F Temp\xE9rature du fer : trop froid \u25C2 zone verte \u25B8 trop chaud</div>
      <div class="pads">${t.map((d,m)=>`<div class="pad ${d==="ok"?"done":d==="cold"?"cold":d==="burn"?"burn":""} ${s===m?"heat":""}" data-i="${m}">${d==="ok"?"\u2728":d==="cold"?"\u{1F9CA}":d==="burn"?"\u{1F4A8}":"\u{1F525}"}</div>`).join("")}</div>
      <div class="fb ${c}" id="fb">${l}</div>
      <div class="row" style="margin-top:0"><button class="btn" id="sRe">\u21BB Recommencer</button></div>
      <div class="small">Une bonne soudure est <b>brillante</b> et en forme de petit c\xF4ne. Terne = soudure froide (mauvais contact). Noire = pastille br\xFBl\xE9e.</div>`,document.querySelectorAll(".pad").forEach(d=>{d.addEventListener("pointerdown",M=>{let g=+d.dataset.i;t[g]!=="ok"&&(M.preventDefault(),s=g,i=0,a=performance.now(),d.classList.add("heat"),d.setPointerCapture(M.pointerId),h())});let m=()=>{s<0||f()};d.addEventListener("pointerup",m),d.addEventListener("pointercancel",m)}),q("#sRe").onclick=()=>{t=Array(e).fill("todo"),i=0,s=-1,l="On recommence !",c="",o=[58,82],u()}}function h(){cancelAnimationFrame(r),r=requestAnimationFrame(d=>{if(s<0||fo().classList.contains("hidden"))return;let m=Math.min(.05,(d-a)/1e3);a=d,i=Math.min(115,i+m*32);let M=q("#gFill");M&&(M.style.width=Math.min(100,i)+"%"),h()})}function f(){let d=s;if(s=-1,cancelAnimationFrame(r),i>=o[0]&&i<=o[1]?(t[d]="ok",l="\u2705 Soudure brillante et bien accroch\xE9e !",c="ok",o=[50+Math.random()*12,78+Math.random()*8]):i<o[0]?(t[d]="cold",l="\u{1F9CA} <b>Soudure froide</b> : tu as rel\xE2ch\xE9 trop t\xF4t, l'\xE9tain n'a pas bien fondu. Elle a l'air d'accrocher mais le contact est mauvais. Touche la pastille pour recommencer.",c="ko"):(t[d]="burn",l="\u{1F4A8} <b>Pastille br\xFBl\xE9e</b> : trop de chaleur trop longtemps, le cuivre se d\xE9colle. Touche la pastille pour recommencer.",c="ko"),i=0,t.every(m=>m==="ok")){u(),q("#fb").className="fb ok",q("#fb").innerHTML="\u{1F389} Les 3 soudures sont parfaites !",q("#mgBody").insertAdjacentHTML("beforeend",'<div class="row"><button class="btn go" id="sDone">Terminer</button></div>'),q("#sDone").onclick=()=>{Ir(),qh("soudure",n)};return}u(),document.querySelectorAll(".pad").forEach(m=>{let M=+m.dataset.i;(t[M]==="cold"||t[M]==="burn")&&m.addEventListener("pointerdown",()=>{t[M]="todo"},{capture:!0})})}u()}var mo="outside",Ds="",Zh=()=>{},tm={chassis:n=>`\u2696\uFE0F ${n.weight} kg`,body:n=>`\u2696\uFE0F ${n.weight} kg`,head:n=>`\u2696\uFE0F ${n.weight} kg`,eyes:()=>"",arms:n=>n.weight?`\u2696\uFE0F ${n.weight} kg`:"",battery:n=>`${qt(n.volt)} V \xB7 ${n.mah} mAh`,motors:n=>`${n.volt} V \xB7 ${n.amp} A`,buck:n=>`5 V \xB7 ${n.amp} A max`,brain:n=>`${n.amp} A`,wire:n=>`max ${n.maxA} A`,modules:n=>`${n.amp} A`},$c={chassis:Ni,body:Wc,head:oo,eyes:Xc,arms:lo,battery:is,motors:ss,buck:Rr,brain:Cr,wire:kn,modules:wr},Yh=["battery","motors","buck","brain","wire"],Kn=()=>Ct.kid,Ls=(n,e)=>{let t=$c[n][e];return Kn()&&t.kidLabel||t.label};function cn(n,e){let t=$c[n];return'<div class="cards">'+Object.entries(t).map(([i,s])=>{let r=!Is(s,qe,Kn()),a=n==="modules"?Me.modules.includes(i):Me[n]===i,o=!Kn()&&a&&e&&e.bad[{battery:"battery",motors:"motors",buck:"buck",wire:"wire"}[n]],l=r?s.find&&!qe.found.includes(s.find)?"\xC0 trouver dans le labo":"Brevet : "+Di[s.unlock].label:Kn()?"":tm[n]?tm[n](s):"";return`<button class="card ${a?"sel":""} ${r?"locked":""} ${o?"bad":""}" data-f="${n}" data-k="${i}"><span class="ic">${r?"\u{1F512}":s.icon}</span><b>${Ls(n,i)}</b><small>${l}</small></button>`}).join("")+"</div>"}function jy(n){let e=n.servo,t=n.bad,i=l=>l?"#ff6b6b":"#3ecf8e",s=(l,c,u,h,f,d,m)=>`<rect x="${l}" y="${c}" width="${u}" height="${h}" rx="8" fill="${m?"#ffe3e3":"#fff"}" stroke="${m?"#ff6b6b":"#33406b"}" stroke-width="2.5"/><text x="${l+u/2}" y="${c+15}" text-anchor="middle">${f}</text><text x="${l+u/2}" y="${c+28}" text-anchor="middle" style="font-weight:400">${d}</text>`,r=(l,c,u,h,f,d,m,M)=>`<line x1="${l}" y1="${c}" x2="${u}" y2="${h}" stroke="${i(f)}" stroke-width="${f?4:3}" stroke-linecap="round"/>${d?`<text x="${m}" y="${M}" text-anchor="middle" style="font-size:9px">${d}</text>`:""}`,a=is[Me.battery],o=ss[Me.motors];return`<svg class="sch" viewBox="0 0 380 150" role="img" aria-label="Sch\xE9ma \xE9lectrique du robot">
    ${s(8,55,76,40,"\u{1F50B} Batterie",qt(a.volt)+" V",t.battery)}
    ${s(118,8,82,40,"\u{1F50C} Convertisseur","\u2192 5 V \xB7 "+n.bu+" A max",t.buck)}
    ${s(232,8,62,40,"\u{1F9E0} Cerveau",Me.brain==="ai"?"IA":"micro",!1)}
    ${s(310,8,62,40,"\u{1F9E9} Modules",Me.modules.length+" install\xE9(s)",!1)}
    ${s(118,100,120,40,e?"\u{1F9BF} 4 servomoteurs":"\u2699\uFE0F 2 moteurs",e?"5 V (via convertisseur)":o.volt+" V",t.motors)}
    ${r(84,68,118,30,t.wire,"",0,0)}${r(200,28,232,28,!1)}${r(294,28,310,28,!1)}
    ${e?r(160,48,160,100,t.buck):r(84,82,118,118,t.wire||t.motors,qt(a.volt)+" V",96,108)}
    <text x="190" y="82" text-anchor="middle">fil principal : ${qt(n.iBatt)} A / ${n.wire} A max</text>
  </svg>`}function Qy(){let n=(t,i)=>`<div class="kp"><span>${t}</span><small>${i}</small><i>\u2705</i></div>`,e=Ni[Me.chassis].servo?n("\u{1F9BF}","Jambes"):n("\u2699\uFE0F",Ls("motors",Me.motors));return`<div class="kidflow">${n("\u{1F50B}",Ls("battery",Me.battery))}<b>\u279C</b>${n("\u{1F50C}",Ls("buck",Me.buck))}<b>\u279C</b>${n("\u{1F9E0}",Ls("brain",Me.brain))}<b>\u279C</b>${e}</div>`}function $h(n,e,t){let i=n<=e+1e-9;return`<div class="m">${t} : ${qt(n)} / ${qt(e)}<div class="bar"><i class="${i?"ok":"bad"}" style="width:${Math.min(100,n/e*100)}%"></i></div></div>`}function eb(n){if(Kn())return'<div class="m kidok">\u2705 Tout marche ensemble : le robot est pr\xEAt \xE0 jouer !</div>';let e="";return n.servo||(e+=`<div class="m">\u26A1 Tension : batterie ${qt(is[Me.battery].volt)} V \u2192 moteurs ${ss[Me.motors].volt} V ${n.bad.motors?"\u274C":"\u2705"}</div>`),e+=$h(n.i5,n.bu,"\u{1F50C} Courant en 5 V (convertisseur)")+$h(n.iBatt,n.wire,"\u{1F9F5} Courant dans le fil principal (A)")+$h(n.weight,n.load,"\u2696\uFE0F Poids (kg)"),e+=`<div class="m">\u{1F50B} Autonomie estim\xE9e : environ ${Math.round(n.autonomy)} min \xB7 \u{1F3C3} vitesse : ${qt(n.speed)}</div>`,e+=n.ok?'<div class="m">\u2705 Toutes les pi\xE8ces fonctionnent ensemble !</div>':n.problems.map(t=>`<div class="warn"><b>${t.icon} ${t.title}</b>${t.why}<br><i>\u{1F4A1} ${t.fix}</i></div>`).join(""),e+=n.warnings.map(t=>`<div class="note">\u2139\uFE0F ${t}</div>`).join(""),e}function Jh(){return Ar.map(n=>{let e=ns[n],t=Me.pers[n];return`<div class="pers">
      <div class="prow"><span class="pl" title="${e.opp}">${e.oppIcon}<small>${e.opp}</small></span>
        <input type="range" class="persRange" data-k="${n}" min="0" max="100" step="1" value="${t}" aria-label="${e.label} / ${e.opp}">
        <span class="pr" title="${e.label}">${e.icon}<small>${e.label}</small></span></div>
      <div class="pdesc" data-k="${n}">${Vh(n,t)}</div></div>`}).join("")}function tb(n){if(mo==="outside")return`<h3>Nom</h3><input id="nameIn" maxlength="14" autocomplete="off" value="${Me.name.replace(/"/g,"")}">
      <h3>Ch\xE2ssis (comment il se d\xE9place)</h3>${cn("chassis")}
      <h3>Corps</h3>${cn("body")}<h3>T\xEAte</h3>${cn("head")}<h3>Yeux</h3>${cn("eyes")}<h3>Bras</h3>${cn("arms")}
      <h3>Couleur principale</h3><div class="cards" style="gap:9px">${ao.map(e=>`<button class="sw ${Me.color===e?"sel":""}" data-color="${e}" style="background:${e}" aria-label="couleur"></button>`).join("")}</div>
      <h3>Couleur des d\xE9tails</h3><div class="cards" style="gap:9px">${ao.map(e=>`<button class="sw ${Me.color2===e?"sel":""}" data-color2="${e}" style="background:${e}" aria-label="couleur"></button>`).join("")}</div>`;if(mo==="inside"){if(Kn()){let t=i=>qe.kidDone.includes(i)?"\u2B50":"";return`<div class="note kidhelp">\u{1F9D2} Touche une pi\xE8ce pour savoir \xE0 quoi elle sert. Les autres pi\xE8ces s'arrangent toutes seules pour que \xE7a marche !</div>
        <h3>Ton robot, vu de l'int\xE9rieur</h3>${Qy()}
        <h3>Batterie</h3>${cn("battery")}
        ${n.servo?"":`<h3>Moteurs</h3>${cn("motors")}`}
        <h3>Convertisseur</h3>${cn("buck")}<h3>Cerveau</h3>${cn("brain")}<h3>Fil</h3>${cn("wire")}
        <h3>Capteurs et modules</h3>${cn("modules")}
        <h3>Petits jeux \u2B50</h3><div class="row" style="margin-top:0">
          <button class="btn go" data-mg="kidwire">\u{1F50C} Relie les pi\xE8ces ${t("kidwire")}</button>
          <button class="btn go" data-mg="kidquiz">\u2753 \xC0 quoi \xE7a sert ? ${t("kidquiz")}</button></div>`}let e=(t,i)=>`<button class="btn ${qe.badges.includes(i)?"go":""}" data-mg="${t}">${Di[i].icon} ${t==="cables"?"Quel c\xE2ble ?":t==="wiring"?"Brancher":"Souder"} ${qe.badges.includes(i)?"\u2713":""}</button>`;return`<h3>Sch\xE9ma \xE9lectrique</h3>${jy(n)}
      <h3>Batterie</h3>${cn("battery",n)}
      ${n.servo?'<div class="note">\u{1F9BF} Les jambes utilisent 4 servomoteurs aliment\xE9s en 5 V par le convertisseur : les moteurs 6 V / 12 V ne servent pas.</div>':`<h3>Moteurs</h3>${cn("motors",n)}`}
      <h3>Convertisseur</h3>${cn("buck",n)}<h3>Cerveau</h3>${cn("brain",n)}<h3>Fil principal</h3>${cn("wire",n)}
      <h3>Modules (clique pour installer)</h3>${cn("modules",n)}
      <h3>Mini-jeux : passe tes brevets \u{1F3C5}</h3><div class="row" style="margin-top:0">${e("cables","cables")}${e("wiring","wiring")}${e("soudure","soudure")}</div>
      <div class="note">Chaque brevet d\xE9bloque de nouvelles pi\xE8ces. Le brevet d'\xE9volution se gagne dans la salle de programmation.</div>`}return`<h3>Personnalit\xE9</h3><div class="note" style="margin-top:0">D\xE9place chaque curseur quand tu veux, m\xEAme en jouant (bouton \u{1F3AD} en haut). Vers la gauche : le contraire du trait. Vers la droite : le trait.</div>
    <div id="persBox">${Jh()}</div>
    <div class="note">Toutes les combinaisons sont possibles : m\xEAme un robot tr\xE8s bougon reste adorable \u{1F496}. Appuie sur \xAB Blague \xBB pour le voir en action !</div>`}function rs(){let n=fi(Me);return document.querySelectorAll("#tabs .btn").forEach(e=>e.classList.toggle("on",e.dataset.tab===mo)),q("#tabBody").innerHTML=tb(n),q("#infoBox").innerHTML=Ds||(Kn()?"\u{1F446} Touche une pi\xE8ce pour savoir \xE0 quoi elle sert !":"\u{1F446} Touche une pi\xE8ce pour savoir \xE0 quoi elle sert et pourquoi on la choisit.<br><small>\u2696\uFE0F poids \xB7 \u26A1 courant \xB7 V = volts (la pouss\xE9e) \xB7 A = amp\xE8res (la quantit\xE9 de courant)</small>"),q("#meter").innerHTML=eb(n),q("#btnOk").disabled=!n.ok,n}function nb(n,e){let t=$c[n][e],i=!Is(t,qe,Kn());if(Kn()){Ds=`<b>${t.icon} ${Ls(n,e)}</b><br>${t.kid||t.desc}`;return}Ds=`<b>${t.icon} ${t.label}</b><br>${t.desc}<br><i>${t.why||""}</i>`+(t.fn?`<br>\u27A1\uFE0F D\xE9bloque <code>${t.fn}</code> en Python.`:"")+(i?`<br>\u{1F512} <b>Verrouill\xE9</b> : ${$p(t,qe)}`:"")}function ib(n){let e={};if(Yh.forEach(s=>e[s]=Me[s]),!Pr(Me,qe,!0,n))return;let i=Yh.filter(s=>s!==n&&Me[s]!==e[s]&&!(s==="motors"&&Ni[Me.chassis].servo));i.length&&(Ds+=`<br><br>\u{1F527} <b>J'ai adapt\xE9 :</b> ${i.map(s=>Ls(s,Me[s])).join(", ")}, pour que tout marche ensemble.`)}function nm(n,e){mo=n||"outside",Ds="",Zh=e||(()=>{}),rs()}function im(){Ds="",rs()}function sm(){q("#tabs").addEventListener("click",n=>{let e=n.target.closest("[data-tab]");e&&(mo=e.dataset.tab,Ds="",rs(),q("#builder").scrollTop=0)}),q("#tabBody").addEventListener("input",n=>{n.target.id==="nameIn"&&(Me.name=n.target.value.slice(0,14),Mt())}),q("#tabBody").addEventListener("click",n=>{let e=n.target.closest(".card[data-f]");if(e){let r=e.dataset.f,a=e.dataset.k,o=$c[r][a];if(nb(r,a),!Is(o,qe,Kn())){rs();return}r==="modules"?Me.modules=Me.modules.includes(a)?Me.modules.filter(l=>l!==a):[...Me.modules,a]:Me[r]=a,Kn()&&ib(Yh.includes(r)?r:null),ut.rebuildRobot(),rs(),Mt(),Zh();return}let t=n.target.closest("[data-color]");if(t){Me.color=t.dataset.color,ut.rebuildRobot(),rs(),Mt();return}let i=n.target.closest("[data-color2]");if(i){Me.color2=i.dataset.color2,ut.rebuildRobot(),rs(),Mt();return}let s=n.target.closest("[data-mg]");s&&Qp(s.dataset.mg,()=>{rs(),Mt(),Zh()})}),q("#btnTry").addEventListener("click",()=>ut.tryGag()),document.addEventListener("input",n=>{let e=n.target.closest&&n.target.closest(".persRange");if(!e)return;let t=e.dataset.k;Me.pers[t]=+e.value,document.querySelectorAll(`.pdesc[data-k="${t}"]`).forEach(i=>i.textContent=Vh(t,Me.pers[t])),document.querySelectorAll(`.persRange[data-k="${t}"]`).forEach(i=>{i!==e&&(i.value=e.value)}),Mt(),ut.persChanged&&ut.persChanged(!1)}),document.addEventListener("change",n=>{n.target.closest&&n.target.closest(".persRange")&&ut.persChanged&&ut.persChanged(!0)})}var as=null,Jc=!1,Ui="",In=null,sb=0,rb=!0,yo=!1,xo=0,_o="fast",ls=null,id=1;function go(){let n=q("#pyState");n.textContent=Ui?"\u26A0\uFE0F Python indisponible":Jc?"\u{1F40D} Python pr\xEAt":"\u23F3 Python se r\xE9veille\u2026",n.title=Ui}function Eo(){if(!as){try{as=new Worker("pyworker.js",{type:"module"})}catch(n){Ui=String(n.message||n),go();return}as.onmessage=n=>{let e=n.data;e.type==="ready"?(Jc=!0,go()):e.type==="fatal"?In?(In.reject(new Error(e.msg)),In=null):(Ui=e.msg,go()):e.type==="result"&&In&&In.id===e.id&&(clearTimeout(In.timer),In.resolve(e),In=null)},as.onerror=n=>{Ui=n.message||"Erreur du moteur Python",go(),In&&(In.reject(new Error(Ui)),In=null)},as.postMessage({type:"init"}),go()}}function ab(){try{as.terminate()}catch{}as=null,Jc=!1,Ui="",Eo()}function ob(n,e,t){return new Promise((i,s)=>{let r=++sb;In={id:r,resolve:i,reject:s,timer:setTimeout(()=>{In=null,ab(),s(new Error("timeout"))},1e4)},as.postMessage({type:"run",id:r,code:n,world:e,caps:t})})}function rm(n){let e=n.type,t=n.msg||"";if(e==="SyntaxError"||e==="IndentationError"||e==="TabError")return/expected ':'/.test(t)?"Il manque les deux-points \xAB : \xBB \xE0 la fin de cette ligne.":/unexpected indent/.test(t)?"Cette ligne est d\xE9cal\xE9e sans raison : v\xE9rifie les espaces au d\xE9but.":/expected an indented block/.test(t)?"Apr\xE8s les deux-points \xAB : \xBB, il faut au moins une ligne d\xE9cal\xE9e de 4 espaces.":/unindent does not match/.test(t)?"Le d\xE9calage de cette ligne ne correspond \xE0 aucune ligne au-dessus.":/never closed|unterminated|EOL|EOF/.test(t)?"Une parenth\xE8se ou un guillemet n'est pas ferm\xE9.":"Python ne comprend pas cette ligne. V\xE9rifie les parenth\xE8ses, les guillemets et les deux-points.";if(e==="NameError"){let i=/name '(\w+)'/.exec(t);return`Je ne connais pas \xAB ${i?i[1]:"?"} \xBB. V\xE9rifie l'orthographe, ou cr\xE9e-le d'abord (variable avec =, fonction avec def).`}return e==="ZeroDivisionError"?"On ne peut pas diviser par z\xE9ro !":e==="Stop"?"Ton programme est trop long ou ne s'arr\xEAte jamais (limite : 500 actions). V\xE9rifie ta boucle !":e==="RobotError"||e==="ImportError"||e==="ModuleNotFoundError"||(e==="TypeError"||e==="ValueError")&&/\(\)/.test(t)&&/[éèà]/.test(t)?t:`${e} : ${t}`}var jh=[];function vo(n,e){q("#codeArea").classList.toggle("hidden",n),q("#codeView").classList.toggle("hidden",!n),n&&(jh=e.split(`
`),q("#codeView").innerHTML=jh.map((t,i)=>`<span class="ln" data-n="${i+1}"><i>${i+1}</i>${t.replace(/&/g,"&amp;").replace(/</g,"&lt;")||" "}</span>`).join("")),q("#trace").classList.toggle("hidden",!n)}function am(n,e="cur"){let t=q("#codeView");t.querySelectorAll(".ln.cur,.ln.err").forEach(s=>s.classList.remove("cur","err"));let i=t.querySelector(`.ln[data-n="${n}"]`);i&&(i.classList.add(e),i.scrollIntoView({block:"nearest"}))}function lb(n){return n=n.trim(),/^for\s/.test(n)?"\u{1F501} Boucle <code>for</code> : le robot va r\xE9p\xE9ter les lignes d\xE9cal\xE9es en dessous.":/^while\s/.test(n)?"\u{1F504} Boucle <code>while</code> : on teste la condition. Tant qu'elle est vraie, on recommence.":/^if\s/.test(n)||/^elif\s/.test(n)?"\u2753 Test <code>if</code> : on regarde si la condition est vraie pour d\xE9cider quoi faire.":/^def\s/.test(n)?"\u{1F4E6} D\xE9finition d'une fonction : on la range dans la m\xE9moire, mais elle ne s'ex\xE9cute pas encore.":/^[A-Za-z_]\w*\s*=/.test(n)?"\u{1F3F7}\uFE0F Variable : on range une valeur dans une bo\xEEte avec un nom.":`\u25B6 J'ex\xE9cute : <code>${n.replace(/</g,"&lt;")}</code>`}function cb(n){am(n.l);let e=jh[n.l-1]||"",t;n.k==="call"?t=`\u{1F4DE} <b>J'appelle la fonction ${n.f}()</b> : le robot saute dedans.`:n.k==="return"?t=`\u21A9\uFE0F <b>Fin de ${n.f==="programme"?"le programme":n.f+"()"}</b>${n.r!==void 0&&n.r!=="None"?" \xB7 renvoie "+n.r:""}.`:n.k==="act"?t=`\u{1F916} Le robot ex\xE9cute <code>${n.n}(${(n.g||[]).map(s=>typeof s=="string"?'"'+s+'"':s).join(", ")})</code>`:n.k==="sense"?t=`\u{1F4E1} Capteur <code>${n.n}()</code> r\xE9pond : <b>${n.r===!0?"oui":n.r===!1?"non":String(n.r).replace(".",",")}</b>`:t=lb(e),q("#trEvent").innerHTML=`<small>ligne ${n.l}</small> \xB7 ${t}`,q("#trStack").innerHTML=(n.s||["programme"]).map((s,r,a)=>`<span class="st ${r===a.length-1?"top":""}">${s==="programme"?"\u{1F4C4} programme":"\u{1F4E6} "+s+"()"}</span>`).reverse().join("");let i=Object.entries(n.v||{});q("#trVars").innerHTML=i.length?i.map(([s,r])=>`<div><code>${s} = ${String(r).replace(/</g,"&lt;")}</code></div>`).join(""):"<small>aucune pour l'instant</small>"}function ub(n){let e=q("#trLog");e.insertAdjacentHTML("beforeend",`<div>${n.n}(${(n.g||[]).map(t=>typeof t=="string"?'"'+t+'"':t).join(", ")})</div>`),e.scrollTop=e.scrollHeight}var Qh=[{id:"m1",title:"Premiers pas",text:"Fais avancer le robot de 3 pas.",hint:"avancer(3)",ok:n=>n.moves>=3},{id:"m2",title:"La boucle magique",text:"Dessine un carr\xE9 avec une boucle <code>for</code> (au lieu de recopier 4 fois).",hint:`for i in range(4):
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
reculer(2)`,need:"touch",ok:n=>n.touched&&n.backs>=1}],hb={speaker:"un haut-parleur",distance:"un capteur de distance",touch:"un capteur de toucher"};function om(){let n=Qh.find(i=>!qe.missions.includes(i.id)),e=qe.missions.length,t=uo(Me);q("#mission").innerHTML=n?`\u{1F3AF} <b>Mission ${e+1}/${Qh.length} : ${n.title}</b><br>${n.text}${n.need&&!t[n.need]?`<br>\u{1F512} Il te faut <b>${hb[n.need]}</b> : installe-le \xE0 l'\xE9tabli (onglet Int\xE9rieur).`:""}<details><summary style="cursor:pointer;opacity:.75">Un indice ?</summary><code style="white-space:pre-wrap;display:block">${n.hint}</code></details>`:"\u{1F3C6} <b>Toutes les missions sont r\xE9ussies !</b> Va \xE0 la station d'\xE9volution \u{1F9EC}, ou invente tes propres programmes."}var ed=[{id:"k1",title:"Avance !",text:"Appuie sur \xAB avancer \xBB deux fois, puis sur \u25B6.",ok:n=>n.moves>=2},{id:"k2",title:"Tourne !",text:"Fais avancer le robot, puis tourner \xE0 droite.",ok:n=>n.moves>=1&&n.turns>=1},{id:"k3",title:"Le carr\xE9 magique",text:"Utilise \xAB \u{1F501} r\xE9p\xE9ter \xBB pour faire un carr\xE9 : avancer + tourner, 4 fois !",ok:n=>n.stats.for>=1&&n.moves>=4&&n.turns>=3},{id:"k4",title:"Le robot parle",text:"Fais dire quelque chose au robot, puis fais-lui faire une blague.",ok:n=>n.calls.dire>=1&&n.gags>=1}];function lm(){let n=ed.find(t=>!qe.kidMissions.includes(t.id)),e=qe.kidMissions.length;q("#kidMission").innerHTML=n?`\u{1F3AF} <b>D\xE9fi ${e+1}/${ed.length} : ${n.title}</b><br>${n.text}`:"\u{1F3C6} <b>Tous les d\xE9fis sont r\xE9ussis !</b> Invente tes propres programmes."}function db(n){let e=n.events,t=n.actions,i={stats:n.stats,moves:t.filter(r=>r.name==="avancer").reduce((r,a)=>r+a.n,0),turns:t.filter(r=>r.t==="turn").length,backs:t.filter(r=>r.name==="reculer").length,gags:t.filter(r=>r.t==="gag").length,blocked:t.some(r=>r.blocked),userCalls:e.filter(r=>r.k==="call"&&r.f!=="programme").length,calls:n.stats.calls||{},senses:{distance:e.filter(r=>r.n==="distance"&&r.k==="sense").length},touched:e.some(r=>r.n==="touche"&&r.r===!0)},s=!1;if(Ct.kid){for(let r of ed)!qe.kidMissions.includes(r.id)&&r.ok(i)&&(qe.kidMissions.push(r.id),qe.bonus++,s=!0,Xt(`\u2B50 D\xE9fi \xAB ${r.title} \xBB r\xE9ussi : une \xE9toile !`,5e3));lm()}else{for(let r of Qh)!qe.missions.includes(r.id)&&r.ok(i)&&(qe.missions.push(r.id),s=!0,Xt(`\u{1F389} Mission \xAB ${r.title} \xBB r\xE9ussie !`,5e3));om()}ut.react("success"),s&&ut.refreshStars(),Mt()}var fb=n=>new Promise(e=>setTimeout(e,n));function pb(n){return new Promise(e=>{ls=()=>{ls=null,e()},q("#paceNext").classList.remove("hidden")}).then(()=>{q("#paceNext").classList.toggle("hidden",_o!=="manual")})}function Yc(n){_o=n,q("#paceFast").classList.toggle("on",n==="fast"),q("#paceSlow").classList.toggle("on",n==="slow"),q("#paceNext").classList.toggle("hidden",n!=="manual"),n!=="manual"&&ls&&ls()}function rn(n,e=!1){let t=q("#codeMsg");t.textContent=n,t.className=e?"err":""}function td(){yo=!1,q("#runBtn").disabled=!1,q("#slowBtn").disabled=!1,q("#stepBtn").disabled=!1}function os(n){xo++,ls&&ls(),ut.cancelAction(),yo&&(td(),n||rn("\u25A0 Programme arr\xEAt\xE9."))}async function Zc(n){if(yo)return;if(!Jc){rn(Ui?"Le moteur Python n'a pas pu d\xE9marrer : ouvre le jeu avec l'application install\xE9e (voir le mode d'emploi).":"\u23F3 Python se r\xE9veille, patiente quelques secondes\u2026",!!Ui);return}let e=Ct.kid,t,i=null;if(e){let o=_b();t=o.src,i=o.map,nd(null)}else t=q("#codeArea").value,Et.code=t;if(Mt(),!t.trim()){rn(e?"Ajoute d'abord des images avec les gros boutons !":"Il n'y a rien \xE0 faire ! Ajoute une instruction avec les boutons.",!0);return}yo=!0,q("#runBtn").disabled=q("#slowBtn").disabled=q("#stepBtn").disabled=!0,rn("\u2699\uFE0F Je r\xE9fl\xE9chis\u2026");let s;try{s=await ob(t,ut.worldSnapshot(),uo(Me))}catch(o){td(),e&&ut.react("error"),rn(o.message==="timeout"?"Le programme a mis trop de temps (boucle infinie ?). Python red\xE9marre, r\xE9essaie dans quelques secondes.":"Erreur interne : "+o.message,!0);return}let r=++xo;Yc(n),rn(""),e||vo(!0,t),q("#trLog").innerHTML="",q("#trEvent").innerHTML="",q("#trStack").innerHTML="",q("#trVars").innerHTML="";let a=s.events;for(let o=0;o<a.length;o++){if(r!==xo)return;let l=a[o];if(e?(l.k==="line"||l.k==="act")&&nd(i[l.l-1]):(_o!=="fast"||l.k==="act"||o===a.length-1)&&cb(l),l.k==="act"&&(e||ub(l),await ut.playAction(s.actions[l.a]),r!==xo)||(_o==="manual"?await pb(r):_o==="slow"&&await fb(l.k==="line"?380:120),r!==xo))return}if(td(),s.trunc&&q("#trLog").insertAdjacentHTML("beforeend","<div>\u2026 (suivi limit\xE9 aux 3000 premi\xE8res \xE9tapes)</div>"),s.out&&s.out.length&&q("#trLog").insertAdjacentHTML("beforeend",s.out.map(o=>`<div>\u{1F5A8}\uFE0F ${o.replace(/</g,"&lt;")}</div>`).join("")),s.err){if(ut.react("error"),e){rn("Oups ! Le robot n'a pas compris. Essaie autrement \u{1F60A}",!0);return}am(s.err.line,"err"),rn(`Ligne ${s.err.line} : ${rm(s.err)}`,!0),q("#trEvent").innerHTML=`\u274C <b>Stop !</b> ${rm(s.err)}`}else rn(e?"\u2705 Bravo, le robot a tout fait !":"\u2705 Programme termin\xE9 !"),db(s)}function mb(){let n=uo(Me),e=q("#palette"),t=(i,s,r)=>`<button class="btn" data-ins="${i.replace(/"/g,"&quot;")}" ${r?`disabled title="Pi\xE8ce \xE0 installer \xE0 l'\xE9tabli"`:""}>${s}</button>`;e.innerHTML=`<label style="font-size:13px">n = <input type="number" id="nIn" min="1" max="9" value="${id}"></label>
    ${t("avancer(N)","\u2B06 avancer")}${t("reculer(N)","\u2B07 reculer")}${t("tourner_gauche()","\u21BA gauche")}${t("tourner_droite()","\u21BB droite")}${t("attendre(N)","\u23F1 attendre")}${t("blague()","\u{1F3AD} blague")}
    ${t('dire("Salut !")',"\u{1F4AC} dire",!n.speaker)}${t(`while distance() > 1:
    avancer(1)`,"\u{1F4CF} jusqu'au mur",!n.distance)}${t(`while not touche():
    avancer(1)`,"\u{1F91A} jusqu'au choc",!n.touch)}
    <details><summary>\u{1F6E0} Outils : r\xE9p\xE9ter, cr\xE9er une fonction</summary>
      <div style="margin-top:6px"><button class="btn" id="repBtn">\u{1F501} R\xE9p\xE9ter</button> les <input type="number" id="repK" min="1" max="9" value="2"> derni\xE8res lignes <input type="number" id="repN" min="2" max="20" value="4"> fois</div>
      <div style="margin-top:6px"><button class="btn" id="fnBtn">\u{1F4E6} Cr\xE9er une fonction</button> avec les <input type="number" id="fnK" min="1" max="9" value="2"> derni\xE8res lignes, nomm\xE9e <input class="t" id="fnName" value="mon_action" maxlength="20"></div></div>
    </details>`}function gb(n){let t=q("#codeArea").value.split(`
`);for(;t.length&&!t[t.length-1].trim();)t.pop();let i=0,s=t.length;for(;s>0&&i<n;)s--,t[s].trim()&&!t[s].trim().startsWith("#")&&i++;if(i<n)return null;let r=t.slice(s);return r.some(a=>/^\s/.test(a))||r.some(a=>/^(for|while|if|def)\s/.test(a.trim()))?{bad:!0}:{head:t.slice(0,s),part:r.filter(a=>a.trim())}}function xb(n){let e=q("#codeArea"),t=e.value;t&&!t.endsWith(`
`)&&(t+=`
`),e.value=t+n+`
`,e.scrollTop=e.scrollHeight,Et.code=e.value,Mt(),rn("")}q("#palette").addEventListener("input",n=>{n.target.id==="nIn"&&(id=Math.max(1,Math.min(9,parseInt(n.target.value)||1)))});q("#palette").addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled)return;let t=q("#codeArea");if(e.id==="repBtn"||e.id==="fnBtn"){let i=Math.max(1,Math.min(9,parseInt(q(e.id==="repBtn"?"#repK":"#fnK").value)||1)),s=gb(i);if(!s){rn(`Il n'y a pas ${i} ligne(s) \xE0 utiliser.`,!0);return}if(s.bad){rn("Ces lignes sont d\xE9j\xE0 dans une boucle ou une fonction : choisis des lignes simples.",!0);return}let r;if(e.id==="repBtn"){let a=Math.max(2,Math.min(20,parseInt(q("#repN").value)||2));r=s.head.concat([`for i in range(${a}):`],s.part.map(o=>"    "+o.trim()))}else{let a=(q("#fnName").value||"mon_action").toLowerCase().replace(/[^a-z0-9_]/g,"_");/^[a-z_]/.test(a)||(a="f_"+a),r=s.head.concat([`def ${a}():`],s.part.map(o=>"    "+o.trim()),["",`${a}()`])}t.value=r.join(`
`)+`
`,Et.code=t.value,Mt(),rn("");return}e.dataset.ins&&xb(e.dataset.ins.replace("N",id))});function Kh(n){rb=n,q("#codeArea").readOnly=n,q("#modeDisc").classList.toggle("on",n),q("#modeCode").classList.toggle("on",!n),q("#palette").classList.toggle("hidden",!n),q("#undoBtn").classList.toggle("hidden",!n)}function cm(){sd(),q("#codePanel").classList.remove("hidden"),Eo()}function sd(){os(!0),om(),mb(),vo(!1),q("#codeArea").value=Et.code,rn(""),lm(),Mo(),So()}function um(){os(!0),q("#codePanel").classList.add("hidden")}var bo=["Coucou !","Bravo !","Youpi !","Je suis content !"],rd={avancer:{ic:"\u2B06\uFE0F",lab:"avancer",n:!0,py:n=>`avancer(${n})`},reculer:{ic:"\u2B07\uFE0F",lab:"reculer",n:!0,py:n=>`reculer(${n})`},gauche:{ic:"\u21BA",lab:"gauche",py:()=>"tourner_gauche()"},droite:{ic:"\u21BB",lab:"droite",py:()=>"tourner_droite()"},attendre:{ic:"\u23F1\uFE0F",lab:"attendre",n:!0,py:n=>`attendre(${n})`},blague:{ic:"\u{1F3AD}",lab:"blague",py:()=>"blague()"},dire:{ic:"\u{1F4AC}",lab:"dire",py:(n,e)=>`dire("${bo[(e.t||0)%bo.length]}")`,need:"speaker"},mur:{ic:"\u{1F4CF}",lab:"jusqu'au mur",py:()=>`while distance() > 1:
    avancer(1)`,need:"distance"}},Mn=null;function _b(){let n=[],e=[],t=(i,s,r)=>i.split(`
`).forEach(a=>{n.push(r+a),e.push(s)});return(function i(s,r,a){s.forEach((o,l)=>{let c=a+l;if(o.rep)t(`for i in range(${o.rep}):`,c,r),o.body.length?i(o.body,r+"    ",c+"."):t("pass",c,r+"    ");else{let u=rd[o.c];if(!u)return;let h=u.n?1:o.n||1;for(let f=0;f<h;f++)t(u.py(o.n||1,o),c,r)}})})(Et.kidSeq,"",""),{src:n.length?n.join(`
`)+`
`:"",map:e}}var vb=n=>{let e=Et.kidSeq,t=null;for(let i of String(n).split(".")){if(t=e[+i],!t)return null;e=t.body||[]}return t};function nd(n){if(document.querySelectorAll("#kidSeq .tile.cur").forEach(t=>t.classList.remove("cur")),n==null)return;let e=document.querySelector(`#kidSeq [data-id="${n}"]`);e&&(e.classList.add("cur"),e.scrollIntoView({block:"nearest",inline:"nearest"}))}function Mo(){let n=uo(Me);q("#kidPal").innerHTML=Object.entries(rd).filter(([,e])=>!e.need||n[e.need]).map(([e,t])=>`<button class="kbtn" data-kc="${e}"><span>${t.ic}</span>${t.lab}</button>`).join("")+'<button class="kbtn rep" data-kc="__rep"><span>\u{1F501}</span>r\xE9p\xE9ter</button>'+(Mn!==null?'<button class="kbtn endrep" data-kc="__end"><span>\u2714\uFE0F</span>fin du bloc</button>':"")}function So(){let n=(e,t)=>{if(e.rep)return`<div class="tile block ${Mn===+t?"open":""}" data-id="${t}"><div class="bh"><button class="num" data-act="rep" data-id="${t}">\u{1F501} \xD7${e.rep}</button><button class="x" data-act="del" data-id="${t}">\u2715</button></div><div class="bb">${e.body.map((r,a)=>n(r,t+"."+a)).join("")||"<small>\u2190 ajoute des images ici</small>"}</div></div>`;let i=rd[e.c];if(!i)return"";let s=e.c==="dire"?`\u201C${bo[(e.t||0)%bo.length]}\u201D`:i.n?`\xD7${e.n||1}`:"";return`<div class="tile" data-id="${t}"><button class="face" data-act="${i.n?"n":e.c==="dire"?"say":"none"}" data-id="${t}"><span>${i.ic}</span><small>${i.lab} ${s}</small></button><button class="x" data-act="del" data-id="${t}">\u2715</button></div>`};q("#kidSeq").innerHTML=Et.kidSeq.length?Et.kidSeq.map((e,t)=>n(e,""+t)).join(""):'<div class="kempty">\u{1F447} Touche les gros boutons pour fabriquer ton programme !</div>'}function yb(n){if(n==="__end"){Mn=null,Mo(),So();return}let e=n==="__rep"?{rep:2,body:[]}:{c:n,n:1,t:0},t=Mn!==null&&Et.kidSeq[Mn]?Et.kidSeq[Mn].body:Et.kidSeq;if(n==="__rep"&&t!==Et.kidSeq){rn("Termine d'abord le bloc en cours avec \xAB fin du bloc \xBB.",!0);return}t.push(e),n==="__rep"&&(Mn=Et.kidSeq.length-1),rn(""),Mt(),Mo(),So()}function bb(n,e){let t=vb(e);if(t){if(n==="n")t.n=(t.n||1)%5+1;else if(n==="rep")t.rep=t.rep%6+1;else if(n==="say")t.t=((t.t||0)+1)%bo.length;else if(n==="del"){let i=String(e).split("."),s=+i.pop(),r=Et.kidSeq;i.forEach(a=>{r=r[+a].body}),r.splice(s,1),Mn!==null&&!Et.kidSeq[Mn]?Mn=null:Mn!==null&&i.length===0&&s<Mn&&Mn--}Mt(),Mo(),So()}}function hm(){q("#kidPal").addEventListener("click",n=>{let e=n.target.closest("[data-kc]");e&&yb(e.dataset.kc)}),q("#kidSeq").addEventListener("click",n=>{let e=n.target.closest("[data-act]");e&&e.dataset.act!=="none"&&bb(e.dataset.act,e.dataset.id)}),q("#kidRun").onclick=()=>Zc("slow"),q("#kidStop").onclick=()=>{os(),nd(null)},q("#kidClear").onclick=()=>{os(!0),Et.kidSeq=[],Mn=null,Mt(),rn(""),Mo(),So()},q("#codeClose").onclick=()=>ut.closeTerminal(),q("#runBtn").onclick=()=>Zc("fast"),q("#slowBtn").onclick=()=>Zc("slow"),q("#stepBtn").onclick=()=>Zc("manual"),q("#stopBtn").onclick=()=>{os(),vo(!1)},q("#paceFast").onclick=()=>Yc("fast"),q("#paceSlow").onclick=()=>Yc("slow"),q("#paceNext").onclick=()=>{ls&&ls()},q("#modeDisc").onclick=()=>Kh(!0),q("#modeCode").onclick=()=>{Kh(!1),q("#codeArea").focus()},q("#clearBtn").onclick=()=>{os(!0),vo(!1),q("#codeArea").value="",Et.code="",Mt(),rn("")},q("#undoBtn").onclick=()=>{let n=q("#codeArea"),e=n.value.split(`
`);for(;e.length&&!e[e.length-1].trim();)e.pop();e.pop(),n.value=e.length?e.join(`
`)+`
`:"",Et.code=n.value,Mt()},q("#resetPos").onclick=()=>ut.resetPos(),q("#codeView").onclick=()=>{yo||vo(!1)},q("#codeArea").addEventListener("input",n=>{Et.code=n.target.value,Mt()}),q("#codeArea").addEventListener("keydown",n=>{if(n.key==="Tab"&&!n.target.readOnly){n.preventDefault();let e=n.target,t=e.selectionStart;e.value=e.value.slice(0,t)+"    "+e.value.slice(e.selectionEnd),e.selectionStart=e.selectionEnd=t+4}}),Kh(!0),Yc("fast")}function dm(n){let e={x:n.x,z:n.z,yaw:n.yaw},t=[],i=!1,s=r=>(t.push(r),t.length-1);return{p:e,actions:t,count:()=>t.length,move(r,a){let o=r,l=0,c=!1,u=Math.sin(e.yaw)*a,h=Math.cos(e.yaw)*a;for(;o>1e-9;){let f=Math.min(.05,o),d=e.x,m=e.z;e.x+=u*f,e.z+=h*f,qc(e,n.colliders,n.canStep);let M=Math.hypot(e.x-d,e.z-m);if(l+=M,o-=f,M<f*.25){c=!0;break}}return i=c,s({t:"move",name:a>0?"avancer":"reculer",n:Math.round(l*1e3)/1e3,x:e.x,z:e.z,yaw:e.yaw,blocked:c})},turn(r){return e.yaw+=r*Math.PI/2,s({t:"turn",dir:r,x:e.x,z:e.z,yaw:e.yaw})},wait(r){return s({t:"wait",s:r})},say(r){return s({t:"say",text:r})},gag(){return s({t:"gag"})},distance(){return Math.max(0,Math.round((jp(e.x,e.z,e.yaw,n.colliders,10)-.5)*10)/10)},touch(){return i}}}var Mb=()=>[{minX:-7,maxX:7,minZ:-7,maxZ:-6},{minX:-7,maxX:7,minZ:6,maxZ:7},{minX:-7,maxX:-6,minZ:-7,maxZ:7},{minX:6,maxX:7,minZ:-7,maxZ:7}];function Sb(){let n=new Set(["0,4","0,3","1,3","1,2","2,2","2,1","3,1","3,0","4,0"]),e=[{minX:-7,maxX:7,minZ:-7,maxZ:-5},{minX:-7,maxX:7,minZ:5,maxZ:7},{minX:-7,maxX:-5,minZ:-7,maxZ:7},{minX:5,maxX:7,minZ:-7,maxZ:7}];for(let t=0;t<5;t++)for(let i=0;i<5;i++)n.has(t+","+i)||e.push({minX:-5+t*2+.03,maxX:-3+t*2-.03,minZ:-5+i*2+.03,maxZ:-3+i*2-.03});return e}var Qc=[{id:"coin",name:"Le coin",start:{x:-4.5,z:4.5,yaw:Math.PI/2},goal:{x:4.5,z:-4.5},colliders:Mb().concat([{minX:-1.5,maxX:1.5,minZ:-3.2,maxZ:0},{minX:2,maxX:3.2,minZ:.5,maxZ:6}])},{id:"escalier",name:"L'escalier",start:{x:-4,z:4,yaw:Math.PI},goal:{x:4,z:-4},colliders:Sb()}],Eb=n=>Math.max(1,Math.min(10,n)),pi=n=>n.c==="A"?`avancer(${n.n})`:n.c==="L"?"tourner_gauche()":"tourner_droite()",pm=n=>n.map(pi).join(`
`)+`
`;function Tb(n){let i=new Float32Array(576).fill(1e9),s=(l,c)=>{let u=-6+(l+.5)*.5,h=-6+(c+.5)*.5;return!n.colliders.some(f=>u>f.minX-.5&&u<f.maxX+.5&&h>f.minZ-.5&&h<f.maxZ+.5)},r=Math.min(23,Math.floor((n.goal.x+6)/.5)),a=Math.min(23,Math.floor((n.goal.z+6)/.5)),o=[[r,a]];i[a*24+r]=0;for(let l=0;l<o.length;l++){let[c,u]=o[l];for(let[h,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=c+h,m=u+f;d<0||m<0||d>=24||m>=24||i[m*24+d]<1e9||!s(d,m)||(i[m*24+d]=i[u*24+c]+.5,o.push([d,m]))}}return(l,c)=>{let u=Math.max(0,Math.min(23,Math.floor((l+6)/.5))),h=Math.max(0,Math.min(23,Math.floor((c+6)/.5))),f=i[h*24+u];if(f>=1e9)for(let[d,m]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let M=u+d,g=h+m;M>=0&&g>=0&&M<24&&g<24&&(f=Math.min(f,i[g*24+M]+.5))}return Math.min(f,60)}}function fm(n,e,t){let i=dm({x:e.start.x,z:e.start.z,yaw:e.start.yaw,colliders:e.colliders,canStep:!0}),s=[{x:e.start.x,z:e.start.z}],r=0,a=0;for(let d of n){let m=d.c==="A"?i.actions[i.move(d.n,1)]:(d.c==="L"?i.turn(1):i.turn(-1),null);m&&m.blocked&&(r++,a+=d.n-m.n),s.push({x:i.p.x,z:i.p.z})}let o=t(i.p.x,i.p.z),l=Math.hypot(i.p.x-e.goal.x,i.p.z-e.goal.z),c=l<1.3&&r===0,u=t(i.p.x+Math.sin(i.p.yaw)*1.2,i.p.z+Math.cos(i.p.yaw)*1.2),h=Math.max(-1,Math.min(1,o-u))*.4;return{fit:-o+h-1*r-.3*a-.01*n.length+(c?100-n.length:0),dist:c?0:l<1.3?Math.max(o,.5):o,blocked:r,reached:c,path:s}}var cs=n=>Math.floor(Math.random()*n),wb=n=>Math.random()<.6?Math.max(0,n-1-cs(3)):cs(n),ad=n=>n[cs(n.length)];function Kc(n){let e=n.map(s=>({...s})),t,i=cs(10);if(i<3&&e.length<24){let s=Math.random()<.6?e.length:cs(e.length+1),r=ad([{c:"A",n:1+cs(6)},{c:"L"},{c:"R"}]);e.splice(s,0,r),t=`a ajout\xE9 <code>${pi(r)}</code> \xE0 la ligne ${s+1}`}else if(i<5&&e.length>1){let s=wb(e.length),r=e.splice(s,1)[0];t=`a supprim\xE9 <code>${pi(r)}</code> (ligne ${s+1})`}else if(i<9){let s=e.map((o,l)=>o.c==="A"?l:-1).filter(o=>o>=0);if(!s.length)return Kc(n);let r=Math.random()<.6?s[s.length-1-cs(Math.min(2,s.length))]:ad(s),a=pi(e[r]);e[r].n=Eb(e[r].n+ad([-3,-2,-1,1,2,3])),t=`a chang\xE9 <code>${a}</code> en <code>${pi(e[r])}</code> (ligne ${r+1})`}else if(e.length>1){let s=cs(e.length-1);[e[s],e[s+1]]=[e[s+1],e[s]],t=`a \xE9chang\xE9 les lignes ${s+1} et ${s+2}`}else return Kc(n);return{prog:e,desc:t}}var jc=class{constructor(e){this.a=e,this.field=Tb(e),this.gen=0,this.tries=0,this.log=[],this.ghosts=[],this.best={prog:[{c:"A",n:1}]},Object.assign(this.best,fm(this.best.prog,e,this.field)),this.changed=[],this.stale=0}step(e){this.gen++;let t=null;for(let i=0;i<e;i++){let s=Kc(this.best.prog),r=Math.min(.7,.12+this.stale*.02);for(;Math.random()<r&&s.desc.length<160;){let o=Kc(s.prog);s={prog:o.prog,desc:s.desc+" puis "+o.desc}}let a=fm(s.prog,this.a,this.field);this.tries++,(!t||a.fit>t.fit)&&(t={...a,prog:s.prog,desc:s.desc})}if(t.fit>this.best.fit+1e-9){let i=this.best.dist;return this.ghosts.push(this.best.path),this.ghosts.length>8&&this.ghosts.shift(),this.log.push({gen:this.gen,desc:t.desc,from:i,to:t.dist,blocked:t.blocked,reached:t.reached,len:t.prog.length}),this.changed=Ab(this.best.prog,t.prog),this.best={prog:t.prog,fit:t.fit,dist:t.dist,blocked:t.blocked,reached:t.reached,path:t.path},this.stale=0,!0}return this.stale++,!1}};function Ab(n,e){let t=n.map(pi),i=[],s=new Array(t.length).fill(!1);return e.forEach((r,a)=>{let o=pi(r),l=t.findIndex((c,u)=>!s[u]&&c===o);l>=0?s[l]=!0:i.push(a)}),i}function mm(n){let e=n.map(pi);function t(i){let s=null;for(let r=1;r<=6;r++)for(let a=0;a+2*r<=i.length;a++){let o=1;for(;a+(o+1)*r<=i.length&&i.slice(a+o*r,a+(o+1)*r).every((c,u)=>c===i[a+u]);)o++;let l=r*(o-1)-1;o>=2&&l>0&&(!s||l>s.save)&&(s={s:a,L:r,reps:o,save:l})}return s?t(i.slice(0,s.s)).concat([`for i in range(${s.reps}):`],i.slice(s.s,s.s+s.L).map(r=>"    "+r),t(i.slice(s.s+s.L*s.reps))):i.slice()}return t(e).join(`
`)+`
`}var Pt=null,wo=0,mi=0;var Us=24,Rb=7,Hn=n=>(n+Rb)*Us;function xm(){return Me.brain==="ai"||Ct.kid?30:8}function Ao(){Fi(),Pt=new jc(Qc[wo])}function _m(){let n=q("#evoCv");if(!n)return;let e=n.getContext("2d"),t=Pt.a;e.clearRect(0,0,n.width,n.height),e.fillStyle="#eef4ff",e.fillRect(0,0,n.width,n.height),e.fillStyle="#9aa5c7";for(let s of t.colliders)e.fillRect(Hn(s.minX),Hn(s.minZ),(s.maxX-s.minX)*Us,(s.maxZ-s.minZ)*Us);Pt.ghosts.forEach((s,r)=>gm(e,s,`rgba(110,198,255,${.12+r*.05})`,2)),gm(e,Pt.best.path,Pt.best.reached?"#3ecf8e":"#ff8fa3",4),e.fillStyle="#6ec6ff",e.beginPath(),e.arc(Hn(t.start.x),Hn(t.start.z),9,0,7),e.fill(),e.font="22px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u{1F3C1}",Hn(t.goal.x),Hn(t.goal.z));let i=Pt.best.path[Pt.best.path.length-1];e.fillText("\u{1F916}",Hn(i.x),Hn(i.z))}function gm(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.lineJoin="round",n.beginPath(),e.forEach((s,r)=>r?n.lineTo(Hn(s.x),Hn(s.z)):n.moveTo(Hn(s.x),Hn(s.z))),n.stroke()}function To(){let n=Pt.best;q("#evo").innerHTML=`
    <div class="ph"><b style="font-size:20px">\u{1F9EC} Le robot apprend tout seul</b><span><button class="modeSwitch btn"></button> <button class="btn" id="evoX">\u2715</button></span></div>
    <div class="kidhelp note">Le robot ne conna\xEEt pas le chemin. Il essaie, se trompe, et recommence en s'am\xE9liorant, jusqu'au drapeau \u{1F3C1} !</div>
    <canvas id="evoCv" width="${14*Us}" height="${14*Us}" style="width:100%;max-width:336px;display:block;margin:8px auto;border-radius:14px;border:3px solid var(--ink)"></canvas>
    <div class="m" style="text-align:center">${n.reached?"\u{1F389} Il a trouv\xE9 le chemin !":`Essai num\xE9ro <b>${Pt.gen}</b>\u2026`}</div>
    <div class="row" style="justify-content:center">
      <button class="btn go kbig" id="evoGo" ${n.reached?"disabled":""}>${mi?"\u23F8 Pause":"\u25B6 Regarde-le apprendre !"}</button>
      <button class="btn kbig" id="evoRe">\u21BB Recommencer</button></div>
    <div class="tabs">${Qc.map((e,t)=>`<button class="btn ${t===wo?"on":""}" data-lvl="${t}">${t===0?"\u{1F7E2} Facile":"\u{1F7E0} Un peu plus dur"}</button>`).join("")}</div>`,_m(),q("#evoX").onclick=()=>ut.closeEvo(),q("#evoRe").onclick=()=>{Ao(),To()},q("#evoGo").onclick=()=>{mi?(Fi(),To()):(mi=setInterval(()=>{eu(1),Pt.best.reached&&Fi()},120),To())},document.querySelectorAll("[data-lvl]").forEach(e=>e.onclick=()=>{wo=+e.dataset.lvl,Ao(),To()}),n.reached&&!qe.kidDone.includes("kidevo")&&(qe.kidDone.push("kidevo"),qe.bonus++,Mt(),Xt("\u2B50 Il a trouv\xE9 le chemin tout seul : une \xE9toile !",5e3),ut.react("success"),ut.refreshStars())}function Ns(){if(Ct.kid)return To();let n=Me.brain==="ai",e=Pt.best,t=e.prog.map(pi);q("#evo").innerHTML=`
    <div class="ph"><b style="font-size:20px">\u{1F9EC} Station d'\xE9volution</b><span><button class="modeSwitch btn"></button> <button class="btn" id="evoX">\u2715</button></span></div>
    <div class="tabs">${Qc.map((i,s)=>`<button class="btn ${s===wo?"on":""}" data-lvl="${s}">Niveau ${s+1} \xB7 ${i.name}</button>`).join("")}</div>
    <div class="note" style="margin:0 0 8px">Le robot ne sait pas o\xF9 est le chemin. Il <b>essaie des petites variantes</b> de son programme (<i>mutations</i>), <b>note</b> chaque essai (distance restante jusqu'au \u{1F3C1} en suivant les couloirs, moins une p\xE9nalit\xE9 s'il se cogne) et <b>garde le meilleur</b> (<i>s\xE9lection</i>). Comme dans la nature, g\xE9n\xE9ration apr\xE8s g\xE9n\xE9ration !</div>
    <canvas id="evoCv" width="${14*Us}" height="${14*Us}" style="width:100%;max-width:336px;display:block;margin:0 auto;border-radius:14px;border:3px solid var(--ink)"></canvas>
    <div class="m" style="text-align:center">G\xE9n\xE9ration <b>${Pt.gen}</b> \xB7 essais test\xE9s <b>${Pt.tries}</b> \xB7 distance restante <b>${e.reached?"0 \u{1F389}":qt(e.dist)+" m"}</b></div>
    <div class="row" style="margin-top:0;justify-content:center">
      <button class="btn main" id="evoStep">\u25B6 G\xE9n\xE9ration suivante</button><button class="btn" id="evo10">\u23E9 \xD710</button>
      <button class="btn ${mi?"on":""}" id="evoAuto" ${n?"":"disabled"}>\u{1F916} ${mi?"Pause":"Auto"}</button><button class="btn" id="evoRe">\u21BB Recommencer</button></div>
    <div class="small" style="text-align:center;margin-top:4px">${n?"\u{1F916} Ton mini-ordinateur IA teste 30 id\xE9es par g\xE9n\xE9ration et peut tourner tout seul.":`\u{1F9E0} Ton micro-contr\xF4leur teste ${xm()} id\xE9es par g\xE9n\xE9ration. Un mini-ordinateur IA irait bien plus vite (\xE0 d\xE9bloquer avec le brevet d'\xE9volution).`}</div>
    <h3>Programme du robot (Python)</h3>
    <pre style="margin:0;background:#1f2540;color:#b5ffcf;border-radius:12px;padding:8px 10px;font:13px/1.5 Consolas,monospace;user-select:text">${t.map((i,s)=>Pt.changed.includes(s)?`<span style="background:#3b4a8c;color:#fff">${i}</span>`:i).join(`
`)}</pre>
    <div class="small">La ligne surlign\xE9e est celle que le robot vient de modifier.</div>
    <div id="evoDone"></div>
    <h3>Journal : ce qu'il a am\xE9lior\xE9, et comment</h3>
    <div id="evoLog" style="font-size:13px;line-height:1.45;max-height:170px;overflow:auto">${Cb()}</div>`,_m(),Ib(),Pb()}function Cb(){return Pt.log.length?Pt.log.slice().reverse().map(n=>`<div style="margin-bottom:4px">\u{1F9EC} <b>G\xE9n. ${n.gen}</b> : il ${n.desc}.<br>&nbsp;&nbsp;&nbsp;<small>${n.reached?"\u{1F3C1} Il atteint le drapeau sans se cogner !":`distance ${qt(n.from)} m \u2192 <b>${qt(n.to)} m</b>${n.blocked?` \xB7 ${n.blocked} choc(s)`:""}`}</small></div>`).join(""):"<i>Rien pour l'instant. Appuie sur \xAB G\xE9n\xE9ration suivante \xBB.</i>"}function Pb(){if(!Pt.best.reached){q("#evoDone").innerHTML="";return}qe.badges.includes("evolution")||(qe.badges.push("evolution"),Mt(),Xt("\u{1F3C5} Brevet d'\xE9volution obtenu ! Le mini-ordinateur IA est d\xE9bloqu\xE9 dans l'atelier.",7e3),ut.cheer());let n=pm(Pt.best.prog),e=mm(Pt.best.prog),t=n===e;q("#evoDone").innerHTML=`<div class="fb ok" style="background:#dcf7e6;border-radius:12px;padding:8px 10px;margin-top:8px"><b>\u{1F389} Objectif atteint en ${Pt.gen} g\xE9n\xE9rations (${Pt.tries} essais) !</b><br>
    ${t?"Ce programme est d\xE9j\xE0 bien rang\xE9.":"Regarde : il y a des r\xE9p\xE9titions. Un programmeur les range dans une <b>boucle</b> pour obtenir le m\xEAme r\xE9sultat avec moins de lignes :"}
    ${t?"":`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0"><pre style="margin:0;background:#1f2540;color:#b5ffcf;border-radius:10px;padding:6px 8px;font:12px/1.4 Consolas,monospace">${n}</pre><pre style="margin:0;background:#1f2540;color:#b5ffcf;border-radius:10px;padding:6px 8px;font:12px/1.4 Consolas,monospace">${e}</pre></div><small>\xC0 gauche : ${n.trim().split(`
`).length} lignes \xB7 \xE0 droite : ${e.trim().split(`
`).length} lignes</small>`}
    <div class="row"><button class="btn go" id="evoCopy">\u{1F4CB} Envoyer au terminal</button></div></div>`,q("#evoCopy").onclick=()=>{Et.code=`# Programme trouv\xE9 par \xE9volution \u{1F9EC}
`+e,Mt(),Xt("Programme copi\xE9 dans le terminal !"),ut.closeEvo(),ut.openTerminal()}}function Ib(){q("#evoX").onclick=()=>ut.closeEvo(),q("#evoStep").onclick=()=>{Fi(),eu(1)},q("#evo10").onclick=()=>{Fi(),eu(10)},q("#evoRe").onclick=()=>{Ao(),Ns()},q("#evoAuto").onclick=()=>{mi?(Fi(),Ns()):Me.brain==="ai"&&(mi=setInterval(()=>{eu(1,!0),Pt.best.reached&&Fi()},140),Ns())},document.querySelectorAll("[data-lvl]").forEach(n=>n.onclick=()=>{wo=+n.dataset.lvl,Ao(),Ns()})}function eu(n){for(let e=0;e<n&&!Pt.best.reached;e++)Pt.step(xm());Ns()}function Fi(){mi&&(clearInterval(mi),mi=0)}function vm(){Pt&&!q("#evo").classList.contains("hidden")&&(Fi(),Ns())}function ym(){Pt||Ao(),Ns(),q("#evo").classList.remove("hidden")}function bm(){Fi(),q("#evo").classList.add("hidden")}var od=n=>n*n*(3-2*n),Ln=n=>Math.sin(Math.PI*Math.min(1,Math.max(0,n))),Mm={dance:(n,e)=>{e.ry=n*Math.PI*4,e.y=Math.abs(Math.sin(n*Math.PI*6))*.28,e.rz=Math.sin(n*Math.PI*8)*.12,e.ant=Math.sin(n*50)*.4,e.sy=Math.sin(n*Math.PI*12)*.05,e.arm=Math.sin(n*40)*.9},wave:(n,e)=>{let t=Ln(n*1.1);e.armR=(2.3+Math.sin(n*34)*.45)*t,e.hrz=.22*t,e.y=Math.abs(Math.sin(n*Math.PI*4))*.07,e.ant=Math.sin(n*30)*.5,e.rz=Math.sin(n*8)*.05},bounce:(n,e)=>{e.y=Math.abs(Math.sin(n*Math.PI*4))*.5,e.sy=Math.sin(n*Math.PI*8)*.08,e.ant=Math.sin(n*30)*.3,e.arm=Math.sin(n*30)*.8},cheer:(n,e)=>{e.y=Math.abs(Math.sin(n*Math.PI*5))*.35,e.arm=2.4*Ln(n*1.2)+Math.sin(n*40)*.2,e.ant=Math.sin(n*40)*.5,e.ry=Math.sin(n*Math.PI*2)*.5},sway:(n,e)=>{e.rz=Math.sin(n*Math.PI*2)*.12,e.hrz=Math.sin(n*Math.PI*2+1)*.1,e.eye=.35,e.ant=Math.sin(n*6)*.2,e.sy=Math.sin(n*Math.PI*2)*.02},yawn:(n,e)=>{e.hrx=-.45*Ln(n*1.3),e.sy=-.05*Ln(n),e.eye=1-.85*Ln(n*1.2),e.ant=-.5*Ln(n)},trip:(n,e)=>{let t=n<.3?od(n/.3):n<.7?1:1-od((n-.7)/.3);e.rx=t*1.4,e.hrx=-t*.6,e.ant=-t*.7,e.y=-t*.05,e.arm=t*1.2},wobble:(n,e)=>{e.rz=Math.sin(n*Math.PI*7)*.25*(1-n*.5),e.ry=Math.sin(n*Math.PI*3)*.6,e.hrz=Math.sin(n*Math.PI*9)*.3,e.arm=Math.sin(n*25)*.8,e.ant=Math.sin(n*30)*.6},oops:(n,e)=>{let t=Ln(n*1.2);e.y=.2*Ln(n*3),e.hrx=.5*t,e.arm=1.6*t,e.sy=-.08*t,e.eye=1.3},salute:(n,e)=>{let t=Ln(n*1.2);e.armR=2*t,e.hrx=-.12*t,e.sy=.04*t},nod:(n,e)=>{e.hrx=Math.sin(n*Math.PI*4)*.25,e.ant=Math.sin(n*20)*.3},grumble:(n,e)=>{e.rz=Math.sin(n*60)*.045,e.hrx=.28,e.sy=-.05,e.ant=-.4,e.arm=-.3,e.eye=.7},stomp:(n,e)=>{let t=Math.sin(n*Math.PI*6);e.y=Math.max(0,t)*.12,e.rz=t*.1,e.hrx=.2,e.arm=.5,e.eye=.7},shy:(n,e)=>{let t=Ln(n*1.1);e.blush=t,e.hrz=Math.sin(n*Math.PI*3)*.2,e.ry=Math.sin(n*Math.PI*2)*.35,e.hrx=.25*t,e.armR=.9*t,e.armL=.9*t,e.ant=Math.sin(n*14)*.3,e.y=Math.abs(Math.sin(n*Math.PI*3))*.05},bow:(n,e)=>{let t=Ln(n);e.rx=.55*t,e.hrx=.2*t,e.blush=.8*t,e.ant=-.3*t},inspect:(n,e)=>{e.hry=Math.sin(n*Math.PI*2)*.8,e.hrz=Math.sin(n*Math.PI*4)*.25,e.ant=Math.sin(n*20)*.5,e.rx=.12,e.eye=1.25},peek:(n,e)=>{let t=Ln(n*1.1);e.rx=.45*t,e.hrx=-.2*t,e.y=.06*t,e.ant=Math.sin(n*25)*.5,e.eye=1.3,e.hry=Math.sin(n*Math.PI*2)*.35},lookaround:(n,e)=>{e.hry=Math.sin(n*Math.PI*2)*.9,e.ant=-.3,e.sy=-.03,e.hrx=.1},spin:(n,e)=>{e.ry=od(n)*Math.PI*2,e.hrz=Math.sin(n*Math.PI*6)*.3,e.ant=Math.sin(n*30)*.5,e.arm=Math.sin(n*20)*.6},poke:(n,e)=>{let t=Ln(n);e.rx=.35*t,e.armR=1.1*t,e.hrx=.15*t,e.eye=1.2}};var tu=class extends Ss{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Qe;e.deleteAttribute("uv");let t=new on({side:ln}),i=new on,s=new Ua(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Q(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ma(e,i,6),o=new Yt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Q(e,Lr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Q(e,Lr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Q(e,Lr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Q(e,Lr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Q(e,Lr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Q(e,Lr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Lr(n){return new Pa({color:0,emissive:16777215,emissiveIntensity:n})}var Dr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Lb=new Ts(-1,1,1,-1,0,1),ld=class extends Jt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}},Db=new ld,us=class{constructor(e){this._mesh=new Q(Db,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Lb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var nu=class extends Dn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Li.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new us(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ro=class extends Dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},iu=class extends Dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var su=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new pe);this._width=i.width,this._height=i.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nu(Dr),this.copyPass.material.blending=Ri,this.timer=new Oa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ro!==void 0&&(a instanceof Ro?i=!0:a instanceof iu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ru=class extends Dn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Sm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Nr=class n extends Dn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(r,a,{type:Kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Ht(r,a,{type:Kt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Ht(r,a,{type:Kt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Sm;this.highPassUniforms=Li.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Li.clone(Dr.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:Dr.vertexShader,fragmentShader:Dr.fragmentShader,premultipliedAlpha:!0,blending:za,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new zt,this._fsQuad=new us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new sn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Nr.BlurDirectionX=new pe(1,0);Nr.BlurDirectionY=new pe(0,1);var Co={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var au=class extends Dn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Li.clone(Co.uniforms),this.material=new pr({name:Co.name,uniforms:this.uniforms,vertexShader:Co.vertexShader,fragmentShader:Co.fragmentShader}),this._fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ha?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Va?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Nb={hearts:"\u{1F496}",stars:"\u2B50",anger:"\u{1F4A2}",zzz:"\u{1F4A4}",note:"\u{1F3B5}",sparkle:"\u2728",sweat:"\u{1F4A7}"},cd={},lu=null,ou=[];function Em(n){lu=n}function Ub(n){if(cd[n])return cd[n];let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d");t.font="70px serif",t.textAlign="center",t.textBaseline="middle",t.fillText(Nb[n]||"\u2728",48,54);let i=new Gt(e);return i.colorSpace=bt,cd[n]=new ci({map:i,transparent:!0,depthWrite:!1})}function Po(n,e,t,i,s=4){if(lu)for(let r=0;r<s;r++){let a=new wi(Ub(n).clone());a.position.set(e+(Math.random()-.5)*.5,t,i+(Math.random()-.5)*.5);let o=.28+Math.random()*.18;a.scale.set(o,o,1),lu.add(a);let l=n==="anger"?.2:.7+Math.random()*.5;ou.push({s:a,vx:(Math.random()-.5)*.6,vy:l,vz:(Math.random()-.5)*.6,life:0,max:1.3+Math.random()*.7,size:o})}}function Tm(n){for(let e=ou.length-1;e>=0;e--){let t=ou[e];t.life+=n,t.s.position.x+=t.vx*n,t.s.position.y+=t.vy*n,t.s.position.z+=t.vz*n;let i=t.life/t.max;t.s.material.opacity=i<.7?1:Math.max(0,1-(i-.7)/.3);let s=t.size*(1+Math.sin(Math.min(1,i*3)*Math.PI)*.2);t.s.scale.set(s,s,1),i>=1&&(lu.remove(t.s),t.s.material.dispose(),ou.splice(e,1))}}var wm=n=>(Me.pers[n]-50)/50,$t=n=>Math.max(0,wm(n)),Fs=n=>Math.max(0,-wm(n)),He=(n,e,t,i="happy",s=null)=>({p:n,d:e,say:t,mood:i,fx:s}),Fb={jovial:{pro:[[He("dance",2.2,"Youhou ! On danse !","happy","note")],[He("wave",1.8,"Coucou ! \u{1F44B}","happy","hearts")],[He("bounce",1.6,"Quelle belle journ\xE9e !","happy","sparkle"),He("wave",1.4,"Coucou toi !","happy","hearts")],[He("spin",1.6,"Wouiiii !","happy","stars")]],opp:[[He("sway",2.6,"Hmmm\u2026 tout est tranquille.","neutral")],[He("yawn",2.4,"Haaa\u2026 un petit somme ?","neutral","zzz")]]},maladroit:{pro:[[He("trip",1.8,"Oups ! Je n'ai rien vu venir\u2026","surprised","stars")],[He("wobble",2,"Wow\u2026 je tiens\u2026 presque !","surprised","sweat"),He("oops",1.4,"\xC7a va, \xE7a va !","happy")],[He("oops",1.5,"Oh non, j'ai fait une b\xEAtise !","surprised","sweat"),He("shy",1.6,"Hihi\u2026 pardon !","happy","hearts")]],opp:[[He("salute",1.8,"Mouvement parfait !","happy","sparkle")],[He("nod",1.6,"Tout est bien rang\xE9.","neutral")]]},bougon:{pro:[[He("grumble",1.8,"Grrr\u2026 pfff.","grumpy","anger"),He("shy",1.6,"\u2026bon, \xE7a va. Je t'aime bien quand m\xEAme.","happy","hearts")],[He("stomp",1.8,"Tout est trop bruyant ici !","grumpy","anger"),He("shy",1.6,"(Mais je suis content que tu sois l\xE0.)","happy","hearts")]],opp:[[He("bow",1.8,"Merci beaucoup, tu es gentil !","happy","hearts")],[He("shy",2,"Tu es mon meilleur ami !","happy","hearts")]]},curieux:{pro:[[He("inspect",2.4,"Oh ? C'est quoi, \xE7a ?","surprised","sparkle")],[He("peek",2,"Je veux tout voir de pr\xE8s !","surprised","stars")]],opp:[[He("lookaround",2.4,"Je regarde bien avant d'avancer\u2026","neutral")],[He("nod",1.6,"Prudence, prudence.","neutral")]]}},Ob=[[He("spin",1.6,"Bip bop !","happy","sparkle")],[He("nod",1.4,"Tout va bien.","happy")]],Bb={obstacle:{base:[[He("oops",1.2,"A\xEFe ! Un obstacle !","surprised")]],jovial:{pro:[[He("bounce",1.2,"Oh ! Un mur ! On en fait le tour !","happy","sparkle")]],opp:[[He("sway",1.4,"Hmm\u2026 calmement, calmement.","neutral")]]},maladroit:{pro:[[He("trip",1.5,"Boum ! Je n'ai pas vu le mur !","surprised","stars")]],opp:[[He("nod",1.3,"Obstacle rep\xE9r\xE9, je le contourne.","neutral")]]},bougon:{pro:[[He("stomp",1.5,"Pfff ! Qui a mis \xE7a l\xE0 ?!","grumpy","anger")]],opp:[[He("bow",1.3,"Pardon, mur, je ne voulais pas te d\xE9ranger.","happy")]]},curieux:{pro:[[He("poke",1.4,"Oh, c'est quoi ce truc ?","surprised","sparkle")]],opp:[[He("lookaround",1.5,"Je regarde comment passer.","neutral")]]}},error:{base:[[He("oops",1.4,"Oups, il y a une erreur dans mon programme.","surprised","sweat")]],jovial:{pro:[[He("wave",1.5,"Pas grave ! On r\xE9essaie !","happy","hearts")]],opp:[[He("yawn",1.6,"Hmm\u2026 on r\xE9essaiera plus tard.","neutral")]]},maladroit:{pro:[[He("wobble",1.6,"Encore une gaffe ! Hihi.","surprised","sweat")]],opp:[[He("nod",1.4,"Je corrige \xE7a tout de suite.","neutral")]]},bougon:{pro:[[He("grumble",1.6,"Grrr\u2026 encore une erreur !","grumpy","anger")]],opp:[[He("shy",1.6,"Ce n'est rien, on y arrivera ensemble.","happy","hearts")]]},curieux:{pro:[[He("inspect",1.8,"Int\xE9ressant\u2026 qu'est-ce qui a bloqu\xE9 ?","surprised","sparkle")]],opp:[[He("lookaround",1.6,"Relisons doucement.","neutral")]]}},success:{base:[[He("cheer",1.8,"Bravo ! On a r\xE9ussi !","happy","stars")]],jovial:{pro:[[He("dance",2.2,"On a r\xE9ussi ! On danse !","happy","note")]],opp:[[He("sway",1.8,"Voil\xE0. C'est bien.","happy","sparkle")]]},maladroit:{pro:[[He("cheer",1.4,"Ouiii ! Euh\u2026 o\xF9 est ma jambe ?","happy","stars"),He("trip",1.4,"A\xEFe ! Mais on a r\xE9ussi !","happy","sparkle")]],opp:[[He("salute",1.6,"Ex\xE9cution parfaite.","happy","sparkle")]]},bougon:{pro:[[He("grumble",1.2,"Pfff\u2026 pas mal, je suppose.","grumpy","anger"),He("shy",1.6,"\u2026en fait, je suis tr\xE8s content !","happy","hearts")]],opp:[[He("bow",1.6,"Merci mille fois !","happy","hearts")]]},curieux:{pro:[[He("peek",1.6,"\xC7a marche ! Je veux le refaire !","happy","stars")]],opp:[[He("nod",1.4,"R\xE9sultat v\xE9rifi\xE9.","happy")]]}}};function Os(){return $t("bougon")>.6?"neutral":$t("jovial")>.15||Fs("bougon")>.3?"happy":"neutral"}function Am(n){let e=n.reduce((i,s)=>i+s[0],0),t=Math.random()*e;for(let[i,s]of n)if(t-=i,t<=0)return s;return n[n.length-1][1]}var cu=n=>n[Math.floor(Math.random()*n.length)];function ud(n){return n[n.length-1].mood==="grumpy"?n.concat([He("shy",1.5,"\u2026pardon, je suis un peu grognon.","happy","hearts")]):n}function Rm(){let n=[[.12,null]];for(let t of Ar)n.push([$t(t),[t,"pro"]]),n.push([Fs(t)*.7,[t,"opp"]]);let e=Am(n);return ud(cu(e?Fb[e[0]][e[1]]:Ob))}function Cm(n){let e=Bb[n],t=[[.15,null]];for(let r of Ar)t.push([$t(r),[r,"pro"]]),t.push([Fs(r)*.7,[r,"opp"]]);let i=Am(t),s=cu(i?e[i[0]][i[1]]:e.base);return ud(s)}function hd(){let n=Ar.map(e=>{let t=Me.pers[e];return Math.abs(t-50)<10?null:t>50?`${ns[e].icon} ${ns[e].label}`:`${ns[e].oppIcon} ${ns[e].opp}`}).filter(Boolean);return n.length?n.join(" \xB7 "):"\u{1F60A} \xC9quilibr\xE9"}var xd=!1;try{xd=!!localStorage.getItem("robolabo_v2")}catch{}Wp();Wh(Me,qe,Tr,Ct.kid);document.body.classList.toggle("kid",Ct.kid);var gi;try{gi=new kc({antialias:!0})}catch(n){throw document.body.insertAdjacentHTML("beforeend",`<div id="fail">\u{1F622} Ton appareil n'arrive pas \xE0 afficher la 3D.<br>Mets \xE0 jour ton navigateur ou ta carte graphique.</div>`),n}gi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));gi.shadowMap.enabled=!0;gi.shadowMap.type=Zl;q("#stage").appendChild(gi.domElement);var Tn=new Ss;Tn.background=new Ve("#bcd2f0");Tn.fog=new ca("#d9e6fb",55,150);try{let n=new Sr(gi);Tn.environment=n.fromScene(new tu,.04).texture,Tn.environmentIntensity=.55}catch{}var Oi=new pn(55,1,.1,200);function Im(){gi.setSize(innerWidth,innerHeight),Oi.aspect=innerWidth/innerHeight,Oi.updateProjectionMatrix(),jn&&jn.setSize(innerWidth,innerHeight)}var jn=null,kb=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<700,uu=()=>Ct.quality||(kb?"low":"high");function Lm(){if(jn=null,uu()==="high")try{let t=new Ht(innerWidth,innerHeight,{type:Kt,samples:4});jn=new su(gi,t),jn.addPass(new ru(Tn,Oi)),jn.addPass(new Nr(new pe(innerWidth,innerHeight),.55,.45,1.45)),jn.addPass(new au),jn.setSize(innerWidth,innerHeight)}catch{jn=null}let n=uu()==="high";Dm.intensity=n?.62:1.1,Bi.intensity=n?.85:1.4,Tn.environmentIntensity=n?.35:.55;for(let t of Zt.glowList||[])t.m.emissiveIntensity=t.base*(n?3.2:1);let e=q("#btnQual");e&&(e.textContent=uu()==="high"?"\u2728 Graphismes : beaux":"\u{1F343} Graphismes : l\xE9gers")}addEventListener("resize",Im);Im();var Dm=new La(16777215,16766704,1.1);Tn.add(Dm);var Bi=new Fa(16777215,1.4);Bi.castShadow=!0;Bi.shadow.mapSize.set(2048,2048);Object.assign(Bi.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:60});Bi.shadow.bias=-5e-4;Tn.add(Bi);Tn.add(Bi.target);var Zt=Kp(Tn);Lm();{let n=q("#btnQual");n&&(n.onclick=()=>{Ct.quality=uu()==="high"?"low":"high",Mt(),Lm()})}Em(Tn);var{colliders:_d,spots:zb}=Zt,V={x:0,z:0,yaw:Math.PI,y:0,speed:0,drove:!1,phase:0,battery:1,idle:0,mood:"happy",rig:null,gag:null,blink:0,nextBlink:2,say:null,stumble:12,bump:0,lastStepMsg:-99,emptyWarn:!1,perf:null,auto:null,blockT:0,reactCd:0};function Bs(n){V.mood=n;let e=Xh[n]||"#5ee9ff";V.rig.ledMat.color.set(e),V.rig.ledMat.emissive.set(e),V.rig.face.update(n,1,0,0)}function No(){V.rig&&Tn.remove(V.rig.root),V.rig=Yp(Me),Tn.add(V.rig.root),V.perf=fi(Me),Bs(Os())}No();var Ur=q("#bubble");function ds(n,e=2.5){V.say={text:n,t:e},Ur.textContent=n}function Qn(n){V.gag||(V.gag={segs:n||Rm(),i:0,t:0},Nm())}function Nm(){let n=V.gag.segs[V.gag.i];Bs(n.mood),ds(n.say,n.d+.3),n.fx&&Po(n.fx,V.x,V.rig.height*.9+V.y,V.z,n.fx==="hearts"||n.fx==="stars"?5:3)}function Hb(n,e){let t=V.gag;if(!t)return;let i=t.segs[t.i];t.t+=n,Mm[i.p](Pn(t.t/i.d,0,1),e),t.t>=i.d&&(t.i++,t.t=0,t.i>=t.segs.length?(V.gag=null,Bs(Os())):Nm())}function fu(n){Ct.kid&&n==="error"&&(n="obstacle"),!(Nn!=="play"&&!(fs||zi))&&(V.reactCd>0&&n==="obstacle"||(V.reactCd=3,V.gag=null,Qn(Cm(n))))}var Nn="title",fs=!1,zi=!1,hu=.6,Fr=Math.PI,ki=0,Lo=!1,fd=0,Br=null,hs={x:0,y:0},pd=new z(0,3,7),md=new z(0,1,0),Or=new z,Sn={},kr={x:0,y:0},Gn={x:0,y:0,a:!1,x2:!1,y2:!1},Gb=n=>n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"),Um="ontouchstart"in window||navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches;Um&&document.body.classList.add("touch");var Io=()=>Nn==="builder"||fs||zi;var vd=()=>!q("#mg").classList.contains("hidden"),pu=()=>Ni[Me.chassis].canStep;function yd(n,e){let t=V.x,i=V.z;V.x+=Math.sin(V.yaw)*n,V.z+=Math.cos(V.yaw)*n;let s=qc(V,_d,pu()),r=Math.hypot(V.x-t,V.z-i)*Math.sign(n);V.phase+=Math.abs(r)*3.2;for(let a of V.rig.parts.wheels)a.rotation.x+=r/V.rig.wheelR;return V.speed=Ps(V.speed,r/Math.max(e,.001),.4),V.drove=!0,Math.abs(r)>5e-4&&(V.battery=Math.max(0,V.battery-e/(Math.max(5,V.perf.autonomy)*60/12))),s&&!pu()&&performance.now()/1e3-V.lastStepMsg>7&&(V.lastStepMsg=performance.now()/1e3,ds("Les roues ne passent pas la marche ! Il me faudrait des chenilles ou des jambes\u2026",4)),Math.abs(r)}var Vb=()=>Zt.heightAt(V.x,V.z,V.y,pu()),Fm=()=>V.battery>0?1:.25;function Wb(n){let e=Sn.z||Sn.w||Sn.arrowup,t=Sn.s||Sn.arrowdown,i=Sn.q||Sn.a||Sn.arrowleft,s=Sn.d||Sn.arrowright,r=Pn((e?1:0)-(t?.6:0)-kr.y-Gn.y,-.6,1),a=Pn((i?1:0)-(s?1:0)-kr.x-Gn.x,-1,1);V.yaw+=a*n*2.4;let o=0;Math.abs(r)>.05&&(o=yd(r*V.perf.speed*Fm()*n,n)),V.battery<=0&&!V.emptyWarn&&(V.emptyWarn=!0,ds("Batterie vide ! Retourne sur la plateforme de l'atelier pour recharger.",4)),V.battery>.2&&(V.emptyWarn=!1);let l=Math.abs(r)*V.perf.speed*n;return l>.02&&o<l*.3&&r>.3?(V.blockT+=n,V.blockT>.4&&(V.blockT=0,V.bump=.4,fu("obstacle"))):V.blockT=0,$t("maladroit")>.25&&Math.abs(r)>.3&&(V.stumble-=n,V.stumble<0&&(V.stumble=Ps(50,12,$t("maladroit"))*(.7+Math.random()*.6),Qn([{p:"trip",d:1.6,say:"Oups !",mood:"surprised",fx:"stars"},{p:"shy",d:1.2,say:"Hihi, \xE7a va !",mood:"happy",fx:"hearts"}]))),Math.abs(r)>.05||Math.abs(a)>.05}function Xb(){let n=$t("curieux"),e=$t("maladroit"),t=.35+$t("jovial")+Fs("jovial")*.5,i=[[n,"explore"],[e,"betise"],[t,"gag"]],s=i.reduce((l,c)=>l+c[0],0),r=Math.random()*s,a="gag";for(let[l,c]of i)if(r-=l,r<=0){a=c;break}if(a==="gag"||!Zt.props.length){Qn();return}let o=Zt.props.slice().sort((l,c)=>Math.hypot(l.x-V.x,l.z-V.z)-Math.hypot(c.x-V.x,c.z-V.z)).slice(0,3)[Math.floor(Math.random()*3)]||Zt.props[0];V.auto={kind:a,prop:o,t:0},ds(a==="explore"?"Oh, qu'est-ce que c'est ?":"H\xE9, je vais ranger \xE7a\u2026 \u{1F607}",2)}function qb(n){let e=V.auto,t=e.prop;e.t+=n;let i=t.x-V.x,s=t.z-V.z,r=Math.hypot(i,s),a=Math.atan2(i,s),o=Hh(V.yaw,a);if(V.yaw+=Pn(o,-n*2.4,n*2.4),r>1.12&&Math.abs(o)<.7&&yd(Math.min(V.perf.speed*.55*n,r-1),n),(r<=1.15||e.t>14)&&(V.auto=null,r<=1.3)){let l=i/(r||1),c=s/(r||1);e.kind==="explore"?(t.vx+=l*2.2,t.vz+=c*2.2,Qn([{p:"poke",d:1.4,say:"Oh ! \xC7a bouge !",mood:"surprised",fx:"sparkle"},{p:"inspect",d:1.6,say:"Fascinant\u2026",mood:"surprised",fx:"stars"}])):(t.vx+=l*5,t.vz+=c*5,Qn([{p:"trip",d:1.6,say:"Oups ! Je l'ai fait tomber\u2026",mood:"surprised",fx:"sweat"},{p:"shy",d:1.6,say:"Pardon ! Je vais le remettre.",mood:"happy",fx:"hearts"}]))}}var En=null;ut.playAction=n=>new Promise(e=>{if(En){let i=En.res;En=null,i()}let t={a:n,res:e,t:0,remain:0,dir:1};n.t==="move"?(t.remain=n.n,t.dir=n.name==="reculer"?-1:1):n.t==="turn"?(t.remain=Math.PI/2,t.dir=n.dir):n.t==="wait"?t.t=n.s:n.t==="say"?(ds(n.text,2.4),t.t=2.4):n.t==="gag"&&(V.gag=null,Qn()),En=t});ut.cancelAction=()=>{if(En){let n=En.res;En=null,n()}};function $b(n){let e=En,t=e.a,i=()=>{t.x!==void 0&&(V.x=t.x,V.z=t.z,V.yaw=t.yaw),t.blocked&&(V.bump=.45,V.reactCd=0,fu("obstacle"));let s=e.res;En=null,s()};if(t.t==="move"){let s=Math.min(e.remain,2.6*Fm()*n);yd(s*e.dir,n),e.remain-=s,e.remain<=.001&&i()}else if(t.t==="turn"){let s=Math.min(e.remain,3.2*n);V.yaw+=s*e.dir,e.remain-=s,e.remain<=.001&&i()}else t.t==="wait"||t.t==="say"?(e.t-=n,e.t<=0&&i()):t.t==="gag"&&V.gag||i()}Object.assign(ut,{rebuildRobot:No,refreshMood:()=>Bs(Os()),cheer:()=>fu("success"),tryGag:()=>{V.auto=null,Qn()},say:ds,react:fu,refreshStars:()=>{q("#stars").textContent=Vp()},persChanged:n=>{V.gag||Bs(Os());let e=q("#persSum");e&&(e.textContent="Caract\xE8re actuel : "+hd()),n&&!V.gag&&!En&&Qn()},worldSnapshot:()=>({x:V.x,z:V.z,yaw:V.yaw,colliders:_d,canStep:pu()}),resetPos:()=>{ut.cancelAction(),V.x=2.6,V.z=-10,V.yaw=Math.PI,ki=0},openTerminal:()=>mu(),closeTerminal:()=>Md(),openEvolution:()=>Om(),closeEvo:()=>Sd()});function xu(n){Nn=n,q("#splash").classList.toggle("hidden",n!=="title"),q("#builder").classList.toggle("hidden",n!=="builder"),q("#hud").classList.toggle("hidden",n!=="play"),n!=="play"&&(q("#hint").classList.add("hidden"),q("#persPanel").classList.add("hidden")),n==="play"&&(q("#hudName").textContent=Me.name||"Robot",bd())}function bd(){ut.refreshStars(),q("#badges").classList.toggle("hidden",Ct.kid),q("#badges").textContent=Object.keys(Di).filter(n=>qe.badges.includes(n)).map(n=>Di[n].icon).join(" ")||"\u{1F3C5} \u2014",q("#badges").title="Tes brevets"}function zr(n){fs&&Md(),zi&&Sd(),ut.cancelAction(),Nn==="title"&&(V.x=0,V.z=0,V.yaw=Math.PI),V.gag=null,Bs(Os()),V.perf=fi(Me),nm(n,()=>{V.perf=fi(Me)}),xu("builder")}function gd(){fi(Me).ok&&(Me.name.trim()||(Me.name="Bolt"),V.gag=null,V.perf=fi(Me),Bs(Os()),Mt(),xu("play"),Fr=V.yaw,ki=0,gd.once||(gd.once=!0,Xt("Explore le labo ! La salle de programmation est au nord \u{1F9ED} (\u2753 pour l'aide)",6500)),ds(`Salut, je suis ${Me.name} !`,3))}function mu(){zi&&Sd(),fs=!0,(V.z>-9||Math.hypot(V.x-0,V.z+17.9)<3.5)&&(ut.resetPos(),mu.told||(mu.told=!0,Xt("Ton robot est replac\xE9 sur la piste d'essai \u{1F4CD} (le bouton \u{1F4CD} le replace quand tu veux).",5e3))),cm()}function Md(){fs=!1,um()}function Om(){fs&&Md(),zi=!0,ym()}function Sd(){zi=!1,bm(),bd()}function Ed(){if(Nn!=="play"||!Br||fs||zi||vd())return;let n=Br.type;n==="terminal"?mu():n==="evolve"?Om():n==="pad"?zr("outside"):n==="bench"?zr("inside"):n==="update"&&Jb(Br)}var Zb=["Une mise \xE0 jour (firmware) corrige des bogues ou ajoute des fonctions sans changer les pi\xE8ces du robot.","Une version \xAB v1.2 \xBB : le 1 = grosse version, le 2 = petite am\xE9lioration.","Un bogue (bug), c'est une erreur dans un programme. Beaucoup de mises \xE0 jour servent \xE0 les corriger.","En intelligence artificielle, on met \xE0 jour le \xAB mod\xE8le \xBB quand on lui apprend de nouvelles choses.","Un capteur donne des mesures (distance, toucher) ; c'est le programme qui d\xE9cide quoi en faire."],Yb=["Une mise \xE0 jour, c'est comme donner une nouvelle astuce au robot \u2728","Les robots ont un cerveau qui suit des ordres, un peu comme une recette \u{1F370}","Le capteur de distance voit les murs, comme les yeux d'une chauve-souris \u{1F987}","Les moteurs font tourner les roues et les rails \u2699\uFE0F"],dd=0;function Jb(n){if(V.gag||En)return;V.battery=1,dd++;let e=Ct.kid?Yb:Zb;Qn([{p:"spin",d:1.8,say:`Mise \xE0 jour v1.${dd}\u2026 installation !`,mood:"surprised",fx:"sparkle"},{p:"cheer",d:1.5,say:"Je me sens plus malin !",mood:"happy",fx:"stars"}]),Xt("\u2B06\uFE0F "+e[(dd-1)%e.length],7e3)}var Td=()=>{Nn==="play"&&!V.gag&&!En&&Qn()};q("#btnStart").onclick=()=>{Eo(),xd?(xu("play"),Fr=V.yaw,ds(`Re-salut, c'est ${Me.name} !`,3)):zr("outside")};q("#btnEdit").onclick=()=>{Eo(),zr("outside")};q("#btnReset").onclick=()=>{confirm("Effacer ta partie (robot, brevets, \xE9toiles, missions, programme) et recommencer \xE0 z\xE9ro ?")&&(Xp(),xd=!1,Zt.resetStars(),ut.refreshStars(),No(),Xt("Nouvelle partie !"))};q("#btnOk").onclick=gd;q("#btnRobot").onclick=()=>zr("outside");q("#btnHelp").onclick=()=>q("#help").classList.toggle("hidden");q("#helpClose").onclick=()=>q("#help").classList.add("hidden");q("#btnGag").onclick=Td;q("#btnUse").onclick=Ed;function wd(n,e){if(Ct.kid=n,document.body.classList.toggle("kid",n),os(!0),n){for(let t of["speaker","dist"])Me.modules.includes(t)||Me.modules.push(t);Pr(Me,qe,!0,null)}else Wh(Me,qe,Tr,!1),fi(Me).ok||Pr(Me,qe,!1,null);No(),Mt(),Bm(),e||Xt(n?"\u{1F9D2} Mode enfant : tout est en images, et les pi\xE8ces s'arrangent toutes seules !":"\u{1F9D1} Mode adulte : vrai Python et vraie \xE9lectricit\xE9. Les brevets d\xE9bloquent les pi\xE8ces.",5e3)}function Bm(){document.querySelectorAll(".modeSwitch").forEach(n=>{n.textContent=Ct.kid?"\u{1F9D1} Passer en mode adulte":"\u{1F9D2} Passer en mode enfant"}),bd(),Nn==="builder"&&im(),fs&&sd(),zi&&vm()}ut.toggleKid=()=>wd(!Ct.kid);document.addEventListener("click",n=>{n.target.closest(".modeSwitch")&&wd(!Ct.kid)});if(Ct.kid){for(let n of["speaker","dist"])Me.modules.includes(n)||Me.modules.push(n);Pr(Me,qe,!0,null),No()}function km(n){let e=q("#persPanel"),t=n!==void 0?n:e.classList.contains("hidden");e.classList.toggle("hidden",!t),t&&(q("#persName").textContent=Me.name||"Robot",q("#persBody").innerHTML=Jh(),q("#persSum").textContent="Caract\xE8re actuel : "+hd())}q("#btnPers").onclick=()=>km();q("#persClose").onclick=()=>km(!1);q("#kidPos").onclick=()=>ut.resetPos();sm();hm();addEventListener("keydown",n=>{if(Gb(n.target))return;let e=n.key.toLowerCase();Sn[e]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(e)&&n.preventDefault(),!vd()&&(e===" "&&Td(),e==="e"&&Ed(),e==="f11"&&window.roboApp&&(n.preventDefault(),window.roboApp.fullscreen()))});addEventListener("keyup",n=>{Sn[n.key.toLowerCase()]=!1});addEventListener("blur",()=>{for(let n in Sn)Sn[n]=!1});var Do=gi.domElement;Do.addEventListener("pointerdown",n=>{Lo=!0,fd=n.clientX,Do.setPointerCapture(n.pointerId)});Do.addEventListener("pointermove",n=>{if(!Lo)return;let e=n.clientX-fd;fd=n.clientX,Nn==="play"?ki=Pn(ki-e*.008,-Math.PI,Math.PI):hu-=e*.01});var zm=()=>{Lo=!1};Do.addEventListener("pointerup",zm);Do.addEventListener("pointercancel",zm);var Hr=q("#joy"),Hm=q("#knob"),gu=null;function Gm(n){let e=Hr.getBoundingClientRect(),t=(n.clientX-(e.left+e.width/2))/(e.width/2),i=(n.clientY-(e.top+e.height/2))/(e.height/2),s=Math.hypot(t,i);s>1&&(t/=s,i/=s),kr.x=Math.abs(t)<.15?0:t,kr.y=Math.abs(i)<.15?0:i,Hm.style.transform=`translate(calc(-50% + ${t*38}px), calc(-50% + ${i*38}px))`}Hr.addEventListener("pointerdown",n=>{gu=n.pointerId,Hr.setPointerCapture(n.pointerId),Gm(n)});Hr.addEventListener("pointermove",n=>{n.pointerId===gu&&Gm(n)});var Vm=n=>{n.pointerId===gu&&(gu=null,kr.x=kr.y=0,Hm.style.transform="translate(-50%,-50%)")};Hr.addEventListener("pointerup",Vm);Hr.addEventListener("pointercancel",Vm);function Kb(){Gn.x=Gn.y=0;let e=(navigator.getGamepads?Array.from(navigator.getGamepads()||[]):[]).find(r=>r&&r.connected);if(!e)return;let t=r=>Math.abs(r)<.2?0:r;Gn.x=t(e.axes[0]||0),Gn.y=t(e.axes[1]||0);let i=t(e.axes[2]||0);i&&Nn==="play"&&(ki=Pn(ki-i*.05,-Math.PI,Math.PI));let s=r=>!!(e.buttons[r]&&e.buttons[r].pressed);s(0)&&!Gn.a&&Ed(),Gn.a=s(0),(s(1)||s(2))&&!Gn.x2&&Td(),Gn.x2=s(1)||s(2),s(3)&&!Gn.y2&&Nn==="play"&&!Io()&&zr("outside"),Gn.y2=s(3)}var Pm=new Ba;function jb(n,e){let t={y:0,rx:0,ry:0,rz:0,hrx:0,hry:0,hrz:0,ant:0,sy:0,arm:0,armL:0,armR:0,eye:1,blush:0};if(V.drove=!1,Kb(),V.reactCd=Math.max(0,V.reactCd-n),Nn==="play"){let o=!1;if(En?$b(n):!V.gag&&!vd()&&!zi&&(o=Wb(n),o&&(V.auto=null),V.auto&&qb(n)),Math.hypot(V.x,V.z)<1.8&&(V.battery=Math.min(1,V.battery+n*.25)),!V.drove&&!V.gag&&!En&&!V.auto&&!Io()){V.idle+=n;let f=Pn(Math.max($t("curieux"),$t("maladroit"),$t("jovial")),0,1);V.idle>Ps(26,8,f)&&(V.idle=-Math.random()*4,Xb())}else V.drove&&(V.idle=0);let l=null,c=1e9;for(let f of zb){let d=Math.hypot(V.x-f.x,V.z-f.z);d<f.r&&d<c&&(l=f,c=d)}Br=l;let u=q("#hint");if(l&&!Io()){let f=Ct.kid&&l.kid?l.kid:typeof l.text=="function"?l.text():l.text;u.classList.remove("hidden"),u.innerHTML=`<b>${l.title}</b>${f}${l.hint?`<br><small>${Um?"Appuie sur le bouton":"Appuie sur E"} : ${l.hint}</small>`:""}`}else u.classList.add("hidden");let h=q("#btnUse");l&&l.hint&&!Io()?(h.classList.remove("hidden"),h.textContent=l.hint):h.classList.add("hidden"),q("#battFill").style.width=V.battery*100+"%",q("#battFill").style.background=V.battery>.3?"var(--ok)":V.battery>.1?"var(--sun)":"var(--bad)",Zt.updateStars(n,e,V,f=>{qe.collected.push(f.id),Mt(),ut.refreshStars(),Po("stars",V.x,1.2+V.y,V.z,8),Xt(`\u2B50 \xC9toile trouv\xE9e ! (${qe.collected.length}/${Zt.stars.length} dans le labo)`,3500)}),Zt.updateProps(n,V),Zt.updatePickups(n,e,V,f=>{qe.found.push(f.id),Mt(),Po("sparkle",V.x,1.3+V.y,V.z,8),Xt(Ct.kid?`\u{1F381} Tu as trouv\xE9 : ${f.name} !`:`\u{1F381} Pi\xE8ce trouv\xE9e : ${f.name} ! Va \xE0 l'\xE9tabli pour l'installer (si ton brevet le permet).`,6e3),V.gag=null,Qn([{p:"cheer",d:1.6,say:`J'ai trouv\xE9 : ${f.name} !`,mood:"happy",fx:"stars"}])}),Br&&Br.type==="charge"&&V.battery<1&&(V.battery=Math.min(1,V.battery+n*.45),Math.random()<n*6&&Po("sparkle",V.x,1+V.y,V.z,1))}Tm(n),V.drove||(V.speed*=.8),V.y=Ps(V.y,Vb(),Math.min(1,n*10));let i=Pn(Math.abs(V.speed)/3,0,1);if(V.rig.parts.legs.forEach((o,l)=>{o.rotation.x=Math.sin(V.phase+(l?Math.PI:0))*.6*i}),Me.chassis==="legs"&&(t.y+=Math.abs(Math.sin(V.phase))*.05*i),t.sy+=Math.sin(e*2)*.012,!V.gag){let o=$t("jovial"),l=Fs("jovial"),c=$t("bougon"),u=$t("curieux"),h=Fs("curieux"),f=$t("maladroit");t.y+=Math.abs(Math.sin(e*3))*.035*o,t.arm+=Math.sin(e*2)*.12*o,t.sy+=Math.sin(e*1.2)*.02*l,t.hrx+=.14*c,t.arm-=.15*c,t.hrz+=Math.sin(e*.7)*.15*u,t.hry+=Math.sin(e*.45)*.35*u,t.hry+=Math.sin(e*.3)*.08*h,t.rz+=Math.sin(e*1.3)*.035*f}V.bump>0&&(V.bump-=n,t.rz+=Math.sin(e*60)*.2*V.bump,t.rx-=.2*V.bump),Hb(n,t);let s=V.rig;s.root.position.set(V.x,0,V.z),s.root.rotation.y=V.yaw,s.model.position.y=V.y+t.y,s.model.rotation.set(t.rx,t.ry,t.rz),s.model.scale.set(1-t.sy*.5,1+t.sy,1-t.sy*.5),s.head.rotation.set(t.hrx,t.hry,t.hrz),s.ant.rotation.z=t.ant+Math.sin(e*3)*.08,s.parts.arms.forEach((o,l)=>{o.rotation.z=o.userData.base+(t.arm+(l?t.armR:t.armL))*(l?1:-1)}),V.nextBlink-=n;let r=1;V.nextBlink<0&&(V.blink=.14,V.nextBlink=2+Math.random()*3),V.blink>0&&(V.blink-=n,r=.1);let a=Math.sin(e*.9)*$t("curieux")+(V.gag?0:Math.sin(e*.35)*.3*$t("curieux"));s.face.update(V.mood,r*Pn(t.eye,.05,1.3),Pn(a,-1,1),t.blush+(V.mood==="happy"?.25*$t("jovial"):0)),Zt.animate(n,e);for(let o of Zt.spinners)o.o.rotation[o.axis]+=n*o.s;Zt.padRing.position.y=.12+Math.sin(e*2)*.03,Zt.termGlow.scale.setScalar(1+Math.sin(e*3)*.04),Zt.benchGlow.scale.setScalar(1+Math.sin(e*3+1)*.04),Zt.flag.rotation.y=Math.sin(e*3)*.2,Zt.evoOrb.scale.setScalar(1+Math.sin(e*3)*.08),V.say&&(V.say.t-=n,V.say.t<=0?(V.say=null,Ur.classList.add("hidden")):(Or.set(V.x,s.height+V.y,V.z).project(Oi),Or.z<1?(Ur.classList.remove("hidden"),Ur.style.left=(Or.x+1)/2*innerWidth+"px",Ur.style.top=(1-Or.y)/2*innerHeight+"px"):Ur.classList.add("hidden")))}function Qb(n){let e=innerWidth,t=innerHeight,i=e>t*1.05&&e>760,s=0,r=0;Nn==="title"?i?s=-.17*e:r=-.2*t:Io()&&(i?s=.19*e:r=.24*t),hs.x=Ps(hs.x,s,Math.min(1,n*4)),hs.y=Ps(hs.y,r,Math.min(1,n*4)),Math.abs(hs.x)<.5&&Math.abs(hs.y)<.5?Oi.clearViewOffset():Oi.setViewOffset(e,t,hs.x,hs.y,e,t);let a,o,l,c,u,h;if(Nn==="play")Lo||(ki*=1-Math.min(1,n*.8)),Fr+=Hh(Fr,V.yaw+ki)*Math.min(1,n*3),a=V.x-Math.sin(Fr)*5.4,o=V.y+3.5,l=V.z-Math.cos(Fr)*5.4,c=V.x,u=V.y+.9,h=V.z;else{Lo||(hu+=n*.3);let m=5.2;a=V.x+Math.sin(hu)*m,o=2.4,l=V.z+Math.cos(hu)*m,c=V.x,u=1,h=V.z}let f=Zt.bounds;a=Pn(a,f.x0+1.2,f.x1-1.2),l=Pn(l,f.z0+1.2,f.z1-1.2),o=Math.min(o,f.h-1.6);for(let m=0;m<12&&_d.some(M=>M.tall&&a>M.minX-.4&&a<M.maxX+.4&&l>M.minZ-.4&&l<M.maxZ+.4);m++)a=c+(a-c)*.82,l=h+(l-h)*.82;let d=Math.min(1,n*6);pd.lerp(Or.set(a,o,l),d),md.lerp(Or.set(c,u,h),d),Oi.position.copy(pd),Oi.lookAt(md),Bi.position.set(V.x+10,22,V.z+8),Bi.target.position.set(V.x,0,V.z)}function Wm(){requestAnimationFrame(Wm);let n=Math.min(Pm.getDelta(),.05);jb(n,Pm.elapsedTime),Qb(n),jn?jn.render():gi.render(Tn,Oi)}pd.set(0,3,7);md.set(0,1,0);xu("title");Bm();Wm();var du=null;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),du=n,q("#btnInstall").classList.remove("hidden")});q("#btnInstall").onclick=async()=>{du&&(du.prompt(),du=null,q("#btnInstall").classList.add("hidden"))};"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&navigator.serviceWorker.register("sw.js").catch(()=>{});window.__robo={cfg:Me,progress:qe,R:V,store:Et,settings:Ct,W:Zt,setKid:wd,setCamOff:n=>{ki=n}};})();
