(()=>{var Jr="178";var Jc=0,Ia=1,$c=2;var Pa=1,Kc=2,_n=3,In=0,Ae=1,xn=2,Un=0,ii=1,La=2,Da=3,Ua=4,Qc=5,Xn=100,jc=101,tl=102,el=103,nl=104,il=200,sl=201,rl=202,ol=203,br=204,Tr=205,al=206,cl=207,ll=208,hl=209,ul=210,dl=211,fl=212,pl=213,ml=214,$r=0,Kr=1,Qr=2,si=3,jr=4,to=5,eo=6,no=7,Na=0,gl=1,_l=2,Nn=0,xl=1,vl=2,yl=3,io=4,Ml=5,Sl=6,bl=7;var Fa=300,li=301,hi=302,so=303,ro=304,Hs=306,Er=1e3,Wn=1001,wr=1002,ke=1003,Tl=1004;var Gs=1005;var cn=1006,oo=1007;var Jn=1008;var hn=1009,Oa=1010,Ba=1011,Zi=1012,ao=1013,$n=1014,un=1015,Ji=1016,co=1017,lo=1018,$i=1020,za=35902,ka=1021,Va=1022,en=1023,ki=1026,Ki=1027,ho=1028,uo=1029,Ha=1030,fo=1031;var po=1033,Ws=33776,Xs=33777,qs=33778,Ys=33779,mo=35840,go=35841,_o=35842,xo=35843,vo=36196,yo=37492,Mo=37496,So=37808,bo=37809,To=37810,Eo=37811,wo=37812,Ao=37813,Co=37814,Ro=37815,Io=37816,Po=37817,Lo=37818,Do=37819,Uo=37820,No=37821,Zs=36492,Fo=36494,Oo=36495,Ga=36283,Bo=36284,zo=36285,ko=36286;var xs=2300,Ar=2301,Sr=2302,Sa=2400,ba=2401,Ta=2402;var El=3200,wl=3201;var Wa=0,Al=1,Fn="",Ye="srgb",ri="srgb-linear",vs="linear",se="srgb";var ni=7680;var Ea=519,Cl=512,Rl=513,Il=514,Xa=515,Pl=516,Ll=517,Dl=518,Ul=519,wa=35044;var qa="300 es",fn=2e3,ys=2001;var Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tc=1234567,gs=Math.PI/180,Vi=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Ya(i,t){return(i%t+t)%t}function A0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function C0(i,t,e){return i!==t?(e-i)/(t-i):0}function _s(i,t,e){return(1-e)*i+e*t}function R0(i,t,e,n){return _s(i,t,1-Math.exp(-e*n))}function I0(i,t=1){return t-Math.abs(Ya(i,t*2)-t)}function P0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function L0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function D0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function U0(i,t){return i+Math.random()*(t-i)}function N0(i){return i*(.5-Math.random())}function F0(i){i!==void 0&&(Tc=i);let t=Tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function O0(i){return i*gs}function B0(i){return i*Vi}function z0(i){return(i&i-1)===0&&i!==0}function k0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function V0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function H0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vo={DEG2RAD:gs,RAD2DEG:Vi,generateUUID:Qi,clamp:Xt,euclideanModulo:Ya,mapLinear:A0,inverseLerp:C0,lerp:_s,damp:R0,pingpong:I0,smoothstep:P0,smootherstep:L0,randInt:D0,randFloat:U0,randFloatSpread:N0,seededRandom:F0,degToRad:O0,radToDeg:B0,isPowerOfTwo:z0,ceilPowerOfTwo:k0,floorPowerOfTwo:V0,setQuaternionFromProperEuler:H0,normalize:Ue,denormalize:Bi},Vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==f||l!==p||h!==g){let m=1-a,u=c*f+l*p+h*g+d*v,b=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){let L=Math.sqrt(E),A=Math.atan2(L,u*b);m=Math.sin(m*A)/L,a=Math.sin(a*A)/L}let S=a*b;if(c=c*m+f*S,l=l*m+p*S,h=h*m+g*S,d=d*m+v*S,m===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=L,l*=L,h*=L,d*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*p-l*f,t[e+1]=c*g+h*f+l*d-a*p,t[e+2]=l*g+h*p+a*f-c*d,t[e+3]=h*g-a*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"YZX":this._x=f*h*d+l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d-f*p*g;break;case"XZY":this._x=f*h*d-l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new D,Ec=new Ie,zt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],u=s[6],b=s[1],E=s[4],S=s[7],L=s[2],A=s[5],R=s[8];return r[0]=o*v+a*b+c*L,r[3]=o*m+a*E+c*A,r[6]=o*u+a*S+c*R,r[1]=l*v+h*b+d*L,r[4]=l*m+h*E+d*A,r[7]=l*u+h*S+d*R,r[2]=f*v+p*b+g*L,r[5]=f*m+p*E+g*A,r[8]=f*u+p*S+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jo.makeScale(t,e)),this}rotate(t){return this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new zt;function Za(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nl(){let i=Ms("canvas");return i.style.display="block",i}var wc={};function oi(i){i in wc||(wc[i]=!0,console.warn(i))}function Fl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ol(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bl(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ac=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){let i={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?vs:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return oi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return oi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ri]:{primaries:t,whitePoint:n,transfer:vs,toXYZ:Ac,fromXYZ:Cc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Ac,fromXYZ:Cc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var Qt=G0();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ei,Cr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ei===void 0&&(Ei=Ms("canvas")),Ei.width=t.width,Ei.height=t.height;let s=Ei.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ei}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W0=0,Hi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ta(s[o].image)):r.push(ta(s[o]))}else r=ta(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X0=0,ea=new D,Ve=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=cn,o=Jn,a=en,c=hn,l=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Qi(),this.name="",this.source=new Hi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Er:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Er:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Fa;Ve.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,S=(p+1)/2,L=(u+1)/2,A=(h+f)/4,R=(d+v)/4,P=(g+m)/4;return E>S&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=R/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=P/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rr=class extends Pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Rr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ir=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),nr.subVectors(this.max,cs),wi.subVectors(t.a,cs),Ai.subVectors(t.b,cs),Ci.subVectors(t.c,cs),On.subVectors(Ai,wi),Bn.subVectors(Ci,Ai),Qn.subVectors(wi,Ci);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-Qn.z,Qn.y,On.z,0,-On.x,Bn.z,0,-Bn.x,Qn.z,0,-Qn.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-Qn.y,Qn.x,0];return!na(e,wi,Ai,Ci,nr)||(e=[1,0,0,0,1,0,0,0,1],!na(e,wi,Ai,Ci,nr))?!1:(ir.crossVectors(On,Bn),e=[ir.x,ir.y,ir.z],na(e,wi,Ai,Ci,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bn=[new D,new D,new D,new D,new D,new D,new D,new D],rn=new D,er=new mn,wi=new D,Ai=new D,Ci=new D,On=new D,Bn=new D,Qn=new D,cs=new D,nr=new D,ir=new D,jn=new D;function na(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){jn.fromArray(i,r);let a=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),c=t.dot(jn),l=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var q0=new mn,ls=new D,ia=new D,Ln=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):q0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);let e=ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(ia)),this.expandByPoint(ls.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tn=new D,sa=new D,sr=new D,zn=new D,ra=new D,rr=new D,oa=new D,bs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sa.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sr),a=zn.dot(this.direction),c=-zn.dot(sr),l=zn.lengthSq(),h=Math.abs(1-o*o),d,f,p,g;if(h>0)if(d=o*c-a,f=o*a-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sa).addScaledVector(sr,f),p}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){ra.subVectors(e,t),rr.subVectors(n,t),oa.crossVectors(ra,rr);let o=this.direction.dot(oa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zn.subVectors(this.origin,t);let c=a*this.direction.dot(rr.crossVectors(zn,rr));if(c<0)return null;let l=a*this.direction.dot(ra.cross(zn));if(l<0||c+l>o)return null;let h=-a*zn.dot(oa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,p,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,d,f,p,g,v,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),o=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*d,g=l*h,v=l*d;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*d,g=l*h,v=l*d;e[0]=f-v*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-f*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y0,t,Z0)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),kn.crossVectors(n,Xe),kn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),kn.crossVectors(n,Xe)),kn.normalize(),or.crossVectors(Xe,kn),s[0]=kn.x,s[4]=or.x,s[8]=Xe.x,s[1]=kn.y,s[5]=or.y,s[9]=Xe.y,s[2]=kn.z,s[6]=or.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],b=n[3],E=n[7],S=n[11],L=n[15],A=s[0],R=s[4],P=s[8],M=s[12],x=s[1],w=s[5],B=s[9],O=s[13],V=s[2],Y=s[6],H=s[10],j=s[14],W=s[3],K=s[7],nt=s[11],_t=s[15];return r[0]=o*A+a*x+c*V+l*W,r[4]=o*R+a*w+c*Y+l*K,r[8]=o*P+a*B+c*H+l*nt,r[12]=o*M+a*O+c*j+l*_t,r[1]=h*A+d*x+f*V+p*W,r[5]=h*R+d*w+f*Y+p*K,r[9]=h*P+d*B+f*H+p*nt,r[13]=h*M+d*O+f*j+p*_t,r[2]=g*A+v*x+m*V+u*W,r[6]=g*R+v*w+m*Y+u*K,r[10]=g*P+v*B+m*H+u*nt,r[14]=g*M+v*O+m*j+u*_t,r[3]=b*A+E*x+S*V+L*W,r[7]=b*R+E*w+S*Y+L*K,r[11]=b*P+E*B+S*H+L*nt,r[15]=b*M+E*O+S*j+L*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*p-n*c*p)+v*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],u=t[15],b=d*m*l-v*f*l+v*c*p-a*m*p-d*c*u+a*f*u,E=g*f*l-h*m*l-g*c*p+o*m*p+h*c*u-o*f*u,S=h*v*l-g*d*l+g*a*p-o*v*p-h*a*u+o*d*u,L=g*d*c-h*v*c-g*a*f+o*v*f+h*a*m-o*d*m,A=e*b+n*E+s*S+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=b*R,t[1]=(v*f*r-d*m*r-v*s*p+n*m*p+d*s*u-n*f*u)*R,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*u+n*c*u)*R,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*p-n*c*p)*R,t[4]=E*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*u+e*f*u)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*u-e*c*u)*R,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*R,t[8]=S*R,t[9]=(g*d*r-h*v*r-g*n*p+e*v*p+h*n*u-e*d*u)*R,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*u+e*a*u)*R,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*p-e*a*p)*R,t[12]=L*R,t[13]=(h*v*s-g*d*s+g*n*f-e*v*f-h*n*m+e*d*m)*R,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*R,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,p=r*h,g=r*d,v=o*h,m=o*d,u=a*d,b=c*l,E=c*h,S=c*d,L=n.x,A=n.y,R=n.z;return s[0]=(1-(v+u))*L,s[1]=(p+S)*L,s[2]=(g-E)*L,s[3]=0,s[4]=(p-S)*A,s[5]=(1-(f+u))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+E)*R,s[9]=(m-b)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ri.set(s[0],s[1],s[2]).length(),o=Ri.set(s[4],s[5],s[6]).length(),a=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);let l=1/r,h=1/o,d=1/a;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=fn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(a===fn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ys)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,p=(n+s)*h,g,v;if(a===fn)g=(o+r)*d,v=-2*d;else if(a===ys)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new D,on=new ae,Y0=new D(0,0,0),Z0=new D(1,1,1),kn=new D,or=new D,Xe=new D,Rc=new ae,Ic=new Ie,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J0=0,Pc=new D,Ii=new Ie,En=new ae,ar=new D,hs=new D,$0=new D,K0=new Ie,Lc=new D(1,0,0),Dc=new D(0,1,0),Uc=new D(0,0,1),Nc={type:"added"},Q0={type:"removed"},Pi={type:"childadded",child:null},aa={type:"childremoved",child:null},ye=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Ze,n=new Ie,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new zt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Pc.copy(t).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(hs,ar,this.up):En.lookAt(ar,hs,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(En),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,$0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,K0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new D(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new D,wn=new D,ca=new D,An=new D,Li=new D,Di=new D,Fc=new D,la=new D,ha=new D,ua=new D,da=new ie,fa=new ie,pa=new ie,Gn=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),wn.subVectors(n,e),ca.subVectors(t,e);let o=an.dot(an),a=an.dot(wn),c=an.dot(ca),l=wn.dot(wn),h=wn.dot(ca),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,An.x),c.addScaledVector(o,An.y),c.addScaledVector(a,An.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,n),pa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(da,r.x),o.addScaledVector(fa,r.y),o.addScaledVector(pa,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),wn.subVectors(t,e),an.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),an.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Li.subVectors(s,n),Di.subVectors(r,n),la.subVectors(t,n);let c=Li.dot(la),l=Di.dot(la);if(c<=0&&l<=0)return e.copy(n);ha.subVectors(t,s);let h=Li.dot(ha),d=Di.dot(ha);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Li,o);ua.subVectors(t,r);let p=Li.dot(ua),g=Di.dot(ua);if(g>=0&&p<=g)return e.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Di,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Fc.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Fc,a);let u=1/(m+v+f);return o=v*u,a=f*u,e.copy(n).addScaledVector(Li,o).addScaledVector(Di,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Ya(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ma(o,r,t+1/3),this.g=ma(o,r,t),this.b=ma(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=zl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Qt.workingToColorSpace(Re.copy(this),t),Math.round(Xt(Re.r*255,0,255))*65536+Math.round(Xt(Re.g*255,0,255))*256+Math.round(Xt(Re.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ye){Qt.workingToColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(cr);let n=_s(Vn.h,cr.h,e),s=_s(Vn.s,cr.s,e),r=_s(Vn.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Jt;Jt.NAMES=zl;var j0=0,Dn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=ii,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=br,this.blendDst=Tr,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ea,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ni,this.stencilZFail=ni,this.stencilZPass=ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ii&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==br&&(n.blendSrc=this.blendSrc),this.blendDst!==Tr&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ea&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tn=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new D,lr=new Vt,th=0,ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:th++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wa,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),t}};var Es=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},eh=0,je=new ae,ga=new ye,Ui=new D,qe=new mn,us=new mn,Te=new D,Ne=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Za(t)?ws:Es)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];us.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(qe.min,us.min),qe.expandByPoint(Te),Te.addVectors(qe.max,us.max),qe.expandByPoint(Te)):(qe.expandByPoint(us.min),qe.expandByPoint(us.max))}qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Te.fromBufferAttribute(a,l),c&&(Ui.fromBufferAttribute(t,l),Te.add(Ui)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new D,c[P]=new D;let l=new D,h=new D,d=new D,f=new Vt,p=new Vt,g=new Vt,v=new D,m=new D;function u(P,M,x){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),h.sub(l),d.sub(l),p.sub(f),g.sub(f);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(w),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(w),a[P].add(v),a[M].add(v),a[x].add(v),c[P].add(m),c[M].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,M=b.length;P<M;++P){let x=b[P],w=x.start,B=x.count;for(let O=w,V=w+B;O<V;O+=3)u(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new D,S=new D,L=new D,A=new D;function R(P){L.fromBufferAttribute(s,P),A.copy(L);let M=a[P];E.copy(M),E.sub(L.multiplyScalar(L.dot(M))).normalize(),S.crossVectors(A,M);let w=S.dot(c[P])<0?-1:1;o.setXYZW(P,E.x,E.y,E.z,w)}for(let P=0,M=b.length;P<M;++P){let x=b[P],w=x.start,B=x.count;for(let O=w,V=w+B;O<V;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let u=0;u<h;u++)f[g++]=l[p++]}return new ze(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oc=new ae,ti=new bs,hr=new Ln,Bc=new D,ur=new D,dr=new D,fr=new D,_a=new D,pr=new D,zc=new D,mr=new D,ce=class extends ye{constructor(t=new Ne,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(_a.fromBufferAttribute(d,t),o?pr.addScaledVector(_a,h):pr.addScaledVector(_a.sub(e),h))}e.add(pr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(hr.containsPoint(ti.origin)===!1&&(ti.intersectSphere(hr,Bc)===null||ti.origin.distanceToSquared(Bc)>(t.far-t.near)**2))&&(Oc.copy(r).invert(),ti.copy(t.ray).applyMatrix4(Oc),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=o[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,L=E;S<L;S+=3){let A=a.getX(S),R=a.getX(S+1),P=a.getX(S+2);s=gr(this,u,t,n,l,h,d,A,R,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let b=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);s=gr(this,o,t,n,l,h,d,b,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=o[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,L=E;S<L;S+=3){let A=S,R=S+1,P=S+2;s=gr(this,u,t,n,l,h,d,A,R,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let b=m,E=m+1,S=m+2;s=gr(this,o,t,n,l,h,d,b,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function nh(i,t,e,n,s,r,o,a){let c;if(t.side===Ae?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===In,a),c===null)return null;mr.copy(a),mr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mr);return l<e.near||l>e.far?null:{distance:l,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ur),i.getVertexPosition(c,dr),i.getVertexPosition(l,fr);let h=nh(i,t,e,n,ur,dr,fr,zc);if(h){let d=new D;Gn.getBarycoord(zc,ur,dr,fr,d),s&&(h.uv=Gn.getInterpolatedAttribute(s,a,c,l,d,new Vt)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,a,c,l,d,new Vt)),o&&(h.normal=Gn.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Gn.getNormal(ur,dr,fr,f.normal),h.face=f,h.barycoord=d}return h}var gn=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(d,2));function g(v,m,u,b,E,S,L,A,R,P,M){let x=S/R,w=L/P,B=S/2,O=L/2,V=A/2,Y=R+1,H=P+1,j=0,W=0,K=new D;for(let nt=0;nt<H;nt++){let _t=nt*w-O;for(let Ct=0;Ct<Y;Ct++){let Wt=Ct*x-B;K[v]=Wt*b,K[m]=_t*E,K[u]=V,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[u]=A>0?1:-1,h.push(K.x,K.y,K.z),d.push(Ct/R),d.push(1-nt/P),j+=1}}for(let nt=0;nt<P;nt++)for(let _t=0;_t<R;_t++){let Ct=f+_t+Y*nt,Wt=f+_t+Y*(nt+1),Z=f+(_t+1)+Y*(nt+1),rt=f+(_t+1)+Y*nt;c.push(Ct,Wt,rt),c.push(Wt,Z,rt),W+=6}a.addGroup(p,W,M),p+=W,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pe(i){let t={};for(let e=0;e<i.length;e++){let n=ui(i[e]);for(let s in n)t[s]=n[s]}return t}function ih(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ja(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var kl={clone:ui,merge:Pe},sh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sh,this.fragmentShader=rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ui(t.uniforms),this.uniformsGroups=ih(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},As=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hn=new D,kc=new Vt,Vc=new Vt,we=class extends As{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vi*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,kc,Vc),e.subVectors(Vc,kc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ni=-90,Fi=1,Pr=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new we(Ni,Fi,t,e);s.layers=this.layers,this.add(s);let r=new we(Ni,Fi,t,e);r.layers=this.layers,this.add(r);let o=new we(Ni,Fi,t,e);o.layers=this.layers,this.add(o);let a=new we(Ni,Fi,t,e);a.layers=this.layers,this.add(a);let c=new we(Ni,Fi,t,e);c.layers=this.layers,this.add(c);let l=new we(Ni,Fi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Cs=class extends Ve{constructor(t=[],e=li,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lr=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:Un});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===Jn&&(e.minFilter=cn),new Pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Cn=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},oh={type:"move"},Gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),u=this._getHandJoint(l,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(oh)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ai=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Dr=class extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ke,h=ke,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oi=new ae,Hc=new ae,_r=[],Gc=new mn,ah=new ae,ds=new ce,fs=new Ln,Is=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ah)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),Gc.copy(t.boundingBox).applyMatrix4(Oi),this.boundingBox.union(Gc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),fs.copy(t.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),t.ray.intersectsSphere(fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oi),Hc.multiplyMatrices(n,Oi),ds.matrixWorld=Hc,ds.raycast(t,_r);for(let o=0,a=_r.length;o<a;o++){let c=_r[o];c.instanceId=r,c.object=this,e.push(c)}_r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(s*this.count),s,this.count,ho,un));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xa=new D,ch=new D,lh=new zt,dn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xa.subVectors(n,e).cross(ch.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lh.getNormalMatrix(t),s=this.coplanarPoint(xa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new Ln,hh=new Vt(.5,.5),xr=new D,Wi=class{constructor(t=new dn,e=new dn,n=new dn,s=new dn,r=new dn,o=new dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],u=s[12],b=s[13],E=s[14],S=s[15];if(n[0].setComponents(c-r,f-l,m-p,S-u).normalize(),n[1].setComponents(c+r,f+l,m+p,S+u).normalize(),n[2].setComponents(c+o,f+h,m+g,S+b).normalize(),n[3].setComponents(c-o,f-h,m-g,S-b).normalize(),n[4].setComponents(c-a,f-d,m-v,S-E).normalize(),e===fn)n[5].setComponents(c+a,f+d,m+v,S+E).normalize();else if(e===ys)n[5].setComponents(a,d,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=hh.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ps=class extends Dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ur=new D,Nr=new D,Wc=new ae,ps=new bs,vr=new Ln,va=new D,Xc=new D,Ls=class extends ye{constructor(t=new Ne,e=new Ps){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ur.fromBufferAttribute(e,s-1),Nr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ur.distanceTo(Nr);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;Wc.copy(s).invert(),ps.copy(t.ray).applyMatrix4(Wc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let u=h.getX(v),b=h.getX(v+1),E=yr(this,t,ps,c,u,b,v);E&&e.push(E)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),u=yr(this,t,ps,c,v,m,g-1);u&&e.push(u)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let u=yr(this,t,ps,c,v,v+1,v);u&&e.push(u)}if(this.isLineLoop){let v=yr(this,t,ps,c,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ur.fromBufferAttribute(a,s),Nr.fromBufferAttribute(a,r),e.distanceSqToSegment(Ur,Nr,va,Xc)>n)return;va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(va);if(!(l<t.near||l>t.far))return{distance:l,point:Xc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ds=class extends Ve{constructor(t,e,n=$n,s,r,o,a=ke,c=ke,l,h=ki,d=1){if(h!==ki&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var Xi=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,v=[],m=n/2,u=0;b(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(p,2));function b(){let S=new D,L=new D,A=0,R=(e-t)/n;for(let P=0;P<=r;P++){let M=[],x=P/r,w=x*(e-t)+t;for(let B=0;B<=s;B++){let O=B/s,V=O*c+a,Y=Math.sin(V),H=Math.cos(V);L.x=w*Y,L.y=-x*n+m,L.z=w*H,d.push(L.x,L.y,L.z),S.set(Y,R,H).normalize(),f.push(S.x,S.y,S.z),p.push(O,1-x),M.push(g++)}v.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let x=v[M][P],w=v[M+1][P],B=v[M+1][P+1],O=v[M][P+1];(t>0||M!==0)&&(h.push(x,w,O),A+=3),(e>0||M!==r-1)&&(h.push(w,B,O),A+=3)}l.addGroup(u,A,0),u+=A}function E(S){let L=g,A=new Vt,R=new D,P=0,M=S===!0?t:e,x=S===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;let w=g;for(let B=0;B<=s;B++){let V=B/s*c+a,Y=Math.cos(V),H=Math.sin(V);R.x=M*H,R.y=m*x,R.z=M*Y,d.push(R.x,R.y,R.z),f.push(0,x,0),A.x=Y*.5+.5,A.y=H*.5*x+.5,p.push(A.x,A.y),g++}for(let B=0;B<s;B++){let O=L+B,V=w+B;S===!0?h.push(V,V+1,O):h.push(V+1,V,O),P+=3}l.addGroup(u,P,S===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qi=class i extends Ne{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new D,f=new Vt,p=new D,g=new D,v=new D,m=0,u=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,p.x=u*1,p.y=-m,p.z=u*0,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(g)}for(let b=0;b<=e;b++){let E=n+b*h*s,S=Math.sin(E),L=Math.cos(E);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*S,d.y=t[A].y,d.z=t[A].x*L,o.push(d.x,d.y,d.z),f.x=b/e,f.y=A/(t.length-1),a.push(f.x,f.y);let R=c[3*A+0]*S,P=c[3*A+1],M=c[3*A+0]*L;l.push(R,P,M)}}for(let b=0;b<e;b++)for(let E=0;E<t.length-1;E++){let S=E+b*t.length,L=S,A=S+t.length,R=S+t.length+1,P=S+1;r.push(L,A,P),r.push(R,P,A)}this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Us=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let b=u*f-o;for(let E=0;E<l;E++){let S=E*d-r;g.push(S,-b,0),v.push(0,0,1),m.push(E/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let b=0;b<a;b++){let E=b+l*u,S=b+l*(u+1),L=b+1+l*(u+1),A=b+1+l*u;p.push(E,S,A),p.push(S,L,A)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ns=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,d=new D,f=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(v,m,b),o.push(m,u,b)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qn=class extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fr=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=El,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Or=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var Fs=class extends Ps{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Br=class extends ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sa,endingEnd:Sa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ba:r=t,a=2*e-n;break;case Ta:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ba:o=t,c=2*n-e;break;case Ta:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,u=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,E=(-1-p)*m+(1.5+p)*v+.5*g,S=p*m-p*v;for(let L=0;L!==a;++L)r[L]=u*o[h+L]+b*o[l+L]+E*o[c+L]+S*o[d+L];return r}},zr=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},kr=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Br(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xs:e=this.InterpolantFactoryMethodDiscrete;break;case Ar:e=this.InterpolantFactoryMethodLinear;break;case Sr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return Sr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&uh(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Je.prototype.ValueTypeName="";Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=Ar;var Yn=class extends Je{constructor(t,e,n){super(t,e,n)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=xs;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};Vr.prototype.ValueTypeName="color";var Hr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};Hr.prototype.ValueTypeName="number";var Gr=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},Os=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Gr(this.times,this.values,this.getValueSize(),t)}};Os.prototype.ValueTypeName="quaternion";Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Je{constructor(t,e,n){super(t,e,n)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=xs;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};Wr.prototype.ValueTypeName="vector";var Xr=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Vl=new Xr,qr=class{constructor(t){this.manager=t!==void 0?t:Vl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Bs=class extends Yi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ya=new ae,qc=new D,Yc=new D,Yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(qc),Yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yc),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zc=new ae,ms=new D,Ma=new D,Aa=class extends Yr{constructor(){super(new we(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(ms),Ma.copy(n.position),Ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ma),n.updateMatrixWorld(),s.makeTranslation(-ms.x,-ms.y,-ms.z),Zc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc)}},zs=class extends Yi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Aa}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ks=class extends As{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ca=class extends Yr{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Yi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Ca}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zr=class extends we{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $a="\\[\\]\\.:\\/",dh=new RegExp("["+$a+"]","g"),Ka="[^"+$a+"]",fh="[^"+$a.replace("\\.","")+"]",ph=/((?:WC+[\/:])*)/.source.replace("WC",Ka),mh=/(WCOD+)?/.source.replace("WCOD",fh),gh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ka),_h=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ka),xh=new RegExp("^"+ph+mh+gh+_h+"$"),vh=["material","materials","bones","map"],Ra=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dh,"")}static parseTrackName(t){let e=xh.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Ra;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ip=new Float32Array(1);function Qa(i,t,e,n){let s=yh(n);switch(e){case ka:return i*t;case ho:return i*t/s.components*s.byteLength;case uo:return i*t/s.components*s.byteLength;case Ha:return i*t*2/s.components*s.byteLength;case fo:return i*t*2/s.components*s.byteLength;case Va:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case po:return i*t*4/s.components*s.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:case xo:return Math.max(i,16)*Math.max(t,8)/4;case mo:case _o:return Math.max(i,8)*Math.max(t,8)/2;case vo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zs:case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ga:case Bo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yh(i){switch(i){case hn:case Oa:return{byteLength:1,components:1};case Zi:case Ba:case Ji:return{byteLength:2,components:1};case co:case lo:return{byteLength:2,components:4};case $n:case ao:case un:return{byteLength:4,components:1};case za:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);function u0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mh(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Sh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bh=`#ifdef USE_ALPHAHASH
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
#endif`,Th=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ah=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ch=`#ifdef USE_AOMAP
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
#endif`,Rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ih=`#ifdef USE_BATCHING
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
#endif`,Ph=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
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
#endif`,Fh=`#ifdef USE_BUMPMAP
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xh=`#define PI 3.141592653589793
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
} // validated`,qh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yh=`vec3 transformedNormal = objectNormal;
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
#endif`,Zh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qh="gl_FragColor = linearToOutputTexel( gl_FragColor );",jh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tu=`#ifdef USE_ENVMAP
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
#endif`,eu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,au=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lu=`#ifdef USE_GRADIENTMAP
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
}`,hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fu=`uniform bool receiveShadow;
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
#endif`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_u=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vu=`PhysicalMaterial material;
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
#endif`,yu=`struct PhysicalMaterial {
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
}`,Mu=`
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
#endif`,Su=`#if defined( RE_IndirectDiffuse )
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
#endif`,bu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Au=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ru=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pu=`#if defined( USE_POINTS_UV )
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
#endif`,Lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Du=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ou=`#ifdef USE_MORPHTARGETS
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
#endif`,Bu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ku=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wu=`#ifdef USE_NORMALMAP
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
#endif`,Xu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ju=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$u=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ku=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ju=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,a1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S1=`uniform sampler2D t2D;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,R1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#define LAMBERT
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
}`,B1=`#define LAMBERT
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
}`,z1=`#define MATCAP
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
}`,k1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,H1=`#define NORMAL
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
}`,G1=`#define PHONG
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
}`,W1=`#define PHONG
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
}`,X1=`#define STANDARD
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
}`,q1=`#define STANDARD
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
}`,Y1=`#define TOON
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
}`,Z1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,$1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,td=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Sh,alphahash_pars_fragment:bh,alphamap_fragment:Th,alphamap_pars_fragment:Eh,alphatest_fragment:wh,alphatest_pars_fragment:Ah,aomap_fragment:Ch,aomap_pars_fragment:Rh,batching_pars_vertex:Ih,batching_vertex:Ph,begin_vertex:Lh,beginnormal_vertex:Dh,bsdfs:Uh,iridescence_fragment:Nh,bumpmap_pars_fragment:Fh,clipping_planes_fragment:Oh,clipping_planes_pars_fragment:Bh,clipping_planes_pars_vertex:zh,clipping_planes_vertex:kh,color_fragment:Vh,color_pars_fragment:Hh,color_pars_vertex:Gh,color_vertex:Wh,common:Xh,cube_uv_reflection_fragment:qh,defaultnormal_vertex:Yh,displacementmap_pars_vertex:Zh,displacementmap_vertex:Jh,emissivemap_fragment:$h,emissivemap_pars_fragment:Kh,colorspace_fragment:Qh,colorspace_pars_fragment:jh,envmap_fragment:tu,envmap_common_pars_fragment:eu,envmap_pars_fragment:nu,envmap_pars_vertex:iu,envmap_physical_pars_fragment:pu,envmap_vertex:su,fog_vertex:ru,fog_pars_vertex:ou,fog_fragment:au,fog_pars_fragment:cu,gradientmap_pars_fragment:lu,lightmap_pars_fragment:hu,lights_lambert_fragment:uu,lights_lambert_pars_fragment:du,lights_pars_begin:fu,lights_toon_fragment:mu,lights_toon_pars_fragment:gu,lights_phong_fragment:_u,lights_phong_pars_fragment:xu,lights_physical_fragment:vu,lights_physical_pars_fragment:yu,lights_fragment_begin:Mu,lights_fragment_maps:Su,lights_fragment_end:bu,logdepthbuf_fragment:Tu,logdepthbuf_pars_fragment:Eu,logdepthbuf_pars_vertex:wu,logdepthbuf_vertex:Au,map_fragment:Cu,map_pars_fragment:Ru,map_particle_fragment:Iu,map_particle_pars_fragment:Pu,metalnessmap_fragment:Lu,metalnessmap_pars_fragment:Du,morphinstance_vertex:Uu,morphcolor_vertex:Nu,morphnormal_vertex:Fu,morphtarget_pars_vertex:Ou,morphtarget_vertex:Bu,normal_fragment_begin:zu,normal_fragment_maps:ku,normal_pars_fragment:Vu,normal_pars_vertex:Hu,normal_vertex:Gu,normalmap_pars_fragment:Wu,clearcoat_normal_fragment_begin:Xu,clearcoat_normal_fragment_maps:qu,clearcoat_pars_fragment:Yu,iridescence_pars_fragment:Zu,opaque_fragment:Ju,packing:$u,premultiplied_alpha_fragment:Ku,project_vertex:Qu,dithering_fragment:ju,dithering_pars_fragment:t1,roughnessmap_fragment:e1,roughnessmap_pars_fragment:n1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:s1,shadowmap_vertex:r1,shadowmask_pars_fragment:o1,skinbase_vertex:a1,skinning_pars_vertex:c1,skinning_vertex:l1,skinnormal_vertex:h1,specularmap_fragment:u1,specularmap_pars_fragment:d1,tonemapping_fragment:f1,tonemapping_pars_fragment:p1,transmission_fragment:m1,transmission_pars_fragment:g1,uv_pars_fragment:_1,uv_pars_vertex:x1,uv_vertex:v1,worldpos_vertex:y1,background_vert:M1,background_frag:S1,backgroundCube_vert:b1,backgroundCube_frag:T1,cube_vert:E1,cube_frag:w1,depth_vert:A1,depth_frag:C1,distanceRGBA_vert:R1,distanceRGBA_frag:I1,equirect_vert:P1,equirect_frag:L1,linedashed_vert:D1,linedashed_frag:U1,meshbasic_vert:N1,meshbasic_frag:F1,meshlambert_vert:O1,meshlambert_frag:B1,meshmatcap_vert:z1,meshmatcap_frag:k1,meshnormal_vert:V1,meshnormal_frag:H1,meshphong_vert:G1,meshphong_frag:W1,meshphysical_vert:X1,meshphysical_frag:q1,meshtoon_vert:Y1,meshtoon_frag:Z1,points_vert:J1,points_frag:$1,shadow_vert:K1,shadow_frag:Q1,sprite_vert:j1,sprite_frag:td},dt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},vn={basic:{uniforms:Pe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Pe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Pe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Pe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Pe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Pe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Pe([dt.points,dt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Pe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Pe([dt.common,dt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Pe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Pe([dt.sprite,dt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Pe([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Pe([dt.lights,dt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};vn.physical={uniforms:Pe([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Ho={r:0,b:0,g:0},di=new Ze,ed=new ae;function nd(i,t,e,n,s,r,o){let a=new Jt(0),c=r===!0?0:1,l,h,d=null,f=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?e:t).get(S)),S}function v(E){let S=!1,L=g(E);L===null?u(a,c):L&&L.isColor&&(u(L,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){let L=g(S);L&&(L.isCubeTexture||L.mapping===Hs)?(h===void 0&&(h=new ce(new gn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:ui(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),di.copy(S.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ed.makeRotationFromEuler(di)),h.material.toneMapped=Qt.getTransfer(L.colorSpace)!==se,(d!==L||f!==L.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=L,f=L.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new ce(new Us(2,2),new ln({name:"BackgroundMaterial",uniforms:ui(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(L.colorSpace)!==se,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||f!==L.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=L,f=L.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function u(E,S){E.getRGB(Ho,Ja(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,S,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),c=S,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,u(a,c)},render:v,addToRenderList:m,dispose:b}}function id(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,w,B,O,V){let Y=!1,H=d(O,B,w);r!==H&&(r=H,l(r.object)),Y=p(x,O,B,V),Y&&g(x,O,B,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(x,w,B,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,w,B){let O=B.wireframe===!0,V=n[x.id];V===void 0&&(V={},n[x.id]=V);let Y=V[w.id];Y===void 0&&(Y={},V[w.id]=Y);let H=Y[O];return H===void 0&&(H=f(c()),Y[O]=H),H}function f(x){let w=[],B=[],O=[];for(let V=0;V<e;V++)w[V]=0,B[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:B,attributeDivisors:O,object:x,attributes:{},index:null}}function p(x,w,B,O){let V=r.attributes,Y=w.attributes,H=0,j=B.getAttributes();for(let W in j)if(j[W].location>=0){let nt=V[W],_t=Y[W];if(_t===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(_t=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(_t=x.instanceColor)),nt===void 0||nt.attribute!==_t||_t&&nt.data!==_t.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(x,w,B,O){let V={},Y=w.attributes,H=0,j=B.getAttributes();for(let W in j)if(j[W].location>=0){let nt=Y[W];nt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor));let _t={};_t.attribute=nt,nt&&nt.data&&(_t.data=nt.data),V[W]=_t,H++}r.attributes=V,r.attributesNum=H,r.index=O}function v(){let x=r.newAttributes;for(let w=0,B=x.length;w<B;w++)x[w]=0}function m(x){u(x,0)}function u(x,w){let B=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;B[x]=1,O[x]===0&&(i.enableVertexAttribArray(x),O[x]=1),V[x]!==w&&(i.vertexAttribDivisor(x,w),V[x]=w)}function b(){let x=r.newAttributes,w=r.enabledAttributes;for(let B=0,O=w.length;B<O;B++)w[B]!==x[B]&&(i.disableVertexAttribArray(B),w[B]=0)}function E(x,w,B,O,V,Y,H){H===!0?i.vertexAttribIPointer(x,w,B,V,Y):i.vertexAttribPointer(x,w,B,O,V,Y)}function S(x,w,B,O){v();let V=O.attributes,Y=B.getAttributes(),H=w.defaultAttributeValues;for(let j in Y){let W=Y[j];if(W.location>=0){let K=V[j];if(K===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){let nt=K.normalized,_t=K.itemSize,Ct=t.get(K);if(Ct===void 0)continue;let Wt=Ct.buffer,Z=Ct.type,rt=Ct.bytesPerElement,Et=Z===i.INT||Z===i.UNSIGNED_INT||K.gpuType===ao;if(K.isInterleavedBufferAttribute){let ht=K.data,bt=ht.stride,Ot=K.offset;if(ht.isInstancedInterleavedBuffer){for(let Rt=0;Rt<W.locationSize;Rt++)u(W.location+Rt,ht.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)m(W.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Rt=0;Rt<W.locationSize;Rt++)E(W.location+Rt,_t/W.locationSize,Z,nt,bt*rt,(Ot+_t/W.locationSize*Rt)*rt,Et)}else{if(K.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)u(W.location+ht,K.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ht=0;ht<W.locationSize;ht++)m(W.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ht=0;ht<W.locationSize;ht++)E(W.location+ht,_t/W.locationSize,Z,nt,_t*rt,_t/W.locationSize*ht*rt,Et)}}else if(H!==void 0){let nt=H[j];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(W.location,nt);break;case 3:i.vertexAttrib3fv(W.location,nt);break;case 4:i.vertexAttrib4fv(W.location,nt);break;default:i.vertexAttrib1fv(W.location,nt)}}}}b()}function L(){P();for(let x in n){let w=n[x];for(let B in w){let O=w[B];for(let V in O)h(O[V].object),delete O[V];delete w[B]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;let w=n[x.id];for(let B in w){let O=w[B];for(let V in O)h(O[V].object),delete O[V];delete w[B]}delete n[x.id]}function R(x){for(let w in n){let B=n[w];if(B[x.id]===void 0)continue;let O=B[x.id];for(let V in O)h(O[V].object),delete O[V];delete B[x.id]}}function P(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function sd(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rd(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==en&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==un&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:L,maxSamples:A}}function od(i){let t=this,e=null,n=0,s=!1,r=!1,o=new dn,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,E=b*4,S=u.clippingState||null;c.value=S,S=h(g,f,E,p);for(let L=0;L!==E;++L)S[L]=e[L];u.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let u=p+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,S=p;E!==v;++E,S+=4)o.copy(d[E]).applyMatrix4(b,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ad(i){let t=new WeakMap;function e(o,a){return a===so?o.mapping=li:a===ro&&(o.mapping=hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===so||a===ro)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Lr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ts=4,Hl=[.125,.215,.35,.446,.526,.582],mi=20,ja=new ks,Gl=new Jt,tc=null,ec=0,nc=0,ic=!1,pi=(1+Math.sqrt(5))/2,ji=1/pi,Wl=[new D(-pi,ji,0),new D(pi,ji,0),new D(-ji,0,pi),new D(ji,0,pi),new D(0,pi,-ji),new D(0,pi,ji),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],cd=new D,ns=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=cd}=r;tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===li||t.mapping===hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Ji,format:en,colorSpace:ri,depthBuffer:!1},s=Xl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ld(r)),this._blurMaterial=hd(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,n,s,r){let c=new we(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Gl),d.toneMapping=Nn,d.autoClear=!1;let g=new tn({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1}),v=new ce(new gn,g),m=!1,u=t.background;u?u.isColor&&(g.color.copy(u),t.background=null,m=!0):(g.color.copy(Gl),m=!0);for(let b=0;b<6;b++){let E=b%3;E===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):E===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let S=this._cubeSize;Go(s,E*S,b>2?S:0,S,S),d.setRenderTarget(s),m&&d.render(v,c),d.render(t,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=u}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===li||t.mapping===hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ql());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Go(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ja)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wl[(s-r-1)%Wl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ce(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):mi;m>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);let u=[],b=0;for(let R=0;R<mi;++R){let P=R/v,M=Math.exp(-P*P/2);u.push(M),R===0?b+=M:R<m&&(b+=2*M)}for(let R=0;R<u.length;R++)u[R]=u[R]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;let S=this._sizeLods[s],L=3*S*(s>E-ts?s-E+ts:0),A=4*(this._cubeSize-S);Go(e,L,A,3*S,2*S),c.setRenderTarget(e),c.render(d,ja)}};function ld(i){let t=[],e=[],n=[],s=i,r=i-ts+1+Hl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ts?c=Hl[o-i+ts-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,u=1,b=new Float32Array(v*g*p),E=new Float32Array(m*g*p),S=new Float32Array(u*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,P=A>2?0:-1,M=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(M,v*g*A),E.set(f,m*g*A);let x=[A,A,A,A,A,A];S.set(x,u*g*A)}let L=new Ne;L.setAttribute("position",new ze(b,v)),L.setAttribute("uv",new ze(E,m)),L.setAttribute("faceIndex",new ze(S,u)),t.push(L),s>ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xl(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hd(i,t,e){let n=new Float32Array(mi),s=new D(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fc(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function ql(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Yl(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}function ud(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===so||c===ro,h=c===li||c===hi;if(l||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ns(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ns(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function dd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fd(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let E=0,S=b.length;E<S;E+=3){let L=b[E+0],A=b[E+1],R=b[E+2];f.push(L,A,A,R,R,L)}}else if(g!==void 0){let b=g.array;v=g.version;for(let E=0,S=b.length/3-1;E<S;E+=3){let L=E+0,A=E+1,R=E+2;f.push(L,A,A,R,R,L)}}else return;let m=new(Za(f)?ws:Es)(f,1);m.version=v;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function pd(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function d(f,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/o,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let u=0;for(let b=0;b<g;b++)u+=p[b]*v[b];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function md(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gd(i,t,e){let n=new WeakMap,s=new ie;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let S=a.attributes.position.count*E,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*L*4*d),R=new Ss(A,S,L,d);R.type=un,R.needsUpdate=!0;let P=E*4;for(let x=0;x<d;x++){let w=m[x],B=u[x],O=b[x],V=S*L*4*x;for(let Y=0;Y<w.count;Y++){let H=Y*P;p===!0&&(s.fromBufferAttribute(w,Y),A[V+H+0]=s.x,A[V+H+1]=s.y,A[V+H+2]=s.z,A[V+H+3]=0),g===!0&&(s.fromBufferAttribute(B,Y),A[V+H+4]=s.x,A[V+H+5]=s.y,A[V+H+6]=s.z,A[V+H+7]=0),v===!0&&(s.fromBufferAttribute(O,Y),A[V+H+8]=s.x,A[V+H+9]=s.y,A[V+H+10]=s.z,A[V+H+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new Vt(S,L)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _d(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var d0=new Ve,Zl=new Ds(1,1),f0=new Ss,p0=new Ir,m0=new Cs,Jl=[],$l=[],Kl=new Float32Array(16),Ql=new Float32Array(9),jl=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jl[s];if(r===void 0&&(r=new Float32Array(s),Jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qo(i,t){let e=$l[t];e===void 0&&(e=new Int32Array(t),$l[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function yd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Md(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Sd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;jl.set(n),i.uniformMatrix2fv(this.addr,!1,jl),Se(e,n)}}function bd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Ql.set(n),i.uniformMatrix3fv(this.addr,!1,Ql),Se(e,n)}}function Td(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Kl.set(n),i.uniformMatrix4fv(this.addr,!1,Kl),Se(e,n)}}function Ed(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Ad(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Cd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Rd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Id(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Pd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Ld(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Dd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zl.compareFunction=Xa,r=Zl):r=d0,e.setTexture2D(t||r,s)}function Ud(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||p0,s)}function Nd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||m0,s)}function Fd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||f0,s)}function Od(i){switch(i){case 5126:return xd;case 35664:return vd;case 35665:return yd;case 35666:return Md;case 35674:return Sd;case 35675:return bd;case 35676:return Td;case 5124:case 35670:return Ed;case 35667:case 35671:return wd;case 35668:case 35672:return Ad;case 35669:case 35673:return Cd;case 5125:return Rd;case 36294:return Id;case 36295:return Pd;case 36296:return Ld;case 35678:case 36198:case 36298:case 36306:case 35682:return Dd;case 35679:case 36299:case 36307:return Ud;case 35680:case 36300:case 36308:case 36293:return Nd;case 36289:case 36303:case 36311:case 36292:return Fd}}function Bd(i,t){i.uniform1fv(this.addr,t)}function zd(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function kd(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function Vd(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function Hd(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gd(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wd(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xd(i,t){i.uniform1iv(this.addr,t)}function qd(i,t){i.uniform2iv(this.addr,t)}function Yd(i,t){i.uniform3iv(this.addr,t)}function Zd(i,t){i.uniform4iv(this.addr,t)}function Jd(i,t){i.uniform1uiv(this.addr,t)}function $d(i,t){i.uniform2uiv(this.addr,t)}function Kd(i,t){i.uniform3uiv(this.addr,t)}function Qd(i,t){i.uniform4uiv(this.addr,t)}function jd(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||d0,r[o])}function tf(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||p0,r[o])}function ef(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||m0,r[o])}function nf(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||f0,r[o])}function sf(i){switch(i){case 5126:return Bd;case 35664:return zd;case 35665:return kd;case 35666:return Vd;case 35674:return Hd;case 35675:return Gd;case 35676:return Wd;case 5124:case 35670:return Xd;case 35667:case 35671:return qd;case 35668:case 35672:return Yd;case 35669:case 35673:return Zd;case 5125:return Jd;case 36294:return $d;case 36295:return Kd;case 36296:return Qd;case 35678:case 36198:case 36298:case 36306:case 35682:return jd;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return ef;case 36289:case 36303:case 36311:case 36292:return nf}}var rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Od(e.type)}},oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sf(e.type)}},ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function t0(i,t){i.seq.push(t),i.map[t.id]=t}function rf(i,t,e){let n=i.name,s=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),o=sc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){t0(e,l===void 0?new rc(a,i,t):new oc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ac(a),t0(e,d)),e=d}}}var es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);rf(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function e0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var of=37297,af=0;function cf(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var n0=new zt;function lf(i){Qt._getMatrix(n0,Qt.workingColorSpace,i);let t=`mat3( ${n0.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case vs:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function i0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cf(i.getShaderSource(t),o)}else return s}function hf(i,t){let e=lf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uf(i,t){let e;switch(t){case xl:e="Linear";break;case vl:e="Reinhard";break;case yl:e="Cineon";break;case io:e="ACESFilmic";break;case Sl:e="AgX";break;case bl:e="Neutral";break;case Ml:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wo=new D;function df(){Qt.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ff(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function pf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Js(i){return i!==""}function s0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function r0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gf=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(i){return i.replace(gf,xf)}var _f=new Map;function xf(i,t){let e=Gt[t];if(e===void 0){let n=_f.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return cc(e)}var vf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(i){return i.replace(vf,yf)}function yf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function a0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Mf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function Sf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case li:case hi:t="ENVMAP_TYPE_CUBE";break;case Hs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bf(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hi:t="ENVMAP_MODE_REFRACTION";break}return t}function Tf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Na:t="ENVMAP_BLENDING_MULTIPLY";break;case gl:t="ENVMAP_BLENDING_MIX";break;case _l:t="ENVMAP_BLENDING_ADD";break}return t}function Ef(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function wf(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Mf(e),l=Sf(e),h=bf(e),d=Tf(e),f=Ef(e),p=ff(e),g=pf(r),v=s.createProgram(),m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),u.length>0&&(u+=`
`)):(m=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),u=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?uf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,hf("linearToOutputTexel",e.outputColorSpace),df(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),o=cc(o),o=s0(o,e),o=r0(o,e),a=cc(a),a=s0(a,e),a=r0(a,e),o=o0(o),a=o0(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=b+m+o,S=b+u+a,L=e0(s,s.VERTEX_SHADER,E),A=e0(s,s.FRAGMENT_SHADER,S);s.attachShader(v,L),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(w){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(L).trim(),V=s.getShaderInfoLog(A).trim(),Y=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,A);else{let j=i0(s,L,"vertex"),W=i0(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+j+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||V==="")&&(H=!1);H&&(w.diagnostics={runnable:Y,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:u}})}s.deleteShader(L),s.deleteShader(A),P=new es(s,v),M=mf(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,of)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=af++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}var Af=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hc(t),e.set(t,n)),n}},hc=class{constructor(t){this.id=Af++,this.code=t,this.usedTimes=0}};function Cf(i,t,e,n,s,r,o){let a=new Ts,c=new lc,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,w,B,O){let V=B.fog,Y=O.geometry,H=M.isMeshStandardMaterial?B.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),W=j&&j.mapping===Hs?j.image.height:null,K=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let nt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_t=nt!==void 0?nt.length:0,Ct=0;Y.morphAttributes.position!==void 0&&(Ct=1),Y.morphAttributes.normal!==void 0&&(Ct=2),Y.morphAttributes.color!==void 0&&(Ct=3);let Wt,Z,rt,Et;if(K){let te=vn[K];Wt=te.vertexShader,Z=te.fragmentShader}else Wt=M.vertexShader,Z=M.fragmentShader,c.update(M),rt=c.getVertexShaderID(M),Et=c.getFragmentShaderID(M);let ht=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Ot=O.isInstancedMesh===!0,Rt=O.isBatchedMesh===!0,$t=!!M.map,jt=!!M.matcap,qt=!!j,C=!!M.aoMap,le=!!M.lightMap,kt=!!M.bumpMap,Kt=!!M.normalMap,yt=!!M.displacementMap,Bt=!!M.emissiveMap,At=!!M.metalnessMap,Nt=!!M.roughnessMap,he=M.anisotropy>0,T=M.clearcoat>0,_=M.dispersion>0,z=M.iridescence>0,U=M.sheen>0,q=M.transmission>0,k=he&&!!M.anisotropyMap,st=T&&!!M.clearcoatMap,et=T&&!!M.clearcoatNormalMap,lt=T&&!!M.clearcoatRoughnessMap,ft=z&&!!M.iridescenceMap,J=z&&!!M.iridescenceThicknessMap,ot=U&&!!M.sheenColorMap,vt=U&&!!M.sheenRoughnessMap,St=!!M.specularMap,at=!!M.specularColorMap,Lt=!!M.specularIntensityMap,I=q&&!!M.transmissionMap,ut=q&&!!M.thicknessMap,Q=!!M.gradientMap,gt=!!M.alphaMap,tt=M.alphaTest>0,$=!!M.alphaHash,pt=!!M.extensions,Dt=Nn;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let ne={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:Wt,fragmentShader:Z,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Rt,batchingColor:Rt&&O._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&O.instanceColor!==null,instancingMorph:Ot&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ri,alphaToCoverage:!!M.alphaToCoverage,map:$t,matcap:jt,envMap:qt,envMapMode:qt&&j.mapping,envMapCubeUVHeight:W,aoMap:C,lightMap:le,bumpMap:kt,normalMap:Kt,displacementMap:f&&yt,emissiveMap:Bt,normalMapObjectSpace:Kt&&M.normalMapType===Al,normalMapTangentSpace:Kt&&M.normalMapType===Wa,metalnessMap:At,roughnessMap:Nt,anisotropy:he,anisotropyMap:k,clearcoat:T,clearcoatMap:st,clearcoatNormalMap:et,clearcoatRoughnessMap:lt,dispersion:_,iridescence:z,iridescenceMap:ft,iridescenceThicknessMap:J,sheen:U,sheenColorMap:ot,sheenRoughnessMap:vt,specularMap:St,specularColorMap:at,specularIntensityMap:Lt,transmission:q,transmissionMap:I,thicknessMap:ut,gradientMap:Q,opaque:M.transparent===!1&&M.blending===ii&&M.alphaToCoverage===!1,alphaMap:gt,alphaTest:tt,alphaHash:$,combine:M.combine,mapUv:$t&&v(M.map.channel),aoMapUv:C&&v(M.aoMap.channel),lightMapUv:le&&v(M.lightMap.channel),bumpMapUv:kt&&v(M.bumpMap.channel),normalMapUv:Kt&&v(M.normalMap.channel),displacementMapUv:yt&&v(M.displacementMap.channel),emissiveMapUv:Bt&&v(M.emissiveMap.channel),metalnessMapUv:At&&v(M.metalnessMap.channel),roughnessMapUv:Nt&&v(M.roughnessMap.channel),anisotropyMapUv:k&&v(M.anisotropyMap.channel),clearcoatMapUv:st&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:J&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(M.sheenRoughnessMap.channel),specularMapUv:St&&v(M.specularMap.channel),specularColorMapUv:at&&v(M.specularColorMap.channel),specularIntensityMapUv:Lt&&v(M.specularIntensityMap.channel),transmissionMapUv:I&&v(M.transmissionMap.channel),thicknessMapUv:ut&&v(M.thicknessMap.channel),alphaMapUv:gt&&v(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Kt||he),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&($t||gt),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:bt,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ct,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:$t&&M.map.isVideoTexture===!0&&Qt.getTransfer(M.map.colorSpace)===se,decodeVideoTextureEmissive:Bt&&M.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(M.emissiveMap.colorSpace)===se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xn,flipSided:M.side===Ae,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:pt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&M.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function u(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)x.push(w),x.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(b(x,M),E(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function b(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function E(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function S(M){let x=g[M.type],w;if(x){let B=vn[x];w=kl.clone(B.uniforms)}else w=M.uniforms;return w}function L(M,x){let w;for(let B=0,O=h.length;B<O;B++){let V=h[B];if(V.cacheKey===x){w=V,++w.usedTimes;break}}return w===void 0&&(w=new wf(i,x,M,r),h.push(w)),w}function A(M){if(--M.usedTimes===0){let x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:S,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function Rf(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function If(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function c0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function l0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,p,g,v,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=m),t++,u}function a(d,f,p,g,v,m){let u=o(d,f,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(d,f,p,g,v,m){let u=o(d,f,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||If),n.length>1&&n.sort(f||c0),s.length>1&&s.sort(f||c0)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Pf(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new l0,i.set(n,[o])):s>=r.length?(o=new l0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Jt};break;case"SpotLight":e={position:new D,direction:new D,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Df(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Uf=0;function Nf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ff(i){let t=new Lf,e=Df(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new ae,o=new ae;function a(l){let h=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,b=0,E=0,S=0,L=0,A=0,R=0;l.sort(Nf);for(let M=0,x=l.length;M<x;M++){let w=l[M],B=w.color,O=w.intensity,V=w.distance,Y=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=B.r*O,d+=B.g*O,f+=B.b*O;else if(w.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(w.sh.coefficients[H],O);R++}else if(w.isDirectionalLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let j=w.shadow,W=e.get(w);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=w.shadow.matrix,b++}n.directional[p]=H,p++}else if(w.isSpotLight){let H=t.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(B).multiplyScalar(O),H.distance=V,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,n.spot[v]=H;let j=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,j.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[v]=j.matrix,w.castShadow){let W=e.get(w);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=Y,S++}v++}else if(w.isRectAreaLight){let H=t.get(w);H.color.copy(B).multiplyScalar(O),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=H,m++}else if(w.isPointLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){let j=w.shadow,W=e.get(w);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=w.shadow.matrix,E++}n.point[g]=H,g++}else if(w.isHemisphereLight){let H=t.get(w);H.skyColor.copy(w.color).multiplyScalar(O),H.groundColor.copy(w.groundColor).multiplyScalar(O),n.hemi[u]=H,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==b||P.numPointShadows!==E||P.numSpotShadows!==S||P.numSpotMaps!==L||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=b,P.numPointShadows=E,P.numSpotShadows=S,P.numSpotMaps=L,P.numLightProbes=R,n.version=Uf++)}function c(l,h){let d=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,b=l.length;u<b;u++){let E=l[u];if(E.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(E.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function h0(i){let t=new Ff(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Of(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new h0(i),t.set(s,[a])):r>=o.length?(a=new h0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zf=`uniform sampler2D shadow_pass;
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
}`;function kf(i,t,e){let n=new Wi,s=new Vt,r=new Vt,o=new ie,a=new Fr({depthPacking:wl}),c=new Or,l={},h=e.maxTextureSize,d={[In]:Ae,[Ae]:In,[xn]:xn},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Bf,fragmentShader:zf}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let u=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Un),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=u!==_n&&this.type===_n,V=u===_n&&this.type!==_n;for(let Y=0,H=A.length;Y<H;Y++){let j=A[Y],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let K=W.getFrameExtents();if(s.multiply(K),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,W.mapSize.y=r.y)),W.map===null||O===!0||V===!0){let _t=this.type!==_n?{minFilter:ke,magFilter:ke}:{};W.map!==null&&W.map.dispose(),W.map=new pn(s.x,s.y,_t),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let nt=W.getViewportCount();for(let _t=0;_t<nt;_t++){let Ct=W.getViewport(_t);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),B.viewport(o),W.updateMatrices(j,_t),n=W.getFrustum(),S(R,P,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===_n&&b(W,P),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,w)};function b(A,R){let P=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,p,v,null)}function E(A,R,P,M){let x=null,w=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)x=w;else if(x=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let B=x.uuid,O=R.uuid,V=l[B];V===void 0&&(V={},l[B]=V);let Y=V[O];Y===void 0&&(Y=x.clone(),V[O]=Y,R.addEventListener("dispose",L)),x=Y}if(x.visible=R.visible,x.wireframe=R.wireframe,M===_n?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:d[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let B=i.properties.get(x);B.light=P}return x}function S(A,R,P,M,x){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===_n)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let O=t.update(A),V=A.material;if(Array.isArray(V)){let Y=O.groups;for(let H=0,j=Y.length;H<j;H++){let W=Y[H],K=V[W.materialIndex];if(K&&K.visible){let nt=E(A,K,M,x);A.onBeforeShadow(i,A,R,P,O,nt,W),i.renderBufferDirect(P,null,O,nt,A,W),A.onAfterShadow(i,A,R,P,O,nt,W)}}}else if(V.visible){let Y=E(A,V,M,x);A.onBeforeShadow(i,A,R,P,O,Y,null),i.renderBufferDirect(P,null,O,Y,A,null),A.onAfterShadow(i,A,R,P,O,Y,null)}}let B=A.children;for(let O=0,V=B.length;O<V;O++)S(B[O],R,P,M,x)}function L(A){A.target.removeEventListener("dispose",L);for(let P in l){let M=l[P],x=A.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var Vf={[$r]:Kr,[Qr]:eo,[jr]:no,[si]:to,[Kr]:$r,[eo]:Qr,[no]:jr,[to]:si};function Hf(i,t){function e(){let I=!1,ut=new ie,Q=null,gt=new ie(0,0,0,0);return{setMask:function(tt){Q!==tt&&!I&&(i.colorMask(tt,tt,tt,tt),Q=tt)},setLocked:function(tt){I=tt},setClear:function(tt,$,pt,Dt,ne){ne===!0&&(tt*=Dt,$*=Dt,pt*=Dt),ut.set(tt,$,pt,Dt),gt.equals(ut)===!1&&(i.clearColor(tt,$,pt,Dt),gt.copy(ut))},reset:function(){I=!1,Q=null,gt.set(-1,0,0,0)}}}function n(){let I=!1,ut=!1,Q=null,gt=null,tt=null;return{setReversed:function($){if(ut!==$){let pt=t.get("EXT_clip_control");$?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),ut=$;let Dt=tt;tt=null,this.setClear(Dt)}},getReversed:function(){return ut},setTest:function($){$?ht(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function($){Q!==$&&!I&&(i.depthMask($),Q=$)},setFunc:function($){if(ut&&($=Vf[$]),gt!==$){switch($){case $r:i.depthFunc(i.NEVER);break;case Kr:i.depthFunc(i.ALWAYS);break;case Qr:i.depthFunc(i.LESS);break;case si:i.depthFunc(i.LEQUAL);break;case jr:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=$}},setLocked:function($){I=$},setClear:function($){tt!==$&&(ut&&($=1-$),i.clearDepth($),tt=$)},reset:function(){I=!1,Q=null,gt=null,tt=null,ut=!1}}}function s(){let I=!1,ut=null,Q=null,gt=null,tt=null,$=null,pt=null,Dt=null,ne=null;return{setTest:function(te){I||(te?ht(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(te){ut!==te&&!I&&(i.stencilMask(te),ut=te)},setFunc:function(te,Le,$e){(Q!==te||gt!==Le||tt!==$e)&&(i.stencilFunc(te,Le,$e),Q=te,gt=Le,tt=$e)},setOp:function(te,Le,$e){($!==te||pt!==Le||Dt!==$e)&&(i.stencilOp(te,Le,$e),$=te,pt=Le,Dt=$e)},setLocked:function(te){I=te},setClear:function(te){ne!==te&&(i.clearStencil(te),ne=te)},reset:function(){I=!1,ut=null,Q=null,gt=null,tt=null,$=null,pt=null,Dt=null,ne=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,b=null,E=null,S=null,L=null,A=null,R=new Jt(0,0,0),P=0,M=!1,x=null,w=null,B=null,O=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=j>=2);let K=null,nt={},_t=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Wt=new ie().fromArray(_t),Z=new ie().fromArray(Ct);function rt(I,ut,Q,gt){let tt=new Uint8Array(4),$=i.createTexture();i.bindTexture(I,$),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<Q;pt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(ut+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return $}let Et={};Et[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(si),kt(!1),Kt(Ia),ht(i.CULL_FACE),C(Un);function ht(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function bt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ot(I,ut){return d[I]!==ut?(i.bindFramebuffer(I,ut),d[I]=ut,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ut),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Rt(I,ut){let Q=p,gt=!1;if(I){Q=f.get(ut),Q===void 0&&(Q=[],f.set(ut,Q));let tt=I.textures;if(Q.length!==tt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let $=0,pt=tt.length;$<pt;$++)Q[$]=i.COLOR_ATTACHMENT0+$;Q.length=tt.length,gt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,gt=!0);gt&&i.drawBuffers(Q)}function $t(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let jt={[Xn]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[tl]:i.FUNC_REVERSE_SUBTRACT};jt[el]=i.MIN,jt[nl]=i.MAX;let qt={[il]:i.ZERO,[sl]:i.ONE,[rl]:i.SRC_COLOR,[br]:i.SRC_ALPHA,[ul]:i.SRC_ALPHA_SATURATE,[ll]:i.DST_COLOR,[al]:i.DST_ALPHA,[ol]:i.ONE_MINUS_SRC_COLOR,[Tr]:i.ONE_MINUS_SRC_ALPHA,[hl]:i.ONE_MINUS_DST_COLOR,[cl]:i.ONE_MINUS_DST_ALPHA,[dl]:i.CONSTANT_COLOR,[fl]:i.ONE_MINUS_CONSTANT_COLOR,[pl]:i.CONSTANT_ALPHA,[ml]:i.ONE_MINUS_CONSTANT_ALPHA};function C(I,ut,Q,gt,tt,$,pt,Dt,ne,te){if(I===Un){v===!0&&(bt(i.BLEND),v=!1);return}if(v===!1&&(ht(i.BLEND),v=!0),I!==Qc){if(I!==m||te!==M){if((u!==Xn||S!==Xn)&&(i.blendEquation(i.FUNC_ADD),u=Xn,S=Xn),te)switch(I){case ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.ONE,i.ONE);break;case Da:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ua:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Da:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ua:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,E=null,L=null,A=null,R.set(0,0,0),P=0,m=I,M=te}return}tt=tt||ut,$=$||Q,pt=pt||gt,(ut!==u||tt!==S)&&(i.blendEquationSeparate(jt[ut],jt[tt]),u=ut,S=tt),(Q!==b||gt!==E||$!==L||pt!==A)&&(i.blendFuncSeparate(qt[Q],qt[gt],qt[$],qt[pt]),b=Q,E=gt,L=$,A=pt),(Dt.equals(R)===!1||ne!==P)&&(i.blendColor(Dt.r,Dt.g,Dt.b,ne),R.copy(Dt),P=ne),m=I,M=!1}function le(I,ut){I.side===xn?bt(i.CULL_FACE):ht(i.CULL_FACE);let Q=I.side===Ae;ut&&(Q=!Q),kt(Q),I.blending===ii&&I.transparent===!1?C(Un):C(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let gt=I.stencilWrite;a.setTest(gt),gt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Bt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(I){x!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),x=I)}function Kt(I){I!==Jc?(ht(i.CULL_FACE),I!==w&&(I===Ia?i.cullFace(i.BACK):I===$c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),w=I}function yt(I){I!==B&&(H&&i.lineWidth(I),B=I)}function Bt(I,ut,Q){I?(ht(i.POLYGON_OFFSET_FILL),(O!==ut||V!==Q)&&(i.polygonOffset(ut,Q),O=ut,V=Q)):bt(i.POLYGON_OFFSET_FILL)}function At(I){I?ht(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Nt(I){I===void 0&&(I=i.TEXTURE0+Y-1),K!==I&&(i.activeTexture(I),K=I)}function he(I,ut,Q){Q===void 0&&(K===null?Q=i.TEXTURE0+Y-1:Q=K);let gt=nt[Q];gt===void 0&&(gt={type:void 0,texture:void 0},nt[Q]=gt),(gt.type!==I||gt.texture!==ut)&&(K!==Q&&(i.activeTexture(Q),K=Q),i.bindTexture(I,ut||Et[I]),gt.type=I,gt.texture=ut)}function T(){let I=nt[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function U(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(I){Wt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Wt.copy(I))}function vt(I){Z.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function St(I,ut){let Q=l.get(ut);Q===void 0&&(Q=new WeakMap,l.set(ut,Q));let gt=Q.get(I);gt===void 0&&(gt=i.getUniformBlockIndex(ut,I.name),Q.set(I,gt))}function at(I,ut){let gt=l.get(ut).get(I);c.get(ut)!==gt&&(i.uniformBlockBinding(ut,gt,I.__bindingPointIndex),c.set(ut,gt))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,nt={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,b=null,E=null,S=null,L=null,A=null,R=new Jt(0,0,0),P=0,M=!1,x=null,w=null,B=null,O=null,V=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:bt,bindFramebuffer:Ot,drawBuffers:Rt,useProgram:$t,setBlending:C,setMaterial:le,setFlipSided:kt,setCullFace:Kt,setLineWidth:yt,setPolygonOffset:Bt,setScissorTest:At,activeTexture:Nt,bindTexture:he,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:ft,texImage3D:J,updateUBOMapping:St,uniformBlockBinding:at,texStorage2D:et,texStorage3D:lt,texSubImage2D:U,texSubImage3D:q,compressedTexSubImage2D:k,compressedTexSubImage3D:st,scissor:ot,viewport:vt,reset:Lt}}function Gf(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return p?new OffscreenCanvas(T,_):Ms("canvas")}function v(T,_,z){let U=1,q=he(T);if((q.width>z||q.height>z)&&(U=z/Math.max(q.width,q.height)),U<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let k=Math.floor(U*q.width),st=Math.floor(U*q.height);d===void 0&&(d=g(k,st));let et=_?g(k,st):d;return et.width=k,et.height=st,et.getContext("2d").drawImage(T,0,0,k,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+k+"x"+st+")."),et}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),T;return T}function m(T){return T.generateMipmaps}function u(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,_,z,U,q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let k=_;if(_===i.RED&&(z===i.FLOAT&&(k=i.R32F),z===i.HALF_FLOAT&&(k=i.R16F),z===i.UNSIGNED_BYTE&&(k=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(k=i.R8UI),z===i.UNSIGNED_SHORT&&(k=i.R16UI),z===i.UNSIGNED_INT&&(k=i.R32UI),z===i.BYTE&&(k=i.R8I),z===i.SHORT&&(k=i.R16I),z===i.INT&&(k=i.R32I)),_===i.RG&&(z===i.FLOAT&&(k=i.RG32F),z===i.HALF_FLOAT&&(k=i.RG16F),z===i.UNSIGNED_BYTE&&(k=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(k=i.RG8UI),z===i.UNSIGNED_SHORT&&(k=i.RG16UI),z===i.UNSIGNED_INT&&(k=i.RG32UI),z===i.BYTE&&(k=i.RG8I),z===i.SHORT&&(k=i.RG16I),z===i.INT&&(k=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(k=i.RGB8UI),z===i.UNSIGNED_SHORT&&(k=i.RGB16UI),z===i.UNSIGNED_INT&&(k=i.RGB32UI),z===i.BYTE&&(k=i.RGB8I),z===i.SHORT&&(k=i.RGB16I),z===i.INT&&(k=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),z===i.UNSIGNED_INT&&(k=i.RGBA32UI),z===i.BYTE&&(k=i.RGBA8I),z===i.SHORT&&(k=i.RGBA16I),z===i.INT&&(k=i.RGBA32I)),_===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),_===i.RGBA){let st=q?vs:Qt.getTransfer(U);z===i.FLOAT&&(k=i.RGBA32F),z===i.HALF_FLOAT&&(k=i.RGBA16F),z===i.UNSIGNED_BYTE&&(k=st===se?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function S(T,_){let z;return T?_===null||_===$n||_===$i?z=i.DEPTH24_STENCIL8:_===un?z=i.DEPTH32F_STENCIL8:_===Zi&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===$n||_===$i?z=i.DEPTH_COMPONENT24:_===un?z=i.DEPTH_COMPONENT32F:_===Zi&&(z=i.DEPTH_COMPONENT16),z}function L(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ke&&T.minFilter!==cn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function A(T){let _=T.target;_.removeEventListener("dispose",A),P(_),_.isVideoTexture&&h.delete(_)}function R(T){let _=T.target;_.removeEventListener("dispose",R),x(_)}function P(T){let _=n.get(T);if(_.__webglInit===void 0)return;let z=T.source,U=f.get(z);if(U){let q=U[_.__cacheKey];q.usedTimes--,q.usedTimes===0&&M(T),Object.keys(U).length===0&&f.delete(z)}n.remove(T)}function M(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let z=T.source,U=f.get(z);delete U[_.__cacheKey],o.memory.textures--}function x(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(_.__webglFramebuffer[U]))for(let q=0;q<_.__webglFramebuffer[U].length;q++)i.deleteFramebuffer(_.__webglFramebuffer[U][q]);else i.deleteFramebuffer(_.__webglFramebuffer[U]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[U])}else{if(Array.isArray(_.__webglFramebuffer))for(let U=0;U<_.__webglFramebuffer.length;U++)i.deleteFramebuffer(_.__webglFramebuffer[U]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let U=0;U<_.__webglColorRenderbuffer.length;U++)_.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[U]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=T.textures;for(let U=0,q=z.length;U<q;U++){let k=n.get(z[U]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(z[U])}n.remove(T)}let w=0;function B(){w=0}function O(){let T=w;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),w+=1,T}function V(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Y(T,_){let z=n.get(T);if(T.isVideoTexture&&At(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let U=T.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Et(z,T,_);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function H(T,_){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Et(z,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function j(T,_){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Et(z,T,_);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function W(T,_){let z=n.get(T);if(T.version>0&&z.__version!==T.version){ht(z,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let K={[Er]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},nt={[ke]:i.NEAREST,[Tl]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},_t={[Cl]:i.NEVER,[Ul]:i.ALWAYS,[Rl]:i.LESS,[Xa]:i.LEQUAL,[Il]:i.EQUAL,[Dl]:i.GEQUAL,[Pl]:i.GREATER,[Ll]:i.NOTEQUAL};function Ct(T,_){if(_.type===un&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===cn||_.magFilter===oo||_.magFilter===Gs||_.magFilter===Jn||_.minFilter===cn||_.minFilter===oo||_.minFilter===Gs||_.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,K[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,K[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,K[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,nt[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,nt[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,_t[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ke||_.minFilter!==Gs&&_.minFilter!==Jn||_.type===un&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Wt(T,_){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",A));let U=_.source,q=f.get(U);q===void 0&&(q={},f.set(U,q));let k=V(_);if(k!==T.__cacheKey){q[k]===void 0&&(q[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),q[k].usedTimes++;let st=q[T.__cacheKey];st!==void 0&&(q[T.__cacheKey].usedTimes--,st.usedTimes===0&&M(_)),T.__cacheKey=k,T.__webglTexture=q[k].texture}return z}function Z(T,_,z){return Math.floor(Math.floor(T/z)/_)}function rt(T,_,z,U){let k=T.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,U,_.data);else{k.sort((J,ot)=>J.start-ot.start);let st=0;for(let J=1;J<k.length;J++){let ot=k[st],vt=k[J],St=ot.start+ot.count,at=Z(vt.start,_.width,4),Lt=Z(ot.start,_.width,4);vt.start<=St+1&&at===Lt&&Z(vt.start+vt.count-1,_.width,4)===at?ot.count=Math.max(ot.count,vt.start+vt.count-ot.start):(++st,k[st]=vt)}k.length=st+1;let et=i.getParameter(i.UNPACK_ROW_LENGTH),lt=i.getParameter(i.UNPACK_SKIP_PIXELS),ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let J=0,ot=k.length;J<ot;J++){let vt=k[J],St=Math.floor(vt.start/4),at=Math.ceil(vt.count/4),Lt=St%_.width,I=Math.floor(St/_.width),ut=at,Q=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,Lt,I,ut,Q,z,U,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function Et(T,_,z){let U=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(U=i.TEXTURE_3D);let q=Wt(T,_),k=_.source;e.bindTexture(U,T.__webglTexture,i.TEXTURE0+z);let st=n.get(k);if(k.version!==st.__version||q===!0){e.activeTexture(i.TEXTURE0+z);let et=Qt.getPrimaries(Qt.workingColorSpace),lt=_.colorSpace===Fn?null:Qt.getPrimaries(_.colorSpace),ft=_.colorSpace===Fn||et===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let J=v(_.image,!1,s.maxTextureSize);J=Nt(_,J);let ot=r.convert(_.format,_.colorSpace),vt=r.convert(_.type),St=E(_.internalFormat,ot,vt,_.colorSpace,_.isVideoTexture);Ct(U,_);let at,Lt=_.mipmaps,I=_.isVideoTexture!==!0,ut=st.__version===void 0||q===!0,Q=k.dataReady,gt=L(_,J);if(_.isDepthTexture)St=S(_.format===Ki,_.type),ut&&(I?e.texStorage2D(i.TEXTURE_2D,1,St,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,St,J.width,J.height,0,ot,vt,null));else if(_.isDataTexture)if(Lt.length>0){I&&ut&&e.texStorage2D(i.TEXTURE_2D,gt,St,Lt[0].width,Lt[0].height);for(let tt=0,$=Lt.length;tt<$;tt++)at=Lt[tt],I?Q&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,at.width,at.height,ot,vt,at.data):e.texImage2D(i.TEXTURE_2D,tt,St,at.width,at.height,0,ot,vt,at.data);_.generateMipmaps=!1}else I?(ut&&e.texStorage2D(i.TEXTURE_2D,gt,St,J.width,J.height),Q&&rt(_,J,ot,vt)):e.texImage2D(i.TEXTURE_2D,0,St,J.width,J.height,0,ot,vt,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){I&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,St,Lt[0].width,Lt[0].height,J.depth);for(let tt=0,$=Lt.length;tt<$;tt++)if(at=Lt[tt],_.format!==en)if(ot!==null)if(I){if(Q)if(_.layerUpdates.size>0){let pt=Qa(at.width,at.height,_.format,_.type);for(let Dt of _.layerUpdates){let ne=at.data.subarray(Dt*pt/at.data.BYTES_PER_ELEMENT,(Dt+1)*pt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Dt,at.width,at.height,1,ot,ne)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,at.width,at.height,J.depth,ot,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,St,at.width,at.height,J.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?Q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,at.width,at.height,J.depth,ot,vt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,St,at.width,at.height,J.depth,0,ot,vt,at.data)}else{I&&ut&&e.texStorage2D(i.TEXTURE_2D,gt,St,Lt[0].width,Lt[0].height);for(let tt=0,$=Lt.length;tt<$;tt++)at=Lt[tt],_.format!==en?ot!==null?I?Q&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,at.width,at.height,ot,at.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,St,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?Q&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,at.width,at.height,ot,vt,at.data):e.texImage2D(i.TEXTURE_2D,tt,St,at.width,at.height,0,ot,vt,at.data)}else if(_.isDataArrayTexture)if(I){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,St,J.width,J.height,J.depth),Q)if(_.layerUpdates.size>0){let tt=Qa(J.width,J.height,_.format,_.type);for(let $ of _.layerUpdates){let pt=J.data.subarray($*tt/J.data.BYTES_PER_ELEMENT,($+1)*tt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,J.width,J.height,1,ot,vt,pt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,vt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,J.width,J.height,J.depth,0,ot,vt,J.data);else if(_.isData3DTexture)I?(ut&&e.texStorage3D(i.TEXTURE_3D,gt,St,J.width,J.height,J.depth),Q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,vt,J.data)):e.texImage3D(i.TEXTURE_3D,0,St,J.width,J.height,J.depth,0,ot,vt,J.data);else if(_.isFramebufferTexture){if(ut)if(I)e.texStorage2D(i.TEXTURE_2D,gt,St,J.width,J.height);else{let tt=J.width,$=J.height;for(let pt=0;pt<gt;pt++)e.texImage2D(i.TEXTURE_2D,pt,St,tt,$,0,ot,vt,null),tt>>=1,$>>=1}}else if(Lt.length>0){if(I&&ut){let tt=he(Lt[0]);e.texStorage2D(i.TEXTURE_2D,gt,St,tt.width,tt.height)}for(let tt=0,$=Lt.length;tt<$;tt++)at=Lt[tt],I?Q&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ot,vt,at):e.texImage2D(i.TEXTURE_2D,tt,St,ot,vt,at);_.generateMipmaps=!1}else if(I){if(ut){let tt=he(J);e.texStorage2D(i.TEXTURE_2D,gt,St,tt.width,tt.height)}Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,vt,J)}else e.texImage2D(i.TEXTURE_2D,0,St,ot,vt,J);m(_)&&u(U),st.__version=k.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ht(T,_,z){if(_.image.length!==6)return;let U=Wt(T,_),q=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let k=n.get(q);if(q.version!==k.__version||U===!0){e.activeTexture(i.TEXTURE0+z);let st=Qt.getPrimaries(Qt.workingColorSpace),et=_.colorSpace===Fn?null:Qt.getPrimaries(_.colorSpace),lt=_.colorSpace===Fn||st===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ft=_.isCompressedTexture||_.image[0].isCompressedTexture,J=_.image[0]&&_.image[0].isDataTexture,ot=[];for(let $=0;$<6;$++)!ft&&!J?ot[$]=v(_.image[$],!0,s.maxCubemapSize):ot[$]=J?_.image[$].image:_.image[$],ot[$]=Nt(_,ot[$]);let vt=ot[0],St=r.convert(_.format,_.colorSpace),at=r.convert(_.type),Lt=E(_.internalFormat,St,at,_.colorSpace),I=_.isVideoTexture!==!0,ut=k.__version===void 0||U===!0,Q=q.dataReady,gt=L(_,vt);Ct(i.TEXTURE_CUBE_MAP,_);let tt;if(ft){I&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Lt,vt.width,vt.height);for(let $=0;$<6;$++){tt=ot[$].mipmaps;for(let pt=0;pt<tt.length;pt++){let Dt=tt[pt];_.format!==en?St!==null?I?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt,0,0,Dt.width,Dt.height,St,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt,Lt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt,0,0,Dt.width,Dt.height,St,at,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt,Lt,Dt.width,Dt.height,0,St,at,Dt.data)}}}else{if(tt=_.mipmaps,I&&ut){tt.length>0&&gt++;let $=he(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Lt,$.width,$.height)}for(let $=0;$<6;$++)if(J){I?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ot[$].width,ot[$].height,St,at,ot[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Lt,ot[$].width,ot[$].height,0,St,at,ot[$].data);for(let pt=0;pt<tt.length;pt++){let ne=tt[pt].image[$].image;I?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt+1,0,0,ne.width,ne.height,St,at,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt+1,Lt,ne.width,ne.height,0,St,at,ne.data)}}else{I?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,St,at,ot[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Lt,St,at,ot[$]);for(let pt=0;pt<tt.length;pt++){let Dt=tt[pt];I?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt+1,0,0,St,at,Dt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt+1,Lt,St,at,Dt.image[$])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),k.__version=q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function bt(T,_,z,U,q,k){let st=r.convert(z.format,z.colorSpace),et=r.convert(z.type),lt=E(z.internalFormat,st,et,z.colorSpace),ft=n.get(_),J=n.get(z);if(J.__renderTarget=_,!ft.__hasExternalTextures){let ot=Math.max(1,_.width>>k),vt=Math.max(1,_.height>>k);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?e.texImage3D(q,k,lt,ot,vt,_.depth,0,st,et,null):e.texImage2D(q,k,lt,ot,vt,0,st,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Bt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,q,J.__webglTexture,0,yt(_)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,q,J.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(T,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let U=_.depthTexture,q=U&&U.isDepthTexture?U.type:null,k=S(_.stencilBuffer,q),st=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=yt(_);Bt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,k,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,k,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,k,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,T)}else{let U=_.textures;for(let q=0;q<U.length;q++){let k=U[q],st=r.convert(k.format,k.colorSpace),et=r.convert(k.type),lt=E(k.internalFormat,st,et,k.colorSpace),ft=yt(_);z&&Bt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,lt,_.width,_.height):Bt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,lt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,lt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(_.depthTexture);U.__renderTarget=_,(!U.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let q=U.__webglTexture,k=yt(_);if(_.depthTexture.format===ki)Bt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(_.depthTexture.format===Ki)Bt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function $t(T){let _=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let U=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),U){let q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,U.removeEventListener("dispose",q)};U.addEventListener("dispose",q),_.__depthDisposeCallback=q}_.__boundDepthTexture=U}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let U=T.texture.mipmaps;U&&U.length>0?Rt(_.__webglFramebuffer[0],T):Rt(_.__webglFramebuffer,T)}else if(z){_.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[U]),_.__webglDepthbuffer[U]===void 0)_.__webglDepthbuffer[U]=i.createRenderbuffer(),Ot(_.__webglDepthbuffer[U],T,!1);else{let q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,k)}}else{let U=T.texture.mipmaps;if(U&&U.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ot(_.__webglDepthbuffer,T,!1);else{let q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,k)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(T,_,z){let U=n.get(T);_!==void 0&&bt(U.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&$t(T)}function qt(T){let _=T.texture,z=n.get(T),U=n.get(_);T.addEventListener("dispose",R);let q=T.textures,k=T.isWebGLCubeRenderTarget===!0,st=q.length>1;if(st||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=_.version,o.memory.textures++),k){z.__webglFramebuffer=[];for(let et=0;et<6;et++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[et]=[];for(let lt=0;lt<_.mipmaps.length;lt++)z.__webglFramebuffer[et][lt]=i.createFramebuffer()}else z.__webglFramebuffer[et]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let et=0;et<_.mipmaps.length;et++)z.__webglFramebuffer[et]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(st)for(let et=0,lt=q.length;et<lt;et++){let ft=n.get(q[et]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Bt(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let et=0;et<q.length;et++){let lt=q[et];z.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[et]);let ft=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),ot=E(lt.internalFormat,ft,J,lt.colorSpace,T.isXRRenderTarget===!0),vt=yt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ot,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,z.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,_);for(let et=0;et<6;et++)if(_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)bt(z.__webglFramebuffer[et][lt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt);else bt(z.__webglFramebuffer[et],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);m(_)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let et=0,lt=q.length;et<lt;et++){let ft=q[et],J=n.get(ft);e.bindTexture(i.TEXTURE_2D,J.__webglTexture),Ct(i.TEXTURE_2D,ft),bt(z.__webglFramebuffer,T,ft,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,0),m(ft)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(et=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,U.__webglTexture),Ct(et,_),_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)bt(z.__webglFramebuffer[lt],T,_,i.COLOR_ATTACHMENT0,et,lt);else bt(z.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,et,0);m(_)&&u(et),e.unbindTexture()}T.depthBuffer&&$t(T)}function C(T){let _=T.textures;for(let z=0,U=_.length;z<U;z++){let q=_[z];if(m(q)){let k=b(T),st=n.get(q).__webglTexture;e.bindTexture(k,st),u(k),e.unbindTexture()}}}let le=[],kt=[];function Kt(T){if(T.samples>0){if(Bt(T)===!1){let _=T.textures,z=T.width,U=T.height,q=i.COLOR_BUFFER_BIT,k=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(T),et=_.length>1;if(et)for(let ft=0;ft<_.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let lt=T.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let ft=0;ft<_.length;ft++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[ft]);let J=n.get(_[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,z,U,0,0,z,U,q,i.NEAREST),c===!0&&(le.length=0,kt.length=0,le.push(i.COLOR_ATTACHMENT0+ft),T.depthBuffer&&T.resolveDepthBuffer===!1&&(le.push(k),kt.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,kt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let ft=0;ft<_.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,st.__webglColorRenderbuffer[ft]);let J=n.get(_[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,J,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function yt(T){return Math.min(s.maxSamples,T.samples)}function Bt(T){let _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function At(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Nt(T,_){let z=T.colorSpace,U=T.format,q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==ri&&z!==Fn&&(Qt.getTransfer(z)===se?(U!==en||q!==hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function he(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=jt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Bt}function Wf(i,t){function e(n,s=Fn){let r,o=Qt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===za)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oa)return i.BYTE;if(n===Ba)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===ao)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===ka)return i.ALPHA;if(n===Va)return i.RGB;if(n===en)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===ho)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===Ha)return i.RG;if(n===fo)return i.RG_INTEGER;if(n===po)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===qs||n===Ys)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===_o||n===xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===yo)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===So||n===bo||n===To||n===Eo||n===wo||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===No)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ao)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===No)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zs||n===Fo||n===Oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zs)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Bo||n===zo||n===ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qf=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ve,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:Xf,fragmentShader:qf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dc=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,g=null,v=new uc,m=e.getContextAttributes(),u=null,b=null,E=[],S=[],L=new Vt,A=null,R=new we;R.viewport=new ie;let P=new we;P.viewport=new ie;let M=[R,P],x=new Zr,w=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=E[Z];return rt===void 0&&(rt=new Gi,E[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=E[Z];return rt===void 0&&(rt=new Gi,E[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=E[Z];return rt===void 0&&(rt=new Gi,E[Z]=rt),rt.getHandSpace()};function O(Z){let rt=S.indexOf(Z.inputSource);if(rt===-1)return;let Et=E[rt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,l||o),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<E.length;Z++){let rt=S[Z];rt!==null&&(S[Z]=null,E[Z].disconnect(rt))}w=null,B=null,v.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,b=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,ht=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=m.stencil?Ki:ki,ht=m.stencil?$i:$n);let Ot={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new pn(f.textureWidth,f.textureHeight,{format:en,type:hn,depthTexture:new Ds(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new pn(p.framebufferWidth,p.framebufferHeight,{format:en,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(Z){for(let rt=0;rt<Z.removed.length;rt++){let Et=Z.removed[rt],ht=S.indexOf(Et);ht>=0&&(S[ht]=null,E[ht].disconnect(Et))}for(let rt=0;rt<Z.added.length;rt++){let Et=Z.added[rt],ht=S.indexOf(Et);if(ht===-1){for(let Ot=0;Ot<E.length;Ot++)if(Ot>=S.length){S.push(Et),ht=Ot;break}else if(S[Ot]===null){S[Ot]=Et,ht=Ot;break}if(ht===-1)break}let bt=E[ht];bt&&bt.connect(Et)}}let H=new D,j=new D;function W(Z,rt,Et){H.setFromMatrixPosition(rt.matrixWorld),j.setFromMatrixPosition(Et.matrixWorld);let ht=H.distanceTo(j),bt=rt.projectionMatrix.elements,Ot=Et.projectionMatrix.elements,Rt=bt[14]/(bt[10]-1),$t=bt[14]/(bt[10]+1),jt=(bt[9]+1)/bt[5],qt=(bt[9]-1)/bt[5],C=(bt[8]-1)/bt[0],le=(Ot[8]+1)/Ot[0],kt=Rt*C,Kt=Rt*le,yt=ht/(-C+le),Bt=yt*-C;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Bt),Z.translateZ(yt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),bt[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let At=Rt+yt,Nt=$t+yt,he=kt-Bt,T=Kt+(ht-Bt),_=jt*$t/Nt*At,z=qt*$t/Nt*At;Z.projectionMatrix.makePerspective(he,T,_,z,At,Nt),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function K(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,Et=Z.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),x.near=P.near=R.near=rt,x.far=P.far=R.far=Et,(w!==x.near||B!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,B=x.far),R.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,x.layers.mask=R.layers.mask|P.layers.mask;let ht=Z.parent,bt=x.cameras;K(x,ht);for(let Ot=0;Ot<bt.length;Ot++)K(bt[Ot],ht);bt.length===2?W(x,R,P):x.projectionMatrix.copy(R.projectionMatrix),nt(Z,x,ht)};function nt(Z,rt,Et){Et===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Vi*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let _t=null;function Ct(Z,rt){if(h=rt.getViewerPose(l||o),g=rt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let ht=!1;Et.length!==x.cameras.length&&(x.cameras.length=0,ht=!0);for(let Rt=0;Rt<Et.length;Rt++){let $t=Et[Rt],jt=null;if(p!==null)jt=p.getViewport($t);else{let C=d.getViewSubImage(f,$t);jt=C.viewport,Rt===0&&(t.setRenderTargetTextures(b,C.colorTexture,C.depthStencilTexture),t.setRenderTarget(b))}let qt=M[Rt];qt===void 0&&(qt=new we,qt.layers.enable(Rt),qt.viewport=new ie,M[Rt]=qt),qt.matrix.fromArray($t.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray($t.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(jt.x,jt.y,jt.width,jt.height),Rt===0&&(x.matrix.copy(qt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ht===!0&&x.cameras.push(qt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Rt=d.getDepthInformation(Et[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,s.renderState)}}for(let Et=0;Et<E.length;Et++){let ht=S[Et],bt=E[Et];ht!==null&&bt!==void 0&&bt.update(ht,rt,l||o)}_t&&_t(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let Wt=new u0;Wt.setAnimationLoop(Ct),this.setAnimationLoop=function(Z){_t=Z},this.dispose=function(){}}},fi=new Ze,Yf=new ae;function Zf(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Ja(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,E,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,S)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,b,E):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ae&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ae&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let b=t.get(u),E=b.envMap,S=b.envMapRotation;E&&(m.envMap.value=E,fi.copy(S),fi.x*=-1,fi.y*=-1,fi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Yf.makeRotationFromEuler(fi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,b,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=E*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ae&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jf(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,E){let S=E.program;n.uniformBlockBinding(b,S)}function l(b,E){let S=s[b.id];S===void 0&&(g(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",m));let L=E.program;n.updateUBOMapping(b,L);let A=t.render.frame;r[b.id]!==A&&(f(b),r[b.id]=A)}function h(b){let E=d();b.__bindingPointIndex=E;let S=i.createBuffer(),L=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let E=s[b.id],S=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,R=S.length;A<R;A++){let P=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,x=P.length;M<x;M++){let w=P[M];if(p(w,A,M,L)===!0){let B=w.__offset,O=Array.isArray(w.value)?w.value:[w.value],V=0;for(let Y=0;Y<O.length;Y++){let H=O[Y],j=v(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,B+V,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,E,S,L){let A=b.value,R=E+"_"+S;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{let P=L[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return L[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(b){let E=b.uniforms,S=0,L=16;for(let R=0,P=E.length;R<P;R++){let M=Array.isArray(E[R])?E[R]:[E[R]];for(let x=0,w=M.length;x<w;x++){let B=M[x],O=Array.isArray(B.value)?B.value:[B.value];for(let V=0,Y=O.length;V<Y;V++){let H=O[V],j=v(H),W=S%L,K=W%j.boundary,nt=W+K;S+=K,nt!==0&&L-nt<j.storage&&(S+=L-nt),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=j.storage}}}let A=S%L;return A>0&&(S+=L-A),b.__size=S,b.__cache={},this}function v(b){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){let E=b.target;E.removeEventListener("dispose",m);let S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Xo=class{constructor(t={}){let{canvas:e=Nl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,b=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1;this._outputColorSpace=Ye;let A=0,R=0,P=null,M=-1,x=null,w=new ie,B=new ie,O=null,V=new Jt(0),Y=0,H=e.width,j=e.height,W=1,K=null,nt=null,_t=new ie(0,0,H,j),Ct=new ie(0,0,H,j),Wt=!1,Z=new Wi,rt=!1,Et=!1,ht=new ae,bt=new ae,Ot=new D,Rt=new ie,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function qt(){return P===null?W:1}let C=n;function le(y,N){return e.getContext(y,N)}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jr}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",tt,!1),e.addEventListener("webglcontextcreationerror",$,!1),C===null){let N="webgl2";if(C=le(N,y),C===null)throw le(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let kt,Kt,yt,Bt,At,Nt,he,T,_,z,U,q,k,st,et,lt,ft,J,ot,vt,St,at,Lt,I;function ut(){kt=new dd(C),kt.init(),at=new Wf(C,kt),Kt=new rd(C,kt,t,at),yt=new Hf(C,kt),Kt.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Bt=new md(C),At=new Rf,Nt=new Gf(C,kt,yt,At,Kt,at,Bt),he=new ad(S),T=new ud(S),_=new Mh(C),Lt=new id(C,_),z=new fd(C,_,Bt,Lt),U=new _d(C,z,_,Bt),ot=new gd(C,Kt,Nt),lt=new od(At),q=new Cf(S,he,T,kt,Kt,Lt,lt),k=new Zf(S,At),st=new Pf,et=new Of(kt),J=new nd(S,he,T,yt,U,p,c),ft=new kf(S,U,Kt),I=new Jf(C,Bt,Kt,yt),vt=new sd(C,kt,Bt),St=new pd(C,kt,Bt),Bt.programs=q.programs,S.capabilities=Kt,S.extensions=kt,S.properties=At,S.renderLists=st,S.shadowMap=ft,S.state=yt,S.info=Bt}ut();let Q=new dc(S,C);this.xr=Q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=kt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=kt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(y){y!==void 0&&(W=y,this.setSize(H,j,!1))},this.getSize=function(y){return y.set(H,j)},this.setSize=function(y,N,G=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=y,j=N,e.width=Math.floor(y*W),e.height=Math.floor(N*W),G===!0&&(e.style.width=y+"px",e.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(H*W,j*W).floor()},this.setDrawingBufferSize=function(y,N,G){H=y,j=N,W=G,e.width=Math.floor(y*G),e.height=Math.floor(N*G),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(w)},this.getViewport=function(y){return y.copy(_t)},this.setViewport=function(y,N,G,X){y.isVector4?_t.set(y.x,y.y,y.z,y.w):_t.set(y,N,G,X),yt.viewport(w.copy(_t).multiplyScalar(W).round())},this.getScissor=function(y){return y.copy(Ct)},this.setScissor=function(y,N,G,X){y.isVector4?Ct.set(y.x,y.y,y.z,y.w):Ct.set(y,N,G,X),yt.scissor(B.copy(Ct).multiplyScalar(W).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(y){yt.setScissorTest(Wt=y)},this.setOpaqueSort=function(y){K=y},this.setTransparentSort=function(y){nt=y},this.getClearColor=function(y){return y.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,G=!0){let X=0;if(y){let F=!1;if(P!==null){let it=P.texture.format;F=it===po||it===fo||it===uo}if(F){let it=P.texture.type,mt=it===hn||it===$n||it===Zi||it===$i||it===co||it===lo,wt=J.getClearColor(),Mt=J.getClearAlpha(),Ut=wt.r,Ft=wt.g,It=wt.b;mt?(g[0]=Ut,g[1]=Ft,g[2]=It,g[3]=Mt,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=Ut,v[1]=Ft,v[2]=It,v[3]=Mt,C.clearBufferiv(C.COLOR,0,v))}else X|=C.COLOR_BUFFER_BIT}N&&(X|=C.DEPTH_BUFFER_BIT),G&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",tt,!1),e.removeEventListener("webglcontextcreationerror",$,!1),J.dispose(),st.dispose(),et.dispose(),At.dispose(),he.dispose(),T.dispose(),U.dispose(),Lt.dispose(),I.dispose(),q.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Mn),Q.removeEventListener("sessionend",tr),Sn.stop()};function gt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function tt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let y=Bt.autoReset,N=ft.enabled,G=ft.autoUpdate,X=ft.needsUpdate,F=ft.type;ut(),Bt.autoReset=y,ft.enabled=N,ft.autoUpdate=G,ft.needsUpdate=X,ft.type=F}function $(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function pt(y){let N=y.target;N.removeEventListener("dispose",pt),Dt(N)}function Dt(y){ne(y),At.remove(y)}function ne(y){let N=At.get(y).programs;N!==void 0&&(N.forEach(function(G){q.releaseProgram(G)}),y.isShaderMaterial&&q.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,G,X,F,it){N===null&&(N=$t);let mt=F.isMesh&&F.matrixWorld.determinant()<0,wt=Yt(y,N,G,X,F);yt.setMaterial(X,mt);let Mt=G.index,Ut=1;if(X.wireframe===!0){if(Mt=z.getWireframeAttribute(G),Mt===void 0)return;Ut=2}let Ft=G.drawRange,It=G.attributes.position,Zt=Ft.start*Ut,re=(Ft.start+Ft.count)*Ut;it!==null&&(Zt=Math.max(Zt,it.start*Ut),re=Math.min(re,(it.start+it.count)*Ut)),Mt!==null?(Zt=Math.max(Zt,0),re=Math.min(re,Mt.count)):It!=null&&(Zt=Math.max(Zt,0),re=Math.min(re,It.count));let _e=re-Zt;if(_e<0||_e===1/0)return;Lt.setup(F,X,wt,G,Mt);let ue,oe=vt;if(Mt!==null&&(ue=_.get(Mt),oe=St,oe.setIndex(ue)),F.isMesh)X.wireframe===!0?(yt.setLineWidth(X.wireframeLinewidth*qt()),oe.setMode(C.LINES)):oe.setMode(C.TRIANGLES);else if(F.isLine){let Pt=X.linewidth;Pt===void 0&&(Pt=1),yt.setLineWidth(Pt*qt()),F.isLineSegments?oe.setMode(C.LINES):F.isLineLoop?oe.setMode(C.LINE_LOOP):oe.setMode(C.LINE_STRIP)}else F.isPoints?oe.setMode(C.POINTS):F.isSprite&&oe.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)oi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))oe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Pt=F._multiDrawStarts,ge=F._multiDrawCounts,ee=F._multiDrawCount,Ge=Mt?_.get(Mt).bytesPerElement:1,Ti=At.get(X).currentProgram.getUniforms();for(let We=0;We<ee;We++)Ti.setValue(C,"_gl_DrawID",We),oe.render(Pt[We]/Ge,ge[We])}else if(F.isInstancedMesh)oe.renderInstances(Zt,_e,F.count);else if(G.isInstancedBufferGeometry){let Pt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ge=Math.min(G.instanceCount,Pt);oe.renderInstances(Zt,_e,ge)}else oe.render(Zt,_e)};function te(y,N,G){y.transparent===!0&&y.side===xn&&y.forceSinglePass===!1?(y.side=Ae,y.needsUpdate=!0,xt(y,N,G),y.side=In,y.needsUpdate=!0,xt(y,N,G),y.side=xn):xt(y,N,G)}this.compile=function(y,N,G=null){G===null&&(G=y),u=et.get(G),u.init(N),E.push(u),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),y!==G&&y.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let X=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let it=F.material;if(it)if(Array.isArray(it))for(let mt=0;mt<it.length;mt++){let wt=it[mt];te(wt,G,F),X.add(wt)}else te(it,G,F),X.add(it)}),u=E.pop(),X},this.compileAsync=function(y,N,G=null){let X=this.compile(y,N,G);return new Promise(F=>{function it(){if(X.forEach(function(mt){At.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){F(y);return}setTimeout(it,10)}kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Le=null;function $e(y){Le&&Le(y)}function Mn(){Sn.stop()}function tr(){Sn.start()}let Sn=new u0;Sn.setAnimationLoop($e),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(y){Le=y,Q.setAnimationLoop(y),y===null?Sn.stop():Sn.start()},Q.addEventListener("sessionstart",Mn),Q.addEventListener("sessionend",tr),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(N),N=Q.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,N,P),u=et.get(y,E.length),u.init(N),E.push(u),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(bt),Et=this.localClippingEnabled,rt=lt.init(this.clippingPlanes,Et),m=st.get(y,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){let it=S.xr.getDepthSensingMesh();it!==null&&Mi(it,N,-1/0,S.sortObjects)}Mi(y,N,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(K,nt),jt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,jt&&J.addToRenderList(m,y),this.info.render.frame++,rt===!0&&lt.beginShadows();let G=u.state.shadowsArray;ft.render(G,y,N),rt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,F=m.transmissive;if(u.setupLights(),N.isArrayCamera){let it=N.cameras;if(F.length>0)for(let mt=0,wt=it.length;mt<wt;mt++){let Mt=it[mt];Si(X,F,y,Mt)}jt&&J.render(y);for(let mt=0,wt=it.length;mt<wt;mt++){let Mt=it[mt];He(m,y,Mt,Mt.viewport)}}else F.length>0&&Si(X,F,y,N),jt&&J.render(y),He(m,y,N);P!==null&&R===0&&(Nt.updateMultisampleRenderTarget(P),Nt.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(S,y,N),Lt.resetDefaultState(),M=-1,x=null,E.pop(),E.length>0?(u=E[E.length-1],rt===!0&&lt.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Mi(y,N,G,X){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Z.intersectsSprite(y)){X&&Rt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(bt);let mt=U.update(y),wt=y.material;wt.visible&&m.push(y,mt,wt,G,Rt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Z.intersectsObject(y))){let mt=U.update(y),wt=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Rt.copy(y.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Rt.copy(mt.boundingSphere.center)),Rt.applyMatrix4(y.matrixWorld).applyMatrix4(bt)),Array.isArray(wt)){let Mt=mt.groups;for(let Ut=0,Ft=Mt.length;Ut<Ft;Ut++){let It=Mt[Ut],Zt=wt[It.materialIndex];Zt&&Zt.visible&&m.push(y,mt,Zt,G,Rt.z,It)}}else wt.visible&&m.push(y,mt,wt,G,Rt.z,null)}}let it=y.children;for(let mt=0,wt=it.length;mt<wt;mt++)Mi(it[mt],N,G,X)}function He(y,N,G,X){let F=y.opaque,it=y.transmissive,mt=y.transparent;u.setupLightsView(G),rt===!0&&lt.setGlobalState(S.clippingPlanes,G),X&&yt.viewport(w.copy(X)),F.length>0&&bi(F,N,G),it.length>0&&bi(it,N,G),mt.length>0&&bi(mt,N,G),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Si(y,N,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new pn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Ji:hn,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let it=u.state.transmissionRenderTarget[X.id],mt=X.viewport||w;it.setSize(mt.z*S.transmissionResolutionScale,mt.w*S.transmissionResolutionScale);let wt=S.getRenderTarget(),Mt=S.getActiveCubeFace(),Ut=S.getActiveMipmapLevel();S.setRenderTarget(it),S.getClearColor(V),Y=S.getClearAlpha(),Y<1&&S.setClearColor(16777215,.5),S.clear(),jt&&J.render(G);let Ft=S.toneMapping;S.toneMapping=Nn;let It=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),rt===!0&&lt.setGlobalState(S.clippingPlanes,X),bi(y,G,X),Nt.updateMultisampleRenderTarget(it),Nt.updateRenderTargetMipmap(it),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let re=0,_e=N.length;re<_e;re++){let ue=N[re],oe=ue.object,Pt=ue.geometry,ge=ue.material,ee=ue.group;if(ge.side===xn&&oe.layers.test(X.layers)){let Ge=ge.side;ge.side=Ae,ge.needsUpdate=!0,ct(oe,G,X,Pt,ge,ee),ge.side=Ge,ge.needsUpdate=!0,Zt=!0}}Zt===!0&&(Nt.updateMultisampleRenderTarget(it),Nt.updateRenderTargetMipmap(it))}S.setRenderTarget(wt,Mt,Ut),S.setClearColor(V,Y),It!==void 0&&(X.viewport=It),S.toneMapping=Ft}function bi(y,N,G){let X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,it=y.length;F<it;F++){let mt=y[F],wt=mt.object,Mt=mt.geometry,Ut=mt.group,Ft=mt.material;Ft.allowOverride===!0&&X!==null&&(Ft=X),wt.layers.test(G.layers)&&ct(wt,N,G,Mt,Ft,Ut)}}function ct(y,N,G,X,F,it){y.onBeforeRender(S,N,G,X,F,it),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(S,N,G,X,y,it),F.transparent===!0&&F.side===xn&&F.forceSinglePass===!1?(F.side=Ae,F.needsUpdate=!0,S.renderBufferDirect(G,N,X,F,y,it),F.side=In,F.needsUpdate=!0,S.renderBufferDirect(G,N,X,F,y,it),F.side=xn):S.renderBufferDirect(G,N,X,F,y,it),y.onAfterRender(S,N,G,X,F,it)}function xt(y,N,G){N.isScene!==!0&&(N=$t);let X=At.get(y),F=u.state.lights,it=u.state.shadowsArray,mt=F.state.version,wt=q.getParameters(y,F.state,it,N,G),Mt=q.getProgramCacheKey(wt),Ut=X.programs;X.environment=y.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(y.isMeshStandardMaterial?T:he).get(y.envMap||X.environment),X.envMapRotation=X.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ut===void 0&&(y.addEventListener("dispose",pt),Ut=new Map,X.programs=Ut);let Ft=Ut.get(Mt);if(Ft!==void 0){if(X.currentProgram===Ft&&X.lightsStateVersion===mt)return Ht(y,wt),Ft}else wt.uniforms=q.getUniforms(y),y.onBeforeCompile(wt,S),Ft=q.acquireProgram(wt,Mt),Ut.set(Mt,Ft),X.uniforms=wt.uniforms;let It=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(It.clippingPlanes=lt.uniform),Ht(y,wt),X.needsLights=me(y),X.lightsStateVersion=mt,X.needsLights&&(It.ambientLightColor.value=F.state.ambient,It.lightProbe.value=F.state.probe,It.directionalLights.value=F.state.directional,It.directionalLightShadows.value=F.state.directionalShadow,It.spotLights.value=F.state.spot,It.spotLightShadows.value=F.state.spotShadow,It.rectAreaLights.value=F.state.rectArea,It.ltc_1.value=F.state.rectAreaLTC1,It.ltc_2.value=F.state.rectAreaLTC2,It.pointLights.value=F.state.point,It.pointLightShadows.value=F.state.pointShadow,It.hemisphereLights.value=F.state.hemi,It.directionalShadowMap.value=F.state.directionalShadowMap,It.directionalShadowMatrix.value=F.state.directionalShadowMatrix,It.spotShadowMap.value=F.state.spotShadowMap,It.spotLightMatrix.value=F.state.spotLightMatrix,It.spotLightMap.value=F.state.spotLightMap,It.pointShadowMap.value=F.state.pointShadowMap,It.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Ft,X.uniformsList=null,Ft}function Tt(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=es.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Ht(y,N){let G=At.get(y);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Yt(y,N,G,X,F){N.isScene!==!0&&(N=$t),Nt.resetTextureUnits();let it=N.fog,mt=X.isMeshStandardMaterial?N.environment:null,wt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ri,Mt=(X.isMeshStandardMaterial?T:he).get(X.envMap||mt),Ut=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ft=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,re=!!G.morphAttributes.color,_e=Nn;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_e=S.toneMapping);let ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,oe=ue!==void 0?ue.length:0,Pt=At.get(X),ge=u.state.lights;if(rt===!0&&(Et===!0||y!==x)){let De=y===x&&X.id===M;lt.setState(X,y,De)}let ee=!1;X.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==ge.state.version||Pt.outputColorSpace!==wt||F.isBatchedMesh&&Pt.batching===!1||!F.isBatchedMesh&&Pt.batching===!0||F.isBatchedMesh&&Pt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pt.instancing===!1||!F.isInstancedMesh&&Pt.instancing===!0||F.isSkinnedMesh&&Pt.skinning===!1||!F.isSkinnedMesh&&Pt.skinning===!0||F.isInstancedMesh&&Pt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pt.instancingMorph===!1&&F.morphTexture!==null||Pt.envMap!==Mt||X.fog===!0&&Pt.fog!==it||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==lt.numPlanes||Pt.numIntersection!==lt.numIntersection)||Pt.vertexAlphas!==Ut||Pt.vertexTangents!==Ft||Pt.morphTargets!==It||Pt.morphNormals!==Zt||Pt.morphColors!==re||Pt.toneMapping!==_e||Pt.morphTargetsCount!==oe)&&(ee=!0):(ee=!0,Pt.__version=X.version);let Ge=Pt.currentProgram;ee===!0&&(Ge=xt(X,N,F));let Ti=!1,We=!1,as=!1,pe=Ge.getUniforms(),Ke=Pt.uniforms;if(yt.useProgram(Ge.program)&&(Ti=!0,We=!0,as=!0),X.id!==M&&(M=X.id,We=!0),Ti||x!==y){yt.buffers.depth.getReversed()?(ht.copy(y.projectionMatrix),Ol(ht),Bl(ht),pe.setValue(C,"projectionMatrix",ht)):pe.setValue(C,"projectionMatrix",y.projectionMatrix),pe.setValue(C,"viewMatrix",y.matrixWorldInverse);let Be=pe.map.cameraPosition;Be!==void 0&&Be.setValue(C,Ot.setFromMatrixPosition(y.matrixWorld)),Kt.logarithmicDepthBuffer&&pe.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,We=!0,as=!0)}if(F.isSkinnedMesh){pe.setOptional(C,F,"bindMatrix"),pe.setOptional(C,F,"bindMatrixInverse");let De=F.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),pe.setValue(C,"boneTexture",De.boneTexture,Nt))}F.isBatchedMesh&&(pe.setOptional(C,F,"batchingTexture"),pe.setValue(C,"batchingTexture",F._matricesTexture,Nt),pe.setOptional(C,F,"batchingIdTexture"),pe.setValue(C,"batchingIdTexture",F._indirectTexture,Nt),pe.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&pe.setValue(C,"batchingColorTexture",F._colorsTexture,Nt));let Qe=G.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&ot.update(F,G,Ge),(We||Pt.receiveShadow!==F.receiveShadow)&&(Pt.receiveShadow=F.receiveShadow,pe.setValue(C,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ke.envMap.value=Mt,Ke.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(Ke.envMapIntensity.value=N.environmentIntensity),We&&(pe.setValue(C,"toneMappingExposure",S.toneMappingExposure),Pt.needsLights&&fe(Ke,as),it&&X.fog===!0&&k.refreshFogUniforms(Ke,it),k.refreshMaterialUniforms(Ke,X,W,j,u.state.transmissionRenderTarget[y.id]),es.upload(C,Tt(Pt),Ke,Nt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(es.upload(C,Tt(Pt),Ke,Nt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(C,"center",F.center),pe.setValue(C,"modelViewMatrix",F.modelViewMatrix),pe.setValue(C,"normalMatrix",F.normalMatrix),pe.setValue(C,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let De=X.uniformsGroups;for(let Be=0,Ko=De.length;Be<Ko;Be++){let Kn=De[Be];I.update(Kn,Ge),I.bind(Kn,Ge)}}return Ge}function fe(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function me(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,N,G){let X=At.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),At.get(y.texture).__webglTexture=N,At.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let G=At.get(y);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let Ee=C.createFramebuffer();this.setRenderTarget=function(y,N=0,G=0){P=y,A=N,R=G;let X=!0,F=null,it=!1,mt=!1;if(y){let Mt=At.get(y);if(Mt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(Mt.__webglFramebuffer===void 0)Nt.setupRenderTarget(y);else if(Mt.__hasExternalTextures)Nt.rebindTextures(y,At.get(y.texture).__webglTexture,At.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let It=y.depthTexture;if(Mt.__boundDepthTexture!==It){if(It!==null&&At.has(It)&&(y.width!==It.image.width||y.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(y)}}let Ut=y.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);let Ft=At.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ft[N])?F=Ft[N][G]:F=Ft[N],it=!0):y.samples>0&&Nt.useMultisampledRTT(y)===!1?F=At.get(y).__webglMultisampledFramebuffer:Array.isArray(Ft)?F=Ft[G]:F=Ft,w.copy(y.viewport),B.copy(y.scissor),O=y.scissorTest}else w.copy(_t).multiplyScalar(W).floor(),B.copy(Ct).multiplyScalar(W).floor(),O=Wt;if(G!==0&&(F=Ee),yt.bindFramebuffer(C.FRAMEBUFFER,F)&&X&&yt.drawBuffers(y,F),yt.viewport(w),yt.scissor(B),yt.setScissorTest(O),it){let Mt=At.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,G)}else if(mt){let Mt=At.get(y.texture),Ut=N;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mt.__webglTexture,G,Ut)}else if(y!==null&&G!==0){let Mt=At.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Mt.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(y,N,G,X,F,it,mt,wt=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){yt.bindFramebuffer(C.FRAMEBUFFER,Mt);try{let Ut=y.textures[wt],Ft=Ut.format,It=Ut.type;if(!Kt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-X&&G>=0&&G<=y.height-F&&(y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+wt),C.readPixels(N,G,X,F,at.convert(Ft),at.convert(It),it))}finally{let Ut=P!==null?At.get(P).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(y,N,G,X,F,it,mt,wt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt)if(N>=0&&N<=y.width-X&&G>=0&&G<=y.height-F){yt.bindFramebuffer(C.FRAMEBUFFER,Mt);let Ut=y.textures[wt],Ft=Ut.format,It=Ut.type;if(!Kt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.bufferData(C.PIXEL_PACK_BUFFER,it.byteLength,C.STREAM_READ),y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+wt),C.readPixels(N,G,X,F,at.convert(Ft),at.convert(It),0);let re=P!==null?At.get(P).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,re);let _e=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Fl(C,_e,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,it),C.deleteBuffer(Zt),C.deleteSync(_e),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,G=0){let X=Math.pow(2,-G),F=Math.floor(y.image.width*X),it=Math.floor(y.image.height*X),mt=N!==null?N.x:0,wt=N!==null?N.y:0;Nt.setTexture2D(y,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,mt,wt,F,it),yt.unbindTexture()};let be=C.createFramebuffer(),Oe=C.createFramebuffer();this.copyTextureToTexture=function(y,N,G=null,X=null,F=0,it=null){it===null&&(F!==0?(oi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=F,F=0):it=0);let mt,wt,Mt,Ut,Ft,It,Zt,re,_e,ue=y.isCompressedTexture?y.mipmaps[it]:y.image;if(G!==null)mt=G.max.x-G.min.x,wt=G.max.y-G.min.y,Mt=G.isBox3?G.max.z-G.min.z:1,Ut=G.min.x,Ft=G.min.y,It=G.isBox3?G.min.z:0;else{let Qe=Math.pow(2,-F);mt=Math.floor(ue.width*Qe),wt=Math.floor(ue.height*Qe),y.isDataArrayTexture?Mt=ue.depth:y.isData3DTexture?Mt=Math.floor(ue.depth*Qe):Mt=1,Ut=0,Ft=0,It=0}X!==null?(Zt=X.x,re=X.y,_e=X.z):(Zt=0,re=0,_e=0);let oe=at.convert(N.format),Pt=at.convert(N.type),ge;N.isData3DTexture?(Nt.setTexture3D(N,0),ge=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Nt.setTexture2DArray(N,0),ge=C.TEXTURE_2D_ARRAY):(Nt.setTexture2D(N,0),ge=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let ee=C.getParameter(C.UNPACK_ROW_LENGTH),Ge=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ti=C.getParameter(C.UNPACK_SKIP_PIXELS),We=C.getParameter(C.UNPACK_SKIP_ROWS),as=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ue.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ue.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ut),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ft),C.pixelStorei(C.UNPACK_SKIP_IMAGES,It);let pe=y.isDataArrayTexture||y.isData3DTexture,Ke=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let Qe=At.get(y),De=At.get(N),Be=At.get(Qe.__renderTarget),Ko=At.get(De.__renderTarget);yt.bindFramebuffer(C.READ_FRAMEBUFFER,Be.__webglFramebuffer),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ko.__webglFramebuffer);for(let Kn=0;Kn<Mt;Kn++)pe&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,At.get(y).__webglTexture,F,It+Kn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,At.get(N).__webglTexture,it,_e+Kn)),C.blitFramebuffer(Ut,Ft,mt,wt,Zt,re,mt,wt,C.DEPTH_BUFFER_BIT,C.NEAREST);yt.bindFramebuffer(C.READ_FRAMEBUFFER,null),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||y.isRenderTargetTexture||At.has(y)){let Qe=At.get(y),De=At.get(N);yt.bindFramebuffer(C.READ_FRAMEBUFFER,be),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Oe);for(let Be=0;Be<Mt;Be++)pe?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Qe.__webglTexture,F,It+Be):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Qe.__webglTexture,F),Ke?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,De.__webglTexture,it,_e+Be):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,De.__webglTexture,it),F!==0?C.blitFramebuffer(Ut,Ft,mt,wt,Zt,re,mt,wt,C.COLOR_BUFFER_BIT,C.NEAREST):Ke?C.copyTexSubImage3D(ge,it,Zt,re,_e+Be,Ut,Ft,mt,wt):C.copyTexSubImage2D(ge,it,Zt,re,Ut,Ft,mt,wt);yt.bindFramebuffer(C.READ_FRAMEBUFFER,null),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ke?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(ge,it,Zt,re,_e,mt,wt,Mt,oe,Pt,ue.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(ge,it,Zt,re,_e,mt,wt,Mt,oe,ue.data):C.texSubImage3D(ge,it,Zt,re,_e,mt,wt,Mt,oe,Pt,ue):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,it,Zt,re,mt,wt,oe,Pt,ue.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,it,Zt,re,ue.width,ue.height,oe,ue.data):C.texSubImage2D(C.TEXTURE_2D,it,Zt,re,mt,wt,oe,Pt,ue);C.pixelStorei(C.UNPACK_ROW_LENGTH,ee),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ge),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ti),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,as),it===0&&N.generateMipmaps&&C.generateMipmap(ge),yt.unbindTexture()},this.copyTextureToTexture3D=function(y,N,G=null,X=null,F=0){return oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,G,X,F)},this.initRenderTarget=function(y){At.get(y).__webglFramebuffer===void 0&&Nt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Nt.setTextureCube(y,0):y.isData3DTexture?Nt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Nt.setTexture2DArray(y,0):Nt.setTexture2D(y,0),yt.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,yt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var{PI:yn,sin:gi,cos:_i,atan2:xi,hypot:_0}=Math,y0=162.5,$s=425,ss=392.2,pc=133.3,mc=99.7,M0=99.6,S0=new D(0,0,1),$f=[[0,0,y0,0,0,yn],[0,0,0,yn/2],[-$s,0,0],[-ss,0,pc],[0,-mc,0,yn/2],[0,M0,0,yn/2,yn,yn]].map(([i,t,e,n=0,s=0,r=0])=>({offset:new D(i,t,e),orientation:new Ie().setFromEuler(new Ze(n,s,r,"ZYX"))}));function rs(i){let t=new D,e=new Ie,n=new D,s=new Ie,r=$f.map((o,a)=>(t.add(n.copy(o.offset).applyQuaternion(e)),e.multiply(o.orientation).multiply(s.setFromAxisAngle(S0,i[a])),t.clone()));return{position:t,orientation:e,joints:r}}var Kf=[.4,-1.39,1.97,-.58,1.97,0],x0=2*yn,v0=i=>Math.min(1,Math.max(-1,i));function gc(i,t,e=Kf){if(!i?.isVector3||!t?.isQuaternion||e?.length!==6||!e.every(Number.isFinite)||!(t.lengthSq()>1e-16))return null;let n=t.clone().normalize(),s=S0.clone().applyQuaternion(n),r=new D(1,0,0).applyQuaternion(n),o=i.clone().addScaledVector(s,-M0),a=_0(o.x,o.y);if(a<pc-1e-8)return null;let c=xi(o.y,o.x),l=Math.asin(v0(pc/a)),h=null,d=1/0;for(let f of[c-l,c+l-yn]){let p=new D(_i(f),gi(f),0),g=new D(-gi(f),_i(f),0),v=o.dot(p),m=y0-o.z,u=s.dot(p),b=s.dot(g),E=_0(u,s.z),S=xi(E,b),L=xi(-s.z,u),A=xi(-v,m),R=E>1e-10?[[S,L],[-S,L+yn]]:[[S,e[1]+e[2]+e[3]],[S,A],[S,A+yn]];for(let[P,M]of R){let x=v+mc*gi(M),w=m-mc*_i(M),B=(x*x+w*w-$s*$s-ss*ss)/(2*$s*ss);if(Math.abs(B)>1+1e-10)continue;let O=Math.acos(v0(B)),V=r.dot(p),Y=xi(V*gi(M)+r.z*_i(M),(r.z*gi(M)-V*_i(M))*_i(P)+r.dot(g)*gi(P));for(let H of[O,-O]){let j=xi(w,x)-xi(ss*gi(H),$s+ss*_i(H)),W=[f,j,H,M-j-H,P,Y],K=0;for(let nt=0;nt<6;nt++)W[nt]+=x0*Math.round((e[nt]-W[nt])/x0),K+=(e[nt]-W[nt])**2;K<d&&(h=W,d=K)}}}return h}var Fe=(i,t,e)=>new D(i,t,e),nn=Math.PI/180,vi=[22,-96,101,-5,112,0].map(i=>i*nn),Ks=Fe(380,241.405,49.691),Qs=[211.405,281.405,351.405].map(i=>Fe(520,i,Ks.z)),Zo=[["Base",-44,88],["Shoulder",-126,-58],["Elbow",53,154],["Wrist 1",-81,58],["Wrist 2",35,169],["Wrist 3",-135,135]],_c=new Ie(.5,.5,.5,.5),Qf=Fe(0,1,0),vc=(i,t,e)=>i.map((n,s)=>n+e*(t[s]-n)),jf=i=>i*i*i*(10+i*(-15+6*i));function Yo(i,t){return Math.max(...i.map((e,n)=>Math.abs(e-t[n])))}function tp(i){let{position:t,orientation:e}=rs(i);return t.add(Fe(0,0,100).applyQuaternion(e))}function ep(i){let{joints:t,position:e,orientation:n}=rs(i);if(t[3].z<325||t[4].z<325||e.z<315)return!1;let s=Fe(1,0,0).applyQuaternion(n),r=Fe(0,0,1).applyQuaternion(n),o=e.clone().addScaledVector(r,99);return e.z+Math.min(r.z*124,r.z*21)-60*Math.abs(s.z)-25<277?!1:o.distanceTo(t[2])>155&&Math.hypot(o.x,o.y)>145}function xc(i,t){let e=Math.max(1,Math.ceil(Yo(i,t)/(2*nn)));for(let n=0;n<=e;n++)if(!ep(vc(i,t,n/e)))return!1;return!0}function yc(i){return i.length===6&&i.every((t,e)=>Number.isFinite(t)&&t>=Zo[e][1]*nn-1e-6&&t<=Zo[e][2]*nn+1e-6)&&xc(i,vi)}function b0(i,t){if(!yc(i))throw Error("Move the wrist up or reset the pose.");let e=[],n=[],s={keys:e,trace:n,duration:0},r=i.slice(),o=!1,a=1,c=0,l=(x,w,B)=>{let O=s.duration+=w;e.push({time:O,stage:x,q:B,held:o,open:a,fill:c}),r=B};l("Approach",0,r);let h=(x,w,B,O)=>{for(let V=1;V<=B;V++)l(x,w/B,O(jf(V/B)))},d=(x,w=_c)=>gc(x,w,r),f=Ks.clone().add(Fe(-100,0,100)),p=f.clone().add(Fe(-102,0,0)),g=p.clone().add(Fe(0,0,214)),v=f.clone().add(Fe(0,0,150)),m=t.clone().add(Fe(0,0,335)),u=m.clone().add(Fe(-100,0,-120)),b=Fe(u.x,u.y,v.z),E=gc(g,_c,vi);if(!E)throw Error("Could not reach the approach pose.");function S(x,w){let B=r,O=Yo(r,x);if(O<1e-6)return;let V=Math.max(.62,O/1.28);h(w,V,Math.ceil(45*V),Y=>vc(B,x,Y))}let L=!xc(r,E);if(L&&S(vi,"Approach"),!xc(r,E))throw Error("Reset to try a new approach.");S(E,"Approach");let A=(x,w,B,O)=>{let V=B.clone().sub(w);h(x,O,Math.ceil(O*52),Y=>{let H=d(w.clone().addScaledVector(V,Y));if(!H||Yo(H,r)>.18)throw Error("No continuous route. Try another cup position.");return H})},R=(x,w)=>{h(x,.38,20,B=>(a=w?1-B:B,r))};A("Approach",g,p,.95),A("Approach",p,f,.72),R("Grasp",!0),o=!0,l("Grasp",.1,r),A("Lift",f,v,.79),A("Transfer",v,b,.92),A("Transfer",b,u,.45);function P(x,w,B){h("Pour",B,Math.ceil(B*60),O=>{let V=(x+(w-x)*O)*nn,Y=new Ie().setFromAxisAngle(Qf,V).multiply(_c),H=m.clone().sub(Fe(0,120,100).applyQuaternion(Y)),j=d(H,Y);if(!j||Yo(j,r)>.18)throw Error("No continuous tilt. Try another position.");return j})}P(0,55,1.26),h("Pour",1.35,81,()=>r),P(55,0,1.26);let M=0;for(let x=1;x<e.length;x++){let w=e[x];if(w.stage!=="Pour")continue;let B=Fe(0,1,0).applyQuaternion(rs(w.q).orientation),O=Math.acos(Math.min(1,B.z))/nn;M+=Math.max(0,O-35)*(w.time-e[x-1].time),w.fill=M}for(let x of e)x.fill=x.fill/M*150;c=150,A("Return",u,b,.4),A("Return",b,v,.86),A("Return",v,f,.78),o=!1,l("Release",.08,r),R("Release",!1),A("Release",f,p,.58),A("Release",p,g,.92),L&&S(vi,"Release"),S(i,"Release");for(let x of e){if(x.stage==="Pour")break;let w=tp(x.q);(!n.length||n.at(-1).distanceTo(w)>5)&&n.push(w)}return s}function Mc(i,t){let e=i.keys,n=Math.min(i.duration,Math.max(0,t)),s=0,r=e.length-1;for(;r-s>1;){let l=r+s>>1;e[l].time<=n?s=l:r=l}let o=e[s],a=e[r],c=(n-o.time)/(a.time-o.time);return{q:vc(o.q,a.q,c),stage:n===i.duration?"Complete":a.stage,held:o.held,open:o.open+c*(a.open-o.open),fill:o.fill+c*(a.fill-o.fill),flow:a.fill>o.fill}}function T0(i){let{canvas:t,world:e,tool:n,bottle:s,cup:r,coaster:o,stand:a,rotors:c,fingers:l,stream:h,level:d,camera:f,redraw:p,size:g,stopReplay:v,restore:m,resetCamera:u}=i,b=U=>document.getElementById(U),E=b("armStudio"),S=b("armViewport"),L=b("runArm"),A=b("labFeedback"),R=Array.from(E.querySelectorAll("[data-cup]")),P=A.textContent,M=()=>!K||nt>=K.duration;function x(){return M()?(K&&(K=null,nt=0,C(bt()),ht(),$t()),!0):!1}let w=t.parentNode,B=t.nextSibling,O=t.getAttribute("aria-label"),V=(...U)=>new D(...U),Y=new Ls(new Ne,new Fs({color:11988818,transparent:!0,opacity:.65,dashSize:10,gapSize:7,depthWrite:!1}));Y.visible=!1,e.add(Y);let H=new ce(new Ns(1,.023,6,64),new tn({color:11988818,transparent:!0,opacity:.92,depthTest:!1,depthWrite:!1}));H.renderOrder=4,H.visible=!1;let j=vi.slice(),W=1,K=null,nt=0,_t=!1,Ct=0,Wt=null,Z=[],rt=-1,Et=0,ht=(U=P,q=!1)=>{A.classList.toggle("limit",q),A.textContent=U},bt=()=>({q:j,stage:"Ready",held:!1,open:1,fill:0,flow:!1});function Ot(U){rt=U,H.visible=U>=0&&M(),H.visible&&(c[U].add(H),H.position.set(0,0,[0,138,7,0,0,0][U]),H.scale.setScalar([69,68,64,51,50,42][U])),p()}let Rt=Zo.map(([U,q,k],st)=>{let et=document.createElement("label");et.className="jointRow",et.innerHTML="<span><small>J"+(st+1)+"</small>"+U+'</span><input type="range" step="1" id="joint'+(st+1)+'" min="'+q+'" max="'+k+'" aria-label="'+U+' angle in degrees"><output for="joint'+(st+1)+'"></output>';let lt=et.querySelector("input"),ft=et.querySelector("output");return et.onpointerenter=()=>{M()&&Ot(st)},et.onpointerleave=()=>{document.activeElement!==lt&&Ot(-1)},lt.onfocus=()=>{M()&&Ot(st)},lt.onblur=()=>{rt===st&&Ot(-1)},lt.oninput=()=>{if(!x())return;let J=Number(lt.value),ot=Math.round(j[st]/nn);for(let St=ot;St!==J;){St+=Math.sign(J-ot);let at=j.slice();if(at[st]=St*nn,!yc(at))break;j=at}let vt=Math.round(j[st]/nn)!==J;ht(vt?"Pose limit. Move another joint or reset for more room.":P,vt),Ot(st),C(bt()),Kt(),p()},b("jointBank").append(et),{input:lt,out:ft,min:q,max:k}});function $t(){let U=K&&nt>=K.duration;L.textContent=_t?"Pause":U?"Pour again":K?"Resume":"Start pour";for(let{input:q}of Rt)q.disabled=!M();R.forEach((q,k)=>{q.disabled=!M(),q.setAttribute("aria-pressed",String(k===W))}),U?ht("Bottle returned. Try another pose or move the cup."):K&&ht("The dotted line traces the planned approach and transfer. Fill is illustrative.")}function jt(U){for(let[q,k]of l)k.position.x=q*U*13}function qt(U){let q=U?n:e;s.parent!==q&&q.add(s),U?(s.position.set(0,-100,100),s.rotation.set(0,0,0)):(s.position.copy(Ks),s.rotation.set(Math.PI/2,0,0))}function C(U){if(Wt=U,c.forEach((q,k)=>{q.rotation.z=U.q[k];let{input:st,out:et,min:lt,max:ft}=Rt[k],J=Math.round(U.q[k]/nn),ot=J+"\xB0";st.value!==String(J)&&(st.value=J),et.value!==ot&&(et.value=ot,st.style.setProperty("--value",100*(J-lt)/(ft-lt)+"%"))}),jt(U.open),qt(U.held),h.visible=U.flow,U.flow){let q=e.worldToLocal(s.localToWorld(V(0,220,0))),k=Qs[W].z+100;h.position.set(q.x,q.y,(q.z+k)/2),h.scale.y=q.z-k}d(U.fill),b("armPhase").textContent!==U.stage&&(b("armPhase").textContent=U.stage),b("armVolume").textContent=Math.round(U.fill)+" / 150 mL",b("pathProgress").style.transform="scaleX("+(K?nt/K.duration:0)+")",Y.visible=!!K&&["Approach","Grasp","Lift","Transfer"].includes(U.stage)}function le(U){W=U,r.position.copy(Qs[W]),o.position.set(r.position.x,r.position.y,0)}let kt=V(220,340,-130);function Kt(){Z=[];let U=(k,st)=>Z.push([V(k.x,k.z,-k.y).sub(kt),st]);U(V(0,0,0),80),U(Qs[W],90),U(Ks,50);let q=k=>{let{joints:st,position:et,orientation:lt}=rs(k);U(st[2],95),U(st[3],135),U(st[4],66),U(et.add(V(0,0,100).applyQuaternion(lt)),100)};if(q(j),K)for(let k=0;k<K.keys.length;k+=22)q(K.keys[k].q)}function yt(U,q){let k=V(Math.sin(U)*Math.cos(q),Math.sin(q),Math.cos(U)*Math.cos(q)),st=V(Math.cos(U),0,-Math.sin(U)),et=V().crossVectors(k,st),lt=Math.tan(f.fov*nn/2),ft=1250;for(let[J,ot]of Z){let vt=J.dot(k);ft=Math.max(ft,vt+(Math.abs(J.dot(et))+ot)/(.84*lt),vt+(Math.abs(J.dot(st))+ot)/(.92*lt*f.aspect))}f.position.copy(kt).addScaledVector(k,ft),f.lookAt(kt)}function Bt(){_t=!1,i.restoreQuality(),nt=0,K=null,j=vi.slice(),Ot(-1),le(1),C(bt()),Kt(),$t(),ht(),u(),p()}function At(){_t&&(_t=!1,$t(),i.restoreQuality(),p())}function Nt(){if(_t)return At();if(!K||nt>=K.duration){try{K=b0(j,Qs[W]),nt=0}catch(U){ht(U.message,!0);return}Ot(-1),Y.geometry.dispose(),Y.geometry=new Ne().setFromPoints(K.trace),Y.computeLineDistances(),Kt(),C(Mc(K,0))}Et=0,_t=!0,Ct=performance.now(),$t(),p()}function he(U,q){if(_t){let k=performance.now(),st=(k-Ct)/1e3;st>.09&&++Et===3&&i.reduceCost(),nt=Math.min(K.duration,nt+Math.min(.24,st)),Ct=k,C(Mc(K,nt)),nt>=K.duration&&At()}yt(U,q),_t&&p()}function T(){E.hidden&&(v(),a.visible=!0,t.setAttribute("aria-label","Interactive UR7e. Drag or use the arrow keys to orbit. Home resets the view."),S.prepend(t),E.hidden=!1,w.hidden=!0,b("tryArm").hidden=!0,E.closest(".hero").classList.add("interactive"),Bt(),g())}function _(){t.parentNode===S&&(_t=!1,i.restoreQuality(),K=null,H.visible=a.visible=Y.visible=!1,jt(0),qt(!0),le(1),w.insertBefore(t,B),t.setAttribute("aria-label",O),m(),g(),matchMedia("(prefers-reduced-motion: reduce)").matches||b("playPour").click())}function z(){E.hidden=!0,w.hidden=!1,b("tryArm").hidden=!1,E.closest(".hero").classList.remove("interactive"),_()}return b("leaveStudio").onclick=z,b("labCamera").onclick=()=>{u(),p()},b("resetArm").onclick=Bt,R.forEach((U,q)=>U.onclick=()=>{x()&&(le(q),Kt(),$t(),p())}),L.onclick=Nt,location.search==="?preview"&&(window.readStudio=()=>{let U=q=>e.worldToLocal(s.localToWorld(V(0,q,0))).toArray();return{sample:Wt,place:W,t:nt,moving:_t,duration:K?.duration,base:U(0),tip:U(220),finger:l[1][1].position.x}}),{open:T,replay:z,tick:he,pause:At,get active(){return!E.hidden}}}var Jo=class extends ai{constructor(){super();let t=new gn;t.deleteAttribute("uv");let e=new qn({side:Ae}),n=new qn,s=new zs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ce(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Is(t,n,6),a=new ye;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ce(t,os(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ce(t,os(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ce(t,os(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ce(t,os(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new ce(t,os(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new ce(t,os(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function os(i){let t=new tn;return t.color.setScalar(i),t}var js=new D;function sn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;js.copy(t),js[n]=0,js.normalize();let l=.5*o/(o+a),h=1-js.angleTo(i)/c;return Math.sign(js[e])===1?h*l:a/(o+a)+l+l*(1-h)}var $o=class extends gn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(t,e,n,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,c=new D,l=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new D,v=.5/s;for(let m=0,u=0;m<h.length;m+=3,u+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[u+0]=sn(g,c,"z","y",r,n),f[u+1]=1-sn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[u+0]=1-sn(g,c,"z","y",r,n),f[u+1]=1-sn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[u+0]=1-sn(g,c,"x","z",r,t),f[u+1]=sn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[u+0]=1-sn(g,c,"x","z",r,t),f[u+1]=1-sn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[u+0]=1-sn(g,c,"x","y",r,t),f[u+1]=1-sn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[u+0]=sn(g,c,"x","y",r,t),f[u+1]=1-sn(g,c,"y","x",r,e);break}}};var Sc=[[0,.0011,0,0,.5188952,.2840195,.3846779,.4097712,-1.3849685,1.9676113,-.5826212,1.9805675,86e-7],[.02,.0011,0,0,.5188952,.2840195,.3846779,.4097712,-1.3849685,1.9676113,-.5826212,1.9805675,86e-7],[.04,.0011,0,0,.5188952,.2840195,.3846779,.4097712,-1.3849685,1.9676113,-.5826212,1.9805675,86e-7],[.06,.2044,0,0,.5189026,.2840184,.3846387,.4101782,-1.3857842,1.966581,-.5769075,1.9809717,.001551],[.08,.2044,0,0,.5189026,.2840184,.3846387,.4101782,-1.3857842,1.966581,-.5769075,1.9809717,.001551],[.1,1.8136,0,0,.519122,.2841102,.3845838,.4134057,-1.391888,1.957265,-.5308135,1.9839823,.0138829],[.12,2.1197,0,0,.519137,.2841166,.3845791,.4140078,-1.3930588,1.9555007,-.5220354,1.9845035,.0162511],[.14,2.1197,0,0,.519137,.2841166,.3845791,.4140078,-1.3930588,1.9555007,-.5220354,1.9845035,.0162511],[.16,3.2085,0,0,.5192828,.2841785,.3845278,.4161097,-1.3968076,1.9488569,-.4908384,1.9862134,.0247288],[.18,3.8203,0,0,.5193175,.2841935,.38451,.4172678,-1.3989324,1.9451397,-.4732946,1.9870793,.029527],[.2,3.8203,0,0,.5193175,.2841935,.38451,.4172678,-1.3989324,1.9451397,-.4732946,1.9870793,.029527],[.22,6.7978,0,0,.5196552,.2843457,.3844118,.4226386,-1.4077652,1.9255562,-.3878235,1.9902755,.0531837],[.24,6.7978,0,0,.5196552,.2843457,.3844118,.4226386,-1.4077652,1.9255562,-.3878235,1.9902755,.0531837],[.26,8.8692,0,0,.5198918,.2844556,.3843352,.4260941,-1.4128308,1.9109901,-.3284408,1.9914698,.0698682],[.28,10.0328,0,0,.5198571,.2844436,.3843416,.4279308,-1.4157584,1.9028902,-.2950772,1.9917632,.0792946],[.3,10.0328,0,0,.5198571,.2844436,.3843416,.4279308,-1.4157584,1.9028902,-.2950772,1.9917632,.0792946],[.32,11.8938,0,0,.51984,.2844419,.3843152,.4306976,-1.4197485,1.8894198,-.2419047,1.9916519,.0944138],[.34,11.8938,0,0,.51984,.2844419,.3843152,.4306976,-1.4197485,1.8894198,-.2419047,1.9916519,.0944138],[.36,15.5445,0,0,.5201442,.2845913,.3842041,.4354687,-1.4247513,1.8605942,-.1381658,1.9893133,.1240423],[.38,15.5445,0,0,.5201442,.2845913,.3842041,.4354687,-1.4247513,1.8605942,-.1381658,1.9893133,.1240423],[.4,17.4362,0,0,.5202751,.2846583,.3841336,.4375867,-1.4264133,1.8450176,-.0848313,1.986992,.1392762],[.42,17.7966,0,0,.5202656,.2846551,.384132,.4379617,-1.4267526,1.8420764,-.0746875,1.9864636,.1421628],[.44,17.7966,0,0,.5202656,.2846551,.384132,.4379617,-1.4267526,1.8420764,-.0746875,1.9864636,.1421628],[.46,21.4902,0,0,.5202991,.2846793,.3841136,.4412491,-1.4285879,1.8106375,.028612,1.9794557,.1713299],[.48,21.4902,0,0,.5202991,.2846793,.3841136,.4412491,-1.4285879,1.8106375,.028612,1.9794557,.1713299],[.5,21.4902,0,0,.5202991,.2846793,.3840905,.4412491,-1.428567,1.8106767,.0285519,1.9794557,.1713299],[.52,23.5566,0,0,.5202699,.2846708,.3840963,.4426434,-1.4287072,1.7925051,.0857426,1.9742914,.1872232],[.54,23.5566,0,0,.5202699,.2846708,.3840963,.4426434,-1.4287072,1.7925051,.0857426,1.9742914,.1872232],[.56,25.8532,0,0,.5204185,.2847428,.3840428,.4437953,-1.4275471,1.7713575,.1486401,1.9675177,.2044212],[.58,27.1475,0,0,.5203147,.2846948,.3840808,.4442635,-1.4270473,1.7596269,.1839032,1.9632369,.2138691],[.6,27.1475,0,0,.5203147,.2846948,.3840519,.4442635,-1.4270247,1.7596787,.1838288,1.9632369,.2138691],[.62,29.4936,0,0,.5203154,.2846969,.3840592,.4447718,-1.4249396,1.7375644,.2471141,1.9546495,.230484],[.64,29.4936,0,0,.5203154,.2846969,.3840592,.4447718,-1.4249396,1.7375644,.2471141,1.9546495,.230484],[.66,32.0557,.06161,3.0803,.5203682,.2847208,.3840199,.4448178,-1.4215633,1.7127756,.3152923,1.9440938,.2477949],[.68,32.0557,.12295,3.0673,.5203682,.2847208,.3840199,.4448178,-1.4215633,1.7127756,.3152923,1.9440938,.2477949],[.7,32.0557,.18404,3.0545,.5203682,.2847208,.3840199,.4448178,-1.4215633,1.7127756,.3152923,1.9440938,.2477949],[.72,35.5326,.34907,8.2516,.5202915,.2846769,.3840551,.4440299,-1.415915,1.67851,.4065367,1.9279269,.2697308],[.74,35.5326,.51341,8.217,.5202915,.2846769,.3840551,.4440299,-1.415915,1.67851,.4065367,1.9279269,.2697308],[.76,37.5255,.73679,11.1688,.5198565,.2844714,.3842319,.4431592,-1.412988,1.6592696,.4583052,1.9177876,.2814398],[.78,37.5255,.95923,11.1219,.5198565,.2844714,.3842319,.4431592,-1.412988,1.6592696,.4583052,1.9177876,.2814398],[.8,38.5956,1.2128,12.6787,.5195106,.2843094,.3843747,.4425665,-1.411499,1.6490481,.4859409,1.9120985,.2874524],[.82,38.5956,1.46531,12.6255,.5195106,.2843094,.3843747,.4425665,-1.411499,1.6490481,.4859409,1.9120985,.2874524],[.84,38.7996,1.72287,12.8782,.5194349,.2842741,.3844061,.4424437,-1.4112239,1.6471099,.4911973,1.9109953,.2885765],[.86,39.306,1.99453,13.583,.51925,.2841875,.3844919,.4421239,-1.4105139,1.6422612,.5042408,1.9082302,.2913347],[.88,39.591,2.27359,13.953,.5191376,.2841349,.3845439,.4419354,-1.4101218,1.6395412,.5115713,1.9066584,.2928675],[.9,39.9222,2.56141,14.3907,.5190214,.2840805,.3846,.441708,-1.4096137,1.6363388,.5200696,1.9048176,.2946299],[.92,39.9853,2.8499,14.4249,.5189983,.2840697,.3846111,.4416637,-1.4095177,1.6357296,.5216876,1.9044652,.2949635],[.94,39.9853,3.13719,14.3644,.5189983,.2840697,.3846111,.4416637,-1.4095177,1.6357296,.5216876,1.9044652,.2949635],[.96,40.0974,3.42663,14.472,.518967,.2840551,.3846188,.4415844,-1.4093149,1.6346418,.5245345,1.9038379,.2955544],[.98,40.1604,3.71675,14.5058,.518949,.2840467,.3846233,.4415393,-1.4092012,1.6340303,.5261355,1.9034842,.2958858],[1,40.1604,4.00565,14.4449,.518949,.2840467,.3846273,.4415393,-1.4092033,1.6340222,.5261457,1.9034842,.2958858],[1.02,40.2949,4.29736,14.5858,.5189273,.2840364,.3846282,.4414415,-1.4089125,1.6326851,.5295436,1.9027277,.2965898],[1.04,40.2949,4.58786,14.5246,.5189273,.2840364,.3846282,.4414415,-1.4089125,1.6326851,.5295436,1.9027277,.2965898],[1.06,40.345,4.87863,14.5388,.5189199,.2840329,.3846143,.4414046,-1.4087942,1.6322124,.5307744,1.9024449,.2968514],[1.08,40.3732,5.16903,14.5201,.5189157,.2840308,.3846065,.4413838,-1.4087278,1.6319465,.5314666,1.9022857,.2969984],[1.1,40.3732,5.45822,14.4591,.5189157,.2840308,.3846065,.4413838,-1.4087278,1.6319465,.5314666,1.9022857,.2969984],[1.12,40.5283,5.75083,14.6308,.518908,.2840268,.3846343,.4412675,-1.4083585,1.6302972,.5354556,1.901408,.2978034],[1.14,40.5283,6.04222,14.5695,.518908,.2840268,.3846343,.4412675,-1.4083585,1.6302972,.5354556,1.901408,.2978034],[1.16,40.6665,6.33653,14.7155,.5189033,.2840243,.3846522,.4411626,-1.4080172,1.6288322,.5389924,1.9006231,.2985176],[1.18,40.6665,6.62961,14.6537,.5189033,.2840243,.3846522,.4411626,-1.4080172,1.6288322,.5389924,1.9006231,.2985176],[1.2,40.6665,6.92145,14.5922,.5189033,.2840243,.3846443,.4411626,-1.4080131,1.6288481,.5389723,1.9006231,.2985176],[1.22,40.7434,7.21438,14.6462,.5188995,.2840222,.3846428,.4411031,-1.4078196,1.6280595,.5409092,1.900185,.298913],[1.24,40.7581,7.50651,14.6067,.5188987,.2840217,.3846428,.4410917,-1.4077829,1.6279088,.5412787,1.9001015,.2989882],[1.26,40.8673,7.80069,14.7091,.5188963,.2840206,.3846521,.4410074,-1.4075039,1.6267547,.544059,1.8994784,.2995487],[1.28,40.8673,8.09364,14.6474,.5188963,.2840206,.3846521,.4410074,-1.4075039,1.6267547,.544059,1.8994784,.2995487],[1.3,40.946,8.38772,14.7039,.5188942,.2840192,.3846448,.4409452,-1.4072964,1.625953,.5460247,1.899028,.2999504],[1.32,40.961,8.68101,14.6647,.5188937,.2840189,.3846434,.4409333,-1.4072569,1.6258004,.5463991,1.8989421,.3000268],[1.34,40.961,8.97308,14.6031,.5188937,.2840189,.3846434,.4409333,-1.4072569,1.6258004,.5463991,1.8989421,.3000268],[1.36,41.0464,9.26647,14.6699,.518893,.2840179,.3846321,.4408646,-1.4070253,1.6249315,.5485251,1.8984515,.3004612],[1.38,41.0464,9.55864,14.6084,.518893,.2840179,.3846321,.4408646,-1.4070253,1.6249315,.5485251,1.8984515,.3004612],[1.4,41.0464,9.84958,14.5471,.518893,.2840179,.3846266,.4408646,-1.4070224,1.6249426,.5485112,1.8984515,.3004612],[1.42,41.1304,10.14182,14.6118,.5188934,.2840175,.3846256,.4407969,-1.406796,1.6240646,.5506246,1.8979688,.3008868],[1.44,41.1304,10.43283,14.5505,.5188934,.2840175,.3846256,.4407969,-1.406796,1.6240646,.5506246,1.8979688,.3008868],[1.46,41.177,10.72402,14.5594,.5188926,.2840164,.3846125,.4407581,-1.4066669,1.6236057,.5517662,1.8976995,.3011221],[1.48,41.2033,11.01477,14.5376,.5188921,.2840158,.3846052,.4407362,-1.4065943,1.6233476,.5524084,1.8975479,.3012542],[1.5,41.2033,11.3043,14.4766,.5188921,.2840158,.3846052,.4407362,-1.4065943,1.6233476,.5524084,1.8975479,.3012542],[1.52,41.328,11.59635,14.6027,.518897,.284019,.3846292,.4406377,-1.4062538,1.6219739,.5556128,1.8968307,.3018855],[1.54,41.3518,11.8879,14.5771,.5188978,.2840195,.3846338,.4406188,-1.406189,1.6217124,.5562231,1.8966938,.3020054],[1.56,41.4568,12.18136,14.6734,.5188981,.2840193,.3846317,.4405323,-1.4059008,1.6206128,.558862,1.8960859,.3025327],[1.58,41.4568,12.4736,14.6118,.5188981,.2840193,.3846317,.4405323,-1.4059008,1.6206128,.558862,1.8960859,.3025327],[1.6,41.4568,12.76461,14.5505,.5188981,.2840193,.3846317,.4405323,-1.4059008,1.6206128,.558862,1.8960859,.3025327],[1.62,41.5399,13.05689,14.6139,.5188978,.2840189,.38463,.4404633,-1.4056733,1.6197445,.5609467,1.8956044,.3029482],[1.64,41.5557,13.34841,14.5763,.5188977,.2840188,.3846297,.4404501,-1.40563,1.6195792,.5613437,1.8955126,.3030272],[1.66,41.6558,13.64172,14.6651,.5188967,.2840182,.3846285,.4403666,-1.4053563,1.6185326,.5638551,1.8949315,.3035259],[1.68,41.6558,13.93379,14.6035,.5188967,.2840182,.3846285,.4403666,-1.4053563,1.6185326,.5638551,1.8949315,.3035259],[1.7,41.7363,14.22705,14.663,.5188953,.2840174,.3846275,.440299,-1.4051363,1.617691,.5658757,1.8944629,.3039262],[1.72,41.7517,14.51953,14.6244,.518895,.2840173,.3846273,.4402861,-1.4050944,1.6175308,.5662606,1.8943735,.3040024],[1.74,41.7517,14.8108,14.5631,.518895,.2840173,.3846273,.4402861,-1.4050944,1.6175308,.5662606,1.8943735,.3040024],[1.76,41.818,15.10282,14.6014,.518894,.284017,.3846305,.4402304,-1.4049137,1.6168281,.567935,1.893987,.3043315],[1.78,41.8554,15.39475,14.5961,.5188933,.2840167,.3846323,.440199,-1.4048122,1.616433,.5688767,1.8937694,.3045163],[1.8,41.8554,15.68544,14.5349,.5188933,.2840167,.3846323,.440199,-1.4048122,1.616433,.5688767,1.8937694,.3045163],[1.82,41.9258,15.97703,14.5794,.5188901,.2840139,.3846108,.4401359,-1.404615,1.6157464,.5705875,1.8933559,.3048616],[1.84,41.9258,16.2674,14.5182,.5188901,.2840139,.3846108,.4401359,-1.404615,1.6157464,.5705875,1.8933559,.3048616],[1.86,42.0809,16.56119,14.6898,.5188956,.2840182,.3846411,.4400064,-1.404177,1.6140288,.574559,1.8924504,.305627],[1.88,42.0809,16.85375,14.6281,.5188956,.2840182,.3846411,.4400064,-1.404177,1.6140288,.574559,1.8924504,.305627],[1.9,42.0809,17.14509,14.5667,.5188956,.2840182,.3846411,.4400064,-1.404177,1.6140288,.574559,1.8924504,.305627],[1.92,42.1614,17.43761,14.6262,.5188962,.2840182,.3846373,.4399357,-1.4039467,1.6131856,.576567,1.8919775,.3060204],[1.94,42.1767,17.72937,14.5878,.5188963,.2840181,.3846366,.4399222,-1.4039029,1.6130251,.5769494,1.8918874,.3060952],[1.96,42.2385,18.02176,14.6192,.5188967,.2840182,.3846336,.4398676,-1.4037252,1.6123772,.5784906,1.8915236,.3063963],[1.98,42.2733,18.31396,14.61,.5188969,.2840181,.3846319,.4398367,-1.4036254,1.6120129,.5793574,1.8913187,.3065654],[2,42.2733,18.60493,14.5487,.5188969,.2840181,.3846319,.4398367,-1.4036254,1.6120129,.5793574,1.8913187,.3065654],[2.02,42.4024,18.89855,14.6811,.5189,.2840205,.3846476,.4397246,-1.403255,1.610605,.582631,1.8905592,.3071936],[2.04,42.4024,19.19094,14.6195,.5189,.2840205,.3846476,.4397246,-1.403255,1.610605,.582631,1.8905592,.3071936],[2.06,42.4826,19.48451,14.6783,.5188992,.2840196,.38464,.4396518,-1.4030243,1.6097753,.5846182,1.8900845,.3075805],[2.08,42.4826,19.77684,14.6167,.5188992,.2840196,.38464,.4396518,-1.4030243,1.6097753,.5846182,1.8900845,.3075805],[2.1,42.5659,20.07045,14.6803,.5188985,.2840191,.3846366,.4395764,-1.4027849,1.6089026,.5866934,1.8895909,.3079818],[2.12,42.5659,20.36282,14.6187,.5188985,.2840191,.3846366,.4395764,-1.4027849,1.6089026,.5866934,1.8895909,.3079818],[2.14,42.5818,20.65444,14.5811,.5188983,.2840189,.3846359,.439562,-1.4027394,1.6087364,.5870887,1.8894968,.3080581],[2.16,42.6802,20.94779,14.6674,.518897,.2840182,.384634,.4394724,-1.4024573,1.6077018,.5895434,1.8889128,.3085303],[2.18,42.6802,21.23991,14.6059,.518897,.2840182,.384634,.4394724,-1.4024573,1.6077018,.5895434,1.8889128,.3085303],[2.2,42.6802,21.5308,14.5446,.518897,.2840182,.384634,.4394724,-1.4024573,1.6077018,.5895434,1.8889128,.3085303],[2.22,42.7771,21.82338,14.6288,.518895,.2840171,.3846314,.4393834,-1.4021799,1.6066857,.5919581,1.8883364,.3089937],[2.24,42.7771,22.11472,14.5674,.518895,.2840171,.3846314,.4393834,-1.4021799,1.6066857,.5919581,1.8883364,.3089937],[2.26,42.8466,22.40693,14.6104,.5188907,.2840138,.3846104,.4393165,-1.4019805,1.6060072,.5936367,1.8879209,.3093225],[2.28,42.8466,22.69791,14.5491,.5188907,.2840138,.3846104,.4393165,-1.4019805,1.6060072,.5936367,1.8879209,.3093225],[2.3,42.8466,22.98768,14.488,.5188907,.2840138,.3846104,.4393165,-1.4019805,1.6060072,.5936367,1.8879209,.3093225],[2.32,42.9623,23.27969,14.6007,.5188917,.2840147,.3846166,.4392101,-1.4016414,1.6047619,.596543,1.8872311,.3098731],[2.34,42.9623,23.57048,14.5395,.5188917,.2840147,.3846166,.4392101,-1.4016414,1.6047619,.596543,1.8872311,.3098731],[2.36,43.0789,23.86354,14.6531,.5188929,.2840155,.3846204,.4391016,-1.4012967,1.6035119,.5994609,1.8865347,.3104247],[2.38,43.0789,24.15537,14.5916,.5188929,.2840155,.3846204,.4391016,-1.4012967,1.6035119,.5994609,1.8865347,.3104247],[2.4,43.0789,24.44598,14.5304,.5188929,.2840155,.3846204,.4391016,-1.4012967,1.6035119,.5994609,1.8865347,.3104247],[2.42,43.1603,24.73781,14.5915,.5188942,.2840161,.3846218,.439025,-1.4010532,1.6026391,.6014959,1.886047,.3108085],[2.44,43.1758,25.02888,14.5535,.5188944,.2840162,.3846218,.4390103,-1.4010068,1.6024735,.6018828,1.885954,.3108815],[2.46,43.2221,25.32011,14.5617,.5188934,.284015,.3846096,.4389647,-1.4008677,1.602011,.6030038,1.8856753,.3110973],[2.48,43.2481,25.61091,14.5396,.5188928,.2840143,.3846028,.4389389,-1.4007895,1.601751,.6036343,1.8855184,.3112186],[2.5,43.2481,25.90048,14.4786,.5188928,.2840143,.3846028,.4389389,-1.4007895,1.601751,.6036343,1.8855184,.3112186],[2.52,43.3593,26.19217,14.5846,.5188947,.2840156,.3846088,.4388334,-1.4004555,1.6005481,.6064217,1.8848503,.3117395],[2.54,43.3593,26.48264,14.5234,.5188947,.2840156,.3846088,.4388334,-1.4004555,1.6005481,.6064217,1.8848503,.3117395],[2.56,43.4488,26.77457,14.5966,.5188973,.2840178,.3846255,.4387495,-1.4001869,1.5995502,.6086946,1.8843128,.3121584],[2.58,43.4992,27.06679,14.6108,.5188985,.284019,.384635,.4387021,-1.400036,1.5989892,.6099729,1.88401,.3123934],[2.6,43.4992,27.35778,14.5495,.5188985,.284019,.384635,.4387021,-1.400036,1.5989892,.6099729,1.88401,.3123934],[2.62,43.5723,27.64973,14.5979,.5188952,.284016,.3846121,.4386278,-1.3998165,1.5982702,.6117303,1.8835666,.3127295],[2.64,43.5723,27.94047,14.5367,.5188952,.284016,.3846121,.4386278,-1.3998165,1.5982702,.6117303,1.8835666,.3127295],[2.66,43.6397,28.232,14.5767,.5188948,.284016,.3846136,.4385621,-1.3996145,1.597549,.6134105,1.8831593,.3130411],[2.68,43.6776,28.52345,14.5723,.5188944,.2840158,.3846146,.438525,-1.399501,1.5971434,.6143555,1.8829299,.3132161],[2.7,43.6776,28.81367,14.5112,.5188944,.2840158,.3846146,.438525,-1.399501,1.5971434,.6143555,1.8829299,.3132161],[2.72,43.8133,29.10675,14.6537,.5188952,.2840177,.3846394,.4383944,-1.3990957,1.5956383,.6177916,1.8821097,.3138424],[2.74,43.8133,29.39859,14.5922,.5188952,.2840177,.3846394,.4383944,-1.3990957,1.5956383,.6177916,1.8821097,.3138424],[2.76,43.8765,29.6911,14.6256,.5188937,.2840169,.3846365,.4383311,-1.3989058,1.5949739,.6193532,1.8817257,.3141313],[2.78,43.912,29.98345,14.6175,.5188927,.2840163,.384635,.4382954,-1.398799,1.5946003,.6202316,1.8815094,.3142936],[2.8,43.9916,30.27696,14.6755,.5188925,.284016,.3846307,.4382149,-1.3985541,1.5937587,.6221972,1.8810245,.3146559],[2.82,44.0068,30.5697,14.6367,.5188924,.2840159,.38463,.4381995,-1.3985075,1.5935984,.6225716,1.880932,.3147248],[2.84,44.0068,30.8612,14.5753,.5188924,.2840159,.38463,.4381995,-1.3985075,1.5935984,.6225716,1.880932,.3147248],[2.86,44.1112,31.15461,14.6705,.5188934,.2840161,.384627,.4380935,-1.398183,1.5924853,.6251541,1.8802952,.315198],[2.88,44.1112,31.44679,14.609,.5188934,.2840161,.384627,.4380935,-1.398183,1.5924853,.6251541,1.8802952,.315198],[2.9,44.1112,31.73775,14.5477,.5188934,.2840161,.3846416,.4380935,-1.3981896,1.5924551,.6251909,1.8802952,.315198],[2.92,44.2522,32.0317,14.6979,.5188977,.2840192,.3846445,.437952,-1.3977418,1.590924,.6286968,1.8794352,.3158364],[2.94,44.2522,32.32443,14.6362,.5188977,.2840192,.3846445,.437952,-1.3977418,1.590924,.6286968,1.8794352,.3158364],[2.96,44.286,32.61694,14.6255,.5188958,.2840172,.3846272,.4379148,-1.3976357,1.5906052,.6294899,1.8792264,.3159866],[2.98,44.305,32.90879,14.5927,.5188947,.2840161,.3846174,.4378939,-1.3975761,1.5904259,.6299359,1.879109,.316071],[3,44.305,33.19942,14.5314,.5188947,.2840161,.3846174,.4378939,-1.3975761,1.5904259,.6299359,1.879109,.316071],[3.02,44.4004,33.49169,14.6134,.5188955,.2840164,.384617,.4377953,-1.3972767,1.5894016,.6322986,1.878524,.3164986],[3.04,44.4004,33.78273,14.5521,.5188955,.2840164,.384617,.4377953,-1.3972767,1.5894016,.6322986,1.878524,.3164986],[3.06,44.5078,34.07577,14.6519,.5188961,.2840168,.3846191,.437684,-1.3969402,1.5882437,.6349617,1.8778651,.3169779],[3.08,44.5078,34.36758,14.5904,.5188961,.2840168,.3846191,.437684,-1.3969402,1.5882437,.6349617,1.8778651,.3169779],[3.1,44.5884,34.66058,14.65,.5188959,.2840168,.3846203,.4375997,-1.3966879,1.5873761,.6369597,1.8773692,.3173365],[3.12,44.6038,34.95281,14.6116,.5188958,.2840168,.3846205,.4375837,-1.3966399,1.5872109,.6373403,1.8772747,.3174047],[3.14,44.6038,35.24381,14.5503,.5188958,.2840168,.3846205,.4375837,-1.3966399,1.5872109,.6373403,1.8772747,.3174047],[3.16,44.6758,35.53576,14.5971,.5188926,.2840141,.3846019,.4375051,-1.396415,1.5864882,.6390721,1.8768291,.3177215],[3.18,44.6758,35.82647,14.5359,.5188926,.2840141,.3846019,.4375051,-1.396415,1.5864882,.6390721,1.8768291,.3177215],[3.2,44.6758,36.11597,14.4749,.5188926,.2840141,.3846063,.4375051,-1.3964169,1.5864791,.6390832,1.8768291,.3177215],[3.22,44.7885,36.40763,14.5831,.518892,.2840145,.384612,.4373872,-1.3960632,1.5852562,.6418847,1.8761344,.31822],[3.24,44.7885,36.69807,14.5219,.518892,.2840145,.384612,.4373872,-1.3960632,1.5852562,.6418847,1.8761344,.31822],[3.26,44.8867,36.99024,14.6082,.5188935,.2840164,.3846321,.4372853,-1.3957538,1.5841505,.6443643,1.875529,.3186538],[3.28,44.942,37.28283,14.6297,.5188941,.2840174,.3846436,.4372277,-1.3955799,1.5835289,.6457589,1.8751879,.318897],[3.3,45.024,37.57665,14.6911,.5188944,.2840174,.3846412,.4371389,-1.3953162,1.5826506,.6477768,1.8746795,.3192545],[3.32,45.0396,37.86971,14.6529,.5188944,.2840174,.3846407,.4371219,-1.395266,1.5824833,.6481612,1.8745825,.3193225],[3.34,45.0396,38.16154,14.5914,.5188944,.2840174,.3846407,.4371219,-1.395266,1.5824833,.6481612,1.8745825,.3193225],[3.36,45.0798,38.45335,14.5904,.5188927,.2840155,.3846244,.437076,-1.3951364,1.5820918,.6491096,1.8743317,.3194953],[3.38,45.1024,38.74461,14.563,.5188917,.2840144,.3846153,.4370501,-1.3950635,1.5818717,.6496431,1.8741904,.3195923],[3.4,45.1482,39.03602,14.5707,.5188926,.2840148,.3846158,.4370002,-1.3949141,1.5813735,.6507768,1.8739054,.3197913],[3.42,45.2066,39.32796,14.597,.5188935,.2840152,.384616,.4369365,-1.3947238,1.580741,.6522178,1.8735422,.3200441],[3.44,45.2933,39.62127,14.6657,.5188966,.2840176,.3846304,.4368435,-1.3944404,1.5797644,.6543942,1.8730037,.3204199],[3.46,45.3421,39.91482,14.6773,.5188981,.2840188,.3846386,.436791,-1.3942811,1.5792152,.6556183,1.8727004,.3206307],[3.48,45.3421,40.20713,14.6157,.5188981,.2840188,.3846386,.436791,-1.3942811,1.5792152,.6556183,1.8727004,.3206307],[3.5,45.3977,40.49989,14.6377,.518896,.2840166,.3846202,.4367267,-1.3941003,1.5786624,.6569394,1.8723517,.320867],[3.52,45.4083,40.79173,14.5921,.5188956,.2840162,.3846167,.4367145,-1.3940659,1.5785572,.657191,1.8722853,.320912],[3.54,45.4083,41.08235,14.5309,.5188956,.2840162,.3846167,.4367145,-1.3940659,1.5785572,.657191,1.8722853,.320912],[3.56,45.5093,41.37477,14.6212,.5188963,.2840168,.3846209,.4366028,-1.3937365,1.5774551,.659689,1.8716547,.3213442],[3.58,45.5093,41.66597,14.5599,.5188963,.2840168,.3846209,.4366028,-1.3937365,1.5774551,.659689,1.8716547,.3213442],[3.6,45.6068,41.95887,14.6449,.5188964,.284017,.3846247,.4364943,-1.3934187,1.5763924,.6620997,1.8710446,.3217599],[3.62,45.6068,42.25054,14.5835,.5188964,.284017,.3846255,.4364943,-1.3934191,1.5763908,.6621015,1.8710446,.3217599],[3.64,45.6254,42.54154,14.5502,.5188963,.284017,.3846255,.4364736,-1.3933583,1.5761901,.6625588,1.8709283,.3218389],[3.66,45.7207,42.83418,14.632,.5188951,.2840165,.3846264,.4363663,-1.3930484,1.5751603,.6649058,1.8703306,.3222428],[3.68,45.7207,43.12559,14.5706,.5188951,.2840165,.3846264,.4363663,-1.3930484,1.5751603,.6649058,1.8703306,.3222428],[3.7,45.7207,43.41578,14.5094,.5188951,.2840165,.384629,.4363663,-1.3930495,1.575155,.6649122,1.8703306,.3222428],[3.72,45.8156,43.7076,14.5908,.5188936,.284016,.384629,.4362592,-1.3927402,1.574132,.6672456,1.8697347,.3226434],[3.74,45.8337,43.99873,14.5567,.5188932,.2840158,.3846295,.4362387,-1.3926816,1.5739362,.6676912,1.8696211,.3227196],[3.76,45.953,44.29222,14.6743,.5188935,.2840162,.3846331,.436103,-1.3922869,1.5726355,.6706312,1.8688709,.3232202],[3.78,45.953,44.58447,14.6128,.5188935,.2840162,.3846331,.436103,-1.3922869,1.5726355,.6706312,1.8688709,.3232202],[3.8,45.953,44.8755,14.5514,.5188935,.2840162,.3846331,.436103,-1.3922869,1.5726355,.6706312,1.8688709,.3232202],[3.82,46.0534,45.16832,14.6409,.518894,.2840163,.3846326,.4359874,-1.3919515,1.5715469,.6730959,1.8682377,.3236392],[3.84,46.0534,45.45991,14.5794,.518894,.2840163,.3846326,.4359874,-1.3919515,1.5715469,.6730959,1.8682377,.3236392],[3.86,46.1836,45.75417,14.7134,.5188978,.2840193,.3846506,.4358395,-1.3915119,1.570082,.6763406,1.867417,.3241821],[3.88,46.1836,46.04721,14.6517,.5188978,.2840193,.3846506,.4358395,-1.3915119,1.570082,.6763406,1.867417,.3241821],[3.9,46.2363,46.34059,14.6691,.5188957,.2840168,.3846301,.4357748,-1.3913348,1.5695629,.6775781,1.8670819,.3243971],[3.92,46.2363,46.63274,14.6075,.5188957,.2840168,.3846301,.4357748,-1.3913348,1.5695629,.6775781,1.8670819,.3243971],[3.94,46.2463,46.92396,14.5613,.5188953,.2840164,.3846262,.4357625,-1.3913011,1.5694641,.6778138,1.8670181,.324438],[3.96,46.378,47.21791,14.6975,.5188988,.284019,.3846423,.4356108,-1.3908537,1.5679875,.6810852,1.8661855,.3249819],[3.98,46.378,47.51063,14.6358,.5188988,.284019,.3846423,.4356108,-1.3908537,1.5679875,.6810852,1.8661855,.3249819],[4,46.45,47.80428,14.6823,.5188981,.2840182,.3846353,.4355248,-1.39061,1.5672224,.6828318,1.8657278,.325276],[4.02,46.4637,48.0971,14.6413,.5188979,.284018,.3846339,.4355083,-1.3905636,1.5670767,.6831645,1.8656405,.3253319],[4.04,46.4637,48.3887,14.5799,.5188979,.284018,.3846339,.4355083,-1.3905636,1.5670767,.6831645,1.8656405,.3253319],[4.06,46.5029,48.68025,14.5774,.5188958,.2840159,.3846183,.4354593,-1.3904318,1.5666922,.6840831,1.8653899,.3254898],[4.08,46.5249,48.97123,14.5493,.5188946,.2840147,.3846095,.4354317,-1.3903577,1.5664759,.6845998,1.8652489,.3255785],[4.1,46.6622,49.26511,14.6939,.5188971,.2840177,.3846355,.4352727,-1.3898916,1.5649159,.6880288,1.8643783,.3261397],[4.12,46.6884,49.55854,14.6715,.5188975,.2840182,.3846405,.4352423,-1.3898029,1.5646189,.6886819,1.8642123,.3262462],[4.14,46.6884,49.85074,14.6099,.5188975,.2840182,.3846405,.4352423,-1.3898029,1.5646189,.6886819,1.8642123,.3262462],[4.16,46.7272,50.14288,14.6068,.5188948,.2840159,.3846252,.4351931,-1.3896728,1.5642389,.689591,1.8639632,.326401],[4.18,46.749,50.43444,14.5782,.5188932,.2840145,.3846165,.4351654,-1.3895997,1.5640252,.6901023,1.863823,.3264879],[4.2,46.749,50.72478,14.5171,.5188932,.2840145,.3846177,.4351654,-1.3896002,1.5640227,.6901052,1.863823,.3264879],[4.22,46.8488,51.0169,14.6057,.5188915,.2840138,.3846179,.4350455,-1.3892626,1.5629401,.6925455,1.8631863,.3268897],[4.24,46.8488,51.30779,14.5444,.5188915,.2840138,.3846322,.4350455,-1.3892684,1.5629101,.6925814,1.8631863,.3268897],[4.26,46.9805,51.6014,14.6807,.5188934,.2840163,.3846404,.4348896,-1.3888103,1.5614475,.6958231,1.8623468,.3274198],[4.28,46.9805,51.89378,14.6191,.5188934,.2840163,.3846404,.4348896,-1.3888103,1.5614475,.6958231,1.8623468,.3274198],[4.3,47.0393,52.1867,14.6458,.5188918,.2840142,.3846231,.4348149,-1.3886069,1.5608504,.6972132,1.8619687,.3276514],[4.32,47.0505,52.47872,14.6012,.5188915,.2840138,.3846199,.4348007,-1.3885681,1.5607367,.6974779,1.8618967,.3276954],[4.34,47.0505,52.76952,14.5399,.5188915,.2840138,.3846199,.4348007,-1.3885681,1.5607367,.6974779,1.8618967,.3276954],[4.36,47.1844,53.06311,14.6796,.5188963,.2840176,.3846407,.43464,-1.3880968,1.5592122,.7008042,1.8610401,.3282292],[4.38,47.1844,53.35547,14.618,.5188963,.2840176,.3846407,.43464,-1.3880968,1.5592122,.7008042,1.8610401,.3282292],[4.4,47.2713,53.64921,14.6868,.518897,.2840176,.3846372,.4345321,-1.3877917,1.5582692,.7029149,1.8604819,.3285711],[4.42,47.2878,53.94221,14.65,.5188971,.2840176,.3846366,.4345115,-1.3877337,1.5580896,.7033169,1.8603755,.328636],[4.44,47.2878,54.23398,14.5885,.5188971,.2840176,.3846366,.4345115,-1.3877337,1.5580896,.7033169,1.8603755,.328636],[4.46,47.402,54.52794,14.6984,.5188994,.2840193,.3846466,.4343715,-1.3873312,1.5568115,.7061281,1.8596422,.329085],[4.48,47.402,54.82068,14.6367,.5188994,.2840193,.3846466,.4343715,-1.3873312,1.5568115,.7061281,1.8596422,.329085],[4.5,47.4692,55.1142,14.676,.5188984,.2840182,.384638,.434286,-1.3870957,1.556099,.707743,1.8592084,.329346],[4.52,47.4819,55.40687,14.6336,.5188982,.284018,.3846364,.4342697,-1.3870509,1.5559633,.7080506,1.8591257,.3293956],[4.54,47.4819,55.69831,14.5722,.5188982,.284018,.3846364,.4342697,-1.3870509,1.5559633,.7080506,1.8591257,.3293956],[4.56,47.5828,55.99156,14.6622,.5188979,.2840178,.3846363,.4341431,-1.3866963,1.5548598,.7105085,1.8584749,.3297877],[4.58,47.5828,56.28357,14.6007,.5188979,.2840178,.3846363,.4341431,-1.3866963,1.5548598,.7105085,1.8584749,.3297877],[4.6,47.6257,56.57564,14.6036,.5188974,.2840175,.3846341,.4340889,-1.3865456,1.5543967,.7115464,1.8581981,.3299534],[4.62,47.6802,56.86813,14.6241,.5188966,.284017,.3846337,.4340198,-1.3863549,1.5538027,.712873,1.8578455,.3301639],[4.64,47.6802,57.15938,14.5627,.5188966,.284017,.3846337,.4340198,-1.3863549,1.5538027,.712873,1.8578455,.3301639],[4.66,47.7753,57.45226,14.644,.5188944,.2840156,.3846294,.4338986,-1.3860224,1.5527775,.7151735,1.8572304,.3305289],[4.68,47.7753,57.74391,14.5826,.5188944,.2840156,.3846294,.4338986,-1.3860224,1.5527775,.7151735,1.8572304,.3305289],[4.7,47.7753,58.03434,14.5214,.5188944,.2840156,.3846294,.4338986,-1.3860224,1.5527775,.7151735,1.8572304,.3305289],[4.72,47.8736,58.3265,14.6078,.5188919,.2840143,.3846277,.433773,-1.3856786,1.5517108,.7175596,1.8565935,.3309053],[4.74,47.8736,58.61743,14.5465,.5188919,.2840143,.3846277,.433773,-1.3856786,1.5517108,.7175596,1.8565935,.3309053],[4.76,47.9465,58.90932,14.5948,.518889,.2840113,.3846073,.4336758,-1.3854207,1.5509659,.719279,1.8561181,.3311803],[4.78,47.9465,59.19999,14.5335,.518889,.2840113,.3846073,.4336758,-1.3854207,1.5509659,.719279,1.8561181,.3311803],[4.8,48.0413,59.49228,14.6146,.518891,.2840127,.3846132,.433555,-1.3850778,1.5499053,.7215998,1.8555033,.3315412],[4.82,48.0413,59.78335,14.5533,.518891,.2840127,.3846132,.433555,-1.3850778,1.5499053,.7215998,1.8555033,.3315412],[4.84,48.0594,60.07374,14.5193,.5188913,.2840129,.3846144,.4335319,-1.3850125,1.5497034,.7220418,1.8553861,.3316098],[4.86,48.1341,60.36514,14.5704,.5188932,.2840141,.384619,.4334361,-1.3847404,1.5488657,.7238708,1.8549007,.331893],[4.88,48.1762,60.65659,14.5723,.518894,.2840147,.3846217,.433382,-1.3845874,1.5483947,.7248996,1.8546274,.3320518],[4.9,48.1762,60.94681,14.5111,.518894,.2840147,.3846217,.433382,-1.3845874,1.5483947,.7248996,1.8546274,.3320518],[4.92,48.3204,61.24014,14.6664,.5188985,.2840185,.3846436,.4331982,-1.3840601,1.5467441,.7284602,1.8536903,.3325961],[4.94,48.3204,61.53224,14.6049,.5188985,.2840185,.3846436,.4331982,-1.3840601,1.5467441,.7284602,1.8536903,.3325961],[4.96,48.3821,61.82496,14.6361,.5188955,.284015,.3846181,.4331125,-1.3838383,1.5461328,.7298902,1.8532847,.3328223],[4.98,48.3821,62.11645,14.5747,.5188955,.284015,.3846181,.4331125,-1.3838383,1.5461328,.7298902,1.8532847,.3328223],[5,48.4666,62.40925,14.6401,.518896,.2840153,.3846196,.4330017,-1.3835304,1.5451977,.7319434,1.8527332,.3331365],[5.02,48.4827,62.70131,14.6028,.518896,.2840153,.3846199,.4329805,-1.3834718,1.5450196,.7323344,1.8526281,.3331962],[5.04,48.4827,62.99214,14.5415,.518896,.2840153,.3846199,.4329805,-1.3834718,1.5450196,.7323344,1.8526281,.3331962],[5.06,48.5574,63.28399,14.5923,.5188934,.2840126,.3846019,.4328784,-1.3832023,1.544247,.7340958,1.852138,.3334694],[5.08,48.5574,63.57461,14.5311,.5188934,.2840126,.3846019,.4328784,-1.3832023,1.544247,.7340958,1.852138,.3334694],[5.1,48.5574,63.86401,14.4702,.5188934,.2840126,.3846099,.4328784,-1.3832053,1.54423,.7341158,1.852138,.3334694],[5.12,48.6709,64.1556,14.5796,.5188937,.2840135,.3846114,.4327296,-1.3827883,1.5429721,.7368726,1.8513958,.3338889],[5.14,48.6709,64.44597,14.5185,.5188937,.2840135,.3846114,.4327296,-1.3827883,1.5429721,.7368726,1.8513958,.3338889],[5.16,48.7879,64.73863,14.6329,.5188924,.2840132,.3846162,.4325744,-1.3823632,1.5416745,.7397176,1.8506295,.3343178],[5.18,48.7879,65.03006,14.5715,.5188924,.2840132,.3846162,.4325744,-1.3823632,1.5416745,.7397176,1.8506295,.3343178],[5.2,48.7879,65.32027,14.5103,.5188924,.2840132,.3846197,.4325744,-1.3823645,1.5416672,.7397262,1.8506295,.3343178],[5.22,48.8896,65.6123,14.6017,.518891,.2840129,.3846204,.4324389,-1.3819932,1.5405476,.742187,1.8499629,.3346882],[5.24,48.8896,65.90311,14.5405,.518891,.2840129,.3846204,.4324389,-1.3819932,1.5405476,.742187,1.8499629,.3346882],[5.26,48.9597,66.1948,14.5845,.5188911,.284013,.3846206,.4323444,-1.3817338,1.5397723,.743884,1.8495021,.3349422],[5.28,48.9991,66.48645,14.5824,.518891,.2840129,.3846207,.4322911,-1.3815879,1.5393363,.7448384,1.8492428,.3350847],[5.3,48.9991,66.77688,14.5213,.518891,.2840129,.3846207,.4322911,-1.3815879,1.5393363,.7448384,1.8492428,.3350847],[5.32,49.1099,67.0694,14.6263,.5188949,.2840162,.3846381,.4321444,-1.3811704,1.5380598,.747563,1.8485158,.335486],[5.34,49.131,67.36133,14.5966,.5188955,.2840167,.3846414,.4321163,-1.3810909,1.5378167,.748082,1.8483772,.3355622],[5.36,49.1942,67.65393,14.63,.518896,.2840166,.3846361,.4320294,-1.3808527,1.5371281,.7495959,1.8479602,.3357876],[5.38,49.2297,67.94637,14.6219,.5188962,.2840165,.3846361,.4319805,-1.3807199,1.5367345,.7504548,1.8477255,.3359142],[5.4,49.2297,68.23758,14.5606,.5188962,.2840165,.3846316,.4319805,-1.3807183,1.536744,.7504437,1.8477255,.3359142],[5.42,49.3054,68.52984,14.6129,.5188965,.2840162,.3846316,.4318758,-1.3804352,1.5359061,.7522716,1.8472254,.3361826],[5.44,49.3199,68.82131,14.5732,.5188965,.2840161,.3846308,.4318559,-1.380381,1.5357483,.7526177,1.8471301,.3362337],[5.46,49.4012,69.11399,14.634,.5188983,.2840177,.3846394,.4317457,-1.3800729,1.5348217,.7546048,1.8465936,.3365231],[5.48,49.447,69.40681,14.6412,.5188991,.2840185,.3846443,.4316835,-1.3798998,1.5343007,.7557224,1.8462916,.3366854],[5.5,49.5298,69.70089,14.7039,.5188987,.284018,.3846413,.4315682,-1.379588,1.5333907,.757713,1.845743,.3369761],[5.52,49.5456,69.9942,14.6658,.5188986,.2840179,.3846407,.4315462,-1.3795287,1.5332174,.7580922,1.8456385,.3370314],[5.54,49.5456,70.28629,14.6043,.5188986,.2840179,.3846407,.4315462,-1.3795287,1.5332174,.7580922,1.8456385,.3370314],[5.56,49.5874,70.5784,14.6056,.5188963,.2840155,.3846255,.431485,-1.3793736,1.5327966,.7590591,1.8453599,.337175],[5.58,49.6109,70.86999,14.5796,.518895,.2840141,.3846169,.4314505,-1.3792865,1.53256,.7596029,1.8452031,.3372556],[5.6,49.6109,71.16036,14.5184,.518895,.2840141,.3846169,.4314505,-1.3792865,1.53256,.7596029,1.8452031,.3372556],[5.62,49.7438,71.45349,14.6566,.5188964,.2840168,.3846402,.4312699,-1.3787836,1.5310266,.7628668,1.8443247,.3377221],[5.64,49.7438,71.7454,14.5951,.5188964,.2840168,.3846402,.4312699,-1.3787836,1.5310266,.7628668,1.8443247,.3377221],[5.66,49.8636,72.03966,14.7134,.5188957,.2840179,.3846551,.4311049,-1.3783321,1.5296635,.7657898,1.8435312,.3381387],[5.68,49.8636,72.3327,14.6516,.5188957,.2840179,.3846551,.4311049,-1.3783321,1.5296635,.7657898,1.8435312,.3381387],[5.7,49.8636,72.6245,14.5902,.5188957,.2840179,.3846551,.4311049,-1.3783321,1.5296635,.7657898,1.8435312,.3381387],[5.72,49.9524,72.91774,14.6621,.5188937,.2840161,.3846456,.4309775,-1.3779958,1.5287043,.7679034,1.8429391,.3384423],[5.74,49.9524,73.20975,14.6006,.5188937,.2840161,.3846526,.4309775,-1.3779982,1.5286893,.7679209,1.8429391,.3384423],[5.76,50.0742,73.50419,14.7217,.5188962,.2840182,.3846566,.4308072,-1.3775249,1.5273172,.7708622,1.8421301,.3388601],[5.78,50.0742,73.79739,14.66,.5188962,.2840182,.3846566,.4308072,-1.3775249,1.5273172,.7708622,1.8421301,.3388601],[5.8,50.1221,74.09079,14.6703,.518894,.284015,.3846342,.4307341,-1.377342,1.5268431,.7719567,1.8418075,.3390192],[5.82,50.1221,74.38297,14.6088,.518894,.284015,.3846342,.4307341,-1.377342,1.5268431,.7719567,1.8418075,.3390192],[5.84,50.1313,74.67419,14.5612,.5188935,.2840144,.3846299,.4307202,-1.3773072,1.5267528,.7721651,1.8417461,.3390494],[5.86,50.1965,74.96615,14.5978,.5188948,.2840151,.3846309,.4306273,-1.377053,1.5260208,.7737362,1.8413113,.3392705],[5.88,50.2332,75.25798,14.5915,.5188953,.2840154,.3846315,.4305749,-1.3769101,1.5256092,.7746199,1.8410666,.3393945],[5.9,50.2332,75.54858,14.5303,.5188953,.2840154,.3846315,.4305749,-1.3769101,1.5256092,.7746199,1.8410666,.3393945],[5.92,50.3465,75.84137,14.6392,.518897,.2840163,.3846334,.4304126,-1.3764677,1.5243369,.7773494,1.8403098,.3397762],[5.94,50.3465,76.13292,14.5777,.518897,.2840163,.3846334,.4304126,-1.3764677,1.5243369,.7773494,1.8403098,.3397762],[5.96,50.4137,76.42527,14.6173,.5188945,.284013,.3846112,.4303109,-1.3762095,1.5236476,.7789054,1.8398576,.3399971],[5.98,50.4137,76.71639,14.556,.5188945,.284013,.3846112,.4303109,-1.3762095,1.5236476,.7789054,1.8398576,.3399971],[6,50.4137,77.00628,14.4949,.5188945,.284013,.3846112,.4303109,-1.3762095,1.5236476,.7789054,1.8398576,.3399971],[6.02,50.5207,77.29817,14.5943,.5188954,.2840139,.3846167,.4301574,-1.3757922,1.5224394,.7814874,1.8391427,.3403542],[6.04,50.5207,77.58883,14.5331,.5188954,.2840139,.3846167,.4301574,-1.3757922,1.5224394,.7814874,1.8391427,.3403542],[6.06,50.5926,77.88043,14.5799,.5188954,.2840142,.3846194,.4300535,-1.3755118,1.5216302,.783221,1.8386611,.3405931],[6.08,50.6331,78.17202,14.5794,.5188953,.2840142,.3846209,.4299949,-1.3753542,1.5211752,.7841961,1.83839,.3407271],[6.1,50.6331,78.46239,14.5183,.5188953,.2840142,.3846387,.4299949,-1.3753603,1.5211368,.7842406,1.83839,.3407271],[6.12,50.7661,78.75552,14.6567,.5188962,.2840166,.3846421,.4298053,-1.3748342,1.5196369,.7874411,1.8375006,.3411682],[6.14,50.7661,79.04742,14.5952,.5188962,.2840166,.3846421,.4298053,-1.3748342,1.5196369,.7874411,1.8375006,.3411682],[6.16,50.8602,79.34092,14.675,.5188939,.2840155,.3846409,.4296668,-1.3744695,1.5185948,.789693,1.8368682,.3414753],[6.18,50.8602,79.63319,14.6134,.5188939,.2840155,.3846409,.4296668,-1.3744695,1.5185948,.789693,1.8368682,.3414753],[6.2,50.9371,79.92653,14.6672,.5188925,.2840144,.3846369,.4295526,-1.3741693,1.5177496,.7915226,1.8363511,.3417242],[6.22,50.9371,80.21865,14.6057,.5188925,.2840144,.3846369,.4295526,-1.3741693,1.5177496,.7915226,1.8363511,.3417242],[6.24,50.9517,80.50998,14.5664,.5188922,.2840142,.3846361,.4295309,-1.3741122,1.5175887,.7918711,1.8362525,.3417715],[6.26,51.0347,80.80257,14.6296,.5188942,.2840158,.3846433,.4294096,-1.3737797,1.5166364,.7938789,1.8356948,.3420411],[6.28,51.0815,81.09533,14.6382,.5188952,.2840166,.3846475,.4293413,-1.3735928,1.5161009,.7950082,1.8353809,.3421922],[6.3,51.1804,81.38984,14.7251,.5188975,.2840182,.3846533,.4291954,-1.3731948,1.5149722,.797392,1.834715,.3425103],[6.32,51.1992,81.68367,14.6915,.5188978,.2840185,.3846545,.4291675,-1.373119,1.5147573,.797846,1.834588,.3425707],[6.34,51.1992,81.97626,14.6299,.5188978,.2840185,.3846545,.4291675,-1.373119,1.5147573,.797846,1.834588,.3425707],[6.36,51.254,82.26927,14.6505,.5188979,.2840179,.3846491,.4290845,-1.3728999,1.5141568,.7991411,1.8342181,.3427441],[6.38,51.2847,82.56198,14.6352,.5188978,.2840176,.3846461,.4290377,-1.3727767,1.5138191,.7998696,1.8340099,.3428414],[6.4,51.3652,82.85587,14.6944,.5188982,.2840174,.3846423,.4289161,-1.3724534,1.5129246,.8017844,1.833466,.3430957],[6.42,51.3806,83.14898,14.6557,.5188982,.2840173,.3846416,.4288929,-1.3723919,1.5127543,.8021491,1.8333623,.343144],[6.44,51.3806,83.44086,14.5942,.5188982,.2840173,.3846416,.4288929,-1.3723919,1.5127543,.8021491,1.8333623,.343144],[6.46,51.478,83.73444,14.679,.5188983,.2840171,.3846395,.4287455,-1.3720004,1.5116655,.804473,1.8327032,.3434505],[6.48,51.478,84.02679,14.6175,.5188983,.2840171,.3846395,.4287455,-1.3720004,1.5116655,.804473,1.8327032,.3434505],[6.5,51.478,84.31792,14.5561,.5188983,.2840171,.3846395,.4287455,-1.3720004,1.5116655,.804473,1.8327032,.3434505],[6.52,51.5816,84.61092,14.6502,.5188977,.2840165,.3846364,.4285882,-1.3715851,1.510513,.8069375,1.8320022,.3437739],[6.54,51.5816,84.9027,14.5887,.5188977,.2840165,.3846364,.4285882,-1.3715851,1.510513,.8069375,1.8320022,.3437739],[6.56,51.7057,85.19697,14.7135,.5188984,.2840184,.384652,.4284033,-1.3710842,1.5090792,.809941,1.8311637,.3441628],[6.58,51.7057,85.49,14.6518,.5188984,.2840184,.384652,.4284033,-1.3710842,1.5090792,.809941,1.8311637,.3441628],[6.6,51.7057,85.78181,14.5903,.5188984,.2840184,.3846451,.4284033,-1.371082,1.5090942,.8099238,1.8311637,.3441628],[6.62,51.7803,86.07462,14.6408,.5188962,.2840167,.3846451,.4282879,-1.3707869,1.5082645,.8117012,1.8306572,.3443919],[6.64,51.7945,86.36664,14.6007,.5188958,.2840163,.3846438,.4282659,-1.3707303,1.5081093,.8120365,1.8305607,.3444354],[6.66,51.8538,86.6592,14.6283,.5188944,.2840154,.3846411,.4281745,-1.3704926,1.5074532,.813443,1.8301579,.3446172],[6.68,51.8871,86.95154,14.6169,.5188936,.2840149,.3846396,.428123,-1.3703589,1.5070843,.8142341,1.8299313,.3447191],[6.7,51.9933,87.24583,14.7146,.5188948,.2840165,.3846503,.4279624,-1.3699249,1.5058606,.8167925,1.8292118,.3450453],[6.72,52.0135,87.53949,14.6832,.518895,.2840168,.3846524,.4279317,-1.3698422,1.5056275,.8172798,1.8290747,.3451072],[6.74,52.0686,87.83358,14.7042,.5188952,.2840164,.3846481,.4278456,-1.3696158,1.5050162,.8185826,1.8286992,.3452736],[6.76,52.0996,88.12736,14.6889,.5188952,.2840162,.3846458,.427797,-1.3694884,1.5046725,.8193154,1.8284879,.3453669],[6.78,52.0996,88.4199,14.6273,.5188952,.2840162,.3846458,.427797,-1.3694884,1.5046725,.8193154,1.8284879,.3453669],[6.8,52.0996,88.71122,14.5659,.5188952,.2840162,.3846458,.427797,-1.3694884,1.5046725,.8193154,1.8284879,.3453669],[6.82,52.1689,89.0034,14.6086,.5188935,.2840132,.3846243,.4276845,-1.3692061,1.503949,.8209086,1.8280135,.3455714],[6.84,52.1689,89.29434,14.5473,.5188935,.2840132,.3846243,.4276845,-1.3692061,1.503949,.8209086,1.8280135,.3455714],[6.86,52.2379,89.58614,14.5898,.5188946,.2840137,.3846246,.4275773,-1.3689198,1.503167,.8225535,1.8275434,.3457788],[6.88,52.2768,89.87787,14.5867,.5188951,.2840139,.3846248,.4275168,-1.3687588,1.5027272,.8234787,1.8272788,.345895],[6.9,52.2768,90.16838,14.5255,.5188951,.2840139,.3846398,.4275168,-1.3687636,1.5026942,.8235164,1.8272788,.345895],[6.92,52.3861,90.46095,14.6285,.5188981,.2840168,.3846398,.4273497,-1.3683021,1.501448,.8261217,1.8265352,.3462239],[6.94,52.407,90.75292,14.5983,.5188986,.2840173,.3846427,.4273178,-1.3682152,1.5012044,.8266251,1.8263935,.3462863],[6.96,52.4667,91.04545,14.6266,.5188984,.2840169,.3846395,.4272234,-1.3679684,1.500539,.8280369,1.8259855,.3464624],[6.98,52.5003,91.33776,14.6156,.5188981,.2840165,.3846377,.4271702,-1.3678297,1.5001648,.828831,1.8257558,.3465611],[7,52.5003,91.62885,14.5542,.5188981,.2840165,.3846377,.4271702,-1.3678297,1.5001648,.828831,1.8257558,.3465611],[7.02,52.6271,91.92251,14.6832,.5188992,.2840184,.3846505,.4269736,-1.367302,1.4986982,.8318791,1.8248912,.3469361],[7.04,52.6271,92.21494,14.6216,.5188992,.2840184,.3846505,.4269736,-1.367302,1.4986982,.8318791,1.8248912,.3469361],[7.06,52.7067,92.50853,14.6794,.5188972,.2840166,.3846426,.4268459,-1.366975,1.4978248,.8337468,1.8243462,.3471663],[7.08,52.7067,92.80089,14.6178,.5188972,.2840166,.3846426,.4268459,-1.366975,1.4978248,.8337468,1.8243462,.3471663],[7.1,52.7067,93.09202,14.5565,.5188972,.2840166,.3846426,.4268459,-1.366975,1.4978248,.8337468,1.8243462,.3471663],[7.12,52.7768,93.38403,14.6006,.5188933,.2840126,.3846223,.4267296,-1.3666898,1.497093,.8353578,1.8238634,.3473656],[7.14,52.7768,93.67482,14.5393,.5188933,.2840126,.3846223,.4267296,-1.3666898,1.497093,.8353578,1.8238634,.3473656],[7.16,52.9203,93.96868,14.6933,.5188942,.2840157,.3846473,.4265075,-1.3660894,1.4954063,.8388288,1.8228842,.3477845],[7.18,52.9203,94.26132,14.6317,.5188942,.2840157,.3846473,.4265075,-1.3660894,1.4954063,.8388288,1.8228842,.3477845],[7.2,52.9999,94.55511,14.6895,.518894,.284015,.3846421,.4263789,-1.3657553,1.494519,.8407028,1.8223379,.348011],[7.22,53.015,94.84812,14.6506,.5188939,.2840148,.3846411,.4263544,-1.3656917,1.4943501,.8410597,1.8222338,.348054],[7.24,53.015,95.1399,14.5891,.5188939,.2840148,.3846411,.4263544,-1.3656917,1.4943501,.8410597,1.8222338,.348054],[7.26,53.0763,95.43229,14.6198,.5188946,.284015,.3846395,.4262558,-1.3654314,1.4936572,.8425099,1.8218131,.3482282],[7.28,53.1108,95.7245,14.6101,.5188949,.2840151,.3846395,.4262003,-1.3652853,1.4932656,.8433277,1.8215763,.3483258],[7.3,53.1108,96.01547,14.5488,.5188949,.2840151,.3846395,.4262003,-1.3652853,1.4932656,.8433277,1.8215763,.3483258],[7.32,53.1904,96.30761,14.607,.5188936,.2840123,.3846199,.4260671,-1.3649504,1.4924152,.8451628,1.8210269,.3485464],[7.34,53.1904,96.59853,14.5458,.5188936,.2840123,.3846199,.4260671,-1.3649504,1.4924152,.8451628,1.8210269,.3485464],[7.36,53.272,96.89067,14.607,.5188952,.2840135,.3846241,.4259364,-1.3646011,1.4914748,.8471079,1.8204668,.3487766],[7.38,53.3179,97.18296,14.6145,.518896,.2840141,.3846265,.4258627,-1.3644048,1.490946,.8482019,1.8201515,.3489056],[7.4,53.3179,97.47402,14.5532,.518896,.2840141,.3846265,.4258627,-1.3644048,1.490946,.8482019,1.8201515,.3489056],[7.42,53.4378,97.76746,14.6718,.5188989,.2840172,.3846436,.4256725,-1.3638892,1.4895346,.8510866,1.8193292,.3492429],[7.44,53.4378,98.05966,14.6102,.5188989,.2840172,.3846436,.4256725,-1.3638892,1.4895346,.8510866,1.8193292,.3492429],[7.46,53.5303,98.35341,14.6875,.5188979,.2840159,.3846363,.4255199,-1.3634968,1.4885058,.853255,1.8186915,.3494967],[7.48,53.5303,98.64593,14.6259,.5188979,.2840159,.3846363,.4255199,-1.3634968,1.4885058,.853255,1.8186915,.3494967],[7.5,53.6423,98.94058,14.7324,.5188984,.2840173,.3846463,.4253393,-1.363017,1.4872066,.8559315,1.8179209,.3498063],[7.52,53.6637,99.23463,14.7025,.5188984,.2840175,.3846482,.4253049,-1.3629256,1.4869592,.8564412,1.817774,.3498651],[7.54,53.6637,99.52745,14.6409,.5188984,.2840175,.3846482,.4253049,-1.3629256,1.4869592,.8564412,1.817774,.3498651],[7.56,53.7396,99.82131,14.6932,.5188966,.284016,.3846423,.4251787,-1.3626039,1.4861161,.8582199,1.8172495,.3500704],[7.58,53.7396,100.11394,14.6316,.5188966,.284016,.3846423,.4251787,-1.3626039,1.4861161,.8582199,1.8172495,.3500704],[7.6,53.7396,100.40535,14.5702,.5188966,.284016,.3846423,.4251787,-1.3626039,1.4861161,.8582199,1.8172495,.3500704],[7.62,53.8384,100.69849,14.6571,.5188942,.2840145,.3846392,.4250151,-1.3621845,1.4850069,.8605462,1.8165669,.3503372],[7.64,53.8384,100.9904,14.5956,.5188942,.2840145,.3846392,.4250151,-1.3621845,1.4850069,.8605462,1.8165669,.3503372],[7.66,53.902,101.28299,14.6296,.5188905,.2840102,.3846168,.4249043,-1.3619182,1.4843509,.861986,1.816125,.3505029],[7.68,53.902,101.57436,14.5682,.5188905,.2840102,.3846168,.4249043,-1.3619182,1.4843509,.861986,1.816125,.3505029],[7.7,53.902,101.8645,14.5071,.5188905,.2840102,.3846168,.4249043,-1.3619182,1.4843509,.861986,1.816125,.3505029],[7.72,53.9978,102.15629,14.5897,.5188909,.2840106,.3846184,.4247461,-1.3615033,1.4832551,.8642526,1.8154632,.3507596],[7.74,53.9978,102.44686,14.5285,.5188909,.2840106,.3846184,.4247461,-1.3615033,1.4832551,.8642526,1.8154632,.3507596],[7.76,54.1116,102.73963,14.6382,.5188936,.2840127,.3846268,.424559,-1.3610034,1.4819285,.8669638,1.8146769,.351064],[7.78,54.1116,103.03116,14.5768,.5188936,.2840127,.3846268,.424559,-1.3610034,1.4819285,.8669638,1.8146769,.351064],[7.8,54.1784,103.32348,14.6158,.5188929,.2840109,.3846137,.4244441,-1.3607137,1.4812013,.8685057,1.8142126,.3512373],[7.82,54.1912,103.61495,14.5735,.5188927,.2840105,.3846113,.4244222,-1.3606586,1.4810628,.8687994,1.8141242,.3512702],[7.84,54.1912,103.9052,14.5124,.5188927,.2840105,.3846113,.4244222,-1.3606586,1.4810628,.8687994,1.8141242,.3512702],[7.86,54.3097,104.19778,14.629,.5188955,.284013,.3846223,.4242269,-1.3601358,1.4796754,.8716239,1.8133051,.3515831],[7.88,54.3097,104.48913,14.5676,.5188955,.284013,.3846223,.4242269,-1.3601358,1.4796754,.8716239,1.8133051,.3515831],[7.9,54.3097,104.77926,14.5065,.5188955,.284013,.3846223,.4242269,-1.3601358,1.4796754,.8716239,1.8133051,.3515831],[7.92,54.3734,105.07008,14.5412,.5188942,.2840108,.3846088,.4241163,-1.3598596,1.4789855,.8730905,1.8128614,.3517458],[7.94,54.3855,105.36005,14.4983,.5188939,.2840104,.3846063,.4240952,-1.359807,1.4788541,.8733699,1.8127768,.3517767],[7.96,54.5086,105.65249,14.6219,.5188956,.2840124,.3846176,.423891,-1.3592642,1.4774161,.8762988,1.8119252,.3520971],[7.98,54.5086,105.9437,14.5605,.5188956,.2840124,.3846176,.423891,-1.3592642,1.4774161,.8762988,1.8119252,.3520971],[8,54.6003,106.23643,14.6369,.5188956,.2840128,.384621,.4237368,-1.3588611,1.4763594,.8784682,1.8112889,.3523331],[8.02,54.6178,106.52847,14.6017,.5188956,.2840128,.3846217,.4237074,-1.3587843,1.4761581,.8788814,1.8111676,.3523778],[8.04,54.6178,106.81928,14.5404,.5188956,.2840128,.3846217,.4237074,-1.3587843,1.4761581,.8788814,1.8111676,.3523778],[8.06,54.7214,107.11197,14.6347,.518895,.2840131,.3846269,.423533,-1.3583291,1.4749624,.8813336,1.8104486,.3526424],[8.08,54.7214,107.40344,14.5733,.518895,.2840131,.3846269,.423533,-1.3583291,1.4749624,.8813336,1.8104486,.3526424],[8.1,54.7214,107.69368,14.5121,.518895,.2840131,.3846269,.423533,-1.3583291,1.4749624,.8813336,1.8104486,.3526424],[8.12,54.7895,107.98474,14.5532,.5188914,.2840092,.3846082,.423412,-1.3580363,1.4742416,.8828843,1.8099726,.3528098],[8.14,54.7895,108.27459,14.4922,.5188914,.2840092,.3846082,.423412,-1.3580363,1.4742416,.8828843,1.8099726,.3528098],[8.16,54.908,108.56677,14.6089,.5188909,.2840096,.384614,.4232113,-1.3575128,1.4728728,.8856858,1.8091493,.3531084],[8.18,54.908,108.85772,14.5476,.5188909,.2840096,.384614,.4232113,-1.3575128,1.4728728,.8856858,1.8091493,.3531084],[8.2,54.908,109.14745,14.4866,.5188909,.2840096,.3846182,.4232113,-1.3575139,1.4728636,.8856961,1.8091493,.3531084],[8.22,54.9992,109.4387,14.5626,.5188918,.2840105,.3846182,.4230562,-1.357105,1.4718147,.8878421,1.8085148,.3533365],[8.24,55.0166,109.72925,14.5275,.5188919,.2840106,.384619,.4230266,-1.3570274,1.4716132,.8882528,1.8083939,.3533798],[8.26,55.131,110.02201,14.6379,.518894,.2840123,.3846249,.4228316,-1.3565121,1.470281,.8909568,1.807598,.3536633],[8.28,55.131,110.31354,14.5765,.518894,.2840123,.3846249,.4228316,-1.3565121,1.470281,.8909568,1.807598,.3536633],[8.3,55.131,110.60385,14.5154,.518894,.2840123,.3846249,.4228316,-1.3565121,1.470281,.8909568,1.807598,.3536633],[8.32,55.2196,110.89559,14.5873,.5188952,.2840129,.384626,.422679,-1.3561127,1.4692585,.8930413,1.8069804,.3538805],[8.34,55.2365,111.18662,14.5514,.5188953,.284013,.3846262,.4226499,-1.3560366,1.4690638,.8934384,1.8068627,.3539217],[8.36,55.3572,111.48004,14.6711,.518897,.2840143,.3846308,.4224423,-1.355491,1.4676624,.8962836,1.8060216,.3542155],[8.38,55.3572,111.77224,14.6096,.518897,.2840143,.3846308,.4224423,-1.355491,1.4676624,.8962836,1.8060216,.3542155],[8.4,55.3572,112.0632,14.5483,.518897,.2840143,.3846331,.4224423,-1.3554916,1.4676572,.8962894,1.8060216,.3542155],[8.42,55.4707,112.35635,14.6574,.5188976,.2840148,.3846335,.4222457,-1.3549782,1.4663496,.8989555,1.8052291,.3544891],[8.44,55.4707,112.64827,14.5959,.5188976,.2840148,.3846335,.4222457,-1.3549782,1.4663496,.8989555,1.8052291,.3544891],[8.46,55.4707,112.93896,14.5347,.5188976,.2840148,.3846199,.4222457,-1.3549746,1.4663802,.8989213,1.8052291,.3544891],[8.48,55.5341,113.23034,14.5687,.5188948,.2840108,.3846122,.4221291,-1.3546987,1.4656841,.900384,1.8047832,.354635],[8.5,55.5341,113.52049,14.5075,.5188948,.2840108,.3846122,.4221291,-1.3546987,1.4656841,.900384,1.8047832,.354635],[8.52,55.6491,113.81287,14.619,.5188968,.2840144,.3846338,.4219344,-1.3541742,1.4643019,.9031373,1.8039828,.3549131],[8.54,55.671,114.10468,14.5905,.5188971,.2840151,.384638,.4218972,-1.3540743,1.4640386,.9036617,1.8038303,.3549659],[8.56,55.7322,114.3971,14.621,.5188961,.2840144,.3846369,.4217896,-1.353799,1.4633406,.9050925,1.8034019,.3551095],[8.58,55.7667,114.68932,14.6113,.5188954,.2840141,.3846363,.4217289,-1.3536443,1.4629479,.9058973,1.8031609,.35519],[8.6,55.8747,114.98356,14.7118,.518895,.2840155,.3846493,.4215426,-1.3531541,1.4616737,.9084601,1.802407,.3554448],[8.62,55.8747,115.27656,14.6501,.518895,.2840155,.3846493,.4215426,-1.3531541,1.4616737,.9084601,1.802407,.3554448],[8.64,55.8953,115.56895,14.6195,.5188948,.2840157,.3846518,.4215071,-1.3530608,1.461431,.9089482,1.8022633,.3554931],[8.66,55.9822,115.86272,14.6883,.5188937,.2840142,.3846442,.4213514,-1.3526665,1.4604529,.9109614,1.8016536,.3556916],[8.7,55.9822,116.15525,14.6267,.5188937,.2840142,.3846442,.4213514,-1.3526665,1.4604529,.9109614,1.8016536,.3556916],[8.7,55.9822,116.44656,14.5653,.5188937,.2840142,.3846442,.4213514,-1.3526665,1.4604529,.9109614,1.8016536,.3556916],[8.72,56.0706,116.73929,14.6368,.5188936,.2840132,.3846366,.4211925,-1.3522617,1.4594532,.9130111,1.8010325,.3558923],[8.74,56.0706,117.0308,14.5754,.5188936,.2840132,.3846366,.4211925,-1.3522617,1.4594532,.9130111,1.8010325,.3558923],[8.76,56.1705,117.32408,14.6639,.5188953,.2840139,.384637,.4210153,-1.3517992,1.4582956,.9153487,1.8003324,.3561194],[8.78,56.1705,117.61613,14.6023,.5188953,.2840139,.384637,.4210153,-1.3517992,1.4582956,.9153487,1.8003324,.3561194],[8.8,56.1705,117.90695,14.5411,.5188953,.2840139,.384637,.4210153,-1.3517992,1.4582956,.9153487,1.8003324,.3561194],[8.82,56.2616,118.19928,14.6166,.5188964,.2840142,.3846357,.4208526,-1.3513771,1.4572443,.9174765,1.7996928,.3563247],[8.84,56.279,118.49091,14.5813,.5188965,.2840142,.3846354,.4208215,-1.3512967,1.4570441,.9178817,1.799571,.3563636],[8.86,56.3398,118.78313,14.6112,.5188968,.284014,.3846327,.4207121,-1.3510156,1.4563487,.919295,1.7991439,.356499],[8.88,56.374,119.07516,14.6012,.5188968,.2840138,.3846312,.4206505,-1.3508576,1.4559577,.92009,1.7989036,.3565748],[8.9,56.374,119.36595,14.5399,.5188968,.2840138,.3846384,.4206505,-1.3508594,1.4559413,.9201082,1.7989036,.3565748],[8.92,56.5065,119.6595,14.6775,.5188993,.2840171,.3846478,.420418,-1.3502381,1.454377,.9232303,1.7979753,.3568728],[8.94,56.5065,119.95182,14.6159,.5188993,.2840171,.3846478,.420418,-1.3502381,1.454377,.9232303,1.7979753,.3568728],[8.96,56.6251,120.24647,14.7323,.5188999,.2840186,.3846577,.4202077,-1.3496859,1.4529795,.9260241,1.7971435,.3571354],[8.98,56.6251,120.53988,14.6705,.5188999,.2840186,.3846577,.4202077,-1.3496859,1.4529795,.9260241,1.7971435,.3571354],[9,56.6949,120.83415,14.7135,.5188981,.2840166,.3846487,.420079,-1.3493658,1.4522013,.927628,1.7966512,.3572847],[9.02,56.7082,121.12758,14.6717,.5188977,.2840161,.384647,.4200544,-1.3493049,1.4520531,.9279334,1.7965575,.3573131],[9.04,56.7082,121.41979,14.6102,.5188977,.2840161,.384647,.4200544,-1.3493049,1.4520531,.9279334,1.7965575,.3573131],[9.06,56.7665,121.71251,14.6362,.5188935,.2840108,.3846213,.4199411,-1.3490434,1.4514571,.9292238,1.7961432,.357432],[9.08,56.7665,122.00401,14.5748,.5188935,.2840108,.3846213,.4199411,-1.3490434,1.4514571,.9292238,1.7961432,.357432],[9.1,56.7665,122.29428,14.5137,.5188935,.2840108,.3846213,.4199411,-1.3490434,1.4514571,.9292238,1.7961432,.357432],[9.12,56.8603,122.58615,14.5933,.5188916,.28401,.3846219,.4197713,-1.3486102,1.4503769,.9314101,1.7954835,.3576334],[9.14,56.8603,122.87679,14.5321,.5188916,.28401,.3846219,.4197713,-1.3486102,1.4503769,.9314101,1.7954835,.3576334],[9.16,56.9092,123.16768,14.5444,.5188904,.284008,.384611,.4196791,-1.3483844,1.4498422,.9325211,1.7951374,.3577348],[9.18,56.9367,123.45817,14.5246,.5188896,.2840068,.3846049,.4196272,-1.3482574,1.4495416,.933146,1.7949427,.3577916],[9.2,57.0655,123.7513,14.6566,.5188941,.2840121,.38463,.4194005,-1.3476415,1.4479721,.9362136,1.7940398,.3580705],[9.22,57.09,124.04394,14.6318,.5188948,.2840131,.3846348,.4193572,-1.3475242,1.4476732,.9367979,1.7938677,.3581233],[9.24,57.09,124.33534,14.5704,.5188948,.2840131,.3846348,.4193572,-1.3475242,1.4476732,.9367979,1.7938677,.3581233],[9.26,57.1371,124.62694,14.5799,.5188936,.2840108,.3846144,.4192669,-1.3473035,1.4471805,.9378424,1.7935334,.3582182],[9.28,57.1636,124.91811,14.5585,.5188929,.2840094,.3846144,.4192161,-1.347182,1.4468774,.9384586,1.7933453,.3582714],[9.3,57.1636,125.20806,14.4974,.5188929,.2840094,.3846144,.4192161,-1.347182,1.4468774,.9384586,1.7933453,.3582714],[9.32,57.3134,125.50128,14.6611,.5188975,.2840146,.3846379,.4189488,-1.3464625,1.4450654,.9420089,1.7922927,.3585879],[9.34,57.3134,125.79327,14.5996,.5188975,.2840146,.3846379,.4189488,-1.3464625,1.4450654,.9420089,1.7922927,.3585879],[9.36,56.8418,126.06991,13.8316,.5189239,.2840247,.3846241,.4198054,-1.3486133,1.4504815,.9310061,1.7956135,.3575945],[9.38,56.5767,126.33743,13.3763,.5189325,.284028,.3846195,.4202828,-1.3498266,1.453532,.9248149,1.7974775,.3570191],[9.4,56.5767,126.60384,13.3202,.5189325,.284028,.3846195,.4202828,-1.3498266,1.453532,.9248149,1.7974775,.3570191],[9.42,55.7085,126.84311,11.9634,.5189942,.2840495,.3845694,.4218107,-1.3536522,1.4634713,.9044197,1.8035572,.3550358],[9.44,55.5432,127.07642,11.6656,.5190004,.2840515,.3845627,.4220977,-1.354384,1.4653681,.9005329,1.8047112,.3546433],[9.46,54.2298,127.26939,9.6485,.5191274,.2841025,.3844985,.4243255,-1.3598792,1.48016,.8695545,1.8138392,.3513438],[9.48,53.4921,127.43944,8.5027,.5191494,.2841121,.3844985,.4255408,-1.3630036,1.4884876,.852139,1.8189311,.3493561],[9.5,52.362,127.57491,6.7736,.5191263,.2841046,.3845144,.4273501,-1.3678049,1.501313,.8253502,1.8266783,.3461207],[9.52,52.147,127.70337,6.423,.5191122,.2840993,.3845219,.4276871,-1.3687256,1.5037627,.8202434,1.8281444,.345479],[9.54,52.147,127.83129,6.3961,.5191122,.2840993,.3845219,.4276871,-1.3687256,1.5037627,.8202434,1.8281444,.345479],[9.56,51.1705,127.92941,4.906,.5190066,.2840607,.3845946,.4291929,-1.3729477,1.5148855,.7970628,1.8347714,.3424644],[9.58,51.1705,128.02712,4.8854,.5190066,.2840607,.3845946,.4291929,-1.3729477,1.5148855,.7970628,1.8347714,.3424644],[9.6,50.9469,128.11772,4.5299,.5189685,.2840454,.384607,.4295294,-1.3739324,1.5174757,.7917216,1.8362799,.3417487],[9.62,50.9043,128.20666,4.4471,.5189608,.2840424,.3846096,.4295931,-1.3741202,1.5179694,.7907041,1.8365667,.3416113],[9.64,50.9043,128.29523,4.4284,.5189608,.2840424,.3846096,.4295931,-1.3741202,1.5179694,.7907041,1.8365667,.3416113],[9.66,50.8131,128.38069,4.2732,.5189425,.2840351,.3846168,.4297299,-1.374527,1.5190282,.7885272,1.8371812,.3413165],[9.68,50.7618,128.46426,4.1784,.5189319,.2840309,.384621,.4298067,-1.3747561,1.5196239,.7873027,1.8375266,.3411499],[9.7,50.7618,128.54748,4.1608,.5189319,.2840309,.384621,.4298067,-1.3747561,1.5196239,.7873027,1.8375266,.3411499],[9.72,50.7068,128.6287,4.061,.5189175,.2840253,.3846292,.4298894,-1.3750098,1.5202632,.7859975,1.837897,.3409715],[9.74,50.6963,128.70926,4.0282,.5189148,.2840242,.3846292,.4299052,-1.3750576,1.5203884,.7857449,1.8379676,.3409374],[9.76,50.6816,128.78905,3.9892,.5189056,.2840205,.3846312,.4299277,-1.3751389,1.5205768,.7853912,1.8380671,.3408897],[9.78,50.6816,128.8685,3.9725,.5189056,.2840205,.3846312,.4299277,-1.3751389,1.5205768,.7853912,1.8380671,.3408897],[9.8,50.6816,128.94761,3.9558,.5189056,.2840205,.3846312,.4299277,-1.3751389,1.5205768,.7853912,1.8380671,.3408897],[9.82,50.6841,129.02647,3.943,.5189008,.2840181,.3846276,.4299235,-1.3751404,1.5205715,.7854403,1.8380498,.3408977],[9.84,50.6841,129.105,3.9265,.5189008,.2840181,.3846276,.4299235,-1.3751404,1.5205715,.7854403,1.8380498,.3408977],[9.86,50.6959,129.18355,3.9276,.5188963,.2840144,.3846075,.4299026,-1.3751019,1.5205009,.7856686,1.8379686,.3409333],[9.88,50.6959,129.26178,3.9112,.5188963,.2840144,.3846075,.4299026,-1.3751019,1.5205009,.7856686,1.8379686,.3409333],[9.9,50.7139,129.34021,3.9217,.5188955,.2840145,.3846137,.4298775,-1.3750343,1.5202874,.7861162,1.8378485,.3409935],[9.92,50.7173,129.41842,3.9104,.5188954,.2840146,.3846149,.4298727,-1.3750215,1.5202467,.7862015,1.8378256,.3410049],[9.94,50.7173,129.4963,3.894,.5188954,.2840146,.3846149,.4298727,-1.3750215,1.5202467,.7862015,1.8378256,.3410049],[9.96,50.7426,129.57461,3.9155,.5188953,.2840153,.3846247,.4298376,-1.3749246,1.5199424,.7868317,1.8376573,.3410893],[9.98,50.7426,129.65259,3.8991,.5188953,.2840153,.3846247,.4298376,-1.3749246,1.5199424,.7868317,1.8376573,.3410893],[10,50.7655,129.73093,3.917,.5188948,.2840153,.3846276,.4298046,-1.3748365,1.5196812,.7873879,1.8375039,.3411647],[10.02,50.7698,129.80908,3.9071,.5188948,.2840153,.3846281,.4297983,-1.3748197,1.5196315,.7874938,1.8374747,.3411791],[10.04,50.7698,129.88689,3.8907,.5188948,.2840153,.3846281,.4297983,-1.3748197,1.5196315,.7874938,1.8374747,.3411791],[10.06,50.7961,129.96517,3.9138,.5188944,.2840155,.384632,.4297604,-1.374718,1.5193299,.7881335,1.8372986,.3412656],[10.08,50.7961,130.04312,3.8974,.5188944,.2840155,.384632,.4297604,-1.374718,1.5193299,.7881335,1.8372986,.3412656],[10.1,50.7961,130.12074,3.881,.5188944,.2840155,.384632,.4297604,-1.374718,1.5193299,.7881335,1.8372986,.3412656],[10.12,50.8169,130.19866,3.896,.5188916,.2840127,.3846151,.4297263,-1.3746402,1.5191456,.7885876,1.8371567,.3413307],[10.14,50.8169,130.27625,3.8796,.5188916,.2840127,.3846151,.4297263,-1.3746402,1.5191456,.7885876,1.8371567,.3413307],[10.16,50.8361,130.35409,3.892,.518892,.2840134,.3846217,.4296995,-1.3745652,1.5189151,.7890633,1.837029,.3413942],[10.18,50.8468,130.43192,3.8918,.5188922,.2840138,.3846254,.4296844,-1.3745231,1.5187855,.7893309,1.8369571,.3414298],[10.2,50.8468,130.50943,3.8755,.5188922,.2840138,.3846254,.4296844,-1.3745231,1.5187855,.7893309,1.8369571,.3414298],[10.22,50.8654,130.58717,3.8871,.5188891,.2840106,.3846061,.4296529,-1.3744544,1.5186329,.7897249,1.8368297,.341487],[10.24,50.8654,130.66459,3.8708,.5188891,.2840106,.3846061,.4296529,-1.3744544,1.5186329,.7897249,1.8368297,.341487],[10.26,50.8925,130.74249,3.8952,.5188913,.2840135,.384628,.4296175,-1.3743459,1.5182714,.7904324,1.83665,.3415789],[10.28,50.9078,130.82053,3.9017,.5188925,.2840151,.3846404,.4295975,-1.3742849,1.5180681,.7908304,1.836549,.3416306],[10.3,50.9078,130.89823,3.8853,.5188925,.2840151,.3846404,.4295975,-1.3742849,1.5180681,.7908304,1.836549,.3416306],[10.32,50.9265,130.97617,3.8971,.5188888,.2840113,.3846172,.4295649,-1.3742163,1.5179245,.7912177,1.83642,.3416872],[10.34,50.9265,131.05379,3.8807,.5188888,.2840113,.3846172,.4295649,-1.3742163,1.5179245,.7912177,1.83642,.3416872],[10.36,50.9714,131.13242,3.9316,.5188921,.284016,.3846527,.4295062,-1.3740371,1.5173294,.7923845,1.836123,.3418387],[10.38,50.9714,131.21072,3.9151,.5188921,.284016,.3846527,.4295062,-1.3740371,1.5173294,.7923845,1.836123,.3418387],[10.4,50.9714,131.2887,3.8987,.5188921,.284016,.3846527,.4295062,-1.3740371,1.5173294,.7923845,1.836123,.3418387],[10.42,50.9904,131.36691,3.9109,.518889,.2840125,.38463,.429473,-1.3739658,1.5171797,.7927802,1.8359919,.3418961],[10.44,50.9904,131.4448,3.8945,.518889,.2840125,.38463,.429473,-1.3739658,1.5171797,.7927802,1.8359919,.3418961],[10.46,51.0076,131.52288,3.9038,.518889,.2840123,.3846291,.4294474,-1.3738979,1.51699,.7931885,1.8358763,.3419512],[10.48,51.0172,131.60092,3.9019,.518889,.2840123,.3846286,.4294329,-1.3738597,1.5168834,.7934182,1.8358113,.3419823],[10.5,51.0172,131.67863,3.8855,.518889,.2840123,.3846433,.4294329,-1.3738646,1.5168514,.7934551,1.8358113,.3419823],[10.52,51.0482,131.75694,3.9157,.518892,.2840152,.3846461,.4293907,-1.373732,1.5164853,.7942081,1.8356046,.3420854],[10.54,51.0482,131.83493,3.8993,.518892,.2840152,.3846461,.4293907,-1.373732,1.5164853,.7942081,1.8356046,.3420854],[10.56,51.0594,131.91292,3.8996,.5188901,.2840128,.38463,.4293706,-1.3736902,1.5164049,.7944316,1.8355276,.3421182],[10.58,51.0656,131.99077,3.8926,.5188891,.2840115,.384621,.4293593,-1.3736667,1.5163597,.7945573,1.8354844,.3421366],[10.6,51.0656,132.0683,3.8763,.5188891,.2840115,.384621,.4293593,-1.3736667,1.5163597,.7945573,1.8354844,.3421366],[10.62,51.0945,132.14637,3.9034,.5188923,.2840146,.384639,.4293202,-1.3735466,1.5159832,.7952983,1.8352917,.3422329],[10.64,51.1001,132.22427,3.8953,.5188929,.2840152,.3846424,.4293128,-1.3735238,1.5159115,.7954394,1.835255,.3422513],[10.66,51.1172,132.30236,3.9045,.5188929,.2840149,.3846393,.4292866,-1.3734553,1.5157274,.7958406,1.8351393,.3423055],[10.68,51.1268,132.38041,3.9026,.5188929,.2840147,.3846375,.4292719,-1.3734168,1.5156238,.7960663,1.8350743,.342336],[10.7,51.1268,132.45814,3.8862,.5188929,.2840147,.3846375,.4292719,-1.3734168,1.5156238,.7960663,1.8350743,.342336],[10.72,51.1541,132.53636,3.9109,.5188951,.2840168,.3846489,.4292337,-1.3733042,1.5152836,.7967517,1.8348914,.3424258],[10.74,51.1594,132.6144,3.9023,.5188956,.2840172,.3846511,.4292264,-1.3732828,1.5152187,.7968822,1.8348565,.3424428],[10.76,51.175,132.69259,3.9094,.5188951,.2840164,.3846452,.4292017,-1.3732208,1.515059,.7972408,1.8347503,.3424917],[10.78,51.1838,132.77071,3.9061,.5188949,.284016,.3846418,.4291878,-1.3731859,1.5149692,.7974426,1.8346905,.3425192],[10.8,51.2099,132.84929,3.9289,.5188967,.2840176,.3846508,.4291508,-1.3730787,1.5146495,.7980921,1.8345154,.3426043],[10.82,51.2149,132.92769,3.9199,.518897,.284018,.3846525,.4291438,-1.3730583,1.5145887,.7982158,1.8344821,.3426205],[10.84,51.2149,133.00576,3.9034,.518897,.284018,.384648,.4291438,-1.3730568,1.5145985,.7982045,1.8344821,.3426205],[10.86,51.2382,133.08419,3.9219,.5188965,.284017,.3846455,.4291074,-1.3729658,1.5143466,.7987532,1.8343243,.3426932],[10.88,51.2382,133.1623,3.9054,.5188965,.284017,.3846455,.4291074,-1.3729658,1.5143466,.7987532,1.8343243,.3426932],[10.9,51.2382,133.24008,3.8891,.5188965,.284017,.3846455,.4291074,-1.3729658,1.5143466,.7987532,1.8343243,.3426932],[10.92,51.2542,133.31802,3.8968,.5188944,.2840143,.3846242,.4290793,-1.3729032,1.514223,.7990816,1.8342135,.342741],[10.94,51.2573,133.39572,3.8851,.518894,.2840138,.3846242,.429074,-1.3728927,1.5141907,.7991543,1.8341924,.3427501],[10.96,51.2773,133.4737,3.8987,.5188917,.2840108,.3846047,.4290396,-1.3728156,1.5140197,.7995815,1.8340548,.34281],[10.98,51.2773,133.55134,3.8824,.5188917,.2840108,.3846047,.4290396,-1.3728156,1.5140197,.7995815,1.8340548,.34281],[11,51.2773,133.62867,3.8661,.5188917,.2840108,.3846117,.4290396,-1.3728179,1.5140047,.7995988,1.8340548,.34281],[11.02,51.3067,133.70655,3.8939,.5188932,.2840123,.384613,.4289974,-1.3726955,1.5136658,.8003065,1.8338574,.3429049],[11.04,51.3067,133.7841,3.8776,.5188932,.2840123,.384613,.4289974,-1.3726955,1.5136658,.8003065,1.8338574,.3429049],[11.06,51.3359,133.8622,3.905,.5188939,.2840128,.3846152,.4289541,-1.3725775,1.5133313,.8010102,1.8336607,.3429977],[11.08,51.3359,133.93997,3.8886,.5188939,.2840128,.3846152,.4289541,-1.3725775,1.5133313,.8010102,1.8336607,.3429977],[11.1,51.3592,134.01812,3.9073,.5188947,.2840135,.3846186,.4289199,-1.372483,1.5130598,.8015766,1.8335037,.3430721],[11.12,51.3592,134.09593,3.8909,.5188947,.2840135,.3846186,.4289199,-1.372483,1.5130598,.8015766,1.8335037,.3430721],[11.14,51.3636,134.17356,3.8812,.5188948,.2840136,.3846192,.4289134,-1.372465,1.5130081,.8016845,1.8334738,.3430863],[11.16,51.3917,134.2517,3.907,.5188955,.2840143,.3846228,.4288719,-1.3723512,1.5126823,.8023656,1.8332845,.3431757],[11.18,51.3917,134.32951,3.8906,.5188955,.2840143,.3846228,.4288719,-1.3723512,1.5126823,.8023656,1.8332845,.3431757],[11.2,51.3917,134.407,3.8743,.5188955,.2840143,.3846252,.4288719,-1.372352,1.512677,.8023717,1.8332845,.3431757],[11.22,51.4166,134.4849,3.8954,.518896,.2840147,.3846252,.428835,-1.3722504,1.5123954,.8029677,1.8331164,.3432547],[11.24,51.4214,134.56263,3.8862,.5188961,.2840148,.3846257,.4288279,-1.3722312,1.5123408,.8030824,1.8330844,.3432698],[11.26,51.4494,134.64086,3.9119,.5188966,.2840153,.3846282,.4287863,-1.3721179,1.5120189,.803759,1.8328952,.3433585],[11.28,51.4494,134.71877,3.8954,.5188966,.2840153,.3846282,.4287863,-1.3721179,1.5120189,.803759,1.8328952,.3433585],[11.3,51.472,134.79703,3.913,.5188966,.2840152,.3846278,.4287521,-1.3720271,1.5117664,.8042977,1.8327425,.3434294],[11.32,51.472,134.87496,3.8965,.5188966,.2840152,.3846278,.4287521,-1.3720271,1.5117664,.8042977,1.8327425,.3434294],[11.34,51.4763,134.9527,3.8866,.5188966,.2840152,.3846277,.4287456,-1.3720098,1.5117183,.8044003,1.8327134,.3434429],[11.36,51.5028,135.0309,3.91,.5188966,.2840152,.3846275,.4287055,-1.3719035,1.5114219,.805032,1.8325343,.3435259],[11.38,51.5028,135.10877,3.8936,.5188966,.2840152,.3846275,.4287055,-1.3719035,1.5114219,.805032,1.8325343,.3435259],[11.4,51.5028,135.18631,3.8772,.5188966,.2840152,.3846275,.4287055,-1.3719035,1.5114219,.805032,1.8325343,.3435259],[11.42,51.5302,135.26435,3.9021,.5188966,.2840152,.3846273,.428664,-1.3717932,1.5111143,.8056872,1.8323486,.3436118],[11.44,51.5302,135.34207,3.8857,.5188966,.2840152,.3846273,.428664,-1.3717932,1.5111143,.8056872,1.8323486,.3436118],[11.46,51.5534,135.42015,3.9042,.5188983,.2840173,.3846408,.4286321,-1.3716975,1.5108166,.8062764,1.8321937,.3436869],[11.48,51.5664,135.4983,3.9073,.5188993,.2840185,.3846484,.4286141,-1.3716437,1.5106492,.8066078,1.8321065,.3437291],[11.5,51.5664,135.57612,3.8909,.5188993,.2840185,.3846484,.4286141,-1.3716437,1.5106492,.8066078,1.8321065,.3437291],[11.52,51.5876,135.65424,3.9063,.5188986,.2840177,.384644,.428581,-1.3715594,1.5104239,.8071022,1.8319624,.3437944],[11.54,51.5917,135.73216,3.896,.5188984,.2840176,.3846432,.4285746,-1.3715434,1.510381,.8071964,1.831935,.3438069],[11.56,51.6168,135.81051,3.9173,.5188976,.2840167,.3846381,.4285354,-1.3714436,1.510114,.8077819,1.8317643,.3438841],[11.58,51.6168,135.88853,3.9008,.5188976,.2840167,.3846381,.4285354,-1.3714436,1.510114,.8077819,1.8317643,.3438841],[11.6,51.6168,135.96621,3.8845,.5188976,.2840167,.3846381,.4285354,-1.3714436,1.510114,.8077819,1.8317643,.3438841],[11.62,51.6421,136.04434,3.9061,.5188967,.2840158,.3846334,.4284959,-1.371343,1.5098437,.8083733,1.8315924,.3439619],[11.64,51.6421,136.12213,3.8897,.5188967,.2840158,.3846334,.4284959,-1.371343,1.5098437,.8083733,1.8315924,.3439619],[11.66,51.6642,136.20026,3.9066,.518898,.2840175,.3846448,.4284648,-1.3712519,1.5095637,.8089323,1.8314438,.3440329],[11.68,51.6767,136.27844,3.9089,.5188987,.2840185,.3846511,.4284474,-1.3712007,1.5094063,.8092468,1.8313602,.3440729],[11.7,51.6767,136.35629,3.8925,.5188987,.2840185,.384646,.4284474,-1.371199,1.5094176,.8092338,1.8313602,.3440729],[11.72,51.7015,136.43455,3.9133,.5188975,.2840173,.384645,.4284082,-1.3711025,1.5091461,.8098217,1.8311914,.3441485],[11.74,51.7015,136.51249,3.8968,.5188975,.2840173,.384645,.4284082,-1.3711025,1.5091461,.8098217,1.8311914,.3441485],[11.76,51.7193,136.59063,3.9072,.5188939,.2840132,.3846198,.4283753,-1.371036,1.5090171,.81018,1.8310673,.3441988],[11.78,51.7193,136.66845,3.8908,.5188939,.2840132,.3846198,.4283753,-1.371036,1.5090171,.81018,1.8310673,.3441988],[11.8,51.7421,136.74662,3.9087,.5188938,.2840133,.3846219,.428341,-1.3709442,1.5087559,.8107298,1.8309129,.3442697],[11.82,51.7464,136.8246,3.8988,.5188938,.2840134,.3846224,.4283344,-1.3709267,1.5087062,.8108345,1.8308835,.3442832],[11.84,51.7464,136.90225,3.8824,.5188938,.2840134,.3846224,.4283344,-1.3709267,1.5087062,.8108345,1.8308835,.3442832],[11.86,51.767,136.98019,3.897,.518891,.2840102,.3846039,.4282987,-1.3708478,1.5085278,.8112763,1.8307414,.3443432],[11.88,51.767,137.0578,3.8806,.518891,.2840102,.3846039,.4282987,-1.3708478,1.5085278,.8112763,1.8307414,.3443432],[11.9,51.7922,137.13584,3.902,.5188915,.2840113,.3846116,.4282621,-1.3707456,1.5082248,.8118968,1.8305718,.3444223],[11.92,51.7922,137.21355,3.8857,.5188915,.2840113,.3846116,.4282621,-1.3707456,1.5082248,.8118968,1.8305718,.3444223],[11.94,51.797,137.29108,3.8766,.5188916,.2840114,.3846131,.4282551,-1.3707261,1.5081671,.812015,1.8305395,.3444373],[11.96,51.8279,137.36922,3.9066,.5188922,.2840126,.3846221,.4282099,-1.3706006,1.5077963,.812776,1.830331,.3445342],[11.98,51.8279,137.44702,3.8902,.5188922,.2840126,.3846221,.4282099,-1.3706006,1.5077963,.812776,1.830331,.3445342],[12,51.8279,137.5245,3.8739,.5188922,.2840126,.3846221,.4282099,-1.3706006,1.5077963,.812776,1.830331,.3445342],[12.02,51.8578,137.60255,3.9024,.5188921,.2840131,.3846273,.4281654,-1.3704801,1.507448,.8135021,1.8301289,.344627],[12.04,51.8578,137.68027,3.8861,.5188921,.2840131,.3846273,.4281654,-1.3704801,1.507448,.8135021,1.8301289,.344627],[12.06,51.8858,137.75851,3.9118,.5188914,.2840128,.3846276,.4281224,-1.3703678,1.5071338,.8141718,1.8299384,.3447131],[12.08,51.8858,137.83641,3.8954,.5188914,.2840128,.3846276,.4281224,-1.3703678,1.5071338,.8141718,1.8299384,.3447131],[12.1,51.8858,137.91399,3.879,.5188914,.2840128,.3846276,.4281224,-1.3703678,1.5071338,.8141718,1.8299384,.3447131],[12.12,51.9098,137.99197,3.8986,.5188904,.284012,.3846246,.428085,-1.3702728,1.5068753,.8147335,1.8297757,.3447857],[12.14,51.9098,138.06961,3.8822,.5188904,.284012,.3846246,.428085,-1.3702728,1.5068753,.8147335,1.8297757,.3447857],[12.16,51.9286,138.1475,3.8943,.5188899,.2840118,.3846251,.4280561,-1.3701972,1.5066632,.8151847,1.8296475,.3448435],[12.18,51.9393,138.22537,3.8938,.5188896,.2840117,.3846254,.4280399,-1.3701547,1.5065439,.8154385,1.8295754,.344876],[12.2,51.9679,138.30378,3.9204,.518891,.2840141,.384642,.4279998,-1.3700369,1.5061777,.8161643,1.8293833,.3449666],[12.22,51.9733,138.38202,3.9121,.5188913,.2840145,.3846452,.4279921,-1.3700144,1.5061079,.8163025,1.8293467,.3449838],[12.24,51.9733,138.45994,3.8957,.5188913,.2840145,.3846452,.4279921,-1.3700144,1.5061079,.8163025,1.8293467,.3449838],[12.26,51.9993,138.5383,3.9182,.5188908,.2840141,.3846432,.4279517,-1.3699096,1.5058225,.8169148,1.8291702,.3450623],[12.28,51.9993,138.61633,3.9017,.5188908,.2840141,.3846432,.4279517,-1.3699096,1.5058225,.8169148,1.8291702,.3450623],[12.3,51.9993,138.69404,3.8854,.5188908,.2840141,.3846432,.4279517,-1.3699096,1.5058225,.8169148,1.8291702,.3450623],[12.32,52.0225,138.77212,3.9039,.5188907,.2840137,.3846403,.4279152,-1.3698144,1.505568,.8174612,1.8290118,.3451324],[12.34,52.0269,138.85,3.8942,.5188907,.2840137,.3846397,.4279082,-1.3697963,1.5055196,.8175653,1.8289816,.3451457],[12.36,52.0557,138.92842,3.9209,.5188911,.2840136,.3846372,.4278632,-1.3696777,1.5052011,.8182434,1.828786,.3452323],[12.38,52.0557,139.00651,3.9044,.5188911,.2840136,.3846372,.4278632,-1.3696777,1.5052011,.8182434,1.828786,.3452323],[12.4,52.0557,139.08427,3.888,.5188911,.2840136,.3846372,.4278632,-1.3696777,1.5052011,.8182434,1.828786,.3452323],[12.42,52.0791,139.1624,3.9068,.5188909,.2840129,.3846319,.4278258,-1.3695815,1.5049505,.8187877,1.8286259,.3453022],[12.44,52.0791,139.24021,3.8904,.5188909,.2840129,.3846319,.4278258,-1.3695815,1.5049505,.8187877,1.8286259,.3453022],[12.46,52.0964,139.31821,3.9,.5188911,.2840128,.3846299,.4277985,-1.3695099,1.5047597,.8191949,1.8285079,.3453541],[12.48,52.1061,139.39618,3.8982,.5188912,.2840127,.3846288,.4277832,-1.3694697,1.5046524,.8194239,1.8284416,.3453833],[12.5,52.1061,139.47382,3.8819,.5188912,.2840127,.3846288,.4277832,-1.3694697,1.5046524,.8194239,1.8284416,.3453833],[12.52,52.1385,139.5521,3.9141,.5188943,.2840159,.3846457,.4277371,-1.3693315,1.5042379,.8202397,1.8282237,.3454843],[12.54,52.1385,139.63005,3.8977,.5188943,.2840159,.3846457,.4277371,-1.3693315,1.5042379,.8202397,1.8282237,.3454843],[12.56,52.1548,139.70817,3.9058,.518894,.2840152,.3846407,.4277106,-1.3692646,1.5040667,.8206156,1.8281119,.3455325],[12.58,52.164,139.78623,3.9031,.5188939,.2840149,.3846379,.4276957,-1.3692269,1.5039704,.820827,1.828049,.3455596],[12.6,52.164,139.86396,3.8868,.5188939,.2840149,.3846476,.4276957,-1.36923,1.5039493,.8208512,1.828049,.3455596],[12.62,52.1945,139.94229,3.9162,.5188961,.284017,.3846495,.427651,-1.3690975,1.503592,.8215844,1.8278429,.3456537],[12.64,52.1945,140.02028,3.8998,.5188961,.284017,.3846495,.427651,-1.3690975,1.503592,.8215844,1.8278429,.3456537],[12.66,52.2167,140.09861,3.9166,.5188956,.284016,.3846419,.4276148,-1.3690069,1.503362,.8220923,1.8276909,.3457187],[12.68,52.2167,140.17662,3.9002,.5188956,.284016,.3846419,.4276148,-1.3690069,1.503362,.8220923,1.8276909,.3457187],[12.7,52.2167,140.25429,3.8838,.5188956,.284016,.3846419,.4276148,-1.3690069,1.503362,.8220923,1.8276909,.3457187],[12.72,52.2435,140.33245,3.9078,.5188955,.2840155,.3846376,.4275719,-1.368896,1.5030695,.8227212,1.8275072,.3457984],[12.74,52.2435,140.41028,3.8914,.5188955,.2840155,.3846376,.4275719,-1.368896,1.5030695,.8227212,1.8275072,.3457984],[12.76,52.2604,140.48828,3.9003,.5188954,.2840151,.3846342,.4275449,-1.3688267,1.5028884,.8231132,1.8273919,.3458482],[12.78,52.2699,140.56625,3.8982,.5188953,.2840148,.3846322,.4275297,-1.3687877,1.5027865,.8233337,1.8273271,.3458761],[12.8,52.2933,140.64459,3.9169,.5188949,.2840142,.3846271,.4274919,-1.3686914,1.5025358,.8238776,1.8271668,.345945],[12.82,52.2977,140.72273,3.9071,.5188949,.284014,.3846261,.4274847,-1.3686731,1.5024881,.8239812,1.8271362,.3459582],[12.84,52.2977,140.80054,3.8908,.5188949,.284014,.3846261,.4274847,-1.3686731,1.5024881,.8239812,1.8271362,.3459582],[12.86,52.3229,140.87879,3.9122,.5188948,.2840136,.3846227,.4274446,-1.3685691,1.5022126,.8245718,1.826964,.3460326],[12.88,52.3229,140.9567,3.8958,.5188948,.2840136,.3846227,.4274446,-1.3685691,1.5022126,.8245718,1.826964,.3460326],[12.9,52.3229,141.03429,3.8794,.5188948,.2840136,.3846227,.4274446,-1.3685691,1.5022126,.8245718,1.826964,.3460326],[12.92,52.3483,141.11232,3.9012,.5188951,.2840138,.3846229,.427405,-1.3684636,1.5019244,.825177,1.8267908,.3461083],[12.94,52.3483,141.19001,3.8848,.5188951,.2840138,.3846229,.427405,-1.3684636,1.5019244,.825177,1.8267908,.3461083],[12.96,52.3767,141.26823,3.911,.5188955,.2840141,.3846242,.4273609,-1.3683456,1.5016,.8258553,1.8265976,.3461929],[12.98,52.3767,141.34613,3.8946,.5188955,.2840141,.3846242,.4273609,-1.3683456,1.5016,.8258553,1.8265976,.3461929],[13,52.3986,141.42435,3.9111,.5188958,.2840142,.3846244,.4273267,-1.3682547,1.501352,.8263765,1.8264483,.3462579],[13.02,52.4028,141.50237,3.9009,.5188958,.2840142,.3846244,.4273202,-1.3682374,1.5013048,.8264757,1.8264199,.3462702],[13.04,52.4028,141.58006,3.8846,.5188958,.2840142,.3846244,.4273202,-1.3682374,1.5013048,.8264757,1.8264199,.3462702],[13.06,52.4156,141.65781,3.8875,.5188942,.2840122,.3846119,.4272971,-1.3681868,1.5011949,.826748,1.8263305,.3463057],[13.08,52.4228,141.73545,3.882,.5188933,.284011,.3846049,.4272841,-1.3681583,1.5011331,.8269012,1.8262803,.3463257],[13.1,52.455,141.81373,3.914,.5188967,.2840151,.3846294,.4272395,-1.3680195,1.5007001,.827732,1.826064,.346426],[13.12,52.4611,141.89186,3.9067,.5188974,.2840159,.3846341,.427231,-1.3679931,1.5006177,.8278903,1.8260228,.346445],[13.14,52.4611,141.96967,3.8903,.5188974,.2840159,.3846341,.427231,-1.3679931,1.5006177,.8278903,1.8260228,.346445],[13.16,52.4799,142.04771,3.9021,.5188944,.2840122,.3846113,.427196,-1.3679202,1.50047,.828276,1.8258915,.3464958],[13.18,52.4799,142.12543,3.8858,.5188944,.2840122,.3846113,.427196,-1.3679202,1.50047,.828276,1.8258915,.3464958],[13.2,52.516,142.2039,3.9236,.5188975,.2840161,.3846349,.427145,-1.3677654,1.4999954,.8291977,1.8256481,.3466071],[13.22,52.516,142.28204,3.9071,.5188975,.2840161,.3846349,.427145,-1.3677654,1.4999954,.8291977,1.8256481,.3466071],[13.24,52.5229,142.36006,3.9011,.5188981,.2840168,.3846394,.4271352,-1.3677359,1.4999051,.8293733,1.8256017,.3466283],[13.26,52.538,142.43821,3.9073,.5188978,.2840164,.3846372,.427111,-1.367674,1.4997412,.8297257,1.8254984,.3466721],[13.28,52.5465,142.51628,3.9036,.5188976,.2840162,.3846359,.4270973,-1.3676391,1.4996491,.8299239,1.8254404,.3466968],[13.3,52.5465,142.59403,3.8872,.5188976,.2840162,.3846324,.4270973,-1.367638,1.4996569,.8299149,1.8254404,.3466968],[13.32,52.5725,142.67222,3.9099,.518897,.2840154,.3846317,.4270553,-1.3675324,1.4993678,.8305304,1.8252622,.3467723],[13.34,52.5725,142.75009,3.8935,.518897,.2840154,.3846317,.4270553,-1.3675324,1.4993678,.8305304,1.8252622,.3467723],[13.36,52.6029,142.82855,3.9227,.5188987,.2840177,.3846461,.4270109,-1.3674033,1.4989839,.8312917,1.8250563,.3468644],[13.38,52.6029,142.90667,3.9063,.5188987,.2840177,.3846461,.4270109,-1.3674033,1.4989839,.8312917,1.8250563,.3468644],[13.4,52.6029,142.98447,3.8899,.5188987,.2840177,.3846461,.4270109,-1.3674033,1.4989839,.8312917,1.8250563,.3468644],[13.42,52.6248,143.0626,3.9064,.5188978,.2840168,.3846409,.4269751,-1.3673139,1.4987519,.831798,1.8249058,.3469274],[13.44,52.629,143.14052,3.8962,.5188977,.2840166,.3846399,.4269682,-1.3672968,1.4987078,.8318944,1.8248772,.3469394],[13.46,52.6469,143.21866,3.9068,.5188972,.2840161,.3846376,.4269393,-1.367223,1.4985117,.8323149,1.8247542,.3469914],[13.48,52.657,143.29677,3.9055,.5188969,.2840159,.3846364,.4269231,-1.3671816,1.4984015,.8325515,1.824685,.3470206],[13.5,52.6834,143.37534,3.9286,.5188981,.2840177,.384648,.4268843,-1.3670702,1.4980722,.8332076,1.8245065,.3470998],[13.52,52.6884,143.45373,3.9196,.5188984,.284018,.3846502,.4268769,-1.367049,1.4980095,.8333325,1.8244725,.3471148],[13.54,52.6884,143.5318,3.9032,.5188984,.284018,.3846502,.4268769,-1.367049,1.4980095,.8333325,1.8244725,.3471148],[13.56,52.7112,143.61021,3.9209,.5188973,.2840169,.3846445,.4268394,-1.366956,1.4977689,.8338585,1.8243159,.3471799],[13.58,52.7112,143.6883,3.9045,.5188973,.2840169,.3846445,.4268394,-1.366956,1.4977689,.8338585,1.8243159,.3471799],[13.6,52.7197,143.76632,3.9008,.518896,.2840153,.3846271,.4268237,-1.3669204,1.4977172,.8340152,1.8242565,.3472027],[13.62,52.7305,143.84433,3.9007,.5188943,.2840133,.3846238,.4268038,-1.3668808,1.4976101,.8342616,1.8241809,.3472317],[13.64,52.7305,143.92202,3.8843,.5188943,.2840133,.3846238,.4268038,-1.3668808,1.4976101,.8342616,1.8241809,.3472317],[13.66,52.7587,144.00023,3.9103,.5188946,.2840141,.3846297,.4267604,-1.3667628,1.4972756,.8349479,1.8239885,.3473149],[13.68,52.7587,144.0781,3.8939,.5188946,.2840141,.3846297,.4267604,-1.3667628,1.4972756,.8349479,1.8239885,.3473149],[13.7,52.7587,144.15566,3.8776,.5188946,.2840141,.3846297,.4267604,-1.3667628,1.4972756,.8349479,1.8239885,.3473149],[13.72,52.7975,144.23405,3.9195,.5188972,.284018,.3846555,.4267051,-1.3665969,1.4967658,.8359382,1.8237263,.3474327],[13.74,52.7975,144.31211,3.9031,.5188972,.284018,.3846555,.4267051,-1.3665969,1.4967658,.8359382,1.8237263,.3474327],[13.76,52.8243,144.39064,3.9267,.5188962,.2840172,.3846521,.4266618,-1.3664873,1.496475,.8365634,1.8235427,.3475093],[13.78,52.8243,144.46885,3.9103,.5188962,.2840172,.3846521,.4266618,-1.3664873,1.496475,.8365634,1.8235427,.3475093],[13.8,52.8243,144.54673,3.8939,.5188962,.2840172,.3846521,.4266618,-1.3664873,1.496475,.8365634,1.8235427,.3475093],[13.82,52.8476,144.62497,3.9124,.5188946,.2840156,.3846442,.4266228,-1.3663929,1.4962355,.837095,1.8233821,.3475748],[13.84,52.8476,144.70289,3.896,.5188946,.2840156,.3846442,.4266228,-1.3663929,1.4962355,.837095,1.8233821,.3475748],[13.86,52.8681,144.7811,3.9105,.5188951,.2840167,.3846521,.426592,-1.3663064,1.495982,.8376039,1.8232424,.3476357],[13.88,52.8797,144.85933,3.9114,.5188954,.2840173,.3846566,.4265747,-1.3662577,1.4958394,.8378901,1.8231638,.3476699],[13.9,52.8797,144.93723,3.895,.5188954,.2840173,.3846502,.4265747,-1.3662557,1.4958535,.8378741,1.8231638,.3476699],[13.92,52.8999,145.01541,3.9089,.518894,.284016,.3846502,.4265409,-1.3661758,1.4956305,.8383524,1.8230244,.3477267],[13.94,52.9038,145.09338,3.8983,.5188938,.2840158,.384649,.4265344,-1.3661602,1.4955908,.8384404,1.8229979,.3477375],[13.96,52.9194,145.17149,3.9054,.5188928,.2840149,.384645,.4265085,-1.3660966,1.4954264,.8388009,1.8228901,.3477815],[13.98,52.9282,145.24953,3.9022,.5188922,.2840144,.3846427,.4264939,-1.3660608,1.495334,.8390036,1.8228294,.3478063],[14,52.9557,145.32807,3.9271,.5188926,.2840156,.3846526,.4264524,-1.3659453,1.4949973,.8396823,1.8226422,.3478872],[14.02,52.961,145.40644,3.9185,.5188927,.2840159,.3846544,.4264444,-1.3659232,1.4949331,.8398115,1.8226065,.3479026],[14.04,52.961,145.48448,3.902,.5188927,.2840159,.3846544,.4264444,-1.3659232,1.4949331,.8398115,1.8226065,.3479026],[14.06,52.9842,145.56289,3.9204,.5188914,.2840146,.3846482,.4264058,-1.3658283,1.4946897,.8403448,1.8224466,.3479676],[14.08,52.9842,145.64097,3.904,.5188914,.2840146,.3846482,.4264058,-1.3658283,1.4946897,.8403448,1.8224466,.3479676],[14.1,53.0068,145.7194,3.9215,.5188909,.2840138,.3846433,.4263684,-1.3657341,1.4944471,.8408683,1.8222908,.3480311],[14.12,53.0068,145.7975,3.905,.5188909,.2840138,.3846433,.4263684,-1.3657341,1.4944471,.8408683,1.8222908,.3480311],[14.14,53.0111,145.8754,3.8951,.5188908,.2840137,.3846424,.4263613,-1.3657161,1.4944008,.8409681,1.8222612,.3480432],[14.16,53.0343,145.95367,3.9135,.5188904,.2840129,.3846363,.4263226,-1.3656189,1.4941544,.8415018,1.8221013,.348108],[14.18,53.0343,146.03161,3.8971,.5188904,.2840129,.3846363,.4263226,-1.3656189,1.4941544,.8415018,1.8221013,.348108],[14.2,53.0343,146.10922,3.8807,.5188904,.2840129,.3846363,.4263226,-1.3656189,1.4941544,.8415018,1.8221013,.348108],[14.22,53.056,146.18716,3.897,.5188904,.2840124,.3846324,.4262867,-1.365527,1.4939177,.8420071,1.8219516,.348169],[14.24,53.0602,146.2649,3.8868,.5188904,.2840123,.3846317,.4262799,-1.3655095,1.4938726,.8421034,1.8219231,.3481806],[14.26,53.0836,146.34301,3.9056,.5188924,.2840143,.3846416,.4262448,-1.3654068,1.493577,.8426855,1.8217638,.3482492],[14.28,53.0967,146.42119,3.909,.5188935,.2840154,.3846472,.426225,-1.3653491,1.4934108,.843013,1.8216742,.3482877],[14.3,53.0967,146.49904,3.8926,.5188935,.2840154,.3846472,.426225,-1.3653491,1.4934108,.843013,1.8216742,.3482877],[14.32,53.1237,146.57738,3.9166,.5188937,.284015,.3846435,.4261808,-1.3652347,1.4931144,.8436412,1.8214889,.3483631],[14.34,53.1237,146.65538,3.9001,.5188937,.284015,.3846412,.4261808,-1.365234,1.4931195,.8436355,1.8214889,.3483631],[14.36,53.1474,146.73376,3.9193,.5188939,.2840149,.3846412,.4261421,-1.3651336,1.4928504,.8441976,1.8213258,.3484297],[14.4,53.1474,146.88955,3.8947,.5188939,.2840149,.3846412,.4261421,-1.3651336,1.4928504,.8441976,1.8213258,.3484297],[14.42,53.167,146.96754,3.8996,.5188918,.2840118,.3846216,.4261056,-1.3650541,1.4926821,.8446109,1.8211882,.3484809],[14.44,53.167,147.04521,3.8832,.5188918,.2840118,.3846216,.4261056,-1.3650541,1.4926821,.8446109,1.8211882,.3484809],[14.46,53.1855,147.1231,3.8946,.5188924,.2840122,.3846232,.4260762,-1.3649745,1.492467,.8450532,1.8210615,.3485334],[14.48,53.1959,147.20098,3.8939,.5188928,.2840125,.3846241,.4260596,-1.3649298,1.4923459,.8453021,1.8209902,.3485628],[14.5,53.2244,147.27938,3.9203,.5188955,.2840155,.3846401,.4260176,-1.3648038,1.4919751,.8460208,1.8207966,.3486465],[14.54,53.2298,147.35762,3.9119,.518896,.284016,.3846432,.4260096,-1.3647799,1.4919045,.8461578,1.8207597,.3486625],[14.54,53.2453,147.436,3.9187,.5188959,.2840157,.3846403,.4259839,-1.3647143,1.4917364,.8465168,1.820653,.3487053],[14.56,53.254,147.5143,3.9153,.5188958,.2840154,.3846387,.4259694,-1.3646774,1.4916418,.8467188,1.8205929,.3487294],[14.58,53.254,147.59228,3.8989,.5188958,.2840154,.3846387,.4259694,-1.3646774,1.4916418,.8467188,1.8205929,.3487294],[14.6,53.27,147.67041,3.9065,.5188938,.2840126,.3846211,.4259392,-1.3646131,1.4915097,.8470507,1.8204806,.3487704],[14.62,53.273,147.7483,3.8947,.5188934,.284012,.3846178,.4259334,-1.3646009,1.4914846,.8471139,1.8204592,.3487782],[14.64,53.273,147.82587,3.8783,.5188934,.284012,.3846178,.4259334,-1.3646009,1.4914846,.8471139,1.8204592,.3487782],[14.66,53.2928,147.9037,3.8917,.5188911,.2840089,.3845985,.4258965,-1.3645208,1.4913143,.8475312,1.8203205,.3488294],[14.68,53.2928,147.98121,3.8753,.5188911,.2840089,.3845985,.4258965,-1.3645208,1.4913143,.8475312,1.8203205,.3488294],[14.7,53.2928,148.05839,3.8591,.5188911,.2840089,.3845985,.4258965,-1.3645208,1.4913143,.8475312,1.8203205,.3488294],[14.72,53.3243,148.13619,3.89,.518893,.284011,.3846096,.4258484,-1.3643836,1.4909242,.8483064,1.8201058,.3489197],[14.74,53.3243,148.21367,3.8737,.518893,.284011,.3846096,.4258484,-1.3643836,1.4909242,.8483064,1.8201058,.3489197],[14.76,53.3561,148.29177,3.9052,.5188944,.2840124,.3846172,.4257987,-1.3642456,1.4905403,.8490808,1.8198878,.3490102],[14.78,53.3561,148.36955,3.8888,.5188944,.2840124,.3846172,.4257987,-1.3642456,1.4905403,.8490808,1.8198878,.3490102],[14.8,53.3561,148.447,3.8725,.5188944,.2840124,.3846172,.4257987,-1.3642456,1.4905403,.8490808,1.8198878,.3490102],[14.82,53.3836,148.52494,3.8974,.518895,.284013,.38462,.4257548,-1.3641276,1.4902201,.8497382,1.8196994,.3490872],[14.84,53.3836,148.60256,3.881,.518895,.284013,.38462,.4257548,-1.3641276,1.4902201,.8497382,1.8196994,.3490872],[14.86,53.4181,148.68089,3.9164,.5188962,.2840142,.3846267,.4257005,-1.3639785,1.4898086,.8505732,1.8194629,.3491845],[14.88,53.4181,148.75889,3.9,.5188962,.2840142,.3846267,.4257005,-1.3639785,1.4898086,.8505732,1.8194629,.3491845],[14.9,53.4181,148.83657,3.8836,.5188962,.2840142,.3846267,.4257005,-1.3639785,1.4898086,.8505732,1.8194629,.3491845],[14.92,53.4422,148.91464,3.9035,.5188961,.284014,.3846252,.4256609,-1.3638759,1.4895386,.8511403,1.8192967,.3492511],[14.94,53.4422,148.99238,3.8871,.5188961,.284014,.3846252,.4256609,-1.3638759,1.4895386,.8511403,1.8192967,.3492511],[14.96,53.4746,149.07077,3.9195,.5188968,.2840147,.3846293,.4256091,-1.3637363,1.4891581,.8519195,1.8190738,.3493418],[14.98,53.4746,149.14883,3.903,.5188968,.2840147,.3846293,.4256091,-1.3637363,1.4891581,.8519195,1.8190738,.3493418],[15,53.4941,149.22714,3.9158,.5188965,.2840144,.3846271,.4255767,-1.3636536,1.488943,.852375,1.8189393,.3493952],[15.02,53.4979,149.30524,3.905,.5188964,.2840143,.3846266,.4255705,-1.3636378,1.488902,.8524617,1.8189136,.3494053],[15.04,53.4979,149.38302,3.8886,.5188964,.2840143,.3846266,.4255705,-1.3636378,1.488902,.8524617,1.8189136,.3494053],[15.06,53.5159,149.461,3.8993,.5188936,.2840106,.3846052,.4255356,-1.363566,1.4887582,.8528315,1.8187863,.3494504],[15.08,53.5159,149.53866,3.883,.5188936,.2840106,.3846052,.4255356,-1.363566,1.4887582,.8528315,1.8187863,.3494504],[15.1,53.5159,149.61599,3.8667,.5188936,.2840106,.3846122,.4255356,-1.3635681,1.4887427,.8528491,1.8187863,.3494504],[15.12,53.5452,149.69388,3.8944,.5188947,.284012,.3846136,.4254899,-1.3634389,1.4884015,.8535475,1.8185856,.349533],[15.14,53.5452,149.77144,3.878,.5188947,.284012,.3846136,.4254899,-1.3634389,1.4884015,.8535475,1.8185856,.349533],[15.16,53.1629,149.83722,3.2889,.5189022,.2840132,.3845932,.4261046,-1.365042,1.4927653,.844446,1.8212121,.3484629],[15.18,53.1629,149.90272,3.2751,.5189022,.2840132,.3845932,.4261046,-1.365042,1.4927653,.844446,1.8212121,.3484629],[15.2,51.6405,149.92233,.9802,.5190459,.2840727,.3845381,.428472,-1.3709552,1.5096255,.8081726,1.8315874,.3439352],[15.22,51.351,149.93317,.5423,.5190557,.284077,.3845358,.4289086,-1.372093,1.5128496,.8012553,1.8335451,.3430266],[15.24,51.351,149.94397,.54,.5190557,.284077,.3845358,.4289086,-1.372093,1.5128496,.8012553,1.8335451,.3430266],[15.26,50.2906,149.94397,0,.5191724,.2841248,.3844753,.4304511,-1.3759551,1.5244817,.7757463,1.840658,.3395538],[15.28,49.695,149.94397,0,.5192043,.284138,.3844567,.4312903,-1.3781507,1.5310499,.7613806,1.8446192,.3375134],[15.3,49.695,149.94397,0,.5192043,.284138,.3844567,.4312903,-1.3781507,1.5310499,.7613806,1.8446192,.3375134],[15.32,47.2211,149.94397,0,.5194643,.2842511,.3843625,.4345244,-1.3864597,1.5577156,.7012698,1.8607594,.3283177],[15.34,46.7511,149.94397,0,.5194656,.2842526,.3843656,.4350975,-1.3880777,1.5628326,.6897932,1.8637672,.3264443],[15.36,44.6251,149.94397,0,.519596,.2843118,.384304,.437485,-1.3947041,1.5855723,.6373913,1.8770917,.3174404],[15.38,44.6251,149.94397,0,.519596,.2843118,.384304,.437485,-1.3947041,1.5855723,.6373913,1.8770917,.3174404],[15.4,44.6251,149.94397,0,.519596,.2843118,.384304,.437485,-1.3947041,1.5855723,.6373913,1.8770917,.3174404],[15.42,41.2497,149.94397,0,.5198847,.2844471,.3842168,.440612,-1.4038134,1.6207301,.5530326,1.8972183,.3014251],[15.44,41.2497,149.94397,0,.5198847,.2844471,.3842168,.440612,-1.4038134,1.6207301,.5530326,1.8972183,.3014251],[15.46,39.7735,149.94397,0,.5200244,.2845134,.3841596,.4417141,-1.4072812,1.6358379,.5156094,1.9055748,.2937711],[15.48,38.9448,149.94397,0,.5200321,.2845192,.3841554,.4422644,-1.4092911,1.644398,.4945107,1.9101394,.2893086],[15.5,36.0002,149.94397,0,.5201739,.2845931,.3841268,.4437871,-1.4153868,1.6740698,.4187812,1.9255516,.2724926],[15.52,36.0002,149.94397,0,.5201739,.2845931,.3841268,.4437871,-1.4153868,1.6740698,.4187812,1.9255516,.2724926],[15.56,34.0605,149.94397,0,.520135,.2845818,.3841408,.4444248,-1.4191008,1.693559,.3682637,1.9349744,.260636],[15.58,33.2853,149.94397,0,.5200754,.2845568,.3841597,.4445975,-1.4205565,1.7013634,.3479461,1.9385677,.2557328],[15.6,33.2853,149.94397,0,.5200754,.2845568,.3840987,.4445975,-1.4205163,1.7014785,.3477908,1.9385677,.2557328],[15.62,29.6316,149.94397,0,.5202243,.2846356,.3841305,.4447457,-1.4251046,1.7364217,.2509451,1.9540759,.2314153],[15.64,29.6316,149.94397,0,.5202243,.2846356,.3841305,.4447457,-1.4251046,1.7364217,.2509451,1.9540759,.2314153],[15.66,27.3077,149.94397,0,.5203458,.284697,.3841013,.4442821,-1.4268923,1.7580335,.1883006,1.9626583,.2150085],[15.68,26.0035,149.94397,0,.5202258,.2846428,.3841535,.4438363,-1.428056,1.7703595,.1529403,1.9670196,.2055178],[15.7,26.0035,149.94397,0,.5202258,.2846428,.3841535,.4438363,-1.428056,1.7703595,.1529403,1.9670196,.2055178],[15.72,23.9635,149.94397,0,.5202038,.284636,.3841469,.4428688,-1.428852,1.7889704,.0970467,1.9731614,.1903038],[15.74,23.9635,149.94397,0,.5202038,.284636,.3841469,.4428688,-1.428852,1.7889704,.0970467,1.9731614,.1903038],[15.76,21.5491,149.94397,0,.5204403,.284747,.3840769,.4412954,-1.4282138,1.8097753,.0302115,1.9793227,.1717885],[15.78,20.1926,149.94397,0,.5203623,.2847099,.3841143,.4402182,-1.4280163,1.8216547,-.0075043,1.9822536,.1611845],[15.8,17.0819,149.94397,0,.5203097,.2846814,.3841544,.437228,-1.4259997,1.8477722,-.0947483,1.9875024,.1364398],[15.82,16.4898,149.94397,0,.5202074,.2846331,.3841936,.4365804,-1.425678,1.8528178,-.1114074,1.9882692,.1316784],[15.84,16.4898,149.94397,0,.5202074,.2846331,.3841936,.4365804,-1.425678,1.8528178,-.1114074,1.9882692,.1316784],[15.86,14.0591,149.94397,0,.5202789,.2846606,.3841652,.4336594,-1.4222813,1.871923,-.1803742,1.9906289,.1120165],[15.88,14.0591,149.94397,0,.5202789,.2846606,.3841652,.4336594,-1.4222813,1.871923,-.1803742,1.9906289,.1120165],[15.9,14.0591,149.94397,0,.5202789,.2846606,.3841652,.4336594,-1.4222813,1.871923,-.1803742,1.9906289,.1120165],[15.92,11.6433,149.94397,0,.5204428,.2847268,.3841129,.4303587,-1.4175451,1.8898343,-.2493266,1.9917293,.0923818],[15.94,11.6433,149.94397,0,.5204428,.2847268,.3841129,.4303587,-1.4175451,1.8898343,-.2493266,1.9917293,.0923818],[15.96,9.33,149.94397,0,.5206054,.2847893,.3840908,.4268486,-1.411965,1.9060691,-.3155382,1.9916364,.0736013],[15.98,8.027,149.94397,0,.5204881,.2847317,.384142,.4247364,-1.408929,1.9153235,-.3528395,1.9911061,.0630705],[16,8.027,149.94397,0,.5204881,.2847317,.3841527,.4247364,-1.408942,1.9153078,-.3528108,1.9911061,.0630705],[16.02,5.9898,149.94397,0,.5204284,.2846945,.384163,.4212339,-1.4031347,1.9289324,-.4113259,1.9895854,.0467208],[16.04,5.9898,149.94397,0,.5204284,.2846945,.384163,.4212339,-1.4031347,1.9289324,-.4113259,1.9895854,.0467208],[16.06,2.8003,149.94397,0,.5200115,.284501,.3843452,.4153288,-1.393318,1.9493959,-.5026707,1.9855986,.0215407],[16.08,1.0016,149.94397,0,.5193744,.2842242,.3845421,.4117957,-1.3879282,1.9610765,-.5540725,1.9825253,.0076348]];function np(){let i=document.querySelector("#arm");if(!i||!window.WebGL2RenderingContext)return;let t={alpha:!0,antialias:!0,powerPreference:"low-power",preserveDrawingBuffer:!1},e=i.getContext("webgl2",t);if(!e)return;let n=new Xo({...t,context:e,canvas:i});n.setClearColor(0,0),n.toneMapping=io,n.toneMappingExposure=1.33;let s=new we(30,1,10,6e3),r=new ai,o=new Jo,a=new ns(n);r.environment=a.fromScene(o,.02).texture,r.environmentIntensity=.68,o.dispose(),a.dispose();let c=(ct,xt,Tt)=>new D(ct,xt,Tt),l=c(0,0,1),h=c(0,1,0),d=(ct,xt=0,Tt=0,Ht=0)=>{let Yt=new Cn;return ct.add(Yt),Yt.position.set(xt,Tt,Ht),Yt},f=(ct,xt,Tt)=>new qn({color:ct,metalness:xt,roughness:Tt}),p=f(15198699,.52,.28),g=f(11581634,.85,.23),v=f(1514532,.55,.35),m=f(526864,.15,.62),u=f(4278353,.94,.22),b=f(9621012,.43,.28),E=f(15921119,.15,.34),S=new tn({color:11988818}),L=new Map,A=(ct,xt)=>(L.has(ct)||L.set(ct,xt()),L.get(ct)),R=(ct,xt,Tt,Ht)=>{let Yt=new ce(xt,Tt);return ct.add(Yt),Yt.position.copy(Ht),Yt},P=(ct,xt,Tt,Ht,Yt,fe,me,Ee,be=.018)=>R(ct,A("b"+[Yt,fe,me,be],()=>new $o(Yt,fe,me,2,be)),Ee,c(xt,Tt,Ht)),M=(ct,xt,Tt,Ht,Yt,fe=.01,me=0,Ee=0)=>{let be=A("w"+[Tt,Ht,fe],()=>{let y=Math.min(Ht*.42,fe,Tt*.38),N=[[0,-Ht/2],[Tt-y,-Ht/2],[Tt-.3*y,-Ht/2+.3*y],[Tt,-Ht/2+y],[Tt,Ht/2-y],[Tt-.3*y,Ht/2-.3*y],[Tt-y,Ht/2],[0,Ht/2]].map(([G,X])=>new Vt(G,X));return new qi(N,Tt>.08?64:18)}),Oe=R(ct,be,Yt,c(me,Ee,xt));return Oe.rotation.x=Math.PI/2,Oe},x=d(r);x.rotation.x=-Math.PI/2;let w=Math.PI,B=[];function O(ct,xt,Tt,Ht,Yt=0,fe=0,me=0){let Ee=d(ct,xt,Tt,Ht);Ee.rotation.set(Yt,fe,me,"ZYX");let be=d(Ee);return B.push(be),be}let V=O(x,0,0,162.5,0,0,w),Y=O(V,0,0,0,w/2),H=O(Y,-425,0,0),j=O(H,-392.2,0,133.3),W=O(j,0,-99.7,0,w/2),K=O(W,0,99.6,0,w/2,w,w),nt=(ct,xt,Tt,Ht,Yt,fe=1.2)=>M(ct,xt,Tt,Ht,Yt,fe),_t=(ct,xt,Tt,Ht)=>d(ct,xt,Tt,Ht);function Ct(ct,xt){for(let Tt of xt)nt(ct,...Tt)}function Wt(ct,xt,Tt,Ht){let Yt=d(ct,0,0,xt);Ht===-1&&(Yt.rotation.x=w),Ct(Yt,[[0,Tt,8,g],[4,Tt*.96,4,v],[7,Tt*.918,6,u],[11,Tt*.78,6,b,2],[14,Tt*.67,1,b]]);for(let fe=0;fe<8;fe++){let me=w*fe/4,Ee=Tt*.865*Math.cos(me),be=Tt*.865*Math.sin(me);M(Yt,10.15,Tt*.047,1.2,v,.2,Ee,be),M(Yt,10.75,Tt*.028,.5,g,.1,Ee,be)}}Ct(x,[[5,78,10,u],[12,74,4,v],[16,68,6,g],[22,65,5,b],[27,64,5,m],[46,62,34,p,4],[65,61,7,g],[72,60,7,v],[77,60,4,u]]),Ct(V,[[-41,60,84,p,7],[-73,60,3,g]]);let Z=d(V);Z.rotation.x=w/2,nt(Z,0,60,132,p,8),Wt(Z,-65,58,-1),nt(Z,69,55,9,v);let rt=(ct,xt,Tt,Ht,Yt,fe)=>{let me=d(ct,xt,0,Tt);me.rotation.y=-w/2,nt(me,Ht/2,Yt,Ht,fe,3);for(let Ee of[-1,1]){let be=d(me,0,0,Ee>0?0:Ht);Ee<0&&(be.rotation.x=w),Ct(be,[[44,Yt*1.16,48,p,4],[69,Yt*1.12,5,g],[74,Yt*1.09,5,v],[79,Yt*1.06,5,u]])}};for(let ct of[0,-425]){let xt=_t(Y,ct,0,138);nt(xt,0,56,126,p,9),Wt(xt,61,54,1),nt(xt,-64,52,5,u)}rt(Y,0,138,425,37.5,g);let Et=d(Y,-204,0,138);Et.rotation.y=-w/2;for(let ct of[-1,1]){let xt=d(Et,ct*37.5,0,0);P(xt,0,0,0,3,23,105,v,1),P(xt,ct*1.8,0,-39,1,17,5,b,.3);for(let Tt=0;Tt<11;Tt++)P(xt,ct*1.8,0,-20+Tt*5.3,1,14,1+Tt%3*.48,g,.2)}let ht=_t(H,0,0,7);nt(ht,0,54,120,p,9),Wt(ht,-58,53,-1),nt(ht,64,49,8,m),rt(H,0,7,392.2,30,g);let bt=_t(H,-392.2,0,7);nt(bt,0,45,124,p,7),Wt(bt,-59,43,-1),Ct(bt,[[62,42,6,v],[68,41,5,u]]),Ct(j,[[-15,44,84,p,7],[-54,42,5,g]]),Wt(j,27,42,1);function Ot(ct,xt){let Tt=d(ct);Tt.rotation.x=-xt*w/2,Ct(Tt,[[32,40,58,p,4],[60,38,5,g],[64,37,4,v],[69,37,5,u]])}Ot(j,-1),Ct(W,[[8,42,70,p,8],[-26,38,4,g]]),Wt(W,42,40,1),Ot(W,1),Ct(K,[[-13,35,25,p,3],[-3,33,6,v],[3,31,5,g],[8,29,6,b],[15,29,10,v]]),P(K,0,0,36,120,48,32,u,4),P(K,0,0,49,119,46,6,g,2);let Rt=[];for(let ct of[-1,1]){let xt=d(K);Rt.push([ct,xt]),P(xt,ct*41,0,86,12,23,75,p,1.4),P(xt,ct*46.7,0,108,1,18,20,v,.35),P(K,ct*60,0,36,1.6,24,4,S,.5)}function $t(ct,xt,Tt){let Ht=new qi(xt.map(([Yt,fe])=>new Vt(fe,Yt)),64);return R(ct,Ht,Tt,c(0,0,0))}let jt=d(K,0,-100,100),qt=f(2701127,.32,.22);$t(jt,[[0,0],[0,33.5],[27.5,35],[55,35],[82.5,35],[110,32.1],[137.5,32.1],[165,27.7],[192.5,18.5],[220,8.7],[220,6],[207,6]],qt),$t(jt,[[25,35.3],[30,35.5]],b),$t(jt,[[213,11.5],[216,10.4],[217,12],[220,12],[220,8.7]],g);let le=d(x,520,281.405,49.691);le.rotation.x=w/2;let kt=[[0,19.4],[12.5,24.6],[25,28.4],[37.5,31.6],[50,34.3],[62.5,36.4],[75,38.1],[87.5,39.4],[100,40]];$t(le,[[0,0],...kt,...kt.slice().reverse().map(([ct,xt])=>[ct,xt-2.5]),[3,0]],E),$t(le,[[80,39.1],[88,39.9]],b);let Kt=new tn({color:8572922}),yt=R(le,new Xi(1,1,1,48),Kt,c(0,0,0)),Bt=R(x,new Xi(2.1,2.1,1,12),Kt,c(0,0,0));Bt.rotation.x=w/2;let At=d(x,380,241.405,0);At.visible=!1,Ct(At,[[44,48,9,u,2],[49,45,1,g]]);let Nt=d(x,520,281.405,0);Ct(Nt,[[44,90,9,u,2],[49,85,1,g]]);function he(ct,xt,Tt,Ht,Yt){let fe=new Vs(Ht,Yt);fe.position.set(ct,xt,Tt),r.add(fe)}he(-3,7,4,16775405,2.35),he(5,1,-2,8103679,3.2),he(-5,2,-6,15661567,2.3),r.add(new Bs(16711422,3421508,.56));let T=-2.73,_=.27,z=1660,U=c(250,321,-132),q=document.querySelector(".machine"),k=document.querySelector("#playPour"),st=document.querySelector("#meter"),et=document.querySelector("#scrub"),lt=Sc.filter((ct,xt)=>Sc[xt+1]?.[0]!==ct[0]),ft=lt[lt.length-1][0],J=3.2,ot=T,vt=_,St,at=0,Lt=!1,I=!1,ut=0,Q=J,gt=!0,tt=()=>{!Lt&&!at&&(at=requestAnimationFrame(te))},$=()=>{k.textContent=I?"Pause":gt||Q>=ft?"Replay":"Continue"};function pt(){I=!1,$()}function Dt(ct){yt.visible=ct>0,yt.position.y=15+80*ct/250;let xt=Math.min(7,Math.floor(yt.position.y/12.5)),Tt=kt[xt][1]+(yt.position.y/12.5-xt)*(kt[xt+1][1]-kt[xt][1])-3;yt.scale.set(Tt,1,Tt)}function ne(ct){Q=Math.min(ft,Math.max(0,ct));let xt=0,Tt=lt.length-1;for(;Tt-xt>1;){let Oe=xt+Tt>>1;lt[Oe][0]<=Q?xt=Oe:Tt=Oe}let Ht=lt[xt],Yt=lt[Tt],fe=(Q-Ht[0])/(Yt[0]-Ht[0]),me=Oe=>Ht[Oe]+(Yt[Oe]-Ht[Oe])*fe;B.forEach((Oe,y)=>Oe.rotation.z=me(y+7));let Ee=me(2),be=1e3*me(6);Bt.visible=me(3)>0,Bt.position.set(me(4)*1e3,me(5)*1e3,(be+149.691)/2),Bt.scale.y=be-149.691,Dt(Ee),st.textContent=me(1).toFixed(1)+"\xB0  /  "+Ee.toFixed(Q===ft?3:1)+" mL",et.value=Q,et.setAttribute("aria-valuetext",Q.toFixed(1)+" seconds, "+st.textContent),et.style.setProperty("--elapsed",Q/ft*100+"%")}function te(){if(at=0,!Lt){if(He.active){He.tick(ot,vt),n.render(r,s);return}I&&(ne((performance.now()-ut)/1e3),Q>=ft&&pt()),s.position.set(z*Math.sin(ot)*Math.cos(vt),z*Math.sin(vt),z*Math.cos(ot)*Math.cos(vt)).add(U),s.lookAt(U),n.render(r,s),I&&tt()}}function Le(){let ct=i.clientWidth,xt=i.clientHeight;!ct||!xt||(n.setPixelRatio(Math.min(window.devicePixelRatio*1.25,1.65,1440/ct)),n.setSize(ct,xt,!1),s.aspect=ct/xt,s.fov=30*Math.max(1,1.03/s.aspect),s.updateProjectionMatrix(),tt())}let $e,Mn,tr=()=>{Mn||(Mn=n.getPixelRatio(),n.setPixelRatio(Math.min(Mn,.7)))},Sn=()=>{Mn&&(n.setPixelRatio(Mn),Mn=0)},Mi=()=>{ot=T,vt=_},He=T0({canvas:i,world:x,tool:K,bottle:jt,cup:le,coaster:Nt,stand:At,rotors:B,fingers:Rt,stream:Bt,level:Dt,camera:s,redraw:tt,size:Le,resetCamera:Mi,reduceCost:tr,restoreQuality:Sn,stopReplay:()=>{pt(),St=null,$e=[ot,vt]},restore:()=>{[ot,vt]=$e,St=null,ne(Q),tt()}});new ResizeObserver(Le).observe(i),Le(),i.addEventListener("pointerdown",ct=>{ct.button===0&&(St=ct,i.setPointerCapture(ct.pointerId))}),i.addEventListener("pointermove",ct=>{!St||ct.pointerId!==St.pointerId||(ot-=(ct.clientX-St.clientX)*.012,vt=Vo.clamp(vt+(ct.clientY-St.clientY)*.006,-.25,.92),St=ct,tt())}),i.onlostpointercapture=()=>{St=null};function Si(){ot=T,vt=_,gt=!0,pt(),ne(J),tt()}k.onclick=()=>{if(I){pt();return}(gt||Q>=ft)&&ne(0),gt=!1,I=!0,ut=performance.now()-1e3*Q,$(),tt()},et.oninput=()=>{gt=!1,ne(Number(et.value)),pt(),tt()},document.querySelector("#homeView").onclick=Si,i.onkeydown=ct=>{if(ct.key==="Home"){if(ct.preventDefault(),He.active){Mi(),tt();return}return Si()}ct.key.startsWith("Arrow")&&(ct.preventDefault(),ot+=.13*((ct.key==="ArrowRight")-(ct.key==="ArrowLeft")),vt=Vo.clamp(vt+.06*((ct.key==="ArrowUp")-(ct.key==="ArrowDown")),-.25,.92),tt())};let bi=()=>{pt(),He.pause(),Lt=!0,He.active&&He.replay(),q.classList.remove("live"),i.tabIndex=-1,E0()};return i.addEventListener("webglcontextlost",bi),matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",()=>{pt(),He.pause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(pt(),He.pause())}),"IntersectionObserver"in window&&new IntersectionObserver(([ct])=>{ct.isIntersecting||pt()}).observe(q),et.max=ft,Si(),q.classList.add("live"),i.tabIndex=0,document.addEventListener("portfolio:pause",()=>{pt(),He.pause()}),location.search==="?preview"&&(window.armCapture=()=>(te(),i.toDataURL()),window.checkTip=()=>({tip:x.worldToLocal(jt.localToWorld(c(0,220,0))).toArray(),time:Q,angles:B.map(xt=>xt.rotation.z),fill:st.textContent,flow:Bt.visible})),He}var bc=document.getElementById("tryArm"),yi;function E0(){bc.hidden=!0;let i=document.getElementById("robotNotice");i.textContent="Interactive controls require WebGL 2. Watch the recordings in Videos.",i.hidden=!1}function w0(){try{yi=np()}catch(i){console.warn("Static UR7e illustration active",i)}yi||E0()}bc.hidden=!1;bc.onclick=()=>{yi||w0(),yi&&yi.open()};w0();yi&&yi.open();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
