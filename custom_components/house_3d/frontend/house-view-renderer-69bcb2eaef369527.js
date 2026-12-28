var Xm=Object.defineProperty;var qm=(n,e)=>{for(var t in e)Xm(n,t,{get:e[t],enumerable:!0})};function _s(n,e){return n.reduce((t,i,s)=>{let r=e?.[i.entityId]?.state;return(i.presentState?r===i.presentState:r==="on"||r==="open"||r==="opening"||r==="closing"||r!=="off"&&r!=="closed"&&i.defaultOpen)?t|1<<s:t},0)}var Nn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ed=0,Nc=1,td=2;var Vr=1,id=2,qs=3,Bi=0,Jt=1,ri=2,ls=0,Ys=1,Fc=2,Uc=3,Oc=4,nd=5;var cs=100,sd=101,rd=102,od=103,ad=104,ld=200,cd=201,hd=202,ud=203,Bc=204,zc=205,dd=206,fd=207,pd=208,md=209,gd=210,vd=211,xd=212,_d=213,yd=214,Yo=0,$o=1,Zo=2,Us=3,Jo=4,Ko=5,jo=6,Qo=7,kc=0,Sd=1,bd=2,qi=0,Vc=1,Hc=2,Gc=3,Wc=4,Xc=5,qc=6,Yc=7;var $c=300,hs=301,$s=302,Sa=303,ba=304,Os=1e3,Xi=1001,ea=1002,Ke=1003,Md=1004;var Hr=1005;var St=1006,Ma=1007;var Ci=1008;var Ct=1009,Zs=1010,Gr=1011,Yi=1012,$i=1013,At=1014,mt=1015,Pt=1016,wa=1017,Ta=1018,us=1020,Zc=35902,Jc=35899,Kc=1021,jc=1022,vt=1023,dn=1026,fn=1027,Pi=1028,Un=1029,Zi=1030,On=1031;var Ji=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Ea=35840,Aa=35841,Ra=35842,Ca=35843,Pa=36196,Ia=37492,Da=37496,La=37488,Na=37489,$r=37490,Fa=37491,Ua=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Va=37813,Ha=37814,Ga=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,$a=37820,Za=37821,Ja=36492,Ka=36494,ja=36495,Qa=36283,el=36284,Zr=36285,tl=36286;var Ar=2300,ta=2301,Xo=2302,Rc=2303,Cc=2400,Pc=2401,Ic=2402;var wd=3200;var Qc=0,Td=1,pn="",Ot="srgb",Rr="srgb-linear",Cr="linear",ot="srgb";var qo=7680;var Ed=519,Ad=512,Rd=513,Cd=514,eh=515,Pd=516,Id=517,th=518,ih=519,Dd=35044;var ds="300 es",Ai=2e3,Pr=2001;function Ym(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $m(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ld(){let n=Ir("canvas");return n.style.display="block",n}var Iu={},Bs=null;function nh(...n){let e="THREE."+n.shift();Bs?Bs("log",e,...n):console.log(e,...n)}function Nd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=Nd(n);let e="THREE."+n.shift();if(Bs)Bs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function De(...n){n=Nd(n);let e="THREE."+n.shift();if(Bs)Bs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wr(...n){let e=n.join(" ");e in Iu||(Iu[e]=!0,Pe(...n))}function Fd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ud={[Yo]:Yo,[Zo]:jo,[Jo]:Jo,[Us]:Ko,[$o]:$o,[jo]:Zo,[Qo]:Qo,[Ko]:Us},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,Tr=Math.PI/180,zs=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function Fe(n,e,t){return Math.max(e,Math.min(t,n))}function sh(n,e){return(n%e+e)%e}function Zm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Jm(n,e,t){return n!==e?(t-n)/(e-n):0}function Er(n,e,t){return(1-t)*n+t*e}function Km(n,e,t,i){return Er(n,e,1-Math.exp(-t*i))}function jm(n,e=1){return e-Math.abs(sh(n,e*2)-e)}function Qm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function tg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ig(n,e){return n+Math.random()*(e-n)}function ng(n){return n*(.5-Math.random())}function sg(n){n!==void 0&&(Du=n);let e=Du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rg(n){return n*Tr}function og(n){return n*zs}function ag(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function lg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(n,e){if(e.constructor===Float32Array)return n;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Bd(n,e){if(e.constructor===Float32Array)return n;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ks={DEG2RAD:Tr,RAD2DEG:zs,generateUUID:Js,clamp:Fe,euclideanModulo:sh,mapLinear:Zm,inverseLerp:Jm,lerp:Er,damp:Km,pingpong:jm,smoothstep:Qm,smootherstep:eg,randInt:tg,randFloat:ig,randFloatSpread:ng,seededRandom:sg,degToRad:rg,radToDeg:og,isPowerOfTwo:ag,ceilPowerOfTwo:lg,floorPowerOfTwo:rh,setQuaternionFromProperEuler:cg,normalize:Bd,denormalize:Od},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Fe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*_;g<0&&(u=-u,f=-f,p=-p,_=-_,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+_*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Fe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new L,Lu=new gi,Le=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],_=s[0],g=s[3],m=s[6],v=s[1],S=s[4],y=s[7],b=s[2],w=s[5],x=s[8];return r[0]=o*_+a*v+l*b,r[3]=o*g+a*S+l*w,r[6]=o*m+a*y+l*x,r[1]=c*_+h*v+d*b,r[4]=c*g+h*S+d*w,r[7]=c*m+h*y+d*x,r[2]=u*_+f*v+p*b,r[5]=u*g+f*S+p*w,r[8]=u*m+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=t*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(e,t)),this}rotate(e){return wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Le,Nu=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hg(){let n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=un(s.r),s.g=un(s.g),s.b=un(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pn?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:e,whitePoint:i,transfer:Cr,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),n}var Ye=hg();function un(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ys,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ys===void 0&&(ys=Ir("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ys}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=un(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(un(t[i]/255)*255):t[i]=un(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ug=0,ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hc(s[o].image)):r.push(hc(s[o]))}else r=hc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ia.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var dg=0,uc=new L,ni=class n extends Ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=St,o=Ci,a=vt,l=Ct,c=n.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Js(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=$c;ni.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(f+1)/2,b=(m+1)/2,w=(h+u)/4,x=(d+_)/4,M=(p+g)/4;return S>y&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=x/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=M/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=x/r,s=M/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this.w=Fe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this.w=Fe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ni({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends na{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ts=class extends ni{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends ni{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oe=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,p,_,g)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,p=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;t[0]=u+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;t[0]=u-_*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,p=a*h,_=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-_*d}else if(e.order==="XZY"){let u=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,pg)}lookAt(e,t,i){let s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Mn.crossVectors(i,pi),Mn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Mn.crossVectors(i,pi)),Mn.normalize(),wo.crossVectors(pi,Mn),s[0]=Mn.x,s[4]=wo.x,s[8]=pi.x,s[1]=Mn.y,s[5]=wo.y,s[9]=pi.y,s[2]=Mn.z,s[6]=wo.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],v=i[3],S=i[7],y=i[11],b=i[15],w=s[0],x=s[4],M=s[8],P=s[12],A=s[1],R=s[5],I=s[9],U=s[13],C=s[2],N=s[6],z=s[10],k=s[14],Q=s[3],W=s[7],J=s[11],ee=s[15];return r[0]=o*w+a*A+l*C+c*Q,r[4]=o*x+a*R+l*N+c*W,r[8]=o*M+a*I+l*z+c*J,r[12]=o*P+a*U+l*k+c*ee,r[1]=h*w+d*A+u*C+f*Q,r[5]=h*x+d*R+u*N+f*W,r[9]=h*M+d*I+u*z+f*J,r[13]=h*P+d*U+u*k+f*ee,r[2]=p*w+_*A+g*C+m*Q,r[6]=p*x+_*R+g*N+m*W,r[10]=p*M+_*I+g*z+m*J,r[14]=p*P+_*U+g*k+m*ee,r[3]=v*w+S*A+y*C+b*Q,r[7]=v*x+S*R+y*N+b*W,r[11]=v*M+S*I+y*z+b*J,r[15]=v*P+S*U+y*k+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=l*f-c*u,S=a*f-c*d,y=a*u-l*d,b=o*f-c*h,w=o*u-l*h,x=o*d-a*h;return t*(_*v-g*S+m*y)-i*(p*v-g*b+m*w)+s*(p*S-_*b+m*x)-r*(p*y-_*w+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=t*a-i*o,S=t*l-s*o,y=t*c-r*o,b=i*l-s*a,w=i*c-r*a,x=s*c-r*l,M=h*_-d*p,P=h*g-u*p,A=h*m-f*p,R=d*g-u*_,I=d*m-f*_,U=u*m-f*g,C=v*U-S*I+y*R+b*A-w*P+x*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return e[0]=(a*U-l*I+c*R)*N,e[1]=(s*I-i*U-r*R)*N,e[2]=(_*x-g*w+m*b)*N,e[3]=(u*w-d*x-f*b)*N,e[4]=(l*A-o*U-c*P)*N,e[5]=(t*U-s*A+r*P)*N,e[6]=(g*y-p*x-m*S)*N,e[7]=(h*x-u*y+f*S)*N,e[8]=(o*I-a*A+c*M)*N,e[9]=(i*A-t*I-r*M)*N,e[10]=(p*w-_*y+m*v)*N,e[11]=(d*y-h*w-f*v)*N,e[12]=(a*P-o*R-l*M)*N,e[13]=(t*R-i*P+s*M)*N,e[14]=(_*S-p*b-g*v)*N,e[15]=(h*b-d*S+u*v)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,_=o*h,g=o*d,m=a*d,v=l*c,S=l*h,y=l*d,b=i.x,w=i.y,x=i.z;return s[0]=(1-(_+m))*b,s[1]=(f+y)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(u+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+S)*x,s[9]=(g-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,h=1/a,d=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,t.setFromRotationMatrix(Li),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ai,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Ai)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Pr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ai,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Ai)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Pr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ss=new L,Li=new Oe,fg=new L(0,0,0),pg=new L(1,1,1),Mn=new L,wo=new L,pi=new L,Uu=new Oe,Ou=new gi,Rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mg=0,Bu=new L,bs=new gi,rn=new Oe,To=new L,yr=new L,gg=new L,vg=new gi,zu=new L(1,0,0),ku=new L(0,1,0),Vu=new L(0,0,1),Hu={type:"added"},xg={type:"removed"},Ms={type:"childadded",child:null},dc={type:"childremoved",child:null},Ri=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Rn,i=new gi,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Le}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return Bu.copy(e).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?To.copy(e):To.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(yr,To,this.up):rn.lookAt(To,yr,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(rn),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ri.DEFAULT_UP=new L(0,1,0);Ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var es=class extends Ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new es;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function fc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ye.workingColorSpace){if(e=sh(e,1),t=Fe(t,0,1),i=Fe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=fc(o,r,e+1/3),this.g=fc(o,r,e),this.b=fc(o,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function i(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=zd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=un(e.r),this.g=un(e.g),this.b=un(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Ye.workingToColorSpace(ti.copy(this),e),Math.round(Fe(ti.r*255,0,255))*65536+Math.round(Fe(ti.g*255,0,255))*256+Math.round(Fe(ti.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(ti.copy(this),t);let i=ti.r,s=ti.g,r=ti.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=Ot){Ye.workingToColorSpace(ti.copy(this),e);let t=ti.r,i=ti.g,s=ti.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Eo);let i=Er(wn.h,Eo.h,t),s=Er(wn.s,Eo.s,t),r=Er(wn.l,Eo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Be;Be.NAMES=zd;var is=class extends Ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new L,on=new L,pc=new L,an=new L,ws=new L,Ts=new L,Gu=new L,mc=new L,gc=new L,vc=new L,xc=new ct,_c=new ct,yc=new ct,ii=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),on.subVectors(i,t),pc.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(on),l=Ni.dot(pc),c=on.dot(on),h=on.dot(pc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,an.x),l.addScaledVector(o,an.y),l.addScaledVector(a,an.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return xc.setScalar(0),_c.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,i),yc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),on.subVectors(e,t),Ni.cross(on).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),on.subVectors(this.a,this.b),Ni.cross(on).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,i),Ts.subVectors(r,i),mc.subVectors(e,i);let l=ws.dot(mc),c=Ts.dot(mc);if(l<=0&&c<=0)return t.copy(i);gc.subVectors(e,s);let h=ws.dot(gc),d=Ts.dot(gc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(ws,o);vc.subVectors(e,r);let f=ws.dot(vc),p=Ts.dot(vc);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Ts,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Gu.subVectors(r,s),a=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(Gu,a);let m=1/(g+_+u);return o=_*m,a=u*m,t.copy(i).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},je=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ao.copy(i.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),Ro.subVectors(this.max,Sr),Es.subVectors(e.a,Sr),As.subVectors(e.b,Sr),Rs.subVectors(e.c,Sr),Tn.subVectors(As,Es),En.subVectors(Rs,As),Jn.subVectors(Es,Rs);let t=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-Jn.z,Jn.y,Tn.z,0,-Tn.x,En.z,0,-En.x,Jn.z,0,-Jn.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-Jn.y,Jn.x,0];return!Sc(t,Es,As,Rs,Ro)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,Es,As,Rs,Ro))?!1:(Co.crossVectors(Tn,En),t=[Co.x,Co.y,Co.z],Sc(t,Es,As,Rs,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ln=[new L,new L,new L,new L,new L,new L,new L,new L],Fi=new L,Ao=new je,Es=new L,As=new L,Rs=new L,Tn=new L,En=new L,Jn=new L,Sr=new L,Ro=new L,Co=new L,Kn=new L;function Sc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Kn.fromArray(n,r);let a=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),l=e.dot(Kn),c=t.dot(Kn),h=i.dot(Kn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hn=yg();function yg(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Sg(n){Math.abs(n)>65504&&Pe("DataUtils.toHalfFloat(): Value out of range."),n=Fe(n,-65504,65504),hn.floatView[0]=n;let e=hn.uint32View[0],t=e>>23&511;return hn.baseTable[t]+((e&8388607)>>hn.shiftTable[t])}function bg(n){let e=n>>10;return hn.uint32View[0]=hn.mantissaTable[hn.offsetTable[e]+(n&1023)]+hn.exponentTable[e],hn.floatView[0]}var Hs=class{static toHalfFloat(e){return Sg(e)}static fromHalfFloat(e){return bg(e)}},Lt=new L,Po=new ye,Mg=0,ut=class extends Ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dd,this.updateRanges=[],this.gpuType=mt,this.version=0,this._normalizationScale=e!==void 0?oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}};var Lr=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Nr=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Nt=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},wg=new je,br=new L,bc=new L,Gs=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(bc)),this.expandByPoint(br.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tg=0,Ei=new Oe,Mc=new Ri,Cs=new L,mi=new je,Mr=new je,Xt=new L,si=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ym(e)?Nr:Lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Le().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(mi.min,Mr.min),mi.expandByPoint(Xt),Xt.addVectors(mi.max,Mr.max),mi.expandByPoint(Xt)):(mi.expandByPoint(Mr.min),mi.expandByPoint(Mr.max))}mi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xt.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(e,c),Xt.add(Cs)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new L,l[P]=new L;let h=new L,d=new L,u=new L,f=new ye,p=new ye,_=new ye,g=new L,m=new L;function v(P,A,R){c[P]=c[A]=c[R]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,R),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,R),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(I),a[P].add(g),a[A].add(g),a[R].add(g),l[P].add(m),l[A].add(m),l[R].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,A=S.length;P<A;++P){let R=S[P],I=R.start,U=R.count;for(let C=I,N=I+U;C<N;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new L,b=new L,w=new L,x=new L;function M(P){w.fromBufferAttribute(s,P),x.copy(w);let A=a[P];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),b.crossVectors(x,A);let I=b.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,A=i.count;P<A;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new ut(u,h,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wc=new L,Eg=new L,Ag=new Le,$t=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wc.subVectors(i,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ag.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rg=0,ns=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Ys,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=zc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $t().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cn=new L,Tc=new L,Io=new L,Do=new L,Cn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cn.copy(this.origin).addScaledVector(this.direction,t),cn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tc.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=Do.dot(this.direction),l=-Do.dot(Io),c=Do.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tc).addScaledVector(Io,u),f}intersectSphere(e,t){if(e.radius<0)return null;cn.subVectors(e.center,this.origin);let i=cn.dot(this.direction),s=cn.dot(cn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,cn)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,g=t.z-o.z,m=i.x-o.x,v=i.y-o.y,S=i.z-o.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(h),x,M,P,A,R,I,U,C,N,z,k,Q;if(y>=b&&y>=w?(P=l,I=d,N=p,Q=m,l>=0?(x=c,M=h,A=u,R=f,U=_,C=g,z=v,k=S):(x=h,M=c,A=f,R=u,U=g,C=_,z=S,k=v)):b>=w?(P=c,I=u,N=_,Q=v,c>=0?(x=h,M=l,A=f,R=d,U=g,C=p,z=S,k=m):(x=l,M=h,A=d,R=f,U=p,C=g,z=m,k=S)):(P=h,I=f,N=g,Q=S,h>=0?(x=l,M=c,A=d,R=u,U=p,C=_,z=m,k=v):(x=c,M=l,A=u,R=d,U=_,C=p,z=v,k=m)),P===0)return null;let W=x/P,J=M/P,ee=1/P,xe=A-W*I,Ee=R-J*I,$=U-W*N,se=C-J*N,ve=z-W*Q,we=k-J*Q,de=ve*se-we*$,Ie=xe*we-Ee*ve,xt=$*Ee-se*xe;if(s){if(de<0||Ie<0||xt<0)return null}else if((de<0||Ie<0||xt<0)&&(de>0||Ie>0||xt>0))return null;let Ae=de+Ie+xt;if(Ae===0)return null;let Ge=ee*(de*I+Ie*N+xt*Q);return(Ae>0?Ge<0:Ge>0)?null:this.at(Ge/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ra=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wu=new Oe,jn=new Cn,Lo=new Gs,Xu=new L,No=new L,Fo=new L,Uo=new L,Ec=new L,Oo=new L,qu=new L,Bo=new L,Bt=class extends Ri{constructor(e=new si,t=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ec.fromBufferAttribute(d,e),o?Oo.addScaledVector(Ec,h):Oo.addScaledVector(Ec.sub(t),h))}t.add(Oo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(r),jn.copy(e.ray).recast(e.near),!(Lo.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Lo,Xu)===null||jn.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),jn.copy(e.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jn)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,b=S;y<b;y+=3){let w=a.getX(y),x=a.getX(y+1),M=a.getX(y+2);s=zo(this,m,e,i,c,h,d,w,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=zo(this,o,e,i,c,h,d,v,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,b=S;y<b;y+=3){let w=y,x=y+1,M=y+2;s=zo(this,m,e,i,c,h,d,w,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=g,S=g+1,y=g+2;s=zo(this,o,e,i,c,h,d,v,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Cg(n,e,t,i,s,r,o,a){let l;if(e.side===Jt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bo);return c<t.near||c>t.far?null:{distance:c,point:Bo.clone(),object:n}}function zo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,No),n.getVertexPosition(l,Fo),n.getVertexPosition(c,Uo);let h=Cg(n,e,t,i,No,Fo,Uo,qu);if(h){let d=new L;ii.getBarycoord(qu,No,Fo,Uo,d),s&&(h.uv=ii.getInterpolatedAttribute(s,a,l,c,d,new ye)),r&&(h.uv1=ii.getInterpolatedAttribute(r,a,l,c,d,new ye)),o&&(h.normal=ii.getInterpolatedAttribute(o,a,l,c,d,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};ii.getNormal(No,Fo,Uo,u.normal),h.face=u,h.barycoord=d}return h}var bt=class extends ni{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ke,h=Ke,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=new Gs,Pg=new ye(.5,.5),ko=new L,ss=class{constructor(e=new $t,t=new $t,i=new $t,s=new $t,r=new $t,o=new $t){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],S=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,m-p,b-v).normalize(),s[1].setComponents(c+o,f+h,m+p,b+v).normalize(),s[2].setComponents(c+a,f+d,m+_,b+S).normalize(),s[3].setComponents(c-a,f-d,m-_,b-S).normalize(),i)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,f-u,m-g,b-y).normalize();else if(s[4].setComponents(c-l,f-u,m-g,b-y).normalize(),t===Ai)s[5].setComponents(c+l,f+u,m+g,b+y).normalize();else if(t===Pr)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);let t=Pg.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new Oe,oa=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ss),i[s].setFromProjectionMatrix(Yu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ss),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Fr=class extends ni{constructor(e=[],t=hs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Oi=class extends ni{constructor(e,t,i=At,s,r,o,a=Ke,l=Ke,c,h=dn,d=1){if(h!==dn&&h!==fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ur=class extends Oi{constructor(e,t=At,i=hs,s,r,o=Ke,a=Ke,l,c=dn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Or=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rs=class n extends si{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2));function p(_,g,m,v,S,y,b,w,x,M,P){let A=y/x,R=b/M,I=y/2,U=b/2,C=w/2,N=x+1,z=M+1,k=0,Q=0,W=new L;for(let J=0;J<z;J++){let ee=J*R-U;for(let xe=0;xe<N;xe++){let Ee=xe*A-I;W[_]=Ee*v,W[g]=ee*S,W[m]=C,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(xe/x),d.push(1-J/M),k+=1}}for(let J=0;J<M;J++)for(let ee=0;ee<x;ee++){let xe=u+ee+N*J,Ee=u+ee+N*(J+1),$=u+(ee+1)+N*(J+1),se=u+(ee+1)+N*J;l.push(xe,Ee,se),l.push(Ee,$,se),Q+=6}a.addGroup(f,Q,P),f+=Q,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var os=class n extends si{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*u-o;for(let S=0;S<c;S++){let y=S*d-r;p.push(y,-v,0),_.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let S=v+c*m,y=v+c*(m+1),b=v+1+c*(m+1),w=v+1+c*m;f.push(S,y,w),f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if($u(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if($u(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function oi(n){let e={};for(let t=0;t<n.length;t++){let i=fs(n[t]);for(let s in i)e[s]=i[s]}return e}function $u(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ig(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ah(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var kd={clone:fs,merge:oi},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},aa=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var la=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Vo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Pn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ha=class extends Pn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,a=2*t-i;break;case Ic:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:o=e,l=2*i-t;break;case Ic:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,g=_*p,m=-u*g+2*u*_-u*p,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*p+1,S=(-1-f)*g+(1.5+f)*_+.5*p,y=f*g-f*_;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+v*o[c+b]+S*o[l+b]+y*o[d+b];return r}},ua=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},da=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fa=class extends Pn{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-t)/(s-t),_=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*p;return r}let u=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],g=o[l+p],m=f*u+p*2,v=d[m],S=d[m+1],y=e*u+p*2,b=h[y],w=h[y+1],x=Fg(i,t,v,b,s);r[p]=Vd(x,_,S,w,g)}return r}};function Vd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ng(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Fg(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Vd(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Ng(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Vo(e.settings)&&(i.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break;case Rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Vo(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Vo(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){De("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&$m(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let _=t[d+p];if(_!==t[u+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ju(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=ta;var In=class extends vi{constructor(e,t,i){super(e,t,i)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=Ar;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};pa.prototype.ValueTypeName="color";var ma=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};ma.prototype.ValueTypeName="number";var ga=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Br=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Dn=class extends vi{constructor(e,t,i){super(e,t,i)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=Ar;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};va.prototype.ValueTypeName="vector";var xa=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hd=new xa,_a=class{constructor(e){this.manager=e!==void 0?e:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_a.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=new L,Go=new gi,Wi=new L,zr=class extends Ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Go,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ho,Go,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},An=new L,Ku=new ye,ju=new ye,Zt=class extends zr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(An.x,An.y).multiplyScalar(-e/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-e/An.z)}getViewSize(e,t){return this.getViewBounds(e,Ku,ju),t.subVectors(ju,Ku)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ln=class extends zr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var as=class extends si{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Is=-90,Ds=1,Ws=class extends Ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Is,Ds,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Is,Ds,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Is,Ds,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Is,Ds,e,t);a.layers=this.layers,this.add(a);let l=new Zt(Is,Ds,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Is,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ya=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lh="\\[\\]\\.:\\/",Ug=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",Og="[^"+lh.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",ch),zg=/(WCOD+)?/.source.replace("WCOD",Og),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),Hg=new RegExp("^"+Bg+zg+kg+Vg+"$"),Gg=["material","materials","bones","map"],Dc=class{constructor(e,t,i){let s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ug,"")}static parseTrackName(e){let t=Hg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;De("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Dc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zb=new Float32Array(1);var Xs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Fe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var Qu=new L,Wo=new L,Ls=new L,Ns=new L,Ac=new L,Wg=new L,Xg=new L,ci=class{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Qu.subVectors(e,this.start),Wo.subVectors(this.end,this.start);let i=Wo.dot(Wo);if(i===0)return 0;let r=Wo.dot(Qu)/i;return t&&(r=Fe(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Wg,i=Xg){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;Ls.subVectors(c,a),Ns.subVectors(h,l),Ac.subVectors(a,l);let d=Ls.dot(Ls),u=Ns.dot(Ns),f=Ns.dot(Ac);if(d<=s&&u<=s)return t.copy(a),i.copy(l),t.distanceToSquared(i);if(d<=s)r=0,o=f/u,o=Fe(o,0,1);else{let p=Ls.dot(Ac);if(u<=s)o=0,r=Fe(-p/d,0,1);else{let _=Ls.dot(Ns),g=d*u-_*_;g!==0?r=Fe((_*f-p*u)/g,0,1):r=0,o=(_*r+f)/u,o<0?(o=0,r=Fe(-p/d,0,1)):o>1&&(o=1,r=Fe((_-p)/d,0,1))}}return t.copy(a).addScaledVector(Ls,r),i.copy(l).addScaledVector(Ns,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var kr=class extends Ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function hh(n,e,t,i){let s=qg(i);switch(t){case Kc:return n*e;case Pi:return n*e/s.components*s.byteLength;case Un:return n*e/s.components*s.byteLength;case Zi:return n*e*2/s.components*s.byteLength;case On:return n*e*2/s.components*s.byteLength;case jc:return n*e*3/s.components*s.byteLength;case vt:return n*e*4/s.components*s.byteLength;case Ji:return n*e*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ca:return Math.max(n,16)*Math.max(e,8)/4;case Ea:case Ra:return Math.max(n,8)*Math.max(e,8)/2;case Pa:case Ia:case La:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Da:case $r:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ja:case Ka:case ja:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qa:case el:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zr:case tl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qg(n){switch(n){case Ct:case Zs:return{byteLength:1,components:1};case Yi:case Gr:case Pt:return{byteLength:2,components:1};case wa:case Ta:return{byteLength:2,components:4};case At:case $i:case mt:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function uf(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jg(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let _=d[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,$0=`uniform sampler2D dfgLUT;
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
}`,Z0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ov=`#if defined( USE_POINTS_UV )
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
#endif`,av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hv=`#if defined( USE_MORPHCOLORS )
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
#endif`,uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`#ifdef USE_MORPHTARGETS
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
#endif`,fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_v=`#ifdef USE_NORMALMAP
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
#endif`,yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fv=`float getShadowMask() {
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
}`,Uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kv=`uniform sampler2D t2D;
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform float backgroundBlurriness;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,yx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,bx=`#define TOON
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
}`,Mx=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Kg,alphahash_pars_fragment:jg,alphamap_fragment:Qg,alphamap_pars_fragment:e0,alphatest_fragment:t0,alphatest_pars_fragment:i0,aomap_fragment:n0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:u0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:v0,color_pars_vertex:x0,color_vertex:_0,common:y0,defaultnormal_vertex:S0,displacementmap_pars_vertex:b0,displacementmap_vertex:M0,emissivemap_fragment:w0,emissivemap_pars_fragment:T0,colorspace_fragment:E0,colorspace_pars_fragment:A0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:P0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:H0,envmap_vertex:D0,fog_vertex:L0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:U0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:k0,lights_pars_begin:V0,lights_toon_fragment:G0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:$0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:K0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:ev,logdepthbuf_pars_vertex:tv,logdepthbuf_vertex:iv,map_fragment:nv,map_pars_fragment:sv,map_particle_fragment:rv,map_particle_pars_fragment:ov,metalnessmap_fragment:av,metalnessmap_pars_fragment:lv,morphinstance_vertex:cv,morphcolor_vertex:hv,morphnormal_vertex:uv,morphtarget_pars_vertex:dv,morphtarget_vertex:fv,normal_fragment_begin:pv,normal_fragment_maps:mv,normal_pars_fragment:gv,normal_pars_vertex:vv,normal_vertex:xv,normalmap_pars_fragment:_v,clearcoat_normal_fragment_begin:yv,clearcoat_normal_fragment_maps:Sv,clearcoat_pars_fragment:bv,iridescence_pars_fragment:Mv,opaque_fragment:wv,packing:Tv,premultiplied_alpha_fragment:Ev,project_vertex:Av,dithering_fragment:Rv,dithering_pars_fragment:Cv,roughnessmap_fragment:Pv,roughnessmap_pars_fragment:Iv,shadowmap_pars_fragment:Dv,shadowmap_pars_vertex:Lv,shadowmap_vertex:Nv,shadowmask_pars_fragment:Fv,skinbase_vertex:Uv,skinning_pars_vertex:Ov,skinning_vertex:Bv,skinnormal_vertex:zv,specularmap_fragment:kv,specularmap_pars_fragment:Vv,tonemapping_fragment:Hv,tonemapping_pars_fragment:Gv,transmission_fragment:Wv,transmission_pars_fragment:Xv,uv_pars_fragment:qv,uv_pars_vertex:Yv,uv_vertex:$v,worldpos_vertex:Zv,background_vert:Jv,background_frag:Kv,backgroundCube_vert:jv,backgroundCube_frag:Qv,cube_vert:ex,cube_frag:tx,depth_vert:ix,depth_frag:nx,distance_vert:sx,distance_frag:rx,equirect_vert:ox,equirect_frag:ax,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:hx,meshbasic_frag:ux,meshlambert_vert:dx,meshlambert_frag:fx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:vx,meshphong_vert:xx,meshphong_frag:_x,meshphysical_vert:yx,meshphysical_frag:Sx,meshtoon_vert:bx,meshtoon_frag:Mx,points_vert:wx,points_frag:Tx,shadow_vert:Ex,shadow_frag:Ax,sprite_vert:Rx,sprite_frag:Cx},me={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},ji={basic:{uniforms:oi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:oi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:oi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:oi([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:oi([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:oi([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:oi([me.points,me.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:oi([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:oi([me.common,me.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:oi([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:oi([me.sprite,me.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:oi([me.common,me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:oi([me.lights,me.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ji.physical={uniforms:oi([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var il={r:0,b:0,g:0},Px=new Oe,df=new Le;df.set(-1,0,0,0,1,0,0,0,1);function Ix(n,e,t,i,s,r){let o=new Be(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let y=v.backgroundBlurriness>0;S=e.get(S,y)}return S}function p(v){let S=!1,y=f(v);y===null?g(o,a):y&&y.isColor&&(g(y,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,S){let y=f(S);y&&y.isCubeTexture?(c===void 0&&(c=new Bt(new rs(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:fs(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(df),c.material.toneMapped=Ye.getTransfer(y.colorSpace)!==ot,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Bt(new os(2,2),new Mt({name:"BackgroundMaterial",uniforms:fs(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(il,ah(n)),t.buffers.color.setClear(il.r,il.g,il.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:p,addToRenderList:_,dispose:m}}function Dx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(R,I,U,C,N){let z=!1,k=d(R,C,U,I);r!==k&&(r=k,c(r.object)),z=f(R,C,U,N),z&&p(R,C,U,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(R,I,U,C),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function d(R,I,U,C){let N=C.wireframe===!0,z=i[I.id];z===void 0&&(z={},i[I.id]=z);let k=R.isInstancedMesh===!0?R.id:0,Q=z[k];Q===void 0&&(Q={},z[k]=Q);let W=Q[U.id];W===void 0&&(W={},Q[U.id]=W);let J=W[N];return J===void 0&&(J=u(l()),W[N]=J),J}function u(R){let I=[],U=[],C=[];for(let N=0;N<t;N++)I[N]=0,U[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:C,object:R,attributes:{},index:null}}function f(R,I,U,C){let N=r.attributes,z=I.attributes,k=0,Q=U.getAttributes();for(let W in Q)if(Q[W].location>=0){let ee=N[W],xe=z[W];if(xe===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(xe=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(xe=R.instanceColor)),ee===void 0||ee.attribute!==xe||xe&&ee.data!==xe.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function p(R,I,U,C){let N={},z=I.attributes,k=0,Q=U.getAttributes();for(let W in Q)if(Q[W].location>=0){let ee=z[W];ee===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor));let xe={};xe.attribute=ee,ee&&ee.data&&(xe.data=ee.data),N[W]=xe,k++}r.attributes=N,r.attributesNum=k,r.index=C}function _(){let R=r.newAttributes;for(let I=0,U=R.length;I<U;I++)R[I]=0}function g(R){m(R,0)}function m(R,I){let U=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;U[R]=1,C[R]===0&&(n.enableVertexAttribArray(R),C[R]=1),N[R]!==I&&(n.vertexAttribDivisor(R,I),N[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let U=0,C=I.length;U<C;U++)I[U]!==R[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function S(R,I,U,C,N,z,k){k===!0?n.vertexAttribIPointer(R,I,U,N,z):n.vertexAttribPointer(R,I,U,C,N,z)}function y(R,I,U,C){_();let N=C.attributes,z=U.getAttributes(),k=I.defaultAttributeValues;for(let Q in z){let W=z[Q];if(W.location>=0){let J=N[Q];if(J===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){let ee=J.normalized,xe=J.itemSize,Ee=e.get(J);if(Ee===void 0)continue;let $=Ee.buffer,se=Ee.type,ve=Ee.bytesPerElement,we=se===n.INT||se===n.UNSIGNED_INT||J.gpuType===$i;if(J.isInterleavedBufferAttribute){let de=J.data,Ie=de.isInterleavedBuffer===!0?de.stride:de.itemSize,xt=J.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ae=0;Ae<W.locationSize;Ae++)m(W.location+Ae,de.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ae=0;Ae<W.locationSize;Ae++)g(W.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ae=0;Ae<W.locationSize;Ae++)S(W.location+Ae,xe/W.locationSize,se,ee,Ie*ve,(xt+xe/W.locationSize*Ae)*ve,we)}else{if(J.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)m(W.location+de,J.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let de=0;de<W.locationSize;de++)g(W.location+de);n.bindBuffer(n.ARRAY_BUFFER,$);for(let de=0;de<W.locationSize;de++)S(W.location+de,xe/W.locationSize,se,ee,xe*ve,xe/W.locationSize*de*ve,we)}}else if(k!==void 0){let ee=k[Q];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(W.location,ee);break;case 3:n.vertexAttrib3fv(W.location,ee);break;case 4:n.vertexAttrib4fv(W.location,ee);break;default:n.vertexAttrib1fv(W.location,ee)}}}}v()}function b(){P();for(let R in i){let I=i[R];for(let U in I){let C=I[U];for(let N in C){let z=C[N];for(let k in z)h(z[k].object),delete z[k];delete C[N]}}delete i[R]}}function w(R){if(i[R.id]===void 0)return;let I=i[R.id];for(let U in I){let C=I[U];for(let N in C){let z=C[N];for(let k in z)h(z[k].object),delete z[k];delete C[N]}}delete i[R.id]}function x(R){for(let I in i){let U=i[I];for(let C in U){let N=U[C];if(N[R.id]===void 0)continue;let z=N[R.id];for(let k in z)h(z[k].object),delete z[k];delete N[R.id]}}}function M(R){for(let I in i){let U=i[I],C=R.isInstancedMesh===!0?R.id:0,N=U[C];if(N!==void 0){for(let z in N){let k=N[z];for(let Q in k)h(k[Q].object),delete k[Q];delete N[z]}delete U[C],Object.keys(U).length===0&&delete i[I]}}}function P(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Lx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Nx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==vt&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Pt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ct&&x!==mt&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:w}}function Fx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new $t,a=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,S=v*4,y=m.clippingState||null;l.value=y,y=h(p,u,S,f);for(let b=0;b!==S;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=f;S!==_;++S,y+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var jr=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:ls});r.uniforms.tEquirect.value=t;let o=new Bt(s,r),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=St),new Ws(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Gd=256,Ux=3,Ox=20,ff=256,pf=16,Bx=3,zx=new L,kx=new Be,sl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new Bt(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=zx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(kx));let g=new Ws(i,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gd,rh(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===$s?this._setSize(e.image.length===0?Gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Wd(e,!1,!1),i=Math.log2(e)-Ux;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===hs||e.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vx(),this._integrationMaterial=Hx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Bx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ff*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Wd(n,e,t){return new jr(n,{minFilter:Ci,generateMipmaps:e,type:Pt,colorSpace:Rr,depthBuffer:t})}function Qr(n,e,t){return new Mt({name:n,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:Jt,blending:ls,depthTest:!1,depthWrite:!1})}function Vx(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ff}u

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
	`)}function Hx(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pf}},`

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
	`)}function Gx(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function Xd(){return Qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qd(){return Qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Sa||f===ba)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new jr(p.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Sa||f===ba,_=f===hs||f===$s;if(p||_){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new sl(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new sl(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Sa?u.mapping=hs:f===ba&&(u.mapping=$s),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Xx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wr("WebGLRenderer: "+i+" extension not supported."),s}}}function qx(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function d(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.array.length:g.array.length/3-1,S=g.count>=65535?Nr:Lr,y=new S(Math.ceil(v/3)*6,1),b=y.array;if(_!==null){let x=_.array;m=_.version;for(let M=0,P=0;M<v;M+=3){let A=x[M+0],R=x[M+1],I=x[M+2];b[P++]=A,b[P++]=R,b[P++]=R,b[P++]=I,b[P++]=I,b[P++]=A}}else{m=g.version;for(let x=0,M=0;x<v;x+=3){let P=x+0,A=x+1,R=x+2;b[M++]=P,b[M++]=A,b[M++]=A,b[M++]=R,b[M++]=R,b[M++]=P}}y.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function u(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Yx(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $x(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:De("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zx(n,e,t){let i=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*b*4*d),x=new ts(w,y,b,d);x.type=mt,x.needsUpdate=!0;let M=S*4;for(let A=0;A<d;A++){let R=g[A],I=m[A],U=v[A],C=y*b*4*A;for(let N=0;N<R.count;N++){let z=N*M;f===!0&&(s.fromBufferAttribute(R,N),w[C+z+0]=s.x,w[C+z+1]=s.y,w[C+z+2]=s.z,w[C+z+3]=0),p===!0&&(s.fromBufferAttribute(I,N),w[C+z+4]=s.x,w[C+z+5]=s.y,w[C+z+6]=s.z,w[C+z+7]=0),_===!0&&(s.fromBufferAttribute(U,N),w[C+z+8]=s.x,w[C+z+9]=s.y,w[C+z+10]=s.z,w[C+z+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ye(y,b)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Jx(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Kx={[Vc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function jx(n,e,t,i,s,r){let o=new Et(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new si;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let d=new aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Bt(h,d),f=new Ln(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,S=[],y=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(b,w)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let w=o.width,x=o.height;S.length>0&&a===null&&(a=new Et(w,x,{type:Pt,depthBuffer:!1,stencilBuffer:!1}),l=new Et(w,x,{type:Pt,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Oi(w,x),r===!0&&(c.format=fn,c.type=us)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<S.length;P++){let A=S[P];A.setSize&&A.setSize(w,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,w){if(g||b.toneMapping===qi&&S.length===0)return!1;if(v=w,w!==null){let x=w.width,M=w.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=qi,!0},this.hasRenderPass=function(){return y},this.end=function(b,w){b.toneMapping=m,g=!0;let x=o,M=a;for(let P=0;P<S.length;P++){let A=S[P];A.enabled!==!1&&(A.render(b,M,x,w),A.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},Ye.getTransfer(p)===ot&&(d.defines.SRGB_TRANSFER="");let P=Kx[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var mf=new ni,gf=new Oi(1,1),vf=new Ur(1),xf=new ts,_f=new sa,yf=new Fr,Yd=[],$d=[],Zd=new Float32Array(16),Jd=new Float32Array(9),Kd=new Float32Array(4);function Qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yd[s];if(r===void 0&&(r=new Float32Array(s),Yd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function al(n,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function n_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Kd.set(i),n.uniformMatrix2fv(this.addr,!1,Kd),kt(t,i)}}function s_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Jd.set(i),n.uniformMatrix3fv(this.addr,!1,Jd),kt(t,i)}}function r_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Zd.set(i),n.uniformMatrix4fv(this.addr,!1,Zd),kt(t,i)}}function o_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function h_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function ll(n){return n.version===0&&(n.compareFunction=ih,n.needsUpdate=!0),n}function p_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ll(gf):r=mf,t.setTexture2D(e||r,s)}function m_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_f,s)}function g_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ll(vf):r=yf,t.setTextureCube(e||r,s)}function v_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||xf,s)}function x_(n){switch(n){case 5126:return Qx;case 35664:return e_;case 35665:return t_;case 35666:return i_;case 35674:return n_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return v_}}function __(n,e){n.uniform1fv(this.addr,e)}function y_(n,e){let t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function S_(n,e){let t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function b_(n,e){let t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function M_(n,e){let t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w_(n,e){let t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T_(n,e){let t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function E_(n,e){n.uniform1iv(this.addr,e)}function A_(n,e){n.uniform2iv(this.addr,e)}function R_(n,e){n.uniform3iv(this.addr,e)}function C_(n,e){n.uniform4iv(this.addr,e)}function P_(n,e){n.uniform1uiv(this.addr,e)}function I_(n,e){n.uniform2uiv(this.addr,e)}function D_(n,e){n.uniform3uiv(this.addr,e)}function L_(n,e){n.uniform4uiv(this.addr,e)}function N_(n,e,t){let i=this.cache,s=e.length,r=al(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ll(gf):o=mf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function F_(n,e,t){let i=this.cache,s=e.length,r=al(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_f,r[o])}function U_(n,e,t){let i=this.cache,s=e.length,r=al(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ll(vf):o=yf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function O_(n,e,t){let i=this.cache,s=e.length,r=al(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xf,r[o])}function B_(n){switch(n){case 5126:return __;case 35664:return y_;case 35665:return S_;case 35666:return b_;case 35674:return M_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return I_;case 36295:return D_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return O_}}var fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x_(t.type)}},ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}},mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},uh=/(\w+)(\])?(\[|\.)?/g;function jd(n,e){n.seq.push(e),n.map[e.id]=e}function z_(n,e,t){let i=n.name,s=i.length;for(uh.lastIndex=0;;){let r=uh.exec(i),o=uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jd(t,c===void 0?new fh(a,n,e):new ph(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new mh(a),jd(t,d)),t=d}}}var js=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);z_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Qd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var k_=37297,V_=0;function H_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ef=new Le;function G_(n){Ye._getMatrix(ef,Ye.workingColorSpace,n);let e=`mat3( ${ef.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(n)){case Cr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+H_(n.getShaderSource(e),a)}else return r}function W_(n,e){let t=G_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X_={[Vc]:"Linear",[Hc]:"Reinhard",[Gc]:"Cineon",[Wc]:"ACESFilmic",[qc]:"AgX",[Yc]:"Neutral",[Xc]:"Custom"};function q_(n,e){let t=X_[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new L;function Y_(){Ye.getLuminanceCoefficients(nl);let n=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Z_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Kr(n){return n!==""}function nf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(n){return n.replace(K_,j_)}function j_(n,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gh(t)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(n){return n.replace(Q_,ey)}function ey(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function of(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var ty={[Vr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function iy(n){return ty[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ny={[$s]:"ENVMAP_MODE_REFRACTION"};function sy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ry={[kc]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function oy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ry[n.combine]||"ENVMAP_BLENDING_NONE"}function ay(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=iy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sy(t),d=oy(t),u=$_(t),f=Z_(r),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),g.length>0&&(g+=`
`)):(_=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),g=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==qi?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,W_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),o=gh(o),o=nf(o,t),o=sf(o,t),a=gh(a),a=nf(a,t),a=sf(a,t),o=rf(o),a=rf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===ds?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ds?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+o,S=m+g+a,y=Qd(s,s.VERTEX_SHADER,v),b=Qd(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(b)||"",C=R.trim(),N=I.trim(),z=U.trim(),k=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,b);else{let W=tf(s,y,"vertex"),J=tf(s,b,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+W+`
`+J)}else C!==""?Pe("WebGLProgram: Program Info Log:",C):(N===""||z==="")&&(Q=!1);Q&&(A.diagnostics={runnable:k,programLog:C,vertexShader:{log:N,prefix:_},fragmentShader:{log:z,prefix:g}})}s.deleteShader(y),s.deleteShader(b),x=new js(s,p),M=J_(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,k_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var ly=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xh(e),t.set(e,i)),i}},xh=class{constructor(e){this.id=ly++,this.code=e,this.usedTimes=0}};function cy(n){return n===Zi||n===$r||n===Zr}function hy(n,e,t,i,s,r){let o=new Dr,a=new vh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,P,A,R,I){let U=A.fog,C=R.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||N,z),Q=u[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Pe("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let J=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ee=J!==void 0?J.length:0,xe=0;C.morphAttributes.position!==void 0&&(xe=1),C.morphAttributes.normal!==void 0&&(xe=2),C.morphAttributes.color!==void 0&&(xe=3);let Ee,$,se,ve;if(Q){let pe=ji[Q];Ee=pe.vertexShader,$=pe.fragmentShader}else{Ee=x.vertexShader,$=x.fragmentShader;let pe=a.getVertexShaderStage(x),lt=a.getFragmentShaderStage(x);a.update(x,pe,lt),se=pe.id,ve=lt.id}let we=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Ie=R.isInstancedMesh===!0,xt=R.isBatchedMesh===!0,Ae=!!x.map,Ge=!!x.matcap,rt=!!k,We=rt&&k.isPMREMTexture===!0,qt=!!x.aoMap,Ft=!!x.lightMap,di=!!x.bumpMap&&x.wireframe===!1,wt=!!x.normalMap,Gi=!!x.displacementMap,Ht=!!x.emissiveMap,bi=!!x.metalnessMap,Mi=!!x.roughnessMap,wi=x.anisotropy>0,B=x.clearcoat>0,Ti=x.diffuseRoughness>0,_t=x.dispersion>0,yt=x.retroreflectivity>0,fe=x.iridescence>0,Ut=x.sheen>0,Ce=x.transmission>0,Ne=wi&&!!x.anisotropyMap,D=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,te=Ti&&!!x.diffuseRoughnessMap,j=fe&&!!x.iridescenceMap,re=fe&&!!x.iridescenceThicknessMap,he=Ut&&!!x.sheenColorMap,Y=Ut&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ae=!!x.specularColorMap,F=!!x.specularIntensityMap,K=Ce&&!!x.transmissionMap,q=Ce&&!!x.thicknessMap,le=!!x.gradientMap,ne=!!x.alphaMap,oe=x.alphaTest>0,Te=!!x.alphaHash,ke=!!x.extensions,ie=qi;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Re=We?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ze={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Ee,fragmentShader:$,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:xt,batchingColor:xt&&R._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&R.instanceColor!==null,instancingMorph:Ie&&R.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:Ge,envMap:rt,envMapMode:rt&&k.mapping,envMapPMREM:We,envMapMaxLod:We?Re.length-1:null,envMapSize:We?Re[0].width:null,aoMap:qt,lightMap:Ft,bumpMap:di,normalMap:wt,displacementMap:Gi,emissiveMap:Ht,normalMapObjectSpace:wt&&x.normalMapType===Td,normalMapTangentSpace:wt&&x.normalMapType===Qc,packedNormalMap:wt&&x.normalMapType===Qc&&cy(x.normalMap.format),metalnessMap:bi,roughnessMap:Mi,anisotropy:wi,anisotropyMap:Ne,clearcoat:B,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Ti,diffuseRoughnessMap:te,dispersion:_t,retroreflection:yt,iridescence:fe,iridescenceMap:j,iridescenceThicknessMap:re,sheen:Ut,sheenColorMap:he,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:ae,specularIntensityMap:F,transmission:Ce,transmissionMap:K,thicknessMap:q,gradientMap:le,opaque:x.transparent===!1&&x.blending===Ys&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:oe,alphaHash:Te,combine:x.combine,mapUv:Ae&&f(x.map.channel),aoMapUv:qt&&f(x.aoMap.channel),lightMapUv:Ft&&f(x.lightMap.channel),bumpMapUv:di&&f(x.bumpMap.channel),normalMapUv:wt&&f(x.normalMap.channel),displacementMapUv:Gi&&f(x.displacementMap.channel),emissiveMapUv:Ht&&f(x.emissiveMap.channel),metalnessMapUv:bi&&f(x.metalnessMap.channel),roughnessMapUv:Mi&&f(x.roughnessMap.channel),anisotropyMapUv:Ne&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:ae&&f(x.specularColorMap.channel),specularIntensityMapUv:F&&f(x.specularIntensityMap.channel),transmissionMapUv:K&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:ne&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(wt||wi),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(Ae||ne),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&Ye.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:Ht&&x.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ri,flipSided:x.side===Jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&x.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=u[x.type],P;if(M){let A=ji[M];P=kd.clone(A.uniforms)}else P=x.uniforms;return P}function S(x,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new ay(n,M,x,s),c.push(P),h.set(M,P)),P}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function uy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function dy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function af(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,_,g,m){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},n[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=o(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=m),e++,v}function l(u,f,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let S=a(u,f,p,_,g,m);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(u,f,p,_,g,m){let v=a(u,f,p,_,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||dy),i.length>1&&i.sort(f||af),s.length>1&&s.sort(f||af)}function d(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function fy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new lf,n.set(i,[o])):s>=r.length?(o=new lf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function py(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Be};break;case"SpotLight":t={position:new L,direction:new L,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function my(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var gy=0;function vy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xy(n){let e=new py,t=my(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new Oe,o=new Oe;function a(c){let h=0,d=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,v=0,S=0,y=0,b=0,w=0,x=0,M=0,P=0,A=0;c.sort(vy);for(let I=0,U=c.length;I<U;I++){let C=c[I],N=C.color,z=C.intensity,k=C.distance,Q=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Zi?Q=C.shadow.map.texture:Q=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*z,d+=N.g*z,u+=N.b*z;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],z);A++}else if(C.isSunLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,ee=t.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[p]=ee,i.sunShadowMap[p]=Q;let xe=J.getViewportCount();for(let Ee=0;Ee<xe;Ee++)i.sunShadowMatrix[_+Ee]=J.getMatrix(Ee),i.sunShadowCascade[_+Ee]=J._cascadeData[Ee];_+=xe,p++}i.sun[f]=W,f++}else if(C.isDirectionalLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,ee=t.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.directionalShadow[g]=ee,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=C.shadow.matrix,b++}i.directional[g]=W,g++}else if(C.isSpotLight){let W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(N).multiplyScalar(z),W.distance=k,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[v]=W;let J=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,J.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[v]=J.matrix,C.castShadow){let ee=t.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=Q,x++}v++}else if(C.isRectAreaLight){let W=e.get(C);W.color.copy(N).multiplyScalar(z),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[S]=W,S++}else if(C.isPointLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let J=C.shadow,ee=t.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=W,m++}else if(C.isHemisphereLight){let W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(z),W.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[y]=W,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==b||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=b,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=A,i.version=gy++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function cf(n){let e=new xy(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _y(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cf(n),e.set(s,[a])):r>=o.length?(a=new cf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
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
}`,by=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],My=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],hf=new Oe,Jr=new L,dh=new L;function wy(n,e,t){let i=new ss,s=new ye,r=new ye,o=new ct,a=new la,l=new ca,c={},h=t.maxTextureSize,d={[Bi]:Jt,[Jt]:Bi,[ri]:ri},u=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:yy,fragmentShader:Sy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new si;p.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Bt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let m=this.type;this.render=function(w,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===id&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ls),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=w.length;C<N;C++){let z=w[C],k=z.shadow;if(k===void 0){Pe("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Q=k.getFrameExtents();s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===qs){if(z.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Et(s.x,s.y,{format:Zi,type:Pt,minFilter:St,magFilter:St,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Oi(s.x,s.y,mt),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=dn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ke,k.map.depthTexture.magFilter=Ke}else z.isPointLight?(k.map=new jr(s.x),k.map.depthTexture=new Ur(s.x,At)):(k.map=new Et(s.x,s.y),k.map.depthTexture=new Oi(s.x,s.y,At)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=dn,this.type===Vr?(k.map.depthTexture.compareFunction=W?th:eh,k.map.depthTexture.minFilter=St,k.map.depthTexture.magFilter=St):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ke,k.map.depthTexture.magFilter=Ke);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,M);let ee=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let xe=0;xe<J;xe++){let Ee=k.getCamera(xe);if(z.isPointLight){let $=k.camera,se=k.matrix,ve=z.distance||$.far;ve!==$.far&&($.far=ve,$.updateProjectionMatrix()),Jr.setFromMatrixPosition(z.matrixWorld),$.position.copy(Jr),dh.copy($.position),dh.add(by[xe]),$.up.copy(My[xe]),$.lookAt(dh),$.updateMatrixWorld(),se.makeTranslation(-Jr.x,-Jr.y,-Jr.z),hf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(hf,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,xe),n.clear();else{xe===0&&(n.setRenderTarget(k.map),n.clear());let $=k.getViewport(xe);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(o)}i=k.getFrustum(xe),y(x,M,Ee,z,ee,this.type)}k.isPointLightShadow!==!0&&this.type===qs&&v(k,M),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(P,A,R)};function v(w,x){let M=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Et(s.x,s.y,{format:Zi,type:Pt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,M,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,M,f,_,null)}function S(w,x,M,P){let A=null,R=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)A=R;else if(A=M.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=A.uuid,U=x.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let N=C[U];N===void 0&&(N=A.clone(),C[U]=N,x.addEventListener("dispose",b)),A=N}if(A.visible=x.visible,A.wireframe=x.wireframe,P===qs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=n.properties.get(A);I.light=M}return A}function y(w,x,M,P,A,R){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===qs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let C=e.update(w),N=w.material;if(Array.isArray(N)){let z=C.groups;for(let k=0,Q=z.length;k<Q;k++){let W=z[k],J=N[W.materialIndex];if(J&&J.visible){let ee=S(w,J,P,R);w.onBeforeShadow(n,w,x,M,C,ee,W),n.renderBufferDirect(M,null,C,ee,w,W),w.onAfterShadow(n,w,x,M,C,ee,W)}}}else if(N.visible){let z=S(w,N,P,R);w.onBeforeShadow(n,w,x,M,C,z,null),n.renderBufferDirect(M,null,C,z,w,null),w.onAfterShadow(n,w,x,M,C,z,null)}}let U=w.children;for(let C=0,N=U.length;C<N;C++)y(U[C],x,M,P,A,R)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let P=c[M],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Ty(n,e){function t(){let F=!1,K=new ct,q=null,le=new ct(0,0,0,0);return{setMask:function(ne){q!==ne&&!F&&(n.colorMask(ne,ne,ne,ne),q=ne)},setLocked:function(ne){F=ne},setClear:function(ne,oe,Te,ke,ie){ie===!0&&(ne*=ke,oe*=ke,Te*=ke),K.set(ne,oe,Te,ke),le.equals(K)===!1&&(n.clearColor(ne,oe,Te,ke),le.copy(K))},reset:function(){F=!1,q=null,le.set(-1,0,0,0)}}}function i(){let F=!1,K=!1,q=null,le=null,ne=null;return{setReversed:function(oe){if(K!==oe){let Te=e.get("EXT_clip_control");oe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),K=oe;let ke=ne;ne=null,this.setClear(ke)}},getReversed:function(){return K},setTest:function(oe){oe?de(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(oe){q!==oe&&!F&&(n.depthMask(oe),q=oe)},setFunc:function(oe){if(K&&(oe=Ud[oe]),le!==oe){switch(oe){case Yo:n.depthFunc(n.NEVER);break;case $o:n.depthFunc(n.ALWAYS);break;case Zo:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case Jo:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=oe}},setLocked:function(oe){F=oe},setClear:function(oe){ne!==oe&&(ne=oe,K&&(oe=1-oe),n.clearDepth(oe))},reset:function(){F=!1,q=null,le=null,ne=null,K=!1}}}function s(){let F=!1,K=null,q=null,le=null,ne=null,oe=null,Te=null,ke=null,ie=null;return{setTest:function(Re){F||(Re?de(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(Re){K!==Re&&!F&&(n.stencilMask(Re),K=Re)},setFunc:function(Re,ze,pe){(q!==Re||le!==ze||ne!==pe)&&(n.stencilFunc(Re,ze,pe),q=Re,le=ze,ne=pe)},setOp:function(Re,ze,pe){(oe!==Re||Te!==ze||ke!==pe)&&(n.stencilOp(Re,ze,pe),oe=Re,Te=ze,ke=pe)},setLocked:function(Re){F=Re},setClear:function(Re){ie!==Re&&(n.clearStencil(Re),ie=Re)},reset:function(){F=!1,K=null,q=null,le=null,ne=null,oe=null,Te=null,ke=null,ie=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,S=null,y=null,b=null,w=null,x=null,M=new Be(0,0,0),P=0,A=!1,R=null,I=null,U=null,C=null,N=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=Q>=2);let J=null,ee={},xe=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),$=new ct().fromArray(xe),se=new ct().fromArray(Ee);function ve(F,K,q,le){let ne=new Uint8Array(4),oe=n.createTexture();n.bindTexture(F,oe),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<q;Te++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(K+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return oe}let we={};we[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(n.DEPTH_TEST),o.setFunc(Us),di(!1),wt(Nc),de(n.CULL_FACE),qt(ls);function de(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Ie(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function xt(F,K){return u[F]!==K?(n.bindFramebuffer(F,K),u[F]=K,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=K),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Ae(F,K){let q=p,le=!1;if(F){q=f.get(K),q===void 0&&(q=[],f.set(K,q));let ne=F.textures;if(q.length!==ne.length||q[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Te=ne.length;oe<Te;oe++)q[oe]=n.COLOR_ATTACHMENT0+oe;q.length=ne.length,le=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,le=!0);le&&n.drawBuffers(q)}function Ge(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let rt={[cs]:n.FUNC_ADD,[sd]:n.FUNC_SUBTRACT,[rd]:n.FUNC_REVERSE_SUBTRACT};rt[od]=n.MIN,rt[ad]=n.MAX;let We={[ld]:n.ZERO,[cd]:n.ONE,[hd]:n.SRC_COLOR,[Bc]:n.SRC_ALPHA,[gd]:n.SRC_ALPHA_SATURATE,[pd]:n.DST_COLOR,[dd]:n.DST_ALPHA,[ud]:n.ONE_MINUS_SRC_COLOR,[zc]:n.ONE_MINUS_SRC_ALPHA,[md]:n.ONE_MINUS_DST_COLOR,[fd]:n.ONE_MINUS_DST_ALPHA,[vd]:n.CONSTANT_COLOR,[xd]:n.ONE_MINUS_CONSTANT_COLOR,[_d]:n.CONSTANT_ALPHA,[yd]:n.ONE_MINUS_CONSTANT_ALPHA};function qt(F,K,q,le,ne,oe,Te,ke,ie,Re){if(F===ls){g===!0&&(Ie(n.BLEND),g=!1);return}if(g===!1&&(de(n.BLEND),g=!0),F!==nd){if(F!==m||Re!==A){if((v!==cs||b!==cs)&&(n.blendEquation(n.FUNC_ADD),v=cs,b=cs),Re)switch(F){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fc:n.blendFunc(n.ONE,n.ONE);break;case Uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:De("WebGLState: Invalid blending: ",F);break}else switch(F){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uc:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",F);break}S=null,y=null,w=null,x=null,M.set(0,0,0),P=0,m=F,A=Re}return}ne=ne||K,oe=oe||q,Te=Te||le,(K!==v||ne!==b)&&(n.blendEquationSeparate(rt[K],rt[ne]),v=K,b=ne),(q!==S||le!==y||oe!==w||Te!==x)&&(n.blendFuncSeparate(We[q],We[le],We[oe],We[Te]),S=q,y=le,w=oe,x=Te),(ke.equals(M)===!1||ie!==P)&&(n.blendColor(ke.r,ke.g,ke.b,ie),M.copy(ke),P=ie),m=F,A=!1}function Ft(F,K){F.side===ri?Ie(n.CULL_FACE):de(n.CULL_FACE);let q=F.side===Jt;K&&(q=!q),di(q),F.blending===Ys&&F.transparent===!1?qt(ls):qt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let le=F.stencilWrite;a.setTest(le),le&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function di(F){R!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),R=F)}function wt(F){F!==ed?(de(n.CULL_FACE),F!==I&&(F===Nc?n.cullFace(n.BACK):F===td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),I=F}function Gi(F){F!==U&&(k&&n.lineWidth(F),U=F)}function Ht(F,K,q){F?(de(n.POLYGON_OFFSET_FILL),(C!==K||N!==q)&&(C=K,N=q,o.getReversed()&&(K=-K,q=-q),n.polygonOffset(K,q))):Ie(n.POLYGON_OFFSET_FILL)}function bi(F){F?de(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function Mi(F){F===void 0&&(F=n.TEXTURE0+z-1),J!==F&&(n.activeTexture(F),J=F)}function wi(F,K,q){q===void 0&&(J===null?q=n.TEXTURE0+z-1:q=J);let le=ee[q];le===void 0&&(le={type:void 0,texture:void 0},ee[q]=le),(le.type!==F||le.texture!==K)&&(J!==q&&(n.activeTexture(q),J=q),n.bindTexture(F,K||we[F]),le.type=F,le.texture=K)}function B(){let F=ee[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ti(){try{n.compressedTexImage2D(...arguments)}catch(F){De("WebGLState:",F)}}function _t(){try{n.compressedTexImage3D(...arguments)}catch(F){De("WebGLState:",F)}}function yt(){try{n.texSubImage2D(...arguments)}catch(F){De("WebGLState:",F)}}function fe(){try{n.texSubImage3D(...arguments)}catch(F){De("WebGLState:",F)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(F){De("WebGLState:",F)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(F){De("WebGLState:",F)}}function Ne(){try{n.texStorage2D(...arguments)}catch(F){De("WebGLState:",F)}}function D(){try{n.texStorage3D(...arguments)}catch(F){De("WebGLState:",F)}}function T(){try{n.texImage2D(...arguments)}catch(F){De("WebGLState:",F)}}function H(){try{n.texImage3D(...arguments)}catch(F){De("WebGLState:",F)}}function te(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function j(F,K){d[F]!==K&&(n.pixelStorei(F,K),d[F]=K)}function re(F){$.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function he(F){se.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),se.copy(F))}function Y(F,K){let q=c.get(K);q===void 0&&(q=new WeakMap,c.set(K,q));let le=q.get(F);le===void 0&&(le=n.getUniformBlockIndex(K,F.name),n.uniformBlockBinding(K,le,le),q.set(F,le))}function Z(F,K,q){let ne=c.get(K).get(F);l[ne]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ne,q),l[ne]=q)}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,ee={},u={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,S=null,y=null,b=null,w=null,x=null,M=new Be(0,0,0),P=0,A=!1,R=null,I=null,U=null,C=null,N=null,$.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ie,bindFramebuffer:xt,drawBuffers:Ae,useProgram:Ge,setBlending:qt,setMaterial:Ft,setFlipSided:di,setCullFace:wt,setLineWidth:Gi,setPolygonOffset:Ht,setScissorTest:bi,activeTexture:Mi,bindTexture:wi,unbindTexture:B,compressedTexImage2D:Ti,compressedTexImage3D:_t,texImage2D:T,texImage3D:H,pixelStorei:j,getParameter:te,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Ne,texStorage3D:D,texSubImage2D:yt,texSubImage3D:fe,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ce,scissor:re,viewport:he,reset:ae}}function Ey(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return g?new OffscreenCanvas(D,T):Ir("canvas")}function v(D,T,H){let te=1,j=Ne(D);if((j.width>H||j.height>H)&&(te=H/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let re=Math.floor(te*j.width),he=Math.floor(te*j.height);u===void 0&&(u=m(re,he));let Y=T?m(re,he):u;return Y.width=re,Y.height=he,Y.getContext("2d").drawImage(D,0,0,re,he),Pe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+re+"x"+he+")."),Y}else return"data"in D&&Pe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),D;return D}function S(D){return D.generateMipmaps}function y(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(D,T,H,te,j,re=!1){if(D!==null){if(n[D]!==void 0)return n[D];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let he;te&&(he=e.get("EXT_texture_norm16"),he||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===n.RED&&(H===n.FLOAT&&(Y=n.R32F),H===n.HALF_FLOAT&&(Y=n.R16F),H===n.UNSIGNED_BYTE&&(Y=n.R8),H===n.UNSIGNED_SHORT&&he&&(Y=he.R16_EXT),H===n.SHORT&&he&&(Y=he.R16_SNORM_EXT)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.R8UI),H===n.UNSIGNED_SHORT&&(Y=n.R16UI),H===n.UNSIGNED_INT&&(Y=n.R32UI),H===n.BYTE&&(Y=n.R8I),H===n.SHORT&&(Y=n.R16I),H===n.INT&&(Y=n.R32I)),T===n.RG&&(H===n.FLOAT&&(Y=n.RG32F),H===n.HALF_FLOAT&&(Y=n.RG16F),H===n.UNSIGNED_BYTE&&(Y=n.RG8),H===n.UNSIGNED_SHORT&&he&&(Y=he.RG16_EXT),H===n.SHORT&&he&&(Y=he.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RG8UI),H===n.UNSIGNED_SHORT&&(Y=n.RG16UI),H===n.UNSIGNED_INT&&(Y=n.RG32UI),H===n.BYTE&&(Y=n.RG8I),H===n.SHORT&&(Y=n.RG16I),H===n.INT&&(Y=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),H===n.UNSIGNED_INT&&(Y=n.RGB32UI),H===n.BYTE&&(Y=n.RGB8I),H===n.SHORT&&(Y=n.RGB16I),H===n.INT&&(Y=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),H===n.UNSIGNED_INT&&(Y=n.RGBA32UI),H===n.BYTE&&(Y=n.RGBA8I),H===n.SHORT&&(Y=n.RGBA16I),H===n.INT&&(Y=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_SHORT&&he&&(Y=he.RGB16_EXT),H===n.SHORT&&he&&(Y=he.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),T===n.RGBA){let Z=re?Cr:Ye.getTransfer(j);H===n.FLOAT&&(Y=n.RGBA32F),H===n.HALF_FLOAT&&(Y=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Y=Z===ot?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&he&&(Y=he.RGBA16_EXT),H===n.SHORT&&he&&(Y=he.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(D,T){let H;return D?T===null||T===At||T===us?H=n.DEPTH24_STENCIL8:T===mt?H=n.DEPTH32F_STENCIL8:T===Yi&&(H=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===At||T===us?H=n.DEPTH_COMPONENT24:T===mt?H=n.DEPTH_COMPONENT32F:T===Yi&&(H=n.DEPTH_COMPONENT16),H}function M(D,T){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ke&&D.minFilter!==St?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function P(D){let T=new WeakRef(D);i.get(D).__ref=T,p.add(T),_.register(D,T,T)}function A(D){let T=i.get(D).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function R(D){U(D.target)}function I(D){C(D.target)}function U(D){D.removeEventListener("dispose",R),A(D),z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function C(D){D.removeEventListener("dispose",I),A(D),Q(D)}function N(){for(let D of p){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):U(T))}p.clear(),d.clear()}function z(D){let T=i.get(D);if(T.__webglInit===void 0)return;let H=D.source,te=f.get(H);if(te){let j=te[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(D),Object.keys(te).length===0&&f.delete(H)}i.remove(D)}function k(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let H=D.source,te=f.get(H);delete te[T.__cacheKey],o.memory.textures--}function Q(D){let T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=D.depthTexture;if(H&&H.renderTarget===D&&U(H),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let re=0;re<T.__webglFramebuffer[j].length;re++)n.deleteFramebuffer(T.__webglFramebuffer[j][re]);else n.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)n.deleteFramebuffer(T.__webglFramebuffer[j]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let te=D.textures;for(let j=0,re=te.length;j<re;j++){let he=i.get(te[j]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),o.memory.textures--),i.remove(te[j])}i.remove(D)}let W=0;function J(){W=0}function ee(){return W}function xe(D){W=D}function Ee(){let D=W;return D>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function $(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function se(D,T){let H=i.get(D);if(D.isVideoTexture&&Ut(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let te=D.image;if(te===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(H,D,T);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function ve(D,T){let H=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){Ft(H,D,T);return}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function we(D,T){let H=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){Ft(H,D,T);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function de(D,T){let H=i.get(D);if(D.version>0&&H.__version!==D.version){di(H,D,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let Ie={[Os]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[ea]:n.MIRRORED_REPEAT},xt={[Ke]:n.NEAREST,[Md]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[Ma]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},Ae={[Ad]:n.NEVER,[ih]:n.ALWAYS,[Rd]:n.LESS,[eh]:n.LEQUAL,[Cd]:n.EQUAL,[th]:n.GEQUAL,[Pd]:n.GREATER,[Id]:n.NOTEQUAL};function Ge(D,T){if(T.type===mt&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===St||T.magFilter===Ma||T.magFilter===Hr||T.magFilter===Ci||T.minFilter===St||T.minFilter===Ma||T.minFilter===Hr||T.minFilter===Ci)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Ie[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ie[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ie[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,xt[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,xt[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ke||T.minFilter!==Hr&&T.minFilter!==Ci||T.type===mt&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function rt(D,T){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",R),P(T));let te=T.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let re=$(T);if(re!==D.__cacheKey){j[re]===void 0&&(j[re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[re].usedTimes++;let he=j[D.__cacheKey];he!==void 0&&(j[D.__cacheKey].usedTimes--,he.usedTimes===0&&k(T)),D.__cacheKey=re,D.__webglTexture=j[re].texture}return H}function We(D,T,H){return Math.floor(Math.floor(D/H)/T)}function qt(D,T,H,te){let re=D.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,te,T.data);else{re.sort((F,K)=>F.start-K.start);let he=0;for(let F=1;F<re.length;F++){let K=re[he],q=re[F],le=K.start+K.count,ne=We(q.start,T.width,4),oe=We(K.start,T.width,4);q.start<=le+1&&ne===oe&&We(q.start+q.count-1,T.width,4)===ne?K.count=Math.max(K.count,q.start+q.count-K.start):(++he,re[he]=q)}re.length=he+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let F=0,K=re.length;F<K;F++){let q=re[F],le=Math.floor(q.start/4),ne=Math.ceil(q.count/4),oe=le%T.width,Te=Math.floor(le/T.width),ke=ne,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,oe,Te,ke,ie,H,te,T.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae)}}function Ft(D,T,H){let te=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=n.TEXTURE_3D);let j=rt(D,T),re=T.source;t.bindTexture(te,D.__webglTexture,n.TEXTURE0+H);let he=i.get(re);if(re.version!==he.__version||j===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ie=Ye.getPrimaries(Ye.workingColorSpace),Re=T.colorSpace===pn?null:Ye.getPrimaries(T.colorSpace),ze=T.colorSpace===pn||ie===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=v(T.image,!1,s.maxTextureSize);Z=Ce(T,Z);let ae=r.convert(T.format,T.colorSpace),F=r.convert(T.type),K=w(T.internalFormat,ae,F,T.normalized,T.colorSpace,T.isVideoTexture);Ge(te,T);let q,le=T.mipmaps,ne=T.isVideoTexture!==!0,oe=he.__version===void 0||j===!0,Te=re.dataReady,ke=M(T,Z);if(T.isDepthTexture)K=x(T.format===fn,T.type),oe&&(ne?t.texStorage2D(n.TEXTURE_2D,1,K,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,K,Z.width,Z.height,0,ae,F,null));else if(T.isDataTexture)if(le.length>0){ne&&oe&&t.texStorage2D(n.TEXTURE_2D,ke,K,le[0].width,le[0].height);for(let ie=0,Re=le.length;ie<Re;ie++)q=le[ie],ne?Te&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,ae,F,q.data):t.texImage2D(n.TEXTURE_2D,ie,K,q.width,q.height,0,ae,F,q.data);T.generateMipmaps=!1}else ne?(oe&&t.texStorage2D(n.TEXTURE_2D,ke,K,Z.width,Z.height),Te&&qt(T,Z,ae,F)):t.texImage2D(n.TEXTURE_2D,0,K,Z.width,Z.height,0,ae,F,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ne&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,K,le[0].width,le[0].height,Z.depth);for(let ie=0,Re=le.length;ie<Re;ie++)if(q=le[ie],T.format!==vt)if(ae!==null)if(ne){if(Te)if(T.layerUpdates.size>0){let ze=hh(q.width,q.height,T.format,T.type);for(let pe of T.layerUpdates){let lt=q.data.subarray(pe*ze/q.data.BYTES_PER_ELEMENT,(pe+1)*ze/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,pe,q.width,q.height,1,ae,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Z.depth,ae,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,K,q.width,q.height,Z.depth,0,q.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Z.depth,ae,F,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,K,q.width,q.height,Z.depth,0,ae,F,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ne&&oe&&t.texStorage2D(n.TEXTURE_2D,ke,K,le[0].width,le[0].height);for(let ie=0,Re=le.length;ie<Re;ie++)q=le[ie],T.format!==vt?ae!==null?ne?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,ae,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,K,q.width,q.height,0,q.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Te&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,ae,F,q.data):t.texImage2D(n.TEXTURE_2D,ie,K,q.width,q.height,0,ae,F,q.data)}else if(T.isDataArrayTexture)if(ne){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,K,Z.width,Z.height,Z.depth),Te)if(T.layerUpdates.size>0){let ie=hh(Z.width,Z.height,T.format,T.type);for(let Re of T.layerUpdates){let ze=Z.data.subarray(Re*ie/Z.data.BYTES_PER_ELEMENT,(Re+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Re,Z.width,Z.height,1,ae,F,ze)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ae,F,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,Z.width,Z.height,Z.depth,0,ae,F,Z.data);else if(T.isData3DTexture)ne?(oe&&t.texStorage3D(n.TEXTURE_3D,ke,K,Z.width,Z.height,Z.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ae,F,Z.data)):t.texImage3D(n.TEXTURE_3D,0,K,Z.width,Z.height,Z.depth,0,ae,F,Z.data);else if(T.isFramebufferTexture){if(oe)if(ne)t.texStorage2D(n.TEXTURE_2D,ke,K,Z.width,Z.height);else{let ie=Z.width,Re=Z.height;for(let ze=0;ze<ke;ze++)t.texImage2D(n.TEXTURE_2D,ze,K,ie,Re,0,ae,F,null),ie>>=1,Re>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),Z.parentNode!==ie){ie.appendChild(Z),d.add(T),ie.onpaint=Re=>{let ze=Re.changedElements;for(let pe of d)ze.includes(pe.image)&&(pe.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{let ze=n.RGBA,pe=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ze,pe,lt,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(ne&&oe){let ie=Ne(le[0]);t.texStorage2D(n.TEXTURE_2D,ke,K,ie.width,ie.height)}for(let ie=0,Re=le.length;ie<Re;ie++)q=le[ie],ne?Te&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ae,F,q):t.texImage2D(n.TEXTURE_2D,ie,K,ae,F,q);T.generateMipmaps=!1}else if(ne){if(oe){let ie=Ne(Z);t.texStorage2D(n.TEXTURE_2D,ke,K,ie.width,ie.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,F,Z)}else t.texImage2D(n.TEXTURE_2D,0,K,ae,F,Z);S(T)&&T.mipmapsAutoUpdate===!0&&y(te),he.__version=re.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function di(D,T,H){if(T.image.length!==6)return;let te=rt(D,T),j=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+H);let re=i.get(j);if(j.version!==re.__version||te===!0){t.activeTexture(n.TEXTURE0+H);let he=Ye.getPrimaries(Ye.workingColorSpace),Y=T.colorSpace===pn?null:Ye.getPrimaries(T.colorSpace),Z=T.colorSpace===pn||he===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ae=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,K=[];for(let pe=0;pe<6;pe++)!ae&&!F?K[pe]=v(T.image[pe],!0,s.maxCubemapSize):K[pe]=F?T.image[pe].image:T.image[pe],K[pe]=Ce(T,K[pe]);let q=K[0],le=r.convert(T.format,T.colorSpace),ne=r.convert(T.type),oe=w(T.internalFormat,le,ne,T.normalized,T.colorSpace),Te=T.isVideoTexture!==!0,ke=re.__version===void 0||te===!0,ie=j.dataReady,Re=M(T,q);Ge(n.TEXTURE_CUBE_MAP,T);let ze;if(T.isDepthTexture){if(oe=x(T.format===fn,T.type),ke)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,q.width,q.height);else for(let pe=0;pe<6;pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,oe,q.width,q.height,0,le,ne,null)}else if(ae){Te&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,oe,q.width,q.height);for(let pe=0;pe<6;pe++){ze=K[pe].mipmaps;for(let lt=0;lt<ze.length;lt++){let Gt=ze[lt];T.format!==vt?le!==null?Te?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt,0,0,Gt.width,Gt.height,le,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt,oe,Gt.width,Gt.height,0,Gt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt,0,0,Gt.width,Gt.height,le,ne,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt,oe,Gt.width,Gt.height,0,le,ne,Gt.data)}}}else{if(ze=T.mipmaps,Te&&ke){ze.length>0&&Re++;let pe=Ne(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,oe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(F){Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,K[pe].width,K[pe].height,le,ne,K[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,oe,K[pe].width,K[pe].height,0,le,ne,K[pe].data);for(let lt=0;lt<ze.length;lt++){let Sn=ze[lt].image[pe].image;Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt+1,0,0,Sn.width,Sn.height,le,ne,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt+1,oe,Sn.width,Sn.height,0,le,ne,Sn.data)}}else{Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,le,ne,K[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,oe,le,ne,K[pe]);for(let lt=0;lt<ze.length;lt++){let Gt=ze[lt];Te?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt+1,0,0,le,ne,Gt.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt+1,oe,le,ne,Gt.image[pe])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),re.__version=j.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function wt(D,T,H,te,j,re){let he=r.convert(H.format,H.colorSpace),Y=r.convert(H.type),Z=w(H.internalFormat,he,Y,H.normalized,H.colorSpace),ae=i.get(T),F=i.get(H);if(F.__renderTarget=T,!ae.__hasExternalTextures){let K=Math.max(1,T.width>>re),q=Math.max(1,T.height>>re);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,re,Z,K,q,T.depth,0,he,Y,null):t.texImage2D(j,re,Z,K,q,0,he,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),fe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,j,F.__webglTexture,0,yt(T)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,j,F.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Gi(D,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let te=T.depthTexture,j=te&&te.isDepthTexture?te.type:null,re=x(T.stencilBuffer,j),he=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(T),re,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(T),re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,re,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,D)}else{let te=T.textures;for(let j=0;j<te.length;j++){let re=te[j],he=r.convert(re.format,re.colorSpace),Y=r.convert(re.type),Z=w(re.internalFormat,he,Y,re.normalized,re.colorSpace);fe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(T),Z,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(T),Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ht(D,T,H){let te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(T.depthTexture);j.__renderTarget=T;let re=te?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||re.width!==T.width||re.height!==T.height)&&(re.width=T.width,re.height=T.height,T.depthTexture.needsUpdate=!0),te?de(T.depthTexture,0):se(T.depthTexture,0);let he=j.__webglTexture,Y=yt(T),Z=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ae=T.depthTexture.format===fn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===dn)fe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,Z,he,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ae,Z,he,0);else if(T.depthTexture.format===fn)fe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,Z,he,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ae,Z,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bi(D){let T=i.get(D),H=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let te=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=te}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let te=0;te<6;te++)Ht(T.__webglFramebuffer[te],D,te);else D.texture.mipmaps.length>0?Ht(T.__webglFramebuffer[0],D,0):Ht(T.__webglFramebuffer,D,0);else if(H){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=n.createRenderbuffer(),Gi(T.__webglDepthbuffer[te],D,!1);else{let j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,re)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Gi(T.__webglDepthbuffer,D,!1);else{let j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mi(D,T,H){let te=i.get(D);T!==void 0&&wt(te.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&bi(D)}function wi(D){let T=D.texture,H=i.get(D),te=i.get(T);D.addEventListener("dispose",I),P(D);let j=D.textures,re=D.isWebGLCubeRenderTarget===!0,he=j.length>1;if(he||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=T.version,o.memory.textures++),re){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let Z=0;Z<T.mipmaps.length;Z++)H.__webglFramebuffer[Y][Z]=n.createFramebuffer()}else H.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)H.__webglFramebuffer[Y]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(he)for(let Y=0,Z=j.length;Y<Z;Y++){let ae=i.get(j[Y]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&fe(D)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let Z=j[Y];H.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);let ae=r.convert(Z.format,Z.colorSpace),F=r.convert(Z.type),K=w(Z.internalFormat,ae,F,Z.normalized,Z.colorSpace,D.isXRRenderTarget===!0),q=yt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,K,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Gi(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)wt(H.__webglFramebuffer[Y][Z],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else wt(H.__webglFramebuffer[Y],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);S(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Y=0,Z=j.length;Y<Z;Y++){let ae=j[Y],F=i.get(ae),K=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,F.__webglTexture),Ge(K,ae),wt(H.__webglFramebuffer,D,ae,n.COLOR_ATTACHMENT0+Y,K,0),S(ae)&&y(K)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Y=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),Ge(Y,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)wt(H.__webglFramebuffer[Z],D,T,n.COLOR_ATTACHMENT0,Y,Z);else wt(H.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,Y,0);S(T)?y(Y):T.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&bi(D)}function B(D){let T=D.textures;for(let H=0,te=T.length;H<te;H++){let j=T[H];if(S(j)&&j.mipmapsAutoUpdate===!0){let re=b(D),he=i.get(j).__webglTexture;t.bindTexture(re,he),y(re),t.unbindTexture()}}}let Ti=[];function _t(D){if(D.samples>0){if(fe(D)===!1){let T=D.textures,H=D.width,te=D.height,j=n.COLOR_BUFFER_BIT,re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(D),Y=T.length>1;if(Y)for(let ae=0;ae<T.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ae=0;ae<T.length;ae++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[ae]);let F=i.get(T[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,H,te,0,0,H,te,j,n.NEAREST),l===!0&&(Ti.length=0,Ti.push(n.COLOR_ATTACHMENT0+ae),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ti.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ti))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ae=0;ae<T.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,he.__webglColorRenderbuffer[ae]);let F=i.get(T[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function yt(D){return Math.min(s.maxSamples,D.samples)}function fe(D){let T=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Ce(D,T){let H=D.colorSpace,te=D.format,j=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==Rr&&H!==pn&&(Ye.getTransfer(H)===ot?(te!==vt||j!==Ct)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",H)),T}function Ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=J,this.getTextureUnits=ee,this.setTextureUnits=xe,this.setTexture2D=se,this.setTexture2DArray=ve,this.setTexture3D=we,this.setTextureCube=de,this.rebindTextures=Mi,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=bi,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=fe,this.dispose=N}function Ay(n,e){function t(i,s=pn){let r,o=Ye.getTransfer(s);if(i===Ct)return n.UNSIGNED_BYTE;if(i===wa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ta)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zs)return n.BYTE;if(i===Gr)return n.SHORT;if(i===Yi)return n.UNSIGNED_SHORT;if(i===$i)return n.INT;if(i===At)return n.UNSIGNED_INT;if(i===mt)return n.FLOAT;if(i===Pt)return n.HALF_FLOAT;if(i===Kc)return n.ALPHA;if(i===jc)return n.RGB;if(i===vt)return n.RGBA;if(i===dn)return n.DEPTH_COMPONENT;if(i===fn)return n.DEPTH_STENCIL;if(i===Pi)return n.RED;if(i===Un)return n.RED_INTEGER;if(i===Zi)return n.RG;if(i===On)return n.RG_INTEGER;if(i===Ji)return n.RGBA_INTEGER;if(i===Wr||i===Xr||i===qr||i===Yr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ea||i===Aa||i===Ra||i===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pa||i===Ia||i===Da||i===La||i===Na||i===$r||i===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pa||i===Ia)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Da)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===La)return r.COMPRESSED_R11_EAC;if(i===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$r)return r.COMPRESSED_RG11_EAC;if(i===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ua||i===Oa||i===Ba||i===za||i===ka||i===Va||i===Ha||i===Ga||i===Wa||i===Xa||i===qa||i===Ya||i===$a||i===Za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ua)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ba)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===za)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ka)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Va)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ha)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ga)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ya)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$a)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Za)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ja||i===Ka||i===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ja)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qa||i===el||i===Zr||i===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mt({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends Ui{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new _h,m={},v=t.getContextAttributes(),S=null,y=null,b=[],w=[],x=new ye,M=null,P=null,A=new Zt;A.viewport=new ct;let R=new Zt;R.viewport=new ct;let I=[A,R],U=new ya,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=b[$];return se===void 0&&(se=new Vs,b[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=b[$];return se===void 0&&(se=new Vs,b[$]=se),se.getGripSpace()},this.getHand=function($){let se=b[$];return se===void 0&&(se=new Vs,b[$]=se),se.getHandSpace()};function z($){let se=w.indexOf($.inputSource);if(se===-1)return;let ve=b[se];ve!==void 0&&(ve.update($.inputSource,$.frame,c||o),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<b.length;$++){let se=w[$];se!==null&&(w[$]=null,b[$].disconnect(se))}C=null,N=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(S),f=null,u=null,d=null,s=null,y=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,we=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?fn:dn,we=v.stencil?us:At);let Ie={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Et(u.textureWidth,u.textureHeight,{format:vt,type:Ct,depthTexture:new Oi(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Et(f.framebufferWidth,f.framebufferHeight,{format:vt,type:Ct,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q($){for(let se=0;se<$.removed.length;se++){let ve=$.removed[se],we=w.indexOf(ve);we>=0&&(w[we]=null,b[we].disconnect(ve))}for(let se=0;se<$.added.length;se++){let ve=$.added[se],we=w.indexOf(ve);if(we===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=w.length){w.push(ve),we=Ie;break}else if(w[Ie]===null){w[Ie]=ve,we=Ie;break}if(we===-1)break}let de=b[we];de&&de.connect(ve)}}function W($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,ve=$.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),U.near=R.near=A.near=se,U.far=R.far=A.far=ve,(C!==U.near||N!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,N=U.far),U.layers.mask=$.layers.mask|6,A.layers.mask=U.layers.mask&-5,R.layers.mask=U.layers.mask&-3;let we=$.parent,de=U.cameras;W(U,we);for(let Ie=0;Ie<de.length;Ie++)W(de[Ie],we);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),J($,U,we)};function J($,se,ve){ve===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function($){return m[$]};let ee=null;function xe($,se){if(h=se.getViewerPose(c||o),p=se,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let we=!1;ve.length!==U.cameras.length&&(U.cameras.length=0,we=!0);for(let Ae=0;Ae<ve.length;Ae++){let Ge=ve[Ae],rt=null;if(f!==null)rt=f.getViewport(Ge);else{let qt=d.getViewSubImage(u,Ge);rt=qt.viewport,Ae===0&&(e.setRenderTargetTextures(y,qt.colorTexture,qt.depthStencilTexture),e.setRenderTarget(y))}let We=I[Ae];We===void 0&&(We=new Zt,We.layers.enable(Ae),We.viewport=new ct,I[Ae]=We),We.matrix.fromArray(Ge.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ge.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(rt.x,rt.y,rt.width,rt.height),Ae===0&&(U.matrix.copy(We.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),we===!0&&U.cameras.push(We)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Ae=d.getDepthInformation(ve[0]);Ae&&Ae.isValid&&Ae.texture&&g.init(Ae,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Ae=0;Ae<ve.length;Ae++){let Ge=ve[Ae].camera;if(Ge){let rt=m[Ge];rt||(rt=new Or,m[Ge]=rt);let We=d.getCameraImage(Ge);rt.sourceTexture=We}}}}for(let ve=0;ve<b.length;ve++){let we=w[ve],de=b[ve];we!==null&&de!==void 0&&de.update(we,se,c||o)}ee&&ee($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let Ee=new uf;Ee.setAnimationLoop(xe),this.setAnimationLoop=function($){ee=$},this.dispose=function(){}}},Py=new Oe,Sf=new Le;Sf.set(-1,0,0,0,1,0,0,0,1);function Iy(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ah(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dy(n,e,t,i){let s={},r={};function o(v,S){let y=S.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,S){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let b=S.program;i.updateUBOMapping(v,b);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=n.createBuffer(),y=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let M=y[w];if(Array.isArray(M))for(let P=0,A=M.length;P<A;P++)h(M[P],w,P,b);else h(M,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,y,b){if(u(v,S,y,b)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){let A=x[P],R=_(A,!0);d(A,v.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function d(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function u(v,S,y,b){let w=v.value,x=S+"_"+y;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let M=b[x],P=!1;for(let A=0;A<w.length;A++)f(w[A],M,A)===!0&&(P=!0);return P}return f(w,b,x)}function f(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let b=S[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,b=16;for(let x=0,M=S.length;x<M;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,R=P.length;A<R;A++){let I=P[A],U=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(S[x])||Array.isArray(I.value),N=y;for(let k=0,Q=U.length;k<Q;k++){let W=U[k],J=_(W,C),ee=y%b,xe=ee%J.boundary,Ee=ee+xe;y+=xe,Ee!==0&&b-Ee<J.storage&&(y+=b-Ee),k===0&&(N=y),y+=J.storage}let z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new z((y-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let w=y%b;return w>0&&(y+=b-w),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let S=v.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var Ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Ny(){return Ki===null&&(Ki=new bt(Ly,16,16,Zi,Pt),Ki.name="DFG_LUT",Ki.minFilter=St,Ki.magFilter=St,Ki.wrapS=Xi,Ki.wrapT=Xi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var rl=class{constructor(e={}){let{canvas:t=Ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ct}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=f,g=new Set([Ji,On,Un]),m=new Set([Ct,At,Yi,us,wa,Ta]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,w=null,x=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,I=null,U=null,C=null,N=null;this._outputColorSpace=Ot;let z=0,k=0,Q=null,W=-1,J=null,ee=new ct,xe=new ct,Ee=null,$=new Be(0),se=0,ve=t.width,we=t.height,de=1,Ie=null,xt=null,Ae=new ct(0,0,ve,we),Ge=new ct(0,0,ve,we),rt=!1,We=new ss,qt=new oa,Ft=!1,di=!1,wt=new Oe,Gi=new L,Ht=new ct,bi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mi=!1;function wi(){return Q===null?de:1}let B=i;function Ti(E,O){return t.getContext(E,O)}let _t,yt,fe,Ut,Ce,Ne,D,T,H,te,j,re,he,Y,Z,ae,F,K,q,le,ne,oe,Te;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",pe,!1),B===null){let O="webgl2";if(B=Ti(O,E),B===null)throw Ti(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(E){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),De("WebGLRenderer: "+E.message),E}function ke(){_t=new Xx(B),_t.init(),ne=new Ay(B,_t),yt=new Nx(B,_t,e,ne),fe=new Ty(B,_t),yt.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),U=B.createFramebuffer(),C=B.createFramebuffer(),N=B.createFramebuffer(),Ut=new $x(B),Ce=new uy,Ne=new Ey(B,_t,fe,Ce,yt,ne,Ut),D=new Wx(A),T=new Jg(B),oe=new Dx(B,T),H=new qx(B,T,Ut,oe),te=new Jx(B,H,T,oe,Ut),K=new Zx(B,yt,Ne),Z=new Fx(Ce),j=new hy(A,D,_t,yt,oe,Z),re=new Iy(A,Ce),he=new fy,Y=new _y(_t),F=new Ix(A,D,fe,te,p,l),ae=new wy(A,te,yt),Te=new Dy(B,Ut,yt,fe),q=new Lx(B,_t,Ut),le=new Yx(B,_t,Ut),Ut.programs=j.programs,A.capabilities=yt,A.extensions=_t,A.properties=Ce,A.renderLists=he,A.shadowMap=ae,A.state=fe,A.info=Ut}_!==Ct&&(P=new jx(_,t.width,t.height,a,s,r));let ie=new yh(A,B);this.xr=ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=_t.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_t.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(E){E!==void 0&&(de=E,this.setSize(ve,we,!1))},this.getSize=function(E){return E.set(ve,we)},this.setSize=function(E,O,X=!0){if(ie.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=E,we=O,t.width=Math.floor(E*de),t.height=Math.floor(O*de),X===!0&&(t.style.width=E+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(ve*de,we*de).floor()},this.setDrawingBufferSize=function(E,O,X){ve=E,we=O,de=X,t.width=Math.floor(E*X),t.height=Math.floor(O*X),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(_===Ct){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ee)},this.getViewport=function(E){return E.copy(Ae)},this.setViewport=function(E,O,X,V){E.isVector4?Ae.set(E.x,E.y,E.z,E.w):Ae.set(E,O,X,V),fe.viewport(ee.copy(Ae).multiplyScalar(wi()).round())},this.getScissor=function(E){return E.copy(Ge)},this.setScissor=function(E,O,X,V){E.isVector4?Ge.set(E.x,E.y,E.z,E.w):Ge.set(E,O,X,V),fe.scissor(xe.copy(Ge).multiplyScalar(wi()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){fe.setScissorTest(rt=E)},this.setOpaqueSort=function(E){Ie=E},this.setTransparentSort=function(E){xt=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,X=!0){let V=0;if(E){let G=!1;if(Q!==null){let ue=Q.texture.format;G=g.has(ue)}if(G){let ue=Q.texture.type,_e=m.has(ue),ce=F.getClearColor(),ge=F.getClearAlpha(),Me=ce.r,Ue=ce.g,Xe=ce.b;_e?(v[0]=Me,v[1]=Ue,v[2]=Xe,v[3]=ge,B.clearBufferuiv(B.COLOR,0,v)):(S[0]=Me,S[1]=Ue,S[2]=Xe,S[3]=ge,B.clearBufferiv(B.COLOR,0,S))}else V|=B.COLOR_BUFFER_BIT}O&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),F.dispose(),he.dispose(),Y.dispose(),Ne.dispose(),Ce.dispose(),D.dispose(),te.dispose(),H.dispose(),oe.dispose(),Te.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Su),ie.removeEventListener("sessionend",bu),Yn.stop()};function Re(E){E.preventDefault(),nh("WebGLRenderer: Context Lost."),R=!0}function ze(){nh("WebGLRenderer: Context Restored."),R=!1;let E=Ut.autoReset,O=ae.enabled,X=ae.autoUpdate,V=ae.needsUpdate,G=ae.type;ke(),Ut.autoReset=E,ae.enabled=O,ae.autoUpdate=X,ae.needsUpdate=V,ae.type=G}function pe(E){De("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let O=E.target;O.removeEventListener("dispose",lt),Gt(O)}function Gt(E){Sn(E),Ce.remove(E)}function Sn(E){let O=Ce.get(E).programs;O!==void 0&&(O.forEach(function(X){j.releaseProgram(X)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,X,V,G,ue){O===null&&(O=bi);let _e=G.isMesh&&G.matrixWorld.determinantAffine()<0,ce=Hm(E,O,X,V,G);fe.setMaterial(V,_e);let ge=X.index,Me=1;if(V.wireframe===!0){if(ge=H.getWireframeAttribute(X),ge===void 0)return;Me=2}let Ue=X.drawRange,Xe=X.attributes.position,Se=Ue.start*Me,qe=(Ue.start+Ue.count)*Me;ue!==null&&(Se=Math.max(Se,ue.start*Me),qe=Math.min(qe,(ue.start+ue.count)*Me)),ge!==null?(Se=Math.max(Se,0),qe=Math.min(qe,ge.count)):Xe!=null&&(Se=Math.max(Se,0),qe=Math.min(qe,Xe.count));let Dt=qe-Se;if(Dt<0||Dt===1/0)return;oe.setup(G,V,ce,X,ge);let pt,ht=q;if(ge!==null&&(pt=T.get(ge),ht=le,ht.setIndex(pt)),G.isMesh)V.wireframe===!0?(fe.setLineWidth(V.wireframeLinewidth*wi()),ht.setMode(B.LINES)):ht.setMode(B.TRIANGLES);else if(G.isLine){let jt=V.linewidth;jt===void 0&&(jt=1),fe.setLineWidth(jt*wi()),G.isLineSegments?ht.setMode(B.LINES):G.isLineLoop?ht.setMode(B.LINE_LOOP):ht.setMode(B.LINE_STRIP)}else G.isPoints?ht.setMode(B.POINTS):G.isSprite&&ht.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let jt=G._multiDrawStarts,be=G._multiDrawCounts,li=G._multiDrawCount,et=ge?T.get(ge).bytesPerElement:1,$n=Ce.get(V).currentProgram.getUniforms();for(let Qt=0;Qt<li;Qt++)$n.setValue(B,"_gl_DrawID",Qt),ht.render(jt[Qt]/et,be[Qt])}else if(G.isInstancedMesh)ht.renderInstances(Se,Dt,G.count);else if(X.isInstancedBufferGeometry){let jt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,be=Math.min(X.instanceCount,jt);ht.renderInstances(Se,Dt,be)}else ht.render(Se,Dt)};function yu(E,O,X,V){I!==null&&E.isNodeMaterial&&I.setObject(V,E),Ft===!0&&Z.setState(E,X,!1),E.transparent===!0&&E.side===ri&&E.forceSinglePass===!1?(E.side=Jt,E.needsUpdate=!0,_r(E,O,V),E.side=Bi,E.needsUpdate=!0,_r(E,O,V),E.side=ri):_r(E,O,V)}this.compile=function(E,O,X=null){X===null&&(X=E),I!==null&&I.renderStart(E,O,X),w=Y.get(X),w.init(O),M.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),E!==X&&E.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),di=this.localClippingEnabled,Ft=Z.init(this.clippingPlanes,di),Ft===!0&&Z.setGlobalState(this.clippingPlanes,O),I!==null&&ae.render(w.state.shadowsArray,X,O);let V=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let _e=0;_e<ue.length;_e++){let ce=ue[_e];yu(ce,X,O,G),V.add(ce)}else yu(ue,X,O,G),V.add(ue)}),w=M.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(E,O,X=null){let V=this.compile(E,O,X);return new Promise(G=>{function ue(){if(V.forEach(function(_e){let ge=Ce.get(_e).currentProgram;(ge===void 0||ge.isReady())&&V.delete(_e)}),V.size===0){G(E);return}setTimeout(ue,10)}_t.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let oc=null;function km(E){oc&&oc(E)}function Su(){Yn.stop()}function bu(){Yn.start()}let Yn=new uf;Yn.setAnimationLoop(km),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(E){oc=E,ie.setAnimationLoop(E),E===null?Yn.stop():Yn.start()},ie.addEventListener("sessionstart",Su),ie.addEventListener("sessionend",bu),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(E,O);let X=ie.enabled===!0&&ie.isPresenting===!0,V=P!==null&&(Q===null||X)&&P.begin(A,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,Q),w=Y.get(E,M.length),w.init(O),w.state.textureUnits=Ne.getTextureUnits(),M.push(w),wt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?qt.setFromArrayCamera(O):We.setFromProjectionMatrix(wt,Ai,O.reversedDepth),di=this.localClippingEnabled,Ft=Z.init(this.clippingPlanes,di),b=he.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let _e=A.xr.getDepthSensingMesh();_e!==null&&ac(_e,O,-1/0,A.sortObjects)}ac(E,O,0,A.sortObjects),b.finish(),I!==null&&I.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(Ie,xt),Mi=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Mi&&F.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&Z.beginShadows();let G=w.state.shadowsArray;if(ae.render(G,E,O),Ft===!0&&Z.endShadows(),(V&&P.hasRenderPass())===!1){let _e=b.opaque,ce=b.transmissive;if(w.setupLights(),O.isArrayCamera){let ge=O.cameras;if(ce.length>0)for(let Me=0,Ue=ge.length;Me<Ue;Me++){let Xe=ge[Me];wu(_e,ce,E,Xe)}Mi&&F.render(E);for(let Me=0,Ue=ge.length;Me<Ue;Me++){let Xe=ge[Me];Mu(b,E,Xe,Xe.viewport)}}else ce.length>0&&wu(_e,ce,E,O),Mi&&F.render(E),Mu(b,E,O)}Q!==null&&k===0&&(Ne.updateMultisampleRenderTarget(Q),Ne.updateRenderTargetMipmap(Q)),V&&P.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),oe.resetDefaultState(),W=-1,J=null,M.pop(),M.length>0?(w=M[M.length-1],Ne.setTextureUnits(w.state.textureUnits),Ft===!0&&Z.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,I!==null&&I.renderEnd()};function ac(E,O,X,V){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let _e=O.isArrayCamera?qt:We;if(!E.frustumCulled||E.intersectsFrustum(_e)){V&&Ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let ce=te.update(E),ge=E.material;ge.visible&&b.push(E,ce,ge,X,Ht.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let _e=O.isArrayCamera?qt:We;if(!E.frustumCulled||E.intersectsFrustum(_e)){let ce=te.update(E),ge=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ht.copy(E.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ht.copy(ce.boundingSphere.center)),Ht.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(ge)){let Me=ce.groups;for(let Ue=0,Xe=Me.length;Ue<Xe;Ue++){let Se=Me[Ue],qe=ge[Se.materialIndex];qe&&qe.visible&&b.push(E,ce,qe,X,Ht.z,Se,O)}}else ge.visible&&b.push(E,ce,ge,X,Ht.z,null,O)}}}let ue=E.children;for(let _e=0,ce=ue.length;_e<ce;_e++)ac(ue[_e],O,X,V)}function Mu(E,O,X,V){let{opaque:G,transmissive:ue,transparent:_e}=E;w.setupLightsView(X),Ft===!0&&Z.setGlobalState(A.clippingPlanes,X),V&&fe.viewport(ee.copy(V)),G.length>0&&bo(G,O,X),ue.length>0&&bo(ue,O,X),_e.length>0&&bo(_e,O,X),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function wu(E,O,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Se=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Et(1,1,{generateMipmaps:!0,type:Se?Pt:Ct,minFilter:Ci,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let ue=w.state.transmissionRenderTarget[V.id],_e=V.viewport||ee;ue.setSize(_e.z*A.transmissionResolutionScale,_e.w*A.transmissionResolutionScale);let ce=A.getRenderTarget(),ge=A.getActiveCubeFace(),Me=A.getActiveMipmapLevel();A.setRenderTarget(ue),A.getClearColor($),se=A.getClearAlpha(),se<1&&A.setClearColor(16777215,.5),A.clear(),Mi&&F.render(X);let Ue=A.toneMapping;A.toneMapping=qi;let Xe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Ft===!0&&Z.setGlobalState(A.clippingPlanes,V),bo(E,X,V),Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let qe=0,Dt=O.length;qe<Dt;qe++){let pt=O[qe],{object:ht,geometry:jt,material:be,group:li}=pt;if(be.side===ri&&ht.layers.test(V.layers)){let et=be.side;be.side=Jt,be.needsUpdate=!0,Tu(ht,X,V,jt,be,li),be.side=et,be.needsUpdate=!0,Se=!0}}Se===!0&&(Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue))}A.setRenderTarget(ce,ge,Me),A.setClearColor($,se),Xe!==void 0&&(V.viewport=Xe),A.toneMapping=Ue}function bo(E,O,X){let V=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ue=E.length;G<ue;G++){let _e=E[G],{object:ce,geometry:ge,group:Me}=_e,Ue=_e.material;Ue.allowOverride===!0&&V!==null&&(Ue=V),ce.layers.test(X.layers)&&Tu(ce,O,X,ge,Ue,Me)}}function Tu(E,O,X,V,G,ue){I!==null&&G.isNodeMaterial&&I.setObject(E,G),E.onBeforeRender(A,O,X,V,G,ue),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(A,O,X,V,E,ue),G.transparent===!0&&G.side===ri&&G.forceSinglePass===!1?(G.side=Jt,G.needsUpdate=!0,A.renderBufferDirect(X,O,V,G,E,ue),G.side=Bi,G.needsUpdate=!0,A.renderBufferDirect(X,O,V,G,E,ue),G.side=ri):A.renderBufferDirect(X,O,V,G,E,ue),E.onAfterRender(A,O,X,V,G,ue)}function Eu(E){let O=0;for(let X of E)X.texture!==null&&O++;return O}function _r(E,O,X){O.isScene!==!0&&(O=bi);let V=Ce.get(E),G=w.state.lights,ue=w.state.shadowsArray,_e=G.state.version,ce=j.getParameters(E,G.state,ue,O,X,w.state.lightProbeGridArray),ge=j.getProgramCacheKey(ce),Me=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Ue=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=D.get(E.envMap||V.environment,Ue),V.envMapRotation=V.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Me===void 0&&(E.addEventListener("dispose",lt),Me=new Map,V.programs=Me,V.programVariants=new Map);let Xe=Me.get(ge);if(Xe!==void 0){if(V.currentProgram===Xe&&V.lightsStateVersion===_e)return Ru(E,ce),Xe}else ce.uniforms=j.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,X,ce),E.onBeforeCompile(ce,A),Xe=j.acquireProgram(ce,ge),Me.set(ge,Xe),V.uniforms=ce.uniforms;let Se=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=Z.uniform),Ru(E,ce),V.needsLights=Wm(E),V.lightsStateVersion=_e,V.needsLights&&(Se.ambientLightColor.value=G.state.ambient,Se.lightProbe.value=G.state.probe,Se.sunLights.value=G.state.sun,Se.sunLightShadows.value=G.state.sunShadow,Se.directionalLights.value=G.state.directional,Se.directionalLightShadows.value=G.state.directionalShadow,Se.spotLights.value=G.state.spot,Se.spotLightShadows.value=G.state.spotShadow,Se.rectAreaLights.value=G.state.rectArea,Se.ltc_1.value=G.state.rectAreaLTC1,Se.ltc_2.value=G.state.rectAreaLTC2,Se.pointLights.value=G.state.point,Se.pointLightShadows.value=G.state.pointShadow,Se.hemisphereLights.value=G.state.hemi,Se.sunShadowMatrix.value=G.state.sunShadowMatrix,Se.sunShadowCascade.value=G.state.sunShadowCascade,Se.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Se.spotLightMatrix.value=G.state.spotLightMatrix,Se.spotLightMap.value=G.state.spotLightMap,Se.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Eu(w.state.lightProbeGridArray),V.currentProgram=Xe,V.uniformsList=null,Xe}function Vm(E,O,X,V,G){let ue=Ce.get(E),_e=ue.currentProgram.id+","+V+","+G,ce=ue.programVariants.get(_e);return ce===void 0?(ce=_r(E,O,X),ue.programVariants.set(_e,ce)):(ue.currentProgram=ce,ue.uniformsList=null,ue.outputColorSpace=V,ue.toneMapping=G),ce}function Au(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=js.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Ru(E,O){let X=Ce.get(E);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Hm(E,O,X,V,G){O.isScene!==!0&&(O=bi),Ne.resetTextureUnits();let ue=O.fog,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,ce=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ye.workingColorSpace,ge=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Me=D.get(V.envMap||_e,ge),Ue=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!X.morphAttributes.position,qe=!!X.morphAttributes.normal,Dt=!!X.morphAttributes.color,pt=qi;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pt=A.toneMapping);let ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,jt=ht!==void 0?ht.length:0,be=Ce.get(V),li=w.state.lights;if(Ft===!0&&(di===!0||E!==J)){let Tt=E===J&&V.id===W;Z.setState(V,E,Tt)}let et=!1,$n=!1;V.version===be.__version?be.needsLights&&be.lightsStateVersion!==li.state.version||G.isBatchedMesh&&be.batching===!1||!G.isBatchedMesh&&be.batching===!0||G.isBatchedMesh&&be.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&be.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&be.instancing===!1||!G.isInstancedMesh&&be.instancing===!0||G.isSkinnedMesh&&be.skinning===!1||!G.isSkinnedMesh&&be.skinning===!0||G.isInstancedMesh&&be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&be.instancingMorph===!1&&G.morphTexture!==null||be.envMap!==Me||V.fog===!0&&be.fog!==ue||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Z.numPlanes||be.numIntersection!==Z.numIntersection)||be.vertexAlphas!==Ue||be.vertexTangents!==Xe||be.morphTargets!==Se||be.morphNormals!==qe||be.morphColors!==Dt||be.morphTargetsCount!==jt||be.numLightProbeGrids!==Eu(w.state.lightProbeGridArray)?et=!0:(be.outputColorSpace!==ce||be.toneMapping!==pt)&&($n=!0):(et=!0,be.__version=V.version);let Qt=be.currentProgram;(et===!0||$n===!0)&&(Qt=$n===!0?Vm(V,O,G,ce,pt):_r(V,O,G),I&&V.isNodeMaterial&&I.onUpdateProgram(V,Qt,be));let Mo=!1,bn=!1,Zn=!1,Ze=Qt.getUniforms(),Yt=be.uniforms;if(fe.useProgram(Qt.program)&&(Mo=!0,bn=!0,Zn=!0),V.id!==W&&(W=V.id,bn=!0),Mo||J!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ze.setValue(B,"projectionMatrix",E.projectionMatrix),Ze.setValue(B,"viewMatrix",E.matrixWorldInverse);let Wt=Ze.map.cameraPosition;Wt!==void 0&&Wt.setValue(B,Gi.setFromMatrixPosition(E.matrixWorld)),yt.logarithmicDepthBuffer&&Ze.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ze.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,bn=!0,Zn=!0)}if(be.needsLights&&(li.state.sunShadowMap.length>0&&Ze.setValue(B,"sunShadowMap",li.state.sunShadowMap,Ne),li.state.directionalShadowMap.length>0&&Ze.setValue(B,"directionalShadowMap",li.state.directionalShadowMap,Ne),li.state.spotShadowMap.length>0&&Ze.setValue(B,"spotShadowMap",li.state.spotShadowMap,Ne),li.state.pointShadowMap.length>0&&Ze.setValue(B,"pointShadowMap",li.state.pointShadowMap,Ne)),G.isSkinnedMesh){Ze.setOptional(B,G,"bindMatrix"),Ze.setOptional(B,G,"bindMatrixInverse");let Tt=G.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),Ze.setValue(B,"boneTexture",Tt.boneTexture,Ne))}G.isBatchedMesh&&(Ze.setOptional(B,G,"batchingTexture"),Ze.setValue(B,"batchingTexture",G._matricesTexture,Ne),Ze.setOptional(B,G,"batchingIdTexture"),Ze.setValue(B,"batchingIdTexture",G._indirectTexture,Ne),Ze.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&Ze.setValue(B,"batchingColorTexture",G._colorsTexture,Ne));let Di=X.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&K.update(G,X,Qt),(bn||be.receiveShadow!==G.receiveShadow)&&(be.receiveShadow=G.receiveShadow,Ze.setValue(B,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Yt.envMapIntensity.value=O.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Ny()),bn){if(Ze.setValue(B,"toneMappingExposure",A.toneMappingExposure),be.needsLights&&Gm(Yt,Zn),ue&&V.fog===!0&&re.refreshFogUniforms(Yt,ue),re.refreshMaterialUniforms(Yt,V,de,we,w.state.transmissionRenderTarget[E.id]),be.needsLights&&be.numLightProbeGrids>0){let Tt=y,Wt=0;for(let sn of w.state.lightProbeGridArray)sn.texture!==null&&(Tt.textures[Wt]=sn.texture,Tt.min[Wt]=sn.boundingBox.min,Tt.max[Wt]=sn.boundingBox.max,Tt.resolution[Wt]=sn.resolution,Wt++);for(let sn in Tt)Tt[sn].length=Wt;Yt.probesSH.value=Tt.textures,Yt.probesMin.value=Tt.min,Yt.probesMax.value=Tt.max,Yt.probesResolution.value=Tt.resolution}js.upload(B,Au(be),Yt,Ne)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(js.upload(B,Au(be),Yt,Ne),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ze.setValue(B,"center",G.center),Ze.setValue(B,"modelViewMatrix",G.modelViewMatrix),Ze.setValue(B,"normalMatrix",G.normalMatrix),Ze.setValue(B,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Tt=V.uniformsGroups;for(let Wt=0,sn=Tt.length;Wt<sn;Wt++){let Pu=Tt[Wt];Te.update(Pu,Qt),Te.bind(Pu,Qt)}}return Qt}function Gm(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Wm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,O,X){let V=Ce.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ce.get(E.texture).__webglTexture=O,Ce.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let X=Ce.get(E);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,X=0){Q=E,z=O,k=X;let V=null,G=!1,ue=!1;if(E){let ce=Ce.get(E);if(ce.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(B.FRAMEBUFFER,ce.__webglFramebuffer),ee.copy(E.viewport),xe.copy(E.scissor),Ee=E.scissorTest,fe.viewport(ee),fe.scissor(xe),fe.setScissorTest(Ee),W=-1;return}else if(ce.__webglFramebuffer===void 0)Ne.setupRenderTarget(E);else if(ce.__hasExternalTextures)Ne.rebindTextures(E,Ce.get(E.texture).__webglTexture,Ce.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ue=E.depthTexture;if(ce.__boundDepthTexture!==Ue){if(Ue!==null&&Ce.has(Ue)&&(E.width!==Ue.image.width||E.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(E)}}let ge=E.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ue=!0);let Me=Ce.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Me[O])?V=Me[O][X]:V=Me[O],G=!0):E.samples>0&&Ne.useMultisampledRTT(E)===!1?V=Ce.get(E).__webglMultisampledFramebuffer:Array.isArray(Me)?V=Me[X]:V=Me,ee.copy(E.viewport),xe.copy(E.scissor),Ee=E.scissorTest}else ee.copy(Ae).multiplyScalar(de).floor(),xe.copy(Ge).multiplyScalar(de).floor(),Ee=rt;if(X!==0&&(V=U),fe.bindFramebuffer(B.FRAMEBUFFER,V)&&fe.drawBuffers(E,V),fe.viewport(ee),fe.scissor(xe),fe.setScissorTest(Ee),G){let ce=Ce.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce.__webglTexture,X)}else if(ue){let ce=O;for(let ge=0;ge<E.textures.length;ge++){let Me=Ce.get(E.textures[ge]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ge,Me.__webglTexture,X,ce)}}else if(E!==null&&X!==0){let ce=Ce.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ce.__webglTexture,X)}W=-1};function Cu(E){let O=Ce.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=yt.textureFormatReadable(E.format),O.__typeReadable=yt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,X,V,G,ue,_e,ce=0){if(!(E&&E.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge){fe.bindFramebuffer(B.FRAMEBUFFER,ge);try{let Me=E.textures[ce],Ue=Me.format,Xe=Me.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ce);let Se=Cu(Me);if(Se.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-V&&X>=0&&X<=E.height-G&&B.readPixels(O,X,V,G,ne.convert(Ue),ne.convert(Xe),ue)}finally{let Me=Q!==null?Ce.get(Q).__webglFramebuffer:null;fe.bindFramebuffer(B.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(E,O,X,V,G,ue,_e,ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge)if(O>=0&&O<=E.width-V&&X>=0&&X<=E.height-G){fe.bindFramebuffer(B.FRAMEBUFFER,ge);let Me=E.textures[ce],Ue=Me.format,Xe=Me.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ce);let Se=Cu(Me);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,qe),B.bufferData(B.PIXEL_PACK_BUFFER,ue.byteLength,B.STREAM_READ),B.readPixels(O,X,V,G,ne.convert(Ue),ne.convert(Xe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Dt=Q!==null?Ce.get(Q).__webglFramebuffer:null;fe.bindFramebuffer(B.FRAMEBUFFER,Dt);let pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Fd(B,pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,qe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ue),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(qe),B.deleteSync(pt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,X=0){let V=Math.pow(2,-X),G=Math.floor(E.image.width*V),ue=Math.floor(E.image.height*V),_e=O!==null?O.x:0,ce=O!==null?O.y:0;Ne.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,_e,ce,G,ue),fe.unbindTexture()},this.copyTextureToTexture=function(E,O,X=null,V=null,G=0,ue=0){let _e,ce,ge,Me,Ue,Xe,Se,qe,Dt,pt=E.isCompressedTexture?E.mipmaps[ue]:E.image;if(X!==null)_e=X.max.x-X.min.x,ce=X.max.y-X.min.y,ge=X.isBox3?X.max.z-X.min.z:1,Me=X.min.x,Ue=X.min.y,Xe=X.isBox3?X.min.z:0;else{let Ze=Math.pow(2,-G);_e=Math.floor(pt.width*Ze),ce=Math.floor(pt.height*Ze),E.isDataArrayTexture?ge=pt.depth:E.isData3DTexture?ge=Math.floor(pt.depth*Ze):ge=1,Me=0,Ue=0,Xe=0}V!==null?(Se=V.x,qe=V.y,Dt=V.z):(Se=0,qe=0,Dt=0);let ht=ne.convert(O.format),jt=ne.convert(O.type),be;O.isData3DTexture?(Ne.setTexture3D(O,0),be=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ne.setTexture2DArray(O,0),be=B.TEXTURE_2D_ARRAY):(Ne.setTexture2D(O,0),be=B.TEXTURE_2D),fe.activeTexture(B.TEXTURE0),fe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),fe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),fe.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let li=fe.getParameter(B.UNPACK_ROW_LENGTH),et=fe.getParameter(B.UNPACK_IMAGE_HEIGHT),$n=fe.getParameter(B.UNPACK_SKIP_PIXELS),Qt=fe.getParameter(B.UNPACK_SKIP_ROWS),Mo=fe.getParameter(B.UNPACK_SKIP_IMAGES);fe.pixelStorei(B.UNPACK_ROW_LENGTH,pt.width),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt.height),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,Me),fe.pixelStorei(B.UNPACK_SKIP_ROWS,Ue),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,Xe);let bn=E.isDataArrayTexture||E.isData3DTexture,Zn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Ze=Ce.get(E),Yt=Ce.get(O),Di=Ce.get(Ze.__renderTarget),Tt=Ce.get(Yt.__renderTarget);fe.bindFramebuffer(B.READ_FRAMEBUFFER,Di.__webglFramebuffer),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Wt=0;Wt<ge;Wt++)bn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(E).__webglTexture,G,Xe+Wt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(O).__webglTexture,ue,Dt+Wt)),B.blitFramebuffer(Me,Ue,Me+_e,Ue+ce,Se,qe,Se+_e,qe+ce,B.DEPTH_BUFFER_BIT,B.NEAREST);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Ce.has(E)){let Ze=Ce.get(E),Yt=Ce.get(O);fe.bindFramebuffer(B.READ_FRAMEBUFFER,C),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let Di=0;Di<ge;Di++)bn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.__webglTexture,G,Xe+Di):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ze.__webglTexture,G),Zn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.__webglTexture,ue,Dt+Di):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Yt.__webglTexture,ue),G!==0?B.blitFramebuffer(Me,Ue,Me+_e,Ue+ce,Se,qe,Se+_e,qe+ce,B.COLOR_BUFFER_BIT,B.NEAREST):Zn?B.copyTexSubImage3D(be,ue,Se,qe,Dt+Di,Me,Ue,_e,ce):B.copyTexSubImage2D(be,ue,Se,qe,Me,Ue,_e,ce);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Zn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(be,ue,Se,qe,Dt,_e,ce,ge,ht,jt,pt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(be,ue,Se,qe,Dt,_e,ce,ge,ht,pt.data):B.texSubImage3D(be,ue,Se,qe,Dt,_e,ce,ge,ht,jt,pt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ue,Se,qe,_e,ce,ht,jt,pt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ue,Se,qe,pt.width,pt.height,ht,pt.data):B.texSubImage2D(B.TEXTURE_2D,ue,Se,qe,_e,ce,ht,jt,pt);fe.pixelStorei(B.UNPACK_ROW_LENGTH,li),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,$n),fe.pixelStorei(B.UNPACK_SKIP_ROWS,Qt),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,Mo),ue===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(be),fe.unbindTexture()},this.initRenderTarget=function(E){Ce.get(E).__webglFramebuffer===void 0&&Ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ne.setTextureCube(E,0):E.isData3DTexture?Ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ne.setTexture2DArray(E,0):Ne.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){z=0,k=0,Q=null,fe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};function to(n){return Number.isFinite(n)&&n>=25&&n<=75}function cl(n,e){return Math.tan(n*Math.PI/360)/Math.tan(e*Math.PI/360)}function hl(n,e){return{position:n.position.toArray(),target:e.target.toArray(),fov:n.fov}}function io(n,e,{position:t,target:i,fov:s}){e.target.fromArray(i),n.position.fromArray(t);let r=to(s)?s:42;r!==n.fov&&n.position.lerp(e.target,1-cl(r,n.fov)),e.update()}function ul(n,e,t){return!to(t)||n.fov===t?!1:(n.position.lerp(e.target,1-cl(n.fov,t)),n.fov=t,n.updateProjectionMatrix(),e.update(),!0)}var bf={type:"change"},bh={type:"start"},wf={type:"end"},dl=new Cn,Mf=new $t,Fy=Math.cos(70*Ks.DEG2RAD),Vt=new L,fi=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sh=1e-6,er=class extends kr{constructor(e,t=null){super(e,t),this.state=tt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nn.ROTATE,MIDDLE:Nn.DOLLY,RIGHT:Nn.PAN},this.touches={ONE:Fn.ROTATE,TWO:Fn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new gi,this._lastTargetPosition=new L,this._quat=new gi().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xs,this._sphericalDelta=new Xs,this._scale=1,this._panOffset=new L,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new L,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Oy.bind(this),this._onPointerDown=Uy.bind(this),this._onPointerUp=By.bind(this),this._onContextMenu=Xy.bind(this),this._onMouseWheel=Vy.bind(this),this._onKeyDown=Hy.bind(this),this._onTouchStart=Gy.bind(this),this._onTouchMove=Wy.bind(this),this._onMouseDown=zy.bind(this),this._onMouseMove=ky.bind(this),this._interceptControlDown=qy.bind(this),this._interceptControlUp=Yy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bf),this.update(),this.state=tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=fi:i>Math.PI&&(i-=fi),s<-Math.PI?s+=fi:s>Math.PI&&(s-=fi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Vt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(dl.origin.copy(this.object.position),dl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dl.direction))<Fy?this.object.lookAt(this.target):(Mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),dl.intersectPlane(Mf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sh||this._lastTargetPosition.distanceToSquared(this.target)>Sh?(this.dispatchEvent(bf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fi/60*this.autoRotateSpeed*e:fi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vt.copy(s).sub(this.target);let r=Vt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/t.clientHeight),this._rotateUp(fi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/t.clientHeight),this._rotateUp(fi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Uy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Oy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function By(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wf),this.state=tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function zy(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=tt.DOLLY;break;case Nn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=tt.ROTATE}break;case Nn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=tt.PAN}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(bh)}function ky(n){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Vy(n){this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE||(n.preventDefault(),this.dispatchEvent(bh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(wf))}function Hy(n){this.enabled!==!1&&this._handleKeyDown(n)}function Gy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Fn.ROTATE:if(this.enableRotate===!1){this.state=tt.NONE;break}this._handleTouchStartRotate(n),this.state=tt.TOUCH_ROTATE;break;case Fn.PAN:if(this.enablePan===!1){this.state=tt.NONE;break}this._handleTouchStartPan(n),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case Fn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=tt.TOUCH_DOLLY_PAN;break;case Fn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(bh)}function Wy(n){switch(this._trackPointer(n),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=tt.NONE}}function Xy(n){this.enabled!==!1&&n.preventDefault()}function qy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var fl=`
  float softHighlight(float shine, vec3 normal, vec3 light, vec3 viewer) {
    if (shine <= 0.) return 0.;
    vec3 halfDirection = light + viewer;
    float cosine = dot(normal, halfDirection) * inversesqrt(max(dot(halfDirection, halfDirection), .001));
    return .25 * shine * pow(max(cosine, 0.), 18.);
  }
`;var Mh=2146121005;function wh(n){let e=Math.imul(n^n>>>16,Mh);return(e^e>>>15)>>>0}var ps=10,Th=ps+4,Eh=ps+8,Tf=9e4;function Ef(n,e){let t=e?.[n.entityId],i=t?.attributes?.current_position,s=Number.isFinite(i)&&!["unavailable","unknown"].includes(t.state)?Math.max(0,Math.min(100,i))/100:n.defaultOpen;return Math.min(n.top-.035,n.sill+s*(n.top-n.sill))}var FE=new Be(16777215),UE=new Be("#9d9990");var ms=64,Ah=.0381,Rf=.12,$y=10,Zy=1600,ml=Zy/(4*Math.PI*$y);function Af(n){let e=Math.max(1e3,Math.min(4e4,n))/100,t=e<=66?255:329.6987*Math.pow(e-60,-.1332048),i=e<=66?99.4708*Math.log(e)-161.1196:288.1222*Math.pow(e-60,-.07551485),s=e>=66?255:e<=19?0:138.5177*Math.log(e-10)-305.0448;return[t,i,s].map(r=>Math.max(0,Math.min(255,r)))}function Rh(n,e,t){let i=e.always_on?{}:n?.attributes??{},s=e.on_states?.includes(n?.state)??n?.state==="on",r=e.always_on||s?Math.max(0,Math.min(1,(i.brightness??255)/255)):0,o=i.color_temp_kelvin,a=t??e.color_temp_kelvin,l=a||i.color_mode==="color_temp"&&o?Af(a??o):i.rgb_color??Af(o??3200);return{color:new Be().setRGB(l[0]/255,l[1]/255,l[2]/255,Ot),brightness:r}}var gn=`
  const vec3 luma = vec3(.2126, .7152, .0722);

  vec3 daylightSunColor(float elevation) {
    // Elevation is the vertical component of the sun direction. Keep
    // blue strongly attenuated near the horizon, then fade to neutral sun.
    const vec3 horizon = vec3(1., .28, .035);
    const vec3 golden = vec3(1., .69, .26);
    vec3 lowSun = mix(horizon, golden, smoothstep(0., .174, elevation));
    vec3 tint = mix(lowSun, vec3(1.), smoothstep(.174, .643, elevation));
    return tint / dot(tint, luma);
  }

  vec3 daylightSkyColor(float height, float cloud) {
    const vec3 horizon = vec3(.92, .95, 1.);
    const vec3 zenith = vec3(.70, .81, 1.);
    const vec3 greySky = vec3(.91, .94, .98);
    // On a horizontal surface the cosine-weighted mean of sqrt(y) is .8,
    // and the mean of y is 2/3.
    vec3 clearSky = mix(horizon, zenith, sqrt(height)) / dot(mix(horizon, zenith, .8), luma);
    vec3 overcast = greySky * (.65 + .35 * height) / ((.65 + .35 * 2. / 3.) * dot(greySky, luma));
    return mix(clearSky, overcast, cloud);
  }
`,tr=`
  vec3 skyBackground(float imageY, float rayY, float skyPower, float cloud) {
    vec3 gradient = mix(vec3(.012, .019, .030), vec3(.028, .042, .062), imageY);
    return gradient + .14 * skyPower * daylightSkyColor(max(0., -rayY), cloud);
  }
`;var xi=class extends Error{constructor(e,t){super(e,t),this.graphicsStartup=t?.graphicsStartup}};function Cf(n){if(!n)return"context-unavailable";if(n.isContextLost())return"context-lost";if(!n.getContextAttributes())return"missing-context-attributes";if(!n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT))return"missing-vertex-precision";if(!n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT))return"missing-fragment-precision"}function Ch(n){n&&!n.isContextLost()&&n.getExtension("WEBGL_lose_context")?.loseContext()}function gl(n=!1){let e={alpha:!1,antialias:n};try{return Pf(e)}catch(t){if(!(t instanceof xi)||t.graphicsStartup?.reason!=="context-lost")throw t;return Pf({...e,powerPreference:"high-performance"})}}function Pf(n){let e=document.createElement("canvas"),t,i,s=o=>{t=o.statusMessage||void 0};e.addEventListener("webglcontextcreationerror",s);try{i=e.getContext("webgl2",n)}catch(o){throw new xi("The browser could not start WebGL 2.",{cause:o,graphicsStartup:{reason:"get-context-threw",errorName:o?.name,browserStatus:t}})}finally{e.removeEventListener("webglcontextcreationerror",s)}let r=Cf(i);if(r)throw Ch(i),new xi("The browser could not start WebGL 2.",{graphicsStartup:{reason:r,browserStatus:t}});try{return new rl({canvas:e,context:i,...n})}catch(o){let a=Cf(i);throw Ch(i),a?new xi("The graphics context was lost during startup.",{cause:o,graphicsStartup:{reason:a,errorName:o.name}}):o}}function no(n){let{domElement:e}=n;n.dispose(),Ch(n.getContext()),e.remove(),e.width=e.height=1}function vl(n,e,t){let i=!1;function s(a){i||(i=!0,t(!0,a))}let r=a=>{a.preventDefault(),s(a.statusMessage||void 0)},o=()=>{i=!1,t(!1)};return n.addEventListener("webglcontextlost",r),n.addEventListener("webglcontextrestored",o),{get lost(){return i},checkLoss(){return!i&&e.isContextLost()&&s(),i},dispose(){n.removeEventListener("webglcontextlost",r),n.removeEventListener("webglcontextrestored",o)}}}function If(n,e=0,{tracePasses:t=!1,sampleCooldownMs:i=0}={}){let a,l,c,h,d,u=!1,f=0,p={fences:0,released:0,polls:0,pendingPolls:0,pacingDeferrals:0,completions:0,fenceMs:0,longestFenceMs:0,stalls:0};i>0&&Object.assign(p,{sampleCooldownMs:i,sampleCooldowns:0});let _=[],g,m=!1,v=0,S,y,b;function w(N){return N===n.ALREADY_SIGNALED||N===n.CONDITION_SATISFIED?"signaled":N===n.TIMEOUT_EXPIRED?"pending":N===n.WAIT_FAILED?"wait-failed":"unknown"}function x(){if(!(n.isContextLost()||!_.some(N=>N.sync&&N.status!=="signaled"))){b=Date.now();for(let N of _)N.sync&&N.status!=="signaled"&&!n.isContextLost()&&(N.status=w(n.clientWaitSync(N.sync,0,0)))}}function M(){return _.map(({pass:N,status:z})=>({pass:N,status:z}))}function P(N,z){x();let k=n.isContextLost(),Q=M();return{waitedMs:Math.round(z),contextLost:k,finalFence:w(N),passes:Q}}function A(N){if(!t){p.passFailure??={reason:N,contextLost:n.isContextLost(),submitted:!!a,waitMs:a?Math.round(performance.now()-l):void 0};return}if(!_.length&&p.passFailure)return;let z=M(),k=z.filter(Q=>Q.status!=="signaled"&&Q.status!=="returned");p.passFailure={reason:N,contextLost:n.isContextLost(),batch:_.length?v+ +!a:void 0,submitted:!!a,waitMs:a?Math.round(performance.now()-l):void 0,lastPassPollAt:b,lastConfirmedPass:z.findLast(Q=>Q.status==="signaled")?.pass??S?.passes.findLast(Q=>Q.status==="signaled")?.pass,firstUnconfirmedPass:k[0]?.pass,unconfirmedPasses:k,passes:z,lastCompletedBatch:S,lastUnfencedBatch:y}}function R(){if(_.length&&!n.isContextLost())for(let{sync:N}of _)N&&n.deleteSync(N);_.length=0,b=void 0}function I(){if(n.isContextLost())throw new xi("The graphics context stopped.");u=!0,f=performance.now()+80}return{get pending(){return!!a},get stats(){return{...p,paced:u,pending:!!a,...t?{passTracing:!0,lastCompletedBatch:S,pendingPasses:M()}:{}}},get paced(){return u},setPassTracing(N){t!==N&&(R(),t=N)},get beginPass(){return t?U:void 0},get checkpoint(){return t?C:void 0},captureFailure:A,ready(){let N=performance.now();if(N<f)return t&&a&&x(),p.pacingDeferrals++,!1;if(!a)return!0;let z=N-l;p.polls++;let k=n.clientWaitSync(a,0,0);if(k===n.WAIT_FAILED&&p.completions&&!m&&z<4e3&&!n.isContextLost()){let J=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);if(J)return n.deleteSync(a),p.released++,a=J,p.fences++,p.fenceRetries=(p.fenceRetries??0)+1,m=!0,n.flush(),!1}if(k===n.TIMEOUT_EXPIRED&&z<4e3)return t&&x(),t&&z>=250&&!g&&(g=P(k,z),p.fenceTrace={submission:p.fences,firstSlowPoll:g}),p.pendingPolls++,!1;if(k===n.TIMEOUT_EXPIRED||k===n.WAIT_FAILED)t&&(p.fenceTrace={submission:p.fences,firstSlowPoll:g,terminalPoll:P(k,z)}),A(k===n.TIMEOUT_EXPIRED?"fence-timeout":"fence-wait-failed");else if(t&&w(k)==="signaled"&&_.length){for(let J of _)J.sync&&(J.status="signaled");S={batch:v,passes:M()}}R(),n.deleteSync(a),p.released++,a=null;let Q=h,W=d;if(h=null,k===n.TIMEOUT_EXPIRED)throw p.stalls++,p.stallWaitMs=z,new xi("The graphics queue stopped responding.");if(k===n.WAIT_FAILED){if(p.completions)throw new xi("The graphics queue could not confirm the last draw.");return I(),!1}return p.completions++,p.fenceMs+=z,p.longestFenceMs=Math.max(p.longestFenceMs,z),Q?.(z),Q&&W>0?(f=N+W,p.sampleCooldowns++,!1):!0},submitted(N,z=!1){if(g=void 0,m=!1,p.fenceTrace&&delete p.fenceTrace,p.passFailure&&!n.isContextLost()&&delete p.passFailure,u||(a=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0)),!a){if(p.completions)throw A(n.isContextLost()?"context-lost":"fence-unavailable"),R(),new xi("The graphics queue could not track the last draw.");n.isContextLost()&&A("context-lost"),t&&_.length&&(y={batch:v+1,passes:M()}),v++,R(),I();return}v++,p.fences++,h=N,l=performance.now(),d=z?0:i,f=l+(z?0:e),n.flush()},pause(){c??=performance.now()},resume(){c!=null&&(a&&(l+=performance.now()-c),f=0,c=null)},reset(){R(),a&&!n.isContextLost()&&(n.deleteSync(a),p.released++),a=null,h=null,f=0}};function U(N){n.isContextLost()||_.push({pass:N,status:"started"})}function C(N,z=!1){if(n.isContextLost()){A("context-lost");return}(_.at(-1)?.pass!==N||_.at(-1).status!=="started")&&U(N);let k=_.at(-1);z?k.status="returned":(k.sync=u?null:n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),k.status=k.sync?"unpolled":"unavailable")}}var Df=32,Jy=16,Ky=12e5,Ph=128;function Ih(n,e,t=0){let i=e?.vertexBytes??n.byteLength,s=e?.maskWords??1,r=Df+4*(s-1),o=Jy+8*(s-1),a=i/r,l=e?.ranges.filter((w,x)=>x===0||(x-1)%2===(t>>>Math.floor((x-1)/2)&1))??[[0,a]],c=l.reduce((w,[,x])=>w+x,0);if(![1,2].includes(s)||!Number.isInteger(a)||!c||c%3!==0||c>Ky*3||i>n.byteLength||(n.byteLength-i)%o)throw new Error("The mobile floor mesh has an invalid size.");let h=new DataView(n),d=new Float32Array(c*3),u=new Int8Array(c*3),f=new Uint8Array(c),p=new Float32Array(c*3),_=new Uint32Array(c*2),g=new Float32Array(c*3),m=new Be,v=e?new Uint32Array(a*s):null;for(let w=i;w<n.byteLength;w+=o){let x=h.getUint32(w,!0),M=h.getUint32(w+4,!0),P=w+8+4*s*(t>>>M&1);for(let A=0;A<s;A++)v[x*s+A]|=h.getUint32(P+4*A,!0)}let S=0;for(let[w,x]of l)for(let M=w;M<w+x;M++,S++){let P=M*r;for(let A=0;A<3;A++)d[S*3+A]=h.getFloat32(P+A*4,!0),u[S*3+A]=h.getInt8(P+12+A);f[S]=h.getUint8(P+15),m.setHex(h.getUint32(P+16)>>>8).toArray(p,S*3),g[S*3+2]=h.getUint8(P+19),_[S*2]=h.getUint32(P+20,!0)&~(v?.[M*s]??0),s===2&&(_[S*2+1]=h.getUint32(P+Df,!0)&~v[M*2+1]),g[S*3]=h.getFloat32(P+24,!0),g[S*3+1]=h.getFloat32(P+28,!0)}let y=new si;y.setAttribute("position",new ut(d,3)),y.setAttribute("normal",new ut(u,3,!0)),y.setAttribute("color",new ut(p,3)),y.setAttribute("surfaceShine",new ut(f,1,!0)),y.setAttribute("surfaceUV",new ut(g,3));let b=new ut(_,2);return b.gpuType=$i,y.setAttribute("lightMask",b),y.computeBoundingBox(),y}var Nf=.03,Lf=.1;function jy(n,e,t){let{min:i,max:s}=e,{x:r,y:o,z:a}=t,l=r*((i.x+s.x)/2-n.position.x)+o*((i.y+s.y)/2-n.position.y)+a*((i.z+s.z)/2-n.position.z),c=(Math.abs(r)*(s.x-i.x)+Math.abs(o)*(s.y-i.y)+Math.abs(a)*(s.z-i.z))/2,h=Math.max(Nf,l-c-Lf),d=Math.max(h+1,l+c+Lf);n.near===h&&n.far===d||(n.near=h,n.far=d,n.updateProjectionMatrix())}var Qy=`
  in uvec2 lightMask;
  in vec3 surfaceUV;
  in float surfaceShine;
  uniform vec3 lightPosition[${ms}];
  uniform vec3 lightEnergy[${ms}];
  uniform int lightCount;
  uniform int activeLightSlots[${ms}];
  uniform vec3 sunDirection;
  uniform float sunPower;
  uniform float skyPower;
  uniform float cloud;
  uniform float backFaceDepthBias;
  flat out float textureSlot;
  out vec2 textureUV;
  out vec3 radiance;
  out vec3 highlights;
  out float height;

  ${fl}
  ${gn}

  void main() {
    textureSlot = surfaceUV.z;
    height = position.y;
    textureUV = surfaceUV.xy;
    vec3 n = normalize(normal);
    // Keep the shape legible after dark and shade vertical faces differently.
    vec3 illumination = vec3(.105) * (.72 + .28 * n.y);
    // The vertex view approximates sky view and direct sun visibility.
    illumination += daylightSkyColor(max(n.y, 0.), cloud) * skyPower * (.38 + .62 * max(n.y, 0.));
    vec3 viewer = normalize(cameraPosition - position);
    vec3 sunlight = daylightSunColor(sunDirection.y) * sunPower * .15 * max(dot(n, sunDirection), 0.);
    illumination += sunlight;
    highlights = sunlight * softHighlight(surfaceShine, n, sunDirection, viewer);
    for (int i = 0; i < lightCount; i++) {
      int slot = activeLightSlots[i];
      if ((lightMask[slot / 32] & (1u << uint(slot % 32))) == 0u) continue;
      vec3 energy = lightEnergy[slot];
      vec3 delta = lightPosition[slot] - position;
      float distanceSquared = dot(delta, delta);
      vec3 direction = delta * inversesqrt(max(distanceSquared, .001));
      float incidence = max(dot(n, direction), 0.);
      vec3 incident = energy * incidence * .62 / (.28 + distanceSquared);
      illumination += incident;
      highlights += incident * softHighlight(surfaceShine, n, direction, viewer);
    }
    radiance = color * illumination;
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.);
    gl_Position = projectionMatrix * viewPosition;
    // Some OBJ surfaces have two coincident sides. Let the side facing the
    // camera win the depth test without removing genuinely two-sided geometry.
    if (dot(normalMatrix * n, viewPosition.xyz) > 0.) {
      gl_Position.z += backFaceDepthBias * gl_Position.w;
    }
  }
`,eS=`
  uniform sampler2D atlas;
  uniform float exposure;
  uniform bool hasAtlas;
  uniform vec2 atlasGrid;
  uniform float atlasInset;
  flat in float textureSlot;
  in vec2 textureUV;
  in vec3 radiance;
  in vec3 highlights;
  in float height;
  uniform float shadeBottoms[${16}];
  out vec4 outputColor;
  void main() {
    vec3 shaded = radiance;
    if (textureSlot > ${Ph}.) {
      if (height < shadeBottoms[int(textureSlot) - ${Ph+1}]) discard;
    } else if (hasAtlas && textureSlot > 0.) {
      float slot = textureSlot - 1.;
      vec2 tile = vec2(mod(slot, atlasGrid.x), floor(slot / atlasGrid.x));
      vec2 scale = (1. - 2. * atlasInset) / atlasGrid;
      vec2 sampleUV = (tile + atlasInset) / atlasGrid + fract(textureUV) * scale;
      // Derivatives come from unwrapped UVs. Limit the mip footprint to the
      // padded border so no adjacent material leaks into the sample.
      vec2 limit = 4. / vec2(textureSize(atlas, 0));
      shaded *= textureGrad(atlas, sampleUV,
        clamp(dFdx(textureUV) * scale, -limit, limit),
        clamp(dFdy(textureUV) * scale, -limit, limit)).rgb;
    }
    shaded = (shaded + highlights) * exposure;
    outputColor = linearToOutputTexel(vec4(shaded / (vec3(.65) + shaded), 1.));
  }
`,xl=class{constructor(e,t,i,s=!1,r=48){this.container=e,this.onError=t,this.active=!0,this.maxPixels=s?24e4:32e4,this.renderer=gl(!s),this.renderer.setPixelRatio(1),this.renderer.debug.onShaderError=()=>queueMicrotask(()=>{!this.disposed&&!this.renderer.getContext().isContextLost()&&t(new Error("The browser could not compile the raster 3D shader."))});let o=this.renderer.getContext();this.canvas=this.renderer.domElement,this.canvas.setAttribute("aria-label","Interactive 3D house. Drag to orbit, pinch to zoom, or drag with two fingers to pan."),this.canvas.style.width=this.canvas.style.height="100%",this.graphics=vl(this.canvas,o,l=>{l?(cancelAnimationFrame(this.pending),this.pending=0):(this.resize(),this.draw()),i(l)}),e.append(this.canvas),this.camera=new Zt(r,1,Nf,200),this.viewDirection=new L,this.controls=new er(this.camera,this.canvas),this.controls.maxPolarAngle=Math.PI*.495,this.controls.minDistance=.6,this.controls.maxDistance=130,this.controls.addEventListener("change",()=>this.draw()),this.scene=new is,this.scene.background=new Be("#101923"),this.floors=new Map,this.depthBounds=new je;let a=Math.min(24,o.getParameter(o.DEPTH_BITS)||16);this.uniforms={backFaceDepthBias:{value:8/(2**a-1)},sunDirection:{value:new L(0,-1,0)},sunPower:{value:0},skyPower:{value:0},cloud:{value:0},exposure:{value:1},shadeBottoms:{value:new Float32Array(16)}},this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.resize()}setActive(e){if(e!==this.active){if(this.active=e,!e){cancelAnimationFrame(this.pending),this.pending=0;return}this.graphics.checkLoss()||(this.resize(),this.scheduleFrame())}}addFloor(e,t,i,s){let r=new Mt({uniforms:{...this.uniforms,lightPosition:{value:Array.from({length:ms},()=>new L)},lightEnergy:{value:Array.from({length:ms},()=>new L)},lightCount:{value:0},activeLightSlots:{value:new Int32Array(ms)},atlas:{value:i??null},hasAtlas:{value:!!i},atlasGrid:{value:new ye(s?.columns??1,s?.rows??1)},atlasInset:{value:s?s.gutter/s.size:0}},glslVersion:ds,vertexColors:!0,side:ri,vertexShader:Qy,fragmentShader:eS}),o=new Bt(t,r);o.visible=!1,this.floors.set(e,o),this.scene.add(o)}replaceFloorGeometry(e,t){let i=this.floors.get(e);i.geometry.dispose(),i.geometry=t,this.draw()}removeFloor(e){let t=this.floors.get(e),i=t.material.uniforms.atlas.value;i?.dispose(),i?.image.close?.(),t.geometry.dispose(),t.material.dispose(),this.scene.remove(t),this.floors.delete(e)}selectFloor(e,t){for(let[i,s]of this.floors)s.visible=e.includes(i);this.selectedFloor=e.at(-1),t?this.restoreCameraPose(t):this.view("perspective")}cameraPose(){return hl(this.camera,this.controls)}restoreCameraPose(e){this.fittedView=null,io(this.camera,this.controls,e),this.draw()}setFieldOfView(e){ul(this.camera,this.controls,e)&&this.draw()}view(e){let t=this.floors.get(this.selectedFloor);if(!t)return;this.fittedView=e;let i=e==="top",s=i?t.geometry.boundingBox:this.visibleBounds(),{min:r,max:o}=s,a=s.getCenter(this.controls.target),l=new L().subVectors(o,r),c=l.x>=l.z,h=(i?new L(0,1,.001):new L(c?.94:.48,.95,c?.48:.94)).normalize(),d=new L(0,1,0).cross(h).normalize(),u=h.clone().cross(d),f=Math.tan(Ks.degToRad(this.camera.fov/2)),p=f*this.camera.aspect,_=0;for(let g of[r.x,o.x])for(let m of[r.y,o.y])for(let v of[r.z,o.z]){let S=new L(g,m,v).sub(a),y=Math.max(Math.abs(S.dot(d))/p,Math.abs(S.dot(u))/f);_=Math.max(_,S.dot(h)+1.07*y)}this.camera.position.copy(a).addScaledVector(h,_),this.controls.update(),this.draw()}visibleBounds(){this.depthBounds.makeEmpty();for(let e of this.floors.values())e.visible&&this.depthBounds.union(e.geometry.boundingBox);return this.depthBounds}setShadeBottoms(e){this.uniforms.shadeBottoms.value.set(e),this.draw()}setLights(e,t){let{uniforms:i}=this.floors.get(e).material,s=0;t.forEach(({position:r,color:o,power:a},l)=>{a<=0||(i.activeLightSlots.value[s++]=l,i.lightPosition.value[l].fromArray(r),i.lightEnergy.value[l].set(o.r*a,o.g*a,o.b*a))}),i.lightCount.value=s,this.draw()}setExposure(e){this.uniforms.exposure.value=2**e,this.draw()}setDaylight({direction:e,sunPower:t,skyPower:i,cloud:s}){this.uniforms.sunDirection.value.fromArray(e),this.uniforms.sunPower.value=t,this.uniforms.skyPower.value=i,this.uniforms.cloud.value=s,this.draw()}resize(){let e=this.container.clientWidth,t=this.container.clientHeight;if(!this.active||this.graphics.lost||!e||!t||e===this.viewportWidth&&t===this.viewportHeight)return;this.viewportWidth=e,this.viewportHeight=t;let i=Math.min(1,720/e,620/t,Math.sqrt(this.maxPixels/(e*t)));this.renderer.setSize(Math.max(1,Math.round(e*i)),Math.max(1,Math.round(t*i)),!1);let s=e/t,r=Math.abs(s-this.camera.aspect)>.05;this.camera.aspect=s,this.camera.updateProjectionMatrix(),r&&this.fittedView&&this.view(this.fittedView),this.draw()}draw(){this.needsFrame=!0,this.scheduleFrame()}scheduleFrame(){this.pending||this.disposed||this.graphics.lost||!this.active||!this.needsFrame||document.hidden||(this.pending=requestAnimationFrame(()=>{if(this.pending=0,!(document.hidden||this.disposed||!this.active||this.graphics.checkLoss())){this.needsFrame=!1;try{let e=this.visibleBounds();if(!e.isEmpty()){let t=this.viewDirection.subVectors(this.controls.target,this.camera.position).normalize();jy(this.camera,e,t)}this.renderer.render(this.scene,this.camera)}catch(e){this.graphics.checkLoss()||this.onError(e)}}}))}dispose(){this.disposed=!0,cancelAnimationFrame(this.pending),this.resizeObserver.disconnect(),this.graphics.dispose(),this.controls.dispose();for(let e of this.floors.keys())this.removeFloor(e);no(this.renderer)}};var ir=Object.freeze({lite:"Raster 3D",tracer:"Ray-traced 3D"});function Ff(n,e){return n.userAgentData?.mobile===!0||/Android|iPhone|iPad|iPod/i.test(n.userAgent)||n.platform==="MacIntel"&&n.maxTouchPoints>1||e}function Uf(n,e){return Object.hasOwn(ir,n)?n:Object.hasOwn(ir,e)?e:"tracer"}function Of(n,e){let t=typeof IntersectionObserver>"u",i=!0,s,r=new Set;function o(){let h=t&&i&&!document.hidden;if(h!==s&&(s=h,e(s),s))for(let d of r)d()}let a=t?null:new IntersectionObserver(([h])=>{t=h.isIntersecting&&h.intersectionRect.width>0&&h.intersectionRect.height>0,o()});a?.observe(n);let l=()=>{i=!1,o()},c=()=>{i=!0,o()};return window.addEventListener("pagehide",l),window.addEventListener("pageshow",c),document.addEventListener("visibilitychange",o),o(),{async whenActive(h){s||h.aborted||await new Promise(d=>{function u(){r.delete(u),h.removeEventListener("abort",u),d()}r.add(u),h.addEventListener("abort",u,{once:!0})})},dispose(){a?.disconnect(),window.removeEventListener("pagehide",l),window.removeEventListener("pageshow",c),document.removeEventListener("visibilitychange",o);for(let h of r)h()}}}function nr(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function zf(n){let e=nr(n);return typeof e?.levelId!="string"?null:e.mode==="plan"?{...e,mode:"tracer"}:Object.hasOwn(ir,e.mode)?e:null}function Bf(n){return Array.isArray(n)&&n.length===3&&n.every(Number.isFinite)}function Dh(n){if(!Bf(n?.position)||!Bf(n.target))return!1;let e=Math.hypot(...n.position.map((t,i)=>t-n.target[i]));return e>0&&Number.isFinite(e)}function kf(n,e){let t=nr(`${n}:camera`);if(Dh(t))return t;if(!e)return null;let i=e.mode==="lite"?["lite","tracer"]:["tracer","lite"];for(let s of i){let r=nr(`${n}:${s}:${e.levelId}`);if(Dh(r))return r}return null}function Vf(n,e,t,i){try{Dh(i)&&localStorage.setItem(`${n}:camera`,JSON.stringify(i)),localStorage.setItem(n,JSON.stringify({mode:e,levelId:t}))}catch{}}function Hf(n,e){return Object.fromEntries(["progressiveCamera","showCeilingUndersides","roomLocalUpdates","guidedSkylight","cachedSkylight"].map(i=>{let s=typeof e?.[i]=="boolean"?e[i]:n?.[i];return[i,s!==!1]}))}function Gf(n){let e=nr(`${n}:render-experiments`);return{rasterPreview:e?.rasterPreview===!0,gpuPassTrace:e?.gpuPassTrace===!0}}function Wf(n,e){try{localStorage.setItem(`${n}:render-experiments`,JSON.stringify(e))}catch{}}function Xf(n){let e=nr(`${n}:field-of-view`);return to(e)?e:48}function qf(n,e){if(to(e))try{localStorage.setItem(`${n}:field-of-view`,JSON.stringify(e))}catch{}}function Yf(n){let e=nr(`${n}:resolution`);return[1,2,3].includes(e)?e:1}function $f(n,e){try{localStorage.setItem(`${n}:resolution`,JSON.stringify(e))}catch{}}var _i=Uint8Array,sr=Uint16Array,tS=Int32Array,Zf=new _i([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Jf=new _i([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),iS=new _i([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Kf=function(n,e){for(var t=new sr(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new tS(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},jf=Kf(Zf,2),Qf=jf.b,nS=jf.r;Qf[28]=258,nS[258]=28;var ep=Kf(Jf,0),sS=ep.b,lA=ep.r,Fh=new sr(32768);for(it=0;it<32768;++it)vn=(it&43690)>>1|(it&21845)<<1,vn=(vn&52428)>>2|(vn&13107)<<2,vn=(vn&61680)>>4|(vn&3855)<<4,Fh[it]=((vn&65280)>>8|(vn&255)<<8)>>1;var vn,it,ro=(function(n,e,t){for(var i=n.length,s=0,r=new sr(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new sr(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new sr(1<<e);var l=15-e;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=e-n[s],d=o[n[s]-1]++<<h,u=d|(1<<h)-1;d<=u;++d)a[Fh[d]>>l]=c}else for(a=new sr(i),s=0;s<i;++s)n[s]&&(a[s]=Fh[o[n[s]-1]++]>>15-n[s]);return a}),oo=new _i(288);for(it=0;it<144;++it)oo[it]=8;var it;for(it=144;it<256;++it)oo[it]=9;var it;for(it=256;it<280;++it)oo[it]=7;var it;for(it=280;it<288;++it)oo[it]=8;var it,tp=new _i(32);for(it=0;it<32;++it)tp[it]=5;var it;var rS=ro(oo,9,1);var oS=ro(tp,5,1),Lh=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},zi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Nh=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},aS=function(n){return(n+7)/8|0},lS=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new _i(n.subarray(e,t))};var cS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ki=function(n,e,t){var i=new Error(e||cS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ki),!t)throw i;return i},hS=function(n,e,t,i){var s=n.length,r=i?i.length:0;if(!s||e.f&&!e.l)return t||new _i(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new _i(s*3));var c=function(Ae){var Ge=t.length;if(Ae>Ge){var rt=new _i(Math.max(Ge*2,Ae));rt.set(t),t=rt}},h=e.f||0,d=e.p||0,u=e.b||0,f=e.l,p=e.d,_=e.m,g=e.n,m=s*8;do{if(!f){h=zi(n,d,1);var v=zi(n,d+1,3);if(d+=3,v)if(v==1)f=rS,p=oS,_=9,g=5;else if(v==2){var w=zi(n,d,31)+257,x=zi(n,d+10,15)+4,M=w+zi(n,d+5,31)+1;d+=14;for(var P=new _i(M),A=new _i(19),R=0;R<x;++R)A[iS[R]]=zi(n,d+R*3,7);d+=x*3;for(var I=Lh(A),U=(1<<I)-1,C=ro(A,I,1),R=0;R<M;){var N=C[zi(n,d,U)];d+=N&15;var S=N>>4;if(S<16)P[R++]=S;else{var z=0,k=0;for(S==16?(k=3+zi(n,d,3),d+=2,z=P[R-1]):S==17?(k=3+zi(n,d,7),d+=3):S==18&&(k=11+zi(n,d,127),d+=7);k--;)P[R++]=z}}var Q=P.subarray(0,w),W=P.subarray(w);_=Lh(Q),g=Lh(W),f=ro(Q,_,1),p=ro(W,g,1)}else ki(1);else{var S=aS(d)+4,y=n[S-4]|n[S-3]<<8,b=S+y;if(b>s){l&&ki(0);break}a&&c(u+y),t.set(n.subarray(S,b),u),e.b=u+=y,e.p=d=b*8,e.f=h;continue}if(d>m){l&&ki(0);break}}a&&c(u+131072);for(var J=(1<<_)-1,ee=(1<<g)-1,xe=d;;xe=d){var z=f[Nh(n,d)&J],Ee=z>>4;if(d+=z&15,d>m){l&&ki(0);break}if(z||ki(2),Ee<256)t[u++]=Ee;else if(Ee==256){xe=d,f=null;break}else{var $=Ee-254;if(Ee>264){var R=Ee-257,se=Zf[R];$=zi(n,d,(1<<se)-1)+Qf[R],d+=se}var ve=p[Nh(n,d)&ee],we=ve>>4;ve||ki(3),d+=ve&15;var W=sS[we];if(we>3){var se=Jf[we];W+=Nh(n,d)&(1<<se)-1,d+=se}if(d>m){l&&ki(0);break}a&&c(u+131072);var de=u+$;if(u<W){var Ie=r-W,xt=Math.min(W,de);for(Ie+u<0&&ki(3);u<xt;++u)t[u]=i[Ie+u]}for(;u<de;++u)t[u]=t[u-W]}}e.l=f,e.p=xe,e.b=u,e.f=h,f&&(h=1,e.m=_,e.d=p,e.n=g)}while(!h);return u!=t.length&&o?lS(t,0,u):t.subarray(0,u)};var uS=new _i(0);var dS=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ki(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},fS=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function ip(n,e){var t=dS(n);return t+8>n.length&&ki(6,"invalid gzip data"),hS(n.subarray(t,-8),{i:2},e&&e.out||new _i(fS(n)),e&&e.dictionary)}var pS=typeof TextDecoder<"u"&&new TextDecoder,mS=0;try{pS.decode(uS,{stream:!0}),mS=1}catch{}async function _l(n){if(typeof DecompressionStream=="function"&&n.body)return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let e=ip(new Uint8Array(await n.arrayBuffer()));return e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer:e.slice().buffer}var yl=class{constructor(e,t){this.key=e,this.build=t,this.session=Date.now(),this.nextSample=0,this.samples=[],this.graphicsFailures=[];try{let i=JSON.parse(localStorage.getItem(e));Array.isArray(i)&&(this.samples=i.slice(-144));let s=JSON.parse(localStorage.getItem(`${e}:graphics-failures`));Array.isArray(s)&&(this.graphicsFailures=s.slice(-8))}catch{}}tick(e){performance.now()>=this.nextSample&&this.record("sample",e)}record(e,t,i){this.nextSample=performance.now()+5e3;let s={at:Date.now(),session:this.session,event:e,build:this.build,modelRevision:this.modelRevision,rayMode:this.rayMode,rayTest:this.rayTest,...t(),detail:i};this.samples.push(s),this.samples.length>144&&this.samples.shift();let r=(e==="context-lost"||e==="error")&&s.gpuQueue?.passFailure;if(r){let{at:o,session:a,build:l,modelRevision:c,width:h,height:d,lastReset:u,lastSubmission:f}=s;this.graphicsFailures.push({at:o,session:a,build:l,modelRevision:c,event:e,detail:i,width:h,height:d,lastReset:u,lastSubmission:f,...r}),this.graphicsFailures.length>8&&this.graphicsFailures.shift()}try{r&&localStorage.setItem(`${this.key}:graphics-failures`,JSON.stringify(this.graphicsFailures)),localStorage.setItem(this.key,JSON.stringify(this.samples))}catch{}}report({testsOnly:e=!1}={}){let t=e?this.testSamples():this.samples.slice(),i=e?this.graphicsFailures.filter(s=>t.some(r=>r.at===s.at&&r.session===s.session)):this.graphicsFailures.slice();return{schema:1,userAgent:globalThis.navigator?.userAgent,samples:t,graphicsFailures:i}}testSamples(){let e=new Map;for(let t of this.samples){if(!t.rayTest||t.build!==this.build||t.modelRevision!==this.modelRevision)continue;e.get(t.rayTest)?.session!==t.session&&e.set(t.rayTest,{session:t.session,events:[]});let i=e.get(t.rayTest);t.event==="sample"?i.latestSample=t:t.event!=="dispose"&&i.events.push(t)}return[...e.values()].flatMap(({events:t,latestSample:i})=>i?[...t,i]:t).sort((t,i)=>t.at-i.at)}};var gS=new Set([16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576,32768,49152]);function vS(n){return gS.has(n)}function xS(n,e){for(let t=e-1;t>0;t--){let i=Math.floor(Math.random()*(t+1)),s=n[t];n[t]=n[i],n[i]=s}}var bl=class{constructor(e,t,i=!0){this.prioritizeNoise=i,this.columns=Math.ceil(e/16),this.rows=Math.ceil(t/16);let s=this.columns*this.rows;this.counts=new Uint32Array(s),this.coverage=new Uint8Array(s),this.stable=new Uint8Array(s),this.order=new Uint32Array(s),this.noise=new Uint16Array(s),this.next=new Uint32Array(s+1);let r=i?513:1;this.first=new Uint32Array(r),this.last=new Uint32Array(r),this.batch=new Uint32Array(s),this.reset()}reset(e=!0,t=e?65536:8,i,s=0,r,o){let a=this.adaptive===e;this.adaptive=e,this.sampleLimit=t,this.minSamples=s,this.stable.fill(0),this.retainedTiles=0,this.deferredCount=0,o&&(this.deferred??=new Uint32Array(this.counts.length)),this.freshGoal=Math.min(t,s),this.freshRemaining=0;let l=this.order;this.length=0;for(let c=0;c<l.length;c++){if(!i?.[c]&&o?.[c]&&this.counts[c]>0){if(this.coverage[c]===255){this.retainedTiles++;continue}if(a&&this.counts[c]<t){this.retainedTiles++,this.coverage[c]=253,this.deferred[this.deferredCount++]=c;continue}}this.counts[c]=0,this.coverage[c]=i?.[c]?254:0,i?.[c]||(l[this.length++]=c)}this.rebuildOrder(this.length,r),this.deferredCount&&this.freshGoal&&(this.freshRemaining=this.length),this.deferredCount&&!this.freshRemaining&&this.resumeRetained(),this.batchSize=0,this.probe=!1}reconsider(){if(this.adaptive){if(this.batchSize)throw new Error("Resolve the current tile batch before reconsidering it.");this.deferredCount=0,this.freshRemaining=0,this.length=0,this.stable.fill(0);for(let e=0;e<this.counts.length;e++)this.coverage[e]===254||this.counts[e]>=this.sampleLimit||(this.coverage[e]===255&&(this.coverage[e]=3),this.order[this.length++]=e);this.rebuildOrder(this.length)}}rebuildOrder(e,t){this.first.fill(0),this.length=0,this.highest=0;let i=this.prioritizeNoise&&t;this.influencePending=i?e:0,this.noise.fill(this.prioritizeNoise&&this.adaptive?256:0),xS(this.order,e);for(let s=0;s<e;s++){let r=this.order[s];i&&(this.noise[r]=257+t[r]),this.enqueue(r)}}enqueue(e){let t=this.noise[e],i=e+1;this.first[t]?this.next[this.last[t]]=i:this.first[t]=i,this.last[t]=i,this.next[i]=0,this.highest=Math.max(this.highest,t),this.length++}dequeue(){for(;!this.first[this.highest];)this.highest--;let e=this.first[this.highest];return this.first[this.highest]=this.next[e],this.length--,e-1}resumeRetained(){for(let e=0;e<this.deferredCount;e++)this.enqueue(this.deferred[e]);this.deferredCount=0}get active(){return this.length+this.batchSize+this.deferredCount}take(e,t){if(this.batchSize)throw new Error("The previous tile batch is still pending.");this.batchSize=Math.min(t,this.length),this.probe=!1;for(let i=0;i<this.batchSize;i++){let s=this.dequeue();this.batch[i]=s;let r=this.counts[s],o=this.adaptive&&vS(r+1);e[4*i]=s%this.columns,e[4*i+1]=Math.floor(s/this.columns),e[4*i+2]=r,e[4*i+3]=Number(o),this.probe||=o}return this.batchSize}present(){let e=!1;for(let t=0;t<this.batchSize;t++){let i=this.batch[t],s=++this.counts[i],r=Math.min(s,3);r<=this.coverage[i]||(this.coverage[i]=r,e=!0)}return e}complete(e,t){let i=!1;for(let s=0;s<this.batchSize;s++){let r=this.batch[s],o=this.counts[r];this.noise[r]>=257&&(this.noise[r]=this.adaptive?256:0,this.influencePending--),this.freshRemaining&&o===this.freshGoal&&this.freshRemaining--;let a=o>=this.sampleLimit;if(e[4*s+3]){let l=t[4*s];this.prioritizeNoise&&o>=this.minSamples&&(this.noise[r]=l),this.stable[r]=l<=2?this.stable[r]+1:0,a||=o>=this.minSamples&&this.stable[r]>=2}a?(this.coverage[r]=255,i=!0):this.enqueue(r)}return this.deferredCount&&!this.freshRemaining&&this.resumeRetained(),this.batchSize=0,i}};function _S(n,e){let t=0;for(let i=1/e;n>0;i/=e)t+=n%e*i,n=Math.floor(n/e);return t}var Uh=128,Sl=[2,3,5,7,11,13,17,19];function np(){let n=new Float32Array(65536*Sl.length);for(let e=0;e<65536;e++)for(let t=0;t<Sl.length;t++){let i=t<2?.5:0;n[e*Sl.length+t]=_S(e+1,Sl[t])-i}return n}var Ml=12,wl=24,op=Math.ceil(Math.log2(wl)),ap=Math.log2(65536),lp=[[36,90,235],[25,195,184],[255,218,45],[240,30,43]],cp=`linear-gradient(to right, ${lp.map(n=>`rgb(${n.join(",")})`).join(", ")})`,[SS,sp,rp,bS]=lp.map(n=>`vec3(${n.map(e=>`${e}.`).join(", ")}) / 255.`),hp=`
  vec3 sampleHeatColor(float count, float redExponent) {
    const float blueExponent = log2(${wl}.);
    float band = 3. * clamp((log2(max(1., count)) - blueExponent) / (redExponent - blueExponent), 0., 1.);
    if (band < 1.) return mix(${SS}, ${sp}, band);
    if (band < 2.) return mix(${sp}, ${rp}, band - 1.);
    return mix(${rp}, ${bS}, band - 2.);
  }
`;var rr=Math.pow(2,-24),ao=Symbol("SKIP_GENERATION"),Tl={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[ao]:!1};function dt(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function lo(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>t&&(t=s,e=i)}return e}function Oh(n,e,t){for(let i=0;i<3;i++){let s=e[n+2*i],r=e[n+2*i+1],o=s-r,a=s+r;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function El(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}function $e(n,e){return e[n+15]===65535}function Qe(n,e){return e[n+6]}function at(n,e){return e[n+14]}function nt(n){return n+8}function st(n,e){let t=e[n+6];return n+t*8}function zn(n,e){return e[n+7]}function Al(n,e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,d=1/0,u=1/0,f=1/0,p=-1/0,_=-1/0,g=-1/0,m=n.offset||0;for(let v=(e-m)*6,S=(e+t-m)*6;v<S;v+=6){let y=n[v+0],b=n[v+1],w=y-b,x=y+b;w<r&&(r=w),x>l&&(l=x),y<d&&(d=y),y>p&&(p=y);let M=n[v+2],P=n[v+3],A=M-P,R=M+P;A<o&&(o=A),R>c&&(c=R),M<u&&(u=M),M>_&&(_=M);let I=n[v+4],U=n[v+5],C=I-U,N=I+U;C<a&&(a=C),N>h&&(h=N),I<f&&(f=I),I>g&&(g=I)}i[0]=r,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=h,s[0]=d,s[1]=u,s[2]=f,s[3]=p,s[4]=_,s[5]=g}var en=8,zh=8,Bh=new Int32Array(en),Qi=new Float32Array(en*6),or=new Float32Array(en*6),Vi=new Float32Array(6),Rl=new Float32Array(6),kn=new Int32Array(zh),dp=new Float32Array(zh*6);function TS(n,e,t,i){for(let s=0;s<3;s++){let r=e[n+2*s],o=e[n+2*s+1],a=r-o,l=r+o;a<t[i+s]&&(t[i+s]=a),l>t[i+s+3]&&(t[i+s+3]=l)}}function fp(n,e){let t=n[e+3]-n[e],i=n[e+4]-n[e+1],s=n[e+5]-n[e+2];return 2*(t*i+i*s+s*t)}function pp(n,e,t,i,s,r){let o=-1,a=0;if(r===0)o=lo(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=lo(n),o!==-1&&(a=ES(t,i,s,o));else if(r===2){let l=El(n),c=1.25*s,h=t.offset||0,d=(i-h)*6,u=(i+s-h)*6;for(let f=0;f<3;f++){let p=e[f],m=(e[f+3]-p)/en;if(s<zh){for(let v=0;v<s;v++){let S=d+v*6,y=t[S+2*f],b=v;for(;b>0&&t[kn[b-1]+2*f]>y;)kn[b]=kn[b-1],b--;kn[b]=S}for(let v=0;v<3;v++)Vi[v]=1/0,Vi[v+3]=-1/0,Rl[v]=1/0,Rl[v+3]=-1/0;for(let v=s-1;v>=0;v--)Oh(kn[v],t,Rl),dp.set(Rl,v*6);for(let v=0;v<s-1;v++){Oh(kn[v],t,Vi);let S=t[kn[v+1]+2*f];if(t[kn[v]+2*f]===S)continue;let y=v+1,b=s-y,w=El(Vi)/l,x=fp(dp,y*6)/l,M=1+1.25*(w*y+x*b);M<c&&(o=f,c=M,a=S)}}else{for(let y=0;y<en;y++){Bh[y]=0;for(let b=0;b<3;b++)Qi[y*6+b]=1/0,Qi[y*6+b+3]=-1/0}for(let y=d;y<u;y+=6){let x=~~((t[y+2*f]-p)/m);x>=en&&(x=en-1),Bh[x]++,TS(y,t,Qi,x*6)}let v=(en-1)*6;for(let y=0;y<6;y++)or[v+y]=Qi[v+y];for(let y=en-2;y>=0;y--){let b=y*6,w=b+6;for(let x=0;x<3;x++)or[b+x]=Math.min(Qi[b+x],or[w+x]),or[b+x+3]=Math.max(Qi[b+x+3],or[w+x+3])}let S=0;for(let y=0;y<en-1;y++){let b=y*6,w=Bh[y];if(w!==0)for(let R=0;R<3;R++)S===0?(Vi[R]=Qi[b+R],Vi[R+3]=Qi[b+R+3]):(Vi[R]=Math.min(Vi[R],Qi[b+R]),Vi[R+3]=Math.max(Vi[R+3],Qi[b+R+3]));S+=w;let x=0,M=0;S!==0&&(x=El(Vi)/l);let P=s-S;P!==0&&(M=fp(or,b+6)/l);let A=1+1.25*(x*S+M*P);A<c&&(o=f,c=A,a=p+m+y*m)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function ES(n,e,t,i){let s=0,r=n.offset;for(let o=e,a=e+t;o<a;o++)s+=n[(o-r)*6+i*2];return s/t}function mp(n,e,t,i,s,r){let o=i,a=i+s-1,l=r.pos,c=r.axis*2,h=t.offset||0;for(;;){for(;o<=a&&t[(o-h)*6+c]<l;)o++;for(;o<=a&&t[(a-h)*6+c]>=l;)a--;if(o<a){for(let d=0;d<e;d++){let u=n[o*e+d];n[o*e+d]=n[a*e+d],n[a*e+d]=u}for(let d=0;d<6;d++){let u=o-h,f=a-h,p=t[u*6+d];t[u*6+d]=t[f*6+d],t[f*6+d]=p}o++,a--}else return o}}var AS=Math.pow(2,32),ar=new Float32Array(6),Cl=new Float32Array(6);function RS(n,e,t,i,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:d,useSharedArrayBuffer:u=!1}=s,f=n.primitiveBuffer,p=n.primitiveBufferStride,_=u?SharedArrayBuffer:ArrayBuffer,g=new _(32*Math.max(1,2*Math.ceil(i)-1)),m=new Float32Array(g),v=new Uint32Array(g),S=new Uint16Array(g),y=0,b=!1;return Al(e,t,i,ar,Cl),M(t,i,0),g.slice(0,y*32);function w(P){d&&d((P-r.offset)/r.count)}function x(P,A,R){let I=P*2;v[P+6]=A,S[I+14]=R,S[I+15]=65535,w(A+R)}function M(P,A,R){let I=y++,U=I*8;m.set(ar,U),!b&&R>=o&&(b=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let C=A>c;if(A<=l&&!C||R>=o){x(U,P,A);return}let N=pp(ar,Cl,e,P,A,h),z=N.axis===-1?-1:mp(f,p,e,P,A,N);if(N.axis===-1||z===P||z===P+A){if(!C){x(U,P,A);return}N.axis=Math.max(0,lo(ar)),z=P+Math.max(1,Math.floor(A/2))}v[U+7]=N.axis;let k=z-P;Al(e,P,k,ar,Cl),M(P,k,R+1);let Q=y-I;if(Q>AS)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[U+6]=Q;let W=A-k;Al(e,z,W,ar,Cl),M(z,W,R+1)}}function gp(n,e){let t=n.getRootRanges(e.range),i=t[0],s=t[t.length-1],r={offset:i.offset,count:s.offset+s.count-i.offset},o=new Float32Array(6*r.count);o.offset=r.offset,n.computePrimitiveBounds(r.offset,r.count,o),n._roots=t.map(a=>RS(n,o,a.offset,a.count,e,r))}var Vn=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var kh=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},He=new kh;var Hn,cr,lr=[],Pl=new Vn(()=>new je);function vp(n,e,t,i,s,r){Hn=Pl.getPrimitive(),cr=Pl.getPrimitive(),lr.push(Hn,cr),He.setBuffer(n._roots[e]);let o=Vh(0,n.geometry,t,i,s,r);He.clearBuffer(),Pl.releasePrimitive(Hn),Pl.releasePrimitive(cr),lr.pop(),lr.pop();let a=lr.length;return a>0&&(cr=lr[a-1],Hn=lr[a-2]),o}function Vh(n,e,t,i,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=He,h=n*2;if($e(h,l)){let u=Qe(n,c),f=at(h,l);return dt(n,a,Hn),i(u,f,!1,o,r+n/8,Hn)}else{let A=function(I){let{uint16Array:U,uint32Array:C}=He,N=I*2;for(;!$e(N,U);)I=nt(I),N=I*2;return Qe(I,C)},R=function(I){let{uint16Array:U,uint32Array:C}=He,N=I*2;for(;!$e(N,U);)I=st(I,C),N=I*2;return Qe(I,C)+at(N,U)},u=nt(n),f=st(n,c),p=u,_=f,g,m,v,S;if(s&&(v=Hn,S=cr,dt(p,a,v),dt(_,a,S),g=s(v),m=s(S),m<g)){p=f,_=u;let I=g;g=m,m=I,v=S}v||(v=Hn,dt(p,a,v));let y=$e(p*2,l),b=t(v,y,g,o+1,r+p/8),w;if(b===2){let I=A(p),C=R(p)-I;w=i(I,C,!0,o+1,r+p/8,v)}else w=b&&Vh(p,e,t,i,s,r,o+1);if(w)return!0;S=cr,dt(_,a,S);let x=$e(_*2,l),M=t(S,x,m,o+1,r+_/8),P;if(M===2){let I=A(_),C=R(_)-I;P=i(I,C,!0,o+1,r+_/8,S)}else P=M&&Vh(_,e,t,i,s,r,o+1);return!!P}}var co=new He.constructor,Dl=new He.constructor,Gn=new Vn(()=>new je),hr=new je,ur=new je,Hh=new je,Gh=new je,Wh=!1;function xp(n,e,t,i){if(Wh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Wh=!0;let s=n._roots,r=e._roots,o,a=0,l=0,c=new Oe().copy(t).invert();for(let h=0,d=s.length;h<d;h++){co.setBuffer(s[h]),l=0;let u=Gn.getPrimitive();dt(0,co.float32Array,u),u.applyMatrix4(c);for(let f=0,p=r.length;f<p&&(Dl.setBuffer(r[f]),o=Hi(0,0,t,c,i,a,l,0,0,u),Dl.clearBuffer(),l+=r[f].byteLength/32,!o);f++);if(Gn.releasePrimitive(u),co.clearBuffer(),a+=s[h].byteLength/32,o)break}return Wh=!1,o}function Hi(n,e,t,i,s,r=0,o=0,a=0,l=0,c=null,h=!1){let d,u;h?(d=Dl,u=co):(d=co,u=Dl);let f=d.float32Array,p=d.uint32Array,_=d.uint16Array,g=u.float32Array,m=u.uint32Array,v=u.uint16Array,S=n*2,y=e*2,b=$e(S,_),w=$e(y,v),x=!1;if(w&&b)h?x=s(Qe(e,m),at(e*2,v),Qe(n,p),at(n*2,_),l,o+e/8,a,r+n/8):x=s(Qe(n,p),at(n*2,_),Qe(e,m),at(e*2,v),a,r+n/8,l,o+e/8);else if(w){let M=Gn.getPrimitive();dt(e,g,M),M.applyMatrix4(t);let P=nt(n),A=st(n,p);dt(P,f,hr),dt(A,f,ur);let R=M.intersectsBox(hr),I=M.intersectsBox(ur);x=R&&Hi(e,P,i,t,s,o,r,l,a+1,M,!h)||I&&Hi(e,A,i,t,s,o,r,l,a+1,M,!h),Gn.releasePrimitive(M)}else{let M=nt(e),P=st(e,m);dt(M,g,Hh),dt(P,g,Gh);let A=c.intersectsBox(Hh),R=c.intersectsBox(Gh);if(A&&R)x=Hi(n,M,t,i,s,r,o,a,l+1,c,h)||Hi(n,P,t,i,s,r,o,a,l+1,c,h);else if(A)if(b)x=Hi(n,M,t,i,s,r,o,a,l+1,c,h);else{let I=Gn.getPrimitive();I.copy(Hh).applyMatrix4(t);let U=nt(n),C=st(n,p);dt(U,f,hr),dt(C,f,ur);let N=I.intersectsBox(hr),z=I.intersectsBox(ur);x=N&&Hi(M,U,i,t,s,o,r,l,a+1,I,!h)||z&&Hi(M,C,i,t,s,o,r,l,a+1,I,!h),Gn.releasePrimitive(I)}else if(R)if(b)x=Hi(n,P,t,i,s,r,o,a,l+1,c,h);else{let I=Gn.getPrimitive();I.copy(Gh).applyMatrix4(t);let U=nt(n),C=st(n,p);dt(U,f,hr),dt(C,f,ur);let N=I.intersectsBox(hr),z=I.intersectsBox(ur);x=N&&Hi(P,U,i,t,s,o,r,l,a+1,I,!h)||z&&Hi(P,C,i,t,s,o,r,l,a+1,I,!h),Gn.releasePrimitive(I)}}return x}var Ll=new class{constructor(){let n=null,e=null,t=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=n=r._roots[o],this.uint16Array=t=new Uint16Array(n),this.uint32Array=e=new Uint32Array(n)},this.reset=()=>{this.root=null,this.buffer=n=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!$e(o,t);)r=nt(r),o=r*2;return Qe(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!$e(o,t);)r=st(r,e),o=r*2;return Qe(r,e)+at(o,t)};let s=(r,o,a)=>{let l=o*2,c=$e(l,t);if(!r(a,c,o)&&!c){let d=nt(o),u=st(o,e);s(r,d,a+1),s(r,u,a+1)}};this.traverseBuffer=r=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{s(r,0,0)}finally{i=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=e[l+6],d=t[c+14];return r(o,a,new Float32Array(n,l*4,6),h,d)}else{let c=zn(l,e);return r(o,a,new Float32Array(n,l*4,6),c)}})}}};var _p=new je,dr=new Float32Array(6),Nl=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Tl,...e},"maxLeafSize"in e&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafSize}),gp(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let d=e,u=e+t;d<u;d++){this.writePrimitiveBounds(d,dr,0);let[f,p,_,g,m,v]=dr;f<r&&(r=f),g>l&&(l=g),p<o&&(o=p),m>c&&(c=m),_<a&&(a=_),v>h&&(h=v)}return i[s+0]=r,i[s+1]=o,i[s+2]=a,i[s+3]=l,i[s+4]=c,i[s+5]=h,i}computePrimitiveBounds(e,t,i){let s=i.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,dr,0);let[a,l,c,h,d,u]=dr,f=(a+h)/2,p=(l+d)/2,_=(c+u)/2,g=(h-a)/2,m=(d-l)/2,v=(u-c)/2,S=(r-s)*6;i[S+0]=f,i[S+1]=g+(Math.abs(f)+g)*rr,i[S+2]=p,i[S+3]=m+(Math.abs(p)+m)*rr,i[S+4]=_,i[S+5]=v+(Math.abs(_)+v)*rr}return i}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let i=0,s=t.length;i<s;i++)t[i]+=e;else{let i=this._roots;for(let s=0;s<i.length;s++){let r=i[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,d=2*h;$e(d,a)&&(o[h+6]+=e)}}}}traverse(e,t=0){Ll.setBVH(this,t),Ll.traverse(e),Ll.reset()}refit(){let e=this._roots;for(let t=0,i=e.length;t<i;t++){let s=e[t],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,d=h*2;if($e(d,o)){let f=Qe(h,r),p=at(d,o);this.writePrimitiveRangeBounds(f,p,dr,0),a.set(dr,h)}else{let f=nt(h),p=st(h,r);for(let _=0;_<3;_++){let g=a[f+_],m=a[f+_+3],v=a[p+_],S=a[p+_+3];a[h+_]=g<v?g:v,a[h+_+3]=m>S?m:S}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{dt(0,new Float32Array(i),_p),e.union(_p)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:i,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(s&&r){let d=s;s=(u,f,p,_,g)=>d(u,f,p,_,g)?!0:a(u,f,this,r,p,_,o)}else s||(r?s=(d,u,f,p)=>a(d,u,this,r,f,p,o):s=(d,u,f)=>f);let l=!1,c=0,h=this._roots;for(let d=0,u=h.length;d<u;d++){let f=h[d];if(l=vp(this,d,i,s,t,c),l)break;c+=f.byteLength/32}return l}bvhcast(e,t,i){let{intersectsRanges:s}=i;return xp(this,e,t,s)}};function yp(){return typeof SharedArrayBuffer<"u"}function ho(n){return n.index?n.index.count:n.attributes.position.count}function Wn(n){return ho(n)/3}function Xh(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function Sp(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Xh(t,i);n.setIndex(new ut(s,1));for(let r=0;r<t;r++)s[r]=r}}function PS(n,e,t){let i=ho(n)/t,s=e||n.drawRange,r=s.start/t,o=(s.start+s.count)/t,a=Math.max(0,r),l=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function IS(n,e){return n.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function qh(n,e,t){let i=PS(n,e,t),s=IS(n,t);if(!s.length)return[i];let r=[],o=i.offset,a=i.offset+i.count,l=ho(n)/t,c=[];for(let u of s){let{offset:f,count:p}=u,_=f,g=isFinite(p)?p:l-f,m=f+g;_<a&&m>o&&(c.push({pos:Math.max(o,_),isStart:!0}),c.push({pos:Math.min(a,m),isStart:!1}))}c.sort((u,f)=>u.pos!==f.pos?u.pos-f.pos:u.type==="end"?-1:1);let h=0,d=null;for(let u of c){let f=u.pos;h!==0&&f!==d&&r.push({offset:d,count:f-d}),h+=u.isStart?1:-1,d=f}return r}function DS(n,e){let t=n[n.length-1],i=t.offset+t.count>2**16,s=n.reduce((c,h)=>c+h.count,0),r=i?4:2,o=e?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=i?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<n.length;c++){let{offset:h,count:d}=n[c];for(let u=0;u<d;u++)a[l+u]=h+u;l+=d}return a}var Fl=class extends Nl{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!yp())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Tl,...t},t[ao]||this.init(t)}init(e){let{geometry:t,primitiveStride:i}=this;if(e.indirect){let s=qh(t,e.range,i),r=DS(s,e.useSharedArrayBuffer);this._indirectBuffer=r}else Sp(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new je))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:qh(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var yi=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}setFromPoints(e,t){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};yi.prototype.setFromBox=(function(){let n=new L;return function(t,i){let s=i.min,r=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){n.x=s.x*l+r.x*(1-l),n.y=s.y*c+r.y*(1-c),n.z=s.z*h+r.z*(1-h);let d=t.dot(n);o=Math.min(d,o),a=Math.max(d,a)}this.min=o,this.max=a}})();var LS=(function(){let n=new L,e=new L,t=new L;return function(s,r,o){let a=s.start,l=n,c=r.start,h=e;t.subVectors(a,c),n.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let d=t.dot(h),u=h.dot(l),f=h.dot(h),p=t.dot(l),g=l.dot(l)*f-u*u,m,v;g!==0?m=(d*u-p*f)/g:m=0,v=(d+m*u)/f,o.x=m,o.y=v}})(),uo=(function(){let n=new ye,e=new L,t=new L;return function(s,r,o,a){LS(s,r,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let d;c<0?d=r.start:d=r.end;let u=e,f=t;if(s.closestPointToPoint(d,!0,e),r.closestPointToPoint(h,!0,t),u.distanceToSquared(d)<=f.distanceToSquared(h)){o.copy(u),a.copy(d);return}else{o.copy(h),a.copy(f);return}}}})(),bp=(function(){let n=new L,e=new L,t=new $t,i=new ci;return function(r,o){let{radius:a,center:l}=r,{a:c,b:h,c:d}=o;if(i.start=c,i.end=h,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=d,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=h,i.end=d,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let _=o.getPlane(t);if(Math.abs(_.distanceToPoint(l))<=a){let m=_.projectPoint(l,e);if(o.containsPoint(m))return!0}return!1}})();var NS=["x","y","z"],xn=1e-15,Mp=xn*xn;function Ii(n){return Math.abs(n)<xn}var Kt=class extends ii{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new yi),this.points=[this.a,this.b,this.c],this.plane=new $t,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new ci,this.needsUpdate=!0}intersectsSphere(e){return bp(e,this)}update(){let e=this.a,t=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],h=o[1];c.subVectors(e,t),h.setFromPoints(c,s);let d=r[2],u=o[2];d.subVectors(t,i),u.setFromPoints(d,s);let f=r[3],p=o[3];f.subVectors(i,e),p.setFromPoints(f,s);let _=c.length(),g=d.length(),m=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<xn?g<xn||m<xn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):g<xn?m<xn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):m<xn&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};Kt.prototype.closestPointToSegment=(function(){let n=new L,e=new L,t=new ci;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,h,d=1/0,u=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(u*f<0&&this.plane.intersectLine(s,n)!==null&&this.containsPoint(n))return r&&r.copy(n),o&&o.copy(n),0;for(let p=0;p<3;p++){let _=(p+1)%3;t.start.copy(c[p]),t.end.copy(c[_]),uo(t,s,n,e),h=n.distanceToSquared(e),h<d&&(d=h,r&&r.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),h=a.distanceToSquared(n),h<d&&(d=h,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),h=l.distanceToSquared(n),h<d&&(d=h,r&&r.copy(n),o&&o.copy(l)),Math.sqrt(d)}})();Kt.prototype.intersectsTriangle=(function(){let n=new Kt,e=new yi,t=new yi,i=new L,s=new L,r=new L,o=new L,a=new ci,l=new ci,c=new L,h=new ye,d=new ye;function u(S,y,b,w){let x=i;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?x.copy(S.plane.normal):x.copy(y.plane.normal);let M=S.satBounds,P=S.satAxes;for(let I=1;I<4;I++){let U=M[I],C=P[I];if(e.setFromPoints(C,y.points),U.isSeparated(e)||(o.copy(x).cross(C),e.setFromPoints(o,S.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}let A=y.satBounds,R=y.satAxes;for(let I=1;I<4;I++){let U=A[I],C=R[I];if(e.setFromPoints(C,S.points),U.isSeparated(e)||(o.crossVectors(x,C),e.setFromPoints(o,S.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}return b&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function f(S,y,b,w,x,M,P,A,R,I,U){let C=P/(P-A);I.x=w+(x-w)*C,U.start.subVectors(y,S).multiplyScalar(C).add(S),C=P/(P-R),I.y=w+(M-w)*C,U.end.subVectors(b,S).multiplyScalar(C).add(S)}function p(S,y,b,w,x,M,P,A,R,I,U){if(x>0)f(S.c,S.a,S.b,w,y,b,R,P,A,I,U);else if(M>0)f(S.b,S.a,S.c,b,y,w,A,P,R,I,U);else if(A*R>0||P!=0)f(S.a,S.b,S.c,y,b,w,P,A,R,I,U);else if(A!=0)f(S.b,S.a,S.c,b,y,w,A,P,R,I,U);else if(R!=0)f(S.c,S.a,S.b,w,y,b,R,P,A,I,U);else return!0;return!1}function _(S,y,b,w){let x=y.degenerateSegment,M=S.plane.distanceToPoint(x.start),P=S.plane.distanceToPoint(x.end);return Ii(M)?Ii(P)?u(S,y,b,w):(b&&(b.start.copy(x.start),b.end.copy(x.start)),S.containsPoint(x.start)):Ii(P)?(b&&(b.start.copy(x.end),b.end.copy(x.end)),S.containsPoint(x.end)):S.plane.intersectLine(x,i)!=null?(b&&(b.start.copy(i),b.end.copy(i)),S.containsPoint(i)):!1}function g(S,y,b){let w=y.a;return Ii(S.plane.distanceToPoint(w))&&S.containsPoint(w)?(b&&(b.start.copy(w),b.end.copy(w)),!0):!1}function m(S,y,b){let w=S.degenerateSegment,x=y.a;return w.closestPointToPoint(x,!0,i),x.distanceToSquared(i)<Mp?(b&&(b.start.copy(x),b.end.copy(x)),!0):!1}function v(S,y,b,w){if(S.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let x=S.degenerateSegment,M=y.degenerateSegment,P=s,A=r;x.delta(P),M.delta(A);let R=i.subVectors(M.start,x.start),I=P.x*A.y-P.y*A.x;if(Ii(I))return!1;let U=(R.x*A.y-R.y*A.x)/I,C=-(P.x*R.y-P.y*R.x)/I;if(U<0||U>1||C<0||C>1)return!1;let N=x.start.z+P.z*U,z=M.start.z+A.z*C;return Ii(N-z)?(b&&(b.start.copy(x.start).addScaledVector(P,U),b.end.copy(x.start).addScaledVector(P,U)),!0):!1}else return y.isDegenerateIntoPoint?m(S,y,b):_(y,S,b,w);else{if(S.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(S.a)<Mp?(b&&(b.start.copy(S.a),b.end.copy(S.a)),!0):!1:y.isDegenerateIntoSegment?m(y,S,b):g(y,S,b);if(y.isDegenerateIntoPoint)return g(S,y,b);if(y.isDegenerateIntoSegment)return _(S,y,b,w)}}return function(y,b=null,w=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(n.copy(y),n.update(),y=n);let x=v(this,y,b,w);if(x!==void 0)return x;let M=this.plane,P=y.plane,A=P.distanceToPoint(this.a),R=P.distanceToPoint(this.b),I=P.distanceToPoint(this.c);Ii(A)&&(A=0),Ii(R)&&(R=0),Ii(I)&&(I=0);let U=A*R,C=A*I;if(U>0&&C>0)return!1;let N=M.distanceToPoint(y.a),z=M.distanceToPoint(y.b),k=M.distanceToPoint(y.c);Ii(N)&&(N=0),Ii(z)&&(z=0),Ii(k)&&(k=0);let Q=N*z,W=N*k;if(Q>0&&W>0)return!1;s.copy(M.normal),r.copy(P.normal);let J=s.cross(r),ee=0,xe=Math.abs(J.x),Ee=Math.abs(J.y);Ee>xe&&(xe=Ee,ee=1),Math.abs(J.z)>xe&&(ee=2);let se=NS[ee],ve=this.a[se],we=this.b[se],de=this.c[se],Ie=y.a[se],xt=y.b[se],Ae=y.c[se];if(p(this,ve,we,de,U,C,A,R,I,h,a))return u(this,y,b,w);if(p(y,Ie,xt,Ae,Q,W,N,z,k,d,l))return u(this,y,b,w);if(h.y<h.x){let Ge=h.y;h.y=h.x,h.x=Ge,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(d.y<d.x){let Ge=d.y;d.y=d.x,d.x=Ge,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<d.x||d.y<h.x?!1:(b&&(d.x>h.x?b.start.copy(l.start):b.start.copy(a.start),d.y<h.y?b.end.copy(l.end):b.end.copy(a.end)),!0)}})();Kt.prototype.distanceToPoint=(function(){let n=new L;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Kt.prototype.distanceToTriangle=(function(){let n=new L,e=new L,t=["a","b","c"],i=new ci,s=new ci;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let d=0;d<3;d++){let u,f=t[d],p=o[f];this.closestPointToPoint(p,n),u=p.distanceToSquared(n),u<h&&(h=u,a&&a.copy(n),l&&l.copy(p));let _=this[f];o.closestPointToPoint(_,n),u=_.distanceToSquared(n),u<h&&(h=u,a&&a.copy(_),l&&l.copy(n))}for(let d=0;d<3;d++){let u=t[d],f=t[(d+1)%3];i.set(this[u],this[f]);for(let p=0;p<3;p++){let _=t[p],g=t[(p+1)%3];s.set(o[_],o[g]),uo(i,s,n,e);let m=n.distanceToSquared(e);m<h&&(h=m,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(h)}})();var Rt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new Oe,this.invMatrix=new Oe,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new yi),this.alignedSatBounds=new Array(3).fill().map(()=>new yi),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Rt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let d=0;d<=1;d++){let u=1*c|2*h|4*d,f=s[u];f.x=c?i.x:t.x,f.y=h?i.y:t.y,f.z=d?i.z:t.z,f.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let h=o[c],d=r[c],u=1<<c,f=s[u];h.subVectors(a,f),d.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Rt.prototype.intersectsBox=(function(){let n=new yi;return function(t){this.needsUpdate&&this.update();let i=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],h=r[l];if(n.setFromBox(c,t),h.isSeparated(n))return!1}return!0}})();Rt.prototype.intersectsTriangle=(function(){let n=new Kt,e=new Array(3),t=new yi,i=new yi,s=new L;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let u=0;u<3;u++){let f=a[u],p=l[u];if(t.setFromPoints(p,e),f.isSeparated(t))return!1}let c=o.satBounds,h=o.satAxes,d=this.points;for(let u=0;u<3;u++){let f=c[u],p=h[u];if(t.setFromPoints(p,d),f.isSeparated(t))return!1}for(let u=0;u<3;u++){let f=l[u];for(let p=0;p<4;p++){let _=h[p];if(s.crossVectors(f,_),t.setFromPoints(s,e),i.setFromPoints(s,d),t.isSeparated(i))return!1}}return!0}})();Rt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Rt.prototype.distanceToPoint=(function(){let n=new L;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Rt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new ci),t=new Array(12).fill().map(()=>new ci),i=new L,s=new L;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.closestPointToPoint(i,s),l&&l.copy(i),c&&c.copy(s)),0;let h=a*a,d=o.min,u=o.max,f=this.points,p=1/0;for(let g=0;g<8;g++){let m=f[g];s.copy(m).clamp(d,u);let v=m.distanceToSquared(s);if(v<p&&(p=v,l&&l.copy(m),c&&c.copy(s),v<h))return Math.sqrt(v)}let _=0;for(let g=0;g<3;g++)for(let m=0;m<=1;m++)for(let v=0;v<=1;v++){let S=(g+1)%3,y=(g+2)%3,b=m<<S|v<<y,w=1<<g|m<<S|v<<y,x=f[b],M=f[w];e[_].set(x,M);let A=n[g],R=n[S],I=n[y],U=t[_],C=U.start,N=U.end;C[A]=d[A],C[R]=m?d[R]:u[R],C[I]=v?d[I]:u[I],N[A]=u[A],N[R]=m?d[R]:u[R],N[I]=v?d[I]:u[I],_++}for(let g=0;g<=1;g++)for(let m=0;m<=1;m++)for(let v=0;v<=1;v++){s.x=g?u.x:d.x,s.y=m?u.y:d.y,s.z=v?u.z:d.z,this.closestPointToPoint(s,i);let S=s.distanceToSquared(i);if(S<p&&(p=S,l&&l.copy(i),c&&c.copy(s),S<h))return Math.sqrt(S)}for(let g=0;g<12;g++){let m=e[g];for(let v=0;v<12;v++){let S=t[v];uo(m,S,i,s);let y=i.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(i),c&&c.copy(s),y<h))return Math.sqrt(y)}}return Math.sqrt(p)}})();var Yh=class extends Vn{constructor(){super(()=>new Kt)}},ui=new Yh;var fo=new L,$h=new L;function wp(n,e,t={},i=0,s=1/0){let r=i*i,o=s*s,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:h=>(fo.copy(e).clamp(h.min,h.max),fo.distanceToSquared(e)),intersectsBounds:(h,d,u)=>u<a&&u<o,intersectsTriangle:(h,d)=>{h.closestPointToPoint(e,fo);let u=e.distanceToSquared(fo);return u<a&&($h.copy(fo),a=u,l=d),u<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy($h):t.point=$h.clone(),t.distance=c,t.faceIndex=l,t}var Ul=parseInt("187")>=169,FS=parseInt("187")<=161,gs=new L,vs=new L,xs=new L,Ol=new ye,Bl=new ye,zl=new ye,Tp=new L,Ep=new L,Ap=new L,po=new L;function US(n,e,t,i,s,r,o,a){let l;if(r===Jt?l=n.intersectTriangle(i,t,e,!0,s):l=n.intersectTriangle(e,t,i,r!==ri,s),l===null)return null;let c=n.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function Rp(n,e,t,i,s,r,o,a,l,c,h){gs.fromBufferAttribute(e,r),vs.fromBufferAttribute(e,o),xs.fromBufferAttribute(e,a);let d=US(n,gs,vs,xs,po,l,c,h);if(d){if(i){Ol.fromBufferAttribute(i,r),Bl.fromBufferAttribute(i,o),zl.fromBufferAttribute(i,a),d.uv=new ye;let f=ii.getInterpolation(po,gs,vs,xs,Ol,Bl,zl,d.uv);Ul||(d.uv=f)}if(s){Ol.fromBufferAttribute(s,r),Bl.fromBufferAttribute(s,o),zl.fromBufferAttribute(s,a),d.uv1=new ye;let f=ii.getInterpolation(po,gs,vs,xs,Ol,Bl,zl,d.uv1);Ul||(d.uv1=f),FS&&(d.uv2=d.uv1)}if(t){Tp.fromBufferAttribute(t,r),Ep.fromBufferAttribute(t,o),Ap.fromBufferAttribute(t,a),d.normal=new L;let f=ii.getInterpolation(po,gs,vs,xs,Tp,Ep,Ap,d.normal);d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1),Ul||(d.normal=f)}let u={a:r,b:o,c:a,normal:new L,materialIndex:0};if(ii.getNormal(gs,vs,xs,u.normal),d.face=u,d.faceIndex=r,Ul){let f=new L;ii.getBarycoord(po,gs,vs,xs,f),d.barycoord=f}}return d}function Cp(n){return n&&n.isMaterial?n.side:n}function fr(n,e,t,i,s,r,o){let a=i*3,l=a+0,c=a+1,h=a+2,{index:d,groups:u}=n;n.index&&(l=d.getX(l),c=d.getX(c),h=d.getX(h));let{position:f,normal:p,uv:_,uv1:g}=n.attributes;if(Array.isArray(e)){let m=i*3;for(let v=0,S=u.length;v<S;v++){let{start:y,count:b,materialIndex:w}=u[v];if(m>=y&&m<y+b){let x=Cp(e[w]),M=Rp(t,f,p,_,g,l,c,h,x,r,o);if(M)if(M.faceIndex=i,M.face.materialIndex=w,s)s.push(M);else return M}}}else{let m=Cp(e),v=Rp(t,f,p,_,g,l,c,h,m,r,o);if(v)if(v.faceIndex=i,v.face.materialIndex=0,s)s.push(v);else return v}return null}function ft(n,e,t,i){let s=n.a,r=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(l),r.y=i.getY(l),r.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function Pp(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,d=i+s;h<d;h++)fr(l,e,t,h,r,o,a)}function Ip(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,h=null;for(let d=i,u=i+s;d<u;d++){let f;f=fr(a,e,t,d,null,r,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function Dp(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=n,d=e+n;h<d;h++){let u;if(u=h,ft(o,u*3,l,c),o.needsUpdate=!0,i(o,u,s,r))return!0}return!1}function Lp(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,h=n._roots;for(let u=0,f=h.length;u<f;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(u,f,p=!1){let _=u*2;if($e(_,a)){let g=Qe(u,o),m=at(_,a),v=1/0,S=1/0,y=1/0,b=-1/0,w=-1/0,x=-1/0;for(let M=3*g,P=3*(g+m);M<P;M++){let A=i[M],R=s.getX(A),I=s.getY(A),U=s.getZ(A);R<v&&(v=R),R>b&&(b=R),I<S&&(S=I),I>w&&(w=I),U<y&&(y=U),U>x&&(x=U)}return l[u+0]!==v||l[u+1]!==S||l[u+2]!==y||l[u+3]!==b||l[u+4]!==w||l[u+5]!==x?(l[u+0]=v,l[u+1]=S,l[u+2]=y,l[u+3]=b,l[u+4]=w,l[u+5]=x,!0):!1}else{let g=nt(u),m=st(u,o),v=p,S=!1,y=!1;if(e){if(!v){let A=g/8+f/32,R=m/8+f/32;S=e.has(A),y=e.has(R),v=!S&&!y}}else S=!0,y=!0;let b=v||S,w=v||y,x=!1;b&&(x=d(g,f,v));let M=!1;w&&(M=d(m,f,v));let P=x||M;if(P)for(let A=0;A<3;A++){let R=g+A,I=m+A,U=l[R],C=l[R+3],N=l[I],z=l[I+3];l[u+A]=U<N?U:N,l[u+A+3]=C>z?C:z}return P}}}function ai(n,e,t,i,s){let r,o,a,l,c,h,d=1/t.direction.x,u=1/t.direction.y,f=1/t.direction.z,p=t.origin.x,_=t.origin.y,g=t.origin.z,m=e[n],v=e[n+3],S=e[n+1],y=e[n+3+1],b=e[n+2],w=e[n+3+2];return d>=0?(r=(m-p)*d,o=(v-p)*d):(r=(v-p)*d,o=(m-p)*d),u>=0?(a=(S-_)*u,l=(y-_)*u):(a=(y-_)*u,l=(S-_)*u),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(b-g)*f,h=(w-g)*f):(c=(w-g)*f,h=(b-g)*f),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=i)}function Np(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,d=i+s;h<d;h++){let u=c?c[h]:h;fr(l,e,t,u,r,o,a)}}function Fp(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,h=null;for(let d=i,u=i+s;d<u;d++){let f;f=fr(a,e,t,l?l[d]:d,null,r,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function Up(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=n,d=e+n;h<d;h++){let u;if(u=t.resolveTriangleIndex(h),ft(o,u*3,l,c),o.needsUpdate=!0,i(o,u,s,r))return!0}return!1}function Op(n,e,t,i,s,r,o){He.setBuffer(n._roots[e]),ai(0,He.float32Array,i,r,o)&&Zh(0,n,t,i,s,r,o),He.clearBuffer()}function Zh(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=He,h=n*2;if($e(h,l)){let u=Qe(n,c),f=at(h,l);Pp(e,t,i,u,f,s,r,o)}else{let u=nt(n);ai(u,a,i,r,o)&&Zh(u,e,t,i,s,r,o);let f=st(n,c);ai(f,a,i,r,o)&&Zh(f,e,t,i,s,r,o)}}var OS=["x","y","z"];function Bp(n,e,t,i,s,r){He.setBuffer(n._roots[e]);let o=null;return ai(0,He.float32Array,i,s,r)&&(o=Jh(0,n,t,i,s,r)),He.clearBuffer(),o}function Jh(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=He,c=n*2;if($e(c,a)){let d=Qe(n,l),u=at(c,a);return Ip(e,t,i,d,u,s,r)}else{let d=zn(n,l),u=OS[d],p=i.direction[u]>=0,_,g;p?(_=nt(n),g=st(n,l)):(_=st(n,l),g=nt(n));let v=ai(_,o,i,s,r)?Jh(_,e,t,i,s,r):null;if(v){let b=v.point[u];if(p?b<=o[g+d]:b>=o[g+d+3])return v}let y=ai(g,o,i,s,r)?Jh(g,e,t,i,s,r):null;return v&&y?v.distance<=y.distance?v:y:v||y||null}}var kl=new je,pr=new Kt,mr=new Kt,mo=new Oe,zp=new Rt,Vl=new Rt;function kp(n,e,t,i){He.setBuffer(n._roots[e]);let s=Kh(0,n,t,i);return He.clearBuffer(),s}function Kh(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=He,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),zp.set(t.boundingBox.min,t.boundingBox.max,i),s=zp),$e(l,o)){let h=e.geometry,d=h.index,u=h.attributes.position,f=t.index,p=t.attributes.position,_=Qe(n,a),g=at(l,o);if(mo.copy(i).invert(),t.boundsTree)return dt(n,r,Vl),Vl.matrix.copy(mo),Vl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Vl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(i),v.b.applyMatrix4(i),v.c.applyMatrix4(i),v.needsUpdate=!0;for(let S=_*3,y=(g+_)*3;S<y;S+=3)if(ft(mr,S,d,u),mr.needsUpdate=!0,v.intersectsTriangle(mr))return!0;return!1}});{let m=Wn(t);for(let v=_*3,S=(g+_)*3;v<S;v+=3){ft(pr,v,d,u),pr.a.applyMatrix4(mo),pr.b.applyMatrix4(mo),pr.c.applyMatrix4(mo),pr.needsUpdate=!0;for(let y=0,b=m*3;y<b;y+=3)if(ft(mr,y,f,p),mr.needsUpdate=!0,pr.intersectsTriangle(mr))return!0}}}else{let h=nt(n),d=st(n,a);return dt(h,r,kl),!!(s.intersectsBox(kl)&&Kh(h,e,t,i,s)||(dt(d,r,kl),s.intersectsBox(kl)&&Kh(d,e,t,i,s)))}}var Hl=new Oe,jh=new Rt,go=new Rt,BS=new L,zS=new L,kS=new L,VS=new L;function Vp(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),jh.set(e.boundingBox.min,e.boundingBox.max,t),jh.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,d=e.index,u=ui.getPrimitive(),f=ui.getPrimitive(),p=BS,_=zS,g=null,m=null;s&&(g=kS,m=VS);let v=1/0,S=null,y=null;return Hl.copy(t).invert(),go.matrix.copy(Hl),n.shapecast({boundsTraverseOrder:b=>jh.distanceToBox(b),intersectsBounds:(b,w,x)=>x<v&&x<o?(w&&(go.min.copy(b.min),go.max.copy(b.max),go.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:M=>go.distanceToBox(M),intersectsBounds:(M,P,A)=>A<v&&A<o,intersectsRange:(M,P)=>{for(let A=M,R=M+P;A<R;A++){ft(f,3*A,d,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let I=b,U=b+w;I<U;I++){ft(u,3*I,c,l),u.needsUpdate=!0;let C=u.distanceToTriangle(f,p,g);if(C<v&&(_.copy(p),m&&m.copy(g),v=C,S=I,y=A),C<r)return!0}}}});{let x=Wn(e);for(let M=0,P=x;M<P;M++){ft(f,3*M,d,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let A=b,R=b+w;A<R;A++){ft(u,3*A,c,l),u.needsUpdate=!0;let I=u.distanceToTriangle(f,p,g);if(I<v&&(_.copy(p),m&&m.copy(g),v=I,S=A,y=M),I<r)return!0}}}}}),ui.releasePrimitive(u),ui.releasePrimitive(f),v===1/0?null:(i.point?i.point.copy(_):i.point=_.clone(),i.distance=v,i.faceIndex=S,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(Hl),_.applyMatrix4(Hl),s.distance=_.sub(s.point).length(),s.faceIndex=y),i)}function Hp(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,h=n._roots;for(let u=0,f=h.length;u<f;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(u,f,p=!1){let _=u*2;if($e(_,a)){let g=Qe(u,o),m=at(_,a),v=1/0,S=1/0,y=1/0,b=-1/0,w=-1/0,x=-1/0;for(let M=g,P=g+m;M<P;M++){let A=3*n.resolveTriangleIndex(M);for(let R=0;R<3;R++){let I=A+R;I=i?i[I]:I;let U=s.getX(I),C=s.getY(I),N=s.getZ(I);U<v&&(v=U),U>b&&(b=U),C<S&&(S=C),C>w&&(w=C),N<y&&(y=N),N>x&&(x=N)}}return l[u+0]!==v||l[u+1]!==S||l[u+2]!==y||l[u+3]!==b||l[u+4]!==w||l[u+5]!==x?(l[u+0]=v,l[u+1]=S,l[u+2]=y,l[u+3]=b,l[u+4]=w,l[u+5]=x,!0):!1}else{let g=nt(u),m=st(u,o),v=p,S=!1,y=!1;if(e){if(!v){let A=g/8+f/32,R=m/8+f/32;S=e.has(A),y=e.has(R),v=!S&&!y}}else S=!0,y=!0;let b=v||S,w=v||y,x=!1;b&&(x=d(g,f,v));let M=!1;w&&(M=d(m,f,v));let P=x||M;if(P)for(let A=0;A<3;A++){let R=g+A,I=m+A,U=l[R],C=l[R+3],N=l[I],z=l[I+3];l[u+A]=U<N?U:N,l[u+A+3]=C>z?C:z}return P}}}function Gp(n,e,t,i,s,r,o){He.setBuffer(n._roots[e]),ai(0,He.float32Array,i,r,o)&&Qh(0,n,t,i,s,r,o),He.clearBuffer()}function Qh(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=He,h=n*2;if($e(h,l)){let u=Qe(n,c),f=at(h,l);Np(e,t,i,u,f,s,r,o)}else{let u=nt(n);ai(u,a,i,r,o)&&Qh(u,e,t,i,s,r,o);let f=st(n,c);ai(f,a,i,r,o)&&Qh(f,e,t,i,s,r,o)}}var HS=["x","y","z"];function Wp(n,e,t,i,s,r){He.setBuffer(n._roots[e]);let o=null;return ai(0,He.float32Array,i,s,r)&&(o=eu(0,n,t,i,s,r)),He.clearBuffer(),o}function eu(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=He,c=n*2;if($e(c,a)){let d=Qe(n,l),u=at(c,a);return Fp(e,t,i,d,u,s,r)}else{let d=zn(n,l),u=HS[d],p=i.direction[u]>=0,_,g;p?(_=nt(n),g=st(n,l)):(_=st(n,l),g=nt(n));let v=ai(_,o,i,s,r)?eu(_,e,t,i,s,r):null;if(v){let b=v.point[u];if(p?b<=o[g+d]:b>=o[g+d+3])return v}let y=ai(g,o,i,s,r)?eu(g,e,t,i,s,r):null;return v&&y?v.distance<=y.distance?v:y:v||y||null}}var Gl=new je,gr=new Kt,vr=new Kt,vo=new Oe,Xp=new Rt,Wl=new Rt;function qp(n,e,t,i){He.setBuffer(n._roots[e]);let s=tu(0,n,t,i);return He.clearBuffer(),s}function tu(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=He,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),Xp.set(t.boundingBox.min,t.boundingBox.max,i),s=Xp),$e(l,o)){let h=e.geometry,d=h.index,u=h.attributes.position,f=t.index,p=t.attributes.position,_=Qe(n,a),g=at(l,o);if(vo.copy(i).invert(),t.boundsTree)return dt(n,r,Wl),Wl.matrix.copy(vo),Wl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Wl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(i),v.b.applyMatrix4(i),v.c.applyMatrix4(i),v.needsUpdate=!0;for(let S=_,y=g+_;S<y;S++)if(ft(vr,3*e.resolveTriangleIndex(S),d,u),vr.needsUpdate=!0,v.intersectsTriangle(vr))return!0;return!1}});{let m=Wn(t);for(let v=_,S=g+_;v<S;v++){let y=e.resolveTriangleIndex(v);ft(gr,3*y,d,u),gr.a.applyMatrix4(vo),gr.b.applyMatrix4(vo),gr.c.applyMatrix4(vo),gr.needsUpdate=!0;for(let b=0,w=m*3;b<w;b+=3)if(ft(vr,b,f,p),vr.needsUpdate=!0,gr.intersectsTriangle(vr))return!0}}}else{let h=nt(n),d=st(n,a);return dt(h,r,Gl),!!(s.intersectsBox(Gl)&&tu(h,e,t,i,s)||(dt(d,r,Gl),s.intersectsBox(Gl)&&tu(d,e,t,i,s)))}}var Xl=new Oe,iu=new Rt,xo=new Rt,GS=new L,WS=new L,XS=new L,qS=new L;function Yp(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),iu.set(e.boundingBox.min,e.boundingBox.max,t),iu.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,d=e.index,u=ui.getPrimitive(),f=ui.getPrimitive(),p=GS,_=WS,g=null,m=null;s&&(g=XS,m=qS);let v=1/0,S=null,y=null;return Xl.copy(t).invert(),xo.matrix.copy(Xl),n.shapecast({boundsTraverseOrder:b=>iu.distanceToBox(b),intersectsBounds:(b,w,x)=>x<v&&x<o?(w&&(xo.min.copy(b.min),xo.max.copy(b.max),xo.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(e.boundsTree){let x=e.boundsTree;return x.shapecast({boundsTraverseOrder:M=>xo.distanceToBox(M),intersectsBounds:(M,P,A)=>A<v&&A<o,intersectsRange:(M,P)=>{for(let A=M,R=M+P;A<R;A++){let I=x.resolveTriangleIndex(A);ft(f,3*I,d,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let U=b,C=b+w;U<C;U++){let N=n.resolveTriangleIndex(U);ft(u,3*N,c,l),u.needsUpdate=!0;let z=u.distanceToTriangle(f,p,g);if(z<v&&(_.copy(p),m&&m.copy(g),v=z,S=U,y=A),z<r)return!0}}}})}else{let x=Wn(e);for(let M=0,P=x;M<P;M++){ft(f,3*M,d,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let A=b,R=b+w;A<R;A++){let I=n.resolveTriangleIndex(A);ft(u,3*I,c,l),u.needsUpdate=!0;let U=u.distanceToTriangle(f,p,g);if(U<v&&(_.copy(p),m&&m.copy(g),v=U,S=A,y=M),U<r)return!0}}}}}),ui.releasePrimitive(u),ui.releasePrimitive(f),v===1/0?null:(i.point?i.point.copy(_):i.point=_.clone(),i.distance=v,i.faceIndex=S,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(Xl),_.applyMatrix4(Xl),s.distance=_.sub(s.point).length(),s.faceIndex=y),i)}function nu(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var ql=new Rt,Yl=new Cn,$p=new L,Zp=new Oe,Jp=new L,su=["getX","getY","getZ"],$l=class n extends Fl{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,s=e._roots,r=e._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:s,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new n(t,{...i,[ao]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){let c=t.getIndex();if(c===null){let h=new ut(e.index,1,!1);t.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let d=c[h],u=new Uint32Array(d),f=new Uint16Array(d);for(let p=0,_=d.byteLength/32;p<_;p++){let g=8*p,m=2*g;$e(m,f)||(u[g+6]=u[g+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[e]:e)*3,h=c+0,d=c+1,u=c+2;a&&(h=a[h],d=a[d],u=a[u]);for(let f=0;f<3;f++){let p=o[su[f]](h),_=o[su[f]](d),g=o[su[f]](u),m=p;_<m&&(m=_),g<m&&(m=g);let v=p;_>v&&(v=_),g>v&&(v=g),t[i+f]=m,t[i+f+3]=v}return t}computePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(e<0||t+e-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,d=3;o.isInterleavedBufferAttribute&&(d=o.data.stride);let u=["getX","getY","getZ"],f=i.offset;for(let p=e,_=e+t;p<_;p++){let m=(r?r[p]:p)*3,v=(p-f)*6,S=m+0,y=m+1,b=m+2;a&&(S=a[S],y=a[y],b=a[b]),l||(S=S*d+h,y=y*d+h,b=b*d+h);for(let w=0;w<3;w++){let x,M,P;l?(x=o[u[w]](S),M=o[u[w]](y),P=o[u[w]](b)):(x=c[S+w],M=c[y+w],P=c[b+w]);let A=x;M<A&&(A=M),P<A&&(A=P);let R=x;M>R&&(R=M),P>R&&(R=P);let I=(R-A)/2,U=w*2;i[v+U+0]=A+I,i[v+U+1]=I+(Math.abs(A)+I)*rr}}return i}raycastObject3D(e,t,i=[]){let{material:s}=e;if(s===void 0)return;Zp.copy(e.matrixWorld).invert(),Yl.copy(t.ray).applyMatrix4(Zp),Jp.setFromMatrixScale(e.matrixWorld),$p.copy(Yl.direction).multiply(Jp);let r=$p.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(Yl,s,o,a);l=nu(l,e,t),l&&i.push(l)}else{let l=this.raycast(Yl,s,o,a);for(let c=0,h=l.length;c<h;c++){let d=nu(l[c],e,t);d&&i.push(d)}}return i}refit(e=null){return(this.indirect?Hp:Lp)(this,e)}raycast(e,t=Bi,i=0,s=1/0){let r=this._roots,o=[],a=this.indirect?Gp:Op;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,i,s);return o}raycastFirst(e,t=Bi,i=0,s=1/0){let r=this._roots,o=null,a=this.indirect?Wp:Bp;for(let l=0,c=r.length;l<c;l++){let h=a(this,l,t,e,i,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(e,t){let i=!1,s=this._roots,r=this.indirect?qp:kp;for(let o=0,a=s.length;o<a&&(i=r(this,o,e,t),!i);o++);return i}shapecast(e){let t=ui.getPrimitive(),i=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?Up:Dp});return ui.releasePrimitive(t),i}bvhcast(e,t,i){let{intersectsRanges:s,intersectsTriangles:r}=i,o=ui.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?p=>{let _=this.resolveTriangleIndex(p);ft(o,_*3,a,l)}:p=>{ft(o,p*3,a,l)},h=ui.getPrimitive(),d=e.geometry.index,u=e.geometry.attributes.position,f=e.indirect?p=>{let _=e.resolveTriangleIndex(p);ft(h,_*3,d,u)}:p=>{ft(h,p*3,d,u)};if(r){if(!(e instanceof n))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let p=(_,g,m,v,S,y,b,w)=>{for(let x=m,M=m+v;x<M;x++){f(x),h.a.applyMatrix4(t),h.b.applyMatrix4(t),h.c.applyMatrix4(t),h.needsUpdate=!0;for(let P=_,A=_+g;P<A;P++)if(c(P),o.needsUpdate=!0,r(o,h,P,x,S,y,b,w))return!0}return!1};if(s){let _=s;s=function(g,m,v,S,y,b,w,x){return _(g,m,v,S,y,b,w,x)?!0:p(g,m,v,S,y,b,w,x)}}else s=p}return super.bvhcast(e,t,{intersectsRanges:s})}intersectsBox(e,t){return ql.set(e.min,e.max,t),ql.needsUpdate=!0,this.shapecast({intersectsBounds:i=>ql.intersectsBox(i),intersectsTriangle:i=>ql.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},s={},r=0,o=1/0){return(this.indirect?Yp:Vp)(this,e,t,i,s,r,o)}closestPointToPoint(e,t={},i=0,s=1/0){return wp(this,e,t,i,s)}};function YS(n){switch(n){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function $S(n){switch(n){case 1:return Pi;case 2:return Zi;case 3:return vt;case 4:return vt}}function Kp(n){switch(n){case 1:return Un;case 2:return On;case 3:return Ji;case 4:return Ji}}var Zl=class extends bt{constructor(){super(),this.minFilter=Ke,this.magFilter=Ke,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,i=e.itemSize,s=e.count;if(t!==null){if(i*s%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=s*i/t}let r=e.itemSize,o=e.count,a=e.normalized,l=e.array.constructor,c=l.BYTES_PER_ELEMENT,h=this._forcedType,d=r;if(h===null)switch(l){case Float32Array:h=mt;break;case Uint8Array:case Uint16Array:case Uint32Array:h=At;break;case Int8Array:case Int16Array:case Int32Array:h=$i;break}let u,f,p,_,g=YS(r);switch(h){case mt:p=1,f=$S(r),a&&c===1?(_=l,g+="8",l===Uint8Array?u=Ct:(u=Zs,g+="_SNORM")):(_=Float32Array,g+="32F",u=mt);break;case $i:g+=c*8+"I",p=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,f=Kp(r),c===1?(_=Int8Array,u=Zs):c===2?(_=Int16Array,u=Gr):(_=Int32Array,u=$i);break;case At:g+=c*8+"UI",p=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,f=Kp(r),c===1?(_=Uint8Array,u=Ct):c===2?(_=Uint16Array,u=Yi):(_=Uint32Array,u=At);break}d===3&&(f===vt||f===Ji)&&(d=4);let m=Math.ceil(Math.sqrt(o))||1,v=d*m*m,S=new _(v),y=e.normalized;e.normalized=!1;for(let b=0;b<o;b++){let w=d*b;S[w]=e.getX(b)/p,r>=2&&(S[w+1]=e.getY(b)/p),r>=3&&(S[w+2]=e.getZ(b)/p,d===4&&(S[w+3]=1)),r>=4&&(S[w+3]=e.getW(b)/p)}e.normalized=y,this.internalFormat=g,this.format=f,this.type=u,this.image.width=m,this.image.height=m,this.image.data=S,this.needsUpdate=!0,this.dispose(),e.itemSize=i,e.count=s}},Jl=class extends Zl{constructor(){super(),this._forcedType=At}};var Xn=class extends Zl{constructor(){super(),this._forcedType=mt}};var Kl=class{constructor(){this.index=new Jl,this.position=new Xn,this.bvhBounds=new bt,this.bvhContents=new bt,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(JS(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let i=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==i.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let s=Xh(ho(t));this._cachedIndexAttr=new ut(s,1,!1)}ZS(t,i,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:i,bvhContents:s}=this;e&&e.dispose(),t&&t.dispose(),i&&i.dispose(),s&&s.dispose()}};function ZS(n,e,t){let i=t.array,s=n.index?n.index.array:null;for(let r=0,o=e.length;r<o;r++){let a=3*r,l=3*e[r];for(let c=0;c<3;c++)i[a+c]=s?s[l+c]:l+c}}function JS(n,e,t){let i=n._roots;if(i.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let s=i[0],r=new Uint16Array(s),o=new Uint32Array(s),a=new Float32Array(s),l=s.byteLength/32,c=2*Math.ceil(Math.sqrt(l/2)),h=new Float32Array(4*c*c),d=Math.ceil(Math.sqrt(l)),u=new Uint32Array(2*d*d);for(let f=0;f<l;f++){let p=f*32/4,_=p*2,g=p;for(let m=0;m<3;m++)h[8*f+0+m]=a[g+0+m],h[8*f+4+m]=a[g+3+m];if($e(_,r)){let m=at(_,r),v=Qe(p,o),S=-65536|m;u[f*2+0]=S,u[f*2+1]=v}else{let m=o[p+6],v=zn(p,o);u[f*2+0]=v,u[f*2+1]=m}}e.image.data=h,e.image.width=c,e.image.height=c,e.format=vt,e.type=mt,e.internalFormat="RGBA32F",e.minFilter=Ke,e.magFilter=Ke,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=u,t.image.width=d,t.image.height=d,t.format=On,t.type=At,t.internalFormat="RG32UI",t.minFilter=Ke,t.magFilter=Ke,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}var tn={};qm(tn,{bvh_distance_functions:()=>jp,bvh_ray_functions:()=>ou,bvh_struct_definitions:()=>Qp,common_functions:()=>ru});var ru=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var jp=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var ou=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`;var Qp=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var TC=`
	${ru}
	${ou}
`;var em={position:3,color:4,uvLayer:4,photonSurface:1};function tm({bvhBounds:n,bvhContents:e}){let t=n.image.data,i=e.image.data,s=[0,0];for(;s.length;){let r=s.pop(),o=s.pop();if(t[o*8+3]=r,!(i[o*2]>>>16)){let l=o+i[o*2+1];s.push(l,r,o+1,l)}}n.needsUpdate=!0}function im(n,e){let{vertexCount:t,indexCount:i,rootBytes:s,bvhVersion:r,floors:o}=e,a=Object.values(em).reduce((f,p)=>f+p,0),l=(t*a+i)*4;if(l+s!==n.byteLength||!t||!i||!s)throw new Error("The building geometry does not match the manifest.");let c=new si,h=0;for(let[f,p]of Object.entries(em)){let _=new Float32Array(n,h,t*p);c.setAttribute(f,new ut(_,p)),h+=_.byteLength}let d=new Uint32Array(n,h,i);c.setIndex(new ut(d,1)),c.userData.floors=new Map(o.map(({id:f,min:p,max:_,...g})=>[f,{...g,bounds:new je(new L(...p),new L(..._))}]));let u=$l.deserialize({roots:[n.slice(l)],index:d,version:r},c);return{geometry:c,bvh:u}}var KS=.2+.1*Math.SQRT1_2;function jS(n,e,t,i){let s=!1,[r,o]=n.at(-1);for(let[a,l]of n){if(o>t!=l>t&&e<r+(t-o)*(a-r)/(l-o)&&(s=!s),i){let c=a-r,h=l-o,d=c*c+h*h,u=d?Math.max(0,Math.min(1,((e-r)*c+(t-o)*h)/d)):0;if((e-r-u*c)**2+(t-o-u*h)**2<i**2)return!1}r=a,o=l}return s}function sm(n,e){let t=n.stacked_ray_view;if(!e||!t||n.asset_sha256!==e.modelRevision||t.photons?.sha256!==e.photonRevision||![t.geometry,t.mobileGeometry].every(s=>e.geometryRevisions.includes(s?.sha256)))return;let i=e.doors.map(([s,r,o])=>{let a=t.doorIds.indexOf(s);return{bit:a<0?0:1<<a,endpoints:1<<r|1<<o}});if(!i.some(s=>!s.bit))return{...e,doors:i}}function rm(n,e,t,i){let s=0;for(let[r,o]of n.entries())if(o.outlines.some(a=>jS(a,e,t,i))){if(s)return 0;s=r+1}return s}function om({rooms:n}){let e=n.flatMap(a=>a.outlines.flat()),t=Math.min(...e.map(a=>a[0])),i=Math.min(...e.map(a=>a[1])),s=Math.ceil((Math.max(...e.map(a=>a[0]))-t)/.1),r=Math.ceil((Math.max(...e.map(a=>a[1]))-i)/.1),o=new Uint8Array(s*r);for(let a=0;a<r;a++)for(let l=0;l<s;l++)o[l+a*s]=rm(n,t+(l+.5)*.1,i+(a+.5)*.1,KS);return{pixels:o,width:s,height:r,bounds:[t,i,1/.1,1/.1]}}function nm(n,e,t){let i=t;for(;;){let s=i;for(let{bit:r,endpoints:o}of n)e&r&&i&o&&(s|=o);if(s===i)return i;i=s}}function am(n,e,t,i,s,r=!1){if(e?.length!==t.length)return 0;let o=i^s,a=n.doors.reduce((c,h)=>c|h.bit,0);if(!r&&o&~a)return 0;let l=0;for(let{bit:c,endpoints:h}of n.doors)o&c&&(l|=h);for(let[c,h]of t.entries()){let d=e[c];if(["r","g","b"].every(g=>d.color[g]*d.power===h.color[g]*h.power))continue;let[u,f,p]=h.position,_=f>=n.heights[0]&&f<=n.heights[1]&&rm(n.rooms,u,p,0);if(_)l|=1<<_;else if(!r)return 0}return nm(n.doors,i,l)|nm(n.doors,s,l)}var QS=new Ln(-1,1,1,-1,0,1),au=class extends si{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}},eb=new au,Si=class{constructor(e){this._mesh=new Bt(eb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,QS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var _o=`
  float noiseLuminance(vec3 color) {
    return dot(color, vec3(.2126, .7152, .0722));
  }

  float splitSign(uint index) {
    // Split the Halton sequence by bit parity. Simple odd/even assignment
    // would put each half on a different side of the pixel along base 2.
    index ^= index >> 8u;
    index ^= index >> 4u;
    index ^= index >> 2u;
    index ^= index >> 1u;
    return (index & 1u) == 0u ? 1. : -1.;
  }

  float decodeSplitLuminance(float stored, bool byteEncoded) {
    if (!byteEncoded) return stored;
    float level = (floor(stored * 255. + .5) - 128.) / 127.;
    return level * abs(level);
  }
`,lm=`
  float encodeSplitByte(float value, float dither) {
    float magnitude = clamp(abs(value), 0., 1.);
    float level = floor(127. * sqrt(magnitude));
    float lo = level / 127.;
    float hi = min(1., (level + 1.) / 127.);
    // Round in linear space while storing more precision near zero.
    float chance = (magnitude - lo * lo) / max(hi * hi - lo * lo, .000001);
    return (128. + sign(value) * (level + float(dither < chance))) / 255.;
  }
`,xr=`
  vec3 displayResponse(vec3 result, bool toneMap, float exposure) {
    if (toneMap) {
      result *= exposure;
      result /= vec3(1.) + result;
    }
    return mix(12.92 * result, 1.055 * pow(result, vec3(1. / 2.4)) - .055,
      step(vec3(.0031308), result));
  }
`,cm=`
  ${_o}
  float visibleNoise(vec4 accumulated, float count, bool byteEncoded, float exposure) {
    float center = noiseLuminance(accumulated.rgb);
    if (center <= 0.) return 0.;
    float delta = decodeSplitLuminance(accumulated.a, byteEncoded);
    float imbalance = mod(count, 2.) == 0. ? 0. : splitSign(uint(count) - 1u) / count;
    // Reconstruct the two luminance estimates. Use the mean hue for both so
    // the comparison follows the actual tone mapping without a second RGB buffer.
    vec3 colorA = accumulated.rgb * (max(0., 1. + delta / center) / (1. + imbalance));
    vec3 colorB = accumulated.rgb * (max(0., 1. - delta / center) / (1. - imbalance));
    return .5 * abs(noiseLuminance(displayResponse(colorA, !byteEncoded, exposure)) -
      noiseLuminance(displayResponse(colorB, !byteEncoded, exposure)));
  }
`;var nn=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,cu=1,hu=2,nb=`
  bool sameReferenceSurface(float before, float after) {
    float depthTolerance = .02 + .005 * max(before, after);
    return (before > 0. && after > 0. && abs(after - before) < depthTolerance)
      || (before == 0. && after == 0.);
  }
`,hm=`
  uniform sampler2D image, historyImage, coverage, previewImage, sampleCounts;
  uniform sampler2D cameraParent, cameraGuide, cameraDepth, cameraCoverage;
  uniform int cameraStride, cameraParentStride;
  uniform bool refineCamera, useCameraGuide;
  uniform bool toneMap, linearOutput, tiled, useHistory, usePreview, liveHistory, showActiveTiles;
  uniform bool showSampleHeatmap;
  uniform bool encodeRadiance, modelView;
  uniform float exposure, transitionProgress, skyPower, cloud, cameraPreviewSamples;
  uniform float sampleHeatExponent, historyExposure;
  uniform bool historyToneMap;
  uniform mat4 cameraWorldMatrix, invProjectionMatrix;
  uniform vec2 renderSize, cameraClip;
  varying vec2 vUv;

  ${xr}
  ${gn}
  ${tr}
  ${hp}
  vec3 displayColor(vec3 result) {
    return displayResponse(result, toneMap, exposure);
  }

  ivec2 imagePixel() {
    ivec2 size = ivec2(renderSize);
    return min(ivec2(vUv * vec2(size)), size - 1);
  }

  vec3 backgroundColor() {
    vec4 viewRay = invProjectionMatrix * vec4(2. * vUv - 1., .5, 1.);
    vec3 ray = mat3(cameraWorldMatrix) * (viewRay.xyz / viewRay.w);
    vec3 background = skyBackground(vUv.y, ray.y, skyPower, cloud);
    return encodeRadiance && !modelView ? (background * exposure) / (1. + background * exposure) : background;
  }

  vec3 historyColor() {
    vec3 before = texture2D(historyImage, vUv).rgb;
    // The displayed settings can change while the old image is still on
    // screen. Preserve its response in the new frame's radiance space.
    if (historyToneMap && toneMap) return before * historyExposure / exposure;
    if (historyToneMap) {
      before *= historyExposure;
      return before / (1. + before);
    }
    if (toneMap) return before / (max(vec3(.0001), 1. - before) * exposure);
    return before;
  }

  vec3 cameraLevel(sampler2D rays, ivec2 pixel, int stride) {
    ivec2 size = textureSize(rays, 0);
    ivec2 base = 2 * (pixel / (2 * stride));
    vec3 color = vec3(0.);
    float total = 0.;
    for (int i = 0; i < 4; i++) {
      ivec2 at = base + ivec2(i % 2, i / 2);
      if (any(greaterThanEqual(at, size))) continue;
      ivec2 extent = min(ivec2(stride), ivec2(renderSize) - at * stride);
      float area = float(extent.x * extent.y);
      color += area * texelFetch(rays, at, 0).rgb;
      total += area;
    }
    return color / max(total, 1.);
  }

  vec3 hierarchyColor(ivec2 pixel) {
    // Each 2\xD72 parent becomes visible once all of its child rays can contribute.
    if (cameraParentStride > 0 &&
        texelFetch(cameraCoverage, pixel / (cameraStride * ${32}), 0).r < .5) {
      return cameraLevel(cameraParent, pixel, cameraParentStride);
    }
    return cameraLevel(previewImage, pixel, cameraStride);
  }

  float cameraDistance(vec2 uv) {
    float depth = texture2D(cameraDepth, uv).r;
    return cameraClip.x * cameraClip.y / mix(cameraClip.y, cameraClip.x, depth);
  }

  vec3 refinedCameraColor(ivec2 pixel, float tileCoverage) {
    if (tileCoverage < .5) return hierarchyColor(pixel);
    vec3 fresh = texelFetch(image, pixel, 0).rgb;
    if (!useCameraGuide) return fresh;
    float count = texelFetch(sampleCounts, pixel / ${16}, 0).r;
    float weight = 1. - smoothstep(1., 8., count);
    if (weight <= 0.) return fresh;

    vec2 uv = (vec2(pixel) + .5) / renderSize;
    vec3 guide = texture2D(cameraGuide, uv).rgb;
    float depth = cameraDistance(uv);
    vec3 total = vec3(0.);
    float sum = 0.;
    // The first four leaves refine their parent together. As each leaf gains
    // samples its own estimate takes over. Depth and color keep edges sharp.
    ivec2 base = (pixel / 2) * 2;
    for (int i = 0; i < 4; i++) {
      ivec2 at = base + ivec2(i % 2, i / 2);
      if (any(greaterThanEqual(at, ivec2(renderSize)))) continue;
      vec2 other = (vec2(at) + .5) / renderSize;
      if (abs(cameraDistance(other) - depth) > .015 + .02 * depth) continue;
      vec3 delta = texture2D(cameraGuide, other).rgb - guide;
      float confidence = exp2(-80. * dot(delta, delta));
      total += confidence * texelFetch(image, at, 0).rgb;
      sum += confidence;
    }
    return mix(fresh, total / max(sum, 1.e-4), weight);
  }

  vec3 presentedColor(ivec2 pixel, float tileCoverage, bool background) {
    if (!tiled) return cameraStride > 0 ? hierarchyColor(pixel) : texture2D(previewImage, vUv).rgb;
    if (refineCamera) return background ? backgroundColor() : refinedCameraColor(pixel, tileCoverage);
    if (usePreview && cameraPreviewSamples > 0.) {
      vec3 preview = texture2D(previewImage, vUv).rgb;
      if (tileCoverage < .5) return preview;
      vec3 fresh = background ? backgroundColor() : texelFetch(image, pixel, 0).rgb;
      return mix(preview, fresh, smoothstep(0., cameraPreviewSamples, tileCoverage));
    }
    if (useHistory || usePreview) {
      if (tileCoverage < .5 || (!liveHistory && transitionProgress == 0.)) {
        return useHistory ? historyColor() : texture2D(previewImage, vUv).rgb;
      }
      vec3 fresh = background ? backgroundColor() : texelFetch(image, pixel, 0).rgb;
      // Live controls show the newest affected tile as soon as it can be
      // presented. Only tiles still waiting for a sample keep the old image.
      if (liveHistory) return fresh;
      vec3 before = useHistory ? historyColor() : texture2D(previewImage, vUv).rgb;
      return mix(before, fresh, smoothstep(0., 1., transitionProgress));
    }
    if (background || tileCoverage < .5) return backgroundColor();
    return texelFetch(image, pixel, 0).rgb;
  }

  const float HEATMAP_TINT = .68;

  void main() {
    ivec2 pixel = imagePixel();
    ivec2 tile = pixel / ${16};
    float tileCoverage = tiled ? texelFetch(coverage, tile, 0).r * 255. : 0.;
    bool background = abs(tileCoverage - ${254}.) < .5;
    vec3 result = presentedColor(pixel, tileCoverage, background);
    if (!linearOutput) {
      result = displayColor(result);
      if (tiled && showActiveTiles && !background && tileCoverage < ${255-.5}) {
        result = mix(result, vec3(1., .08, .12), .24);
      }
      if (tiled && showSampleHeatmap && !background && tileCoverage > .5) {
        float count = texelFetch(sampleCounts, tile, 0).r;
        result = mix(result, sampleHeatColor(count, sampleHeatExponent), HEATMAP_TINT);
      }
    }
    gl_FragColor = vec4(result, 1.);
  }
`,um=`
  uniform highp usampler2D jobTexture;
  uniform vec2 renderSize;
  flat varying ivec2 batchOrigin;
  void main() {
    int columns = textureSize(jobTexture, 0).x;
    ivec2 slot = ivec2(gl_InstanceID % columns, gl_InstanceID / columns);
    ivec2 tile = ivec2(texelFetch(jobTexture, slot, 0).xy);
    batchOrigin = (slot - tile) * ${16};
    vec2 pixel = (vec2(tile) + position.xy) * ${16}.;
    gl_Position = vec4(2. * pixel / renderSize - 1., 0., 1.);
  }
`,dm=`
  uniform sampler2D batchImage;
  flat varying ivec2 batchOrigin;
  void main() {
    gl_FragColor = texelFetch(batchImage, ivec2(gl_FragCoord.xy) + batchOrigin, 0);
  }
`,fm=`
  uniform sampler2D beforeReference, afterReference, beforePhotons, afterPhotons;
  uniform bool retainUnmapped;
  uniform uint affectedRooms;
  uniform vec2 renderSize;
  uniform float exposure;

  ${nb}
  ${xr}

  float change(vec3 before, vec3 after) {
    vec3 difference = abs(displayResponse(before, true, exposure) - displayResponse(after, true, exposure));
    return max(difference.r, max(difference.g, difference.b));
  }

  void main() {
    ivec2 size = textureSize(beforeReference, 0);
    vec2 scale = vec2(size) / renderSize;
    vec2 start = vec2(ivec2(gl_FragCoord.xy) * ${16});
    ivec2 lo = ivec2(floor(start * scale));
    ivec2 hi = min(size, ivec2(ceil((start + ${16}.) * scale)));
    float direct = 0., photons = 0.;
    bool unchanged = true;
    bool touchesAffected = false;
    if (retainUnmapped || affectedRooms != 0u) {
      // Include neighboring reference pixels when testing tile boundaries.
      lo = max(ivec2(0), lo - 1);
      hi = min(size, hi + 1);
    }
    for (int y = lo.y; y < hi.y; y++) {
      for (int x = lo.x; x < hi.x; x++) {
        ivec2 at = ivec2(x, y);
        vec4 before = texelFetch(beforeReference, at, 0);
        vec4 after = texelFetch(afterReference, at, 0);
        vec4 oldPhotons = texelFetch(beforePhotons, at, 0);
        vec4 newPhotons = texelFetch(afterPhotons, at, 0);
        direct = sameReferenceSurface(before.a, after.a) ? max(direct, change(before.rgb, after.rgb)) : 1.;
        photons = max(photons, change(oldPhotons.rgb, newPhotons.rgb));
        if (retainUnmapped || affectedRooms != 0u) {
          uint coverage = (1u << uint(oldPhotons.a)) | (1u << uint(newPhotons.a));
          touchesAffected = touchesAffected || (coverage & affectedRooms) != 0u;
          unchanged = unchanged && (retainUnmapped || oldPhotons.a > 0.) && oldPhotons.a == newPhotons.a
            && all(equal(before, after)) && all(equal(oldPhotons.rgb, newPhotons.rgb));
        }
      }
    }
    // Keep peaks so a thin edge can promote a tile even if most pixels agree.
    direct = smoothstep(.02, .35, direct);
    photons = smoothstep(.02, .35, photons);
    float roomHint = touchesAffected ? ${cu}.
      : (retainUnmapped || affectedRooms != 0u) && unchanged ? ${hu}. : 0.;
    gl_FragColor = vec4(max(direct, photons), photons, direct, roomHint / 255.);
  }
`,pm=`
  uniform sampler2D batchImage;
  uniform highp usampler2D jobTexture;
  uniform int jobCount;
  uniform vec2 renderSize;
  uniform float exposure;
  uniform bool encodeRadiance;
  ${xr}
  ${cm}
  void main() {
    ivec2 slot = ivec2(gl_FragCoord.xy);
    if (slot.x + slot.y * textureSize(jobTexture, 0).x >= jobCount) discard;
    uvec4 job = texelFetch(jobTexture, slot, 0);
    if (job.w == 0u) discard;
    ivec2 size = min(ivec2(${16}), ivec2(renderSize) - ivec2(job.xy) * ${16});
    ivec2 origin = slot * ${16};
    float count = float(job.z + 1u);
    float sumSquares = 0., peak = 0.;
    for (int y = 0; y < size.y; y++) {
      for (int x = 0; x < size.x; x++) {
        float error = visibleNoise(texelFetch(batchImage, origin + ivec2(x, y), 0), count, encodeRadiance, exposure);
        sumSquares += error * error;
        peak = max(peak, error);
      }
    }
    float rms = sqrt(sumSquares / float(size.x * size.y));
    // Broad grain gets a full vote. A strong isolated sparkle can still keep a tile active.
    gl_FragColor = vec4(max(rms, peak * ${.2}), rms, peak, 1.);
  }
`;var ec=`
  uniform highp sampler2D photonIrradiance;
  uniform highp usampler2D photonKeys;
  uniform uint photonMask;
  uniform int maxPhotonProbes;
  uniform vec3 photonOrigin, photonGrid;
  uniform float photonCellSize;
  vec4 photonCell(ivec3 at, int face, uint receiver) {
    ivec3 grid = ivec3(photonGrid);
    if (any(lessThan(at, ivec3(0))) || any(greaterThanEqual(at, grid))) return vec4(0.);
    uint index = uint(at.x + grid.x * (at.y + grid.y * (face + 6 * at.z)));
    uint key = (index << ${12}u) | receiver;
    uint mixed = (key ^ (key >> 16u)) * ${Mh}u;
    uint slot = (mixed ^ (mixed >> 15u)) & photonMask;
    uint width = uint(textureSize(photonKeys, 0).x);
    for (int probe = 0; probe < maxPhotonProbes; probe++) {
      ivec2 texel = ivec2(slot % width, slot / width);
      uint stored = texelFetch(photonKeys, texel, 0).r;
      if (stored == key) return texelFetch(photonIrradiance, texel, 0);
      if (stored == 0u) break;
      slot = (slot + 1u) & photonMask;
    }
    return vec4(0.);
  }

  vec4 cachedIrradiance(vec3 point, vec3 normal, uint receiver) {
    vec3 cell = (point + normal * .002 - photonOrigin) / photonCellSize;
    vec3 n = abs(normal);
    int axis = n.x >= max(n.y, n.z) ? 0 : n.y >= n.z ? 1 : 2;
    int face = 2 * axis + (normal[axis] < 0. ? 1 : 0);
    int u = (axis + 1) % 3, v = (axis + 2) % 3;
    ivec3 at = ivec3(floor(cell - .5));
    at[axis] = int(floor(cell[axis]));
    vec3 fraction = fract(cell - .5);
    ivec3 stepU = ivec3(0), stepV = ivec3(0);
    stepU[u] = 1;
    stepV[v] = 1;
    // Interpolate only deposits from this receiving surface. Two parallel
    // ceilings on opposite sides of a wall may occupy the same grid cell.
    return mix(
      mix(photonCell(at, face, receiver), photonCell(at + stepU, face, receiver), fraction[u]),
      mix(photonCell(at + stepV, face, receiver), photonCell(at + stepV + stepU, face, receiver), fraction[u]),
      fraction[v]);
  }
`;var mm=`
  #if defined(RAY_GUIDED_SKY) && !defined(RAY_NO_BOUNCE)
  uniform highp sampler2D skyGuide;
  uniform vec2 skyGuideGrid;
  uniform vec4 skyGuideBounds;
  uniform float skyGuideTop;

  vec3 sampleSkylightDirection(vec3 origin, vec3 normal, vec2 point, float selector,
                               float guideShare, out float throughput) {
    vec3 ray = hemisphere(normal, point);
    throughput = 1.;
    if (skyGuideGrid.x == 0. || origin.y < skyGuideBounds.w - .01 || origin.y > skyGuideTop + .01) {
      return ray;
    }
    ivec2 cell = ivec2(floor((origin.xz - skyGuideBounds.xy) * skyGuideBounds.z));
    if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, ivec2(skyGuideGrid)))) {
      return ray;
    }
    ivec4 candidates = ivec4(texelFetch(skyGuide, cell, 0));
    vec4 weights = vec4(0.);
    vec4 centers[4], shapes[4];
    for (int i = 0; i < 4; i++) {
      if (candidates[i] == 0) break;
      int row = int(skyGuideGrid.y) + candidates[i] - 1;
      centers[i] = texelFetch(skyGuide, ivec2(0, row), 0);
      shapes[i] = texelFetch(skyGuide, ivec2(1, row), 0);
      vec3 offset = centers[i].xyz - origin;
      float distanceSquared = max(.01, dot(offset, offset));
      vec3 aim = offset * inversesqrt(distanceSquared);
      vec2 across = vec2(-shapes[i].y, shapes[i].x);
      float area = 4. * centers[i].w * shapes[i].z;
      weights[i] = area * abs(dot(across, aim.xz)) * max(0., dot(normal, aim)) / distanceSquared;
    }
    float total = dot(weights, vec4(1.));
    if (total <= 0.) return ray;

    // Use one visibility ray for the full mixture. Retain cosine sampling for
    // openings outside the guide, including stairwells and open doorways.
    if (selector < guideShare) {
      float remaining = selector / guideShare * total;
      for (int i = 0; i < 4; i++) {
        if (remaining < weights[i]) {
          vec2 uv = 2. * point - 1.;
          vec3 horizontal = vec3(shapes[i].x, 0., shapes[i].y);
          vec3 offset = centers[i].xyz - origin + horizontal * (uv.x * centers[i].w);
          offset.y += uv.y * shapes[i].z;
          ray = normalize(offset);
          break;
        }
        remaining -= weights[i];
      }
    }
    float cosinePdf = max(0., dot(normal, ray)) / 3.14159265;
    if (cosinePdf <= 0.) {
      throughput = 0.;
      return ray;
    }
    float portalPdf = 0.;
    for (int i = 0; i < 4; i++) {
      if (weights[i] <= 0.) continue;
      vec2 across = vec2(-shapes[i].y, shapes[i].x);
      float rayCosine = dot(across, ray.xz);
      if (abs(rayCosine) < .000001) continue;
      vec3 offset = centers[i].xyz - origin;
      float distance = dot(across, offset.xz) / rayCosine;
      vec3 at = distance * ray - offset;
      if (distance > 0. && abs(at.y) <= shapes[i].z && abs(dot(at.xz, shapes[i].xy)) <= centers[i].w) {
        float area = 4. * centers[i].w * shapes[i].z;
        portalPdf += (weights[i] / total) * distance * distance / (area * abs(rayCosine));
      }
    }
    throughput = cosinePdf / mix(cosinePdf, portalPdf, guideShare);
    return ray;
  }
  #endif
`;var sb=48,gm=`
  ivec2 cameraChild(ivec2 parent, ivec2 size, int stride) {
    uint hash = (uint(parent.x) * 73856093u ^ uint(parent.y) * 19349663u) + uint(stride) * 24697u;
    hash = (hash ^ (hash >> 16u)) * 0x7feb352du;
    hash ^= hash >> 15u;
    return min(2 * parent + ivec2(int(hash & 1u), int((hash >> 1u) & 1u)), size - 1);
  }
  ivec2 cameraDescendant(ivec2 cell, ivec2 size, int stride) {
    for (int step = stride / 2; step > 0; step /= 2) {
      cell = cameraChild(cell, (size + step - 1) / step, step);
    }
    return cell;
  }
`,rb=`
  uniform sampler2D rays;
  uniform int patchSize;
  uniform bool encodeRadiance;
  uniform float exposure;
  ${xr}
  ${_o}

  void main() {
    ivec2 size = textureSize(rays, 0);
    ivec2 start = ivec2(gl_FragCoord.xy) * patchSize;
    float sum = 0., groups = 0., peak = 0.;
    for (int y = 0; y < patchSize; y += 2) {
      for (int x = 0; x < patchSize; x += 2) {
        float total = 0., squares = 0., count = 0.;
        for (int i = 0; i < 4; i++) {
          ivec2 at = start + ivec2(x + i % 2, y + i / 2);
          if (any(greaterThanEqual(at, size))) continue;
          vec3 rgb = texelFetch(rays, at, 0).rgb;
          float luminance = noiseLuminance(displayResponse(rgb, !encodeRadiance, exposure));
          total += luminance;
          squares += luminance * luminance;
          count++;
        }
        if (count <= 1.) continue;
        float variance = max(0., squares - total * total / count) / (count - 1.);
        sum += variance;
        groups++;
        peak = max(peak, variance);
      }
    }
    // Rank by the spread of each parent's four strata in display space.
    // A rare sparkle should outrank a patch with no variation.
    float noise = sqrt(max(sum / max(groups, 1.), .08 * peak));
    gl_FragColor = vec4(noise / (.25 + noise), 0., 0., 1.);
  }
`;function ob(n,e,t){let i=4;for(;Math.ceil(n/i)*Math.ceil(e/i)>t;)i*=2;return i}var tc=class{constructor(){let e=()=>new Et(1,1,{type:Pt,depthBuffer:!1,minFilter:Ke,magFilter:Ke});this.current=e(),this.parent=e(),this.noiseTarget=new Et(1,1,{depthBuffer:!1}),this.noiseQuad=new Si(new Mt({uniforms:{rays:{value:null},patchSize:{value:0},encodeRadiance:{value:!1},exposure:{value:1}},vertexShader:nn,fragmentShader:rb,depthTest:!1,depthWrite:!1})),this.finalStride=2,this.reset()}reset(){this.stride=0,this.parentStride=0,this.patches=null,this.nextPatch=0,this.scoring=!1,this.finePriority=null,this.levels=[]}get complete(){return this.patches&&this.nextPatch===this.patches.length}get ready(){return this.stride===this.finalStride&&this.complete&&!!this.finePriority}score(e,t,i,s,r){let{x:o,y:a}=t.renderSize.value;this.noiseTarget.setSize(Math.ceil(o/(i*s)),Math.ceil(a/(i*s)));let l=this.noiseQuad.material.uniforms;l.rays.value=this.current.texture,l.patchSize.value=s*i/this.stride,l.encodeRadiance.value=t.encodeRadiance.value,l.exposure.value=t.exposure.value,r?.beginPass?.("camera-noise"),e.setRenderTarget(this.noiseTarget);try{this.noiseQuad.render(e),r?.checkpoint?.("camera-noise")}finally{e.setRenderTarget(null),l.rays.value=null}}readScores(e){let{width:t,height:i}=this.noiseTarget,s=new Uint8Array(t*i*4);return e.readRenderTargetPixels(this.noiseTarget,0,0,t,i,s),Uint8Array.from({length:t*i},(r,o)=>s[o*4])}render(e,t,i,s,r,o){let{x:a,y:l}=i.renderSize.value;if(!this.stride)this.stride=ob(a,l,s),this.current.setSize(Math.ceil(a/this.stride),Math.ceil(l/this.stride)),this.patches=[{x:0,y:0,width:this.current.width,height:this.current.height}];else if(this.complete){let u=this.stride===this.finalStride?1:this.stride/2,f=u===1?16:32;if(!this.scoring){this.score(e,i,u,f,o),this.scoring=!0;return}this.scoring=!1,o?.beginPass?.("camera-noise-readback");let p=this.readScores(e);if(o?.checkpoint?.("camera-noise-readback"),u===1){this.finePriority=p,this.parent.setSize(1,1),this.parentStride=0,this.releaseCoverage();return}[this.current,this.parent]=[this.parent,this.current],this.parentStride=this.stride,this.stride=u,this.current.setSize(Math.ceil(a/u),Math.ceil(l/u));let{width:_,height:g}=this.current,m=this.noiseTarget.width,v=this.noiseTarget.height;this.releaseCoverage();let S=new Uint8Array(p.length);this.coverage=new bt(S,m,v,Pi),this.patches=Array.from(p,(y,b)=>{let w=b%m*f,x=Math.floor(b/m)*f;return{index:b,x:w,y:x,width:Math.min(f,_-w),height:Math.min(f,g-x),noise:y,tie:Math.imul(b+1,2654435761)>>>0}}).sort((y,b)=>b.noise-y.noise||y.tie-b.tie),this.nextPatch=0}let{width:c,height:h}=this.current;this.current.scissorTest=!0;let d=i.previousFrame.value;i.cameraStride.value=this.stride,i.inheritCameraSamples.value=this.parentStride>0,this.parentStride&&(i.previousFrame.value=this.parent.texture),o?.beginPass?.("camera-refine");try{let u=0;for(let f=0;f<sb&&this.nextPatch<this.patches.length;f++){let p=this.patches[this.nextPatch],_=p.width*p.height;if(f&&u+_>r)break;this.current.scissor.set(p.x,p.y,p.width,p.height),e.setRenderTarget(this.current),t.render(e),this.coverage&&(this.coverage.image.data[p.index]=255),this.nextPatch++,u+=_}this.coverage&&(this.coverage.needsUpdate=!0),o?.checkpoint?.("camera-refine")}finally{e.setRenderTarget(null),this.current.scissorTest=!1,i.previousFrame.value=d,i.cameraStride.value=0,i.inheritCameraSamples.value=!1}if(this.complete){let u=this.parentStride?this.parent.width*this.parent.height:0;this.levels.push({stride:this.stride,sampled:c*h-u,inherited:u})}}releaseCoverage(){this.coverage?.dispose(),this.coverage=null}releaseTargets(){this.current.setSize(1,1),this.parent.setSize(1,1),this.noiseTarget.setSize(1,1),this.releaseCoverage()}dispose(){this.current.dispose(),this.parent.dispose(),this.noiseTarget.dispose(),this.noiseQuad.material.dispose(),this.noiseQuad.dispose(),this.releaseCoverage()}};var vm=`
    precision highp isampler2D;
    precision highp usampler2D;
    ${tn.common_functions}
    ${tn.bvh_struct_definitions}
    ${tn.bvh_ray_functions}
    uniform BVH bvh;
    uniform sampler2D colorAttribute, uvLayerAttribute, photonSurfaceAttribute, previousFrame;
    #ifdef RAY_BOUNCE_FRAME
    uniform highp sampler2D directFrame;
    #endif
    uniform highp sampler2DArray diffuseTextures;
    uniform mat4 cameraWorldMatrix, invProjectionMatrix;
    uniform vec3 sunDirection;
    uniform sampler2D lightData;
    uniform float sunPower, skyPower, cloud, exposure;
    uniform vec2 renderSize;
    uniform sampler2D sampleSequence;
    uniform highp usampler2D jobTexture;
    uniform int lightCount, jobCount;
    uniform bool tiled, adaptiveSampling, inheritCameraSamples;
    uniform int cameraStride, cameraSeedStride;
    uniform uint visibleReceiverMax, doorPoseBits;
    uniform float shadeBottoms[${16}];
    uniform bool modelView, encodeRadiance, usePhotonCache, useCachedSkylight, radianceReference, classifyRooms, showCeilingUndersides;
    uniform sampler2D roomMap;
    uniform vec4 roomBounds;
    uniform vec2 roomHeights;
    layout(location = 1) out highp vec4 referencePhotons;
    varying vec2 vUv;

    ${fl}

    const float EPSILON = .002;
    struct Hit {
      vec3 point;
      vec3 normal;
      vec3 shadingNormal;
      vec3 albedo;
      float shine;
      uint receiver;
    };

    bool includesSurface(float tag, bool cameraRay, float originY, float directionY, float distance) {
      if (tag >= ${128}.) return originY + directionY * distance >= shadeBottoms[int(tag) - ${128}];
      if (tag < 1.5) return !cameraRay || tag <= .5 || (showCeilingUndersides && directionY > 0.);
      uint pose = uint(tag) - 2u;
      uint open = (doorPoseBits >> (pose >> 2u)) & 1u;
      return open == (pose & 1u) && (!cameraRay || (pose & 2u) == 0u);
    }

    // Boolean shadow rays can prune anything beyond the lamp and return on
    // the first blocker. Node layout and intersection helpers are from three-mesh-bvh (MIT).
    bool shadowHit(sampler2D positions, usampler2D indices, sampler2D bounds, usampler2D nodes,
                   vec3 origin, vec3 direction, float limit, float skipFixture, float skipFrom) {
      #ifdef RAY_NO_SHADOWS
      return false;
      #else
      #ifdef RAY_THREADED_BVH
      uint next = 0u;
      do {
        uint node = next;
        next = uint(texelFetch1D(bounds, node * 2u).w);
      #else
      uint stack[BVH_STACK_DEPTH];
      stack[0] = 0u;
      int next = 1;
      while (next > 0 && next < BVH_STACK_DEPTH) {
        uint node = stack[--next];
      #endif
        float distance;
        if (!intersectsBVHNodeBounds(origin, direction, bounds, node, distance) || distance >= limit) continue;
        uvec2 info = uTexelFetch1D(nodes, node).xy;
        if ((info.x & 0xffff0000u) != 0u) {
          uint end = info.y + (info.x & 0xffffu);
          for (uint i = info.y; i < end; i++) {
            uvec3 face = uTexelFetch1D(indices, i).xyz;
            vec3 a = texelFetch1D(positions, face.x).xyz;
            vec3 b = texelFetch1D(positions, face.y).xyz;
            vec3 c = texelFetch1D(positions, face.z).xyz;
            vec3 bary, normal;
            float side;
            if (intersectsTriangle(origin, direction, a, b, c, bary, normal, distance, side)
                && distance < limit) {
              float tag = texelFetch1D(uvLayerAttribute, face.x).w;
              if (!includesSurface(tag, false, origin.y, direction.y, distance) || (tag == skipFixture && skipFixture < 0. && distance >= skipFrom)) continue;
              return true;
            }
          }
        } else {
          #ifdef RAY_THREADED_BVH
          next = node + 1u;
          #else
          uint left = node + 1u, right = node + info.y;
          bool forward = direction[info.x & 0xffffu] >= 0.;
          stack[next++] = forward ? right : left;
          stack[next++] = forward ? left : right;
          #endif
        }
      #ifdef RAY_THREADED_BVH
      } while (next != 0u);
      #else
      }
      #endif
      return false;
      #endif
    }

    bool blocked(vec3 origin, vec3 direction, float limit) {
      return limit > EPSILON && shadowHit(bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,
                                         origin, direction, limit, 0., limit);
    }

    // Eye rays skip hidden floors. Every ray skips the inactive door poses.
    bool firstVisibleHit(vec3 origin, vec3 direction, bool cameraRay, out uvec4 face,
                         out vec3 normal, out vec3 bary, out float distance) {
      bool found = false;
      distance = INFINITY;
      #ifdef RAY_THREADED_BVH
      uint next = 0u;
      do {
        uint node = next;
        next = uint(texelFetch1D(bvh.bvhBounds, node * 2u).w);
      #else
      uint stack[BVH_STACK_DEPTH];
      stack[0] = 0u;
      int next = 1;
      while (next > 0 && next < BVH_STACK_DEPTH) {
        uint node = stack[--next];
      #endif
        float candidate;
        if (!intersectsBVHNodeBounds(origin, direction, bvh.bvhBounds, node, candidate)
            || candidate >= distance) continue;
        uvec2 info = uTexelFetch1D(bvh.bvhContents, node).xy;
        if ((info.x & 0xffff0000u) != 0u) {
          uint end = info.y + (info.x & 0xffffu);
          for (uint i = info.y; i < end; i++) {
            uvec3 indices = uTexelFetch1D(bvh.index, i).xyz;
            vec3 a = texelFetch1D(bvh.position, indices.x).xyz;
            vec3 b = texelFetch1D(bvh.position, indices.y).xyz;
            vec3 c = texelFetch1D(bvh.position, indices.z).xyz;
            vec3 nextBary, nextNormal;
            float side;
            if (intersectsTriangle(origin, direction, a, b, c, nextBary, nextNormal, candidate, side)
                && candidate < distance) {
              if (!includesSurface(texelFetch1D(uvLayerAttribute, indices.x).w,
                    cameraRay, origin.y, direction.y, candidate)
                  || (cameraRay
                    && uint(texelFetch1D(photonSurfaceAttribute, indices.x).r) > visibleReceiverMax)) continue;
              found = true;
              face = uvec4(indices, i);
              normal = nextNormal;
              bary = nextBary;
              distance = candidate;
            }
          }
        } else {
          #ifdef RAY_THREADED_BVH
          next = node + 1u;
          #else
          uint left = node + 1u, right = node + info.y;
          bool forward = direction[info.x & 0xffffu] >= 0.;
          stack[next++] = forward ? right : left;
          stack[next++] = forward ? left : right;
          #endif
        }
      #ifdef RAY_THREADED_BVH
      } while (next != 0u);
      #else
      }
      #endif
      return found;
    }

    bool traceSurface(vec3 origin, vec3 direction, bool cameraRay, out Hit hit) {
      uvec4 face;
      vec3 normal, bary;
      float distance;
      bool found = firstVisibleHit(origin, direction, cameraRay, face, normal, bary, distance);
      if (!found) return false;
      vec4 surface = textureSampleBarycoord(uvLayerAttribute, bary, face.xyz);
      hit.point = origin + direction * distance;
      hit.normal = normal;
      vec4 finish = textureSampleBarycoord(colorAttribute, bary, face.xyz);
      hit.albedo = finish.rgb;
      hit.shine = finish.a;
      hit.shadingNormal = normal;
      bool posed = surface.w >= 2. && surface.w < ${128}.;
      if (posed && fract(surface.w) > .1) {
        hit.shine = floor(finish.a) / 255.;
        vec3 smoothed = normalize(fract(vec3(surface.zw, finish.a)) - .25);
        hit.shadingNormal = dot(smoothed, normal) < 0. ? -smoothed : smoothed;
      }
      hit.receiver = cameraRay && !radianceReference ? 0u : uint(texelFetch1D(photonSurfaceAttribute, face.x).r);
      if (surface.z > .5) {
        vec3 coordinates = vec3(surface.xy, round(surface.z) - 1.);
        // Secondary rays diverge per pixel, so screen derivatives do not
        // describe their footprints. A fixed mip keeps bounced color stable.
        hit.albedo *= cameraRay ? texture(diffuseTextures, coordinates).rgb
          : textureLod(diffuseTextures, coordinates, 4.).rgb;
      }
      return true;
    }

    uint rng;
    float random01() {
      rng = rng * 1664525u + 1013904223u;
      uint word = ((rng >> ((rng >> 28u) + 4u)) ^ rng) * 277803737u;
      return float((word >> 22u) ^ word) / 4294967296.;
    }

    vec3 aroundAxis(vec3 normal, float phi, float sine, float cosine) {
      vec3 axis = abs(normal.y) > .9 ? vec3(1., 0., 0.) : vec3(0., 1., 0.);
      vec3 tangent = normalize(cross(axis, normal));
      return tangent * (sine * cos(phi)) + cross(normal, tangent) * (sine * sin(phi)) + normal * cosine;
    }

    vec3 hemisphere(vec3 normal, vec2 point) {
      return aroundAxis(normal, 6.2831853 * point.x, sqrt(point.y), sqrt(1. - point.y));
    }

    ${gn}
    ${tr}

    vec3 skyRadiance(vec3 direction) {
      // A dim ground contribution approximates the exterior below the model.
      return skyPower * (direction.y >= 0. ? daylightSkyColor(direction.y, cloud) : vec3(.12, .13, .13));
    }

    vec3 directSun(Hit hit) {
      vec3 origin = hit.point + hit.normal * EPSILON;
      float sunCosine = dot(hit.normal, sunDirection);
      if (sunPower > 0. && sunCosine > 0. && !blocked(origin, sunDirection, 1000.)) {
        return daylightSunColor(sunDirection.y) * sunPower * max(0., dot(hit.shadingNormal, sunDirection));
      }
      return vec3(0.);
    }

    vec3 areaLight(Hit hit, vec3 viewer, vec2 sequence) {
      vec3 origin = hit.point + hit.normal * EPSILON;
      vec3 light = vec3(0.);
      const float radiusSquared = ${Ah*Ah};
      for (int i = 0; i < lightCount; i++) {
        vec4 placement = texelFetch(lightData, ivec2(0, i), 0);
        vec3 offset = placement.xyz - origin;
        float distanceSquared = dot(offset, offset);
        if (distanceSquared <= radiusSquared) continue;
        float distance = sqrt(distanceSquared);
        vec3 axis = offset / distance;
        float size = radiusSquared / distanceSquared;
        float cosMax = sqrt(1. - size);
        // The light texture is compacted when fixtures switch off. Use the bulb's
        // position to keep the shadow samples paired across lighting changes.
        vec2 phase = vec2(dot(placement.xyz, vec3(.618, .337, .754)),
                          dot(placement.xyz, vec3(.438, .754, .271)));
        vec2 point = fract(sequence + phase);
        // Uniform solid angle over the bulb's visible spherical cap.
        float delta = point.y * size / (1. + cosMax);
        float sine = sqrt(delta * (2. - delta));
        float cosAngle = 1. - delta;
        vec3 direction = aroundAxis(axis, 6.2831853 * point.x, sine, cosAngle);
        if (dot(hit.normal, direction) <= 0.) continue;
        float cosine = max(0., dot(hit.shadingNormal, direction));
        float centerDistance = distance * cosAngle;
        float lateralSquared = distanceSquared * sine * sine;
        float nearBulb = centerDistance - sqrt(max(0., radiusSquared - lateralSquared));
        float clearance = placement.w;
        float skipFrom = centerDistance - sqrt(max(0., clearance * clearance - lateralSquared));
        vec4 emission = texelFetch(lightData, ivec2(1, i), 0);
        if (!shadowHit(bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents, origin, direction,
                       nearBulb - EPSILON, emission.w, skipFrom)) {
          // Sphere solid angle divided by its projected area, normalized to
          // the same far-field power as the point light.
          vec3 response = hit.albedo + softHighlight(hit.shine, hit.shadingNormal, direction, viewer);
          light += response * emission.rgb * cosine * (2. / (distanceSquared * (1. + cosMax)));
        }
      }
      return light;
    }

    ${ec}

    vec4 photonLight(Hit hit) {
      return cachedIrradiance(hit.point, hit.normal, hit.receiver);
    }

    vec3 bakedSkyRadiance(float irradiance) {
      return irradiance * skyPower * daylightSkyColor(.5, cloud);
    }

    vec3 visibleSky(vec3 origin, vec3 direction) {
      if (skyPower <= 0. || blocked(origin, direction, 1000.)) return vec3(0.);
      return skyRadiance(direction);
    }

    ${mm}

    vec3 gatherPhotonLight(Hit primary, vec4 lighting, vec2 finalSkySample, int sampleIndex) {
      vec3 origin = primary.point + primary.normal * EPSILON;
      float throughput = 1.;
      vec3 direction;
      #if defined(RAY_GUIDED_SKY) && !defined(RAY_NO_BOUNCE)
        // Spend the early passes on likely sky paths and return to cosine
        // sampling as the image settles. Each sample uses its own mixture PDF.
        float guideStrength = 1. - smoothstep(16., 48., float(sampleIndex));
        if (skyPower > 0. && guideStrength > 0.) {
          direction = sampleSkylightDirection(origin, primary.normal, lighting.xy, lighting.w, .55 * guideStrength, throughput);
          if (throughput == 0.) return vec3(0.);
        } else direction = hemisphere(primary.normal, lighting.xy);
      #else
        direction = hemisphere(primary.normal, lighting.xy);
      #endif
      Hit bounce;
      if (!traceSurface(origin, direction, false, bounce)) {
        return throughput * skyRadiance(direction);
      }

      vec3 incoming = directSun(bounce);
      vec4 cached = vec4(0.);
      if (usePhotonCache && (lightCount > 0 || useCachedSkylight)) cached = photonLight(bounce);
      if (lightCount > 0) incoming += cached.rgb;
      if (useCachedSkylight && cached.a > 0.) {
        incoming += bakedSkyRadiance(cached.a);
      } else if (skyPower > 0.) {
        vec2 skyPoint = fract(finalSkySample + vec2(random01(), random01()));
        vec3 bounceOrigin = bounce.point + bounce.normal * EPSILON;
        #if defined(RAY_GUIDED_SKY) && !defined(RAY_NO_BOUNCE)
          if (guideStrength > 0.) {
            float weight;
            vec3 skyRay = sampleSkylightDirection(bounceOrigin, bounce.normal, skyPoint, lighting.z, .60 * guideStrength, weight);
            if (weight > 0.) incoming += weight * visibleSky(bounceOrigin, skyRay);
          } else incoming += visibleSky(bounceOrigin, hemisphere(bounce.normal, skyPoint));
        #else
          incoming += visibleSky(bounceOrigin, hemisphere(bounce.normal, skyPoint));
        #endif
      }
      return throughput * bounce.albedo * incoming;
    }

    float referenceRoom(vec3 point) {
      if (point.y < roomHeights.x || point.y > roomHeights.y) return 0.;
      ivec2 cell = ivec2(floor((point.xz - roomBounds.xy) * roomBounds.zw));
      if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, textureSize(roomMap, 0)))) return 0.;
      return round(texelFetch(roomMap, cell, 0).r * 255.);
    }

    vec3 sceneColor(vec3 origin, vec3 direction, vec4 lighting, vec2 finalSkySample, int sampleIndex, float imageY,
        out float depth, out vec4 photons) {
      Hit primary;
      depth = 0.;
      photons = vec4(0.);
      #ifdef RAY_BOUNCE_FRAME
      vec3 direct = texelFetch(directFrame, ivec2(gl_FragCoord.xy), 0).rgb;
      if (!traceSurface(origin, direction, true, primary)) return direct;
      #else
      if (!traceSurface(origin, direction, true, primary)) return skyBackground(imageY, direction.y, skyPower, cloud);
      #endif
      if (radianceReference) {
        depth = length(primary.point - origin);
        if (classifyRooms) photons.a = referenceRoom(primary.point);
      }
      if (modelView) {
        return primary.albedo * (.62 + .38 * max(0., dot(primary.shadingNormal, normalize(vec3(-.5, 1., .6)))));
      }
      // Keep dark surfaces faintly legible without adding ambient energy to the bounce.
      vec3 ambient = primary.albedo * .012;
      if (skyPower <= 0. && sunPower <= 0. && lightCount == 0) return ambient;
      #ifndef RAY_BOUNCE_FRAME
      float sunHighlight = softHighlight(primary.shine, primary.shadingNormal, sunDirection, -direction);
      vec3 direct = ambient + (primary.albedo + sunHighlight) * directSun(primary)
        + areaLight(primary, -direction, lighting.zw);
      #endif
      if (radianceReference) {
        // Use the photon cache to estimate influence on visible receivers.
        // The direct-light seed remains independent of this coarse estimate.
        if (usePhotonCache && (lightCount > 0 || useCachedSkylight)) {
          vec4 cached = photonLight(primary);
          photons.rgb = primary.albedo * (cached.rgb + (useCachedSkylight ? bakedSkyRadiance(cached.a) : vec3(0.)));
        }
        return direct;
      }
      #ifdef RAY_NO_BOUNCE
        return direct;
      #else
        return direct + primary.albedo * gatherPhotonLight(primary, lighting, finalSkySample, sampleIndex);
      #endif
    }

    ${_o}
    ${lm}
    ${gm}

    void main() {
      ivec2 pixel = ivec2(gl_FragCoord.xy);
      int sampleIndex = 0;
      vec2 imageUv = vUv;
      if (tiled) {
        ivec2 slot = pixel / ${16};
        if (slot.x + slot.y * textureSize(jobTexture, 0).x >= jobCount) discard;
        uvec4 job = texelFetch(jobTexture, slot, 0);
        pixel = ivec2(job.xy) * ${16} + pixel % ${16};
        if (any(greaterThanEqual(pixel, ivec2(renderSize)))) discard;
        sampleIndex = int(job.z);
        imageUv = (vec2(pixel) + .5) / renderSize;
        if (sampleIndex == 0 && cameraSeedStride > 0) {
          ivec2 cell = pixel / cameraSeedStride;
          if (pixel == cameraDescendant(cell, ivec2(renderSize), cameraSeedStride)) {
            #ifdef RAY_DIRECT_FRAME
            gl_FragColor = vec4(0.);
            #else
            gl_FragColor = texelFetch(roomMap, cell, 0);
            #endif
            return;
          }
        }
      }
      #ifndef RAY_DIRECT_FRAME
      else if (cameraStride > 0) {
        ivec2 size = ivec2(renderSize);
        if (inheritCameraSamples && pixel == cameraChild(pixel / 2, (size + cameraStride - 1) / cameraStride, cameraStride)) {
          gl_FragColor = texelFetch(previousFrame, pixel / 2, 0);
          return;
        }
        // Descend to the actual final pixel. Each promotion keeps the same ray in
        // the one child that contains it and traces the remaining child cells.
        pixel = cameraDescendant(pixel, size, cameraStride);
        imageUv = (vec2(pixel) + .5) / renderSize;
      }
      #endif

      vec4 previous = vec4(0.);
      if (sampleIndex > 0) previous = texelFetch(previousFrame, pixel, 0);
      int sequenceColumns = textureSize(sampleSequence, 0).x / 2;
      ivec2 coordinate = ivec2(2 * (sampleIndex % sequenceColumns), sampleIndex / sequenceColumns);
      vec4 first = texelFetch(sampleSequence, coordinate, 0);
      vec4 second = texelFetch(sampleSequence, coordinate + ivec2(1, 0), 0);
      vec2 pixelOffset = tiled || cameraStride > 0 ? first.xy / renderSize : vec2(0.);
      vec4 lightingSample = vec4(first.zw, second.xy);

      // Use the image pixel so its lighting sequence stays fixed across batches.
      uint pixelSeed = uint(pixel.x) * 1237u + uint(pixel.y) * 31337u;
      rng = pixelSeed;
      vec4 phase;
      for (int i = 0; i < 4; i++) phase[i] = random01();
      vec3 origin, direction;
      ndcToCameraRay(2. * (imageUv + pixelOffset) - 1., cameraWorldMatrix, invProjectionMatrix, origin, direction);
      float depth;
      vec4 photons;
      vec3 radiance = sceneColor(origin, direction, fract(lightingSample + phase), second.zw, sampleIndex, imageUv.y, depth, photons);
      #ifdef RAY_DIRECT_FRAME
      gl_FragColor = vec4(radiance, 1.);
      #else
      if (radianceReference) {
        gl_FragColor = vec4(radiance, depth);
        referencePhotons = photons;
        return;
      }
      if (encodeRadiance && !modelView) {
        radiance *= exposure;
        radiance /= vec3(1.) + radiance;
      }
      float weight = 1. / (float(sampleIndex) + 1.);
      vec3 mapped = mix(previous.rgb, radiance, weight);
      float split = 0.;
      if (adaptiveSampling || cameraStride > 0) {
        float previousSplit = sampleIndex > 0 ? decodeSplitLuminance(previous.a, encodeRadiance) : 0.;
        split = mix(previousSplit, splitSign(uint(sampleIndex)) * noiseLuminance(radiance), weight);
      }
      if (encodeRadiance) {
        // Stochastic rounding lets sub-byte changes in the running average
        // accumulate on devices without floating-point color buffers.
        rng = pixelSeed + uint(sampleIndex) * 721169u;
        float dither = random01();
        mapped = floor(clamp(mapped, 0., 1.) * 255. + dither) / 255.;
        split = encodeSplitByte(split, random01());
      } else if (sampleIndex >= 1024) {
        // A late sample can move the running mean by less than half a
        // Float16 step. Construct exact powers of two so writing the rounded
        // value to a half-float texture cannot introduce another rounding step.
        vec4 result = vec4(mapped, split);
        uvec4 exponent = (floatBitsToUint(abs(result)) >> 23u) & 255u;
        // Float16 spacing is 2^(exponent - 10), with a floor at 2^-24 for subnormals.
        const uint floatBias = 127u;
        uvec4 stepExponent = max(exponent, uvec4(floatBias - 14u)) - 10u;
        vec4 stepSize = uintBitsToFloat(stepExponent << 23u);
        vec4 inverseStep = uintBitsToFloat((2u * floatBias - stepExponent) << 23u);
        rng = pixelSeed + uint(sampleIndex) * 721169u;
        vec4 dither;
        for (int i = 0; i < 4; i++) dither[i] = min(random01(), .99999994);
        vec4 lattice = result * inverseStep;
        result = (floor(lattice) + step(vec4(1.) - fract(lattice), dither)) * stepSize;
        mapped = result.rgb;
        split = result.a;
      }
      gl_FragColor = vec4(mapped, split);
      #endif
    }
  `;var ab=`
  precision highp usampler2D;
  ${tn.common_functions}
  ${tn.bvh_struct_definitions}
  uniform BVH bvh;
  uniform sampler2D colorAttribute, uvLayerAttribute, photonSurfaceAttribute;
  uniform uint visibleReceiverMax, doorPoseBits;
  out vec3 point, tint, smoothNormal;
  out vec2 uvAt;
  flat out float tag, textureLayer;
  flat out uint receiver;
  flat out uint hasSmoothNormal;

  void main() {
    uvec3 face = uTexelFetch1D(bvh.index, uint(gl_InstanceID)).xyz;
    uint index = face[gl_VertexID];
    vec4 surface = texelFetch1D(uvLayerAttribute, index);
    float baseTag = texelFetch1D(uvLayerAttribute, face.x).w;
    receiver = uint(texelFetch1D(photonSurfaceAttribute, face.x).r);
    tag = floor(baseTag);
    bool visible = receiver <= visibleReceiverMax;
    if (tag >= 2. && tag < ${128}.) {
      uint pose = uint(tag) - 2u;
      visible = visible && (pose & 2u) == 0u && ((doorPoseBits >> (pose >> 2u)) & 1u) == (pose & 1u);
    }
    if (!visible) {
      gl_Position = vec4(2., 2., 2., 1.);
      return;
    }
    vec4 color = texelFetch1D(colorAttribute, index);
    tint = color.rgb;
    uvAt = surface.xy;
    textureLayer = round(surface.z);
    hasSmoothNormal = tag >= 2. && tag < ${128}. && fract(baseTag) > .1 ? 1u : 0u;
    smoothNormal = fract(vec3(surface.zw, color.a)) - .25;
    point = texelFetch1D(bvh.position, index).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.);
  }
`,lb=`
  in vec3 point, tint, smoothNormal;
  in vec2 uvAt;
  flat in float tag, textureLayer;
  flat in uint receiver;
  flat in uint hasSmoothNormal;
  uniform highp sampler2DArray diffuseTextures;
  uniform vec3 sunDirection;
  uniform float sunPower, skyPower, cloud, exposure;
  uniform bool modelView, encodeRadiance, showCeilingUndersides, usePhotonCache;
  uniform float shadeBottoms[${16}];
  out vec4 outputColor;
  ${gn}
  ${ec}

  void main() {
    if (tag >= ${128}.) {
      if (point.y < shadeBottoms[int(tag) - ${128}]) discard;
    } else if (tag == 1. && (!showCeilingUndersides || point.y <= cameraPosition.y)) discard;
    vec3 geometric = normalize(cross(dFdx(point), dFdy(point)));
    if (dot(geometric, cameraPosition - point) < 0.) geometric = -geometric;
    vec3 normal = geometric;
    if (hasSmoothNormal == 1u) {
      normal = normalize(smoothNormal);
      if (dot(normal, geometric) < 0.) normal = -normal;
    }
    vec3 albedo = tint;
    if (textureLayer > .5) albedo *= texture(diffuseTextures, vec3(uvAt, textureLayer - 1.)).rgb;
    if (modelView) {
      outputColor = vec4(albedo * (.62 + .38 * max(0., dot(normal, normalize(vec3(-.5, 1., .6))))), 1.);
      return;
    }
    vec4 cached = usePhotonCache ? cachedIrradiance(point, geometric, receiver) : vec4(0.);
    float diffuse = .045 + .07 * max(0., normal.y);
    vec3 sky = skyPower * diffuse * daylightSkyColor(.5, cloud);
    vec3 sun = .07 * sunPower * max(0., dot(normal, sunDirection)) * daylightSunColor(sunDirection.y);
    vec3 radiance = albedo * (vec3(.012) + sky + sun + cached.rgb);
    if (encodeRadiance) radiance = exposure * radiance / (vec3(1.) + exposure * radiance);
    outputColor = vec4(radiance, 1.);
  }
`,cb=`
  uniform float skyPower, cloud, exposure;
  uniform bool encodeRadiance, modelView;
  uniform mat4 cameraWorldMatrix, invProjectionMatrix;
  varying vec2 vUv;
  ${gn}
  ${tr}
  void main() {
    vec4 view = invProjectionMatrix * vec4(vUv * 2. - 1., 1., 1.);
    vec3 direction = normalize(mat3(cameraWorldMatrix) * view.xyz);
    vec3 color = skyBackground(vUv.y, direction.y, skyPower, cloud);
    if (encodeRadiance && !modelView) color = exposure * color / (vec3(1.) + exposure * color);
    gl_FragColor = vec4(color, 1.);
  }
`,ic=class{constructor(e,t,i,s){this.renderer=e,this.type=i,this.scene=new is;let r=new as;r.setAttribute("position",new Nt(new Float32Array(9),3)),r.instanceCount=s;let o=new Mt({uniforms:t,glslVersion:ds,side:ri,vertexShader:ab,fragmentShader:lb});this.mesh=new Bt(r,o),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.background=new Si(new Mt({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:nn,fragmentShader:cb})),this.current=new Et(1,1,{type:i,depthTexture:new Oi(1,1,At),minFilter:St,magFilter:St})}resize(e,t){e===this.current.width&&t===this.current.height||this.current.setSize(e,t)}render(e){return this.renderer.setRenderTarget(this.current),this.renderer.clearDepth(),this.background.render(this.renderer),this.renderer.render(this.scene,e),this.renderer.setRenderTarget(null),this.current.texture}get targetBytes(){let e=this.type===Pt?8:4;return this.current.width*this.current.height*(e+4)}dispose(){this.mesh.material.dispose(),this.mesh.geometry.dispose(),this.background.material.dispose(),this.background.dispose(),this.current.dispose()}};function qn(n,e=1){return new Et(1,1,{type:n,count:e,depthBuffer:!1,minFilter:Ke,magFilter:Ke})}var nc=class{constructor(e,t,i,s=!0,r=!1){this.prioritizeNoise=s,this.renderer=e,this.stats={batches:0,tileSamples:0,probes:0,probeMs:0,queueMs:0,influenceReads:0,influenceReadMs:0,influencedTiles:0,photonOnlyTiles:0,roomOnlyTiles:0},this.countVersion=0,this.batchLimit=Math.floor(i/16**2),this.batchColumns=Math.min(32,Math.ceil(Math.sqrt(this.batchLimit)));let o=Math.ceil(this.batchLimit/this.batchColumns);this.jobs=new Uint16Array(this.batchColumns*o*4);let a=new bt(this.jobs,this.batchColumns,o,Ji,Yi);a.needsUpdate=!0;let l=np(),c=l.length/(4*Uh),h=new bt(l,Uh,c,vt,mt);h.needsUpdate=!0,this.uniforms={jobTexture:{value:a},jobCount:{value:0},renderSize:{value:new ye},sampleSequence:{value:h},exposure:{value:1},encodeRadiance:{value:t===Ct}},this.accumulation=qn(t),this.scratch=qn(t),this.scratch.setSize(this.batchColumns*16,o*16),r&&(this.directFrame=qn(mt),this.directFrame.setSize(this.scratch.width,this.scratch.height)),this.probe=new Et(this.batchColumns,o,{depthBuffer:!1}),this.errors=new Uint8Array(this.jobs.length);let d={...this.uniforms,batchImage:{value:this.scratch.texture}};this.noiseQuad=new Si(new Mt({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:nn,fragmentShader:pm}));let u=new as;u.setAttribute("position",new Nt([0,0,0,1,0,0,0,1,0,1,1,0],3)),u.setIndex([0,1,2,2,1,3]),this.copy=new Bt(u,new Mt({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:um,fragmentShader:dm})),this.copy.frustumCulled=!1,this.copyCamera=new Ln}resize(e,t){this.uniforms.renderSize.value.set(e,t),this.accumulation.setSize(e,t),this.queue=new bl(e,t,this.prioritizeNoise);let{coverage:i,columns:s,rows:r}=this.queue;this.coverage?.dispose(),this.coverage=new bt(i,s,r,Pi),this.sampleCounts?.dispose(),this.sampleCounts=null,this.sampleCountsVersion=-1}start(e,t,i,s,r,o){let a=performance.now();this.queue.reset(e,t,i,s,r,o),this.stats.queueMs+=performance.now()-a,this.countVersion++,this.coverage.needsUpdate=!0}reconsider(){let e=performance.now();this.queue.reconsider(),this.stats.queueMs+=performance.now()-e,this.coverage.needsUpdate=!0}complete(e){if(!this.queue.batchSize)return!1;if(this.queue.probe){let s=Math.ceil(this.queue.batchSize/this.batchColumns),r=performance.now();e?.beginPass?.("convergence-readback"),this.renderer.readRenderTargetPixels(this.probe,0,0,this.batchColumns,s,this.errors),e?.checkpoint?.("convergence-readback"),this.stats.probes++,this.stats.probeMs+=performance.now()-r}let t=performance.now(),i=this.queue.complete(this.jobs,this.errors);return this.stats.queueMs+=performance.now()-t,i&&(this.coverage.needsUpdate=!0),i}prepare(e){let t=performance.now(),i=this.queue.take(this.jobs,Math.min(this.batchLimit,Math.floor(e/16**2)));return this.stats.queueMs+=performance.now()-t,i}prepareInfluence(){if(this.influenceMesh)return;this.influenceTarget=qn(Ct),this.influenceMesh=new Bt(new os(2,2),new Mt({uniforms:{renderSize:this.uniforms.renderSize,exposure:this.uniforms.exposure,beforeReference:{value:null},afterReference:{value:null},beforePhotons:{value:null},afterPhotons:{value:null},affectedRooms:{value:0},retainUnmapped:{value:!1}},depthTest:!1,depthWrite:!1,vertexShader:nn,fragmentShader:fm})),this.influenceMesh.frustumCulled=!1;let e=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.influenceTarget);try{this.renderer.compileAsync(this.influenceMesh,this.copyCamera)}finally{this.renderer.setRenderTarget(e)}}renderInfluence([e,t],i,s,r){this.prepareInfluence();let{columns:o,rows:a}=this.queue;this.influenceTarget.setSize(o,a);let l=this.influenceMesh.material.uniforms;l.beforeReference.value=e.texture,l.afterReference.value=t.texture,l.beforePhotons.value=e.textures[1],l.afterPhotons.value=t.textures[1],l.affectedRooms.value=s,l.retainUnmapped.value=r,i?.beginPass?.("tile-influence"),this.renderer.setRenderTarget(this.influenceTarget),this.renderer.render(this.influenceMesh,this.copyCamera),i?.checkpoint?.("tile-influence")}readInfluence(e,t,i){let{columns:s,rows:r}=this.queue,o=s*r;this.influence?.length!==o&&(this.influence=new Uint8Array(o),this.retain=new Uint8Array(o),this.influencePixels=new Uint8Array(o*4));let a=performance.now();i?.beginPass?.("tile-influence-readback"),this.renderer.readRenderTargetPixels(this.influenceTarget,0,0,s,r,this.influencePixels),i?.checkpoint?.("tile-influence-readback"),this.stats.influenceReads++,this.stats.influenceReadMs+=performance.now()-a;let l=0,c=0,h=0;for(let d=0;d<o;d++){let u=d*4,f=t?this.influencePixels[u+3]:0,p=e?.[d]?0:this.influencePixels[u],_=!e?.[d]&&f===cu;this.influence[d]=p||Number(_),this.retain[d]=+(f===hu),p?(l++,this.influencePixels[u+1]&&!this.influencePixels[u+2]&&c++):_&&h++}return this.stats.influencedTiles=l+h,this.stats.photonOnlyTiles=c,this.stats.roomOnlyTiles=h,this.stats.influencedTiles?this.influence:void 0}sampleCountTexture(){let{counts:e,columns:t,rows:i}=this.queue;return this.sampleCounts??=new bt(new Float32Array(e.length),t,i,Pi,mt),this.sampleCountsVersion!==this.countVersion&&(this.sampleCounts.image.data.set(e),this.sampleCounts.needsUpdate=!0,this.sampleCountsVersion=this.countVersion),this.sampleCounts}render(e,t,i){let s=this.queue.batchSize;this.stats.batches++,this.stats.tileSamples+=s,this.uniforms.jobTexture.value.needsUpdate=!0,this.uniforms.jobCount.value=s;let r=Math.ceil(s/this.batchColumns);this.scratch.viewport.set(0,0,this.batchColumns*16,r*16),i&&(t?.beginPass?.("direct-ray-draw"),this.directFrame.viewport.copy(this.scratch.viewport),this.renderer.setRenderTarget(this.directFrame),i.render(this.renderer),t?.checkpoint?.("direct-ray-draw"),this.stats.directDraws=(this.stats.directDraws??0)+1),t?.beginPass?.("ray-draw"),this.renderer.setRenderTarget(this.scratch),e.render(this.renderer),t?.checkpoint?.("ray-draw"),this.queue.probe&&(t?.beginPass?.("convergence-draw"),this.probe.viewport.set(0,0,this.batchColumns,r),this.renderer.setRenderTarget(this.probe),this.noiseQuad.render(this.renderer),t?.checkpoint?.("convergence-draw")),this.copy.geometry.instanceCount=s,t?.beginPass?.("accumulation-copy"),this.renderer.setRenderTarget(this.accumulation),this.renderer.render(this.copy,this.copyCamera),t?.checkpoint?.("accumulation-copy"),this.countVersion++;let o=performance.now();this.queue.present()&&(this.coverage.needsUpdate=!0),this.stats.queueMs+=performance.now()-o}dispose(){this.accumulation.dispose(),this.scratch.dispose(),this.directFrame?.dispose(),this.probe.dispose(),this.influenceTarget?.dispose(),this.influenceMesh?.material.dispose(),this.influenceMesh?.geometry.dispose(),this.coverage?.dispose(),this.sampleCounts?.dispose(),this.uniforms.jobTexture.value.dispose(),this.uniforms.sampleSequence.value.dispose(),this.noiseQuad.material.dispose(),this.noiseQuad.dispose(),this.copy.geometry.dispose(),this.copy.material.dispose()}};var yo=1;function _m(n){let e=[...n.userData.floors.values()].map(({receiverEnd:a})=>({receiverEnd:a,bounds:new je})),t=[];for(let a of e)for(;t.length<=a.receiverEnd;)t.push(a.bounds);let i=n.index.array,s=n.attributes.photonSurface.array,r=n.attributes.position,o=new L;for(let a=0;a<i.length;a+=3){let l=t[s[i[a]]];if(!l)return[{receiverEnd:0,bounds:n.boundingBox}];for(let c=0;c<3;c++)l.expandByPoint(o.fromBufferAttribute(r,i[a+c]))}return e}function hb(n,e,t){return(e.x-n.x)*(t.y-n.y)-(e.y-n.y)*(t.x-n.x)}function xm(n){let e=[];for(let t of n){for(;e.length>=2&&hb(e.at(-2),e.at(-1),t)<=0;)e.pop();e.push(t)}return e.pop(),e}function ub(n,e,t,i){let s=.002+5e-5*n.getSize(new L).length(),{min:r,max:o}=n.clone().expandByScalar(s),a=[];for(let h of[r.x,o.x])for(let d of[r.y,o.y])for(let u of[r.z,o.z]){let f=new ct(h,d,u,1).applyMatrix4(e);if(!(f.w>0&&f.z+f.w>0))return null;let p=(1+f.x/f.w)*t/2,_=(1+f.y/f.w)*i/2;if(!Number.isFinite(p)||!Number.isFinite(_))return null;a.push({x:p,y:_})}a.sort((h,d)=>h.x-d.x||h.y-d.y);let l=[...xm(a),...xm(a.slice().reverse())];if(l.length<3)return null;let c=l.map((h,d)=>{let u=l[(d+1)%l.length],f=u.y-h.y,p=h.x-u.x;return{x:f,y:p,max:f*h.x+p*h.y+yo*Math.hypot(f,p)}});return{left:a[0].x-yo,right:a.at(-1).x+yo,bottom:Math.min(...a.map(h=>h.y))-yo,top:Math.max(...a.map(h=>h.y))+yo,edges:c}}function ym(n,e,t,i,s){let r=new Oe().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),o=[];for(let{receiverEnd:h,bounds:d}of n){if(!d.isEmpty()){let u=ub(d,r,i,s);if(!u)return;o.push(u)}if(h>=e)break}if(!o.length)return;let a=Math.ceil(i/16),l=Math.ceil(s/16),c=new Uint8Array(a*l);for(let h=0;h<l;h++){let d=h*16,u=Math.min(d+16,s);for(let f=0;f<a;f++){let p=f*16,_=Math.min(p+16,i);o.some(({left:m,right:v,bottom:S,top:y,edges:b})=>_>=m&&p<=v&&u>=S&&d<=y&&b.every(({x:w,y:x,max:M})=>w*(w<0?_:p)+x*(x<0?u:d)<=M))||(c[h*a+f]=1)}}return c}var sc=class{constructor(e){this.maxTiles=e?55:384,this.tiles=Math.min(220,this.maxTiles),this.pressure=0,this.headroom=0}limit(e){return e?Math.min(this.tiles,110):this.tiles}completed(e){if(e>=55){this.headroom=Math.max(0,this.headroom-4),++this.pressure===3&&(this.tiles=Math.max(55,Math.floor(this.tiles/2)),this.pressure=0,this.headroom=0);return}this.pressure=Math.max(0,this.pressure-1),this.tiles<this.maxTiles&&++this.headroom===12&&(this.tiles=Math.min(this.maxTiles,this.tiles+Math.min(96,this.tiles)),this.headroom=0)}};var pb=.55,mb=120,gb=360,vb=8,uu=900*620,bm=1e3/30,xb=50,_b=20,yb=125,Sb=67,bb=900,Mb=4e3,wb=16384,Tb=96,Eb=120,Ab=["exposure","skyPower","cloud","modelView"],rc=class{constructor(e,t,i,s,r=!1,o=!1,a=1,l,{noBounce:c=!1,noShadows:h=!1,fixedSamples:d,prioritizeNoise:u,fieldOfView:f=48,roomGraph:p,roomLocalUpdates:_=!1,skylightWindows:g,guideSkylight:m=!1,showCeilingUndersides:v=!1,rasterPreview:S=!1,progressiveCamera:y=!1,gpuPassTrace:b=!1}={}){this.container=e,this.roomGraph=p,this.skylightWindows=c?void 0:g,this.guidedSkylightSupported=!!(this.skylightWindows&&Object.keys(this.skylightWindows).length),this.guideSkylight=m&&this.guidedSkylightSupported,this.fixedSamples=d,this.diagnostics=l,this.traceRayTests=!!(l&&(l.rayTest||c)),this.readDiagnostics=()=>this.diagnosticSnapshot(),this.metrics={presents:0,cpuDrawMs:0,sceneUpdates:0,sceneUpdateMs:0,sceneResets:0,photonUpdateMs:0,presentCpuMs:0},this.viewportRebuilds=0,this.resizeAt=null,this.pendingResetReasons=new Set,this.nextPresentAt=0,this.frameDirty=!1,this.onError=i,this.mobile=r,r&&(this.mobileBudget=new sc(o),this.onTileCompletion=this.mobileBudget.completed.bind(this.mobileBudget)),this.resolutionMultiplier=a,this.active=!0,this.renderer=gl(),this.renderer.setPixelRatio(1),this.renderer.autoClear=!1;let w=this.renderer.getContext();if(t.image.depth>w.getParameter(w.MAX_ARRAY_TEXTURE_LAYERS))throw no(this.renderer),new Error("This device cannot hold all of the house textures.");let x=Math.min(this.renderer.capabilities.maxTextureSize,w.getParameter(w.MAX_RENDERBUFFER_SIZE)),[M,P]=w.getParameter(w.MAX_VIEWPORT_DIMS);this.maxRenderWidth=Math.min(x,M),this.maxRenderHeight=Math.min(x,P),this.renderer.debug.onShaderError=()=>queueMicrotask(()=>{!this.disposed&&!w.isContextLost()&&i(new Error("The browser could not compile the ray-tracing shader."))}),this.canvas=this.renderer.domElement,e.append(this.canvas),this.canvas.setAttribute("aria-label","Interactive 3D house. Drag to orbit, pinch to zoom, or drag with two fingers to pan.");let A=r&&(/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);if(A){let C=document.createElement("canvas"),N=C.getContext("2d",{alpha:!1});N&&(C.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",C.setAttribute("aria-hidden","true"),this.canvas.style.opacity="0",this.canvas.after(C),this.presentation=N)}this.setGpuPassTrace(b),this.graphics=vl(this.canvas,w,(C,N)=>{this.presentation&&(this.presentation.canvas.hidden=C),C?(this.gpuQueue?.captureFailure("context-lost"),this.recordDiagnostics("context-lost",N),this.gpuQueue?.reset(),cancelAnimationFrame(this.pending),this.pending=0):(this.resize(),this.recordDiagnostics("context-restored")),this.draw(!1,"graphics-context"),s(C)}),this.camera=new Zt(f,1,.01,500),this.controls=new er(this.camera,this.canvas),this.controls.maxPolarAngle=Math.PI*.49,this.controls.minDistance=1,this.controls.maxDistance=75,this.controls.addEventListener("change",()=>{this.settingFloorView||this.cameraMoved()});let R=w.getExtension("EXT_color_buffer_float"),I=R||w.getExtension("EXT_color_buffer_half_float")?Pt:Ct;this.previewType=I,this.progressiveCamera=y,this.rasterPreview=S;let U=R&&!c;if(this.tiles=new nc(this.renderer,I,r?384*16**2:uu,u,U),this.uniforms={...this.tiles.uniforms,bvh:{value:new Kl},colorAttribute:{value:new Xn},uvLayerAttribute:{value:new Xn},diffuseTextures:{value:t},photonSurfaceAttribute:{value:new Xn},cameraWorldMatrix:{value:new Oe},invProjectionMatrix:{value:new Oe},lightData:{value:new bt(new Float32Array(8),2,1,vt,mt)},lightCount:{value:0},visibleReceiverMax:{value:4095},doorPoseBits:{value:0},shadeBottoms:{value:new Float32Array(16)},sunDirection:{value:new L(0,-1,0)},sunPower:{value:0},skyPower:{value:0},cloud:{value:.5},skyGuide:{value:null},skyGuideGrid:{value:new ye},skyGuideBounds:{value:new ct},skyGuideTop:{value:0},usePhotonCache:{value:!1},useCachedSkylight:{value:!1},photonIrradiance:{value:null},photonKeys:{value:null},photonMask:{value:0},maxPhotonProbes:{value:0},photonGrid:{value:new L(1,1,1)},photonOrigin:{value:new L},photonCellSize:{value:1},previousFrame:{value:this.tiles.accumulation.texture},cameraStride:{value:0},inheritCameraSamples:{value:!1},cameraSeedStride:{value:0},tiled:{value:!1},adaptiveSampling:{value:!1},modelView:{value:!1},showCeilingUndersides:{value:v},radianceReference:{value:!1},classifyRooms:{value:!1},roomMap:{value:null},roomBounds:{value:new ct},roomHeights:{value:new ye}},this.material=new Mt({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,defines:{...A?{RAY_THREADED_BVH:1}:{},...c?{RAY_NO_BOUNCE:1}:{},...h?{RAY_NO_SHADOWS:1}:{},...this.guideSkylight?{RAY_GUIDED_SKY:1}:{}},vertexShader:nn,fragmentShader:vm}),this.quad=new Si(this.material),U){let C=this.material.clone();C.uniforms=this.uniforms,C.defines={...this.material.defines,RAY_DIRECT_FRAME:1,RAY_NO_BOUNCE:1},this.directQuad=new Si(C);let N=this.material.clone();N.uniforms={...this.uniforms,directFrame:{value:this.tiles.directFrame.texture}},N.defines={...this.material.defines,RAY_BOUNCE_FRAME:1},this.bounceQuad=new Si(N)}if(this.historyFrame=qn(I),this.historyScratch=qn(I),r)for(let{texture:C}of[this.historyFrame,this.historyScratch])C.minFilter=C.magFilter=St;this.previewFrame=new Et(1,1,{type:I,depthBuffer:!1,minFilter:St,magFilter:St}),this.referencePairReady=!1,this.displayMaterial=new Mt({uniforms:{image:{value:this.tiles.accumulation.texture},coverage:{value:null},historyImage:{value:this.historyFrame.texture},previewImage:{value:this.previewFrame.texture},cameraParent:{value:null},cameraGuide:{value:null},cameraDepth:{value:null},useCameraGuide:{value:!1},cameraStride:{value:0},cameraParentStride:{value:0},cameraCoverage:{value:null},cameraClip:{value:new ye},refineCamera:{value:!1},toneMap:{value:!1},exposure:this.uniforms.exposure,transitionProgress:{value:0},modelView:this.uniforms.modelView,skyPower:this.uniforms.skyPower,cloud:this.uniforms.cloud,cameraWorldMatrix:this.uniforms.cameraWorldMatrix,invProjectionMatrix:this.uniforms.invProjectionMatrix,encodeRadiance:this.uniforms.encodeRadiance,tiled:{value:!1},useHistory:{value:!1},usePreview:{value:!1},liveHistory:{value:!1},historyExposure:{value:1},historyToneMap:{value:!1},linearOutput:{value:!1},showActiveTiles:{value:!1},sampleCounts:{value:null},cameraPreviewSamples:{value:0},showSampleHeatmap:{value:!1},sampleHeatExponent:{value:Ml},renderSize:this.tiles.uniforms.renderSize},depthTest:!1,depthWrite:!1,vertexShader:nn,fragmentShader:hm}),this.displayQuad=new Si(this.displayMaterial),this.setRoomLocalUpdates(_),this.cameraMoving=!1,this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.resize(),this.recordDiagnostics("start")}setActive(e){if(e!==this.active){if(this.active=e,!e){this.recordDiagnostics("pause"),this.gpuQueue?.pause(),cancelAnimationFrame(this.pending),this.pending=0;return}this.gpuQueue?.resume(),this.recordDiagnostics("resume"),!this.graphics.checkLoss()&&(this.resize(),this.scheduleFrame())}}cameraPose(){return hl(this.camera,this.controls)}restoreCameraPose(e){io(this.camera,this.controls,e),this.draw(!1,"camera")}setFieldOfView(e){ul(this.camera,this.controls,e)&&this.cameraMoved()}setGeometry(e,t){this.geometry?.dispose(),this.geometry=e,this.raster?.dispose(),this.raster=null,this.triangleCount=e.index.count/3,this.uniforms.bvh.value.updateFrom(t),this.material.defines.RAY_THREADED_BVH&&tm(this.uniforms.bvh.value),this.uniforms.colorAttribute.value.updateFrom(e.attributes.color),this.uniforms.uvLayerAttribute.value.updateFrom(e.attributes.uvLayer),this.uniforms.photonSurfaceAttribute.value.updateFrom(e.attributes.photonSurface),this.bounds=e.boundingBox,this.rayBounds=_m(e),this.backgroundTiles=void 0,e.setIndex(null);for(let i of Object.keys(e.attributes))e.deleteAttribute(i);this.refreshScene("geometry")}setFloorView(e,t){let i=this.geometry.userData.floors,{floorElevation:s,receiverEnd:r}=i.get(e);this.levelId=e,this.bounds=new je;for(let[o,a]of i)if(this.bounds.union(a.bounds),o===e)break;this.floorElevation=s,this.uniforms.visibleReceiverMax.value=r,this.guideSkylight&&this.setSkylightFloor(this.skylightWindows[e]),clearTimeout(this.settleTimer),this.cameraMoving=!1,this.pendingResetReasons.delete("camera"),this.settingFloorView=!0;try{t?(io(this.camera,this.controls,t),this.draw(!1,"floor")):this.view("perspective","floor")}finally{this.settingFloorView=!1}}setGuidedSkylight(e){let t=e&&this.guidedSkylightSupported;if(t!==this.guideSkylight){this.guideSkylight=t;for(let i of[this.material,this.bounceQuad?.material].filter(Boolean))t?i.defines.RAY_GUIDED_SKY=1:delete i.defines.RAY_GUIDED_SKY,i.needsUpdate=!0;this.setSkylightFloor(t?this.skylightWindows[this.levelId]:void 0),this.refreshScene("skylight-sampling")}}setShowCeilingUndersides(e){this.uniforms.showCeilingUndersides.value!==e&&(this.uniforms.showCeilingUndersides.value=e,this.refreshScene("ceiling-visibility"))}setProgressiveCamera(e){this.progressiveCamera!==e&&(this.progressiveCamera=e,(this.cameraMoving||this.resetPending&&this.cameraHierarchy?.stride)&&this.draw(!1,"camera"))}setGpuPassTrace(e){this.gpuPassTrace=e;let t=e||this.traceRayTests;this.lastSubmission=this.mobile||t?{}:null,!this.gpuQueue&&(this.mobile||t)&&(this.gpuQueue=If(this.renderer.getContext(),this.mobile?bm:0,{sampleCooldownMs:this.mobile?this.presentation?_b:xb:0})),this.gpuQueue?.setPassTracing(t),!this.mobile&&!t&&this.gpuQueue&&(this.gpuQueue.reset(),this.gpuQueue=null)}setRasterPreview(e){this.rasterPreview=e,this.releaseUnusedPreview(),this.cameraMoving&&this.restartSampling("camera")}releaseUnusedPreview(){let e=this.displayMaterial.uniforms;!e.tiled.value||e.usePreview.value||e.refineCamera.value||(this.releaseCameraAtlases(),!(this.rasterPreview||!this.raster)&&(this.raster.dispose(),this.raster=null,e.cameraGuide&&(e.cameraGuide.value=null,e.cameraDepth.value=null),this.displayMaterial.uniforms.previewImage.value=this.previewFrame.texture))}releaseCameraAtlases(){let e=this.displayMaterial.uniforms;e.cameraStride.value&&(this.uniforms.cameraSeedStride.value=0,this.cameraHierarchy.releaseTargets(),e.cameraStride.value=e.cameraParentStride.value=0,e.cameraParent.value=e.cameraCoverage.value=null,e.previewImage.value=this.previewFrame.texture)}rasterView(){return this.raster??=new ic(this.renderer,this.uniforms,this.previewType,this.triangleCount),this.raster.resize(Math.min(this.viewportWidth,this.maxRenderWidth),Math.min(this.viewportHeight,this.maxRenderHeight)),this.raster}setSkylightFloor(e){let{skyGuide:t,skyGuideGrid:i,skyGuideBounds:s,skyGuideTop:r}=this.uniforms;if(t.value?.dispose(),t.value=null,i.value.set(0,0),!e)return;let{columns:o,rows:a,cells:l,windows:c}=e,h=Math.max(2,o),d=a+c.length;if(d>this.renderer.capabilities.maxTextureSize)return;let u=new Float32Array(h*d*4);for(let f=0;f<a;f++)u.set(l.slice(4*o*f,4*o*(f+1)),4*h*f);c.forEach((f,p)=>u.set(f,4*h*(a+p))),t.value=new bt(u,h,d,vt,mt),t.value.needsUpdate=!0,i.value.set(o,a),s.value.fromArray(e.bounds),r.value=e.top}view(e,t="camera"){if(!this.bounds)return;let i=this.bounds.getCenter(new L),s=this.bounds.getSize(new L),r=Math.max(s.x,s.z,s.y)*Math.max(1,1/this.camera.aspect)*cl(42,this.camera.fov);this.controls.target.copy(i),e==="top"&&(this.controls.target.y=this.floorElevation+.3);let o=this.controls.target;this.camera.position.copy(o).add(e==="top"?new L(0,r*1.55,.001):new L(r*.72,r*.82,r*.82)),this.controls.update(),this.draw(!1,t)}setShadeBottoms(e){this.uniforms.shadeBottoms.value.set(e),this.updateCachedSkylight(),this.refreshScene("shades")}prepareSceneReferences(){if(this.sceneReferences)return;let{width:e,height:t}=this.previewFrame;this.sceneReferences=Array.from({length:2},()=>{let i=qn(Pt,2);return i.setSize(e,t),i})}get roomLocalUpdatesSupported(){return!!(this.roomGraph&&this.previewType===Pt)}setRoomLocalUpdates(e){let t=!!(e&&this.roomLocalUpdatesSupported);if(!!this.roomLocalUpdates!==t)if(this.roomLocalUpdates=t,this.sceneReferenceReady=!1,t){let i=this.uniforms;if(!i.roomMap.value){let{pixels:s,width:r,height:o,bounds:a}=om(this.roomGraph);i.roomMap.value=new bt(s,r,o,Pi),i.roomMap.value.needsUpdate=!0,i.roomBounds.value.fromArray(a),i.roomHeights.value.fromArray(this.roomGraph.heights)}this.prepareSceneReferences(),this.tiles.prepareInfluence()}else this.tiles.queue?.retainedTiles&&this.refreshScene("room-updates")}roomUpdateMask(e,t,i=!1){return!this.roomLocalUpdates||!this.roomGraph?0:am(this.roomGraph,this.appliedLights,e,this.uniforms.doorPoseBits.value,t,i)}setLights(e,t){let i=this.displayMaterial.uniforms,s=this.roomLocalUpdates&&t!==this.uniforms.doorPoseBits.value,r=this.presented&&!this.resetPending&&!this.cameraMoving&&!this.uniforms.modelView.value&&i.tiled.value&&(s||(i.useHistory.value||!this.tiles.queue.coverage.includes(0))&&this.roomUpdateMask(e,t));if(this.roomReferenceUpdate||r){let o=this.roomReferenceUpdate?.stage??0;!this.roomReferenceUpdate&&this.sceneReferenceReady&&(this.sceneReferences.reverse(),this.sceneReferenceReady=!1,o=1),this.roomReferenceUpdate={lights:e,doorMask:t,stage:o},this.scheduleFrame();return}this.referencePairReady=!1,this.applyLights(e,t)}applyLights(e,t){let i=this.uniforms.doorPoseBits.value!==t;if(this.uniforms.doorPoseBits.value=t,this.appliedLights=e,this.photonCache){let o=performance.now();this.photonCache.update(e,t),this.metrics.photonUpdateMs+=performance.now()-o}e=e.filter(o=>o.power>0);let s=this.uniforms.lightData.value;if(e.length>s.image.height){if(e.length>this.renderer.capabilities.maxTextureSize)throw new Error("Too many active light sources.");s.dispose(),s=new bt(new Float32Array(e.length*8),2,e.length,vt,mt),this.uniforms.lightData.value=s}let{data:r}=s.image;e.forEach((o,a)=>{r.set(o.position,a*8),r[a*8+3]=o.clearance,r[a*8+4]=o.color.r*o.power,r[a*8+5]=o.color.g*o.power,r[a*8+6]=o.color.b*o.power,r[a*8+7]=o.fixtureTag}),s.needsUpdate=!0,this.uniforms.lightCount.value=e.length,(!this.uniforms.modelView.value||i)&&this.refreshScene(i?"doors":"lights")}setPhotonCache(e){this.photonCache?.dispose(),this.photonCache=e,this.uniforms.usePhotonCache.value=!!e,this.uniforms.photonIrradiance.value=e?.texture??null,this.uniforms.photonKeys.value=e?.keyTexture??null,e&&(this.uniforms.photonMask.value=e.mask,this.uniforms.maxPhotonProbes.value=e.maxProbes,this.uniforms.photonGrid.value.fromArray(e.layout.size),this.uniforms.photonOrigin.value.fromArray(e.layout.min),this.uniforms.photonCellSize.value=e.layout.cellSize,this.appliedLights&&e.update(this.appliedLights,this.uniforms.doorPoseBits.value))}setCachedSkylight(e,t){this.cachedSkylightShadeBottoms=e?t:null,this.updateCachedSkylight()&&this.uniforms.skyPower.value>0&&this.refreshScene("skylight-cache")}updateCachedSkylight(){let e=this.uniforms.useCachedSkylight,t=!!(this.photonCache?.hasSkylight&&this.cachedSkylightShadeBottoms?.every((s,r)=>Math.abs(s-this.uniforms.shadeBottoms.value[r])<=.01)),i=e.value!==t;return e.value=t,i}setExposure(e){let t=2**e;this.uniforms.exposure.value!==t&&(this.uniforms.exposure.value=t,!this.uniforms.modelView.value&&(this.uniforms.encodeRadiance.value?this.refreshScene("exposure"):this.presented&&(this.tiles.queue.adaptive&&!this.cameraMoving&&(this.reconsiderExposure=!0),this.needsDisplay=!0,this.scheduleFrame())))}setDaylight({direction:e,sunPower:t,skyPower:i,cloud:s}){let r=this.uniforms,o=r.sunDirection.value,a=i!==r.skyPower.value||i>0&&s!==r.cloud.value||!r.modelView.value&&(t!==r.sunPower.value||t>0&&(o.x!==e[0]||o.y!==e[1]||o.z!==e[2]));o.fromArray(e),r.sunPower.value=t,r.skyPower.value=i,r.cloud.value=s,a&&this.refreshScene("daylight")}setRenderIndicator(e,t){this.renderIndicator=e,this.onRenderProgress=e==="off"?null:t;let i=this.displayMaterial.uniforms;i.showActiveTiles.value=e==="tiles",i.showSampleHeatmap.value=e==="samples",this.presented&&(this.needsDisplay=!0,this.scheduleFrame())}setSampleHeatExponent(e){let t=this.displayMaterial.uniforms;t.sampleHeatExponent.value!==e&&(t.sampleHeatExponent.value=e,this.presented&&t.showSampleHeatmap.value&&(this.needsDisplay=!0,this.scheduleFrame()))}setResolutionMultiplier(e){this.resolutionMultiplier=e,this.resize()}resize(){let e=this.viewportChange();if(!this.mobile||!this.tiles.queue){e&&this.applyResize(e);return}this.resizeAt=e?performance.now()+Eb:null,e&&this.scheduleFrame()}viewportChange(){if(!this.active||this.graphics.lost)return null;let e=this.container.clientWidth,t=this.container.clientHeight,i=this.resolutionMultiplier;return!e||!t||e===this.viewportWidth&&t===this.viewportHeight&&i===this.appliedResolution?null:{width:e,height:t,multiplier:i}}applyResize({width:e,height:t,multiplier:i}){this.viewportRebuilds++,this.viewportWidth=e,this.viewportHeight=t,this.appliedResolution=i;let s=Math.min(i,this.maxRenderWidth/e,this.maxRenderHeight/t),r=Math.max(1,Math.round(e*s)),o=Math.max(1,Math.round(t*s));this.renderer.setSize(r,o,!1),this.tiles.resize(r,o);let a=this.mobile?Math.min(e,r):r,l=this.mobile?Math.min(t,o):o;this.historyFrame.setSize(a,l),this.historyScratch.setSize(a,l),this.displayMaterial.uniforms.coverage.value=this.tiles.coverage,this.displayMaterial.uniforms.sampleCounts.value=null;let c=pb*(this.mobile?Math.min(s,1,440/e,520/t):Math.min(s,1,900/e,620/t));this.previewFrame.setSize(Math.max(1,Math.round(e*c)),Math.max(1,Math.round(t*c)));for(let h of this.sceneReferences??[])h.setSize(this.previewFrame.width,this.previewFrame.height);this.canvas.style.width="100%",this.canvas.style.height="100%",this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.draw(!1,"resolution")}draw(e=!1,t="view"){e||this.cameraHierarchy?.reset(),this.sceneReferenceReady=!1,this.referencePairReady=!1,this.backgroundTiles=void 0,this.historyPending=!1,this.historyFadeStartedAt=null,this.presented=!1,this.displayMaterial.uniforms.usePreview.value=e,this.restartSampling(t)}queueSceneUpdate(e){this.sceneUpdate=e,this.scheduleFrame()}refreshScene(e){this.cameraHierarchy?.reset(),this.sceneReferenceReady=!1,this.presented&&!this.cameraMoving&&this.displayMaterial.uniforms.tiled.value&&(this.historyPending=!0),this.restartSampling(e)}captureHistory(){let e=this.displayMaterial.uniforms,t=this.mobile?1:this.appliedResolution;this.historyScratch.setSize(Math.min(this.canvas.width,this.viewportWidth*t),Math.min(this.canvas.height,this.viewportHeight*t));let i={};for(let[r,o]of Object.entries(this.presentedDisplay??{}))i[r]=e[r].value,e[r].value=o;this.capturedExposure=e.exposure.value,this.capturedToneMap=e.toneMap.value,e.linearOutput.value=!0;let s="history-capture";this.gpuQueue?.beginPass?.(s),this.renderer.setRenderTarget(this.historyScratch);try{this.displayQuad.render(this.renderer),this.gpuQueue?.checkpoint?.(s)}finally{e.linearOutput.value=!1;for(let[r,o]of Object.entries(i))e[r].value=o}}useCapturedHistory(){let e=this.displayMaterial.uniforms;[this.historyFrame,this.historyScratch]=[this.historyScratch,this.historyFrame],e.historyImage.value=this.historyFrame.texture,e.historyExposure.value=this.capturedExposure,e.historyToneMap.value=this.capturedToneMap}restartSampling(e){this.pendingResetReasons.add(e),this.resetPending=!0,this.scheduleFrame()}cameraMoved(){this.cameraMoving=!0,clearTimeout(this.settleTimer),this.settleTimer=setTimeout(()=>{this.cameraMoving=!1,this.draw(this.presented&&!this.displayMaterial.uniforms.tiled.value,"camera")},mb),this.draw(!1,"camera")}updateCameraUniforms(){this.camera.updateMatrixWorld(),this.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.uniforms.invProjectionMatrix.value.copy(this.camera.projectionMatrixInverse)}startTiles(){this.metrics&&this.metrics.sceneResets++,this.lastReset={at:Date.now(),reasons:[...this.pendingResetReasons]},this.pendingResetReasons.clear();let e=this.displayMaterial.uniforms,t=this.lastReset.reasons.includes("camera"),i=!this.rasterPreview&&this.progressiveCamera&&this.cameraHierarchy?.ready&&t?this.cameraHierarchy:null;if(this.cameraFillUntil=0,this.presentation&&!i&&e.usePreview.value&&!this.historyPending&&t){let h=performance.now();h>=(this.nextCameraFillAt??0)&&(this.cameraFillUntil=h+bb,this.nextCameraFillAt=h+Mb)}let r=(this.uniforms.skyPower.value>0||this.uniforms.sunPower.value>0||this.uniforms.lightCount.value>0)&&!this.uniforms.modelView.value&&this.fixedSamples===void 0,o=this.lastReset.reasons.some(h=>h==="lights"||h==="doors"),l=!!(this.historyPending&&this.referencePairReady&&this.lastReset.reasons.every(h=>h==="lights"||h==="doors")&&this.roomLocalUpdates&&this.retainSceneTiles);this.historyPending&&(this.captureHistory(),this.useCapturedHistory(),e.usePreview.value=!1),this.referencePairReady=!1,e.useHistory.value=this.historyPending,e.liveHistory.value=e.useHistory.value&&o,this.daylightHandoff=e.useHistory.value&&!o&&this.lastReset.reasons.includes("daylight"),e.transitionProgress.value=0,this.historyFadeStartedAt=null,e.tiled.value=!0,this.uniforms.tiled.value=!0,this.uniforms.adaptiveSampling.value=r,this.updateCameraUniforms(),this.rayBounds&&this.backgroundTiles===void 0&&(this.backgroundTiles=ym(this.rayBounds,this.uniforms.visibleReceiverMax.value,this.camera,this.canvas.width,this.canvas.height)??null),this.retainSceneTiles=!1;let c=l?this.tiles.readInfluence(this.backgroundTiles,l,this.gpuQueue):i?.finePriority;this.tiles.start(r,this.fixedSamples,this.backgroundTiles,Number(l),c,l?this.tiles.retain:void 0),e.cameraPreviewSamples.value=!i&&e.usePreview.value&&t?Math.min(3,this.tiles.queue.sampleLimit):0,this.uniforms.cameraSeedStride&&(this.uniforms.cameraSeedStride.value=i?.stride??0,e.refineCamera.value=!!i,e.useCameraGuide.value=i?.stride===2),this.releaseUnusedPreview(),this.reconsiderExposure=!1,this.historyPending=!1,this.resetPending=!1}renderPreview(){let e=this.displayMaterial.uniforms;this.releaseCameraAtlases(),this.updateCameraUniforms(),this.uniforms.tiled.value=!1,this.uniforms.adaptiveSampling.value=!1;let t=this.previewFrame.texture,i=this.rasterPreview?"raster-preview":"camera-preview";this.gpuQueue?.beginPass?.(i),this.rasterPreview?t=this.rasterView().render(this.camera):(this.renderer.setRenderTarget(this.previewFrame),this.quad.render(this.renderer),this.renderer.setRenderTarget(null)),this.gpuQueue?.checkpoint?.(i),e.previewImage.value=t,e.tiled.value=!1,this.resetPending=!1}renderCameraHierarchy(){this.cameraHierarchy??=new tc;let e=this.cameraHierarchy;e.finalStride=this.presentation&&this.appliedResolution>1?4:2,this.updateCameraUniforms(),this.uniforms.tiled.value=!1;let t=this.mobileBudget?this.mobileBudget.limit(this.gpuQueue?.paced)*16**2:uu;this.presentation&&(t=Math.min(t,wb));let i=Math.min(t,this.previewFrame.width*this.previewFrame.height);e.render(this.renderer,this.quad,this.uniforms,i,t,this.gpuQueue);let s=this.displayMaterial.uniforms;if(s.tiled.value=!1,s.previewImage.value=e.current.texture,s.cameraStride.value=e.stride,s.cameraParentStride.value=e.parentStride,s.cameraParent.value=e.parentStride?e.parent.texture:null,s.cameraCoverage.value=e.coverage,e.ready&&e.stride===2){this.gpuQueue?.beginPass?.("camera-guide");let r=this.rasterView();s.cameraGuide.value=r.render(this.camera),this.gpuQueue?.checkpoint?.("camera-guide"),s.cameraDepth.value=r.current.depthTexture,s.cameraClip.value.set(this.camera.near,this.camera.far)}this.resetPending=!this.cameraMoving||!e.complete}prepareTiles(){if(this.resetPending&&this.startTiles(),this.tiles.complete(this.gpuQueue)&&(this.frameDirty=!0),this.reconsiderExposure&&(this.tiles.reconsider(),this.reconsiderExposure=!1),!this.mobileBudget)return this.tiles.prepare(uu);let e=this.mobileBudget.limit(this.gpuQueue?.paced);return this.presentation&&this.uniforms.cameraSeedStride.value&&(e=Math.min(e,Tb)),this.tiles.prepare(e*16**2)}renderRoomReferences(){let{lights:e,doorMask:t,stage:i}=this.roomReferenceUpdate,s=t!==this.uniforms.doorPoseBits.value,r=this.roomLocalUpdates&&s,o=this.roomUpdateMask(e,t,r);if(!o&&!r||this.cameraMoving||this.resetPending)return this.roomReferenceUpdate=null,this.referencePairReady=!1,this.applyLights(e,t),!1;let a=this.roomLocalUpdates&&!!this.roomGraph;i===1&&this.applyLights(e,t),this.uniforms.tiled.value=!1,this.uniforms.radianceReference.value=!0,a&&(this.uniforms.classifyRooms.value=!0);let l=i===0?"room-reference-before":"room-reference-after";this.gpuQueue?.beginPass?.(l),this.renderer.setRenderTarget(this.sceneReferences[i]);try{this.quad.render(this.renderer),this.gpuQueue?.checkpoint?.(l)}finally{this.uniforms.tiled.value=!0,this.uniforms.radianceReference.value=!1,a&&(this.uniforms.classifyRooms.value=!1)}return i===0?this.roomReferenceUpdate.stage=1:(this.roomReferenceUpdate=null,this.retainSceneTiles=!0,this.tiles.renderInfluence(this.sceneReferences,this.gpuQueue,o,r),this.referencePairReady=!0,this.sceneReferenceReady=!0),this.gpuQueue?.submitted(),!0}renderFrame(e){if(this.roomReferenceUpdate&&this.renderRoomReferences())return;let t=this.displayMaterial.uniforms,i=this.needsDisplay||this.resetPending,s=!this.rasterPreview&&this.progressiveCamera&&!this.uniforms.modelView.value&&this.pendingResetReasons.has("camera"),r=!!(this.resetPending&&(s?!this.cameraHierarchy?.ready:this.cameraMoving||!t.usePreview.value&&(this.pendingResetReasons.has("camera")||this.rasterPreview&&!this.historyPending&&!this.presented))),o=!!(this.resetPending&&!r),a=o&&!!this.historyPending,l=this.lastSubmission&&this.tiles.stats.probes,c=!1;r?(s?this.renderCameraHierarchy():this.renderPreview(),this.cameraMoving||(t.usePreview.value=!0,this.resetPending=!0)):this.cameraMoving||(c=this.prepareTiles());let h=t.tiled.value&&t.useHistory.value&&t.liveHistory.value,d=!!(c&&(h||e<this.cameraFillUntil)),u=this.historyFadeStartedAt!=null||t.refineCamera?.value,f=i||(c||this.frameDirty||u)&&(!this.mobile||!c&&!u||e>=this.nextPresentAt);if(c){let p=this.uniforms.roomMap,_=p?.value;this.uniforms.cameraSeedStride?.value&&(p.value=this.cameraHierarchy.current.texture);try{this.tiles.render(this.bounceQuad??this.quad,this.gpuQueue,this.directQuad)}finally{p&&(p.value=_)}}if(f){let p=performance.now();if(h&&!this.tiles.queue.coverage.includes(0))t.useHistory.value=!1,t.liveHistory.value=!1,this.releaseUnusedPreview();else if(t.tiled.value&&t.refineCamera?.value){let{coverage:m,counts:v,sampleLimit:S}=this.tiles.queue,y=!m.includes(0);y&&(t.usePreview.value=!1,this.releaseCameraAtlases()),y&&(!t.useCameraGuide.value||v.every((b,w)=>m[w]===254||b>=Math.min(8,S)))&&(t.refineCamera.value=!1,this.releaseUnusedPreview())}else if(t.tiled.value&&t.usePreview.value&&t.cameraPreviewSamples.value)this.tiles.queue.coverage.every(m=>m>=t.cameraPreviewSamples.value)&&(t.usePreview.value=!1,this.releaseUnusedPreview());else if(t.tiled.value&&t.useHistory.value&&this.daylightHandoff){let{counts:m,coverage:v,sampleLimit:S}=this.tiles.queue,y=Math.min(vb,S),b=y;for(let w=0;w<m.length&&b>0;w++)v[w]!==254&&(b=Math.min(b,m[w]));t.transitionProgress.value=b/y,b===y&&(this.daylightHandoff=!1,t.useHistory.value=!1,this.releaseUnusedPreview())}else if(!h&&t.tiled.value&&(t.useHistory.value||t.usePreview.value)){let m=t.usePreview.value?Math.min(3,this.tiles.queue.sampleLimit):1;if(this.historyFadeStartedAt==null&&this.tiles.queue.coverage.every(v=>v>=m)&&(this.historyFadeStartedAt=e),this.historyFadeStartedAt!=null){let v=Math.min(1,(e-this.historyFadeStartedAt)/gb);t.transitionProgress.value=v,v===1&&(t.useHistory.value=!1,t.usePreview.value=!1,this.historyFadeStartedAt=null,this.releaseUnusedPreview())}}t.toneMap.value=!this.uniforms.modelView.value&&!this.uniforms.encodeRadiance.value,t.tiled.value&&(t.showSampleHeatmap.value||t.refineCamera?.value&&t.useCameraGuide.value)&&(t.sampleCounts.value=this.tiles.sampleCountTexture()),this.gpuQueue?.beginPass?.("display"),this.renderer.setRenderTarget(null),this.displayQuad.render(this.renderer),this.gpuQueue?.checkpoint?.("display"),this.presentedDisplay??={};for(let m of Ab)this.presentedDisplay[m]=t[m].value;if(this.presentation){this.gpuQueue?.beginPass?.("canvas-copy");let{width:m,height:v}=this.canvas,S=this.presentation.canvas;(S.width!==m||S.height!==v)&&(S.width=m,S.height=v),this.presentation.drawImage(this.canvas,0,0),this.gpuQueue?.checkpoint?.("canvas-copy",!0)}this.presented=!0,this.needsDisplay=!1;let _=d||this.historyFadeStartedAt!=null||t.refineCamera?.value,g=h||this.historyFadeStartedAt!=null?bm:Sb;this.nextPresentAt=e+(_?g:yb),this.onRenderProgress?.(this.cameraMoving||r?null:this.tiles.queue.active),this.metrics.presents++,this.metrics.presentCpuMs=(this.metrics.presentCpuMs??0)+performance.now()-p}if(f?this.frameDirty=!1:c&&(this.frameDirty=!0),f||c){if(this.lastSubmission){let p=this.lastSubmission;p.at=performance.timeOrigin+e,p.batchTiles=c||0,p.convergencePass=!!(c&&this.tiles.queue.probe),p.probeReadback=l!==this.tiles.stats.probes,p.tilesRestarted=o,p.historyCapture=a,p.cameraPreview=r,p.present=f}this.gpuQueue?.submitted(c||r&&s?this.onTileCompletion:void 0,d)}}hasTileWork(){return!this.cameraMoving&&this.tiles.queue.active>0}scheduleFrame(){this.pending||this.disposed||this.graphics.lost||!this.active||!this.geometry||!this.tiles.queue||document.hidden||!(this.resizeAt!=null||this.sceneUpdate||this.roomReferenceUpdate||this.resetPending||this.hasTileWork()||this.needsDisplay||this.frameDirty||this.historyFadeStartedAt!=null||this.gpuQueue?.pending)||(this.pending=requestAnimationFrame(()=>{if(this.pending=0,!(this.disposed||!this.active||document.hidden||this.graphics.checkLoss()))try{if(this.gpuQueue&&!this.gpuQueue.ready()){this.diagnostics?.tick(this.readDiagnostics),this.scheduleFrame();return}if(this.resizeAt!=null){if(performance.now()<this.resizeAt){this.scheduleFrame();return}this.resizeAt=null;let i=this.viewportChange();i&&this.applyResize(i)}let e=this.sceneUpdate;if(this.sceneUpdate=null,e){let i=performance.now();e(),this.metrics&&(this.metrics.sceneUpdates++,this.metrics.sceneUpdateMs+=performance.now()-i)}if(this.disposed)return;let t=performance.now();this.renderFrame(t),this.metrics&&(this.metrics.cpuDrawMs+=performance.now()-t),this.diagnostics?.tick(this.readDiagnostics),this.scheduleFrame()}catch(e){this.graphics.checkLoss()||this.onError(e)}}))}recordDiagnostics(e,t){this.diagnostics?.record(e,this.readDiagnostics,t)}diagnosticSnapshot(){let{width:e,height:t}=this.canvas,{queue:i,accumulation:s,scratch:r,probe:o,influenceTarget:a}=this.tiles,l=0;for(let f of i?.counts??[])l=Math.max(l,f);let c=this.uniforms.encodeRadiance.value?4:8,h=[s,r,this.previewFrame,this.historyFrame,this.historyScratch,...this.sceneReferences??[]],d=this.tiles.directFrame;this.cameraHierarchy&&h.push(this.cameraHierarchy.current,this.cameraHierarchy.parent);let u=h.reduce((f,p)=>f+p.width*p.height*c*p.textures.length,4*(o.width*o.height+(a?a.width*a.height:0)));return{width:e,height:t,overlay:this.renderIndicator,activeTiles:i?.active,maxSamples:l,textures:this.renderer.info.memory.textures,geometries:this.renderer.info.memory.geometries,programs:this.renderer.info.programs?.length,targetBytes:u+(this.raster?.targetBytes??0)+(d?d.width*d.height*16:0),splitLighting:!!this.directQuad,jsHeapBytes:performance.memory?.usedJSHeapSize,lastReset:this.lastReset,lastSubmission:this.lastSubmission?.at?{...this.lastSubmission}:void 0,mobileTileLimit:this.mobileBudget?.limit(this.gpuQueue?.paced),viewportRebuilds:this.viewportRebuilds,roomLocalUpdates:this.roomLocalUpdates,guidedSkylight:this.guideSkylight,cachedSkylightActive:this.uniforms.useCachedSkylight.value,progressiveCamera:this.progressiveCamera,cameraLevels:this.cameraHierarchy?.levels,rasterPreview:this.rasterPreview,...this.diagnostics?.rayTest?{adaptiveSampling:this.uniforms.adaptiveSampling.value,fixedSamples:this.fixedSamples}:{},...this.metrics,...this.tiles.stats,retainedTiles:i?.retainedTiles,gpuQueue:this.gpuQueue?.stats}}dispose(){this.recordDiagnostics("dispose"),this.disposed=!0,cancelAnimationFrame(this.pending),clearTimeout(this.settleTimer),this.sceneUpdate=null,this.resizeObserver.disconnect(),this.graphics.dispose(),this.gpuQueue?.reset(),this.tiles.dispose(),this.historyFrame.dispose(),this.historyScratch.dispose(),this.previewFrame.dispose(),this.cameraHierarchy?.dispose(),this.raster?.dispose();for(let e of this.sceneReferences??[])e.dispose();this.photonCache?.dispose(),this.displayQuad.dispose(),this.displayMaterial.dispose(),this.uniforms.uvLayerAttribute.value.dispose(),this.uniforms.photonSurfaceAttribute.value.dispose(),this.uniforms.roomMap.value?.dispose(),this.uniforms.skyGuide?.value?.dispose(),this.uniforms.diffuseTextures.value.dispose(),this.uniforms.lightData.value.dispose(),this.controls.dispose(),this.directQuad?.material.dispose(),this.directQuad?.dispose(),this.bounceQuad?.material.dispose(),this.bounceQuad?.dispose(),this.quad.dispose(),this.material.dispose(),this.geometry?.dispose(),this.uniforms.bvh.value.dispose(),this.uniforms.colorAttribute.value.dispose(),this.presentation?.canvas.remove(),no(this.renderer)}};var So=class{constructor(e,t){this.layout=e;let i=e.size.reduce((c,h)=>c*h,1),s=e.counts.reduce((c,h)=>c+h,0);if(this.recordSize=e.recordSize,this.hasSkylight=!!e.hasSkylight,this.skyDoorMask=null,e.surfaceBits!==12||![ps,Th,Eh].includes(this.recordSize)||s*this.recordSize!==t.byteLength||i>Tf||!i)throw new Error("Photon cache does not match the floor layout.");this.deposits=new DataView(t);let r=new Set;for(let c=0;c<t.byteLength;c+=this.recordSize){let h=this.deposits.getUint32(c,!0);if(h>>>12>=i*6||!(h&4095))throw new Error("Invalid photon receiving surface.");r.add(h)}let o=2**Math.ceil(Math.log2(Math.max(1,r.size*2))),a=Math.min(o,1024),l=o/a;this.mask=o-1,this.maxProbes=1,this.keys=new Uint32Array(o);for(let c of r){let h=wh(c)&this.mask,d=1;for(;this.keys[h];)h=h+1&this.mask,d++;this.keys[h]=c,this.maxProbes=Math.max(this.maxProbes,d)}this.recordSlots=new Uint32Array(s),this.flux=new Float32Array(s*3);for(let c=0;c<s;c++){let h=c*this.recordSize;this.recordSlots[c]=this.findSlot(this.deposits.getUint32(h,!0));for(let d=0;d<3;d++)this.flux[3*c+d]=Hs.fromHalfFloat(this.deposits.getUint16(h+4+2*d,!0))}this.keyTexture=new bt(this.keys,a,l,Un,At),this.keyTexture.needsUpdate=!0,this.merged=new Float32Array(o*4),this.pixels=new Uint16Array(this.merged.length),this.texture=new bt(this.pixels,a,l,vt,Pt)}findSlot(e){let t=wh(e)&this.mask;for(let i=0;i<this.maxProbes;i++){let s=this.keys[t];if(s===e)return t;if(!s)break;t=t+1&this.mask}return-1}update(e,t=0){this.merged.fill(0);let i=this.hasSkylight&&t!==this.skyDoorMask;i&&(this.skyDoorMask=t);let s=0;this.layout.counts.forEach((r,o)=>{let a=this.hasSkylight&&o===this.layout.counts.length-1,{color:l,power:c}=a?{color:{r:0,g:0,b:0},power:Number(i)}:e[o],h=s+r;if(c>0){let d=l.r*c,u=l.g*c,f=l.b*c;for(let p=s;p<h;p++){let _=p*this.recordSize;if(this.recordSize===Eh){let m=this.deposits.getUint32(_+ps,!0),v=this.deposits.getUint32(_+ps+4,!0);if((t&m)!==v)continue}else if(this.recordSize===Th){let m=this.deposits.getUint32(_+ps,!0);if((t&(m&65535))!==m>>>16)continue}let g=this.recordSlots[p]*4;if(a){this.merged[g+3]+=this.flux[p*3];continue}this.merged[g]+=this.flux[p*3]*d,this.merged[g+1]+=this.flux[p*3+1]*u,this.merged[g+2]+=this.flux[p*3+2]*f}}s=h});for(let r=0;r<this.merged.length;r++)(r%4!==3||i)&&(this.pixels[r]=Hs.toHalfFloat(this.merged[r]));this.texture.needsUpdate=!0}dispose(){this.keyTexture.dispose(),this.texture.dispose()}};var du=n=>n*Math.PI/180,_n=n=>Math.max(0,Math.min(1,n)),Mm=n=>(n%360+360)%360,Rb=Math.cos(du(.5)),Cb={sunny:0,"clear-night":0,partlycloudy:.5,cloudy:1,rainy:1,pouring:1,lightning:1,"lightning-rainy":1,fog:1,hail:1,snowy:.95,"snowy-rainy":1,"windy-variant":.65};function wm(n){return n<=.22?1-.09*n:n>=.8?.165:.9511+n*(-.1604+n*(4.388+n*(-16.638+n*12.336)))}function Pb(n,e,t,i,s,r){let{azimuth_range:o,elevation:a,low_sun_optical_depth:l}=r??{};if(!Array.isArray(o)||o.length!==2||!o.every(Number.isFinite)||!Number.isFinite(a)||Mm(t-o[0])>Mm(o[1]-o[0]))return n;let c=_n((e-a)/.5);if(c===0)return 0;if(e>=7||!Number.isFinite(l)||l<=0)return n*c;let h=1/(i+.50572*(e+6.07995)**-1.6364),d=1361*Math.exp(-l*h)*s,u=_n((e-2)/5),f=u*u*(3-2*u);return(d*(1-f)+n*f)*c}function Tm(n,e,t=0,i=0,s=i,r){let o=n?.attributes?.elevation,a=n?.attributes?.azimuth,l=Number.isFinite(o)&&Number.isFinite(a),c=du(l?o:-18),h=du((l?a:0)+t),d=[Math.cos(c)*Math.cos(h),Math.sin(c),Math.cos(c)*Math.sin(h)],u=e?.attributes?.cloud_coverage,f=Number.isFinite(u)?_n(u/100):Cb[e?.state]??.5,p=Math.max(0,d[1]),_=p>0?1098*p*Math.exp(-.059/p):0,g=1-.75*f**3.4,m=_*g,v=1361*Math.max(.065,p),S=_n(m/v),y=l?_n(o/5):0,b=_n((1-f)/.15),w=(1-wm(S))*b*y,x=l?m*w:0,P=(p>0?Pb(x/p,o,a,p,g*b,r):0)*(70+35*Math.sqrt(p)),A=l?250*_n((o+9)/9)**3*(1-_n(o/6)):0,R=(m-x)*(130-20*f)+A*g,I=Number.isFinite(i)?2**i:1,U=Number.isFinite(s)?2**s:I,C=U*P/ml,N=I*R/ml,z=(1-wm(_n(_/v)))*y,k=I+z*(U-I),Q=(100*_*k+A*I)/ml,W=-Math.round(2*Math.log2(Math.max(1,Q/40)))/2||0;return{direction:d,sunPower:C,skyPower:N,sunLux:P,skyLux:R,autoExposure:W,cloud:f,elevation:l?o:null}}function Em(n,e){return!n||n.autoExposure!==e.autoExposure||n.sunPower===0!=(e.sunPower===0)||n.skyPower===0!=(e.skyPower===0)||["sunPower","skyPower"].some(t=>Math.abs(n[t]-e[t])>=Math.max(.025,.02*n[t]))||e.skyPower>0&&Math.abs(n.cloud-e.cloud)>=.01?!0:e.sunPower>0&&e.direction.reduce((t,i,s)=>t+i*n.direction[s],0)<Rb}var Am=n=>n*Math.PI/180,Rm=n=>n*180/Math.PI;var fu=new Map;function mu(n){return fu.has(n)||fu.set(n,{date:new Intl.DateTimeFormat("en-CA",{timeZone:n,year:"numeric",month:"2-digit",day:"2-digit"}),offset:new Intl.DateTimeFormat("en",{timeZone:n,timeZoneName:"longOffset"}),time:new Intl.DateTimeFormat("en-US",{timeZone:n,hour:"numeric",minute:"2-digit"})}),fu.get(n)}function gu(n,e=new Date){let t=Object.fromEntries(mu(n).date.formatToParts(e).map(({type:i,value:s})=>[i,s]));return`${t.year}-${t.month}-${t.day}`}function pu(n,e,t){let i=Date.parse(`${n}T${e}:00Z`),{offset:s}=mu(t);function r(l){let c=s.formatToParts(l).find(p=>p.type==="timeZoneName").value,h=/^GMT([+-])(\d\d):(\d\d)$/.exec(c);if(!h)return i;let[,d,u,f]=h;return i-(d==="+"?1:-1)*(60*Number(u)+Number(f))*6e4}let o=r(i),a=r(o);return new Date(r(a)===o?Math.max(o,a):a)}function Ib(n,e,t){let i=n.getUTCFullYear(),s=Date.UTC(i,0,1),r=2*Math.PI*(n-s-720*6e4)/(Date.UTC(i+1,0,1)-s),o=Math.sin(r),a=Math.cos(r),l=Math.sin(2*r),c=Math.cos(2*r),h=229.18*(75e-6+.001868*a-.032077*o-.014615*c-.040849*l),d=.006918-.399912*a+.070257*o-.006758*c+907e-6*l-.002697*Math.cos(3*r)+.00148*Math.sin(3*r),u=60*n.getUTCHours()+n.getUTCMinutes()+n.getUTCSeconds()/60,f=Am((u+h+4*t)/4-180),p=Am(e),_=-Math.cos(d)*Math.sin(f),g=Math.sin(d)*Math.cos(p)-Math.cos(d)*Math.sin(p)*Math.cos(f),m=Math.sin(d)*Math.sin(p)+Math.cos(d)*Math.cos(p)*Math.cos(f);return{azimuth:(Rm(Math.atan2(_,g))+360)%360,elevation:Rm(Math.asin(Math.max(-1,Math.min(1,m))))}}function Cm({mode:n,date:e,time:t,cloud:i,latitude:s,longitude:r,timeZone:o}){let a=h=>Ib(h,s,r),c=pu(e,n==="custom"?t:n==="night"?"22:00":"14:00",o);if(n==="sunrise"){let h=+pu(e,"00:00",o),d=+pu(e,"12:00",o);for(;d-h>6e4;){let u=(h+d)/2;a(new Date(u)).elevation<4?h=u:d=u}c=new Date(d)}return{sun:{attributes:a(c)},weather:{attributes:{cloud_coverage:n==="custom"?i:n==="cloudy"?100:0}},localTime:mu(o).time.format(c)}}function Pm(n="sunny"){let e=n==="night",t=n==="dusk";return{...t?{renderEV:-3.5}:{},sun:{state:e||t?"below_horizon":"above_horizon",attributes:{azimuth:135,elevation:e?-20:t?-2:40}},weather:{state:e||t?"clear-night":n==="cloudy"?"cloudy":"sunny",attributes:{cloud_coverage:n==="cloudy"?100:0}}}}async function Im(n){let e=await n.blob();try{if(typeof createImageBitmap=="function")return await createImageBitmap(e)}catch{}let t=URL.createObjectURL(e);try{let i=new Image;return await new Promise((s,r)=>{i.onload=s,i.onerror=()=>r(new Error("The browser could not decode the house textures.")),i.src=t}),i}finally{URL.revokeObjectURL(t)}}async function Dm(n,{size:e,columns:t,count:i},s=e){if(!n.ok)throw new Error(`House textures could not load (${n.status}).`);let r=await Im(n),o=document.createElement("canvas");try{let a=t*e,l=Math.max(1,Math.ceil(i/t))*e;if(r.width!==a||r.height!==l)throw new Error("Texture sheet dimensions do not match the house model.");o.width=t*s,o.height=Math.max(1,Math.ceil(i/t))*s;let c=o.getContext("2d",{willReadFrequently:!0});if(!c)throw new Error("The browser could not prepare the house textures.");c.drawImage(r,0,0,o.width,o.height);let h=s*s*4,d=new Uint8Array(h*Math.max(1,i));for(let u=0;u<i;u++){let f=u%t*s,p=Math.floor(u/t)*s;d.set(c.getImageData(f,p,s,s).data,u*h)}return d}finally{o.width=o.height=1,r.close?.()}}function Lm(n,{size:e,count:t}){let i=new ts(n,e,e,Math.max(1,t));return i.colorSpace=Ot,i.wrapS=i.wrapT=Os,i.minFilter=Ci,i.magFilter=St,i.generateMipmaps=!0,i.needsUpdate=!0,i}async function Nm(n,{columns:e,rows:t,size:i}){if(!n.ok)throw new Error(`Mobile textures could not load (${n.status}).`);let s=await Im(n);if(s.width!==e*i||s.height!==t*i)throw s.close?.(),new Error("Mobile texture dimensions do not match the house floor.");let r=new ni(s);return r.flipY=!1,r.colorSpace=Ot,r.minFilter=Ci,r.needsUpdate=!0,r}var zm=new URL(".",import.meta.url),Nb=null,vu=!0,yn=`house-view:${zm.pathname}`,Fm=-12,Um=3,Fb=.5,Om=3*6e4,Ub=750,Bm={baseline:{},"no-shadows":{noShadows:!0},fixed:{fixedSamples:128},"no-shadows-fixed":{noShadows:!0,fixedSamples:128}},_u=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set hass(e){this._hass=e,e&&this.resolveHass?.(e),this.renderActive&&(this.tracer?this.tracer.queueSceneUpdate(()=>this.updateFromHass()):this.updateFromHass())}updateFromHass(){if(this.tracer||this.liteView)try{this.updateTitle(),this.updateDoorPoses(),this.updateShades(),this.updateLights(),this.updateDaylight()}catch(e){this.handleViewError(e,this.generation)}}setViewActive(e){if(e&&this.tracerReleaseAt&&Date.now()>=this.tracerReleaseAt&&this.releaseInactiveTracer(),this.renderActive=e,e){if(this.clearTracerRelease(),this.tracerSuspended){this.changeView("tracer");return}}else this.viewMode==="tracer"&&this.viewAbort&&!this.viewAbort.signal.aborted&&(this.tracerReleaseAt=Date.now()+Om,this.tracerReleaseTimer=setTimeout(()=>this.releaseInactiveTracer(),Om));(this.tracer??this.liteView)?.setActive(e),e&&(this.tracer?this.tracer.queueSceneUpdate(()=>this.updateFromHass()):this.updateFromHass())}clearTracerRelease(){clearTimeout(this.tracerReleaseTimer),this.tracerReleaseTimer=null,this.tracerReleaseAt=null}releaseInactiveTracer(){this.renderActive||this.viewMode!=="tracer"||(this.saveView(),this.generation++,this.disposeView(),this.tracerSuspended=!0)}get hass(){return this._hass}set panel(e){this._panel=e}get poseKey(){let e=this._panel?.config?.assets_url;return e?`${yn}:${e}`:yn}connectedCallback(){this.initialize()}disconnectedCallback(){this.saveView(),this.generation++,this.abort?.abort(),this.disposeView(),this.activity?.dispose(),this.daylightPreview=null,this.tracerSuspended=!1}saveView(){!this.floorLights||!this.levelId||(this.cameraPose=(this.tracer??this.liteView)?.cameraPose(),Vf(this.poseKey,this.viewMode,this.levelId,this.cameraPose))}disposeView(){this.renderProgress&&(this.renderProgress.hidden=!0),this.clearTracerRelease(),this.viewAbort?.abort(),this.floorAbort?.abort(),this.tracer?.dispose(),this.liteView?.dispose(),this.tracer=null,this.failedSkylight=null,this.liteView=null,this.exposureView=null,this.stackDoors=null,this.floorLights=null,this.floorDoors=null,this.lightSignature=null,this.shadeSignature=null,this.rasterFloors=null,this.rasterDoorUpdate=null,this.appliedDaylight=null,this.appliedPreview=null,this.textureNotice=""}async initialize(){let e=this.generation=(this.generation??0)+1;this.abort=new AbortController;let t=new URLSearchParams(location.search);this.prioritizeNoise=t.get("tile-order")!=="fifo",this.fieldOfView=Xf(yn),this.renderExperiments=Gf(yn);let i=new URL(import.meta.url),s=/\/house-view-renderer-([a-f0-9]+)\.js$/.exec(i.pathname)?.[1];this.renderDiagnostics??=new yl(`${yn}:diagnostics-v1`,s??i.searchParams.get("v")??void 0),this.shadowRoot.innerHTML=`<style>
      :host{display:block;height:100dvh;background:#101923;color:#e6edf5;font:14px var(--paper-font-body1_-_font-family,system-ui,sans-serif)}
      *{box-sizing:border-box}
      [hidden]{display:none!important}
      .viewport{position:relative;height:100%;overflow:hidden;isolation:isolate}
      .render{position:absolute;inset:0;touch-action:none}
      .render canvas{display:block}
      .loading{position:absolute;z-index:3;inset:0;display:grid;place-content:center;text-align:center;padding:30px;color:#b8cde1;pointer-events:none}
      .error{color:#ffb5ac}
      .reset-graphics{position:absolute;z-index:4;top:calc(50% + 42px);left:50%;transform:translateX(-50%)}
      button,select,input[type=date],input[type=time]{font:inherit;color:inherit;background:#223347;border:1px solid #40556e;border-radius:7px;padding:7px 10px;min-height:40px;max-width:100%}
      select{appearance:none;padding-inline-end:28px;background-image:linear-gradient(45deg,transparent 50%,#b9cee2 50%),linear-gradient(135deg,#b9cee2 50%,transparent 50%);background-position:calc(100% - 14px) 50%,calc(100% - 9px) 50%;background-size:5px 5px;background-repeat:no-repeat}
      button,select,summary,input[type=range]{cursor:pointer}
      button:hover,summary:hover{background:#304862}
      :is(button,select,input,summary):focus-visible{outline:2px solid #84c9ff;outline-offset:2px}
      button[disabled]{opacity:.55;cursor:default}
      label{display:flex;align-items:center;gap:7px;min-height:32px}
      input[type=checkbox]{width:17px;height:17px;accent-color:#85bfff}
      .floor-control{position:absolute;z-index:1;inset-inline-start:max(4px,env(safe-area-inset-left));top:18%;width:44px;height:clamp(112px,34dvh,220px);touch-action:none}
      .floor-slider{position:absolute;inset:0;margin:0;width:100%;height:100%;writing-mode:vertical-lr;direction:rtl;appearance:none;background:transparent;touch-action:none}
      .floor-slider::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border:2px solid #101923;border-radius:50%;background:#c7e3ff;box-shadow:0 0 0 1px #91b8db}
      .floor-slider::-moz-range-thumb{width:14px;height:14px;border:2px solid #101923;border-radius:50%;background:#c7e3ff;box-shadow:0 0 0 1px #91b8db}
      .floor-slider:focus-visible{outline:none}
      .floor-slider:focus-visible::-webkit-slider-thumb{outline:2px solid #84c9ff;outline-offset:2px}
      .floor-slider:focus-visible::-moz-range-thumb{outline:2px solid #84c9ff;outline-offset:2px}
      .floor-ticks{position:absolute;inset:9px 0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;pointer-events:none}
      .floor-ticks::before{content:'';position:absolute;inset:-3px auto;width:4px;border-radius:2px;background:#152437;box-shadow:0 0 0 1px #7694b2}
      .floor-ticks span{z-index:0;width:8px;height:2px;border-radius:1px;background:#91acc9}
      .view-options{position:absolute;z-index:2;top:0;right:max(6px,env(safe-area-inset-right))}
      .view-options>summary{display:grid;place-items:start center;margin-inline-start:auto;list-style:none;width:44px;height:44px;border-radius:8px}
      .view-options>summary::-webkit-details-marker{display:none}
      .arrow{display:grid;place-items:center;width:25px;height:25px;border-radius:6px;background:#101923;color:#ddebfa}
      .arrow::before{content:'';width:7px;height:7px;border-right:1.5px solid;border-bottom:1.5px solid;transform:translateY(-2px) rotate(45deg)}
      .view-options[open] .arrow::before{transform:translateY(2px) rotate(225deg)}
      .controls{position:absolute;top:calc(100% + 3px);right:0;width:min(278px,calc(100vw - 20px));max-height:calc(100dvh - 64px - env(safe-area-inset-top));padding:10px;display:grid;gap:8px;overflow:auto;overscroll-behavior:contain;background:#101923;border:1px solid #40556e;border-radius:9px;box-shadow:0 6px 24px #0005}
      .control-group{display:grid;gap:6px;min-width:0;padding-top:8px;border-top:1px solid #30445a}
      .control-heading{margin:0;font-size:12px;font-weight:600;color:#b8cde1}
      .camera-buttons,.exposure,.daylight-custom{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
      .camera-buttons button{flex:1}
      .exposure{flex-wrap:nowrap}
      .select-control{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .select-control select{min-width:70px}
      .sample-scale-heading,.sample-legend,.fov-heading{display:flex;justify-content:space-between;align-items:center}
      .sample-scale input,.fov-control input{display:block;width:100%;height:32px;margin:0;accent-color:#85bfff}
      .fov-control output{font-variant-numeric:tabular-nums}
      .sample-legend{position:relative;padding-top:9px;font-size:12px;color:#b8cde1;font-variant-numeric:tabular-nums}
      .sample-legend::before{content:'';position:absolute;inset:0 0 auto;height:5px;border-radius:3px;background:${cp}}
      .render-progress{position:absolute;z-index:1;top:2px;right:calc(max(6px,env(safe-area-inset-right)) + 48px);padding:4px 7px;border-radius:5px;background:#101923df;color:#e6edf5;font-size:12px;font-variant-numeric:tabular-nums;pointer-events:none}
      .exposure>span{margin-inline-end:auto}
      .exposure button{touch-action:manipulation;min-width:40px}
      .exposure-reset{font-variant-numeric:tabular-nums}
      .daylight-controls{display:grid;gap:7px}
      .daylight-custom input{color-scheme:dark;min-width:0;flex:1 1 100px}
      .status{margin:0;color:#b8cde1}
      .diagnostics-output{width:100%;min-height:84px;resize:vertical;color:#e6edf5;background:#101923;border:1px solid #40556e;border-radius:5px;padding:6px}
    </style><main class="viewport" aria-label="House 3D">
      <div class="render"></div><div class="loading" role="status">Loading house geometry\u2026</div>
      <button class="reset-graphics" hidden>Restart graphics</button>
      <span class="render-progress" hidden></span>
      <div class="floor-control" hidden>
        <div class="floor-ticks" aria-hidden="true"></div>
        <input class="floor-slider" type="range" min="0" step="1" aria-label="Floor" aria-orientation="vertical" disabled>
      </div>
      <details class="view-options">
        <summary aria-label="View options"><span class="arrow" aria-hidden="true"></span></summary>
        <div class="controls">
          <select class="view-select" aria-label="View" disabled>
            ${Object.entries(ir).map(([v,S])=>`<option value="${v}">${S}</option>`).join("")}
          </select>

          <section class="control-group" aria-labelledby="camera-controls-heading" data-orbit hidden>
            <h2 class="control-heading" id="camera-controls-heading">Camera</h2>
            <div class="camera-buttons">
              <button class="perspective">Orbit view</button><button class="top">Top view</button>
            </div>
            <div class="fov-control">
              <div class="fov-heading"><label for="camera-fov">Vertical field of view</label><output for="camera-fov"></output></div>
              <input type="range" id="camera-fov" min="${25}" max="${75}" step="1">
            </div>
            <label data-tracer hidden><input class="raster-preview" type="checkbox">Raster preview</label>
          </section>

          <section class="control-group" aria-labelledby="render-controls-heading" data-tracer hidden>
            <h2 class="control-heading" id="render-controls-heading">Rendering</h2>
            <label><input class="model-view" type="checkbox">Model view</label>
            <div class="select-control">
              <label for="ray-resolution">Resolution</label>
              <select class="resolution-scale" id="ray-resolution">
                <option value="1">1\xD7</option>
                <option value="2">2\xD7</option>
                <option value="3">3\xD7</option>
              </select>
            </div>
            <div class="select-control">
              <label for="ray-tile-order">Tile order</label>
              <select id="ray-tile-order">
                <option value="noise">Noise priority</option>
                <option value="fifo">FIFO</option>
              </select>
            </div>
            <div class="select-control">
              <label for="ray-indicator">Render indicator</label>
              <select class="render-indicator" id="ray-indicator">
                <option value="off">Off</option>
                <option value="tiles">Active tiles</option>
                <option value="samples">Sample count</option>
              </select>
            </div>
            <div class="sample-scale" hidden>
              <div class="sample-scale-heading">
                <label for="ray-sample-exponent">Red threshold</label><span class="sample-power" aria-hidden="true"></span>
              </div>
              <input type="range" id="ray-sample-exponent" min="${op}" max="${ap}" step="1">
              <div class="sample-legend"><span>\u2264 ${wl} spp</span><span class="sample-threshold"></span></div>
            </div>
          </section>

          <section class="control-group" aria-labelledby="lighting-controls-heading" data-orbit hidden>
            <h2 class="control-heading" id="lighting-controls-heading">Lighting</h2>
            <div class="exposure" role="group" aria-label="Exposure">
              <span aria-hidden="true">Exposure</span>
              <button class="exposure-step exposure-down" type="button" aria-label="Decrease exposure">\u2212</button>
              <button class="exposure-reset" type="button" title="Reset automatic exposure" aria-label="Reset automatic exposure (0 EV)">Auto 0 EV</button>
              <button class="exposure-step exposure-up" type="button" aria-label="Increase exposure">+</button>
            </div>
            <div class="daylight-controls">
              <select class="daylight-mode" aria-label="Daylight">
                <option value="live">Live daylight</option>
                <option value="sunny">Sunny \xB7 2 PM</option>
                <option value="cloudy">Cloudy \xB7 2 PM</option>
                <option value="sunrise">Sunrise</option>
                <option value="night">10 PM</option>
                <option value="custom">Custom time</option>
              </select>
              <div class="daylight-custom" hidden>
                <input class="daylight-date" type="date" aria-label="Preview date">
                <input class="daylight-time" type="time" value="14:00" aria-label="Preview time">
                <select class="daylight-clouds" aria-label="Preview sky">
                  <option value="0">Sunny</option>
                  <option value="50">Partly cloudy</option>
                  <option value="100">Cloudy</option>
                </select>
              </div>
            </div>
          </section>

          <div class="control-group">
            <p class="status" role="status" hidden></p>
            <label data-tracer hidden><input class="gpu-pass-trace" type="checkbox">GPU pass trace</label>
            <button class="copy-diagnostics" type="button">Copy renderer diagnostics</button>
            <textarea class="diagnostics-output" aria-label="Renderer diagnostics" readonly hidden></textarea>
            <button class="reload-renderer" type="button" hidden>Reload renderer</button>
            <p class="status reload-renderer-status" role="status" hidden></p>
            <button class="menu">Open sidebar</button>
          </div>
        </div>
      </details>
    </main>`;let r=v=>this.shadowRoot.querySelector(v);r(".reset-graphics").onclick=()=>this.reloadGraphics(),r(".copy-diagnostics").onclick=()=>this.copyRenderDiagnostics();let o=r(".reload-renderer");o.hidden=!this.reloadRenderer,o.onclick=async()=>{let v=r(".reload-renderer-status");o.disabled=!0,o.textContent="Reloading\u2026",v.hidden=!0;try{await this.reloadRenderer()}catch(S){console.error("House 3D:",S),v.textContent="Could not reload the renderer. Try again.",v.hidden=!1}finally{o.textContent="Reload renderer",o.disabled=!1}};let a=r(".viewport"),l=r(".view-options");t.get("debug")==="1"&&(l.open=!0);let c=r(".render");this.renderProgress=r(".render-progress");let h=r(".render-indicator");h.value=this.renderIndicator??"off",h.onchange=()=>{this.renderIndicator=h.value,this.updateRenderIndicator()};let d=r("#ray-sample-exponent");this.sampleHeatExponent??=Ml,d.value=this.sampleHeatExponent;let u=()=>{this.sampleHeatExponent=d.valueAsNumber;let v=(2**this.sampleHeatExponent).toLocaleString();r(".sample-power").textContent=`2^${this.sampleHeatExponent}`,r(".sample-threshold").textContent=`\u2265 ${v} spp`,d.setAttribute("aria-valuetext",`${v} samples per pixel`),this.tracer?.setSampleHeatExponent(this.sampleHeatExponent)};d.oninput=u,u();let f=r("#camera-fov");f.value=this.fieldOfView;let p=()=>{this.fieldOfView=f.valueAsNumber,r(".fov-control output").value=`${this.fieldOfView}\xB0`,f.setAttribute("aria-valuetext",`${this.fieldOfView} degrees`),(this.tracer??this.liteView)?.setFieldOfView(this.fieldOfView)};f.oninput=p,f.onchange=f.ontouchend=()=>{p(),qf(yn,this.fieldOfView),this.saveView()},p();let _=r("#ray-tile-order");_.value=this.prioritizeNoise?"noise":"fifo",_.onchange=()=>{this.saveView();let v=new URL(location.href);v.searchParams.set("debug","1"),_.value==="fifo"?v.searchParams.set("tile-order","fifo"):v.searchParams.delete("tile-order"),location.assign(v.href)};for(let[v,S,y]of[[".raster-preview","rasterPreview",b=>this.tracer?.setRasterPreview(b)],[".gpu-pass-trace","gpuPassTrace",b=>this.tracer?.setGpuPassTrace(b)]]){let b=r(v);b.checked=this.renderExperiments[S],b.onchange=()=>{this.renderExperiments[S]=b.checked,Wf(yn,this.renderExperiments),y(b.checked)}}let g=r(".resolution-scale");this.resolutionMultiplier=Yf(yn),g.value=this.resolutionMultiplier,g.onchange=()=>{this.resolutionMultiplier=Number(g.value),$f(yn,this.resolutionMultiplier);try{this.tracer?.setResolutionMultiplier(this.resolutionMultiplier)}catch(v){this.handleViewError(v,this.generation)}};let m=v=>()=>{let S=this.tracer??this.liteView;!S||!this.floorLights||(v(S),this.saveView())};r(".top").onclick=m(v=>v.view("top")),r(".perspective").onclick=m(v=>v.view("perspective")),window.addEventListener("pagehide",()=>this.saveView(),{signal:this.abort.signal}),this.activity=Of(c,v=>this.setViewActive(v)),a.onpointerdown=v=>{l.contains(v.target)||(l.open=!1)},document.addEventListener("keydown",v=>{v.key==="Escape"&&l.open&&this.renderActive&&(v.preventDefault(),l.open=!1,r("summary").focus())},{signal:this.abort.signal});for(let v of["touchstart","touchmove","touchend","touchcancel"])c.addEventListener(v,S=>S.stopPropagation(),{passive:!0});r(".menu").onclick=()=>{l.open=!1,this.dispatchEvent(new Event("hass-toggle-menu",{bubbles:!0,composed:!0}))};try{let v=this.abort.signal;this.manifest=await(await this.readAsset(`manifest.json?refresh=${Date.now()}`,v,!0)).json();let{asset_sha256:S,bindings_sha256:y,schema:b}=this.manifest;if(b!==3||!y)throw new Error("The House 3D asset version is out of date.");if(this.bindings=await(await this.readAsset(`bindings.json?v=${y}`,v)).json(),e!==this.generation)return;this.updateTitle(),this.features=Hf(this.bindings.renderer,this._panel?.config?.renderer),this.renderDiagnostics.modelRevision=S,this.bindingsById=new Map(this.bindings.lights.map(A=>[A.entity_id,A]));let w=t.get("view");this.setupRayTest(t.get("ray-test")),this.noBounce=!!this.rayTest||t.get("ray-debug")==="no-bounce",this.renderDiagnostics.rayMode=this.noBounce?"no-bounce":"full";let x=matchMedia("(pointer: coarse) and (max-width: 1000px)").matches;this.mobile=Ff(navigator,x);let M=r(".view-select");M.onchange=()=>this.changeView(M.value),M.disabled=!1,this.setupDaylightControls(),this.setupExposureControls();let P=zf(this.poseKey);this.levelId=P?.levelId??this.levelId,this.cameraPose=kf(this.poseKey,P)??this.cameraPose,await this.changeView(Uf(this.rayTest?"tracer":w,P?.mode))}catch(v){e===this.generation&&this.error(v)}}async readAsset(e,t,i=!1){let s=vu?await this.getHass(t):null;t.throwIfAborted();let r={signal:t,cache:i?"no-store":vu?"no-cache":"default"},o=vu?await s.fetchWithAuth(`${this._panel?.config?.assets_url??"/api/house-view/assets/"}${e}`,r):await fetch(new URL(e,zm),r);if(!o.ok)throw new Error(`Could not load ${e.split("?")[0]} (${o.status}).`);return o}readTexture(e,t,i){return this._panel?.config?.assets_url?this.readAsset(e,i):t.fetchWithAuth(`/media/local/house-view/${e}`,{signal:i,cache:"no-cache"})}getHass(e){return e.aborted?null:this._hass?this._hass:new Promise(t=>{let i=()=>s(null),s=r=>{e.removeEventListener("abort",i),this.resolveHass===s&&(this.resolveHass=null),t(r)};this.resolveHass=s,e.addEventListener("abort",i,{once:!0})})}setupRayTest(e){this.rayTest=Object.hasOwn(Bm,e)?e:void 0,this.renderDiagnostics.rayTest=this.rayTest,this.rayTest&&(this.shadowRoot.querySelector(".copy-diagnostics").textContent="Copy ray test results")}async copyRenderDiagnostics(){let e=this.shadowRoot.querySelector(".diagnostics-output"),t=this.shadowRoot.querySelector(".copy-diagnostics"),i=JSON.stringify(this.renderDiagnostics.report({testsOnly:!!this.rayTest}),null,2);try{await navigator.clipboard.writeText(i),e.hidden=!0,t.textContent=this.rayTest?"Copy ray test results \u2713":"Copy renderer diagnostics \u2713"}catch{e.value=i,e.hidden=!1,e.focus(),e.select()}}reloadGraphics(){return this.changeView(this.viewMode,{recoverGraphics:!0})}async changeView(e,{recoverGraphics:t=!1}={}){this.saveView(),t&&e==="tracer"&&(this.conservativeTracer=!0,this.mobile&&(this.resolutionMultiplier=1,this.shadowRoot.querySelector(".resolution-scale").value="1"));let i=++this.generation;this.disposeView(),this.tracerSuspended=!1,this.viewAbort=new AbortController;let s=this.viewAbort.signal;this.viewMode=e,this.viewNotice=t&&this.mobile&&e==="tracer"?"Restarted graphics at 1\xD7.":"";let r=a=>this.shadowRoot.querySelector(a);r(".view-select").value=e,r(".floor-slider").disabled=!0,r(".floor-control").hidden=!0,r(".reset-graphics").hidden=!0,this.shadowRoot.querySelectorAll("[data-orbit], [data-tracer]").forEach(a=>{a.hidden=!0}),this.updateViewNotice();let o=r(".loading");o.classList.remove("error"),o.textContent=t?"Restarting graphics\u2026":"Loading 3D view\u2026",o.hidden=!1;try{if(t&&await new Promise(a=>setTimeout(a,Ub)),await this.activity.whenActive(s),s.aborted)return;e==="lite"?this.startLite(i):await this.startTracer(i)}catch(a){this.handleViewError(a,i)}}handleViewError(e,t){if(t!==this.generation)return;if(this.viewMode==="tracer"){let s=e instanceof xi?e.message:e.name;this.tracer?this.tracer.recordDiagnostics("error",s):this.renderDiagnostics?.record("error",()=>({graphicsStartup:e.graphicsStartup}),s)}this.saveView(),this.generation++,this.disposeView();let i=s=>this.shadowRoot.querySelector(s);i(".floor-slider").disabled=!0,i(".floor-control").hidden=!0,i(".reset-graphics").hidden=!1,i(".view-options").open=!1,this.shadowRoot.querySelectorAll("[data-orbit], [data-tracer]").forEach(s=>{s.hidden=!0}),this.error(e)}handleContextChange(e,t){e&&this.handleViewError(new xi("The graphics context stopped."),t)}async startTracer(e){let t=this.viewAbort.signal,i=this.manifest.stacked_ray_view;if(!i)throw new Error("The building ray-tracing assets need to be rebuilt.");let{levels:s,textures:r}=i,o=new Map(Object.values(this.manifest.door_floors).flat().map(f=>[f.itemId,f]));this.stackDoors=i.doorIds.map(f=>{let p=o.get(f);if(!p)throw new Error("The building photon cache references an unknown door.");return p});let a=await this.getHass(t);if(e!==this.generation||!a)return;let l=this.mobile?Math.min(128,r.size):r.size,c;try{let f=await this.readTexture(`textures.webp?v=${r.sha256}`,a,t);if(await this.activity.whenActive(t),t.aborted)return;c=await Dm(f,r,l)}catch(f){if(t.aborted)return;console.warn("House 3D textures unavailable:",f),this.textureNotice="House textures unavailable. Geometry and live lighting are available.",l=1,c=new Uint8Array(4*Math.max(1,r.count)).fill(255)}if(await this.activity.whenActive(t),t.aborted||e!==this.generation)return;let h=f=>this.shadowRoot.querySelector(f),d=Lm(c,{...r,size:l}),u=this.mobile&&this.conservativeTracer;try{this.tracer=new rc(h(".render"),d,f=>this.handleViewError(f,e),f=>this.handleContextChange(f,e),this.mobile,this.conservativeTracer,this.resolutionMultiplier,this.renderDiagnostics,{...Bm[this.rayTest],noBounce:this.noBounce,prioritizeNoise:this.prioritizeNoise,fieldOfView:this.fieldOfView,roomGraph:sm(this.manifest,this.manifest.room_connectivity??Nb),roomLocalUpdates:this.features.roomLocalUpdates,skylightWindows:i.skylightWindows,guideSkylight:!u&&this.features.guidedSkylight,showCeilingUndersides:this.features.showCeilingUndersides,...this.renderExperiments,progressiveCamera:!u&&this.features.progressiveCamera})}catch(f){throw d.dispose(),f}this.setupTracerControls(),this.useFloors(s,"tracer"),this.updateRenderIndicator()}setupTracerControls(){let e=this.shadowRoot.querySelector(".model-view"),t=()=>{this.tracer&&(this.tracer.uniforms.modelView.value!==e.checked&&(this.tracer.uniforms.modelView.value=e.checked,this.tracer.refreshScene("model-view")),this.updateRenderIndicator(),this.updateExposure())};e.onchange=t,t()}updateRenderIndicator(){let e=this.renderProgress;e.hidden=!0,this.shadowRoot.querySelector(".sample-scale").hidden=!this.tracer||this.renderIndicator!=="samples",this.tracer?.setSampleHeatExponent(this.sampleHeatExponent),this.tracer?.setRenderIndicator(this.renderIndicator??"off",t=>{if(e.hidden=t===null,t===null)return;let i=`${t.toLocaleString()} active ${t===1?"tile":"tiles"}`;e.textContent!==i&&(e.textContent=i)})}setupExposureControls(){let e=i=>this.shadowRoot.querySelector(i),t=i=>{this.manualExposure=this.exposureStops+i*Fb,this.updateExposure()};e(".exposure-down").onclick=()=>t(-1),e(".exposure-up").onclick=()=>t(1),e(".exposure-reset").onclick=()=>{this.manualExposure=null,this.updateExposure()}}updateExposure(){let e=this.tracer??this.liteView;if(!e)return;let t=l=>this.shadowRoot.querySelector(l),i=this.manualExposure==null,s=Math.max(Fm,Math.min(Um,this.manualExposure??this.daylightExposure??0)),r=this.tracer?.uniforms.modelView.value===!0,o=`${s>0?"+":""}${s} EV`,a=t(".exposure-reset");a.textContent=i?`Auto ${o}`:o,a.setAttribute("aria-label",`Reset automatic exposure (${o})`),t(".exposure-down").disabled=r||s===Fm,t(".exposure-up").disabled=r||s===Um,a.disabled=r,(this.exposureView!==e||this.exposureStops!==s)&&(this.exposureView=e,this.exposureStops=s,e.setExposure(s))}setupDaylightControls(){let e=l=>this.shadowRoot.querySelector(l),t=e(".daylight-mode"),i=e(".daylight-custom");if(this._panel?.config?.standalone||this._panel?.config?.demo){t.replaceChildren(...[["sunny","Sunny preview"],["cloudy","Cloudy preview"],["dusk","Dusk preview"],["night","Night preview"]].map(([l,c])=>new Option(c,l))),t.onchange=()=>{this.daylightPreview=Pm(t.value),this.updateDaylight()},this._panel.config.demo&&(t.value="dusk"),t.onchange(),e(".menu").hidden=!!this._panel.config.standalone;return}let s=e(".daylight-date"),r=e(".daylight-time"),o=e(".daylight-clouds"),a=()=>{let l=this._hass?.config??this.bindings.daylight?.preview_location,{latitude:c,longitude:h,time_zone:d}=l??{};if(i.hidden=t.value!=="custom",t.value!=="live"&&![c,h].every(Number.isFinite)){t.value="live",this.daylightPreview=null,i.hidden=!0,this.previewNotice="Daylight preview needs a site location.",this.updateViewNotice(),this.updateDaylight();return}this.previewNotice="",this.updateViewNotice(),!i.hidden&&!s.value&&(s.value=gu(d)),this.daylightPreview=t.value==="live"?null:Cm({mode:t.value,date:t.value==="custom"&&s.value?s.value:gu(d),time:r.value||"14:00",cloud:Number(o.value),timeZone:d,latitude:c,longitude:h}),this.updateDaylight()};for(let l of[t,s,r,o])l.onchange=a}startLite(e){let t=this.manifest.mobile_floors;if(!t?.length)throw new Error("The raster 3D floors are unavailable.");let i=s=>this.shadowRoot.querySelector(s);this.liteView=new xl(i(".render"),s=>this.handleViewError(s,e),s=>this.handleContextChange(s,e),this.mobile,this.fieldOfView),this.rasterFloors=new Map,this.useFloors(t,"lite")}useFloors(e,t){this.levels=e,this.appliedDaylight=null,this.appliedPreview=null,(this.tracer??this.liteView)?.controls.addEventListener("end",()=>this.saveView());let i=d=>this.shadowRoot.querySelector(d),s=i(".floor-slider"),r=i(".floor-control"),o=[this.levelId,this.bindings.default_level].map(d=>e.findIndex(u=>u.id===d)).find(d=>d>=0)??0;this.levelId=e[o]?.id,s.max=Math.max(0,e.length-1),s.value=o,s.disabled=e.length<2,r.hidden=!e.length,i(".floor-ticks").replaceChildren(...e.map(()=>document.createElement("span")));let a=()=>s.setAttribute("aria-valuetext",e[s.valueAsNumber]?.name??"");a();let l=this.manifest.stacked_ray_view?.geometry?.floors,c=d=>l?.find(u=>u.id===d)?.floorElevation,h=()=>{a();let d=e[s.valueAsNumber]?.id;if(d===this.levelId)return;this.saveView();let u=c(d)-c(this.levelId);if(this.cameraPose&&Number.isFinite(u)){let f=([g,m,v])=>[g,m+u,v],{position:p,target:_}=this.cameraPose;this.cameraPose={...this.cameraPose,position:f(p),target:f(_)}}this.levelId=d,this.changeFloor()};s.oninput=h,s.onchange=h,s.ontouchend=h,this.shadowRoot.querySelectorAll("[data-orbit]").forEach(d=>{d.hidden=!1}),this.shadowRoot.querySelectorAll("[data-tracer]").forEach(d=>{d.hidden=t!=="tracer"}),this.rayTest&&(i(".model-view").closest("label").hidden=!0),this.changeFloor(),this.updateDaylight()}async changeFloor(){let e=this.generation,t=this.levelId,i=this.shadowRoot.querySelector(".loading");this.floorDoors=null,this.floorLights=null,this.floorAbort?.abort(),this.floorAbort=new AbortController;let s=this.floorAbort.signal,r;try{if(await this.activity.whenActive(s),s.aborted)return;let o=this.levels.find(l=>l.id===t),a=this.stackDoors??this.manifest.door_floors?.[t]??[];if(this.liteView){i.textContent="Loading 3D floors\u2026",i.hidden=!1;let l=this.levels.slice(0,this.levels.indexOf(o)+1);for(let c of this.rasterFloors.keys())l.some(h=>h.id===c)||(this.liteView.removeFloor(c),this.rasterFloors.delete(c));for(let c of l)if(this.rasterFloors.has(c.id)||await this.loadRasterFloor(c,s),s.aborted)return;this.floorLights=this.rasterFloors.get(t).lights,this.liteView.selectFloor(l.map(c=>c.id),this.cameraPose),this.textureNotice=[...this.rasterFloors.values()].some(c=>c.missingTexture)?"Some floor textures are unavailable.":""}else{let l=this.manifest.stacked_ray_view,c=l.lights.map(({entityId:h,...d})=>({...d,binding:this.bindingsById.get(h)}));if(!this.tracer.geometry){i.textContent="Loading 3D house\u2026",i.hidden=!1;let h=this.mobile&&l.mobileGeometry||l.geometry,d=await this.readAsset(`${h.filename}?v=${h.sha256}`,s),u=await _l(d);if(s.aborted||e!==this.generation||(r=await this.loadPhotonCache(l.photons,c,s),s.aborted||e!==this.generation))return;if(!r)throw new Error("The building photon cache is unavailable.");if(s.aborted||e!==this.generation)return;let{geometry:f,bvh:p}=im(u,h);this.tracer.setGeometry(f,p),this.tracer.setPhotonCache(r),r=null}this.doorMask=_s(a,this._hass?.states),this.tracer.setFloorView(t,this.cameraPose),this.floorLights=c}this.floorDoors=a,this.liteView&&this.updateRasterDoors(),this.updateShades(),this.stackDoors||(this.lightSignature=null),this.updateLights(),this.features.cachedSkylight&&this.loadCachedSkylight(),this.updateViewNotice(),i.hidden=!0,this.saveView()}catch(o){if(e!==this.generation||s.aborted)return;this.handleViewError(o,e)}finally{r?.dispose()}}async readPackedAsset({filename:e,sha256:t},i){return _l(await this.readAsset(`${e}?v=${t}`,i))}async loadRasterFloor(e,t){let i=await this.readPackedAsset(e,t);if(t.aborted)return;let s;try{if(e.atlas){let c=await this.getHass(t);if(t.aborted||!c)return;let{filename:h,sha256:d}=e.atlas;try{let u=await this.readTexture(`${h}?v=${d}`,c,t);if(await this.activity.whenActive(t),t.aborted)return;s=await Nm(u,e.atlas)}catch(u){t.aborted||console.warn("House 3D floor textures unavailable:",u)}}if(await this.activity.whenActive(t),t.aborted)return;let r=this.manifest.door_floors?.[e.id]??[],o=_s(r,this._hass?.states),a=Ih(i,e.partsLayout,o),l=e.lights.map(({entityId:c,positions:h,powers:d,colorTemperatures:u})=>({binding:this.bindingsById.get(c),positions:h,powers:d,colorTemperatures:u}));this.liteView.addFloor(e.id,a,s,e.atlas),this.rasterFloors.set(e.id,{level:e,doors:r,mask:o,lights:l,missingTexture:!!(e.atlas&&!s)}),s=null}finally{s?.dispose(),s?.image.close?.()}}updateViewNotice(){let e=this.shadowRoot.querySelector(".status"),t=this.tracer&&!this.tracer.photonCache?"Photon cache unavailable.":"";e.textContent=[this.viewNotice,this.textureNotice,this.previewNotice,t].filter(Boolean).join(" "),e.hidden=!e.textContent}updateDoorPoses(){if(this.liteView)return this.updateRasterDoors();if(!this.floorDoors?.length)return;let e=_s(this.floorDoors,this._hass?.states);e!==this.doorMask&&(this.doorMask=e,this.lightSignature=null)}updateRasterDoors(){if(!this.floorLights||this.rasterDoorUpdate)return;let e=this._hass?.states,t=[...this.rasterFloors.values()].filter(r=>_s(r.doors,e)!==r.mask);if(!t.length)return;let i=this.generation,s=this.viewAbort.signal;this.rasterDoorUpdate=this.refreshRasterDoors(t,s).catch(r=>{s.aborted||this.handleViewError(r,i)}).finally(()=>{s.aborted||(this.rasterDoorUpdate=null,this.renderActive&&this.updateRasterDoors())})}async refreshRasterDoors(e,t){for(let i of e){let{level:s,doors:r}=i;if(t.aborted)return;if(this.rasterFloors.get(s.id)!==i)continue;let o=await this.readPackedAsset(s,t);if(await this.activity.whenActive(t),t.aborted)return;if(this.rasterFloors.get(s.id)!==i)continue;let a=_s(r,this._hass?.states);a!==i.mask&&(this.liteView.replaceFloorGeometry(s.id,Ih(o,s.partsLayout,a)),i.mask=a)}}updateShades(){let e=this.tracer??this.liteView,t=this.manifest?.shades;if(!e||!this.floorLights||!t?.length)return;let i=t.map(r=>Ef(r,this._hass?.states)),s=i.join(",");s!==this.shadeSignature&&(e.setShadeBottoms(i),this.shadeSignature=s)}async loadCachedSkylight(){let e=this.tracer,t=this.manifest?.stacked_ray_view?.skylight,i=e?.photonCache;if(this.noBounce||!t||!i||i.hasSkylight||this.failedSkylight===e||this.loadingSkylight===e)return;this.loadingSkylight=e;let{signal:s}=this.viewAbort;try{let{layout:r}=i;if(t.counts.length!==1||t.recordSize!==r.recordSize||t.cellSize!==r.cellSize||t.surfaceBits!==r.surfaceBits||t.min.some((c,h)=>c!==r.min[h])||t.size.some((c,h)=>c!==r.size[h]))throw new Error("The skylight bake does not match the lamp cache.");let o=await this.readPackedAsset(t,s);if(await this.activity.whenActive(s),s.aborted||e!==this.tracer)return;let a=new Uint8Array(i.deposits.buffer),l=new Uint8Array(a.length+o.byteLength);l.set(a),l.set(new Uint8Array(o),a.length),e.setPhotonCache(new So({...r,hasSkylight:!0,counts:[...r.counts,...t.counts]},l.buffer)),e.setCachedSkylight(!0,t.shadeBottoms)}catch(r){if(s.aborted||e!==this.tracer)return;console.warn("House 3D skylight bake unavailable:",r),this.failedSkylight=e}finally{this.loadingSkylight===e&&(this.loadingSkylight=null)}}async loadPhotonCache(e,t,i){let s=t.reduce((r,o)=>r+o.positions.length,0);if(e?.counts.length!==s)return null;try{let r=await this.readAsset(`${e.filename}?v=${e.sha256}`,i),o=await _l(r);return await this.activity.whenActive(i),i.aborted?null:new So(e,o)}catch(r){return i.aborted||console.warn("House 3D photon cache unavailable:",r),null}}updateLights(){if(!this.floorLights)return;if(this.liteView){for(let[i,s]of this.rasterFloors){let{lights:r,signature:o}=this.readLights(s.lights,s.mask);o!==s.lightSignature&&(s.lightSignature=o,this.liteView.setLights(i,r))}return}if(!this.tracer)return;let{lights:e,signature:t}=this.readLights(this.floorLights,this.doorMask);t!==this.lightSignature&&(this.lightSignature=t,this.tracer.setLights(e,this.doorMask))}readLights(e,t){let i=[],s=[t];for(let{binding:r,positions:o,powers:a,fixtureTags:l,colorTemperatures:c}of e){let h=this._panel?.config?.light_entities?.[r.entity_id],d=this._hass?.states?.[h??r.entity_id]??(!h&&r.entity_id.startsWith("model.")?{state:"on",attributes:{}}:void 0),{color:u,brightness:f}=Rh(d,r);s.push(f?`${f}:${u.r}:${u.g}:${u.b}`:"0"),o.forEach((p,_)=>{let g=c?.[_],m=g==null?u:Rh(d,r,g).color;i.push({position:p,color:m,power:f*a[_],clearance:r.shadow_radius??Rf,fixtureTag:l?.[_]??0})})}return{lights:i,signature:s.join(";")}}updateTitle(){let e=this.bindings?.title??this._hass?.config?.location_name??"House 3D",t=this.shadowRoot.querySelector(".viewport");t.getAttribute("aria-label")!==e&&t.setAttribute("aria-label",e)}updateDaylight(){let e=this._hass?.states,{sun_entity:t="sun.sun",weather_entity:i,north_azimuth:s=0,render_ev:r=0,sun_render_ev:o=r,horizon:a}=this.bindings.daylight??{},l=this.tracer||this.liteView?this.daylightPreview:null,c=l?.weather??e?.[i],h=this._panel?.config?.assets_url&&t==="sun.preview"?"sun.sun":t,d=Tm(l?.sun??e?.[h],c,s,l?.renderEV??r,o,a);(this.daylightExposure!==d.autoExposure||this.exposureView!==(this.tracer??this.liteView))&&(this.daylightExposure=d.autoExposure,this.updateExposure()),(l!==this.appliedPreview||Em(this.appliedDaylight,d))&&(this.tracer?.setDaylight(d),this.liteView?.setDaylight(d),this.appliedDaylight=d,this.appliedPreview=l)}error(e){console.error("House 3D:",e);let t=this.shadowRoot.querySelector(".loading");t&&(t.classList.add("error"),t.hidden=!1,t.textContent=e.message)}},xu=null;xu&&!customElements.get(xu)&&customElements.define(xu,_u);export{_u as HouseViewPanel};
/*! fflate v0.8.3
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.3
  *)
*/
